"use client";

import { useEffect, useRef } from "react";

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const frag = (octaves: number) => `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform float uPointerAmp;
uniform float uIntro;
uniform float uFade;
uniform float uMobile;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1,0)), u.x), mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < ${octaves}; i++){ v += a * noise(p); p = r * p * 2.03 + 11.7; a *= 0.5; }
  return v;
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float t = uTime;

  vec2 toPtr = p - uPointer;
  float pd = length(toPtr);
  p -= toPtr * exp(-pd * pd * 9.0) * 0.22 * uPointerAmp;

  vec2 q = vec2(fbm(p * 1.1 + vec2(0.0, t * 0.05)), fbm(p * 1.1 + vec2(5.2, 1.3) - t * 0.04));
  vec2 r = vec2(fbm(p * 1.4 + 2.2 * q + vec2(1.7, 9.2) + t * 0.07), fbm(p * 1.4 + 2.2 * q + vec2(8.3, 2.8) - t * 0.06));
  float f = fbm(p * 0.9 + 2.4 * r);

  float field = f * 9.0 + p.y * 2.4 - p.x * 0.8 - t * 0.12;
  float c = abs(fract(field) - 0.5);
  float lines = smoothstep(0.07, 0.0, c);
  float fine = smoothstep(0.025, 0.0, abs(fract(field * 3.0) - 0.5)) * 0.25;

  float crestY = -0.05 + 0.18 * sin(p.x * 1.6 + t * 0.35) + 0.08 * sin(p.x * 3.7 - t * 0.6);
  float cd = (p.y - crestY + f * 0.25) * 4.2;
  float crest = exp(-cd * cd);

  vec3 navy = vec3(0.063, 0.094, 0.125);
  vec3 deep = vec3(0.18, 0.5, 0.576);
  vec3 teal = vec3(0.447, 0.725, 0.788);
  vec3 gold = vec3(0.91, 0.788, 0.545);

  vec3 col = mix(navy * 0.0, deep * 0.55, smoothstep(0.25, 0.9, f) * 0.5);
  vec3 lineCol = mix(teal, gold, smoothstep(0.35, 0.95, uv.x * 0.6 + f * 0.6 + crest * 0.4));
  col += lineCol * (lines * (0.22 + crest * 1.1) + fine * (0.3 + crest));
  col += gold * (crest * crest * crest) * 0.18 * (0.6 + 0.4 * sin(p.x * 6.0 - t * 1.4));

  col += teal * exp(-pd * pd * 14.0) * 0.12 * uPointerAmp;

  float scanY = fract(-t * 0.07);
  float sd = (uv.y - scanY) * 90.0;
  col += teal * exp(-sd * sd) * 0.07;
  col = clamp(col, 0.0, 1.0);

  float textGuard = mix(0.32, 1.0, smoothstep(0.05, 0.85, uv.x * 0.75 + uv.y * 0.55));
  textGuard = mix(textGuard, 0.55, uMobile);
  float vignette = smoothstep(1.25, 0.25, length((uv - 0.5) * vec2(1.1, 1.4)));
  float wipe = smoothstep(1.0 - uIntro * 1.4, 1.0 - uIntro * 1.4 + 0.35, uv.x + (1.0 - uv.y) * 0.15);

  vec3 outCol = col * textGuard * vignette * wipe * uFade;
  float a = clamp(max(outCol.r, max(outCol.g, outCol.b)) * 1.15, 0.0, 1.0);
  gl_FragColor = vec4(outCol, a);
}
`;

export default function HeroVisual() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(pointer: coarse), (max-width: 767px)").matches;

    const gl = canvas.getContext("webgl", { antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: "high-performance" });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, frag(mobile ? 3 : 5)));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("uRes"), uTime = u("uTime"), uPointer = u("uPointer"), uAmp = u("uPointerAmp");
    const uIntro = u("uIntro"), uFade = u("uFade"), uMobile = u("uMobile");
    gl.uniform1f(uMobile, mobile ? 1 : 0);

    const dprCap = mobile ? 1 : 1.5;
    const scale = mobile ? 0.6 : 0.75;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, dprCap) * scale;
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uRes, w, h);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const ptr = { x: 0.3, y: 0.1, tx: 0.3, ty: 0.1, amp: 0, tamp: 0 };
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      ptr.tx = (e.clientX - rect.left - rect.width / 2) / rect.height;
      ptr.ty = -(e.clientY - rect.top - rect.height / 2) / rect.height;
      ptr.tamp = 1;
    };
    const onLeave = () => {
      ptr.tamp = 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("touchend", onLeave, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);

    const start = performance.now();
    const introDelay = reduced ? 0 : 1100;
    let raf = 0;
    const render = (now: number) => {
      raf = requestAnimationFrame(render);
      if (!visible || document.hidden) return;
      const elapsed = now - start;
      const t = reduced ? 12 : elapsed / 1000;
      const intro = reduced ? 1 : Math.min(Math.max((elapsed - introDelay) / 2200, 0), 1);
      const easedIntro = 1 - Math.pow(1 - intro, 3);
      const fade = 1 - Math.min(window.scrollY / (window.innerHeight * 0.9), 1) * 0.85;

      ptr.x += (ptr.tx - ptr.x) * 0.06;
      ptr.y += (ptr.ty - ptr.y) * 0.06;
      ptr.amp += (ptr.tamp - ptr.amp) * 0.04;

      gl.uniform1f(uTime, t);
      gl.uniform2f(uPointer, ptr.x, ptr.y);
      gl.uniform1f(uAmp, ptr.amp);
      gl.uniform1f(uIntro, easedIntro);
      gl.uniform1f(uFade, fade);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (canvas.dataset.ready !== "true") canvas.dataset.ready = "true";
      if (reduced) cancelAnimationFrame(raf);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("touchend", onLeave);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000 data-[ready=true]:opacity-100"
    />
  );
}
