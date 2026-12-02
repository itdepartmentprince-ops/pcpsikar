import http from "node:http";
import { Socket } from "node:net";
import { Readable } from "node:stream";

export async function runExpressHandler(expressApp, nextRequest) {
  const urlObj = new URL(nextRequest.url);
  const pathAndQuery = `${urlObj.pathname}${urlObj.search}`;

  const bodyArrayBuffer =
    nextRequest.method === "GET" || nextRequest.method === "HEAD"
      ? null
      : await nextRequest.arrayBuffer();
  const bodyBuffer =
    bodyArrayBuffer && bodyArrayBuffer.byteLength > 0
      ? Buffer.from(bodyArrayBuffer)
      : null;

  const mockSocket = new Socket();
  const req = new http.IncomingMessage(mockSocket);
  req.url = pathAndQuery;
  req.originalUrl = pathAndQuery;
  req.method = nextRequest.method;
  req.httpVersion = "1.1";
  req.httpVersionMajor = 1;
  req.httpVersionMinor = 1;

  const rawHeaders = {};
  nextRequest.headers.forEach((value, key) => {
    rawHeaders[key.toLowerCase()] = value;
  });
  if (bodyBuffer && !rawHeaders["content-length"]) {
    rawHeaders["content-length"] = String(bodyBuffer.length);
  }
  req.headers = rawHeaders;

  // Feed request body bytes into the IncomingMessage stream so body-parser / express.json() reads normally
  if (bodyBuffer) {
    Readable.prototype.push.call(req, bodyBuffer);
  }
  Readable.prototype.push.call(req, null);
  req.complete = true;

  const res = new http.ServerResponse(req);
  const chunks = [];
  let resolved = false;

  return new Promise((resolve, reject) => {
    const finalize = () => {
      if (resolved) return;
      resolved = true;

      const outHeaders = new Headers();
      const rawResHeaders = res.getHeaders();
      for (const [key, val] of Object.entries(rawResHeaders)) {
        if (val === undefined) continue;
        if (Array.isArray(val)) {
          for (const item of val) {
            outHeaders.append(key, String(item));
          }
        } else {
          outHeaders.set(key, String(val));
        }
      }

      const status = res.statusCode || 200;
      const responseBody =
        status === 204 || status === 304 || req.method === "HEAD"
          ? null
          : Buffer.concat(chunks);

      resolve(new Response(responseBody, { status, headers: outHeaders }));
    };

    res.writeHead = function writeHead(statusCode, statusMessageOrHeaders, maybeHeaders) {
      res.statusCode = statusCode;
      const hdrs =
        typeof statusMessageOrHeaders === "object" && statusMessageOrHeaders !== null
          ? statusMessageOrHeaders
          : maybeHeaders;
      if (hdrs && typeof hdrs === "object") {
        for (const [k, v] of Object.entries(hdrs)) {
          if (v !== undefined) res.setHeader(k, v);
        }
      }
      return res;
    };

    res.write = function write(chunk, encoding) {
      if (chunk !== undefined && chunk !== null) {
        chunks.push(
          Buffer.isBuffer(chunk)
            ? chunk
            : Buffer.from(String(chunk), typeof encoding === "string" ? encoding : "utf8")
        );
      }
      return true;
    };

    res.end = function end(chunk, encoding, callback) {
      if (typeof chunk === "function") {
        callback = chunk;
        chunk = null;
      } else if (typeof encoding === "function") {
        callback = encoding;
        encoding = undefined;
      }
      if (chunk !== undefined && chunk !== null) {
        chunks.push(
          Buffer.isBuffer(chunk)
            ? chunk
            : Buffer.from(String(chunk), typeof encoding === "string" ? encoding : "utf8")
        );
      }
      if (!res.headersSent) {
        Object.defineProperty(res, "headersSent", { value: true, configurable: true });
      }
      Object.defineProperty(res, "writableEnded", { value: true, configurable: true });
      Object.defineProperty(res, "writableFinished", { value: true, configurable: true });
      res.emit("finish");
      if (typeof callback === "function") callback();
      finalize();
      return res;
    };

    expressApp(req, res, (err) => {
      if (err) {
        reject(err);
      } else if (!resolved) {
        if (!res.statusCode) res.statusCode = 404;
        finalize();
      }
    });
  });
}
