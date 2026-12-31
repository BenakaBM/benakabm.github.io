'use strict';

/* Hero animation: one cloud of square points that keeps rearranging itself into
   the things Benaka works on. The detection box locks on once a shape has formed.
   To change the labels or the order, edit `shapes` near the bottom. */

(function () {
  const root = document.querySelector('[data-scene]');
  if (!root) return;
  const canvas = root.querySelector('canvas'), ctx = canvas.getContext('2d');
  const box = root.querySelector('[data-scene-box]'), label = root.querySelector('[data-scene-label]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const INK = '#20212B', BLUE = '#536DFE', DEEP = '#2E3A8C', LAV = '#A593FF', TEAL = '#4DB79C', CORAL = '#F0646E', PALE = '#B9C4FF';
  const TAU = Math.PI * 2, HOLD = 4.2, MORPH = 1.7;
  const lerp = (a, b, k) => a + (b - a) * k;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* A point: position, colour, size. `to` makes it travel along a line; `iris` makes it follow the pointer. */
  const pt = (x, y, z, c, s = 1, extra) => Object.assign({ x, y, z, c, s }, extra);

  /* ---------- the four shapes ---------- */

  const lid = (x) => .8 * Math.pow(Math.max(0, 1 - (x / 1.4) ** 2), .85);

  function eye() {
    const out = [];
    for (let x = -1.35; x <= 1.35; x += .075) for (let y = -.8; y <= .8; y += .075)
      if (Math.abs(y) < lid(x) - .05 && Math.hypot(x, y) > .6) out.push(pt(x, y, -Math.abs(x) * .25, PALE, .75));
    for (let ring = 0; ring < 15; ring++) {
      const r = .04 + ring * .037, n = Math.round(10 + ring * 7.5);
      for (let i = 0; i < n; i++) {
        const a = i / n * TAU + ring * .12;
        const c = r < .25 ? INK : r > .5 ? DEEP : (i * 7 + ring * 3) % 5 === 0 ? LAV : (i + ring) % 6 === 0 ? TEAL : BLUE;
        out.push(pt(Math.cos(a) * r, Math.sin(a) * r, .28 - r * r * .5, c, r < .25 ? 1.15 : 1, { iris: 1 }));
      }
    }
    for (let i = 0; i < 26; i++) out.push(pt(.13 + (i % 5) * .026, -.2 + Math.floor(i / 5) * .026, .36, '#FFFFFF', 1, { iris: 1 }));
    for (let row = 0; row < 3; row++) for (let i = 0; i <= 150; i++) {
      const x = -1.4 + i / 150 * 2.8;
      out.push(pt(x, -lid(x) - row * .028, -Math.abs(x) * .25, INK, 1.05));
      if (row < 1) out.push(pt(x, lid(x), -Math.abs(x) * .25, DEEP, .9));
    }
    for (let k = 0; k < 13; k++) {                       /* lashes */
      const x = -1.1 + k / 12 * 2.2;
      for (let i = 1; i < 11; i++) out.push(pt(x + x * i * .017, -lid(x) - .06 - i * .024, -.2 + i * .015, k % 3 ? BLUE : CORAL, .95));
    }
    return out;
  }

  /* A cube made of points, optionally with a face on the front */
  function cube(out, cx, cy, cz, h, c, n, face) {
    const step = 2 * h / (n - 1);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const a = -h + i * step, b = -h + j * step, u = i / (n - 1), v = j / (n - 1);
      const isEye = face && v > .28 && v < .55 && ((u > .15 && u < .38) || (u > .62 && u < .85));
      out.push(pt(cx + a, cy + b, cz + h, isEye ? INK : c, isEye ? 1.35 : 1));
      if (i === 0 || j === 0 || i === n - 1 || j === n - 1)
        for (let k = 1; k < 4; k++) out.push(pt(cx + a, cy + b, cz + h - k * h * .6, DEEP, .7));
    }
  }

  function wire(out, a, b, n, c) {
    for (let i = 0; i < n; i++) out.push(pt(a[0], a[1], a[2], c, .72, { to: b, u: i / n }));
  }

  function network() {
    const out = [], counts = [4, 6, 6, 3], colours = [LAV, BLUE, BLUE, TEAL];
    const layers = counts.map((n, l) => Array.from({ length: n }, (_, i) =>
      [-1.25 + l * .84, (i - (n - 1) / 2) * .4, Math.sin(i * 1.9 + l) * .38]));
    layers.forEach((nodes, l) => nodes.forEach((p, i) => {
      cube(out, p[0], p[1], p[2], .085, (i + l) % 5 === 0 ? CORAL : colours[l], 5);
      if (layers[l + 1]) layers[l + 1].forEach((q, j) => { if ((i * 2 + j + l) % 3 !== 1) wire(out, p, q, 16, (i + j) % 3 ? PALE : BLUE); });
    }));
    return out;
  }

  function flower() {
    const out = [], n = 2300, golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const k = Math.sqrt(i / n), a = i * golden, petal = Math.pow(Math.abs(Math.cos(a * 3.5)), .7);
      const r = k < .3 ? k * 1.25 : .3 + (k - .3) * lerp(.55, 1.45, petal);
      const c = k < .3 ? (i % 4 ? INK : TEAL) : k < .5 ? DEEP : k < .72 ? BLUE : k < .88 ? LAV : CORAL;
      out.push(pt(Math.cos(a) * r, Math.sin(a) * r, k < .3 ? .35 - k * k : .3 - (k - .3) * .3 + Math.sin(k * 5) * .15 * petal, c, .75 + k * .4, { sway: k }));
    }
    return out;
  }

  function agents() {
    const out = [], ring = [];
    cube(out, 0, 0, .15, .31, BLUE, 15, true);
    const colours = [LAV, TEAL, CORAL, LAV, TEAL, CORAL];
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * TAU + .52, p = [Math.cos(a) * 1.2, Math.sin(a) * 1.02, Math.sin(a * 2) * .4];
      ring.push(p);
      cube(out, p[0], p[1], p[2], .185, colours[i], 10, true);
    }
    ring.forEach((p, i) => {
      wire(out, i % 2 ? [0, 0, 0] : p, i % 2 ? p : [0, 0, 0], 34, INK);
      wire(out, p, ring[(i + 1) % 6], 26, PALE);
    });
    return out;
  }

  const shapes = [
    { name: 'Computer Vision', points: eye(), turn: .16 },
    { name: 'Deep Learning', points: network(), turn: .5 },
    { name: 'Generative AI', points: flower(), turn: .4 },
    { name: 'AI Agents', points: agents(), turn: .42 }
  ];

  /* ---------- same number of points in every shape, in a shuffled order ---------- */
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const N = Math.max(...shapes.map((s) => s.points.length));
  shapes.forEach((s) => {
    const base = s.points.length;
    while (s.points.length < N) s.points.push(s.points[Math.floor(rand() * base)]);
    for (let i = N - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [s.points[i], s.points[j]] = [s.points[j], s.points[i]]; }
  });
  const jitter = Array.from({ length: N }, () => ({ d: rand() * .4, a: rand() * TAU, r: .25 + rand() * .75, z: rand() * 2 - 1 }));
  const px = new Float32Array(N), py = new Float32Array(N), pz = new Float32Array(N), ps = new Float32Array(N);
  const colour = new Array(N), order = Array.from({ length: N }, (_, i) => i);

  /* ---------- drawing ---------- */
  let W = 0, H = 0, scale = 1;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0, cx: -9999, cy: -9999 };
  const frame = { l: 0, t: 0, r: 0, b: 0, ready: false };
  const a = [0, 0, 0], b = [0, 0, 0];

  const locate = (p, t, open, out) => {
    let { x, y, z } = p;
    if (p.to) { const f = (p.u + t * .16) % 1; x = lerp(x, p.to[0], f); y = lerp(y, p.to[1], f); z = lerp(z, p.to[2], f); }
    if (p.sway) { const g = 1 + Math.sin(t * 1.5 - p.sway * 5) * .05, q = t * .12, c = Math.cos(q), s = Math.sin(q); [x, y] = [(x * c - y * s) * g, (x * s + y * c) * g]; }
    if (p.iris) { x += pointer.x * .34; y += pointer.y * .16; }
    if (open < 1) y = p.y < -lid(x) - .001 ? y + lid(x) * (1 - open) : clamp(y, -lid(x) * open, lid(x) * open);
    out[0] = x; out[1] = y; out[2] = z;
  };

  function draw(t) {
    const cycle = HOLD + MORPH, i = Math.floor(t / cycle) % shapes.length, local = t % cycle;
    const from = shapes[i], to = shapes[(i + 1) % shapes.length], m = Math.max(0, (local - HOLD) / MORPH);
    pointer.x = lerp(pointer.x, pointer.tx, .07); pointer.y = lerp(pointer.y, pointer.ty, .07);

    const e = m * m * (3 - 2 * m);
    const yaw = Math.sin(t * .55) * lerp(from.turn, to.turn, e) + pointer.x * .3, pitch = Math.sin(t * .4) * .09 + pointer.y * -.22;
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const beat = (local + 1.6) % 2.9, open = beat < .24 ? Math.abs(beat - .12) / .12 : 1;    /* blink */
    const openA = i === 0 ? open : 1;
    let l = 1e9, r = -1e9, top = 1e9, bot = -1e9;

    for (let n = 0; n < N; n++) {
      const p = from.points[n], q = to.points[n], j = jitter[n];
      locate(p, t, openA, a);
      let x = a[0], y = a[1], z = a[2], s = p.s, c = p.c;
      if (m > 0) {
        const k = clamp((m - j.d) / .6, 0, 1), f = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, burst = Math.sin(k * Math.PI);
        locate(q, t, 1, b);
        x = lerp(x, b[0], f) + Math.cos(j.a + k * 2.5) * j.r * burst * .55;
        y = lerp(y, b[1], f) + Math.sin(j.a + k * 2.5) * j.r * burst * .55;
        z = lerp(z, b[2], f) + j.z * burst * .8;
        s = lerp(s, q.s, f); if (f > .5) c = q.c;
      }
      const x1 = x * cy + z * sy, z1 = z * cy - x * sy, y1 = y * cp - z1 * sp, z2 = y * sp + z1 * cp;
      const d = 4.2 / (4.2 - z2);
      let sx = W / 2 + x1 * d * scale, syy = H / 2 + y1 * d * scale;
      if (sx < l) l = sx; if (sx > r) r = sx; if (syy < top) top = syy; if (syy > bot) bot = syy;
      const dx = sx - pointer.cx, dy = syy - pointer.cy, dist = Math.hypot(dx, dy), reach = scale * .32;   /* points part around the pointer */
      if (dist < reach && dist > .01) { const push = (1 - dist / reach) ** 2 * scale * .13; sx += dx / dist * push; syy += dy / dist * push; }
      px[n] = sx; py[n] = syy; pz[n] = z2; ps[n] = s * d * scale * .0215; colour[n] = c;
    }

    order.sort((u, v) => pz[u] - pz[v]);
    ctx.clearRect(0, 0, W, H);
    for (const n of order) {
      ctx.globalAlpha = clamp(.8 + pz[n] * .55, .32, 1);
      ctx.fillStyle = colour[n];
      ctx.fillRect(px[n] - ps[n] / 2, py[n] - ps[n] / 2, ps[n], ps[n]);
    }
    ctx.globalAlpha = 1;

    /* detection box: follows the shape's edges, hidden while the points travel */
    const pad = 16, k = frame.ready ? .12 : 1;
    frame.l = lerp(frame.l, Math.max(1, l - pad), k); frame.r = lerp(frame.r, Math.min(W - 1, r + pad), k);
    frame.t = lerp(frame.t, Math.max(32, top - pad), k); frame.b = lerp(frame.b, Math.min(H - 1, bot + pad), k);
    frame.ready = true;
    box.style.transform = `translate(${frame.l.toFixed(1)}px, ${frame.t.toFixed(1)}px)`;
    box.style.width = `${(frame.r - frame.l).toFixed(1)}px`; box.style.height = `${(frame.b - frame.t).toFixed(1)}px`;
    box.classList.toggle('is-locked', m === 0 && (reduced || local > .35 || t < 1));
    if (label.textContent !== from.name) label.textContent = from.name;
  }

  /* ---------- sizing, pointer, loop ---------- */
  let clock = 0, last = 0, on = false;
  const resize = () => {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    W = root.clientWidth; H = root.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    scale = Math.min(W / 3.35, H / 2.75);
    frame.ready = false;
    draw(clock);
  };
  new ResizeObserver(resize).observe(root);
  resize();
  if (reduced) return;                                  /* a still eye, no movement */

  const hero = root.closest('section');
  hero.addEventListener('pointermove', (ev) => {
    if (ev.pointerType === 'touch') return;
    const q = root.getBoundingClientRect();
    pointer.cx = ev.clientX - q.left; pointer.cy = ev.clientY - q.top;
    pointer.tx = clamp((pointer.cx - W / 2) / (W * .7), -1, 1); pointer.ty = clamp((pointer.cy - H / 2) / (H * .7), -1, 1);
  });
  hero.addEventListener('pointerleave', () => { pointer.tx = pointer.ty = 0; pointer.cx = pointer.cy = -9999; });

  const loop = (now) => {
    if (!on) return;
    clock += clamp((now - last) / 1000, 0, .05); last = now;
    draw(clock);
    requestAnimationFrame(loop);
  };
  new IntersectionObserver(([entry]) => {
    const was = on; on = entry.isIntersecting;
    if (on && !was) { last = performance.now(); requestAnimationFrame(loop); }
  }).observe(root);
})();
