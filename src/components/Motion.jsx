import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import TattvaMark from './TattvaMark';

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- pixel field: forest-green blocks that drift slowly; purple glow follows the cursor ---------- */
const V = { set: new Set(), io: null, raf: 0, last: 0, px: -9999, py: -9999 };
// phones and tablets: bigger blocks, 1x pixels, slower drift and frame rate, to save battery
const touch = () => window.matchMedia('(hover: none), (max-width: 700px)').matches;
const hash = (x, y, s) => {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1442695041);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
};
const noise = (x, y, s) => {
  const xi = Math.floor(x), yi = Math.floor(y);
  let fx = x - xi, fy = y - yi;
  fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
  const a = hash(xi, yi, s), b = hash(xi + 1, yi, s), c = hash(xi, yi + 1, s), d = hash(xi + 1, yi + 1, s);
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
};
function base(cv, cols, rows, t) {
  const B = cv._base, s = cv._seed, tt = t * 0.00003;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    let v = noise(i * 0.05 + tt * 5, j * 0.05 - tt * 3, s) * 0.6 + noise(i * 0.11 + 7 - tt * 8, j * 0.11 + 3, s + 3) * 0.3 + noise(i * 0.25, j * 0.25, s + 5) * 0.1;
    v = Math.max(0, Math.min(1, (v - 0.3) / 0.4));
    const jit = 0.94 + hash(i, j, s + 99) * 0.12, k = (j * cols + i) * 3;
    if (cv._light) { // sand blocks on paper
      const l = 0.985 + hash(i, j, s + 99) * 0.03;
      B[k] = Math.min(255, (245 - 16 * v) * l); B[k + 1] = Math.min(255, (239 - 22 * v) * l); B[k + 2] = Math.min(255, (224 - 32 * v) * l);
      continue;
    }
    B[k] = Math.min(255, (15 + 31 * v) * jit); B[k + 1] = Math.min(255, (34 + 48 * v) * jit); B[k + 2] = Math.min(255, (24 + 34 * v) * jit);
  }
}
function draw(cv, t, frozen) {
  const w = cv.clientWidth, h = cv.clientHeight;
  if (!w || !h) return;
  const t0 = touch(), dpr = t0 ? 1 : Math.min(devicePixelRatio || 1, 2), W = Math.round(w * dpr), H = Math.round(h * dpr);
  const cs = t0 ? 20 : Math.max(12, Math.min(18, Math.round(w / 110))), cols = Math.ceil(w / cs), rows = Math.ceil(h / cs);
  let fresh = false;
  if (cv.width !== W || cv.height !== H || cv._cols !== cols || cv._rows !== rows || !cv._en) {
    cv.width = W; cv.height = H; cv._cols = cols; cv._rows = rows;
    cv._en = new Float32Array(cols * rows); cv._base = new Uint8ClampedArray(cols * rows * 3); cv._bt = -1e9;
  }
  if (t - cv._bt > (t0 ? 1500 : 400) || (frozen && cv._bt < 0)) { base(cv, cols, rows, t); cv._bt = t; fresh = true; }
  const en = cv._en;
  if (!frozen && V.px > -9000) {
    const r = cv.getBoundingClientRect();
    if (V.px >= r.left && V.px <= r.right && V.py >= r.top && V.py <= r.bottom) {
      const px = V.px - r.left, py = V.py - r.top, R = Math.max(90, Math.min(150, w * 0.09)), R2 = R * R;
      const ci = Math.floor(px / cs), cj = Math.floor(py / cs), rr = Math.ceil((R * 1.7) / cs);
      for (let j = Math.max(0, cj - rr); j <= Math.min(rows - 1, cj + rr); j++) for (let i = Math.max(0, ci - rr); i <= Math.min(cols - 1, ci + rr); i++) {
        const dx = (i + 0.5) * cs - px, dy = (j + 0.5) * cs - py, g = Math.exp(-(dx * dx + dy * dy) / R2);
        if (g > en[j * cols + i]) en[j * cols + i] = g;
      }
    }
  }
  let active = false;
  for (let n = 0; n < en.length; n++) if (en[n] > 0) { active = true; break; }
  if (!fresh && !active) return;
  const ctx = cv.getContext('2d'), B = cv._base;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const idx = j * cols + i, k = idx * 3;
    let r = B[k], g = B[k + 1], b = B[k + 2], e = en[idx];
    if (e > 0) { const m = Math.min(cv._light ? 0.35 : 0.62, e * (cv._light ? 0.4 : 0.72)); r += (139 - r) * m; g += (92 - g) * m; b += (246 - b) * m; }
    ctx.fillStyle = `rgb(${r | 0},${g | 0},${b | 0})`; ctx.fillRect(i * cs, j * cs, cs, cs);
    if (e > 0) { e *= 0.93; en[idx] = e < 0.012 ? 0 : e; }
  }
  ctx.strokeStyle = cv._light ? 'rgba(31,61,43,.045)' : 'rgba(245,239,224,.05)'; ctx.lineWidth = 1; ctx.beginPath();
  for (let i = 0; i <= cols; i++) { ctx.moveTo(i * cs + 0.5, 0); ctx.lineTo(i * cs + 0.5, rows * cs); }
  for (let j = 0; j <= rows; j++) { ctx.moveTo(0, j * cs + 0.5); ctx.lineTo(cols * cs, j * cs + 0.5); }
  ctx.stroke();
}
function frame(now) {
  V.raf = requestAnimationFrame(frame);
  if (now - V.last < (touch() ? 80 : 33) || document.hidden) return;
  V.last = now;
  for (const cv of V.set) { if (!cv.isConnected) { V.set.delete(cv); continue; } if (cv._vis) draw(cv, now, false); }
}
function mountFields() {
  const frozen = still();
  if (!V.io) {
    V.io = new IntersectionObserver((es) => es.forEach((e) => {
      const cv = e.target._cv; if (!cv) return;
      cv._vis = e.isIntersecting;
      if (cv._vis && frozen) draw(cv, 0, true);
    }), { rootMargin: '100px' });
    if (!frozen) {
      addEventListener('pointermove', (e) => { V.px = e.clientX; V.py = e.clientY; }, { passive: true });
      document.documentElement.addEventListener('pointerleave', () => { V.px = V.py = -9999; });
    }
  }
  document.querySelectorAll('.section--green, .site-footer, .hero, .page-head, main .section:not(.section--green)').forEach((el, k) => {
    if (el.querySelector(':scope > canvas.vox')) return;
    const cv = document.createElement('canvas');
    cv.className = 'vox'; cv.setAttribute('aria-hidden', 'true');
    cv._seed = (k * 7 + 3) % 50; cv._vis = false; cv._light = el.matches('.section:not(.section--green)'); el._cv = cv;
    el.prepend(cv); V.set.add(cv); V.io.observe(el);
  });
  if (!V.raf && !frozen) V.raf = requestAnimationFrame(frame);
}

