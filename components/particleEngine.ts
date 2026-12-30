/**
 * Particle portrait engine (no React). Draws an image as thousands of round dots with WebGL:
 * - dots are bigger and brighter where the picture is light, smaller and fainter where it is dark
 * - at rest the dots shimmer, and a few at a time peel off and drift back, so the face keeps moving
 * - a thin scan line sweeps down the picture now and then and nudges the dots it crosses
 * - a finger or the mouse blows the dots away in the direction it moves; they spring back
 */

export type EngineOptions = {
  src: string;
  columns?: number;
  focus?: { x: number; y: number; rx: number; ry: number };
  radius?: number;
  color?: [number, number, number];
  scanLine?: HTMLElement | null;
  onNoWebGL?: () => void;
};

const VS = `
attribute vec2 aPos; attribute vec2 aOff; attribute float aB; attribute float aSeed; attribute float aSize;
uniform float uTime, uIntro, uPoint, uDpr, uScan;
uniform vec2 uScale, uTilt;
varying float vB; varying float vA;
void main(){
  float d = clamp((uIntro - aSeed * 0.5) / 0.5, 0.0, 1.0);
  float e = 1.0 - pow(1.0 - d, 3.0);
  float ang = aSeed * 6.2831 * 7.0;
  vec2 start = aPos + vec2(cos(ang), sin(ang)) * (0.35 + fract(aSeed * 13.7) * 0.9);
  vec2 p = mix(start, aPos, e);
  // shimmer
  p += 0.0035 * vec2(sin(uTime * 1.7 + aSeed * 40.0), cos(uTime * 1.4 + aSeed * 33.0));
  // a few dots at a time peel off and drift back
  float peel = pow(max(0.0, sin(uTime * 0.45 + aSeed * 57.0)), 30.0);
  float pa = fract(aSeed * 91.7) * 6.2831;
  p += peel * (0.025 + 0.04 * fract(aSeed * 7.3)) * vec2(cos(pa), sin(pa));
  // scan line: dots near it slide sideways and light up
  float band = exp(-pow((aPos.y - uScan) / 0.014, 2.0));
  p.x += band * 0.022 * (fract(aSeed * 53.1) - 0.5) * 2.0;
  p += aOff;
  p += uTilt * (0.25 + aB) * 0.03;
  gl_Position = vec4(p * uScale, 0.0, 1.0);
  float stir = min(1.0, length(aOff) * 12.0);
  gl_PointSize = uPoint * uDpr * aSize * (0.42 + aB * 1.05) * (1.0 + stir * 0.35) * (0.3 + 0.7 * e);
  vB = min(1.0, aB + band * 0.22 + stir * 0.25);
  vA = (1.0 - peel * 0.6) * (0.25 + 0.75 * e);
}`;

const FS = `
precision mediump float;
uniform vec3 uColor;
varying float vB; varying float vA;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;
  float a = smoothstep(0.5, 0.32, r);
  vec3 col = uColor * (0.22 + vB * 0.9);
  gl_FragColor = vec4(col, a * (0.3 + vB * 0.7) * vA);
}`;

