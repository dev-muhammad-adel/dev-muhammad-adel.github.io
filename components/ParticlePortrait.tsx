'use client';

import { useEffect, useRef } from 'react';

type Props = {
  /** Transparent portrait image in /public, e.g. "/portrait/portrait-headphones.webp" */
  src: string;
  /** Particle grid columns; leave empty for 300 on desktop, 180 on phones */
  columns?: number;
  /** Area that gets more particles, in 0..1 image coordinates (centre and radii), usually the face */
  focus?: { x: number; y: number; rx: number; ry: number };
  /** Pointer reach, as a share of the picture's half height */
  radius?: number;
  /** Particle colour as RGB 0..1 */
  color?: [number, number, number];
  className?: string;
  alt?: string;
};

const WHITE: [number, number, number] = [1, 1, 1];

const VS = `
attribute vec2 aPos; attribute float aB; attribute float aSeed; attribute float aSize;
uniform float uTime, uIntro, uPoint, uRadius, uForce, uDpr;
uniform vec2 uMouse, uScale, uTilt;
varying float vB; varying float vF;
void main(){
  float d = clamp((uIntro - aSeed * 0.55) / 0.45, 0.0, 1.0);
  float e = 1.0 - pow(1.0 - d, 3.0);
  float ang = aSeed * 6.2831 * 7.0;
  vec2 start = vec2(cos(ang), sin(ang)) * (1.4 + fract(aSeed * 13.7) * 1.2);
  vec2 p = mix(start, aPos, e);
  p += 0.0045 * vec2(sin(uTime * 1.3 + aSeed * 40.0), cos(uTime * 1.1 + aSeed * 33.0));
  p += uTilt * (0.25 + aB) * 0.035;
  vec2 diff = p - uMouse;
  float dist = length(diff);
  float f = smoothstep(uRadius, 0.0, dist) * uForce;
  vec2 dir = diff / max(dist, 1e-4);
  p += dir * f * 0.16 + vec2(-dir.y, dir.x) * f * 0.07;
  p += 0.02 * f * vec2(sin(aSeed * 90.0 + uTime * 6.0), cos(aSeed * 70.0 + uTime * 5.0));
  gl_Position = vec4(p * uScale, 0.0, 1.0);
  gl_PointSize = uPoint * uDpr * aSize * (0.6 + aB * 0.7) * (1.0 + f * 0.5) * (0.4 + 0.6 * e);
  vB = aB; vF = f;
}`;
const FS = `
precision mediump float;
uniform vec3 uColor;
varying float vB; varying float vF;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;
  float a = smoothstep(0.5, 0.1, r);
  vec3 col = uColor * (0.2 + vB * 1.0) + vec3(0.15, 0.2, 0.25) * vF;
  gl_FragColor = vec4(col, a * (0.16 + vB * 0.78));
}`;

/**
 * A portrait drawn from WebGL particles: they fly in on load, drift a little,
 * scatter away from the mouse or a finger, and settle back. Shows the plain
 * image when WebGL is not available.
 */