/* ---------- reveal on scroll + card tilt ---------- */
function mountReveal() {
  const targets = document.querySelectorAll(
    'main .section-head > p, main .page-head > p, main .page-head .meta, main .page-head .btn-row, main .rows li, main .cards > *, main .team figure, main .voice, main .faq details, main .photo-tall, main .peek__photo, main .contact-list li, main .team-more li, main .gallery button'
  );
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -10% 0px' });
  targets.forEach((el) => {
    if (el.classList.contains('rv')) return;
    const sibs = [...el.parentElement.children];
    el.style.setProperty('--d', `${Math.min(sibs.indexOf(el), 6) * 70}ms`);
    el.classList.add('rv'); io.observe(el);
  });
  // page heads rise in word by word too
  document.querySelectorAll('main .page-head h1').forEach((h) => h.classList.add('rise'));

  const cards = still() ? [] : [...document.querySelectorAll('.card')];
  const move = (e) => {
    if (e.pointerType !== 'mouse') return;
    const c = e.currentTarget, r = c.getBoundingClientRect();
    c.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`);
    c.style.setProperty('--rx', `${-((e.clientY - r.top) / r.height - 0.5) * 8}deg`);
  };
  const leave = (e) => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg'); };
  cards.forEach((c) => { c.addEventListener('pointermove', move); c.addEventListener('pointerleave', leave); });
  return () => {
    io.disconnect();
    cards.forEach((c) => { c.removeEventListener('pointermove', move); c.removeEventListener('pointerleave', leave); });
  };
}

export default function Motion() {
  const { pathname } = useLocation();
  const [splash, setSplash] = useState(() => !still());
  const [curtain, setCurtain] = useState(false);
  const first = useRef(true);

  // opening animation: the mark draws, the name fades up, the screen lifts away
  useEffect(() => {
    if (!splash) return undefined;
    document.documentElement.classList.add('is-splash');
    const t1 = setTimeout(() => document.querySelector('.splash')?.classList.add('out'), 1350);
    const t2 = setTimeout(() => { setSplash(false); document.documentElement.classList.remove('is-splash'); }, 2150);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [splash]);

  // page change: a forest curtain lifts off the new page
  useEffect(() => {
    if (first.current) { first.current = false; return undefined; }
    if (still()) return undefined;
    setCurtain(true);
    const t = setTimeout(() => setCurtain(false), 620);
    return () => clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    let cleanup = () => {};
    const id = requestAnimationFrame(() => { mountFields(); cleanup = mountReveal(); });
    return () => { cancelAnimationFrame(id); cleanup(); };
  }, [pathname]);

  return (
    <>
      {splash && (
        <div className="splash" aria-hidden="true">
          <div className="splash__in"><TattvaMark className="splash__mark" /><span className="splash__word">tattva.ai</span></div>
        </div>
      )}
      {curtain && <div className="ptx" aria-hidden="true" />}
    </>
  );
}
