// Signal field: warm grey particles, contour lines bent by the cursor, one amber pulse while listening.
// Redraws at most 30 fps, pauses when the tab is hidden, draws one static frame under reduced motion.
const FPS_STEP = 1000 / 30;
const CELL = 36;
const LEVELS = [0.42, 0.52, 0.62];
const canvas = document.querySelector('[data-field]');
const ctx = canvas.getContext('2d');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const root = document.documentElement;

let w = 0, h = 0, cols = 0, rows = 0, dpr = 1;
let parts = [], vals = [];
let ink = '239,235,228', amber = '232,180,111';
let t = 0, last = 0, raf = 0, pointer = null, listening = false;

function hexRgb(name) {
  const n = parseInt(getComputedStyle(root).getPropertyValue(name).trim().slice(1), 16);
  return [n >> 16 & 255, n >> 8 & 255, n & 255].join(',');
}
function colours() {
  ink = hexRgb('--color-text-primary');
  amber = hexRgb('--color-accent');
}
function resize() {
  w = innerWidth;
  h = innerHeight;
  dpr = Math.min(devicePixelRatio || 1, 1.5);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  cols = Math.ceil(w / CELL) + 1;
  rows = Math.ceil(h / CELL) + 1;
  parts = Array.from({ length: Math.round(w * h / 16000) }, () => ({
    x: Math.random() * w, y: Math.random() * h,
    vx: (Math.random() - 0.5) * 8, vy: (Math.random() - 0.5) * 8,
    r: 0.6 + Math.random() * 0.8
  }));
  draw();
}
function sample() {
  vals = new Array(cols * rows);
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const x = i * CELL, y = j * CELL;
      let f = 0.5 + 0.22 * Math.sin(x * 0.0045 + t * 0.07) * Math.cos(y * 0.0062 - t * 0.05)
            + 0.12 * Math.sin((x + y) * 0.0031 - t * 0.04);
      if (pointer) {
        const dx = x - pointer.x, dy = y - pointer.y;
        f += 0.3 * Math.exp(-(dx * dx + dy * dy) / 33800); // bend the contours around the cursor
      }
      vals[j * cols + i] = f;
    }
  }
}
function cross(x0, y0, x1, y1, v0, v1, L) {
  const k = (L - v0) / (v1 - v0);
  return [(x0 + (x1 - x0) * k) * CELL, (y0 + (y1 - y0) * k) * CELL];
}
// Pulse: amber band that sweeps left to right, then rests for about 1 s.
function pulseX() {
  const ph = t % 4.2;
  return ph < 3.2 ? -120 + ph / 3.2 * (w + 240) : null;
}
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = `rgba(${ink},0.3)`;
  for (const p of parts) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, 2 * Math.PI);
    ctx.fill();
  }
  sample();
  const px = listening && !still.matches ? pulseX() : null;
  const base = new Path2D(), lit = new Path2D();
  for (const L of LEVELS) {
    for (let j = 0; j < rows - 1; j++) {
      for (let i = 0; i < cols - 1; i++) {
        const a = vals[j * cols + i], b = vals[j * cols + i + 1];
        const c = vals[(j + 1) * cols + i + 1], d = vals[(j + 1) * cols + i];
        const pts = [];
        if ((a > L) !== (b > L)) pts.push(cross(i, j, i + 1, j, a, b, L));
        if ((b > L) !== (c > L)) pts.push(cross(i + 1, j, i + 1, j + 1, b, c, L));
        if ((d > L) !== (c > L)) pts.push(cross(i, j + 1, i + 1, j + 1, d, c, L));
        if ((a > L) !== (d > L)) pts.push(cross(i, j, i, j + 1, a, d, L));
        for (let k = 0; k + 1 < pts.length; k += 2) {
          const [x1, y1] = pts[k], [x2, y2] = pts[k + 1];
          const path = px !== null && Math.abs((x1 + x2) / 2 - px) < 60 ? lit : base;
          path.moveTo(x1, y1);
          path.lineTo(x2, y2);
        }
      }
    }
  }
  ctx.lineWidth = 1;
  ctx.strokeStyle = `rgba(${ink},0.12)`;
  ctx.stroke(base);
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = `rgba(${amber},0.9)`;
  ctx.stroke(lit);
}
function frame(now) {
  raf = requestAnimationFrame(frame);
  if (now - last < FPS_STEP) return;
  const dt = Math.min((now - last) / 1000, 0.25);
  last = now;
  t += dt;
  for (const p of parts) {
    p.x = (p.x + p.vx * dt + w) % w;
    p.y = (p.y + p.vy * dt + h) % h;
  }
  draw();
}
function start() {
  if (raf || document.hidden || still.matches) return;
  last = performance.now();
  raf = requestAnimationFrame(frame);
}
function stop() {
  cancelAnimationFrame(raf);
  raf = 0;
}

export function setListening(on) {
  listening = on;
}

colours();
resize();
start();
addEventListener('resize', resize);
addEventListener('pointermove', e => { pointer = { x: e.clientX, y: e.clientY }; });
addEventListener('mouseout', e => { if (!e.relatedTarget) pointer = null; });
document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
still.addEventListener('change', () => { stop(); start(); draw(); });
new MutationObserver(() => { colours(); draw(); })
  .observe(root, { attributes: true, attributeFilter: ['data-theme'] });
