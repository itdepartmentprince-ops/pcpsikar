import {
  SESSION_COOKIE_NAME,
  parseCookies,
  verifySessionToken,
} from "../utils/cryptoAuth.js";
import * as loginModel from "../models/loginModel.js";

export async function requireAuth(req, res, next) {
  try {
    const cookies = parseCookies(req.headers.cookie || "");
    const bearer = req.headers.authorization?.startsWith("Bearer ")
      ? req.headers.authorization.slice(7).trim()
      : null;
    const token = cookies[SESSION_COOKIE_NAME] || bearer;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication required. Please sign in.",
      });
    }

    const payload = verifySessionToken(token);
    if (!payload?.sub) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired session. Please sign in again.",
      });
    }

    const user = await loginModel.findById(payload.sub);
    if (!user || user.status !== "active") {
      return res.status(401).json({
        success: false,
        message: "Account disabled or no longer exists.",
      });
    }

    req.adminUser = user;
    next();
  } catch (err) {
    next(err);
  }
}

export function errorHandler(err, _req, res, _next) {
  console.error("[PCP API Error]", err);
  const status = err?.statusCode || (err?.code === "ER_DUP_ENTRY" ? 409 : 500);
  const message =
    err?.code === "ER_DUP_ENTRY"
      ? "A record with this unique value already exists."
      : err?.message || "Internal server error";
  res.status(status).json({
    success: false,
    message,
  });
}
