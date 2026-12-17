/* Own Your Stack: the campus, in real 3D.
   A low-poly school campus (Three.js) that the scroll flies through: the rented grey campus at night, in through the
   gate, up to the course hall's screen, across to the CRM house, then back out to the finished campus at sunset with
   the KM letters on the gate. Each rented building is rebuilt in gold or teal as the header tally counts it over.
   Falls back to the rendered stills (campus-stills.js) without WebGL, on low-end devices and under reduced motion. */
import * as THREE from 'three';
// Bundled in, so the page needs no module loading and works even when opened straight from disk.
import learnScreen from './screen-learn.webp';
import crmScreen from '../asset 2/B07-our-crm.webp';

const root = document.documentElement;
window.__campusApp = true;
root.classList.remove('mode-world', 'world-live', 'sign-live');

const canvas = document.querySelector('#reconstructed-world');
const poster = document.querySelector('.world-poster');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Stills only when asked (?world=0) or when the visitor is saving data; slow devices are caught by the frame check below.
const params = new URLSearchParams(location.search), conn = navigator.connection || {};
const lowEnd = params.get('world') === '0' || conn.saveData === true || /(^|-)2g$/.test(conn.effectiveType || '');

function useStills() {
  root.classList.add('mode-stills');
  if (poster) poster.remove();
  const s = document.createElement('script');
  s.src = 'asset%201/campus-stills.js';
  document.body.append(s);
}

let renderer = null;
if (!reduced && !lowEnd && canvas) {
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  } catch (e) { renderer = null; }
}
if (!renderer) useStills();
else start();