export function createParticleEngine(canvas: HTMLCanvasElement, o: EngineOptions): () => void {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: false });
  if (!gl) { o.onNoWebGL?.(); return () => {}; }
  const color = o.color || [1, 1, 1];
  const reach = o.radius ?? 0.2;
  const reduce = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
  const names = ['uTime', 'uIntro', 'uPoint', 'uDpr', 'uScan', 'uScale', 'uTilt', 'uColor'] as const;
  const u = Object.fromEntries(names.map(n => [n, gl.getUniformLocation(prog, n)])) as Record<(typeof names)[number], WebGLUniformLocation | null>;
  const staticBuf = gl.createBuffer();
  const offBuf = gl.createBuffer();

  let n = 0, aspect = 1, raf = 0, alive = true, visible = true, cols2 = 1;
  let home = new Float32Array(0), off = new Float32Array(0), vel = new Float32Array(0), kick = new Float32Array(0), jit = new Float32Array(0);
  let stirred = false;
  let intro = reduce ? 1 : 0;
  const t0 = performance.now();
  let last = t0;
  // pointer in picture space (-1..1 before scaling)
  const ptr = { x: 9, y: 9, px: 9, py: 9, vx: 0, vy: 0, on: false, burst: 0 };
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

  const bindAttr = (buf: WebGLBuffer | null, name: string, size: number, stride: number, offset: number) => {
    const l = gl.getAttribLocation(prog, name);
    if (l < 0) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.enableVertexAttribArray(l);
    gl.vertexAttribPointer(l, size, gl.FLOAT, false, stride, offset);
  };

  const build = (img: HTMLImageElement) => {
    const cols = o.columns || (window.innerWidth < 700 ? 170 : 260);
    cols2 = cols * 2;
    const rows2 = Math.round(cols2 * img.height / img.width);
    const c = document.createElement('canvas'); c.width = cols2; c.height = rows2;
    const x = c.getContext('2d', { willReadFrequently: true });
    if (!x) return;
    x.drawImage(img, 0, 0, cols2, rows2);
    const px = x.getImageData(0, 0, cols2, rows2).data;
    aspect = cols2 / rows2;
    const total = cols2 * rows2, L = new Float32Array(total), A = new Float32Array(total);
    for (let k = 0; k < total; k++) {
      A[k] = px[k * 4 + 3] / 255;
      L[k] = (px[k * 4] * 0.3 + px[k * 4 + 1] * 0.59 + px[k * 4 + 2] * 0.11) / 255 * A[k];
    }
    const f = o.focus;
    const data: number[] = [];
    for (let j = 1; j < rows2 - 1; j++) for (let i = 1; i < cols2 - 1; i++) {
      const k = j * cols2 + i;
      if (A[k] < 0.12) continue;
      const gx = L[k + 1] - L[k - 1] + 0.5 * (L[k + 1 - cols2] - L[k - 1 - cols2] + L[k + 1 + cols2] - L[k - 1 + cols2]);
      const gy = L[k + cols2] - L[k - cols2] + 0.5 * (L[k + cols2 + 1] - L[k - cols2 + 1] + L[k + cols2 - 1] - L[k - cols2 - 1]);
      const edge = Math.min(1, Math.hypot(gx, gy) * 2.4);
      let fw = 0;
      if (f) {
        const dx = (i / cols2 - f.x) / f.rx, dy = (j / rows2 - f.y) / f.ry;
        fw = Math.exp(-(dx * dx + dy * dy));
      }
      const p = Math.min(1, 0.3 + 0.25 * edge + 0.7 * fw);
      if (Math.random() > p) continue;
      const b = Math.pow(L[k], 0.85);
      if (b < 0.05 && Math.random() > 0.35) continue;
      const jx = (Math.random() - 0.5) * 0.7, jy = (Math.random() - 0.5) * 0.7;
      data.push(((i + 0.5 + jx) / cols2) * 2 - 1, 1 - ((j + 0.5 + jy) / rows2) * 2, b, Math.random(), Math.min(1.7, 1 / Math.sqrt(p)));
    }
    n = data.length / 5;
    home = new Float32Array(n * 2); off = new Float32Array(n * 2); vel = new Float32Array(n * 2); kick = new Float32Array(n); jit = new Float32Array(n * 2);
    for (let q = 0; q < n; q++) {
      home[q * 2] = data[q * 5]; home[q * 2 + 1] = data[q * 5 + 1]; kick[q] = 0.3 + Math.random() * 1.4;
      const a = Math.random() * Math.PI * 2; jit[q * 2] = Math.cos(a); jit[q * 2 + 1] = Math.sin(a);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, staticBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    bindAttr(staticBuf, 'aPos', 2, 20, 0);
    bindAttr(staticBuf, 'aB', 1, 20, 8);
    bindAttr(staticBuf, 'aSeed', 1, 20, 12);
    bindAttr(staticBuf, 'aSize', 1, 20, 16);
    gl.bindBuffer(gl.ARRAY_BUFFER, offBuf);
    gl.bufferData(gl.ARRAY_BUFFER, off, gl.DYNAMIC_DRAW);
    bindAttr(offBuf, 'aOff', 2, 8, 0);
    resize();
  };

  const toPic = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width) * 2 - 1, ny = 1 - ((e.clientY - r.top) / r.height) * 2;
    tilt.tx = nx; tilt.ty = ny;
    return [nx / sx, ny / sy];
  };
  const onMove = (e: PointerEvent) => {
    const [x, y] = toPic(e);
    if (!ptr.on) { ptr.px = x; ptr.py = y; }
    ptr.x = x; ptr.y = y; ptr.on = true;
  };
  const onDown = (e: PointerEvent) => { onMove(e); ptr.burst = 1; };
  const onLeave = () => { ptr.on = false; tilt.tx = 0; tilt.ty = 0; };
  const onUp = (e: PointerEvent) => { if (e.pointerType !== 'mouse') onLeave(); };
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onLeave);
  const ro = new ResizeObserver(resize); ro.observe(canvas);
  const io = new IntersectionObserver(([en]) => {
    const was = visible;
    visible = en.isIntersecting;
    if (visible && !was && alive) { last = performance.now(); raf = requestAnimationFrame(frame); }
  });
  io.observe(canvas);

  const step = (dt: number) => {
    // dt in 60 fps frames
    const R = reach, R2 = R * R;
    if (ptr.on || ptr.burst > 0) {
      const mvx = (ptr.x - ptr.px), mvy = (ptr.y - ptr.py);
      ptr.vx = ptr.vx * 0.5 + mvx * 0.5; ptr.vy = ptr.vy * 0.5 + mvy * 0.5;
      ptr.px = ptr.x; ptr.py = ptr.y;
      const speed = Math.min(0.12, Math.hypot(ptr.vx, ptr.vy));
      const push = 0.0012 + speed * 0.1 + ptr.burst * 0.012;
      if (speed > 0.0004 || ptr.burst > 0) {
        for (let q = 0; q < n; q++) {
          const i = q * 2;
          const dx = home[i] + off[i] - ptr.x, dy = home[i + 1] + off[i + 1] - ptr.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > R2) continue;
          const d = Math.sqrt(d2) + 1e-4;
          const fall = 1 - d / R, w = fall * fall * kick[q];
          vel[i] += ((dx / d * 0.65 + jit[i] * 0.55) * push + ptr.vx * 0.09) * w;
          vel[i + 1] += ((dy / d * 0.65 + jit[i + 1] * 0.55) * push + ptr.vy * 0.09) * w;
          stirred = true;
        }
      }
      ptr.burst = 0;
    } else { ptr.vx = 0; ptr.vy = 0; }
    if (!stirred) return false;
    const k = 0.011 * dt, damp = Math.pow(0.915, dt);
    let moving = false;
    for (let i = 0; i < n * 2; i++) {
      vel[i] = (vel[i] - off[i] * k) * damp;
      off[i] += vel[i] * dt;
      if (!moving && (Math.abs(off[i]) > 2e-4 || Math.abs(vel[i]) > 2e-5)) moving = true;
    }
    if (!moving) { off.fill(0); vel.fill(0); stirred = false; }
    return true;
  };

  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);
  let uploaded = true;
  const SCAN_PERIOD = 7, SCAN_RUN = 3.2;
  const frame = (now: number) => {
    if (!alive || !visible) return;
    const t = (now - t0) / 1000;
    const dt = Math.min(3, Math.max(0.25, (now - last) / 16.67));
    last = now;
    if (intro < 1) intro = Math.min(1, intro + dt / 110);
    tilt.x += (tilt.tx - tilt.x) * 0.06; tilt.y += (tilt.ty - tilt.y) * 0.06;
    const changed = n > 0 && !reduce && step(dt);
    if (changed || !uploaded) {
      gl.bindBuffer(gl.ARRAY_BUFFER, offBuf);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, off);
      uploaded = !changed;
    }
    // scan line: runs top to bottom, then rests
    const st = (t + 2.5) % SCAN_PERIOD;
    const run = st < SCAN_RUN && !reduce && intro >= 1;
    const scanY = run ? 1.05 - (st / SCAN_RUN) * 2.1 : 9;
    if (o.scanLine) {
      if (run) {
        const yPx = ((1 - scanY * sy) / 2) * 100;
        o.scanLine.style.opacity = String(Math.sin((st / SCAN_RUN) * Math.PI) * 0.55);
        o.scanLine.style.top = `${yPx}%`;
      } else o.scanLine.style.opacity = '0';
    }
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(u.uTime, reduce ? 0 : t);
    gl.uniform1f(u.uIntro, intro * 1.0001);
    gl.uniform1f(u.uPoint, (cssW * sx / cols2) * 2.1);
    gl.uniform1f(u.uDpr, dpr);
    gl.uniform1f(u.uScan, scanY);
    gl.uniform2f(u.uScale, sx, sy);
    gl.uniform2f(u.uTilt, tilt.x, tilt.y);
    gl.uniform3f(u.uColor, color[0], color[1], color[2]);
    if (n) gl.drawArrays(gl.POINTS, 0, n);
    raf = requestAnimationFrame(frame);
  };
  const img = new Image();
  img.onload = () => { if (alive) build(img); };
  img.src = o.src;
  raf = requestAnimationFrame(frame);

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    canvas.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('pointerdown', onDown);
    canvas.removeEventListener('pointerleave', onLeave);
    canvas.removeEventListener('pointerup', onUp);
    canvas.removeEventListener('pointercancel', onLeave);
  };
}
