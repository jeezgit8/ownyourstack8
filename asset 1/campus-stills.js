/* Campus world: the rendered 3D campus from the original site, played as a scroll-driven camera.
   Five rendered shots (rent → gate → hall → CRM → owned), each with a tall (phone) and wide (desktop) render.
   Scroll drives a slow push-in on each shot and a fly-through cross-fade into the next one.
   Replaces the old flat canvas reconstruction; same canvas, same tally and handoff hooks. */
(() => {
  'use strict';
  window.__campusApp = true;
  const root = document.documentElement;
  root.classList.remove('mode-world', 'world-live', 'sign-live');
  root.classList.add('mode-stills');

  const c = document.querySelector('#reconstructed-world');
  if (!c) return;
  const g = c.getContext('2d');
  const marks = [...document.querySelectorAll('[data-mark]')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const END = 10.5;

  // Each shot: when it is fully on screen (from..to, in beat units from data-w),
  // and the point the camera pushes toward (fraction of the image) for tall and wide renders.
  const SHOTS = [
    { name: 'rent', from: 0,    to: 1.0,  tall: [0.50, 0.78], wide: [0.63, 0.56] },
    { name: 'gate', from: 1.7,  to: 2.9,  tall: [0.50, 0.70], wide: [0.62, 0.62] },
    { name: 'hall', from: 3.6,  to: 6.2,  tall: [0.50, 0.55], wide: [0.64, 0.52] },
    { name: 'crm',  from: 6.9,  to: 8.9,  tall: [0.48, 0.52], wide: [0.62, 0.50] },
    { name: 'own',  from: 9.8,  to: END,  tall: [0.50, 0.58], wide: [0.62, 0.55] },
  ];
  const PUSH = 0.06;      // zoom gained while a shot holds
  const FLY = 0.32;       // extra zoom on the outgoing shot as it flies into the next
  const ARRIVE = 0.14;    // incoming shot starts this much zoomed in and settles

  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const mix = (a, b, t) => a + (b - a) * t;
  const ease = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };

  let W = 0, H = 0, D = 1, set = 'wide', dirty = true;
  const imgs = { tall: {}, wide: {} };
  function load(kind, name) {
    if (imgs[kind][name]) return imgs[kind][name];
    const im = new Image();
    im.decoding = 'async';
    im.onload = () => { dirty = true; };
    im.src = `asset%202/world-${name}-${kind}.webp`;
    imgs[kind][name] = im;
    return im;
  }
  const ready = (im) => im && im.complete && im.naturalWidth > 0;

  // Load the first shot right away; the rest once the page has painted.
  function preload(kind) {
    load(kind, reduced ? 'own' : 'rent');
    const rest = () => SHOTS.forEach((s) => load(kind, s.name));
    if (document.readyState === 'complete') setTimeout(rest, 50);
    else addEventListener('load', () => setTimeout(rest, 50), { once: true });
  }

  function progress() {
    const vh = innerHeight, y = scrollY;
    const pts = marks.map((e, i) => [i === 0 ? 0 : e.getBoundingClientRect().top + y - vh * Number(e.dataset.markAt || 0), Number(e.dataset.w)]);
    for (let i = 1; i < pts.length; i++) pts[i][0] = Math.max(pts[i][0], pts[i - 1][0] + 1);
    for (let i = 1; i < pts.length; i++) if (y < pts[i][0]) return mix(pts[i - 1][1], pts[i][1], clamp((y - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0])));
    return END;
  }

  // Draw one render as "cover", zoomed by s around its focal point.
  function shot(s, zoom, alpha) {
    const im = load(set, s.name);
    if (!ready(im) || alpha <= 0) return false;
    const iw = im.naturalWidth, ih = im.naturalHeight;
    const base = Math.max(W / iw, H / ih);
    const [fx, fy] = s[set];
    // Where the focal point sits on screen in the plain cover fit; zoom about that spot.
    const sx = (W - iw * base) / 2 + fx * iw * base;
    const sy = (H - ih * base) / 2 + fy * ih * base;
    const k = base * zoom;
    g.globalAlpha = alpha;
    g.drawImage(im, sx - fx * iw * k, sy - fy * ih * k, iw * k, ih * k);
    g.globalAlpha = 1;
    return true;
  }

  function size() {
    D = Math.min(devicePixelRatio || 1, 2);
    W = c.clientWidth; H = c.clientHeight;
    c.width = Math.round(W * D); c.height = Math.round(H * D);
    const next = W / Math.max(1, H) < 0.9 ? 'tall' : 'wide';
    if (next !== set || !imgs[next].rent) { set = next; preload(set); }
    dirty = true;
  }

  const tally = document.querySelector('#tally');
  const nRent = document.querySelector('#n-rent');
  const nOwn = document.querySelector('#n-own');
  let lastN = -1;
  function count(p) {
    const n = Math.min(22, Math.floor(p * 22 + 0.001));
    if (n === lastN || !tally) return;
    lastN = n;
    nRent.textContent = 22 - n;
    nOwn.textContent = n;
    tally.classList.toggle('is-done', n === 22);
    tally.setAttribute('aria-label', `${22 - n} rented, ${n} owned`);
  }

  function paint() {
    dirty = false;
    const w = reduced ? END : progress();
    count(clamp(w / END));

    g.setTransform(D, 0, 0, D, 0, 0);
    g.fillStyle = '#101419';
    g.fillRect(0, 0, W, H);

    // Find the shot we are in, or the pair we are flying between.
    let i = SHOTS.findIndex((s) => w <= s.to);
    if (i < 0) i = SHOTS.length - 1;
    const cur = SHOTS[i];
    if (w >= cur.from || i === 0) {
      const t = cur.to > cur.from ? clamp((w - cur.from) / (cur.to - cur.from)) : 1;
      if (!shot(cur, 1 + PUSH * ease(t), 1)) fallback(i);
    } else {
      const prev = SHOTS[i - 1];
      const t = ease((w - prev.to) / (cur.from - prev.to));
      const drew = shot(prev, 1 + PUSH + FLY * t, 1);
      if (!shot(cur, 1 + ARRIVE * (1 - t), drew ? t : 1) && !drew) fallback(i - 1);
    }

    // The curtain handoff into the receipt dims the world, as before.
    const handoff = window.campusHandoffState?.();
    const center = handoff?.active ? handoff.center : 0;
    if (center) { g.fillStyle = `rgba(0,0,0,${center})`; g.fillRect(0, 0, W, H); }
  }

  // While a shot is still loading, show the nearest one that has arrived.
  function fallback(i) {
    for (let d = 1; d < SHOTS.length; d++) {
      for (const j of [i - d, i + d]) if (SHOTS[j] && shot(SHOTS[j], 1, 1)) return;
    }
  }

  function loop() { if (dirty) paint(); requestAnimationFrame(loop); }
  addEventListener('scroll', () => { dirty = true; }, { passive: true });
  addEventListener('resize', size);
  size();
  loop();

  const bar = document.querySelector('#ctabar');
  const hero = document.querySelector('#hero-cta');
  if (bar && hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => bar.classList.toggle('is-on', !e.isIntersecting)).observe(hero);
  }
})();