function start() {
  root.classList.add('mode-stills', 'world-3d');
  const END = 10.5;
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const mix = (a, b, t) => a + (b - a) * t;
  const ease = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
  const band = (w, a, b) => ease((w - a) / (b - a));
  const col = (h) => new THREE.Color(h);

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 400);

  /* ---------- textures, all drawn here so the page ships no extra images ---------- */
  function canvasTex(w, h, draw, repeat = true) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  }
  const corrugated = canvasTex(128, 128, (g, w, h) => {
    g.fillStyle = '#9aa1a8'; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 16) {
      const gr = g.createLinearGradient(x, 0, x + 16, 0);
      gr.addColorStop(0, '#7d848c'); gr.addColorStop(0.45, '#b4bac0'); gr.addColorStop(1, '#6f767e');
      g.fillStyle = gr; g.fillRect(x, 0, 16, h);
    }
  });
  function marble(base, vein, light) {
    return canvasTex(512, 512, (g, w, h) => {
      g.fillStyle = base; g.fillRect(0, 0, w, h);
      const glow = g.createRadialGradient(w * 0.3, h * 0.2, 10, w * 0.5, h * 0.5, w * 0.8);
      glow.addColorStop(0, light); glow.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = glow; g.globalAlpha = 0.5; g.fillRect(0, 0, w, h); g.globalAlpha = 1;
      let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 9; i++) {
        g.beginPath();
        let x = rnd() * w, y = rnd() * h; g.moveTo(x, y);
        for (let k = 0; k < 6; k++) { const nx = x + (rnd() - 0.3) * 180, ny = y + (rnd() - 0.5) * 140; g.quadraticCurveTo((x + nx) / 2 + (rnd() - 0.5) * 60, (y + ny) / 2 + (rnd() - 0.5) * 60, nx, ny); x = nx; y = ny; }
        g.strokeStyle = vein; g.globalAlpha = 0.18 + rnd() * 0.3; g.lineWidth = 1 + rnd() * 2.4; g.stroke();
      }
      g.globalAlpha = 1;
    });
  }
  const goldTex = marble('#e8be55', '#8a6418', '#fff1c4');
  const tealTex = marble('#8fd2d8', '#2f7f8c', '#e6fbfb');
  const tiles = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#80878d'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#5c6369'; g.lineWidth = 4;
    for (let y = 0; y <= h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); const off = (y / 32) % 2 ? 32 : 0; for (let x = off; x <= w; x += 64) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 32); g.stroke(); } }
  });

  /* ---------- sky ---------- */
  const skyU = { top: { value: col('#0b1220') }, mid: { value: col('#1d2a3b') }, low: { value: col('#121821') } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(180, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: skyU,
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 top, mid, low; varying vec3 vP; void main(){ float h = vP.y; vec3 c = h > 0.02 ? mix(mid, top, smoothstep(0.02, 0.45, h)) : mix(mid, low, smoothstep(0.02, -0.12, h)); gl_FragColor = vec4(c, 1.0);\n#include <colorspace_fragment>\n}',
  }));
  scene.add(sky);
  scene.fog = new THREE.Fog(col('#121821'), 40, 120);

  /* ---------- light ---------- */
  const hemi = new THREE.HemisphereLight(col('#9fb4d4'), col('#1b2026'), 1.1);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(col('#c8d6ff'), 1.6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1536, 1536);
  Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 1, far: 60 });
  sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);
  const fill = new THREE.AmbientLight(col('#ffffff'), 0.4);
  scene.add(fill);

  /* ---------- helpers ---------- */
  const std = (o) => new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.75, metalness: 0.0 }, o));
  function mesh(geo, mat, x = 0, y = 0, z = 0, parent = scene) {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
  }
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  function gable(w, d, rh, o = 0.14) {
    const s = new THREE.Shape(); s.moveTo(-d / 2 - o, 0); s.lineTo(d / 2 + o, 0); s.lineTo(0, rh); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: w + 2 * o, bevelEnabled: false });
    g.rotateY(Math.PI / 2); g.translate(-(w + 2 * o) / 2, 0, 0); return g;
  }
  function pyramid(w, rh, o = 0.12) { const g = new THREE.ConeGeometry((w / 2 + o) * Math.SQRT2, rh, 4, 1); g.rotateY(Math.PI / 4); g.translate(0, rh / 2, 0); return g; }

  /* ---------- the ground ---------- */
  const slab = mesh(box(19, 0.6, 19), std({ color: col('#262b31'), roughness: 0.9 }), 0, -0.3, 0); slab.castShadow = false;
  const rimMat = std({ color: col('#e7c25d'), emissive: col('#e7c25d'), emissiveIntensity: 0 });
  const rim = mesh(box(19.08, 0.06, 19.08), rimMat, 0, -0.42, 0); rim.castShadow = false;
  const grass = mesh(box(16.4, 0.12, 15.6), std({ color: col('#40654c'), roughness: 1 }), 0, 0.06, -0.6); grass.castShadow = false;
  const road = mesh(box(19, 0.02, 1.6), std({ color: col('#1d2126'), roughness: 0.95 }), 0, 0.01, 8.6); road.castShadow = false;
  const pathMat = std({ map: tiles, roughness: 0.9 });
  function path(w, d, x, z) {
    const t = tiles.clone(); t.needsUpdate = true; t.repeat.set(w / 1.2, d / 1.2);
    const m = mesh(box(w, 0.04, d), std({ map: t, roughness: 0.9 }), x, 0.14, z); m.castShadow = false; return m;
  }
  path(1.8, 11.2, 0, 2.2);   // gate to hall
  path(13, 1.3, 0, 0.6);     // cross path
  path(1.2, 2.6, 4.3, 1.8);  // to the CRM house
  void pathMat;

  /* ---------- buildings ---------- */
  const buildings = [];
  function building(spec) {
    const { x, z, w, d, h, roof = 'gable', rh = 1.1, name, own, tone = 'gold', at, labelY = 0, screen } = spec;
    const grp = new THREE.Group(); grp.position.set(x, 0.12, z); scene.add(grp);
    const rentTex = corrugated.clone(); rentTex.needsUpdate = true; rentTex.repeat.set(Math.max(1, w * 1.4), Math.max(1, h * 0.6));
    const rentMat = std({ map: rentTex, color: col('#c3c8cd'), roughness: 0.6, metalness: 0.15 });
    const rentRoofMat = std({ map: rentTex, color: col('#9ca3aa'), roughness: 0.55, metalness: 0.2 });
    const wallMap = tone === 'gold' ? goldTex : tealTex, roofMap = tone === 'gold' ? tealTex : goldTex;
    const ownMat = std({ map: wallMap, roughness: 0.35, metalness: 0.05 });
    const ownRoofMat = std({ map: roofMap, roughness: 0.3, metalness: 0.05 });
    mesh(box(w, h, d), rentMat, 0, h / 2, 0, grp);
    const rg = roof === 'gable' ? gable(w, d, rh) : roof === 'pyramid' ? pyramid(w, rh) : box(w + 0.2, 0.18, d + 0.2);
    const rentRoof = mesh(rg, rentRoofMat, 0, roof === 'flat' ? h + 0.09 : h, 0, grp);
    if (roof === 'flat') mesh(box(0.5, 0.35, 0.5), rentRoofMat, w * 0.25, h + 0.35, -d * 0.15, grp);
    // The rebuilt shell: rises from the ground over the grey one, then its roof drops in.
    const shell = new THREE.Group(); grp.add(shell);
    const ownWall = mesh(box(w + 0.05, h, d + 0.05), ownMat, 0, h / 2, 0, shell);
    const ownRoof = mesh(rg, ownRoofMat, 0, roof === 'flat' ? h + 0.1 : h + 0.01, 0, grp);
    ownRoof.scale.setScalar(1.03);
    shell.scale.y = 0.0001; ownWall.visible = false; ownRoof.visible = false;
    // Windows: dark when rented, warm when owned.
    const winMat = std({ color: col('#202833'), emissive: col('#ffcf7a'), emissiveIntensity: 0, roughness: 0.3 });
    const floors = Math.max(1, Math.round(h / 1.1)), cols = Math.max(1, Math.round(w / 0.9));
    for (let f = 0; f < floors; f++) for (let c = 0; c < cols; c++) {
      const wx = -w / 2 + (c + 0.5) * (w / cols), wy = (f + 0.55) * (h / floors);
      if (screen && f === floors - 1) continue;
      mesh(box(0.34, 0.42, 0.04), winMat, wx, wy, d / 2 + 0.05, grp).castShadow = false;
      if (d > 1.2) mesh(box(0.04, 0.42, 0.34), winMat, w / 2 + 0.05, wy, (c % 2 ? -0.3 : 0.3) * Math.min(1, d / 2), grp).castShadow = false;
    }
    let screenMat = null;
    if (screen) {
      const tex = new THREE.TextureLoader().load(screen.src, (t) => { t.colorSpace = THREE.SRGBColorSpace; dirty = true; });
      tex.anisotropy = 8;
      screenMat = new THREE.MeshBasicMaterial({ map: tex, color: col('#2a3038'), toneMapped: false });
      mesh(box(screen.w + 0.14, screen.h + 0.14, 0.08), std({ color: col('#0d0f12'), roughness: 0.4 }), 0, screen.y, d / 2 + 0.12, grp);
      const s = mesh(new THREE.PlaneGeometry(screen.w, screen.h), screenMat, 0, screen.y, d / 2 + 0.165, grp); s.castShadow = false;
    }
    // The sign: a hanging card with the tool's name and whether it is rented or owned.
    const sign = makeSign(name, false);
    const signY = (roof === 'flat' ? h + 0.5 : h + rh * 0.6) + 0.45 + labelY;
    sign.sprite.position.set(0, signY, d / 2 + 0.2);
    grp.add(sign.sprite);
    const b = { grp, shell, ownWall, ownRoof, rentRoof, winMat, screenMat, sign, name, own, at, t: -1 };
    buildings.push(b);
    return b;
  }

  function signCanvas(name, owned) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 224;
    const g = c.getContext('2d');
    const r = 26;
    g.fillStyle = 'rgba(0,0,0,0.28)'; roundRect(g, 14, 22, 484, 190, r); g.fill();
    g.fillStyle = owned ? '#f6dc8f' : '#f3f4f5'; roundRect(g, 8, 10, 484, 190, r); g.fill();
    g.fillStyle = '#12161b'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '600 68px "Space Grotesk", Inter, system-ui, sans-serif';
    g.fillText(name, 250, 78, 440);
    g.fillStyle = owned ? '#2b2210' : '#101317'; roundRect(g, 46, 128, 408, 52, 12); g.fill();
    g.fillStyle = owned ? '#f6dc8f' : '#ffffff'; g.font = '700 36px Inter, system-ui, sans-serif';
    g.fillText(owned ? 'Owned' : 'Rent due', 250, 155);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    return t;
  }
  function roundRect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function makeSign(name, owned) {
    const mat = new THREE.SpriteMaterial({ map: signCanvas(name, owned), transparent: true, depthWrite: false, fog: false });
    const sprite = new THREE.Sprite(mat); sprite.scale.set(1.55, 0.68, 1); sprite.renderOrder = 5;
    return { sprite, mat, owned };
  }

  // Rented name, owned name, and the beat (data-w units) where it is rebuilt.
  building({ x: 0, z: -4.6, w: 5.2, d: 2.8, h: 3.0, rh: 1.6, name: 'Kajabi', own: 'KM Learn', tone: 'gold', at: 3.2,
    screen: { src: learnScreen, w: 3.4, h: 1.96, y: 1.55 }, labelY: 0.1 });
  building({ x: 2.95, z: -5.6, w: 1.0, d: 1.0, h: 4.4, roof: 'pyramid', rh: 1.1, name: 'LifterLMS', own: 'KM Learn', tone: 'teal', at: 3.6, labelY: -0.2 });
  building({ x: -4.4, z: -3.2, w: 2.8, d: 2.2, h: 2.3, roof: 'flat', name: 'Memberium', own: 'KM Members', tone: 'teal', at: 1.4 });
  building({ x: -2.6, z: -6.2, w: 2.0, d: 1.4, h: 1.9, roof: 'flat', name: 'Drip', own: 'KM Flows', tone: 'gold', at: 5.6 });
  building({ x: 4.4, z: -1.5, w: 2.6, d: 2.4, h: 2.7, rh: 1.3, name: 'Keap', own: 'KM Hub', tone: 'teal', at: 6.3,
    screen: { src: crmScreen, w: 2.2, h: 1.05, y: 1.45 } });
  building({ x: 5.6, z: -5.6, w: 1.8, d: 1.6, h: 2.2, rh: 1.0, name: 'GoHighLevel', own: 'KM Hub', tone: 'gold', at: 7.2 });
  building({ x: 5.4, z: 2.8, w: 1.3, d: 1.3, h: 3.2, roof: 'pyramid', rh: 1.0, name: 'Mailchimp', own: 'KM Mail', tone: 'gold', at: 7.9 });
  building({ x: -4.6, z: 1.6, w: 2.6, d: 1.8, h: 1.8, roof: 'flat', name: 'LearnDash', own: 'KM Learn', tone: 'gold', at: 2.6 });
  building({ x: -5.2, z: 4.6, w: 1.8, d: 1.4, h: 1.2, roof: 'flat', name: 'Booking tool', own: 'KM Book', tone: 'teal', at: 8.6 });
  building({ x: -2.0, z: 3.4, w: 1.3, d: 1.0, h: 0.95, roof: 'flat', name: 'Form builder', own: 'KM Forms', tone: 'gold', at: 9.0 });
  building({ x: 2.2, z: 3.6, w: 1.3, d: 1.0, h: 0.95, roof: 'flat', name: 'WP Fusion', own: 'KM Sync', tone: 'teal', at: 9.3 });
  // The one already owned from the start.
  const yours = building({ x: 3.5, z: 5.6, w: 1.4, d: 1.2, h: 1.0, roof: 'pyramid', rh: 0.8, name: 'Yours', own: 'Yours', tone: 'gold', at: -1 });

  /* ---------- the gate, and the KM letters that rise on it at the end ---------- */
  const gateRent = std({ map: corrugated, color: col('#b8bec4'), roughness: 0.6, metalness: 0.15 });
  const gate = new THREE.Group(); gate.position.set(0, 0.12, 6.7); scene.add(gate);
  const pL = mesh(box(0.7, 2.6, 0.7), gateRent, -1.75, 1.3, 0, gate);
  const pR = mesh(box(0.7, 2.6, 0.7), gateRent, 1.75, 1.3, 0, gate);
  const beam = mesh(box(4.4, 0.5, 0.9), gateRent, 0, 2.85, 0, gate);
  const gateGold = std({ map: goldTex, roughness: 0.35 }), gateTeal = std({ map: tealTex, roughness: 0.35 });
  mesh(box(0.06, 1.2, 0.06), std({ color: col('#20252b') }), -3.2, 0.6, 0.6, gate); // flagpole
  const flag = mesh(box(0.7, 0.45, 0.02), std({ color: col('#c9ced3'), emissive: col('#f2cf74'), emissiveIntensity: 0 }), -2.82, 1.0, 0.6, gate);
  function letter(points) {
    const s = new THREE.Shape();
    const k = 0.052;
    points.forEach(([px, py], i) => (i ? s.lineTo(px * k, (33 - py) * k) : s.moveTo(px * k, (33 - py) * k)));
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.42, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 });
    g.translate(0, 0, -0.21); return g;
  }
  const kGeo = letter([[0, 33], [9, 33], [9, 24], [11.1, 24], [11.1, 33], [30, 33], [15.6, 16.5], [30, 0], [11.1, 0], [11.1, 9], [9, 9], [9, 0], [0, 0]]);
  const mGeo = letter([[34, 33], [47.9, 33], [47.9, 23.4], [50.1, 23.4], [50.1, 33], [64, 33], [64, 0], [49, 15], [34, 0]]);
  const letters = new THREE.Group(); letters.position.set(-1.66, 3.1, 0); gate.add(letters);
  mesh(kGeo, gateGold, 0, 0, 0, letters); mesh(mGeo, gateTeal, 0, 0, 0, letters);
  letters.scale.set(1, 0.0001, 1); letters.visible = false;

  /* ---------- trees, lamps, benches ---------- */
  const leaf = std({ color: col('#86b496'), roughness: 0.85 });
  const trunk = std({ color: col('#5c4636'), roughness: 0.9 });
  const ball = new THREE.IcosahedronGeometry(1, 2);
  function tree(x, z, s = 1) {
    const g = new THREE.Group(); g.position.set(x, 0.12, z); g.scale.setScalar(s); scene.add(g);
    mesh(new THREE.CylinderGeometry(0.07, 0.1, 0.9, 6), trunk, 0, 0.45, 0, g);
    const a = mesh(ball, leaf, 0, 1.25, 0, g); a.scale.setScalar(0.62);
    const b = mesh(ball, leaf, 0.3, 1.5, 0.15, g); b.scale.setScalar(0.48);
    const c = mesh(ball, leaf, -0.25, 1.45, -0.2, g); c.scale.setScalar(0.42);
  }
  [[-7.3, -7.0], [-7.4, -4.6, 1.15], [-7.2, -1.6], [-7.4, 1.2, 0.9], [-7.0, 3.6, 1.2], [-6.9, 6.2], [7.3, -7.0, 1.1], [7.3, -3.6], [7.4, -0.6, 1.2], [7.2, 1.8, 0.9], [7.0, 4.6, 1.1], [6.8, 6.8, 0.9],
    [-1.8, -1.6, 0.8], [1.9, -1.7, 0.75], [-2.6, 5.6, 0.85], [-0.3, -7.2, 0.8], [3.6, -7.3, 0.9], [-5.8, -6.8, 0.9]].forEach(([x, z, s]) => tree(x, z, s || 1));
  const lampBulbs = [];
  const bulbMat = std({ color: col('#e9d8a6'), emissive: col('#ffd27a'), emissiveIntensity: 0 });
  const postMat = std({ color: col('#1b1f24'), roughness: 0.5 });
  [[-1.3, 5.2], [1.3, 5.2], [-1.3, 3.0], [1.3, 3.0], [-1.3, -1.0], [1.3, -1.0]].forEach(([x, z]) => {
    mesh(new THREE.CylinderGeometry(0.04, 0.05, 1.3, 6), postMat, x, 0.77, z);
    lampBulbs.push(mesh(new THREE.SphereGeometry(0.13, 12, 8), bulbMat, x, 1.47, z));
  });
  const benchMat = std({ color: col('#8a6a4a'), roughness: 0.8 });
  [[-1.4, 1.4, 0], [1.4, 1.4, 0], [-0.9, -2.7, 1], [0.9, -2.7, 1]].forEach(([x, z, r]) => {
    const g = new THREE.Group(); g.position.set(x, 0.12, z); g.rotation.y = r ? 0 : Math.PI / 2; scene.add(g);
    mesh(box(1.0, 0.08, 0.32), benchMat, 0, 0.36, 0, g); mesh(box(1.0, 0.3, 0.06), benchMat, 0, 0.56, -0.14, g);
    mesh(box(0.06, 0.34, 0.28), benchMat, -0.42, 0.17, 0, g); mesh(box(0.06, 0.34, 0.28), benchMat, 0.42, 0.17, 0, g);
  });
  const hedgeMat = std({ color: col('#6f9f80'), roughness: 0.9 });
  [[-3.4, 7.2], [3.4, 7.2]].forEach(([x, z]) => { mesh(box(2.4, 0.35, 0.5), std({ color: col('#2b3036') }), x, 0.3, z); const h = mesh(ball, hedgeMat, x, 0.72, z); h.scale.set(0.45, 0.35, 0.35); });

  /* ---------- the camera path, one stop per beat ---------- */
  // w: beat position (data-w). p: camera position. t: look-at. fov. ox/oy: frame shift (fraction of the screen) so the
  // campus sits beside the copy, desktop first and then phone.
  const KEYS = [
    { w: 0.0, p: [21, 18, 24], t: [0, 0.2, 0], fov: 30, ox: 0.2, oy: 0.05, pox: 0, poy: 0.2 },
    { w: 0.7, p: [24, 15, 18], t: [0, 0.2, -0.5], fov: 30, ox: 0.18, oy: 0.0, pox: 0, poy: 0.16 },
    { w: 2.3, p: [0.6, 2.1, 13.6], t: [0, 1.9, 6.7], fov: 40, ox: -0.17, oy: 0.0, pox: 0, poy: 0.12 },
    { w: 2.95, p: [0.2, 2.0, 8.6], t: [0, 1.9, 0], fov: 42, ox: -0.17, oy: 0.0, pox: 0, poy: 0.12 },
    { w: 3.98, p: [0.25, 2.25, 2.6], t: [0, 1.75, -3.2], fov: 40, ox: 0.15, oy: 0.0, pox: 0, poy: 0.14 },
    { w: 5.35, p: [-0.4, 2.1, 1.1], t: [0, 1.75, -3.2], fov: 40, ox: 0.15, oy: 0.0, pox: 0, poy: 0.14 },
    { w: 6.95, p: [2.6, 2.0, 3.6], t: [4.4, 1.6, -0.3], fov: 40, ox: -0.15, oy: 0.0, pox: 0, poy: 0.16 },
    { w: 8.3, p: [3.5, 1.9, 2.4], t: [4.4, 1.6, -0.3], fov: 40, ox: -0.15, oy: 0.0, pox: 0, poy: 0.16 },
    { w: 9.1, p: [-12, 10, 15], t: [0, 0.8, 0], fov: 32, ox: 0.12, oy: 0.0, pox: 0, poy: 0.18 },
    { w: 10.2, p: [0.0, 4.6, 24.5], t: [0, 2.4, 1.5], fov: 34, ox: 0, oy: 0.06, pox: 0, poy: 0.1 },
    { w: 10.5, p: [0.0, 4.3, 22.5], t: [0, 2.4, 1.5], fov: 34, ox: 0, oy: 0.06, pox: 0, poy: 0.1 },
  ];
  function camAt(w, phone) {
    let i = 0; while (i < KEYS.length - 2 && w > KEYS[i + 1].w) i++;
    const a = KEYS[i], b = KEYS[i + 1], t = ease((w - a.w) / (b.w - a.w));
    // Narrow screens: step back along the line of sight so the subject still fits across.
    const aspect = W / Math.max(1, H), back = aspect < 1.5 ? Math.pow(1.5 / aspect, 0.55) : 1;
    const tt = a.t.map((v, k) => mix(v, b.t[k], t));
    const pp = a.p.map((v, k) => mix(v, b.p[k], t)).map((v, k) => tt[k] + (v - tt[k]) * back);
    return {
      p: pp, t: tt, fov: mix(a.fov, b.fov, t) + (phone ? 4 : 0),
      ox: phone ? mix(a.pox, b.pox, t) : mix(a.ox, b.ox, t), oy: phone ? mix(a.poy, b.poy, t) : mix(a.oy, b.oy, t),
    };
  }

  /* ---------- scroll position, in beat units ---------- */
  const marks = [...document.querySelectorAll('[data-mark]')];
  function progress() {
    const vh = innerHeight, y = scrollY;
    const pts = marks.map((e, i) => [i === 0 ? 0 : e.getBoundingClientRect().top + y - vh * Number(e.dataset.markAt || 0), Number(e.dataset.w)]);
    for (let i = 1; i < pts.length; i++) pts[i][0] = Math.max(pts[i][0], pts[i - 1][0] + 1);
    for (let i = 1; i < pts.length; i++) if (y < pts[i][0]) return mix(pts[i - 1][1], pts[i][1], clamp((y - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0])));
    return END;
  }

  const tally = document.querySelector('#tally'), nRent = document.querySelector('#n-rent'), nOwn = document.querySelector('#n-own');
  let lastN = -1;
  function count(p) {
    const n = Math.min(22, Math.floor(p * 22 + 0.001));
    if (n === lastN || !tally) return;
    lastN = n; nRent.textContent = 22 - n; nOwn.textContent = n;
    tally.classList.toggle('is-done', n === 22);
    tally.setAttribute('aria-label', `${22 - n} rented, ${n} owned`);
  }

  /* ---------- the look of each moment ---------- */
  const NIGHT = { top: col('#0a111d'), mid: col('#1f2c3e'), low: col('#11161d'), fog: col('#141b24'), sun: col('#c4d2ff'), sunI: 1.7, hemiS: col('#a3b8da'), hemiI: 1.35, exp: 1.12 };
  const DUSK = { top: col('#0c2c3a'), mid: col('#1f5763'), low: col('#141c22'), fog: col('#1b3138'), sun: col('#ffe2b0'), sunI: 1.9, hemiS: col('#b6d6dc'), hemiI: 1.05, exp: 1.06 };
  const SUNSET = { top: col('#0f4554'), mid: col('#f0ae3e'), low: col('#2b2015'), fog: col('#4a3a24'), sun: col('#ffc878'), sunI: 3.0, hemiS: col('#ffe3b0'), hemiI: 1.75, exp: 1.12 };
  const tmp = new THREE.Color(), tmpV = new THREE.Vector3();
  function look(w) {
    const a = band(w, 2.6, 4.2), b = band(w, 8.9, 10.3);
    const pick = (k) => tmp.copy(NIGHT[k]).lerp(DUSK[k], a).lerp(SUNSET[k], b).clone();
    skyU.top.value.copy(pick('top')); skyU.mid.value.copy(pick('mid')); skyU.low.value.copy(pick('low'));
    scene.fog.color.copy(pick('fog'));
    sun.color.copy(pick('sun')); hemi.color.copy(pick('hemiS'));
    sun.intensity = mix(mix(NIGHT.sunI, DUSK.sunI, a), SUNSET.sunI, b);
    hemi.intensity = mix(mix(NIGHT.hemiI, DUSK.hemiI, a), SUNSET.hemiI, b);
    renderer.toneMappingExposure = mix(mix(NIGHT.exp, DUSK.exp, a), SUNSET.exp, b);
    // Moon high and behind-left at night; the sun low from the front-right at sunset, for long warm shadows.
    sun.position.set(mix(-9, 9, b), mix(15, 7.5, b), mix(9, 16, b));
    const glow = band(w, 9.6, 10.4);
    rimMat.emissiveIntensity = glow * 1.4;
    bulbMat.emissiveIntensity = mix(0.15, 2.4, Math.max(band(w, 3.0, 3.8) * 0.6, glow));
  }

  function rebuild(b, w) {
    // 0 → 1 across a short stretch of scroll after the building's beat; reversible.
    const t = b.at < 0 ? 1 : clamp((w - b.at) / 0.55);
    if (t === b.t) return;
    b.t = t;
    const wall = ease(clamp(t / 0.7)), roofT = ease(clamp((t - 0.55) / 0.45));
    b.ownWall.visible = wall > 0.001; b.shell.scale.y = Math.max(0.0001, wall);
    b.ownRoof.visible = roofT > 0.001; b.ownRoof.position.y = b.rentRoof.position.y + (1 - roofT) * 1.2; b.ownRoof.scale.setScalar(1.03 * Math.max(0.0001, roofT));
    b.rentRoof.visible = roofT < 0.999;
    b.winMat.emissiveIntensity = wall * 1.6;
    if (b.screenMat) b.screenMat.color.set(0x2a3038).lerp(tmp.set(0xffffff), ease(clamp((t - 0.2) / 0.6)));
    // The sign flips over to its owned side halfway.
    const owned = t >= 0.5;
    if (owned !== b.sign.owned) { b.sign.mat.map.dispose(); b.sign.mat.map = signCanvas(owned ? b.own : b.name, owned); b.sign.owned = owned; }
    b.sign.sprite.scale.x = 1.55 * Math.max(0.05, Math.abs(Math.cos(Math.PI * clamp((t - 0.3) / 0.4))));
    b.grp.position.y = 0.12 + Math.sin(Math.PI * clamp(t / 0.7)) * 0.08;
  }

  function gateLook(w) {
    const t = band(w, 9.5, 9.95), k = band(w, 9.85, 10.4);
    const owned = t > 0.5;
    pL.material = owned ? gateGold : gateRent; beam.material = owned ? gateGold : gateRent; pR.material = owned ? gateTeal : gateRent;
    gate.scale.setScalar(1 + Math.sin(Math.PI * t) * 0.04);
    letters.visible = k > 0.001; letters.scale.y = Math.max(0.0001, k); letters.position.y = 3.1 + (1 - k) * 0.5;
    flag.material.emissiveIntensity = owned ? 0.6 : 0;
  }

  /* ---------- size, frame and render ---------- */
  let W = 0, H = 0, phone = false, dirty = true, visible = true, t0 = performance.now();
  function size() {
    W = innerWidth; H = canvas.clientHeight || innerHeight; phone = W / H < 0.9 || W < 768;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, phone ? 1.5 : 1.75));
    renderer.setSize(W, H, false);
    camera.aspect = W / H; dirty = true;
  }

  const handoffDim = document.createElement('div');
  handoffDim.className = 'world-dim'; canvas.after(handoffDim);
  const arrive = document.querySelector('#b07');
  let first = true;
  // If this device cannot keep up (median frame slower than ~16 fps over the first stretch), hand over to the stills.
  const times = []; let last = 0, stopped = false;
  function giveUp() {
    if (stopped) return; stopped = true;
    root.classList.remove('world-3d', 'world-ready');
    canvas.style.display = 'none'; handoffDim.remove();
    try { renderer.dispose(); } catch (e) { /* ignore */ }
    useStills();
  }
  function frame(now) {
    if (stopped) return;
    requestAnimationFrame(frame);
    if (last && visible && times.length < 90 && params.get('world') !== '1') {
      times.push(now - last);
      if (times.length === 90) { const m = times.slice().sort((a, b) => a - b)[45]; if (m > 62) { giveUp(); return; } }
    }
    last = now;
    try { draw(now); } catch (e) { giveUp(); }
  }
  function draw(now) {
    // Stop drawing once the campus is scrolled away under the receipt.
    const r = arrive ? arrive.getBoundingClientRect() : null;
    const nowVisible = !r || r.bottom > -innerHeight * 0.5;
    if (nowVisible !== visible) { visible = nowVisible; canvas.style.visibility = visible ? '' : 'hidden'; }
    if (!visible) return;
    const w = progress();
    count(clamp(w / END));
    look(w);
    buildings.forEach((b) => rebuild(b, w));
    gateLook(w);
    const c = camAt(w, phone);
    // A slow breathing drift so the campus is never a still picture.
    const s = (now - t0) / 1000;
    camera.position.set(c.p[0] + Math.sin(s * 0.31) * 0.18, c.p[1] + Math.sin(s * 0.23) * 0.09, c.p[2] + Math.cos(s * 0.27) * 0.12);
    camera.lookAt(c.t[0], c.t[1], c.t[2]);
    camera.fov = c.fov;
    camera.setViewOffset(W, H, -c.ox * W, -c.oy * H, W, H);
    camera.updateProjectionMatrix();
    sun.target.position.set(0, 0, 0);
    const handoff = window.campusHandoffState?.();
    handoffDim.style.opacity = handoff?.active ? handoff.center : 0;
    buildings.forEach((b) => { const d = b.sign.sprite.getWorldPosition(tmpV).distanceTo(camera.position); b.sign.mat.opacity = clamp((d - 2.5) / 2.5); });
    renderer.render(scene, camera);
    if (first) { first = false; root.classList.add('world-ready'); if (poster) setTimeout(() => poster.remove(), 900); }
  }
  addEventListener('resize', size);
  size();
  requestAnimationFrame(frame);
  void dirty; void yours;

  const bar = document.querySelector('#ctabar'), hero = document.querySelector('#hero-cta');
  if (bar && hero && 'IntersectionObserver' in window) new IntersectionObserver(([e]) => bar.classList.toggle('is-on', !e.isIntersecting)).observe(hero);
}
