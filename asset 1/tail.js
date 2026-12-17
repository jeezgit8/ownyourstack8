/* The campus page's ending (Ziv, 02-Dec-2026): the rent-or-own receipt tears over the finished campus, then the
   cross-it-out close. Both are ported from their own pages (rent-or-own/index.html, cross-it-out/assets/page.js) and
   scoped to their wrappers (.oys-tear, .oys-own), so they never touch the campus above them.
   Motion runs only under html.js-motion (the core sets it); otherwise every beat shows its finished state in CSS. */
(() => {
  "use strict";
  const root = document.documentElement;
  const tear = document.getElementById("tear");
  const own = document.querySelector(".oys-own");
  if (!tear || !own) return;
  const $$ = (sel, el) => Array.from((el || document).querySelectorAll(sel));

  /* ---------- the stylesheet is loaded without blocking the first paint: wait for it before measuring ---------- */
  const cssReady = new Promise((res) => {
    const link = document.querySelector('link[href="/campus/tail.css"]');
    const ok = () => link && link.sheet && link.media === "all";
    if (!link || ok()) return res();
    link.addEventListener("load", () => setTimeout(res, 0), { once: true });
    setTimeout(res, 4000);
  });
  const fontsReady = Promise.race([
    document.fonts ? Promise.all(['700 100px "Space Grotesk"', '600 100px "Space Grotesk"'].map((f) => document.fonts.load(f).catch(() => null))) : Promise.resolve(),
    new Promise((r) => setTimeout(r, 2000)),
  ]);

  /* ---------- the tally in the header steps aside once the receipt takes over ---------- */
  /* read from the scroll position, not an observer: a jump straight past the receipt (a link, a hard fling) never
     intersects it, and the tally would stay up over the close */
  const tailEl = document.getElementById("tail");
  let tailTick = 0;
  const tailOn = () => { tailTick = 0; root.classList.toggle("tail-on", tailEl.getBoundingClientRect().top < innerHeight * 0.45); };
  addEventListener("scroll", () => { if (!tailTick) tailTick = requestAnimationFrame(tailOn); }, { passive: true });
  addEventListener("resize", tailOn, { passive: true });
  tailOn();
  if ("IntersectionObserver" in window) {
    /* the phone bar steps aside while one of the ending's own buttons is on screen (one button, never two) */
    const seen = new Set();
    const ctaIO = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      root.classList.toggle("close-seen", seen.size > 0);
    });
    $$(".oys-own a.btn[data-cta]").forEach((a) => ctaIO.observe(a));
  }

  /* ---------- cross-it-out: type fitted to its column, letter splits (from page.js) ---------- */
  const ctx = document.createElement("canvas").getContext("2d");
  let capCache = 0;
  const capRatio = () => {
    if (capCache) return capCache;
    ctx.font = '700 100px "Space Grotesk"';
    capCache = (ctx.measureText("H").actualBoundingBoxAscent || 70) / 100;
    return capCache;
  };
  const contentWidth = (el) => { const cs = getComputedStyle(el); return el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); };
  const fitSize = (w, avail, max) => (w && avail ? Math.min((100 * avail) / w, max || Infinity) : 0);
  function width100(el) {
    const cs = getComputedStyle(el);
    const fsz = parseFloat(cs.fontSize) || 100;
    const ls = cs.letterSpacing === "normal" ? 0 : (parseFloat(cs.letterSpacing) / fsz) * 100;
    ctx.font = cs.fontWeight + " 100px " + cs.fontFamily;
    let t = el.textContent.replace(/\s+/g, " ").trim();
    if (cs.textTransform === "uppercase") t = t.toUpperCase();
    const chars = Array.from(t);
    if (el.classList.contains("is-split")) return chars.reduce((s, c) => s + ctx.measureText(c).width + ls, 0);
    return ctx.measureText(t).width + ls * chars.length;
  }
  function fitAll() {
    const fits = $$("[data-fit]", own);
    const fw = fits.map((e) => [width100(e), contentWidth(e.parentElement) * (parseFloat(e.dataset.share) || 1) * 0.995]);
    fits.forEach((e, i) => (e.style.fontSize = fitSize(fw[i][0], fw[i][1], parseFloat(e.dataset.max)).toFixed(2) + "px"));
  }
  function splitChars(el) {
    if (el.classList.contains("is-split")) return;
    const frag = document.createDocumentFragment();
    let i = 0;
    el.textContent.split(" ").forEach((word, wi) => {
      if (wi) frag.appendChild(document.createTextNode(" "));
      const w = document.createElement("span");
      w.className = "w";
      w.setAttribute("aria-hidden", "true");
      for (const c of word) {
        const ch = document.createElement("span");
        ch.className = "ch";
        ch.style.setProperty("--i", String(i++));
        ch.textContent = c;
        w.appendChild(ch);
      }
      frag.appendChild(w);
    });
    el.replaceChildren(frag);
    el.classList.add("is-split");
  }

  /* ---------- cross-it-out: the gold pen (strikes what we already replaced, circles what we own) ---------- */
  function rng(seed) {
    let a = seed >>> 0;
    return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const f1 = (v) => v.toFixed(1);
  function strokeD(x0, x1, y, fs, r, rise) {
    const amp = fs * 0.028;
    let px = x0, py = y + rise / 2 + (r() - 0.5) * amp;
    let d = "M" + f1(px) + " " + f1(py);
    for (let i = 1; i <= 3; i++) {
      const x = x0 + ((x1 - x0) * i) / 3;
      const yy = y + rise / 2 - (rise * i) / 3 + (r() - 0.5) * amp * 2;
      d += " C" + [px + (x - px) / 3, py + (r() - 0.5) * amp * 2, x - (x - px) / 3, yy + (r() - 0.5) * amp * 2, x, yy].map(f1).join(" ");
      px = x; py = yy;
    }
    return d;
  }
  function strikeD(x0, x1, y, fs, seed) {
    const r = rng(seed);
    return strokeD(x0, x1, y, fs, r, fs * (0.05 + r() * 0.06)) + " q" + f1(fs * 0.05) + " " + f1(-fs * 0.012) + " " + f1(-fs * 0.035) + " " + f1(fs * 0.075);
  }
  function boxD(x0, y0, x1, y1, seed) {
    const r = rng(seed);
    const j = () => (r() - 0.5) * 6;
    const pts = [[x0 + j(), y0 + j()], [x1 + j(), y0 + j()], [x1 + j(), y1 + j()], [x0 + j(), y1 + j()], [x0 + 18 + j(), y0 - 4 + j()]];
    let d = "M" + f1(pts[0][0]) + " " + f1(pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i];
      d += " Q" + f1((ax + bx) / 2 + j() * 1.5) + " " + f1((ay + by) / 2 + j() * 1.5) + " " + f1(bx) + " " + f1(by);
    }
    return d;
  }
  const SVGNS = "http://www.w3.org/2000/svg";
  function penIn(host) {
    let svg = host.querySelector(":scope > svg.pen");
    if (!svg) {
      svg = document.createElementNS(SVGNS, "svg");
      svg.setAttribute("class", "pen");
      svg.setAttribute("aria-hidden", "true");
      svg.setAttribute("focusable", "false");
      const p = document.createElementNS(SVGNS, "path");
      p.setAttribute("pathLength", "1");
      svg.appendChild(p);
      host.appendChild(svg);
    }
    return svg;
  }
  function placePens() {
    const jobs = [];
    $$(".sl.done", own).forEach((l, i) => jobs.push({ kind: "strike", host: l, el: l.querySelector(".nm"), seed: 4211 + i * 613, min: 3, max: 4 }));
    $$ (".fig:not(.crm-editorial-product)", own).forEach((f, i) => jobs.push({ kind: "box", host: f, el: f.querySelector("img"), seed: 9001 + i * 37 }));
    jobs.forEach((j) => {
      j.svg = penIn(j.host);
      if (j.kind === "strike") {
        j.mk = document.createElement("span");
        j.mk.style.cssText = "display:inline-block;width:0;height:0;vertical-align:baseline";
        j.el.appendChild(j.mk);
      }
    });
    jobs.forEach((j) => {
      j.hr = j.host.getBoundingClientRect();
      j.er = j.el.getBoundingClientRect();
      j.fs = parseFloat(getComputedStyle(j.el).fontSize);
      if (j.mk) j.base = j.mk.getBoundingClientRect().top - j.hr.top;
    });
    const cap = capRatio();
    jobs.forEach((j) => {
      if (j.mk) j.mk.remove();
      const W = j.hr.width, H = j.hr.height;
      const ex0 = j.er.left - j.hr.left, ex1 = j.er.right - j.hr.left;
      let d, sw;
      if (j.kind === "strike") {
        d = strikeD(ex0 - j.fs * 0.05, ex1 + j.fs * 0.03, j.base - cap * j.fs * 0.56, j.fs, j.seed);
        sw = Math.max(j.min, Math.min(j.max, j.fs * 0.085));
      } else {
        const t = j.er.top - j.hr.top;
        d = boxD(ex0 - 9, t - 9, ex1 + 9, t + j.er.height + 9, j.seed);
        sw = 5;
      }
      j.svg.setAttribute("viewBox", "0 0 " + W.toFixed(0) + " " + H.toFixed(0));
      j.svg.firstChild.setAttribute("d", d);
      j.svg.firstChild.style.strokeWidth = sw.toFixed(1) + "px";
    });
    root.classList.add("has-pens");
  }

  /* ---------- start: after the stylesheet, the fonts and the first paint ---------- */
  const afterPaint = (fn) => requestAnimationFrame(() => requestAnimationFrame(fn));
  const debounce = (fn, ms) => { let t; return () => { clearTimeout(t); t = setTimeout(fn, ms); }; };
  let relayout = null, lastW = innerWidth;
  addEventListener("resize", debounce(() => { if (innerWidth === lastW || !relayout) return; lastW = innerWidth; relayout(); }, 200));

  const still = () => { root.classList.remove("tail-motion"); fitAll(); relayout = fitAll; };
  Promise.all([cssReady, fontsReady]).then(() => afterPaint(() => {
    const motion = root.classList.contains("js-motion") && window.gsap && window.ScrollTrigger;
    if (!motion) return still();
    const gsap = window.gsap, ST = window.ScrollTrigger;
    gsap.registerPlugin(ST);
    /* the motion states (tail.css, html.tail-motion) apply only from here; any failure puts the finished states back */
    root.classList.add("tail-motion");
    const gctx = gsap.context(() => startMotion(gsap, ST));
    if (!window.__tailStarted) {
      gctx.revert();
      still();
      const h = window.__scroll;
      if (h && Array.isArray(h.errors)) h.errors.push("tail: motion did not start, finished states shown");
    }
  }));

  function startMotion(gsap, ST) {
    try { build(gsap, ST); } catch (e) { window.__tailStarted = false; const h = window.__scroll; if (h && Array.isArray(h.errors)) h.errors.push("tail: " + String(e && e.message).slice(0, 160)); }
  }
  function build(gsap, ST) {
    const coarse = matchMedia("(pointer:coarse)").matches;
    const SCRUB = coarse ? 0.35 : 0.7;          /* the receipt (rent-or-own) */
    const scrub = matchMedia("(hover: none)").matches ? 0.25 : 0.5;   /* the close (cross-it-out) */
    const GOLD = "#dfb647";

    // The replacement receipt has its own reversible scroll renderer.
    window.dispatchEvent(new Event('ldi-ready'));

    /* == the close (cross-it-out B05-B10) == */
    const splitEls = $$("[data-chars]", own);
    splitEls.forEach(splitChars);
    fitAll();
    placePens();
    relayout = () => { fitAll(); placePens(); ST.refresh(); };
    const once = (el, start, fn) => ST.create({ trigger: el, start, onEnter: fn, onLeave: fn });
    splitEls.forEach((el) => once(el, "top 98%", () => el.classList.add("in")));
    $$("[data-rise]", own).forEach((el) => once(el, "top 98%", () => el.classList.add("in")));
    /* what we own gets circled as it arrives (struck = rented, circled = ours) */
    $$ (".fig:not(.crm-editorial-product)", own).forEach((f) => gsap.fromTo(f, { "--t": 0 }, { "--t": 1, ease: "power1.inOut", scrollTrigger: { trigger: f, start: "top 82%", end: "top 30%", scrub } }));
    /* only the course platforms we already replaced get struck */
    $$(".sl.done", own).forEach((l) => gsap.fromTo(l, { "--t": 0 }, { "--t": 1, ease: "power1.inOut", scrollTrigger: { trigger: l, start: "top 80%", end: "top 58%", scrub } }));
    /* CRM editorial motion is controlled exclusively by crm-editorial.js. */
    /* the K and M build themselves above the last ask */
    const km = document.getElementById("km-big");
    once(km, "top 92%", () => km.classList.add("in"));
    window.__tailStarted = true;
    /* the receipt's pinned height changed the page: the campus remeasures its marks on body resize; the triggers here */
    requestAnimationFrame(() => ST.refresh());
  }
})();
