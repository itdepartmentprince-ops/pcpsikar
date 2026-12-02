"use client";

import { useEffect, useRef, useState } from "react";

export default function ElasticMeshWordmark() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const gl =
      canvas.getContext("webgl", {
        alpha: true,
        antialias: true,
        premultipliedAlpha: true,
      }) ||
      canvas.getContext("experimental-webgl", {
        alpha: true,
        antialias: true,
        premultipliedAlpha: true,
      });

    if (!gl) {
      setFallback(true);
      return;
    }

    const text = "PRINCE";
    const baseRgb = [40 / 255, 0, 99 / 255];
    const darkRgb = [40 / 255, 0, 99 / 255];
    const inflate = 1;
    const stiffness = 1;
    const wobble = 0.01;
    const grabRadius = 14;
    const stretch = 0.005;
    const press = 0.005;
    const shadow = 0.5;
    const texW = 1800;
    const texH = 310;

    function createTextTexture() {
      const maskCanvas = document.createElement("canvas");
      maskCanvas.width = texW;
      maskCanvas.height = texH;
      const mctx = maskCanvas.getContext("2d");
      mctx.clearRect(0, 0, texW, texH);
      mctx.fillStyle = "#ffffff";
      mctx.textAlign = "left";
      mctx.textBaseline = "middle";
      mctx.font = '900 285px "Outfit", system-ui, -apple-system, sans-serif';

      const chars = text.split("");
      const letterGap = 85;
      const charWidths = chars.map((ch) => mctx.measureText(ch).width);
      const totalWidth =
        charWidths.reduce((s, w) => s + w, 0) + letterGap * (chars.length - 1);
      let cursorX = (texW - totalWidth) / 2;
      const centerY = texH / 2 + 8;

      chars.forEach((ch, idx) => {
        mctx.fillText(ch, cursorX, centerY);
        cursorX += charWidths[idx] + letterGap;
      });

      const blurCanvas = document.createElement("canvas");
      blurCanvas.width = texW;
      blurCanvas.height = texH;
      const bctx = blurCanvas.getContext("2d");
      bctx.filter = "blur(18px)";
      bctx.drawImage(maskCanvas, 0, 0);
      bctx.filter = "blur(8px)";
      bctx.drawImage(maskCanvas, 0, 0);
      bctx.filter = "none";

      const maskData = mctx.getImageData(0, 0, texW, texH).data;
      const heightData = bctx.getImageData(0, 0, texW, texH).data;
      const outCanvas = document.createElement("canvas");
      outCanvas.width = texW;
      outCanvas.height = texH;
      const octx = outCanvas.getContext("2d");
      const outImg = octx.createImageData(texW, texH);
      const out = outImg.data;

      const lx = -0.45;
      const ly = -0.55;
      const lz = 0.7;
      const lLen = Math.hypot(lx, ly, lz);
      const L = [lx / lLen, ly / lLen, lz / lLen];
      const H = [L[0], L[1], L[2] + 1];
      const hLen = Math.hypot(H[0], H[1], H[2]);
      H[0] /= hLen;
      H[1] /= hLen;
      H[2] /= hLen;
      const bumpStrength = 0.11 * inflate;

      for (let y = 1; y < texH - 1; y++) {
        for (let x = 1; x < texW - 1; x++) {
          const i = (y * texW + x) * 4;
          const alpha = maskData[i + 3] / 255;
          if (alpha < 0.02) {
            out[i + 3] = 0;
            continue;
          }

          const hL = heightData[(y * texW + (x - 1)) * 4 + 3];
          const hR = heightData[(y * texW + (x + 1)) * 4 + 3];
          const hU = heightData[((y - 1) * texW + x) * 4 + 3];
          const hD = heightData[((y + 1) * texW + x) * 4 + 3];

          let nx = (hL - hR) * bumpStrength;
          let ny = (hU - hD) * bumpStrength;
          let nz = 1.0;
          const nLen = Math.hypot(nx, ny, nz);
          nx /= nLen;
          ny /= nLen;
          nz /= nLen;

          const diff = Math.max(0.18, nx * L[0] + ny * L[1] + nz * L[2]);
          const spec = Math.pow(
            Math.max(0, nx * H[0] + ny * H[1] + nz * H[2]),
            26
          );
          const fresnel = Math.pow(1.0 - Math.max(0, nz), 2.4);

          const vT = y / texH;
          const rBase =
            darkRgb[0] * (1 - vT * 0.5) + baseRgb[0] * (vT * 0.8 + 0.2);
          const gBase =
            darkRgb[1] * (1 - vT * 0.5) + baseRgb[1] * (vT * 0.8 + 0.2);
          const bBase =
            darkRgb[2] * (1 - vT * 0.5) + baseRgb[2] * (vT * 0.8 + 0.2);

          out[i] = Math.round(
            Math.min(1, rBase * (0.55 + diff * 0.65) + spec * 0.72 + fresnel * 0.32) *
              255
          );
          out[i + 1] = Math.round(
            Math.min(1, gBase * (0.55 + diff * 0.65) + spec * 0.72 + fresnel * 0.24) *
              255
          );
          out[i + 2] = Math.round(
            Math.min(1, bBase * (0.55 + diff * 0.65) + spec * 0.72 + fresnel * 0.08) *
              255
          );
          out[i + 3] = Math.round(alpha * 255);
        }
      }
      octx.putImageData(outImg, 0, 0);
      return outCanvas;
    }

    const vsSource =
      "attribute vec2 a_position; attribute vec2 a_texCoord; varying vec2 v_texCoord; void main() { gl_Position = vec4(a_position, 0.0, 1.0); v_texCoord = a_texCoord; }";
    const fsSource =
      "precision mediump float; uniform sampler2D u_image; uniform float u_shadow; varying vec2 v_texCoord; void main() { vec4 texColor = texture2D(u_image, v_texCoord); vec4 shadowSample = texture2D(u_image, v_texCoord - vec2(0.004, 0.018)); float shadowAlpha = shadowSample.a * u_shadow * 0.38; vec3 shadowCol = vec3(0.18, 0.03, 0.33) * shadowAlpha; vec3 finalRgb = texColor.rgb * texColor.a + shadowCol * (1.0 - texColor.a); float finalA = clamp(texColor.a + shadowAlpha * (1.0 - texColor.a), 0.0, 1.0); gl_FragColor = vec4(finalRgb, finalA); }";

    function compile(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    }

    const program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, vsSource));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fsSource));
    gl.linkProgram(program);
    gl.useProgram(program);

    const texture = gl.createTexture();
    let disposed = false;

    function uploadTexture() {
      if (disposed) return;
      const texCanvas = createTextTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        texCanvas
      );
    }

    uploadTexture();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(uploadTexture);
    }

    const COLS = 48;
    const ROWS = 16;
    const vertexCount = (COLS + 1) * (ROWS + 1);
    const restX = new Float32Array(vertexCount);
    const restY = new Float32Array(vertexCount);
    const posX = new Float32Array(vertexCount);
    const posY = new Float32Array(vertexCount);
    const velX = new Float32Array(vertexCount);
    const velY = new Float32Array(vertexCount);
    const texCoords = new Float32Array(vertexCount * 2);
    const positions = new Float32Array(vertexCount * 2);

    for (let r = 0; r <= ROWS; r++) {
      for (let c = 0; c <= COLS; c++) {
        const idx = r * (COLS + 1) + c;
        const u = c / COLS;
        const v = r / ROWS;
        const rx = (u * 2 - 1) * 0.98;
        const ry = (1 - v * 2) * 0.92;
        restX[idx] = rx;
        restY[idx] = ry;
        posX[idx] = rx;
        posY[idx] = ry;
        texCoords[idx * 2] = u;
        texCoords[idx * 2 + 1] = v;
      }
    }

    const indices = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const tl = r * (COLS + 1) + c;
        const tr = tl + 1;
        const bl = (r + 1) * (COLS + 1) + c;
        const br = bl + 1;
        indices.push(tl, bl, tr, tr, bl, br);
      }
    }

    const posBuffer = gl.createBuffer();
    const texBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, texBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, texCoords, gl.STATIC_DRAW);

    const idxBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuffer);
    gl.bufferData(
      gl.ELEMENT_ARRAY_BUFFER,
      new Uint16Array(indices),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, "a_position");
    const aTex = gl.getAttribLocation(program, "a_texCoord");
    gl.uniform1f(gl.getUniformLocation(program, "u_shadow"), shadow);

    gl.enableVertexAttribArray(aTex);
    gl.bindBuffer(gl.ARRAY_BUFFER, texBuffer);
    gl.vertexAttribPointer(aTex, 2, gl.FLOAT, false, 0, 0);

    const pointer = {
      x: 0,
      y: 0,
      prevX: 0,
      prevY: 0,
      active: false,
      down: false,
    };

    function updatePointer(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.prevX = pointer.x;
      pointer.prevY = pointer.y;
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -(((clientY - rect.top) / rect.height) * 2 - 1);
      pointer.active = true;
    }

    function onMouseMove(e) {
      updatePointer(e.clientX, e.clientY);
    }
    function onMouseDown(e) {
      pointer.down = true;
      updatePointer(e.clientX, e.clientY);
    }
    function onWindowMouseUp() {
      pointer.down = false;
    }
    function onMouseLeave() {
      pointer.active = false;
      pointer.down = false;
    }
    function onTouchMove(e) {
      if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    }
    function onTouchEnd() {
      pointer.active = false;
      pointer.down = false;
    }

    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onWindowMouseUp);
    canvas.addEventListener("mouseleave", onMouseLeave);
    canvas.addEventListener("touchmove", onTouchMove, { passive: true });
    canvas.addEventListener("touchend", onTouchEnd);

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (
        canvas.width !== Math.floor(w * dpr) ||
        canvas.height !== Math.floor(h * dpr)
      ) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
    }
    resize();
    window.addEventListener("resize", resize);

    const k = 0.05 + stiffness * 0.12;
    const damping = 0.8 + wobble * 0.14;
    const radiusClip = Math.max(0.18, grabRadius / 320);
    let rafId = null;

    function tick() {
      const dvx = (pointer.x - pointer.prevX) * (0.45 + stretch * 0.9);
      const dvy = (pointer.y - pointer.prevY) * (0.45 + stretch * 0.9);
      pointer.prevX = pointer.x;
      pointer.prevY = pointer.y;

      for (let i = 0; i < vertexCount; i++) {
        const fx = (restX[i] - posX[i]) * k;
        const fy = (restY[i] - posY[i]) * k;
        velX[i] = (velX[i] + fx) * damping;
        velY[i] = (velY[i] + fy) * damping;
        if (pointer.active) {
          const dx = posX[i] - pointer.x;
          const dy = posY[i] - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < radiusClip && dist > 0.0001) {
            const falloff = 1 - dist / radiusClip;
            const push = (pointer.down ? 0.026 : 0.011) * press * falloff;
            velX[i] += (dx / dist) * push + dvx * falloff * 0.35;
            velY[i] += (dy / dist) * push + dvy * falloff * 0.35;
          }
        }
        posX[i] += velX[i];
        posY[i] += velY[i];
        positions[i * 2] = posX[i];
        positions[i * 2 + 1] = posY[i];
      }

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enableVertexAttribArray(aPos);
      gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, positions, gl.DYNAMIC_DRAW);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onWindowMouseUp);
      canvas.removeEventListener("mouseleave", onMouseLeave);
      canvas.removeEventListener("touchmove", onTouchMove);
      canvas.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="relative w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-0 overflow-hidden">
      <div
        id="elastic-mesh-container"
        ref={containerRef}
        aria-label="PRINCE"
        className="relative w-full h-[115px] sm:h-[175px] lg:h-[235px] cursor-grab active:cursor-grabbing select-none"
      >
        <canvas
          id="elastic-mesh-canvas"
          ref={canvasRef}
          className={`w-full h-full block${fallback ? " hidden" : ""}`}
        />
        <div
          id="elastic-mesh-fallback"
          className={`${
            fallback ? "" : "hidden "
          }w-full h-full flex items-center justify-center select-none`}
        >
          <span className="font-black uppercase tracking-[-0.04em] leading-[0.86] text-[clamp(4.5rem,20.5vw,17rem)] text-transparent bg-clip-text bg-gradient-to-b from-[#280063] via-[#280063] to-[#280063]/20">
            PRINCE
          </span>
        </div>
      </div>
    </div>
  );
}