export default function ParticlePortrait({ src, columns, focus, radius = 0.17, color = WHITE, className, alt = 'Mohamed Hussien' }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: false });
    if (!gl) { canvas.style.display = 'none'; if (imgRef.current) imgRef.current.style.display = 'block'; return; }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const shader = (type: number, code: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, code); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader');
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    const names = ['uTime', 'uIntro', 'uPoint', 'uRadius', 'uForce', 'uDpr', 'uMouse', 'uScale', 'uTilt', 'uColor'] as const;
    const u = Object.fromEntries(names.map(n => [n, gl.getUniformLocation(prog, n)])) as Record<(typeof names)[number], WebGLUniformLocation | null>;
    const buf = gl.createBuffer();
    let count = 0, aspect = 1, raf = 0, alive = true;
    let intro = reduce ? 1 : 0;
    const t0 = performance.now();
    const mouse = { x: 9, y: 9, tx: 9, ty: 9, f: 0, tf: 0 };
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
    let cssW = 1, dpr = 1, sx = 1, sy = 1;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      cssW = Math.max(1, r.width);
      const cssH = Math.max(1, r.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cssW * dpr); canvas.height = Math.round(cssH * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      const ca = cssW / cssH;
      if (ca > aspect) { sy = 0.94; sx = 0.94 * aspect / ca; } else { sx = 0.94; sy = 0.94 * ca / aspect; }
    };
    let cols2 = 1;
    const build = (img: HTMLImageElement) => {
      const cols = columns || (window.innerWidth < 700 ? 180 : 300);
      // sample on a grid twice as fine, keeping more points on the face and on edges
      cols2 = cols * 2;
      const rows2 = Math.round(cols2 * img.height / img.width);
      const c = document.createElement('canvas'); c.width = cols2; c.height = rows2;
      const x = c.getContext('2d', { willReadFrequently: true });
      if (!x) return;
      x.drawImage(img, 0, 0, cols2, rows2);
      const px = x.getImageData(0, 0, cols2, rows2).data;
      aspect = cols2 / rows2;
      const n = cols2 * rows2, L = new Float32Array(n), A = new Float32Array(n);
      for (let k = 0; k < n; k++) {
        A[k] = px[k * 4 + 3] / 255;
        L[k] = (px[k * 4] * 0.3 + px[k * 4 + 1] * 0.59 + px[k * 4 + 2] * 0.11) / 255 * A[k];
      }
      const data: number[] = [];
      for (let j = 1; j < rows2 - 1; j++) for (let i = 1; i < cols2 - 1; i++) {
        const k = j * cols2 + i;
        if (A[k] < 0.12) continue;
        const gx = L[k + 1] - L[k - 1] + 0.5 * (L[k + 1 - cols2] - L[k - 1 - cols2] + L[k + 1 + cols2] - L[k - 1 + cols2]);
        const gy = L[k + cols2] - L[k - cols2] + 0.5 * (L[k + cols2 + 1] - L[k - cols2 + 1] + L[k + cols2 - 1] - L[k - cols2 - 1]);
        const edge = Math.min(1, Math.hypot(gx, gy) * 2.4);
        let fw = 0;
        if (focus) {
          const dx = (i / cols2 - focus.x) / focus.rx, dy = (j / rows2 - focus.y) / focus.ry;
          fw = Math.exp(-(dx * dx + dy * dy));
        }
        const p = Math.min(1, 0.35 + 0.25 * edge + 0.75 * fw);
        if (Math.random() > p) continue;
        const b = Math.pow(L[k], 0.9);
        if (b < 0.04 && Math.random() > 0.3) continue;
        const jx = (Math.random() - 0.5) * 0.6, jy = (Math.random() - 0.5) * 0.6;
        data.push(((i + 0.5 + jx) / cols2) * 2 - 1, 1 - ((j + 0.5 + jy) / rows2) * 2, b, Math.random(), Math.min(1.8, 1 / Math.sqrt(p)) * 0.95);
      }
      count = data.length / 5;
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
      ([['aPos', 2, 0], ['aB', 1, 8], ['aSeed', 1, 12], ['aSize', 1, 16]] as const).forEach(([nm, size, off]) => {
        const l = gl.getAttribLocation(prog, nm);
        gl.enableVertexAttribArray(l);
        gl.vertexAttribPointer(l, size, gl.FLOAT, false, 20, off);
      });
      resize();
    };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1, ny = 1 - ((e.clientY - r.top) / r.height) * 2;
      mouse.tx = nx / sx; mouse.ty = ny / sy; mouse.tf = 1;
      if (mouse.x > 5) { mouse.x = mouse.tx; mouse.y = mouse.ty; }
      tilt.tx = nx; tilt.ty = ny;
    };
    const onLeave = () => { mouse.tf = 0; tilt.tx = 0; tilt.ty = 0; };
    const onUp = (e: PointerEvent) => { if (e.pointerType !== 'mouse') onLeave(); };
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerdown', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onLeave);
    const ro = new ResizeObserver(resize); ro.observe(canvas);
    let visible = true;
    const io = new IntersectionObserver(([en]) => {
      const was = visible;
      visible = en.isIntersecting;
      if (visible && !was && alive) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);

    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.clearColor(0, 0, 0, 0);
    const frame = (now: number) => {
      if (!alive || !visible) return;
      const t = (now - t0) / 1000;
      if (intro < 1) intro = Math.min(1, intro + 1 / 150);
      mouse.x += (mouse.tx - mouse.x) * 0.18; mouse.y += (mouse.ty - mouse.y) * 0.18;
      mouse.f += (mouse.tf - mouse.f) * (mouse.tf > mouse.f ? 0.15 : 0.04);
      tilt.x += (tilt.tx - tilt.x) * 0.06; tilt.y += (tilt.ty - tilt.y) * 0.06;
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(u.uTime, reduce ? 0 : t);
      gl.uniform1f(u.uIntro, intro * 1.0001);
      gl.uniform1f(u.uPoint, (cssW * sx / cols2) * 1.75);
      gl.uniform1f(u.uRadius, radius);
      gl.uniform1f(u.uForce, mouse.f);
      gl.uniform1f(u.uDpr, dpr);
      gl.uniform2f(u.uMouse, mouse.x, mouse.y);
      gl.uniform2f(u.uScale, sx, sy);
      gl.uniform2f(u.uTilt, tilt.x, tilt.y);
      gl.uniform3f(u.uColor, color[0], color[1], color[2]);
      if (count) gl.drawArrays(gl.POINTS, 0, count);
      raf = requestAnimationFrame(frame);
    };
    const img = new Image();
    img.onload = () => { if (alive) build(img); };
    img.src = src;
    raf = requestAnimationFrame(frame);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerdown', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onLeave);
    };
  }, [src, columns, focus, radius, color]);

  return (
    <div className={className} style={{ position: 'relative' }}>
      <canvas ref={canvasRef} role="img" aria-label={alt} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', touchAction: 'pan-y', display: 'block' }} />
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} style={{ position: 'absolute', inset: '3%', width: '94%', height: '94%', objectFit: 'contain' }} />
      </noscript>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={imgRef} src={src} alt={alt} style={{ position: 'absolute', inset: '3%', width: '94%', height: '94%', objectFit: 'contain', display: 'none' }} />
    </div>
  );
}

/* Example: give it a height, e.g. in the hero
const FACE = { x: 0.364, y: 0.271, rx: 0.168, ry: 0.237 };
<ParticlePortrait src="/portrait/portrait.webp" focus={FACE} className="h-[80vh] w-full" />
Pass `focus` and `color` as constants (outside the component) so the effect does not restart on every render.
*/
