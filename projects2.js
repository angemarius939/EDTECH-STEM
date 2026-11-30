/* CHP Real-life projects II — builder plus 88 more projects (44 chemistry, 44 physics), making 100 in all.
   Each project: goal, why it matters, materials, a plan with sliders, a target to hit, a live animation,
   results, score, tips, home steps, safety, skills it builds, linked formulas and a reflection question. */
(function () {
  'use strict';
  const U = CHP.util, K = CHP.toon, f = U.fmt, INK = '#1f2937', clamp = U.clamp;
  const near = (x, lo, hi, soft) => (x >= lo && x <= hi ? 100 : Math.max(0, 100 - (Math.min(Math.abs(x - lo), Math.abs(x - hi)) / soft) * 100));

  /* ---------- shared scenes ---------- */
  function readout(c, W, H, R, k) {
    const v = R.stats[0][1], txt = R.stats[0][0] + ': ' + (typeof v === 'number' ? f(v * clamp(k * 1.2, 0, 1), 3) : v) + ' ' + R.stats[0][2];
    K.rr(c, W * 0.52, 10, W * 0.46, 28, 8, 'rgba(255,255,255,.92)', INK, 1.5); U.text(c, txt, W * 0.75, 24, { size: 12, align: 'center', weight: 700 });
    if (R.target) { K.rr(c, W * 0.52, 42, W * 0.46, 22, 8, 'rgba(240,253,244,.92)', '#16a34a', 1); U.text(c, '🎯 ' + R.target, W * 0.75, 53, { size: 11, align: 'center', color: '#15803d' }); }
  }
  const S = {};
  S.jar = (c, W, H, p, R, k, t, o) => {
    const gy = K.room(c, W, H, { wall: o.wall || '#f0fdfa' }), bx = W * 0.14, bw = W * 0.24, bh = H * 0.42, by = gy - bh - 4;
    if (o.heat) for (let i = 0; i < 3; i++) K.flame(c, bx + bw * (0.25 + i * 0.25), gy - 2, 0.9, t + i);
    const lvl = bh * (0.25 + 0.6 * clamp(o.full ? R.n : 0.8, 0, 1)) * (0.3 + 0.7 * k);
    c.fillStyle = U.mix('#dbeafe', o.col || '#14b8a6', clamp(0.25 + R.n * 0.75, 0, 1)); c.fillRect(bx + 3, by + bh - lvl, bw - 6, lvl - 3);
    K.rr(c, bx, by, bw, bh, 6, null, INK, 2.5);
    if (o.bub) for (let i = 0; i < 8; i++) { const ph = (t * (0.6 + i * 0.07) + i * 0.13) % 1; U.dot(c, bx + bw * (0.15 + ((i * 37) % 70) / 100), by + bh - 6 - ph * (lvl - 10), 2 + (i % 3), 'rgba(255,255,255,.85)'); }
    if (o.layers) o.layers.forEach((L, i) => { c.fillStyle = L; c.fillRect(bx + 3, by + bh - 4 - (i + 1) * bh * 0.12, bw - 6, bh * 0.12); });
    const px = W * 0.5, pw = W * 0.4, pr = clamp(R.q, 0, 1) * k;
    K.rr(c, px, gy - 14, pw, 10, 4, '#e5e7eb', INK, 1.5);
    const n = Math.round(4 + 10 * pr);
    for (let i = 0; i < n; i++) { const x = px + 10 + (i % 7) * (pw / 7.2), y = gy - 22 - Math.floor(i / 7) * 16; o.item ? U.text(c, o.item, x + 6, y, { size: 15 }) : K.circle(c, x + 6, y, 6, o.pcol || '#a7f3d0', INK, 1); }
    U.text(c, o.ptxt || 'What you made', px + pw / 2, gy + 16, { size: 11, align: 'center', color: '#475569' });
    readout(c, W, H, R, k);
  };
  S.circuit = (c, W, H, p, R, k, t, o) => {
    const gy = K.room(c, W, H, { wall: o.wall || '#fefce8' }), q = clamp(R.q, 0, 1);
    const cells = clamp(o.cells ? Math.round(o.cells(p)) : 2, 1, 8);
    for (let i = 0; i < cells; i++) { K.rr(c, W * 0.08 + i * 26, gy - 60, 22, 46, 4, '#1f2937', INK, 1.5); K.rr(c, W * 0.08 + i * 26 + 6, gy - 66, 10, 6, 2, '#9ca3af'); }
    const x2 = W * 0.08 + cells * 26, dx = W * 0.78, dy = gy - 90;
    if (k > 0.1) U.line(c, [[W * 0.08 + 11, gy - 66], [W * 0.08 + 11, H * 0.22], [dx, H * 0.22], [dx, dy - 16]], '#dc2626', 2.5);
    if (k > 0.4) U.line(c, [[x2 - 4, gy - 40], [x2 + 20, gy - 40], [x2 + 20, gy - 20], [dx, gy - 20], [dx, dy + 18]], INK, 2.5);
    const on = k > 0.6 ? q : 0, dev = o.dev || 'bulb';
    if (dev === 'bulb') K.bulb(c, dx, dy, 16, on);
    else if (dev === 'motor') { K.circle(c, dx, dy, 22, '#94a3b8'); const a = t * 12 * on; U.line(c, [[dx, dy], [dx + Math.cos(a) * 34, dy + Math.sin(a) * 34]], INK, 4); }
    else if (dev === 'buzz') { K.rr(c, dx - 20, dy - 14, 40, 28, 6, '#111827'); for (let i = 1; i <= 3; i++) if (on > 0.2) { c.strokeStyle = `rgba(37,99,235,${on * (1 - i / 4)})`; c.lineWidth = 2; c.beginPath(); c.arc(dx + 22, dy, i * 10 + (t * 20) % 10, -0.7, 0.7); c.stroke(); } }
    else if (dev === 'magnet') { K.rr(c, dx - 26, dy - 10, 52, 20, 6, '#9ca3af'); for (let i = 0; i < 7; i++) U.line(c, [[dx - 24 + i * 8, dy - 12], [dx - 24 + i * 8, dy + 12]], '#b45309', 2); const nclip = Math.round(on * 10); for (let i = 0; i < nclip; i++) K.rr(c, dx - 20 + (i % 5) * 9, dy + 14 + Math.floor(i / 5) * 9, 7, 7, 2, '#cbd5e1', INK, 1); }
    else if (dev === 'phone') { K.phone(c, dx, dy, 1, U.mix('#111827', '#22c55e', on)); U.text(c, Math.round(on * 100) + '%', dx, dy, { size: 10, align: 'center', color: '#fff' }); }
    if (o.gen) { K.wheel(c, W * 0.3, gy - 30, 26, t * (k > 0.2 ? 1 : 0)); K.person(c, W * 0.3, gy, 0.8); }
    readout(c, W, H, R, k);
  };
  S.motion = (c, W, H, p, R, k, t, o) => {
    const gy = K.room(c, W, H, { wall: o.wall || '#eff6ff' }), x0 = W * 0.12, span = W * 0.8;
    if (R.band) { const a = x0 + span * clamp(R.band[0] / R.max, 0, 1), b = x0 + span * clamp(Math.min(R.band[1], R.max) / R.max, 0, 1); c.fillStyle = 'rgba(34,197,94,.25)'; c.fillRect(a, gy - 6, Math.max(4, b - a), 10); }
    K.poly(c, [[x0 - 40, gy], [x0 - 40, gy - 50], [x0, gy]], '#d6d3d1');
    const d = clamp(R.n, 0, 1) * k, x = x0 + span * d, hop = o.arc ? Math.sin(Math.PI * clamp(k, 0, 1)) * H * 0.35 * clamp(R.n, 0.2, 1) : 0;
    if (o.arc) for (let i = 0; i <= 20; i++) { const kk = i / 20; if (kk > k) break; U.dot(c, x0 + span * clamp(R.n, 0, 1) * kk, gy - 12 - Math.sin(Math.PI * kk) * H * 0.35 * clamp(R.n, 0.2, 1), 1.5, '#94a3b8'); }
    if (o.item) U.text(c, o.item, x, gy - 14 - hop, { size: 26, align: 'center' }); else { K.rr(c, x - 22, gy - 26 - hop, 44, 16, 5, o.col || '#f59e0b'); K.wheel(c, x - 12, gy - 8 - hop, 7, t * k); K.wheel(c, x + 12, gy - 8 - hop, 7, t * k); }
    readout(c, W, H, R, k);
  };
  S.plants = (c, W, H, p, R, k, t, o) => {
    K.bg(c, W, H, { sky: '#e0f2fe', ground: '#a3e635', gy: 0.72 }); const gy = H * 0.72; K.sun(c, W * 0.1, H * 0.15, 16, t);
    c.fillStyle = '#92400e'; c.fillRect(W * 0.05, gy, W * 0.9, H * 0.06);
    const g = clamp(R.q, 0.05, 1) * k;
    for (let i = 0; i < 8; i++) { const x = W * (0.1 + i * 0.105), h = H * 0.35 * g * (0.8 + ((i * 7) % 5) / 15); U.line(c, [[x, gy], [x, gy - h]], '#15803d', 3); if (h > 8) { K.circle(c, x - 6, gy - h * 0.6, 5 + g * 3, '#22c55e', null); K.circle(c, x + 6, gy - h * 0.8, 5 + g * 3, '#4ade80', null); } if (o.fruit && g > 0.6) U.text(c, o.fruit, x, gy - h - 6, { size: 14, align: 'center' }); }
    readout(c, W, H, R, k);
  };
  S.sun = (c, W, H, p, R, k, t, o) => {
    K.bg(c, W, H, { sky: '#fef9c3', ground: '#d9b48c', gy: 0.78 }); const gy = H * 0.78; K.sun(c, W * 0.12, H * 0.16, 18, t);
    for (let i = 0; i < 4; i++) U.line(c, [[W * 0.16, H * 0.2 + i * 10], [W * 0.36, H * 0.45 + i * 10]], 'rgba(245,158,11,.6)', 2, [6, 5]);
    const dev = o.dev || 'box';
    if (dev === 'panel') { K.poly(c, [[W * 0.32, gy - 20], [W * 0.5, gy - 70], [W * 0.62, gy - 70], [W * 0.44, gy - 20]], '#1e3a8a'); }
    else if (dev === 'pot') { K.rr(c, W * 0.34, gy - 70, W * 0.18, 66, 18, '#b45309', INK, 2); K.rr(c, W * 0.37, gy - 58, W * 0.12, 44, 10, '#9ca3af'); }
    else K.rr(c, W * 0.32, gy - 64, W * 0.24, 60, 6, '#111827', INK, 2);
    const heat = clamp(R.q, 0, 1) * k; for (let i = 0; i < 3; i++) { const x = W * (0.37 + i * 0.06); c.strokeStyle = `rgba(239,68,68,${heat * 0.7})`; c.lineWidth = 2; c.beginPath(); for (let j = 0; j < 20; j++) { const yy = gy - 80 - j * 2.5; c.lineTo(x + Math.sin(j * 0.6 + t * 4) * 3, yy); } c.stroke(); }
    const tx = W * 0.72, th = H * 0.42; K.rr(c, tx, gy - th - 10, 16, th, 8, '#ffffff', INK, 2); c.fillStyle = U.mix('#60a5fa', '#ef4444', clamp(R.n, 0, 1)); c.fillRect(tx + 4, gy - 14 - (th - 8) * clamp(R.n, 0.05, 1) * k, 8, (th - 8) * clamp(R.n, 0.05, 1) * k); K.circle(c, tx + 8, gy - 6, 11, U.mix('#60a5fa', '#ef4444', clamp(R.n, 0, 1)));
    if (o.item) U.text(c, o.item, W * 0.88, gy - 30, { size: 26, align: 'center' });
    readout(c, W, H, R, k);
  };
  S.build = (c, W, H, p, R, k, t, o) => {
    const gy = K.room(c, W, H, { wall: o.wall || '#f5f5f4' }), q = clamp(R.q, 0, 1), fail = q < 0.45 && k > 0.85;
    if (o.bridge) { K.rr(c, W * 0.1, gy - 70, W * 0.16, 70, 4, '#a8a29e'); K.rr(c, W * 0.74, gy - 70, W * 0.16, 70, 4, '#a8a29e'); c.save(); c.translate(W * 0.5, gy - 74); if (fail) c.rotate(0.25); const layers = clamp(Math.round(2 + q * 5), 1, 8); for (let i = 0; i < layers * k; i++) K.rr(c, -W * 0.25, -i * 6, W * 0.5, 6, 2, '#fde68a', INK, 1); c.restore(); K.rr(c, W * 0.46, gy - 74 - 40 + (fail ? 30 : 0), 36, 30, 4, '#475569'); U.text(c, 'load', W * 0.46 + 18, gy - 74 - 25 + (fail ? 30 : 0), { size: 10, align: 'center', color: '#fff' }); }
    else { const n = Math.round((4 + q * 8) * k); c.save(); c.translate(W * 0.35, gy); if (fail) c.rotate(-0.3); for (let i = 0; i < n; i++) K.rr(c, -30 + (i % 2) * 4, -(i + 1) * 16, 60, 15, 3, i % 2 ? '#fca5a5' : '#fdba74', INK, 1); c.restore(); }
    if (o.item) U.text(c, o.item, W * 0.75, gy - 20, { size: 30, align: 'center' });
    if (fail) U.text(c, 'It failed — change the plan', W * 0.5, H * 0.22, { size: 14, align: 'center', color: '#b91c1c', weight: 700 });
    readout(c, W, H, R, k);
  };
  S.sound = (c, W, H, p, R, k, t, o) => {
    const gy = K.room(c, W, H, { wall: o.wall || '#fdf4ff' }), q = clamp(R.q, 0, 1);
    if (o.bottles) for (let i = 0; i < 6; i++) { const x = W * (0.08 + i * 0.07), lv = 0.2 + i * 0.12; K.rr(c, x, gy - 70, 26, 66, 8, null, INK, 2); c.fillStyle = '#60a5fa'; c.fillRect(x + 3, gy - 6 - 60 * lv, 20, 60 * lv); }
    else { U.line(c, [[W * 0.08, gy - 50], [W * 0.46, gy - 50]], INK, 3); const a = Math.sin(t * 40) * 6 * q * k; c.strokeStyle = '#7c3aed'; c.lineWidth = 2; c.beginPath(); for (let i = 0; i <= 30; i++) { const x = W * 0.08 + (W * 0.38 * i) / 30; c.lineTo(x, gy - 50 + Math.sin((Math.PI * i) / 30) * a); } c.stroke(); }
    const fr = 2 + clamp(R.n, 0, 1) * 8;
    for (let i = 1; i <= 5; i++) { c.strokeStyle = `rgba(124,58,237,${q * k * (1 - i / 6)})`; c.lineWidth = 2; c.beginPath(); c.arc(W * 0.5, gy - 50, i * (W * 0.07) + ((t * fr * 6) % (W * 0.07)), -0.6, 0.6); c.stroke(); }
    if (o.item) U.text(c, o.item, W * 0.86, gy - 30, { size: 28, align: 'center' }); else K.person(c, W * 0.86, gy, 0.9);
    readout(c, W, H, R, k);
  };
  S.fly = (c, W, H, p, R, k, t, o) => {
    K.bg(c, W, H, { sky: '#dbeafe', ground: '#86efac', gy: 0.85 }); const gy = H * 0.85; K.cloud(c, W * 0.6, H * 0.2, 1);
    const up = clamp(R.n, 0.05, 1), y = o.drop ? H * 0.15 + (gy - H * 0.15 - 20) * k : gy - 20 - Math.sin(Math.PI * clamp(k, 0, 1)) * (gy - H * 0.2) * up, x = o.drop ? W * 0.4 : W * (0.12 + 0.7 * k);
    if (o.drop) { const q = clamp(R.q, 0, 1); c.fillStyle = U.mix('#fca5a5', '#86efac', q); c.beginPath(); c.arc(x, y - 30, 26, Math.PI, 0); c.fill(); c.strokeStyle = INK; c.lineWidth = 1.5; c.stroke(); U.line(c, [[x - 26, y - 30], [x, y]], INK, 1); U.line(c, [[x + 26, y - 30], [x, y]], INK, 1); }
    U.text(c, o.item || '🚀', x, y, { size: 24, align: 'center' });
    readout(c, W, H, R, k);
  };
  S.mirror = (c, W, H, p, R, k, t, o) => {
    const gy = K.room(c, W, H, { wall: o.wall || '#f8fafc' }), q = clamp(R.q, 0, 1);
    K.rr(c, W * 0.1, gy - 120, 40, 110, 6, '#cbd5e1', INK, 2); K.rr(c, W * 0.55, gy - 120, 40, 110, 6, '#cbd5e1', INK, 2);
    U.line(c, [[W * 0.04, gy - 100], [W * 0.1 + 20, gy - 100], [W * 0.1 + 20, gy - 30], [W * 0.55 + 20, gy - 30]], `rgba(234,179,8,${0.4 + 0.6 * k})`, 3);
    const sz = 10 + 30 * clamp(R.n, 0, 1) * k; U.text(c, o.item || '🌳', W * 0.82, gy - 40, { size: sz, align: 'center' });
    K.pill && K.pill(c, q > 0.7 ? 'Sharp image' : 'Blurry image', W * 0.82, gy - 110, { bg: q > 0.7 ? '#dcfce7' : '#fee2e2' });
    readout(c, W, H, R, k);
  };

  /* ---------- builder ---------- */
  const PJ = (d) => {
    const lo = d.band[0], hi = d.band[1] == null ? Infinity : d.band[1], soft = d.band[2] || Math.abs(lo) * 0.5 || 1;
    const max = d.max || (isFinite(hi) ? hi * 1.6 : lo * 2);
    const target = d.tgt || (isFinite(hi) ? `${d.label} between ${f(lo)} and ${f(hi)} ${d.unit}` : `${d.label} at least ${f(lo)} ${d.unit}`);
    CHP.PROJECTS.push({ id: d.id, lab: d.lab, icon: d.icon, title: d.title, level: d.level, goal: d.goal, real: d.real, materials: d.materials, controls: d.controls,
      skills: d.skills, f: d.f, q: d.q, ext: d.ext, target,
      compute(p) { const v = d.v(p), s = d.score ? d.score(p, v) : near(v, lo, hi, soft);
        return { stats: [[d.label, v, d.unit]].concat(d.more ? d.more(p, v) : []), score: clamp(s, 0, 100), target, band: [lo, hi], max, n: clamp(v / max, 0, 1), q: clamp(s, 0, 100) / 100,
          made: d.made(p, v), verdict: v < lo ? d.low : v > hi ? d.high : d.good, tips: d.tips }; },
      draw(c, W, H, p, R, k, t) { S[d.kind](c, W, H, p, R, k, t, d.o || {}); },
      home: d.home, safety: d.safety });
    /* starting plan should need improving: if the default already scores high, move one slider to a weaker setting */
    const Pj = CHP.PROJECTS[CHP.PROJECTS.length - 1], base = {}; Pj.controls.forEach((q) => (base[q[0]] = q[5]));
    if (Pj.compute(base).score > 75) { let bestQ = null, bestV = 0, bestD = 1e9;
      Pj.controls.forEach((q) => { if (q[7]) return; for (let i = 0; i <= 12; i++) { const val = +(q[2] + Math.round(((q[3] - q[2]) * i) / 12 / q[4]) * q[4]).toFixed(6); const pp = Object.assign({}, base, { [q[0]]: val }); const sc = Pj.compute(pp).score, dd = Math.abs(sc - 45); if (dd < bestD) { bestD = dd; bestQ = q; bestV = val; } } });
      if (bestQ && bestD < 30) bestQ[5] = bestV; }
  };

  const CH = 'chem', PH = 'phys';
  /* ===================== CHEMISTRY (44) ===================== */
  PJ({ id: 'sanitiser', lab: CH, icon: '🧴', title: 'Hand sanitiser that kills germs', level: 'S1–S4', kind: 'jar', o: { col: '#a5f3fc', item: '🧴', ptxt: 'Bottles filled' },
    goal: 'Mix alcohol, water and glycerine into a sanitiser that is at least 60 % alcohol but still gentle on skin.', real: 'Clinics, schools and markets use sanitiser where soap and water are not close by. Below about 60 % alcohol it does not kill germs well.',
    materials: ['Ethanol or isopropyl alcohol (90 %+)', 'Clean water', 'Glycerine', 'Measuring cylinder', 'Clean bottles'],
    controls: [['a', 'Alcohol (90 %)', 50, 500, 10, 300, 'mL'], ['w', 'Water', 0, 300, 10, 100, 'mL'], ['g', 'Glycerine', 0, 30, 1, 10, 'mL']],
    v: (p) => (p.a * 0.9 * 100) / (p.a + p.w + p.g), label: 'Alcohol content', unit: '%', band: [60, 80, 15], more: (p) => [['Volume made', p.a + p.w + p.g, 'mL'], ['50 mL bottles', Math.floor((p.a + p.w + p.g) / 50), '']],
    made: (p, v) => `${f(p.a + p.w + p.g)} mL of sanitiser at ${f(v)} % alcohol.`, low: 'Too weak to kill germs: use more alcohol or less water.', high: 'Strong enough, but harsh on skin: a little more water or glycerine is fine.', good: 'Just right: kills germs and protects hands.',
    tips: ['Measure carefully with a cylinder, not a cup.', 'Label the bottle with the date and the alcohol percentage.'], home: ['Measure the alcohol into a clean jug.', 'Add the water and glycerine and stir gently.', 'Pour into small labelled bottles with lids.', 'Rub about 3 mL over hands until dry.'],
    safety: 'Alcohol catches fire easily: keep away from flames and stoves. Do not drink. Store out of reach of small children.', skills: ['measure', 'safety', 'analyse'], f: ['alcohol-by-volume', 'dilution'], q: 'Why does adding more water make the sanitiser less effective?' });
  PJ({ id: 'yoghurt', lab: CH, icon: '🥛', title: 'Make yoghurt from milk', level: 'P6–S3', kind: 'jar', o: { col: '#fef3c7', item: '🥣', ptxt: 'Cups of yoghurt' },
    goal: 'Keep warm milk with a spoon of yoghurt at the right temperature so bacteria turn it thick and tangy.', real: 'Yoghurt keeps milk safe for longer and is a nutritious food. Bacteria turn milk sugar (lactose) into lactic acid, which thickens it.',
    materials: ['1 L milk (boiled then cooled)', '2 spoons of plain yoghurt', 'A flask or warm cloth', 'Thermometer'],
    controls: [['T', 'Temperature kept', 20, 60, 1, 43, '°C'], ['h', 'Time', 1, 16, 0.5, 7, 'h'], ['s', 'Starter yoghurt', 0, 6, 1, 2, 'spoons']],
    v: (p) => { const fT = Math.exp(-(((p.T - 43) / 8) ** 2)); return p.s === 0 ? 0 : clamp(100 * (1 - Math.exp(-p.h * fT * (0.18 + p.s * 0.04))), 0, 100); }, label: 'Thickness (set)', unit: '%', band: [70, 95, 25], more: (p) => [['Cups (200 mL)', 5, '']],
    made: (p, v) => (v > 70 ? `About 1 litre of thick yoghurt after ${f(p.h)} hours at ${p.T} °C.` : `Milk that is only ${f(v)} % set — still runny.`), low: 'Still runny: keep it closer to 43 °C, wait longer or add starter.', high: 'Very sour and watery on top: it stood too long.', good: 'Thick, creamy and pleasantly sour.',
    tips: ['Boil the milk first to kill unwanted germs, then cool to warm.', 'Wrap the container in a cloth or put it in a flask to keep it warm.'], home: ['Boil milk, then cool until it feels warm on your wrist (about 43 °C).', 'Stir in two spoons of plain yoghurt.', 'Cover and keep warm for 6–8 hours.', 'Put in a cool place and eat within 3 days.'],
    safety: 'Use clean, boiled containers. Throw away yoghurt that smells bad or grows mould.', skills: ['measure', 'predict', 'real'], f: ['temperature', 'doubling'], q: 'Why does yoghurt fail if the milk is too hot or too cold?' });
  PJ({ id: 'bread', lab: CH, icon: '🍞', title: 'Bread dough that rises with yeast', level: 'P6–S3', kind: 'jar', o: { col: '#fde68a', bub: 1, full: 1, item: '🍞', ptxt: 'Loaves' },
    goal: 'Choose sugar, water temperature and waiting time so yeast makes enough carbon dioxide to double the dough.', real: 'Bakeries depend on yeast fermentation: yeast eats sugar and releases carbon dioxide that makes bread light.',
    materials: ['Flour', 'Dry yeast', 'Sugar', 'Warm water', 'Bowl and cloth'],
    controls: [['su', 'Sugar', 0, 50, 5, 15, 'g'], ['T', 'Water temperature', 10, 70, 1, 38, '°C'], ['m', 'Rising time', 10, 180, 10, 60, 'min']],
    v: (p) => { const fT = p.T > 55 ? 0 : Math.exp(-(((p.T - 37) / 12) ** 2)); return 100 + 140 * (1 - Math.exp(-(p.m / 60) * fT * (0.4 + p.su / 25))); }, label: 'Dough size', unit: '% of start', band: [190, 240, 50], max: 260,
    made: (p, v) => `Dough that grew to ${f(v)} % of its starting size.`, low: 'Not risen enough: use warm (not hot) water, a little sugar, and wait longer.', high: 'Over-risen: it may collapse. Shorten the time.', good: 'Doubled in size — ready to bake.',
    tips: ['Water hotter than about 55 °C kills yeast.', 'Cover the bowl so the dough does not dry out.'], home: ['Mix warm water, sugar and yeast; wait 5 minutes for foam.', 'Add flour and knead for 10 minutes.', 'Cover and leave in a warm place until doubled.', 'Bake with an adult.'],
    safety: 'Use oven gloves and an adult’s help with the oven or stove.', skills: ['measure', 'predict', 'analyse'], f: ['fermentation-ethanol', 'rate-doubling'], q: 'What gas makes the dough rise, and where does it come from?' });
  PJ({ id: 'compost', lab: CH, icon: '🍂', title: 'Compost heap for the garden', level: 'P6–S3', kind: 'plants', o: { fruit: '🥬' },
    goal: 'Mix dry brown and fresh green material and keep it moist so it rots into rich compost.', real: 'Compost feeds soil for free, saves money on fertiliser and turns kitchen and farm waste into something useful.',
    materials: ['Dry leaves, straw (brown)', 'Vegetable peels, fresh grass (green)', 'Water', 'Spade'],
    controls: [['b', 'Brown parts per green part', 0.5, 6, 0.5, 3, ''], ['mo', 'Moisture', 10, 90, 5, 50, '%'], ['tu', 'Turns per month', 0, 8, 1, 2, '']],
    v: (p) => clamp(100 * near(p.b, 2.5, 3.5, 2.5) / 100 * near(p.mo, 40, 60, 35) / 100 * (0.6 + Math.min(p.tu, 4) * 0.1), 0, 100), label: 'Compost quality', unit: '%', band: [70, 100, 30],
    more: (p, v) => [['Ready in', v > 5 ? clamp(180 - v * 1.2, 30, 180) : 365, 'days']], made: (p, v) => `A compost heap scoring ${f(v)} % — rich, crumbly compost in about ${f(clamp(180 - v * 1.2, 30, 180))} days.`,
    low: 'Slow or smelly: balance brown and green (about 3 : 1), keep it as damp as a squeezed sponge and turn it.', high: '', good: 'Warm, earthy-smelling compost that will feed your crops.',
    tips: ['Too much green makes it smell; too much brown makes it slow.', 'Turning adds air for the microbes.'], home: ['Pile layers of brown and green material.', 'Sprinkle water so it feels like a wrung-out sponge.', 'Turn it every two weeks.', 'Use it when dark and crumbly.'],
    safety: 'Wear gloves and wash hands after handling compost.', skills: ['design', 'real', 'analyse'], f: ['compost-mix', 'ratio'], q: 'Why do microbes need both air and water to make compost?' });
  PJ({ id: 'beetdye', lab: CH, icon: '🧣', title: 'Natural dye for cloth', level: 'S1–S3', kind: 'jar', o: { col: '#be185d', heat: 1, item: '🧣', ptxt: 'Dyed cloths' },
    goal: 'Boil beetroot or turmeric with cloth and a little salt (mordant) to get a strong colour that does not wash out.', real: 'Before factory dyes, all cloth was coloured with plants. Natural dyes are cheap, safe and used in crafts and imigongo art.',
    materials: ['Beetroot or turmeric', 'Cotton cloth', 'Salt or alum (mordant)', 'Pot and water'],
    controls: [['g', 'Plant material', 20, 400, 10, 150, 'g'], ['sa', 'Salt (mordant)', 0, 40, 2, 10, 'g'], ['m', 'Boiling time', 5, 90, 5, 30, 'min']],
    v: (p) => clamp(100 * (1 - Math.exp(-p.g / 140)) * (1 - Math.exp(-p.m / 25)) * (0.55 + 0.45 * Math.min(p.sa, 15) / 15), 0, 100), label: 'Colour fastness', unit: '%', band: [65, 100, 30],
    made: (p, v) => `A cloth dyed ${f(v)} % fast — ${v > 65 ? 'the colour stays after washing' : 'the colour fades in the wash'}.`, low: 'Pale or washes out: use more plant, boil longer and add the mordant.', high: '', good: 'Rich colour that stays after washing.',
    tips: ['Wet the cloth before dyeing so it takes colour evenly.', 'Rinse in cold water until it runs clear.'], home: ['Chop plant material and boil in water for 30 minutes.', 'Add salt, then the wet cloth.', 'Simmer, stirring, then leave to cool.', 'Rinse and dry in the shade.'],
    safety: 'Hot dye splashes: use a long spoon and ask an adult to help with the stove.', skills: ['design', 'measure', 'real'], f: ['concentration', 'mass-percent-solution'], q: 'What does the mordant do to help the dye stick?' });
  PJ({ id: 'balloon-co2', lab: CH, icon: '🎈', title: 'Inflate a balloon with a reaction', level: 'P6–S2', kind: 'jar', o: { col: '#e0f2fe', bub: 1, item: '🎈', ptxt: 'Balloon size' },
    goal: 'Choose baking soda and vinegar amounts to blow up a balloon to about 1.5 litres without bursting.', real: 'Gas-producing reactions inflate airbags, make cakes rise and power fire extinguishers.',
    materials: ['Baking soda', 'Vinegar', 'Bottle', 'Balloon', 'Funnel'],
    controls: [['b', 'Baking soda', 1, 40, 1, 12, 'g'], ['vi', 'Vinegar', 20, 400, 10, 200, 'mL']],
    v: (p) => Math.min(p.b / 84, (p.vi * 0.05) / 60) * 24, label: 'Gas made', unit: 'L', band: [1.2, 2, 0.8], max: 3,
    more: (p) => [['Limiting reagent', p.b / 84 < (p.vi * 0.05) / 60 ? 'baking soda' : 'vinegar', '']], made: (p, v) => `${f(v)} litres of carbon dioxide inflating the balloon.`,
    low: 'Small balloon: one ingredient runs out — add more of the limiting one.', high: 'Too much gas: the balloon may burst. Use less.', good: 'A nicely inflated balloon.',
    tips: ['Vinegar is about 5 % acid, so you need plenty of it.', 'The ingredient that runs out first limits the gas.'], home: ['Put vinegar in a bottle.', 'Use a funnel to put baking soda in a balloon.', 'Stretch the balloon over the bottle neck.', 'Lift it so the soda falls in and watch.'],
    safety: 'Point the bottle away from faces. Vinegar stings eyes.', skills: ['predict', 'measure', 'analyse'], f: ['limiting-reagent', 'molar-volume'], q: 'Which ingredient ran out first in your plan, and how do you know?' });
  PJ({ id: 'rusttest', lab: CH, icon: '🔩', title: 'Stop nails from rusting', level: 'S1–S3', kind: 'jar', o: { col: '#fdba74', item: '🔩', ptxt: 'Nails kept' },
    goal: 'Choose a protection and conditions so iron nails rust as little as possible in a week.', real: 'Rust destroys roofs, bridges and tools. Paint, oil and galvanising keep water and oxygen away from iron.',
    materials: ['Iron nails', 'Jars', 'Water and salt', 'Oil, paint or grease'],
    controls: [['pr', 'Protection', 0, 3, 1, 1, '', ['None', 'Oil', 'Paint', 'Galvanised (zinc)']], ['sa', 'Salt in water', 0, 50, 5, 0, 'g/L'], ['d', 'Days', 1, 30, 1, 7, '']],
    v: (p) => clamp(100 - (1 - [0, 0.6, 0.85, 0.95][p.pr]) * (1 + p.sa / 25) * p.d * 6, 0, 100), label: 'Nail still rust-free', unit: '%', band: [80, 100, 40],
    made: (p, v) => `After ${p.d} days the nail is ${f(v)} % rust-free.`, low: 'Rusty: water, oxygen and salt attacked the iron. Use a better coating.', high: '', good: 'Well protected — almost no rust.',
    tips: ['Salt water makes rust much faster (think of boats).', 'Scratched paint lets rust start underneath.'], home: ['Put one nail in each jar: plain, oiled, painted.', 'Cover with water (add salt to some).', 'Check every day for a week.', 'Photograph and compare.'],
    safety: 'Rusty nails can cut: handle with care.', skills: ['predict', 'analyse', 'real'], f: ['rust-mass', 'corrosion-rate'], q: 'Which two things must reach iron for it to rust?' });
  PJ({ id: 'plating', lab: CH, icon: '🗝️', title: 'Copper-plate a key', level: 'S4–S6', kind: 'circuit', o: { dev: 'bulb', cells: (p) => Math.ceil(p.V / 1.5) },
    goal: 'Choose voltage, current and time to coat a key with an even, shiny layer of copper.', real: 'Electroplating protects and decorates jewellery, car parts and coins.',
    materials: ['Copper sulfate solution', 'Copper strip', 'Clean key', 'Battery and wires'],
    controls: [['V', 'Voltage', 1.5, 12, 0.5, 3, 'V'], ['I', 'Current', 0.05, 2, 0.05, 0.3, 'A'], ['m', 'Time', 1, 60, 1, 15, 'min']],
    v: (p) => ((p.I * p.m * 60) / (2 * 96500)) * 63.5 * 1000, label: 'Copper deposited', unit: 'mg', band: [60, 200, 60], max: 400,
    score: (p, v) => near(v, 60, 200, 60) * (p.I > 1 ? 0.6 : 1), more: (p) => [['Finish', p.I > 1 ? 'rough and dark' : 'smooth and shiny', '']],
    made: (p, v) => `${f(v)} mg of copper on the key${p.I > 1 ? ', but the coat is rough' : ', bright and even'}.`, low: 'Thin coat: use a little more current or time.', high: 'Thick, heavy coat — more copper than needed.', good: 'Even, shiny copper coat.',
    tips: ['Low current gives smoother plating than high current.', 'Clean the key with soap first so copper sticks.'], home: ['Only with a teacher in the lab.', 'Connect the key to the negative terminal, copper to positive.', 'Dip both into copper sulfate.', 'Watch the key turn copper-coloured.'],
    safety: 'Copper sulfate is harmful: wear gloves and goggles, do not swallow, and dispose of it as your teacher says.', skills: ['measure', 'safety', 'analyse'], f: ['electrolysis', 'electroplating-time'], q: 'Why does the key need to be connected to the negative terminal?' });
  PJ({ id: 'paper', lab: CH, icon: '📄', title: 'Recycled paper from waste paper', level: 'P6–S2', kind: 'jar', o: { col: '#e5e7eb', item: '📄', ptxt: 'Sheets made' },
    goal: 'Soak, blend and press waste paper into new sheets that are strong enough to write on.', real: 'Recycling paper saves trees, water and energy, and is a small business in many towns.',
    materials: ['Waste paper', 'Water', 'Blender or pestle', 'Screen frame', 'Cloth'],
    controls: [['s', 'Soaking time', 1, 48, 1, 12, 'h'], ['pa', 'Pulp per sheet', 5, 60, 5, 25, 'g'], ['d', 'Drying time', 6, 72, 6, 24, 'h']],
    v: (p) => clamp(100 * (1 - Math.exp(-p.s / 8)) * near(p.pa, 20, 35, 20) / 100 * (1 - Math.exp(-p.d / 18)), 0, 100), label: 'Sheet quality', unit: '%', band: [70, 100, 30],
    made: (p, v) => `Handmade sheets with ${f(v)} % quality.`, low: 'Weak or uneven: soak longer, use the right amount of pulp and dry fully.', high: '', good: 'Strong, smooth sheets you can write on.',
    tips: ['Thin pulp makes fragile sheets; thick pulp makes cardboard.', 'Press out water with a cloth before drying.'], home: ['Tear paper and soak overnight.', 'Blend into pulp with water.', 'Scoop pulp onto a screen and press.', 'Dry in the sun.'],
    safety: 'Ask an adult to use the blender.', skills: ['design', 'real', 'measure'], f: ['percent-change'], q: 'How does recycling paper help the environment?' });
  PJ({ id: 'briquettes', lab: CH, icon: '🧱', title: 'Fuel briquettes from waste', level: 'S1–S4', kind: 'jar', o: { col: '#78350f', heat: 1, item: '🟫', ptxt: 'Briquettes' },
    goal: 'Mix charcoal dust or sawdust with a binder and dry it into briquettes that burn long and clean.', real: 'Briquettes from waste save trees and money compared with buying new charcoal.',
    materials: ['Charcoal dust or sawdust', 'Binder (cassava flour or clay)', 'Water', 'Mould (tin)'],
    controls: [['b', 'Binder', 0, 30, 1, 10, '%'], ['d', 'Drying days', 1, 14, 1, 5, ''], ['p', 'Pressing force', 1, 10, 1, 6, '']],
    v: (p) => clamp(20 + 7 * p.p * near(p.b, 8, 15, 10) / 100 * (1 - Math.exp(-p.d / 3)), 0, 90), label: 'Burning time', unit: 'min', band: [60, 90, 25],
    made: (p, v) => `Briquettes that burn for about ${f(v)} minutes each.`, low: 'Crumbly or damp: press harder, use about 10 % binder and dry longer.', high: '', good: 'Firm briquettes that burn long and steady.',
    tips: ['Too much clay binder makes a lot of ash.', 'Dry in the sun on a rack so air can reach all sides.'], home: ['Mix dust with binder and a little water.', 'Press into a tin mould.', 'Remove and dry for 5 days.', 'Test-burn one in a stove.'],
    safety: 'Burn only outdoors or in a stove with good air flow — smoke contains carbon monoxide.', skills: ['design', 'real', 'problem'], f: ['fuel-energy-density', 'charcoal-for-boiling'], q: 'Why does a briquette need to be completely dry before burning?' });
  PJ({ id: 'hardness', lab: CH, icon: '🫧', title: 'Test water hardness with soap', level: 'S1–S3', kind: 'jar', o: { col: '#bae6fd', bub: 1, item: '🫧', ptxt: 'Lather' },
    goal: 'Find how many drops of soap solution a water sample needs to make a lasting lather, and classify it.', real: 'Hard water wastes soap and leaves scale in kettles and pipes. Testing helps choose a water source.',
    materials: ['Water samples (tap, rain, borehole)', 'Liquid soap solution', 'Bottle with lid', 'Dropper'],
    controls: [['h', 'Calcium in the water', 0, 300, 10, 120, 'mg/L'], ['v', 'Water sample', 10, 100, 5, 50, 'mL']],
    v: (p) => 2 + (p.h * p.v) / 400, label: 'Soap drops needed', unit: '', band: [2, 10, 8], max: 40, score: (p, v) => (v > 2 ? 100 : 60),
    more: (p) => [['Water type', p.h < 60 ? 'soft' : p.h < 180 ? 'moderately hard' : 'hard', '']], made: (p, v) => `The sample needed ${f(v)} drops: ${p.h < 60 ? 'soft' : p.h < 180 ? 'moderately hard' : 'hard'} water.`,
    low: '', high: 'Very hard water: it wastes soap. Boiling or a filter can help.', good: 'Soft water — little soap needed.',
    tips: ['Shake the same way each time for a fair test.', 'Rain water is usually soft.'], home: ['Put 50 mL of water in a bottle.', 'Add soap one drop at a time, shaking after each.', 'Count drops until lather lasts 30 seconds.', 'Compare different water sources.'],
    safety: 'Do not drink the test samples.', skills: ['measure', 'analyse', 'communicate'], f: ['water-hardness', 'ppm'], q: 'Why does hard water need more soap?' });
  PJ({ id: 'chroma', lab: CH, icon: '🖍️', title: 'Separate ink colours (chromatography)', level: 'S1–S3', kind: 'jar', o: { col: '#e0e7ff', layers: ['#60a5fa', '#f472b6', '#facc15'], item: '🎨', ptxt: 'Colours found' },
    goal: 'Run a black marker on paper in water long enough to separate its colours clearly.', real: 'Chromatography is used to check food colourings, medicines and in police forensics.',
    materials: ['Filter paper or coffee filter', 'Black water-based marker', 'Cup of water', 'Pencil and ruler'],
    controls: [['d', 'Solvent distance', 2, 15, 0.5, 8, 'cm'], ['s', 'Spot height above water', 0, 3, 0.5, 1.5, 'cm']],
    v: (p) => (p.s === 0 ? 0 : clamp(p.d * 0.45, 0, 6)), label: 'Gap between colours', unit: 'mm', band: [3, 6, 2], max: 7,
    more: (p) => [['Rf of blue dye', 0.8, ''], ['Rf of yellow dye', 0.35, '']], made: (p, v) => (p.s === 0 ? 'The spot dissolved into the water — no separation.' : `Colours separated ${f(v)} mm apart.`),
    low: 'Colours too close or washed away: keep the spot above the water and let the solvent run further.', high: '', good: 'Clear separate bands of colour.',
    tips: ['Draw the start line in pencil — pen ink would run too.', 'Take the paper out before the water reaches the top.'], home: ['Draw a pencil line 2 cm from the bottom of the paper.', 'Put a marker dot on it.', 'Stand it in 1 cm of water.', 'Watch colours climb and separate.'],
    safety: 'Safe; do not drink the water.', skills: ['measure', 'analyse', 'predict'], f: ['rf-value'], q: 'Why do different dyes travel different distances?' });
  PJ({ id: 'seasalt', lab: CH, icon: '🧂', title: 'Salt from salty water in the sun', level: 'P6–S2', kind: 'sun', o: { dev: 'box', item: '🧂' },
    goal: 'Use a sunny tray to evaporate salty water and collect the salt.', real: 'Salt pans by lakes and seas produce table salt this way — energy from the sun only.',
    materials: ['Salty water', 'Black tray', 'Cloth filter', 'Sunny place'],
    controls: [['L', 'Salty water', 0.5, 20, 0.5, 4, 'L'], ['c', 'Salt in water', 5, 60, 1, 35, 'g/L'], ['h', 'Sunny hours', 1, 60, 1, 24, 'h']],
    v: (p) => p.L * p.c * clamp((p.h * 0.25) / p.L, 0, 1), label: 'Salt collected', unit: 'g', band: [100, null, 80], max: 400,
    more: (p) => [['Water evaporated', Math.min(p.L, p.h * 0.25), 'L']], made: (p, v) => `${f(v)} g of salt crystals from ${f(p.L)} L of water.`,
    low: 'Little salt yet: more water, saltier water or more sunny hours.', high: '', good: 'A good harvest of salt.',
    tips: ['A wide, shallow, dark tray evaporates fastest.', 'Filter the water first to remove sand.'], home: ['Filter salty water through cloth.', 'Pour into a dark shallow tray.', 'Leave in the sun and cover at night.', 'Scrape up the salt crystals.'],
    safety: 'Do not eat salt from polluted water.', skills: ['measure', 'real', 'predict'], f: ['seawater-salt', 'evaporation'], q: 'Where does the water go, and why does the salt stay?' });
  PJ({ id: 'chlorinate', lab: CH, icon: '🚰', title: 'Make tank water safe with chlorine', level: 'S2–S4', kind: 'jar', o: { col: '#7dd3fc', item: '🚰', ptxt: 'Safe litres' },
    goal: 'Add the right dose of chlorine to a water tank: enough to kill germs, not so much that it tastes bad.', real: 'Water treatment works and families chlorinate water to prevent cholera and typhoid.',
    materials: ['Water tank or jerrycan', 'Chlorine solution or bleach', 'Dropper or syringe', 'Clock'],
    controls: [['V', 'Water', 10, 5000, 10, 1000, 'L'], ['g', 'Chlorine added', 0, 10, 0.1, 2, 'g'], ['w', 'Waiting time', 0, 120, 5, 30, 'min']],
    v: (p) => (p.g * 1000) / p.V, label: 'Chlorine dose', unit: 'mg/L', band: [0.5, 2, 0.6], max: 4,
    score: (p, v) => near(v, 0.5, 2, 0.6) * (p.w >= 30 ? 1 : 0.5), more: (p) => [['Waited long enough?', p.w >= 30 ? 'yes' : 'no (wait 30 min)', '']],
    made: (p, v) => `${f(p.V)} L of water treated at ${f(v)} mg/L.`, low: 'Too little chlorine: germs may survive.', high: 'Too much: tastes and smells strongly. Dilute with more water.', good: 'Safe to drink after waiting 30 minutes.',
    tips: ['Always wait at least 30 minutes before drinking.', 'Cloudy water should be filtered first.'], home: ['Measure the water volume.', 'Add chlorine as the label says.', 'Stir and cover.', 'Wait 30 minutes before drinking.'],
    safety: 'Never drink concentrated bleach; keep it locked away from children.', skills: ['measure', 'safety', 'real'], f: ['chlorine-dose', 'bleach-drops'], q: 'Why must you wait before drinking chlorinated water?' });
  PJ({ id: 'antacid', lab: CH, icon: '💊', title: 'Which antacid works best?', level: 'S1–S3', kind: 'jar', o: { col: '#fecdd3', bub: 1, item: '💊', ptxt: 'Tablets used' },
    goal: 'Neutralise a cup of vinegar (stomach-acid model) with as few tablets as possible, using an indicator.', real: 'Antacids neutralise excess stomach acid. Comparing products is a fair-test skill used by scientists.',
    materials: ['Vinegar', 'Cabbage indicator', 'Antacid tablets or baking soda', 'Cups'],
    controls: [['a', 'Vinegar', 20, 200, 10, 100, 'mL'], ['n', 'Tablets', 0, 10, 1, 3, ''], ['e', 'Acid one tablet neutralises', 10, 60, 5, 30, 'mL']],
    v: (p) => (100 * p.n * p.e) / p.a, label: 'Acid neutralised', unit: '%', band: [95, 130, 30], max: 200,
    made: (p, v) => `${p.n} tablets neutralised ${f(Math.min(v, 100))} % of the acid.`, low: 'Still acidic (indicator stays red/pink): add another tablet.', high: 'Too many tablets: the cup is now alkaline (green/blue).', good: 'Neutral: the indicator turned purple.',
    tips: ['Crush tablets so they react faster.', 'Use the same amount of vinegar for each brand.'], home: ['Pour 100 mL vinegar with a little cabbage indicator.', 'Add a crushed tablet and stir.', 'Keep adding until purple.', 'Count the tablets.'],
    safety: 'Do not take medicine except as a doctor or label says.', skills: ['analyse', 'measure', 'predict'], f: ['antacid-tablets', 'titration'], q: 'What colour shows the mixture is neutral?' });
  PJ({ id: 'vitc', lab: CH, icon: '🍊', title: 'Vitamin C in fruit juices', level: 'S2–S4', kind: 'jar', o: { col: '#fdba74', item: '🍊', ptxt: 'Juices tested' },
    goal: 'Count iodine drops a juice can decolourise to compare vitamin C content, keeping the test fair.', real: 'Vitamin C prevents scurvy and helps the body fight infection. Fresh juice has more than old or boiled juice.',
    materials: ['Juices (orange, passion, tree tomato)', 'Iodine solution with starch', 'Dropper', 'Cups'],
    controls: [['vc', 'Vitamin C in juice', 5, 80, 1, 45, 'mg/100 mL'], ['age', 'Juice age', 0, 7, 1, 0, 'days'], ['bo', 'Boiled?', 0, 1, 1, 0, '', ['No', 'Yes']]],
    v: (p) => p.vc * Math.pow(0.85, p.age) * (p.bo ? 0.5 : 1), label: 'Vitamin C left', unit: 'mg/100 mL', band: [30, null, 20], max: 90,
    more: (p, v) => [['Iodine drops decolourised', Math.round(v / 2), '']], made: (p, v) => `The juice still has ${f(v)} mg of vitamin C per 100 mL.`,
    low: 'Low vitamin C: drink juice fresh and don’t boil it.', high: '', good: 'Rich in vitamin C.',
    tips: ['Heat and air destroy vitamin C.', 'Use the same volume of juice each time.'], home: ['Put 10 drops of starch-iodine (blue) in a cup.', 'Add juice drop by drop until the blue disappears.', 'Fewer drops = more vitamin C.', 'Compare fresh and old juice.'],
    safety: 'Iodine stains and is harmful to swallow.', skills: ['analyse', 'measure', 'real'], f: ['concentration', 'percent-change'], q: 'Why does boiling reduce the vitamin C in juice?' });
  PJ({ id: 'cassava-starch', lab: CH, icon: '🥔', title: 'Extract starch from cassava', level: 'P6–S3', kind: 'jar', o: { col: '#fafaf9', item: '🥣', ptxt: 'Starch collected' },
    goal: 'Grate, wash and settle cassava to collect as much clean starch as possible.', real: 'Cassava starch is used for food, glue, paper and textiles — a value-adding activity for farmers.',
    materials: ['Fresh cassava', 'Grater', 'Clean water', 'Cloth', 'Basin'],
    controls: [['m', 'Cassava', 0.5, 10, 0.5, 2, 'kg'], ['wa', 'Washes', 1, 6, 1, 3, ''], ['st', 'Settling time', 1, 24, 1, 6, 'h']],
    v: (p) => p.m * 1000 * 0.25 * (1 - Math.pow(0.5, p.wa)) * (1 - Math.exp(-p.st / 3)), label: 'Starch collected', unit: 'g', band: [300, null, 200], max: 2500,
    made: (p, v) => `${f(v)} g of white starch from ${f(p.m)} kg of cassava.`, low: 'Little starch: wash the pulp more and let it settle longer.', high: '', good: 'A good amount of clean starch.',
    tips: ['Cassava is about a quarter starch.', 'Pour off the water gently so the starch stays at the bottom.'], home: ['Peel and grate cassava.', 'Squeeze pulp in water through a cloth, several times.', 'Let the milky water settle.', 'Pour off water and dry the white starch.'],
    safety: 'Raw cassava can be toxic — never eat it raw; wash hands after handling.', skills: ['measure', 'real', 'design'], f: ['percent-yield', 'filtration-recovery'], q: 'Why does starch sink to the bottom while water stays on top?' });
  PJ({ id: 'flourglue', lab: CH, icon: '🧪', title: 'Glue from flour or starch', level: 'P6–S2', kind: 'jar', o: { col: '#fef3c7', heat: 1, item: '📦', ptxt: 'Boxes glued' },
    goal: 'Cook flour with water to make a paste that holds paper firmly when dry.', real: 'Starch glues are used in bookbinding, wallpaper, cardboard and school crafts.',
    materials: ['Flour or cassava starch', 'Water', 'Pot', 'Spoon'],
    controls: [['r', 'Water per part flour', 1, 8, 0.5, 3, ''], ['m', 'Cooking time', 0, 15, 1, 5, 'min']],
    v: (p) => clamp(100 * near(p.r, 2.5, 4, 2.5) / 100 * (1 - Math.exp(-(p.m + 0.5) / 3)), 0, 100), label: 'Glue strength', unit: '%', band: [70, 100, 30],
    made: (p, v) => `A paste with ${f(v)} % strength.`, low: 'Too runny or lumpy: use about 3 parts water and cook until it thickens.', high: '', good: 'Smooth, strong glue.',
    tips: ['Stir all the time while cooking to avoid lumps.', 'A pinch of salt helps it keep longer.'], home: ['Mix flour with cold water until smooth.', 'Heat, stirring, until thick and clear.', 'Cool before use.', 'Store covered for a few days.'],
    safety: 'Hot paste sticks to skin — let it cool.', skills: ['design', 'measure', 'real'], f: ['ratio'], q: 'What happens to starch when it is heated in water?' });
  PJ({ id: 'bioplastic', lab: CH, icon: '♻️', title: 'Bioplastic from starch', level: 'S2–S5', kind: 'jar', o: { col: '#d9f99d', heat: 1, item: '🟩', ptxt: 'Sheets of bioplastic' },
    goal: 'Cook starch with vinegar and glycerine to make a flexible plastic film that breaks down in soil.', real: 'Plastic bags are banned in Rwanda. Bioplastics from crops can replace some plastics.',
    materials: ['Cassava or maize starch', 'Water', 'Vinegar', 'Glycerine', 'Pan'],
    controls: [['g', 'Glycerine', 0, 10, 0.5, 3, 'mL'], ['vi', 'Vinegar', 0, 10, 0.5, 5, 'mL'], ['m', 'Cooking time', 2, 20, 1, 8, 'min']],
    v: (p) => clamp(100 * near(p.g, 2, 4, 3) / 100 * (0.5 + 0.5 * Math.min(p.vi, 5) / 5) * (1 - Math.exp(-p.m / 4)), 0, 100), label: 'Film quality', unit: '%', band: [70, 100, 30],
    more: (p) => [['Feel', p.g < 1.5 ? 'brittle' : p.g > 5 ? 'sticky' : 'flexible', '']], made: (p, v) => `A bioplastic film with ${f(v)} % quality (${p.g < 1.5 ? 'brittle' : p.g > 5 ? 'sticky' : 'flexible'}).`,
    low: 'Brittle or sticky: about 3 mL glycerine per 10 g starch and cook until clear.', high: '', good: 'Flexible, clear bioplastic.',
    tips: ['Glycerine makes it bendy (a plasticiser).', 'Spread thin on foil and dry for 2 days.'], home: ['Mix 10 g starch, 60 mL water, 5 mL vinegar and 3 mL glycerine.', 'Heat gently and stir until thick and clear.', 'Spread on foil.', 'Dry and test how it bends.'],
    safety: 'Hot mixture: an adult should help.', skills: ['design', 'problem', 'real'], f: ['polymer-mass'], q: 'Why is a bioplastic better for the environment than ordinary plastic?' });
  PJ({ id: 'extinguisher', lab: CH, icon: '🧯', title: 'Put out a candle with CO₂', level: 'P6–S2', kind: 'jar', o: { col: '#e0f2fe', bub: 1, item: '🕯️', ptxt: 'Candles put out' },
    goal: 'Make enough carbon dioxide to pour over and put out a row of candles.', real: 'CO₂ fire extinguishers smother fires by pushing oxygen away.',
    materials: ['Baking soda', 'Vinegar', 'Jug', 'Candles'],
    controls: [['b', 'Baking soda', 2, 30, 1, 10, 'g'], ['vi', 'Vinegar', 50, 400, 10, 200, 'mL']],
    v: (p) => Math.floor((Math.min(p.b / 84, (p.vi * 0.05) / 60) * 24) / 0.4), label: 'Candles put out', unit: '', band: [4, null, 3], max: 8,
    made: (p, v) => `Enough CO₂ to put out ${v} candles.`, low: 'Not enough gas: add more of the limiting ingredient.', high: '', good: 'The CO₂ “poured” over and put out the candles.',
    tips: ['CO₂ is heavier than air, so it can be poured.', 'Tip the jug slowly so gas, not liquid, comes out.'], home: ['Mix soda and vinegar in a jug and wait 30 seconds.', 'Tip the jug (not the liquid) over lit candles.', 'Watch the flames go out.'],
    safety: 'Only with an adult. Keep hair and paper away from flames.', skills: ['predict', 'safety', 'real'], f: ['limiting-reagent', 'gas-density'], q: 'Why can carbon dioxide be poured like water?' });
  PJ({ id: 'foam', lab: CH, icon: '🧪', title: 'Catalyst foam (elephant toothpaste)', level: 'S2–S5', kind: 'jar', o: { col: '#fca5a5', bub: 1, full: 1, item: '🫧', ptxt: 'Foam' },
    goal: 'Use yeast as a catalyst to break down hydrogen peroxide quickly into a tall tower of foam.', real: 'Catalysts speed up reactions without being used up — in car exhausts, factories and our bodies (enzymes).',
    materials: ['3 % hydrogen peroxide', 'Dry yeast and warm water', 'Dish soap', 'Bottle on a tray'],
    controls: [['h', 'Peroxide', 20, 200, 10, 100, 'mL'], ['y', 'Yeast', 0, 10, 0.5, 3, 'g'], ['T', 'Water temperature', 10, 50, 1, 35, '°C']],
    v: (p) => p.h * 0.21 * (1 - Math.exp(-p.y / 2)) * (0.5 + 0.5 * Math.exp(-(((p.T - 37) / 15) ** 2))), label: 'Foam height', unit: 'cm', band: [15, 45, 12], max: 50,
    made: (p, v) => `A ${f(v)} cm tower of foam.`, low: 'Slow foam: more yeast (catalyst) and warm water speed it up.', high: 'Huge foam — it overflowed the tray!', good: 'A great foam tower.',
    tips: ['The yeast is not used up — it is a catalyst.', 'The foam is just oxygen bubbles in soap and water.'], home: ['Only with a teacher.', 'Mix peroxide and dish soap in a bottle on a tray.', 'Add yeast mixed with warm water.', 'Feel the bottle get warm.'],
    safety: 'Wear goggles. Even 3 % peroxide irritates eyes and skin.', skills: ['predict', 'safety', 'analyse'], f: ['catalyst-turnover', 'reaction-rate'], q: 'How can you tell the yeast is a catalyst?' });
  PJ({ id: 'pasteurise', lab: CH, icon: '🍼', title: 'Pasteurise milk safely', level: 'S1–S4', kind: 'jar', o: { col: '#fefce8', heat: 1, item: '🥛', ptxt: 'Safe milk' },
    goal: 'Heat raw milk to the right temperature for the right time to kill harmful germs without spoiling the taste.', real: 'Pasteurised milk is safer for children in schools and homes. Dairies use 72 °C for 15 seconds or 63 °C for 30 minutes.',
    materials: ['Raw milk', 'Pot', 'Thermometer', 'Clean containers'],
    controls: [['T', 'Temperature', 50, 100, 1, 72, '°C'], ['s', 'Holding time', 5, 1800, 5, 30, 's']],
    v: (p) => clamp(p.s / (360 * Math.pow(10, -(p.T - 63) / 4.3)), 0, 12), label: 'Germ reduction', unit: 'log units', band: [5, 9, 2], max: 12,
    more: (p, v) => [['Germs left from a million', Math.pow(10, 6 - Math.min(v, 6)), '']],
    made: (p, v) => `Milk heated to ${p.T} °C for ${p.s} s: germs reduced ${f(v)} log units.`, low: 'Not safe yet: heat longer or hotter.', high: 'Very safe but cooked taste and lost vitamins: you overheated it.', good: 'Safe milk that still tastes fresh.',
    tips: ['Cool quickly after heating and keep covered.', 'Each log unit means 10 times fewer germs.'], home: ['Heat milk while stirring.', 'Check the thermometer.', 'Hold the temperature for the time needed.', 'Cool fast and store covered and cold.'],
    safety: 'Hot milk scalds — use a cloth on the pot handle.', skills: ['measure', 'real', 'safety'], f: ['first-order-conc', 'temperature'], q: 'Why do higher temperatures need shorter heating times?' });
  PJ({ id: 'jam', lab: CH, icon: '🍓', title: 'Preserve fruit as jam', level: 'S1–S3', kind: 'jar', o: { col: '#e11d48', heat: 1, item: '🍯', ptxt: 'Jars filled' },
    goal: 'Choose the sugar share and boiling time so the jam sets and keeps for months.', real: 'Making jam turns extra fruit into a product to sell and stops waste after harvest.',
    materials: ['Fruit (strawberry, passion, mango)', 'Sugar', 'Lemon juice', 'Pot and clean jars'],
    controls: [['su', 'Sugar share', 20, 80, 1, 60, '%'], ['m', 'Boiling time', 5, 60, 5, 20, 'min']],
    v: (p) => (p.su < 40 ? 0.3 : 1) * clamp(p.su * 4 * (1 - Math.exp(-p.m / 12)), 0, 300), label: 'Shelf life', unit: 'days', band: [180, null, 120], max: 300,
    made: (p, v) => `Jam that keeps about ${f(v)} days unopened.`, low: 'Spoils quickly: sugar near 60 % and enough boiling make it keep.', high: '', good: 'Thick jam that keeps for months.',
    tips: ['Sugar stops microbes by pulling water out of them.', 'Sterilise jars with boiling water.'], home: ['Chop fruit and weigh it.', 'Add sugar and lemon; boil, stirring.', 'Test: a drop on a cold plate wrinkles.', 'Pour into hot clean jars and seal.'],
    safety: 'Boiling jam is very hot and sticky: adult help needed.', skills: ['real', 'measure', 'design'], f: ['mass-percent-solution', 'osmotic-pressure'], q: 'How does sugar stop microbes from growing in jam?' });
  PJ({ id: 'rockcandy', lab: CH, icon: '🍬', title: 'Grow sugar crystals', level: 'P6–S2', kind: 'jar', o: { col: '#fbcfe8', item: '💎', ptxt: 'Crystals' },
    goal: 'Make a supersaturated sugar solution and grow large crystals on a string.', real: 'Crystallisation purifies sugar, salt and medicines in factories.',
    materials: ['Sugar', 'Hot water', 'Jar', 'String and pencil'],
    controls: [['s', 'Sugar per 100 mL water', 50, 300, 10, 200, 'g'], ['d', 'Days', 1, 14, 1, 7, '']],
    v: (p) => (p.s < 180 ? 0 : (p.s - 180) * 0.12 * p.d), label: 'Crystal mass', unit: 'g', band: [20, null, 15], max: 60,
    made: (p, v) => (v > 0 ? `${f(v)} g of sparkling sugar crystals.` : 'No crystals: the solution was not saturated.'), low: 'Few crystals: dissolve more sugar in hot water and wait longer.', high: '', good: 'Big, clear crystals.',
    tips: ['Hot water dissolves much more sugar than cold.', 'Don’t move the jar while crystals grow.'], home: ['Dissolve as much sugar as possible in hot water.', 'Hang a string into the jar.', 'Leave somewhere still for a week.', 'Lift out your crystals.'],
    safety: 'Hot sugar syrup burns: adult help with hot water.', skills: ['predict', 'measure', 'analyse'], f: ['solubility', 'cooling-crystallisation'], q: 'Why do crystals form as the solution cools?' });
  PJ({ id: 'ashpotash', lab: CH, icon: '🌿', title: 'Fertiliser from wood ash', level: 'S1–S4', kind: 'plants', o: { fruit: '🍅' },
    goal: 'Spread the right amount of wood ash to add potash and reduce soil acidity without overdoing it.', real: 'Wood ash from cooking fires is a free source of potassium and lime for gardens.',
    materials: ['Wood ash (cold)', 'Garden plot', 'Scale', 'Soil pH test'],
    controls: [['a', 'Ash per m²', 0, 600, 20, 150, 'g'], ['ph', 'Soil pH before', 4, 7.5, 0.1, 5.2, '']],
    v: (p) => p.ph + p.a * 0.003, label: 'Soil pH after', unit: '', band: [6, 7, 0.8], max: 9,
    more: (p) => [['Potash added', p.a * 0.07, 'g/m²']], made: (p, v) => `Soil pH changed from ${f(p.ph)} to ${f(v)}.`, low: 'Still acidic: a little more ash would help.', high: 'Too alkaline: some crops will suffer. Use less ash.', good: 'Soil pH is right for most crops.',
    tips: ['Use only ash from untreated wood.', 'Mix it into the soil, don’t leave it in heaps.'], home: ['Collect cold wood ash.', 'Weigh and spread it evenly.', 'Dig it in and water.', 'Test pH after two weeks.'],
    safety: 'Ash is alkaline: wear gloves and avoid eyes.', skills: ['measure', 'real', 'analyse'], f: ['ph', 'npk-nutrient'], q: 'Why does wood ash raise the soil pH?' });
  PJ({ id: 'magsep', lab: CH, icon: '🧲', title: 'Separate sand, salt and iron filings', level: 'P6–S2', kind: 'jar', o: { col: '#e7e5e4', item: '🧲', ptxt: 'Recovered' },
    goal: 'Plan the separation steps to recover as much of each part of a mixture as possible.', real: 'Mines and recycling centres separate mixtures using magnets, water and filters.',
    materials: ['Mixture of sand, salt, iron filings', 'Magnet in a bag', 'Water', 'Filter paper', 'Evaporating dish'],
    controls: [['mg', 'Magnet passes', 0, 6, 1, 3, ''], ['wa', 'Water to dissolve salt', 0, 200, 10, 100, 'mL'], ['ev', 'Evaporate fully?', 0, 1, 1, 1, '', ['No', 'Yes']]],
    v: (p) => (100 * (1 - Math.pow(0.4, p.mg)) + 100 * clamp(p.wa / 80, 0, 1) * (p.ev ? 0.95 : 0.4) + 95) / 3, label: 'Average recovery', unit: '%', band: [85, 100, 25],
    made: (p, v) => `Recovered ${f(v)} % of the mixture on average.`, low: 'Some parts were lost: more magnet passes, enough water and full evaporation.', high: '', good: 'Excellent separation — almost nothing lost.',
    tips: ['Put the magnet in a plastic bag so filings come off easily.', 'Salt dissolves, sand does not.'], home: ['Pull out iron filings with the magnet.', 'Add water to dissolve the salt.', 'Filter out the sand.', 'Evaporate the water to get the salt back.'],
    safety: 'Iron filings can get in eyes — don’t blow on them.', skills: ['design', 'problem', 'measure'], f: ['filtration-recovery', 'sand-salt-separation'], q: 'Which property did you use to separate each part?' });
  PJ({ id: 'fizzrate', lab: CH, icon: '⏲️', title: 'Speed up a fizzy tablet', level: 'S2–S4', kind: 'jar', o: { col: '#bbf7d0', bub: 1, item: '⏱️', ptxt: 'Rate' },
    goal: 'Make an effervescent tablet dissolve in under 30 seconds by choosing temperature and how much you crush it.', real: 'Industry and cooking speed up reactions with heat, smaller pieces and stirring.',
    materials: ['Effervescent tablets (vitamin C)', 'Water at different temperatures', 'Thermometer', 'Stopwatch'],
    controls: [['T', 'Water temperature', 5, 70, 1, 25, '°C'], ['cr', 'Pieces (crushing)', 1, 16, 1, 1, ''], ['st', 'Stirring', 0, 1, 1, 0, '', ['No', 'Yes']]],
    v: (p) => 80 / (Math.pow(2, (p.T - 20) / 10) * Math.sqrt(p.cr) * (p.st ? 1.4 : 1)), label: 'Time to dissolve', unit: 's', band: [5, 30, 40], max: 120,
    made: (p, v) => `The tablet dissolved in ${f(v)} seconds.`, low: '', high: 'Too slow: warmer water, more crushing or stirring.', good: 'Fast fizz — goal reached.',
    tips: ['Each 10 °C roughly doubles the rate.', 'Crushing gives more surface area.'], home: ['Put the same volume of water in cups at different temperatures.', 'Drop in a tablet and time it.', 'Repeat with a crushed tablet.', 'Draw a graph.'],
    safety: 'Use warm, not boiling, water.', skills: ['predict', 'analyse', 'measure'], f: ['rate-doubling', 'reaction-rate'], q: 'Why does crushing the tablet make it react faster?' });
  PJ({ id: 'lemongrass', lab: CH, icon: '🌾', title: 'Essential oil from lemongrass', level: 'S3–S6', kind: 'jar', o: { col: '#fef08a', heat: 1, item: '🫙', ptxt: 'Oil collected' },
    goal: 'Use steam distillation to collect fragrant oil from lemongrass for a natural mosquito repellent.', real: 'Essential oils are sold for soaps, perfumes and repellents — an agro-business in Rwanda.',
    materials: ['Fresh lemongrass', 'Pot with lid and tube', 'Cold water bath', 'Small bottle'],
    controls: [['m', 'Lemongrass', 0.5, 10, 0.5, 3, 'kg'], ['h', 'Distilling time', 0.5, 5, 0.5, 2, 'h'], ['co', 'Condenser cooling', 0, 1, 1, 1, '', ['Weak', 'Good']]],
    v: (p) => p.m * 1000 * 0.004 * (1 - Math.exp(-p.h / 1.2)) * (p.co ? 1 : 0.5), label: 'Oil collected', unit: 'mL', band: [6, null, 5], max: 40,
    made: (p, v) => `${f(v)} mL of lemongrass oil.`, low: 'Little oil: more plant, longer distilling and a cold condenser.', high: '', good: 'A good batch of fragrant oil.',
    tips: ['Oil floats on the water collected — skim it off.', 'Cold condensing turns more steam back to liquid.'], home: ['Only with a teacher.', 'Boil chopped lemongrass with water.', 'Pass the steam through a cold tube.', 'Collect the liquid and separate the oil.'],
    safety: 'Steam burns badly. Never seal the pot completely — pressure builds up.', skills: ['design', 'safety', 'real'], f: ['vapour-composition', 'percent-yield'], q: 'Why does steam distillation separate oil from the plant?' });
  PJ({ id: 'candles', lab: CH, icon: '🕯️', title: 'Make candles that burn long', level: 'P6–S3', kind: 'jar', o: { col: '#fef3c7', item: '🕯️', ptxt: 'Candles' },
    goal: 'Choose wax amount and wick thickness for a candle that burns steadily for 4–8 hours.', real: 'Candles are a small business and emergency light source during power cuts.',
    materials: ['Wax', 'Cotton wick', 'Mould or cup', 'Pot for melting'],
    controls: [['w', 'Wax', 50, 500, 10, 200, 'g'], ['wk', 'Wick thickness', 1, 5, 1, 2, '']],
    v: (p) => p.w / (6 + p.wk * 8), label: 'Burning time', unit: 'h', band: [4, 8, 3], max: 15,
    more: (p) => [['Flame', p.wk === 1 ? 'small, may drown' : p.wk >= 4 ? 'big, smoky' : 'steady', '']], made: (p, v) => `A candle that burns about ${f(v)} hours.`,
    low: 'Burns out quickly: more wax or a thinner wick.', high: 'Very long-lasting — great value, but check the flame is not too small.', good: 'Steady candle with a good burning time.',
    tips: ['A thick wick burns wax fast and smokes.', 'Let wax cool slowly so it does not crack.'], home: ['Melt wax over hot water (not direct flame).', 'Fix the wick in a mould.', 'Pour wax and let it cool.', 'Trim the wick to 1 cm.'],
    safety: 'Melted wax burns skin and can catch fire: adult supervision.', skills: ['design', 'measure', 'real'], f: ['fuel-energy-density'], q: 'What is actually burning in a candle flame?' });
  PJ({ id: 'yeastballoon', lab: CH, icon: '🎈', title: 'Yeast blows up a balloon', level: 'P6–S2', kind: 'jar', o: { col: '#fde68a', bub: 1, item: '🎈', ptxt: 'Balloon' },
    goal: 'Find the sugar and temperature that let yeast make the most gas in an hour.', real: 'Fermentation by yeast is used for bread, beer, biofuel and medicines.',
    materials: ['Dry yeast', 'Sugar', 'Warm water', 'Bottle and balloon'],
    controls: [['su', 'Sugar', 0, 40, 2, 10, 'g'], ['T', 'Water temperature', 5, 65, 1, 37, '°C'], ['m', 'Time', 10, 120, 10, 60, 'min']],
    v: (p) => (p.T > 55 ? 0 : Math.exp(-(((p.T - 37) / 12) ** 2))) * Math.min(p.su, 20) * 0.04 * p.m, label: 'Balloon size', unit: 'cm round', band: [25, 50, 15], max: 60,
    made: (p, v) => `The balloon grew to ${f(v)} cm around.`, low: 'Small balloon: warm water near 37 °C and some sugar help yeast.', high: 'Huge balloon!', good: 'A well-inflated balloon from living yeast.',
    tips: ['Yeast is a living fungus — too hot kills it.', 'Compare with a bottle with no sugar (control).'], home: ['Mix yeast, sugar and warm water in a bottle.', 'Fit a balloon over the top.', 'Measure around the balloon every 15 minutes.'],
    safety: 'Safe; wash the bottle after.', skills: ['predict', 'measure', 'analyse'], f: ['fermentation-ethanol', 'rate-doubling'], q: 'Why is a bottle with no sugar a useful control?' });
  PJ({ id: 'turmericstrip', lab: CH, icon: '🟨', title: 'Turmeric test strips for bases', level: 'P6–S2', kind: 'jar', o: { col: '#facc15', item: '🟥', ptxt: 'Strips made' },
    goal: 'Make turmeric paper strips strong enough to turn clearly red in soap and other bases.', real: 'Cheap test strips help check soaps and cleaners at home and in school labs without buying kits.',
    materials: ['Turmeric powder', 'Alcohol or water', 'Paper strips', 'Soap solution'],
    controls: [['t', 'Turmeric', 1, 20, 1, 5, 'g'], ['l', 'Liquid', 20, 200, 10, 50, 'mL'], ['dip', 'Dips', 1, 5, 1, 2, '']],
    v: (p) => clamp(((p.t / p.l) * 100) * 6 * (1 - Math.exp(-p.dip)), 0, 100), label: 'Colour strength', unit: '%', band: [60, 100, 30],
    made: (p, v) => `Yellow strips with ${f(v)} % colour strength: soap turns them ${v > 40 ? 'clearly red' : 'faint orange'}.`, low: 'Pale strips: more turmeric or extra dips.', high: '', good: 'Bright strips that turn red in bases.',
    tips: ['Dry strips in the shade so the colour does not fade.', 'Acids leave them yellow; bases turn them red.'], home: ['Mix turmeric with a little alcohol or water.', 'Dip paper strips and dry.', 'Touch a strip with soap water.', 'Watch it turn red.'],
    safety: 'Turmeric stains clothes.', skills: ['design', 'analyse', 'real'], f: ['ph', 'ph-base'], q: 'What colour does turmeric go in a base, and in an acid?' });
  PJ({ id: 'eggshell', lab: CH, icon: '🥚', title: 'Dissolve an eggshell in vinegar', level: 'S1–S3', kind: 'jar', o: { col: '#fef9c3', bub: 1, item: '🥚', ptxt: 'Shell left' },
    goal: 'Leave an egg in vinegar long enough to dissolve the calcium carbonate shell, leaving a bouncy egg.', real: 'The same reaction explains why acid rain damages limestone buildings and why acids harm teeth.',
    materials: ['Raw egg', 'Vinegar', 'Jar', 'Scale'],
    controls: [['vi', 'Vinegar', 100, 600, 50, 300, 'mL'], ['h', 'Time', 2, 72, 2, 24, 'h']],
    v: (p) => clamp(100 * (1 - Math.exp(-(p.h / 20) * Math.min(1, p.vi / 250))), 0, 100), label: 'Shell dissolved', unit: '%', band: [90, 100, 40],
    more: (p, v) => [['CO₂ released', 5 * 0.44 * v / 100, 'g']], made: (p, v) => `${f(v)} % of the shell dissolved${v > 90 ? ' — a rubbery egg!' : '.'}`,
    low: 'Shell still there: more vinegar or more time (replace the vinegar after a day).', high: '', good: 'Shell gone: a bouncy “naked” egg.',
    tips: ['The bubbles are carbon dioxide.', 'Weigh the egg before and after.'], home: ['Put an egg in a jar of vinegar.', 'Watch bubbles form on the shell.', 'Change the vinegar after one day.', 'Gently rinse and bounce from a low height.'],
    safety: 'Raw egg can carry germs: wash hands.', skills: ['predict', 'measure', 'real'], f: ['co2-from-carbonate', 'mass-loss-rate'], q: 'What gas makes the bubbles, and where does it come from?' });
  PJ({ id: 'alum', lab: CH, icon: '🥤', title: 'Clear muddy water with alum', level: 'S1–S4', kind: 'jar', o: { col: '#a8a29e', item: '💧', ptxt: 'Clear litres' },
    goal: 'Add the right alum dose so mud clumps and settles, leaving clear water.', real: 'Water works use coagulants like alum before filtering and chlorinating.',
    materials: ['Muddy water', 'Alum', 'Bucket', 'Stick for stirring'],
    controls: [['a', 'Alum dose', 0, 200, 5, 40, 'mg/L'], ['s', 'Settling time', 10, 240, 10, 60, 'min']],
    v: (p) => clamp(100 * near(p.a, 30, 60, 50) / 100 * (1 - Math.exp(-p.s / 40)), 0, 100), label: 'Water clarity', unit: '%', band: [85, 100, 30],
    made: (p, v) => `Water ${f(v)} % clear after ${p.s} minutes.`, low: 'Still cloudy: use about 30–60 mg/L and wait longer.', high: '', good: 'Clear water ready for filtering and chlorine.',
    tips: ['Stir fast for 1 minute, then slowly for 5.', 'Clear water is not yet safe — still chlorinate or boil.'], home: ['Add a small amount of alum to muddy water.', 'Stir fast then slowly.', 'Let it settle.', 'Pour off the clear water and disinfect it.'],
    safety: 'Do not drink until disinfected.', skills: ['measure', 'real', 'analyse'], f: ['ppm', 'concentration'], q: 'Why is clear water not always safe to drink?' });
  PJ({ id: 'bricks', lab: CH, icon: '🧱', title: 'Stabilised soil bricks', level: 'S2–S5', kind: 'build', o: { item: '🏠' },
    goal: 'Choose cement share, water and curing days to make strong soil bricks for a classroom wall.', real: 'Stabilised soil bricks are cheaper and greener than fired bricks and are used across Rwanda.',
    materials: ['Soil (sandy clay)', 'Cement', 'Water', 'Brick press'],
    controls: [['c', 'Cement', 0, 15, 1, 7, '%'], ['w', 'Water', 5, 20, 1, 11, '%'], ['d', 'Curing days', 1, 28, 1, 14, '']],
    v: (p) => (1 + p.c * 0.45) * near(p.w, 10, 13, 6) / 100 * (1 - Math.exp(-p.d / 7)) + 0.3, label: 'Brick strength', unit: 'MPa', band: [3, null, 2], max: 7,
    made: (p, v) => `Bricks with a strength of ${f(v)} MPa.`, low: 'Too weak for walls: more cement (5–8 %), correct water and longer curing.', high: '', good: 'Strong bricks for building.',
    tips: ['Keep bricks damp while curing.', 'Too much water makes weak, cracked bricks.'], home: ['Sieve soil and mix with cement.', 'Add water until a ball holds its shape.', 'Press into bricks.', 'Cover and keep damp for two weeks.'],
    safety: 'Cement burns skin: wear gloves.', skills: ['design', 'real', 'problem'], f: ['ratio-three', 'purity'], q: 'What does the cement do inside the brick?' });
  PJ({ id: 'peanut', lab: CH, icon: '🥜', title: 'Energy in a peanut', level: 'S2–S4', kind: 'jar', o: { col: '#bfdbfe', heat: 1, item: '🥜', ptxt: 'Energy' },
    goal: 'Burn a nut under water and measure the energy, keeping heat loss small.', real: 'Food labels give energy in kJ. Calorimetry is how those numbers are found.',
    materials: ['Peanuts', 'Tin can with water', 'Thermometer', 'Needle holder'],
    controls: [['m', 'Nut mass', 0.3, 2, 0.1, 0.8, 'g'], ['w', 'Water', 20, 200, 10, 100, 'g'], ['sh', 'Shield from draughts', 0, 1, 1, 1, '', ['No', 'Yes']]],
    v: (p) => (p.m * 23 * (p.sh ? 0.45 : 0.2) * 1000) / (p.w * 4.2), label: 'Temperature rise', unit: '°C', band: [15, 45, 12], max: 60,
    more: (p, v) => [['Energy measured', (p.w * 4.2 * v) / p.m / 1000, 'kJ/g'], ['Label value', 23, 'kJ/g']], made: (p, v) => `The water warmed by ${f(v)} °C.`,
    low: 'Small rise: less water or a draught shield to lose less heat.', high: 'Water nearly boiled — use more water for an accurate result.', good: 'A clear, measurable temperature rise.',
    tips: ['Most heat escapes to the air — that is why your value is below the label.', 'Stir the water before reading.'], home: ['Only with a teacher.', 'Weigh a nut and put 100 g water in a can.', 'Light the nut and hold it under the can.', 'Record the temperature rise.'],
    safety: 'Nut allergies: never do this if anyone is allergic. Burning food is hot.', skills: ['measure', 'analyse', 'safety'], f: ['calorimetry', 'food-energy'], q: 'Why is your measured energy lower than the value on the label?' });
  PJ({ id: 'breath', lab: CH, icon: '😮‍💨', title: 'Carbon dioxide in your breath', level: 'S1–S3', kind: 'jar', o: { col: '#f5f5f4', bub: 1, item: '🫁', ptxt: 'Cloudiness' },
    goal: 'Breathe through a straw into limewater and compare how fast it turns cloudy at rest and after exercise.', real: 'Our cells release carbon dioxide; breathing rate rises with exercise to get rid of it.',
    materials: ['Limewater', 'Straw', 'Clear cup', 'Stopwatch'],
    controls: [['ex', 'Exercise before', 0, 10, 1, 0, 'min'], ['b', 'Breaths blown', 1, 30, 1, 10, '']],
    v: (p) => clamp(p.b * 6 * (1 + p.ex * 0.12), 0, 100), label: 'Cloudiness', unit: '%', band: [60, 100, 30],
    made: (p, v) => `The limewater is ${f(v)} % cloudy.`, low: 'Only slightly cloudy: blow more breaths.', high: '', good: 'Milky limewater — CO₂ detected.',
    tips: ['Blow gently — never suck up limewater.', 'Exercise makes it cloudy faster.'], home: ['Pour limewater into a cup.', 'Blow gently through a straw.', 'Count breaths until milky.', 'Repeat after jumping for 2 minutes.'],
    safety: 'Limewater is an irritant: blow out, never suck in. Wear goggles.', skills: ['predict', 'measure', 'analyse'], f: ['co2-from-carbonate'], q: 'Why did exercise change the result?' });
  PJ({ id: 'chlorgen', lab: CH, icon: '⚡', title: 'Make disinfectant from salt water', level: 'S4–S6', kind: 'circuit', o: { dev: 'bulb', cells: (p) => Math.ceil(p.V / 3) },
    goal: 'Electrolyse salt water to make a weak chlorine disinfectant (hypochlorite) for cleaning.', real: 'Some clinics and villages make their own disinfectant from salt and solar electricity.',
    materials: ['Salt', 'Water', 'Two carbon (pencil) electrodes', '6–12 V battery'],
    controls: [['V', 'Voltage', 3, 12, 0.5, 6, 'V'], ['I', 'Current', 0.1, 3, 0.1, 1, 'A'], ['h', 'Time', 0.25, 4, 0.25, 1, 'h']],
    v: (p) => ((p.I * p.h * 3600) / (2 * 96485)) * 74.4 * 0.6, label: 'Hypochlorite made', unit: 'g', band: [0.5, 3, 0.5], max: 5,
    more: (p, v) => [['Litres of 0.1 % disinfectant', v, 'L']], made: (p, v) => `${f(v)} g of hypochlorite — enough for ${f(v)} L of cleaning solution.`,
    low: 'Too little disinfectant: more current or time.', high: 'More than you need — and more gas released. Use less.', good: 'A useful batch of cleaning disinfectant.',
    tips: ['Carbon electrodes last longer than metal ones.', 'Store in a dark, labelled bottle.'], home: ['Only in the lab with a teacher.', 'Dissolve salt in water.', 'Pass current through carbon electrodes.', 'Test with an indicator strip.'],
    safety: 'Chlorine gas is toxic: do this only with a teacher, in a well-ventilated room, at low current.', skills: ['safety', 'measure', 'real'], f: ['electrolysis', 'electrolysis-gas-volume'], q: 'Why must this be done in a well-ventilated room?' });
  PJ({ id: 'hydrogen', lab: CH, icon: '💨', title: 'Hydrogen fuel from water', level: 'S3–S6', kind: 'circuit', o: { dev: 'bulb', cells: (p) => Math.ceil(p.V / 1.5) },
    goal: 'Split water with electricity and collect at least 50 mL of hydrogen.', real: 'Green hydrogen made with solar power could fuel buses and factories without CO₂.',
    materials: ['Water with a little baking soda', 'Two electrodes', 'Battery', 'Two test tubes'],
    controls: [['V', 'Voltage', 1.5, 12, 0.5, 6, 'V'], ['I', 'Current', 0.1, 2, 0.1, 0.5, 'A'], ['m', 'Time', 1, 60, 1, 15, 'min']],
    v: (p) => (p.V < 1.8 ? 0 : ((p.I * p.m * 60) / (2 * 96485)) * 24000), label: 'Hydrogen collected', unit: 'mL', band: [50, null, 40], max: 400,
    more: (p, v) => [['Oxygen collected', v / 2, 'mL']], made: (p, v) => `${f(v)} mL of hydrogen and ${f(v / 2)} mL of oxygen.`,
    low: 'Little gas: water needs at least about 1.8 V to split; raise current or time.', high: '', good: 'A good amount of hydrogen.',
    tips: ['Hydrogen collects at the negative electrode — twice as much as oxygen.', 'A squeaky pop test confirms hydrogen.'], home: ['Only with a teacher.', 'Fill test tubes with water and stand over electrodes.', 'Connect the battery.', 'Compare gas volumes.'],
    safety: 'Hydrogen is explosive with air. Collect only small amounts; no flames nearby except the teacher’s pop test.', skills: ['measure', 'safety', 'analyse'], f: ['water-split-gases', 'electrolysis-gas-volume'], q: 'Why is there twice as much hydrogen as oxygen?' });
  PJ({ id: 'displace', lab: CH, icon: '🪙', title: 'Get copper from copper sulfate with iron', level: 'S2–S4', kind: 'jar', o: { col: '#3b82f6', item: '🟤', ptxt: 'Copper made' },
    goal: 'Use iron nails to push copper out of solution and collect it.', real: 'Displacement reactions recover copper from mine waste water.',
    materials: ['Copper sulfate solution', 'Iron nails or steel wool', 'Beaker', 'Filter'],
    controls: [['c', 'Copper sulfate', 0.1, 1, 0.05, 0.5, 'mol/L'], ['v', 'Volume', 50, 500, 25, 200, 'mL'], ['fe', 'Iron added', 1, 20, 1, 6, 'g']],
    v: (p) => Math.min((p.c * p.v) / 1000, p.fe / 55.8) * 63.5, label: 'Copper produced', unit: 'g', band: [4, null, 3], max: 20,
    more: (p) => [['Limiting', (p.c * p.v) / 1000 < p.fe / 55.8 ? 'copper sulfate' : 'iron', '']], made: (p, v) => `${f(v)} g of brown copper metal.`,
    low: 'Little copper: more solution or more iron.', high: '', good: 'Good copper recovery — the blue colour fades.',
    tips: ['The solution turns from blue to pale green.', 'Iron is more reactive than copper, so it displaces it.'], home: ['Only in the lab.', 'Put iron nails in copper sulfate solution.', 'Wait 30 minutes.', 'Filter and dry the copper.'],
    safety: 'Copper sulfate is harmful: gloves and goggles; dispose of safely.', skills: ['predict', 'measure', 'analyse'], f: ['reacting-masses', 'limiting-reagent'], q: 'Why can iron push copper out, but copper cannot push iron out?' });
  PJ({ id: 'acidrain', lab: CH, icon: '🌧️', title: 'Acid rain and seedlings', level: 'S2–S4', kind: 'plants', o: {},
    goal: 'Water seedlings with water of different pH and find the safe range for growth.', real: 'Acid rain from burning fuels damages crops, forests and lakes.',
    materials: ['Bean seeds', 'Cups of soil', 'Vinegar and water', 'pH paper', 'Ruler'],
    controls: [['ph', 'Watering pH', 2, 8, 0.1, 6.5, ''], ['d', 'Days', 3, 21, 1, 14, '']],
    v: (p) => p.d * 0.9 * near(p.ph, 6, 7.5, 3) / 100, label: 'Seedling height', unit: 'cm', band: [10, null, 6], max: 20,
    made: (p, v) => `Seedlings ${f(v)} cm tall after ${p.d} days at pH ${f(p.ph)}.`, low: 'Poor growth: acidic water harms roots. Use pH near 6–7.', high: '', good: 'Healthy seedlings.',
    tips: ['Use the same seeds, soil and light for a fair test.', 'Measure every two days.'], home: ['Plant beans in cups.', 'Water some with plain water, some with vinegar water.', 'Measure heights.', 'Draw a bar chart.'],
    safety: 'Vinegar is safe but avoid eyes.', skills: ['predict', 'analyse', 'communicate'], f: ['ph', 'acidity-ratio'], q: 'What makes rain acidic, and how could we reduce it?' });
  PJ({ id: 'fishsalt', lab: CH, icon: '🐟', title: 'Preserve fish by salting and drying', level: 'S1–S3', kind: 'sun', o: { dev: 'box', item: '🐟' },
    goal: 'Salt and sun-dry fish so it keeps for weeks without refrigeration.', real: 'Fishers on Lake Kivu salt and dry sambaza so it can travel to markets.',
    materials: ['Fresh fish', 'Salt', 'Drying rack', 'Net cover'],
    controls: [['s', 'Salt', 0, 30, 1, 15, '% of fish mass'], ['d', 'Sunny drying days', 0, 10, 1, 4, '']],
    v: (p) => clamp(2 + p.s * 0.8 + p.d * 6, 0, 120) * (p.d === 0 ? 0.2 : 1), label: 'Keeps for', unit: 'days', band: [30, null, 20], max: 120,
    made: (p, v) => `Fish that keeps about ${f(v)} days.`, low: 'Spoils quickly: more salt and more drying.', high: '', good: 'Well preserved fish for market.',
    tips: ['Salt pulls water out of microbes (osmosis).', 'Cover with net to keep flies off.'], home: ['Clean fish and rub with salt.', 'Lay on a rack in the sun.', 'Cover with a net.', 'Turn daily until dry.'],
    safety: 'Throw away fish that smells off.', skills: ['real', 'design', 'measure'], f: ['osmotic-pressure', 'drying-loss'], q: 'How does salt stop microbes from spoiling fish?' });
  PJ({ id: 'soapbar', lab: CH, icon: '🧼', title: 'Melt-and-pour soap bars', level: 'S1–S4', kind: 'jar', o: { col: '#c4b5fd', item: '🧼', ptxt: 'Soap bars' },
    goal: 'Plan a soap business batch: how many bars, cost per bar and profit.', real: 'Soap making is a common youth business. Planning costs is as important as the chemistry.',
    materials: ['Soap base', 'Essential oil', 'Moulds', 'Wrapping paper'],
    controls: [['kg', 'Soap base', 0.5, 20, 0.5, 5, 'kg'], ['bar', 'Bar size', 50, 200, 10, 100, 'g'], ['pr', 'Selling price per bar', 200, 2000, 50, 700, 'RWF']],
    v: (p) => Math.floor((p.kg * 1000) / p.bar) * p.pr - p.kg * 4000 - Math.floor((p.kg * 1000) / p.bar) * 50, label: 'Profit per batch', unit: 'RWF', band: [10000, null, 10000], max: 200000,
    more: (p) => [['Bars made', Math.floor((p.kg * 1000) / p.bar), ''], ['Cost per bar', (p.kg * 4000) / Math.floor((p.kg * 1000) / p.bar) + 50, 'RWF']], made: (p, v) => `${Math.floor((p.kg * 1000) / p.bar)} bars giving a profit of ${f(v)} RWF.`,
    low: 'Not enough profit: check the price, bar size and batch size.', high: '', good: 'A profitable batch!',
    tips: ['Melt-and-pour base avoids handling dangerous lye.', 'Know your costs before setting the price.'], home: ['Melt soap base gently.', 'Add a few drops of oil for scent.', 'Pour into moulds and let set.', 'Wrap and label.'],
    safety: 'Hot melted soap burns: adult help. Never use lye without trained supervision.', skills: ['real', 'problem', 'communicate'], f: ['profit-loss', 'markup-margin'], q: 'How would changing the bar size change your profit?' });
  PJ({ id: 'charcoal-ink', lab: CH, icon: '🧻', title: 'Ink from charcoal and gum', level: 'P6–S2', kind: 'jar', o: { col: '#111827', item: '✒️', ptxt: 'Ink bottles' },
    goal: 'Mix charcoal powder, gum arabic and water into a dark ink that flows and dries well.', real: 'Carbon inks were the first inks and are still used for art and long-lasting records.',
    materials: ['Charcoal powder (very fine)', 'Gum arabic or honey', 'Water', 'Small jar'],
    controls: [['c', 'Charcoal', 1, 20, 1, 6, 'g'], ['g', 'Gum', 0, 10, 0.5, 2, 'g'], ['w', 'Water', 10, 100, 5, 40, 'mL']],
    v: (p) => clamp(100 * near(p.c / p.w, 0.12, 0.2, 0.15) / 100 * near(p.g / p.w, 0.04, 0.07, 0.06) / 100, 0, 100), label: 'Ink quality', unit: '%', band: [70, 100, 30],
    made: (p, v) => `${p.w} mL of carbon ink with ${f(v)} % quality.`, low: 'Too pale, too thick or smudgy: balance charcoal and gum with the water.', high: '', good: 'Dark ink that flows and dries without smudging.',
    tips: ['Grind charcoal very fine and sieve it.', 'Gum makes the carbon stick to the paper.'], home: ['Grind charcoal to powder.', 'Dissolve gum in warm water.', 'Mix in charcoal and stir well.', 'Test with a stick pen.'],
    safety: 'Charcoal dust: work slowly, don’t breathe it in.', skills: ['design', 'measure', 'real'], f: ['concentration', 'ratio'], q: 'What does the gum do in the ink?' });

  /* ===================== PHYSICS (44) ===================== */
  PJ({ id: 'zeerpot', lab: PH, icon: '🏺', title: 'Clay-pot fridge (zeer pot)', level: 'P6–S3', kind: 'sun', o: { dev: 'pot', item: '🥬' },
    goal: 'Use evaporation between two clay pots to keep vegetables cool without electricity.', real: 'Zeer pots keep tomatoes and greens fresh for days longer in hot, dry places.',
    materials: ['Two clay pots (one inside the other)', 'Wet sand', 'Wet cloth cover', 'Water'],
    controls: [['sa', 'Sand gap', 1, 10, 0.5, 4, 'cm'], ['w', 'Water added per day', 0, 6, 0.5, 2, 'L'], ['hu', 'Air humidity', 10, 90, 5, 40, '%']],
    v: (p) => (p.w === 0 ? 0 : clamp(12 * (1 - p.hu / 100) * Math.min(1, p.w / 2) * Math.min(1, p.sa / 4), 0, 12)), label: 'Cooling', unit: '°C below outside', band: [6, null, 4], max: 14,
    more: (p, v) => [['Vegetables keep', 2 + v * 1.5, 'days']], made: (p, v) => `A pot ${f(v)} °C cooler than outside — vegetables keep about ${f(2 + v * 1.5)} days.`,
    low: 'Not cool enough: keep the sand wet, use a thicker sand layer and a shady, breezy place.', high: '', good: 'Cool and fresh inside — it works!',
    tips: ['Evaporating water takes heat from the inner pot.', 'Works best in dry, windy air.'], home: ['Put a small pot inside a big one.', 'Fill the gap with sand and wet it.', 'Put vegetables in and cover with a wet cloth.', 'Add water twice a day.'],
    safety: 'Safe. Wash vegetables before eating.', skills: ['design', 'real', 'predict'], f: ['latent-heat', 'evaporation'], q: 'Why does evaporation make the inner pot cooler?' });
  PJ({ id: 'solarcooker', lab: PH, icon: '🍲', title: 'Solar box cooker', level: 'S1–S4', kind: 'sun', o: { dev: 'box', item: '🍚' },
    goal: 'Design a box cooker with reflectors and insulation that gets hot enough to cook rice.', real: 'Solar cookers save firewood, money and smoke-related illness.',
    materials: ['Cardboard boxes', 'Aluminium foil', 'Black pot', 'Glass or clear plastic', 'Newspaper insulation'],
    controls: [['r', 'Reflector area', 0, 1, 0.05, 0.4, 'm²'], ['ins', 'Insulation', 0, 8, 1, 4, 'cm'], ['s', 'Sunlight', 300, 1000, 50, 800, 'W/m²']],
    v: (p) => 25 + (p.s * (0.25 + p.r) * 0.32) / (1 + 2 / (1 + p.ins)), label: 'Pot temperature', unit: '°C', band: [90, 140, 25], max: 170,
    more: (p, v) => [['Rice cooked in', v >= 90 ? 60 + (140 - v) : 0, 'min']], made: (p, v) => `The pot reaches ${f(v)} °C${v >= 90 ? ' — hot enough to cook rice.' : '.'}`,
    low: 'Not hot enough: bigger reflectors and more insulation.', high: 'Very hot! Good for baking.', good: 'Hot enough to cook food.',
    tips: ['Black absorbs heat; foil reflects light in.', 'Point it at the sun and turn it every hour.'], home: ['Line a box with foil and newspaper.', 'Put a black pot inside and cover with glass.', 'Add foil flaps to reflect sunlight.', 'Cook rice or eggs in the midday sun.'],
    safety: 'The pot gets very hot; use gloves. Don’t look at reflected sunlight.', skills: ['design', 'real', 'analyse'], f: ['solar-panel-output', 'heat'], q: 'Why is the pot painted black?' });
  PJ({ id: 'motor', lab: PH, icon: '🌀', title: 'Simple electric motor', level: 'S2–S5', kind: 'circuit', o: { dev: 'motor', cells: (p) => p.c },
    goal: 'Choose coil turns, cells and magnet strength so your homemade motor spins fast.', real: 'Motors run fans, pumps, cars and machines. All use the force on a current in a magnetic field.',
    materials: ['Enamelled copper wire', 'AA cells', 'Strong magnet', 'Two paper clips'],
    controls: [['n', 'Coil turns', 2, 30, 1, 10, ''], ['c', 'Cells', 1, 4, 1, 1, ''], ['B', 'Magnet strength', 0.05, 0.5, 0.05, 0.2, 'T']],
    v: (p) => p.n * p.c * p.B * 60 * (1 / (1 + p.n / 25)), label: 'Spin speed', unit: 'rpm', band: [150, 600, 120], max: 900,
    made: (p, v) => `A motor spinning at ${f(v)} revolutions per minute.`, low: 'Too slow: more turns, more cells or a stronger magnet.', high: 'Very fast — the coil may wobble off. Balance it well.', good: 'Smooth, steady spinning.',
    tips: ['Scrape the enamel off half of one end so the coil gets a push each turn.', 'Balance the coil carefully.'], home: ['Wind a coil around a battery.', 'Strip the ends; half-strip one side.', 'Hold it on paper clips over a magnet.', 'Connect the cell and give it a flick.'],
    safety: 'Wires get hot — disconnect between tries.', skills: ['design', 'problem', 'analyse'], f: ['motor-force', 'wire-force'], q: 'Why does the coil need a push in the same direction every turn?' });
  PJ({ id: 'electromagnet', lab: PH, icon: '🧲', title: 'Electromagnet that lifts paper clips', level: 'S1–S4', kind: 'circuit', o: { dev: 'magnet', cells: (p) => p.c },
    goal: 'Make an electromagnet that picks up at least 10 paper clips.', real: 'Electromagnets lift scrap metal, ring bells and run speakers and relays.',
    materials: ['Iron nail', 'Insulated wire', 'Cells', 'Paper clips'],
    controls: [['n', 'Turns of wire', 5, 100, 5, 30, ''], ['c', 'Cells', 1, 4, 1, 1, ''], ['core', 'Core', 0, 1, 1, 1, '', ['Air (no nail)', 'Iron nail']]],
    v: (p) => Math.floor(p.n * p.c * 0.15 * (p.core ? 1 : 0.05)), label: 'Paper clips lifted', unit: '', band: [10, null, 6], max: 30,
    made: (p, v) => `The electromagnet lifts ${v} paper clips.`, low: 'Weak: more turns, more cells and an iron core.', high: '', good: 'Strong electromagnet!',
    tips: ['An iron core makes it hundreds of times stronger.', 'Switch off when not in use — it drains cells.'], home: ['Wind wire tightly around a nail.', 'Connect the ends to a cell.', 'Count clips picked up.', 'Try more turns.'],
    safety: 'Wire and cells get hot; only use low-voltage cells.', skills: ['predict', 'measure', 'analyse'], f: ['solenoid-field'], q: 'What happens to the magnet when the current is switched off?' });
  PJ({ id: 'bikegen', lab: PH, icon: '🚲', title: 'Bicycle generator charges a phone', level: 'S2–S5', kind: 'circuit', o: { dev: 'phone', gen: 1, cells: () => 1 },
    goal: 'Pedal at the right speed and gear to make enough power to charge a phone.', real: 'Pedal and hand-crank generators charge phones where there is no grid electricity.',
    materials: ['Bicycle on a stand', 'Small dynamo or motor', 'USB regulator', 'Phone'],
    controls: [['rpm', 'Pedalling', 20, 120, 5, 60, 'rpm'], ['g', 'Gear ratio', 1, 5, 0.5, 3, ''], ['e', 'Generator efficiency', 30, 80, 5, 50, '%']],
    v: (p) => p.rpm * p.g * 0.06 * (p.e / 100), label: 'Electrical power', unit: 'W', band: [5, 15, 4], max: 25,
    more: (p, v) => [['Time to charge 10 Wh phone', v > 0 ? (10 / v) * 60 : 0, 'min']], made: (p, v) => `${f(v)} W — enough to charge a phone in ${f((10 / v) * 60)} minutes.`,
    low: 'Not enough power: pedal faster or use a higher gear.', high: 'Plenty of power — more than a phone needs; a regulator protects it.', good: 'Steady charging power.',
    tips: ['A regulator keeps the voltage at a safe 5 V.', 'Higher gear spins the dynamo faster.'], home: ['Fix a dynamo against the back wheel.', 'Connect it to a USB regulator.', 'Pedal steadily.', 'Watch the charging icon.'],
    safety: 'Use a proper regulator or you may damage the phone. Keep fingers away from spokes.', skills: ['real', 'design', 'measure'], f: ['power-from-energy', 'induction'], q: 'Where does the electrical energy come from?' });
  PJ({ id: 'windturbine', lab: PH, icon: '🌬️', title: 'Bottle wind turbine', level: 'S1–S4', kind: 'circuit', o: { dev: 'bulb', cells: () => 1 },
    goal: 'Design blades for a small turbine that lights an LED in a light breeze.', real: 'Wind turbines provide clean electricity; power rises with the cube of wind speed.',
    materials: ['Plastic bottle (blades)', 'Small DC motor', 'Stick and base', 'LED'],
    controls: [['b', 'Number of blades', 2, 8, 1, 4, ''], ['r', 'Blade length', 5, 40, 1, 15, 'cm'], ['v', 'Wind speed', 1, 10, 0.5, 4, 'm/s']],
    v: (p) => 0.5 * 1.2 * Math.PI * (p.r / 100) ** 2 * p.v ** 3 * (0.2 + 0.05 * Math.min(p.b, 4) - 0.02 * Math.max(0, p.b - 4)) * 1000, label: 'Power', unit: 'mW', band: [300, null, 200], max: 1500,
    made: (p, v) => `${f(v)} mW of electrical power.`, low: 'Too little: longer blades or a windier spot.', high: '', good: 'Enough to light the LED.',
    tips: ['Doubling blade length gives four times the power.', 'Doubling wind speed gives eight times the power.'], home: ['Cut and twist bottle blades.', 'Fix them to a motor shaft.', 'Mount it high in the wind.', 'Connect an LED.'],
    safety: 'Spinning blades can cut — keep fingers clear.', skills: ['design', 'predict', 'analyse'], f: ['wind-power'], q: 'Why does wind speed matter more than blade number?' });
  PJ({ id: 'microhydro', lab: PH, icon: '💧', title: 'Micro-hydro water wheel', level: 'S2–S5', kind: 'circuit', o: { dev: 'bulb', cells: () => 1 },
    goal: 'Choose water drop height and flow to light a village bulb.', real: 'Rwanda has many small hydropower stations on hills and rivers.',
    materials: ['Pipe or channel', 'Water wheel with cups', 'Small generator', 'Bulb'],
    controls: [['h', 'Height of water drop', 0.5, 20, 0.5, 4, 'm'], ['q', 'Water flow', 0.1, 10, 0.1, 2, 'L/s'], ['e', 'Efficiency', 20, 80, 5, 50, '%']],
    v: (p) => p.q * 9.8 * p.h * (p.e / 100), label: 'Electrical power', unit: 'W', band: [10, null, 8], max: 120,
    made: (p, v) => `${f(v)} W from falling water.`, low: 'Too little power: more height or more water flow.', high: '', good: 'Enough to light LED bulbs for a home.',
    tips: ['Power = flow × gravity × height × efficiency.', 'Height is free on hills!'], home: ['Make a wheel from a lid and spoon cups.', 'Pour water from a height onto it.', 'Connect a small motor as generator.', 'Measure voltage.'],
    safety: 'Don’t work near deep or fast rivers without adults.', skills: ['real', 'measure', 'design'], f: ['hydro-power', 'pump-power'], q: 'Why do hydro stations need height?' });
  PJ({ id: 'periscope', lab: PH, icon: '🔭', title: 'Periscope to see over a wall', level: 'P6–S2', kind: 'mirror', o: { item: '🧍' },
    goal: 'Set the mirror angles and tube length so you can see clearly over a 1.5 m wall.', real: 'Periscopes are used in submarines, tanks and crowds.',
    materials: ['Long box or tube', 'Two small mirrors', 'Tape', 'Scissors'],
    controls: [['a', 'Mirror angle', 30, 60, 1, 45, '°'], ['L', 'Tube length', 20, 200, 10, 80, 'cm']],
    v: (p) => p.L / 100 + 1.4, label: 'Eye height reached', unit: 'm', band: [1.6, 3, 0.4], max: 3.5,
    score: (p, v) => near(v, 1.6, 3, 0.4) * near(p.a, 44, 46, 10) / 100, more: (p) => [['Image', Math.abs(p.a - 45) < 2 ? 'clear and level' : 'tilted / missing', '']],
    made: (p, v) => `A periscope reaching ${f(v)} m with ${Math.abs(p.a - 45) < 2 ? 'a clear image' : 'a tilted image'}.`, low: 'Too short to see over the wall: make the tube longer.', high: 'Very tall — hard to hold steady.', good: 'You can see over the wall clearly.',
    tips: ['Both mirrors must be at 45° and parallel.', 'Light reflects at equal angles.'], home: ['Cut windows at opposite ends of a long box.', 'Fix mirrors at 45°.', 'Look in the bottom window.', 'Peek over a wall.'],
    safety: 'Mirror edges can be sharp — tape them.', skills: ['design', 'measure', 'problem'], f: ['reflection'], q: 'Why must the mirrors be at 45°?' });
  PJ({ id: 'pinhole-cam', lab: PH, icon: '📷', title: 'Pinhole camera', level: 'P6–S2', kind: 'mirror', o: { item: '🌳' },
    goal: 'Choose the hole size and box length for a sharp, bright upside-down image of a tree.', real: 'Every camera, including your phone and your eye, works on the same principle.',
    materials: ['Box or tin', 'Foil with a pinhole', 'Tracing paper screen', 'Black cloth'],
    controls: [['d', 'Hole diameter', 0.2, 5, 0.1, 0.6, 'mm'], ['L', 'Box length', 5, 60, 1, 20, 'cm']],
    v: (p) => p.L, label: 'Image height of a 5 m tree 50 m away', unit: 'mm', band: [20, 45, 12], max: 70,
    score: (p, v) => near(v, 20, 45, 12) * near(p.d, 0.3, 0.9, 1) / 100, more: (p) => [['Sharpness', p.d < 1 ? 'sharp' : 'blurry', ''], ['Brightness', p.d < 0.3 ? 'very dim' : 'good', '']],
    made: (p, v) => `An upside-down image ${f(v)} mm tall, ${p.d < 1 ? 'sharp' : 'blurry'}.`, low: 'Image too small: use a longer box.', high: 'Large but dim: shorten the box.', good: 'A sharp, clear image.',
    tips: ['A small hole is sharp but dim; a big hole is bright but blurry.', 'Cover your head with cloth to see better.'], home: ['Make a pinhole in foil over one end of a box.', 'Put tracing paper at the other end.', 'Point at a bright scene.', 'See the image upside-down.'],
    safety: 'Never look at the sun through it.', skills: ['predict', 'design', 'analyse'], f: ['pinhole', 'similar-triangles'], q: 'Why is the image upside-down?' });
  PJ({ id: 'telescope', lab: PH, icon: '🔭', title: 'Two-lens telescope', level: 'S3–S6', kind: 'mirror', o: { item: '🌕' },
    goal: 'Choose two lenses to make a telescope that magnifies about 10 times.', real: 'Telescopes show the Moon’s craters, distant birds and ships.',
    materials: ['A long-focus lens (objective)', 'A short-focus lens (eyepiece)', 'Cardboard tubes'],
    controls: [['fo', 'Objective focal length', 20, 100, 5, 50, 'cm'], ['fe', 'Eyepiece focal length', 2, 20, 1, 5, 'cm']],
    v: (p) => p.fo / p.fe, label: 'Magnification', unit: '×', band: [8, 20, 5], max: 30,
    more: (p) => [['Tube length', p.fo + p.fe, 'cm']], made: (p, v) => `A telescope that magnifies ${f(v)} times, ${f(p.fo + p.fe)} cm long.`,
    low: 'Low magnification: longer objective or shorter eyepiece focal length.', high: 'Very high magnification — the image shakes and dims. Use a stand.', good: 'Good magnification for the Moon.',
    tips: ['Tube length = sum of the focal lengths.', 'Find focal length by focusing a window onto paper.'], home: ['Measure each lens focal length.', 'Fit them at opposite ends of a tube.', 'Slide to focus on something far.', 'Look at the Moon at night.'],
    safety: 'NEVER look at the Sun through any lens — it causes blindness.', skills: ['measure', 'design', 'analyse'], f: ['lens', 'lens-power'], q: 'Why should the objective have the longer focal length?' });
  PJ({ id: 'xylophone', lab: PH, icon: '🎵', title: 'Bottle xylophone', level: 'P6–S3', kind: 'sound', o: { bottles: 1, item: '🎶' },
    goal: 'Fill bottles with water to play the notes of a scale.', real: 'Musical instruments use resonance; tuning is physics.',
    materials: ['Six same glass bottles', 'Water', 'Spoon', 'Tuner app (optional)'],
    controls: [['w', 'Water in bottle', 0, 90, 5, 30, '%'], ['h', 'Bottle height', 15, 35, 1, 25, 'cm']],
    v: (p) => 340 / (4 * ((p.h * (1 - p.w / 100)) / 100 + 0.01)), label: 'Note when blowing', unit: 'Hz', band: [250, 550, 80], max: 1500,
    made: (p, v) => `The bottle sounds about ${f(v)} Hz when you blow across it.`, low: 'Very low note: add water.', high: 'Very high note: pour out some water.', good: 'A note in the middle of the singing range.',
    tips: ['Blowing: more water = higher note (shorter air column).', 'Tapping: more water = lower note.'], home: ['Line up bottles with different water levels.', 'Blow across or tap each one.', 'Adjust water to match a scale.', 'Play a song.'],
    safety: 'Tap glass gently.', skills: ['measure', 'predict', 'communicate'], f: ['closed-pipe', 'resonance-tube'], q: 'Why does more water give a higher note when you blow?' });
  PJ({ id: 'inanga', lab: PH, icon: '🎸', title: 'String instrument in tune', level: 'S2–S5', kind: 'sound', o: { item: '🎵' },
    goal: 'Tune a string to concert A (440 Hz) by choosing its length and tension.', real: 'Inanga, guitars and violins are tuned by tension and length.',
    materials: ['Fishing line or wire', 'Wooden board', 'Pegs or bottle as weight', 'Ruler'],
    controls: [['L', 'String length', 20, 100, 1, 65, 'cm'], ['T', 'Tension', 10, 150, 1, 70, 'N'], ['mu', 'Mass per metre', 0.5, 5, 0.1, 1, 'g/m']],
    v: (p) => Math.sqrt(p.T / (p.mu / 1000)) / (2 * p.L / 100), label: 'Note', unit: 'Hz', band: [430, 450, 30], max: 1000,
    made: (p, v) => `The string plays ${f(v)} Hz.`, low: 'Flat (too low): tighten or shorten the string.', high: 'Sharp (too high): loosen or lengthen.', good: 'In tune — concert A!',
    tips: ['Tension × 4 doubles the frequency.', 'Halving the length doubles the frequency.'], home: ['Stretch a string between two nails on a board.', 'Pluck and listen.', 'Tighten with a peg.', 'Compare with a tuner app.'],
    safety: 'Tight wires can snap — wear glasses.', skills: ['measure', 'analyse', 'communicate'], f: ['string-frequency', 'wave-on-string'], q: 'What two changes make the note higher?' });
  PJ({ id: 'canphone', lab: PH, icon: '🥫', title: 'Tin-can telephone', level: 'P6–S2', kind: 'sound', o: { item: '🥫' },
    goal: 'Choose string length and tension so a friend can hear you clearly across the yard.', real: 'Sound travels through solids — the idea behind stethoscopes and early telephones.',
    materials: ['Two cans or cups', 'String', 'Nail to make holes'],
    controls: [['L', 'String length', 2, 40, 1, 10, 'm'], ['t', 'Pulled tight', 0, 1, 1, 1, '', ['Slack', 'Tight']]],
    v: (p) => (p.t ? 100 * Math.exp(-p.L / 30) : 8), label: 'Clarity', unit: '%', band: [60, 100, 30],
    made: (p, v) => `Your friend hears you ${f(v)} % clearly over ${p.L} m.`, low: 'Hard to hear: pull the string tight and keep it shorter.', high: '', good: 'Clear voice through the string!',
    tips: ['A slack string or touching anything stops the vibrations.', 'Speak into the can, then listen.'], home: ['Make a hole in the bottom of two cans.', 'Thread string and knot inside.', 'Walk apart until tight.', 'Talk and listen.'],
    safety: 'Cover sharp can edges with tape.', skills: ['predict', 'communicate', 'design'], f: ['sound-time'], q: 'Why must the string be tight?' });
  PJ({ id: 'bridge', lab: PH, icon: '🌉', title: 'Stick bridge that holds a load', level: 'S1–S4', kind: 'build', o: { bridge: 1 },
    goal: 'Design a bridge from sticks or paper that holds at least 5 kg across a 50 cm gap.', real: 'Engineers design bridges using triangles and beams to carry heavy loads safely.',
    materials: ['Sticks or rolled paper', 'Glue or string', 'Two tables', 'Bag of sand for load'],
    controls: [['sp', 'Span', 20, 100, 5, 50, 'cm'], ['ly', 'Deck layers', 1, 6, 1, 2, ''], ['tr', 'Triangle trusses', 0, 10, 1, 4, '']],
    v: (p) => (p.ly * 1.5 + p.tr * 1.2) * (50 / p.sp) ** 2 * 1.4, label: 'Load held', unit: 'kg', band: [5, null, 4], max: 20,
    made: (p, v) => `A ${p.sp} cm bridge that holds ${f(v)} kg.`, low: 'It sagged and broke: add triangles, layers or shorten the span.', high: '', good: 'Strong bridge — it held the load!',
    tips: ['Triangles do not change shape — that’s why trusses are strong.', 'Longer spans are much weaker.'], home: ['Build two side trusses from triangles.', 'Join them with a deck.', 'Place across a gap.', 'Add load slowly until it bends.'],
    safety: 'Keep feet clear of falling loads.', skills: ['design', 'problem', 'analyse'], f: ['moments', 'young-modulus'], q: 'Why are triangles so common in bridges?' });
  PJ({ id: 'eggdrop', lab: PH, icon: '🪂', title: 'Parachute egg drop', level: 'P6–S3', kind: 'fly', o: { drop: 1, item: '🥚' },
    goal: 'Choose a canopy size so an egg lands slower than 4 m/s and does not break.', real: 'Parachutes deliver aid supplies and land space capsules safely.',
    materials: ['Plastic bag canopy', 'String', 'Small basket', 'Raw egg'],
    controls: [['A', 'Canopy area', 0.05, 1.5, 0.05, 0.4, 'm²'], ['m', 'Mass with egg', 50, 300, 10, 120, 'g']],
    v: (p) => Math.sqrt((2 * (p.m / 1000) * 9.8) / (1.2 * 1.3 * p.A)), label: 'Landing speed', unit: 'm/s', band: [1, 4, 2], max: 12,
    made: (p, v) => `The egg lands at ${f(v)} m/s${v <= 4 ? ' — unbroken!' : ' — splat!'}`, low: 'Very slow: a safe but huge canopy that drifts in wind.', high: 'Too fast — the egg breaks. Use a bigger canopy or a lighter load.', good: 'Gentle landing — the egg survived.',
    tips: ['Bigger canopy = more air resistance = slower fall.', 'A small hole in the top stops swinging.'], home: ['Cut a canopy from a plastic bag.', 'Tie four strings to a basket.', 'Put an egg in padding.', 'Drop from a first-floor window.'],
    safety: 'Drop only with an adult; make sure no one is below.', skills: ['predict', 'design', 'analyse'], f: ['terminal-velocity', 'drag-force'], q: 'Why does a bigger canopy fall more slowly?' });
  PJ({ id: 'catapult', lab: PH, icon: '🎯', title: 'Catapult to hit a target', level: 'S2–S4', kind: 'motion', o: { arc: 1, item: '⚪' },
    goal: 'Set launch speed and angle so a ball lands in a bucket 4–5 m away.', real: 'Projectile motion is used in sport, firefighting hoses and engineering.',
    materials: ['Ruler or spoon arm', 'Rubber bands', 'Small ball', 'Bucket'],
    controls: [['v', 'Launch speed', 2, 12, 0.5, 6, 'm/s'], ['a', 'Angle', 10, 80, 1, 45, '°']],
    v: (p) => (p.v * p.v * Math.sin((2 * p.a * Math.PI) / 180)) / 9.8, label: 'Range', unit: 'm', band: [4, 5, 1.5], max: 10,
    made: (p, v) => `The ball lands ${f(v)} m away${v >= 4 && v <= 5 ? ' — in the bucket!' : '.'}`, low: 'Too short: more speed or an angle closer to 45°.', high: 'Too far: less speed or change the angle.', good: 'Bullseye!',
    tips: ['45° gives the longest range on flat ground.', '30° and 60° give the same range.'], home: ['Make a spoon catapult with rubber bands.', 'Mark a target.', 'Change the pull-back and angle.', 'Record where it lands.'],
    safety: 'Use soft balls and never aim at people.', skills: ['predict', 'measure', 'analyse'], f: ['projectile', 'projectile-time'], q: 'Which two angles give the same range?' });
  PJ({ id: 'ballooncar', lab: PH, icon: '🎈', title: 'Balloon-powered car', level: 'P6–S3', kind: 'motion', o: { col: '#f472b6' },
    goal: 'Build a car pushed by escaping balloon air that travels at least 3 m.', real: 'Rockets and jets move by pushing gas backwards (Newton’s third law).',
    materials: ['Bottle or card body', 'Bottle-cap wheels', 'Straws (axles)', 'Balloon'],
    controls: [['b', 'Balloon size', 10, 40, 1, 25, 'cm'], ['m', 'Car mass', 20, 200, 10, 60, 'g'], ['fr', 'Wheel friction', 0.02, 0.3, 0.01, 0.08, '']],
    v: (p) => (p.b * p.b * 0.03) / ((p.m / 60) * (p.fr / 0.08)) * 0.5, label: 'Distance', unit: 'm', band: [3, null, 2], max: 8,
    made: (p, v) => `The car rolled ${f(v)} m.`, low: 'Too short: bigger balloon, lighter car or smoother wheels.', high: '', good: 'A long run!',
    tips: ['Straight axles reduce friction.', 'Air pushed back means the car goes forward.'], home: ['Build a light body with straw axles.', 'Tape a balloon over a straw facing back.', 'Blow up through the straw.', 'Let go and measure.'],
    safety: 'Don’t share balloons mouth to mouth.', skills: ['design', 'problem', 'measure'], f: ['momentum', 'friction-coefficient'], q: 'Which law of motion explains the car’s movement?' });
  PJ({ id: 'bandcar', lab: PH, icon: '🚗', title: 'Rubber-band car', level: 'S1–S3', kind: 'motion', o: { col: '#60a5fa' },
    goal: 'Store energy in a twisted rubber band so your car travels 5 m.', real: 'Elastic energy is stored in springs, trampolines and wind-up toys.',
    materials: ['Card or wood body', 'Wheels and axle', 'Rubber band', 'Hook'],
    controls: [['tw', 'Winds of the axle', 5, 60, 1, 20, ''], ['k', 'Band stiffness', 1, 5, 1, 2, ''], ['m', 'Car mass', 50, 400, 10, 150, 'g']],
    v: (p) => (0.5 * p.k * 20 * (p.tw * 0.012) ** 2 * 0.3) / ((p.m / 1000) * 9.8 * 0.05), label: 'Distance', unit: 'm', band: [5, null, 3], max: 12,
    made: (p, v) => `The car travelled ${f(v)} m.`, low: 'Too short: more winds, a stiffer band or a lighter car.', high: '', good: 'It travelled far!',
    tips: ['Energy stored grows with the square of the stretch.', 'Bigger back wheels go further per turn.'], home: ['Hook a band from the front to the back axle.', 'Wind the axle backwards.', 'Release on a flat floor.', 'Measure the distance.'],
    safety: 'Bands can snap — keep away from eyes.', skills: ['design', 'measure', 'analyse'], f: ['elastic-energy', 'friction-work'], q: 'How does winding more store more energy?' });
  PJ({ id: 'glider', lab: PH, icon: '✈️', title: 'Paper glider that flies far', level: 'P6–S2', kind: 'fly', o: { item: '✈️' },
    goal: 'Choose wing area, nose weight and launch angle for a 10 m glide.', real: 'Aircraft design balances lift, weight, thrust and drag.',
    materials: ['A4 paper', 'Paper clip', 'Measuring tape'],
    controls: [['A', 'Wing area', 100, 600, 20, 300, 'cm²'], ['cl', 'Nose clips', 0, 3, 1, 1, ''], ['a', 'Launch angle', 0, 30, 1, 5, '°']],
    v: (p) => clamp((p.A / 30) * near(p.cl, 1, 1, 1.5) / 100 * near(p.a, 3, 8, 15) / 100 + 1, 0, 20), label: 'Glide distance', unit: 'm', band: [8, null, 5], max: 15,
    made: (p, v) => `The glider flew ${f(v)} m.`, low: 'Short flight: balance with one nose clip and launch almost level.', high: '', good: 'A long, smooth glide.',
    tips: ['Too much nose weight dives; none stalls.', 'Launch gently and level.'], home: ['Fold a dart or glider.', 'Add one paper clip at the nose.', 'Throw gently from shoulder height.', 'Measure and improve.'],
    safety: 'Don’t throw towards faces.', skills: ['design', 'predict', 'problem'], f: ['drag-force'], q: 'What happens if the nose is too heavy?' });
  PJ({ id: 'spintop', lab: PH, icon: '🪀', title: 'Spinning top that spins longest', level: 'P6–S2', kind: 'build', o: { item: '🌀' },
    goal: 'Choose disc size and mass so your top spins over 30 seconds.', real: 'Gyroscopes in phones, ships and planes use spinning stability.',
    materials: ['CD or cardboard disc', 'Pencil stub or marble', 'Coins for weight'],
    controls: [['r', 'Disc radius', 2, 8, 0.5, 5, 'cm'], ['c', 'Coins at the edge', 0, 6, 1, 3, ''], ['h', 'Spindle height', 1, 8, 0.5, 3, 'cm']],
    v: (p) => (p.r * p.r * (1 + p.c * 0.4)) / (1 + p.h * 0.6) * 0.8, label: 'Spin time', unit: 's', band: [30, null, 20], max: 70,
    made: (p, v) => `The top spins for ${f(v)} seconds.`, low: 'Falls quickly: wider disc, mass at the edge, lower centre.', high: '', good: 'Long, steady spin!',
    tips: ['Mass far from the centre stores more spin energy.', 'A low centre of mass is more stable.'], home: ['Push a short pencil through a disc.', 'Tape coins evenly near the edge.', 'Spin and time.', 'Try different set-ups.'],
    safety: 'Safe.', skills: ['design', 'measure', 'predict'], f: ['angular-speed'], q: 'Why do coins near the edge help?' });
  PJ({ id: 'syringe-lift', lab: PH, icon: '💉', title: 'Hydraulic lift with syringes', level: 'S2–S4', kind: 'build', o: { item: '🏗️' },
    goal: 'Choose syringe sizes so a small push lifts a heavy load.', real: 'Car jacks, brakes and diggers use hydraulics to multiply force.',
    materials: ['A small and a large syringe', 'Tube', 'Water', 'Card platform'],
    controls: [['d1', 'Small syringe diameter', 0.5, 3, 0.1, 1.2, 'cm'], ['d2', 'Large syringe diameter', 1, 6, 0.1, 3, 'cm'], ['F', 'Your push', 1, 20, 1, 5, 'N']],
    v: (p) => (p.F * (p.d2 / p.d1) ** 2) / 9.8, label: 'Load lifted', unit: 'kg', band: [2, null, 1.5], max: 10,
    more: (p) => [['Force multiplied by', (p.d2 / p.d1) ** 2, '×']], made: (p, v) => `A ${f(p.F)} N push lifts ${f(v)} kg.`,
    low: 'Not enough lift: use a bigger output syringe or a smaller input.', high: '', good: 'Strong hydraulic lift!',
    tips: ['Pressure is the same everywhere in the liquid.', 'The big piston moves less distance.'], home: ['Fill two syringes and a tube with water (no bubbles).', 'Connect them.', 'Put a load on the big one.', 'Push the small one.'],
    safety: 'Don’t point syringes at people.', skills: ['design', 'analyse', 'real'], f: ['hydraulic', 'pressure-solid'], q: 'Why does the large syringe give a bigger force?' });
  PJ({ id: 'rocklever', lab: PH, icon: '🪨', title: 'Lever to move a heavy rock', level: 'P6–S2', kind: 'build', o: { item: '🪨' },
    goal: 'Place the pivot so a child can lift a 100 kg rock with 200 N.', real: 'Crowbars, wheelbarrows and see-saws are levers.',
    materials: ['Strong pole', 'Small rock as pivot', 'Big rock'],
    controls: [['L', 'Pole length', 1, 4, 0.1, 2, 'm'], ['d', 'Pivot distance from rock', 0.1, 1.5, 0.05, 0.3, 'm']],
    v: (p) => (980 * p.d) / Math.max(0.05, p.L - p.d), label: 'Effort needed', unit: 'N', band: [50, 200, 120], max: 1000,
    made: (p, v) => `You need to push ${f(v)} N to lift the rock.`, low: 'Very easy, but you must push a long way.', high: 'Too hard: move the pivot closer to the rock or use a longer pole.', good: 'A child can do it!',
    tips: ['Effort × effort distance = load × load distance.', 'Pivot close to the load gives the most help.'], home: ['Place a small rock under a pole near a big rock.', 'Push down on the far end.', 'Move the pivot and compare.'],
    safety: 'Keep feet clear of the rock.', skills: ['predict', 'real', 'analyse'], f: ['lever', 'moments'], q: 'Where should the pivot go to make lifting easiest?' });
  PJ({ id: 'wellpulley', lab: PH, icon: '🪣', title: 'Pulley system for a well', level: 'S1–S3', kind: 'build', o: { item: '🪣' },
    goal: 'Choose pulleys so lifting a 20 L bucket needs less than 100 N.', real: 'Pulleys make lifting water, building materials and engines easier.',
    materials: ['Pulleys or reels', 'Rope', 'Bucket'],
    controls: [['n', 'Supporting ropes', 1, 6, 1, 2, ''], ['e', 'Efficiency', 50, 95, 5, 80, '%'], ['L', 'Water', 5, 25, 1, 20, 'L']],
    v: (p) => ((p.L + 1) * 9.8) / (p.n * (p.e / 100)), label: 'Effort', unit: 'N', band: [20, 100, 60], max: 300,
    made: (p, v) => `Pulling with ${f(v)} N lifts the full bucket.`, low: 'Very easy but you pull a lot of rope.', high: 'Too heavy: add supporting ropes (pulleys).', good: 'Easy, comfortable lifting.',
    tips: ['Each supporting rope shares the load.', 'Friction lowers efficiency.'], home: ['Hang a pulley from a beam.', 'Lift a bucket with one rope.', 'Add a second pulley.', 'Compare the pull with a spring scale.'],
    safety: 'Never lean over an open well.', skills: ['real', 'measure', 'design'], f: ['ma-vr', 'pulley-efficiency'], q: 'What do you lose when you need less force?' });
  PJ({ id: 'ramp', lab: PH, icon: '♿', title: 'Wheelchair ramp design', level: 'S1–S4', kind: 'motion', o: { item: '🧑‍🦽' },
    goal: 'Design a ramp to a 0.5 m step that is gentle enough to use (no steeper than 1 in 12).', real: 'Accessible buildings need safe ramps for wheelchairs, prams and carts.',
    materials: ['Planks', 'Measuring tape', 'Blocks'],
    controls: [['h', 'Step height', 0.1, 1, 0.05, 0.5, 'm'], ['L', 'Ramp length', 1, 15, 0.5, 6, 'm']],
    v: (p) => (Math.asin(Math.min(1, p.h / p.L)) * 180) / Math.PI, label: 'Slope angle', unit: '°', band: [2, 4.8, 3], max: 20,
    more: (p) => [['Push needed (100 kg)', 980 * (p.h / p.L), 'N']], made: (p, v) => `A ${p.L} m ramp at ${f(v)}° needing ${f(980 * (p.h / p.L))} N to push.`,
    low: 'Very gentle — good, but uses lots of space.', high: 'Too steep for safe use: make it longer.', good: 'Safe, accessible ramp.',
    tips: ['1 : 12 slope is about 4.8°.', 'Add handrails and a flat landing.'], home: ['Measure a step at school.', 'Work out the length needed.', 'Mark it with chalk.', 'Discuss where ramps are needed.'],
    safety: 'Test with an empty trolley first.', skills: ['real', 'design', 'communicate'], f: ['incline-ma', 'slope-angle'], q: 'Why does a longer ramp need less force?' });
  PJ({ id: 'flask', lab: PH, icon: '☕', title: 'Keep tea hot: insulated flask', level: 'P6–S3', kind: 'sun', o: { dev: 'box', item: '☕' },
    goal: 'Choose insulation to keep tea above 60 °C for 3 hours.', real: 'Flasks, cool boxes and house walls use insulation to slow heat transfer.',
    materials: ['Jar with lid', 'Cloth, foam, newspaper', 'Bigger box', 'Thermometer'],
    controls: [['ins', 'Insulation thickness', 0, 8, 0.5, 3, 'cm'], ['lid', 'Lid', 0, 1, 1, 1, '', ['No lid', 'Lid']], ['h', 'Hours', 1, 6, 0.5, 3, '']],
    v: (p) => 25 + 65 * Math.exp(-p.h * (0.9 / (1 + p.ins * 0.7)) * (p.lid ? 1 : 2)), label: 'Tea temperature', unit: '°C', band: [60, null, 20], max: 95,
    made: (p, v) => `After ${p.h} h the tea is ${f(v)} °C.`, low: 'Cooled too much: thicker insulation and a lid.', high: '', good: 'Still hot!',
    tips: ['A lid stops evaporation — a big heat loss.', 'Trapped air is a good insulator.'], home: ['Pour hot water into jars.', 'Wrap them in different materials.', 'Measure temperature every 30 minutes.', 'Graph your results.'],
    safety: 'Hot water scalds — adult help.', skills: ['predict', 'measure', 'analyse'], f: ['cooling', 'conduction-heat'], q: 'Which kind of heat loss does the lid stop?' });
  PJ({ id: 'bottlethermo', lab: PH, icon: '🌡️', title: 'Bottle thermometer', level: 'P6–S2', kind: 'sun', o: { dev: 'box', item: '🌡️' },
    goal: 'Choose bottle and straw sizes so the liquid rises at least 2 cm for each 5 °C.', real: 'Liquid-in-glass thermometers use expansion of liquids.',
    materials: ['Small bottle', 'Coloured water with a little alcohol', 'Clear straw', 'Clay to seal'],
    controls: [['V', 'Bottle volume', 50, 1000, 50, 250, 'mL'], ['d', 'Straw diameter', 2, 8, 0.5, 4, 'mm'], ['dT', 'Temperature change', 1, 30, 1, 5, '°C']],
    v: (p) => (p.V * 1e-6 * 0.0004 * p.dT) / (Math.PI * (p.d / 2000) ** 2) * 100, label: 'Rise in straw', unit: 'cm', band: [2, 15, 1.5], max: 25,
    made: (p, v) => `The liquid rises ${f(v)} cm for a ${p.dT} °C change.`, low: 'Hard to see: bigger bottle or thinner straw.', high: 'Overflows quickly — use a smaller bottle.', good: 'Clear, readable movement.',
    tips: ['A thin tube makes small expansions easy to see.', 'Calibrate against a real thermometer.'], home: ['Fill a bottle with coloured water.', 'Seal a straw in the top with clay.', 'Put it in warm and cold water.', 'Mark levels.'],
    safety: 'Do not drink the coloured water.', skills: ['design', 'measure', 'analyse'], f: ['thermal-expansion'], q: 'Why does a thinner straw make the thermometer more sensitive?' });
  PJ({ id: 'raingauge', lab: PH, icon: '🌧️', title: 'Rain gauge and roof tank sizing', level: 'S1–S3', kind: 'sun', o: { dev: 'box', item: '🛢️' },
    goal: 'Use rainfall and roof area to choose a tank that stores a month of rain.', real: 'Rain harvesting gives homes and schools clean water and reduces flooding.',
    materials: ['Bottle rain gauge', 'Ruler', 'Roof measurements'],
    controls: [['r', 'Rain in a month', 10, 300, 10, 120, 'mm'], ['A', 'Roof area', 10, 300, 5, 60, 'm²'], ['T', 'Tank size', 500, 20000, 500, 5000, 'L']],
    v: (p) => p.r * p.A * 0.8, label: 'Rain collected', unit: 'L', band: [0, null, 1], max: 40000,
    score: (p, v) => near(p.T / v, 0.9, 1.3, 1), more: (p, v) => [['Tank fills', Math.min(100, (v / p.T) * 100), '%'], ['Overflow', Math.max(0, v - p.T), 'L']],
    made: (p, v) => `${f(v)} L of rain from the roof; the tank holds ${f(p.T)} L.`, low: '', high: '', good: 'See the score: a tank close to the monthly harvest is best.',
    tips: ['1 mm of rain on 1 m² is 1 litre.', 'Some water is lost (about 20 %).'], home: ['Make a gauge from a straight bottle.', 'Measure rain each day.', 'Measure your roof.', 'Work out the litres collected.'],
    safety: 'Never climb on roofs.', skills: ['measure', 'real', 'analyse'], f: ['rain-harvest', 'round-tank-litres'], q: 'Why do we multiply by 0.8?' });
  PJ({ id: 'solarpump', lab: PH, icon: '🚿', title: 'Solar water pump for irrigation', level: 'S3–S6', kind: 'sun', o: { dev: 'panel', item: '🌽' },
    goal: 'Size a solar panel to lift enough water to irrigate a garden each day.', real: 'Solar irrigation helps farmers grow crops in the dry season without fuel costs.',
    materials: ['Solar panel', 'DC pump', 'Pipe', 'Tank'],
    controls: [['W', 'Panel power', 50, 1000, 50, 300, 'W'], ['h', 'Lift height', 2, 40, 1, 10, 'm'], ['s', 'Sun hours', 2, 8, 0.5, 5, 'h']],
    v: (p) => (p.W * 0.4 * p.s * 3600) / (9.8 * p.h), label: 'Water lifted per day', unit: 'L', band: [5000, null, 3000], max: 30000,
    more: (p, v) => [['Garden area watered (5 L/m²)', v / 5, 'm²']], made: (p, v) => `${f(v)} L of water a day — enough for ${f(v / 5)} m² of crops.`,
    low: 'Not enough water: bigger panel or lower lift.', high: '', good: 'Enough water for the garden.',
    tips: ['Pumps and panels lose energy; 40 % overall is realistic.', 'Lifting higher needs more energy per litre.'], home: ['Measure the height from water to garden.', 'Estimate daily water needs.', 'Calculate panel size.', 'Visit a farm using solar pumps.'],
    safety: 'Electricity near water: only professional installations.', skills: ['real', 'design', 'analyse'], f: ['pump-power', 'solar-day-energy'], q: 'Why does a higher lift give fewer litres?' });
  PJ({ id: 'torch', lab: PH, icon: '🔦', title: 'Torch that lasts all night', level: 'P6–S2', kind: 'circuit', o: { dev: 'bulb', cells: (p) => p.n },
    goal: 'Choose cells and bulb so a torch shines brightly for at least 8 hours.', real: 'Reliable light matters for study and safety during power cuts.',
    materials: ['Cells', 'Bulb or LED', 'Wire', 'Switch', 'Tube'],
    controls: [['n', 'Cells (1.5 V)', 1, 4, 1, 2, ''], ['b', 'Light', 0, 1, 1, 1, '', ['Filament bulb (2 W)', 'LED (0.5 W)']], ['c', 'Cell capacity', 1000, 3000, 100, 2400, 'mAh']],
    v: (p) => (p.n * 1.5 * p.c / 1000) / [2, 0.5][p.b], label: 'Light time', unit: 'h', band: [8, null, 5], max: 40,
    made: (p, v) => `The torch lasts ${f(v)} hours.`, low: 'Too short: use an LED or more/better cells.', high: '', good: 'Lasts the whole night!',
    tips: ['LEDs give more light for less power.', 'Energy = voltage × capacity.'], home: ['Connect cells in series in a tube.', 'Add a switch and LED.', 'Time how long it shines.'],
    safety: 'Never short-circuit cells — they get hot.', skills: ['predict', 'real', 'measure'], f: ['battery-wh', 'battery-life'], q: 'Why does an LED last longer than a filament bulb?' });
  PJ({ id: 'alarm', lab: PH, icon: '🚨', title: 'Door alarm circuit', level: 'S1–S4', kind: 'circuit', o: { dev: 'buzz', cells: (p) => Math.ceil(p.V / 1.5) },
    goal: 'Build a circuit that buzzes loudly when a door opens.', real: 'Alarms and sensors protect homes, shops and fridges.',
    materials: ['Buzzer', 'Cells', 'Two foil contacts (switch)', 'Wire'],
    controls: [['V', 'Supply voltage', 1.5, 9, 1.5, 3, 'V'], ['R', 'Wire resistance', 0, 50, 1, 5, 'Ω']],
    v: (p) => (p.V * 1000) / (p.R + 60), label: 'Buzzer current', unit: 'mA', band: [40, 120, 25], max: 200,
    made: (p, v) => `${f(v)} mA through the buzzer when the door opens.`, low: 'Too quiet: higher voltage or shorter, thicker wires.', high: 'Very loud — may damage the buzzer. Lower the voltage.', good: 'Loud and clear alarm.',
    tips: ['When the door opens, the foil contacts touch and complete the circuit.', 'Long thin wires add resistance.'], home: ['Fix foil on the door and frame.', 'Connect cells, buzzer and foils in series.', 'Open the door to test.'],
    safety: 'Low-voltage cells only — never mains.', skills: ['design', 'problem', 'real'], f: ['ohm', 'resistors'], q: 'How does opening the door complete the circuit?' });
  PJ({ id: 'nightlight', lab: PH, icon: '🌙', title: 'Automatic night light (LDR)', level: 'S4–S6', kind: 'circuit', o: { dev: 'bulb', cells: () => 3 },
    goal: 'Choose the fixed resistor so the light switches on at dusk (sensor voltage above 2.5 V in the dark).', real: 'Street lights and garden lamps switch on automatically using light sensors.',
    materials: ['LDR (light sensor)', 'Resistor', 'Transistor', 'LED', '4.5 V battery'],
    controls: [['Rf', 'Fixed resistor', 1, 100, 1, 10, 'kΩ'], ['Rd', 'LDR in the dark', 10, 500, 10, 100, 'kΩ']],
    v: (p) => (4.5 * p.Rd) / (p.Rd + p.Rf), label: 'Sensor voltage at dusk', unit: 'V', band: [2.5, 4, 0.8], max: 4.5,
    more: (p) => [['In daylight (LDR 1 kΩ)', (4.5 * 1) / (1 + p.Rf), 'V']], made: (p, v) => `At dusk the sensor gives ${f(v)} V${v > 2.5 ? ' — the lamp turns on.' : '.'}`,
    low: 'Stays off at dusk: use a smaller fixed resistor.', high: 'Turns on too early (even when cloudy): use a larger fixed resistor.', good: 'Switches on at dusk and off in daylight.',
    tips: ['The LDR’s resistance rises in the dark.', 'This is a potential divider.'], home: ['Build the divider on a breadboard.', 'Connect it to the transistor and LED.', 'Cover the LDR to test.'],
    safety: 'Battery circuits only.', skills: ['design', 'analyse', 'problem'], f: ['potential-divider', 'transistor-gain'], q: 'Why does the voltage across the LDR rise in the dark?' });
  PJ({ id: 'fusebox', lab: PH, icon: '🏠', title: 'Choose a safe fuse for a home circuit', level: 'S2–S4', kind: 'circuit', o: { dev: 'bulb', cells: () => 4 },
    goal: 'Pick a fuse just above the current your appliances draw so the circuit is safe.', real: 'Correct fuses and breakers prevent house fires.',
    materials: ['Appliance labels', 'Calculator', 'Fuse ratings 3, 5, 13, 20 A'],
    controls: [['P', 'Total appliance power', 100, 4000, 50, 2200, 'W'], ['fu', 'Fuse rating', 0, 4, 1, 2, '', ['3 A', '5 A', '13 A', '20 A', '30 A']]],
    v: (p) => p.P / 230, label: 'Current drawn', unit: 'A', band: [0, null, 1], max: 20,
    score: (p, v) => { const r = [3, 5, 13, 20, 30][p.fu]; return r < v ? 0 : clamp(100 - (r - v) * 6, 20, 100); }, more: (p, v) => [['Fuse', [3, 5, 13, 20, 30][p.fu], 'A'], ['Safe?', [3, 5, 13, 20, 30][p.fu] < v ? 'blows every time' : [3, 5, 13, 20, 30][p.fu] - v > 8 ? 'works but too big — unsafe' : 'yes', '']],
    made: (p, v) => `The appliances draw ${f(v)} A with a ${[3, 5, 13, 20, 30][p.fu]} A fuse.`, low: '', high: '', good: 'See the safety check: pick the smallest fuse above the current.',
    tips: ['I = P ÷ V; Rwanda uses 230 V.', 'Too big a fuse lets wires overheat before it blows.'], home: ['Read power labels on appliances.', 'Add them up for one socket.', 'Work out the current.', 'Check the plug fuse.'],
    safety: 'Never open plugs or sockets that are switched on. Mains electricity can kill.', skills: ['safety', 'real', 'analyse'], f: ['fuse-rating', 'appliance-current'], q: 'Why is a fuse that is too large dangerous?' });
  PJ({ id: 'compass', lab: PH, icon: '🧭', title: 'Make a needle compass', level: 'P6–S2', kind: 'build', o: { item: '🧭' },
    goal: 'Magnetise a needle by stroking it with a magnet so it points north reliably.', real: 'Compasses guided travellers for centuries; phones still use magnetic sensors.',
    materials: ['Sewing needle', 'Magnet', 'Cork or leaf', 'Bowl of water'],
    controls: [['s', 'Strokes (one direction)', 0, 60, 2, 30, ''], ['b', 'Back-and-forth strokes', 0, 1, 1, 0, '', ['No', 'Yes (mixed)']]],
    v: (p) => (p.b ? 15 : 100) * (1 - Math.exp(-p.s / 15)), label: 'Pointing accuracy', unit: '%', band: [80, 100, 30],
    made: (p, v) => `The needle points north with ${f(v)} % accuracy.`, low: 'Weak magnet: stroke more times in ONE direction only.', high: '', good: 'It turns to point north every time!',
    tips: ['Stroking one way lines up tiny magnetic domains.', 'Keep it away from metal and phones.'], home: ['Stroke a needle 30 times in one direction with a magnet.', 'Lay it on a cork floating in water.', 'Watch it turn.', 'Check with the sunrise (east).'],
    safety: 'Needles are sharp.', skills: ['predict', 'measure', 'real'], f: ['magnetic-flux'], q: 'Why must you stroke in only one direction?' });
  PJ({ id: 'waterclock', lab: PH, icon: '⏳', title: 'Water clock that times 10 minutes', level: 'P6–S3', kind: 'jar', o: { col: '#60a5fa', full: 1, item: '⏳', ptxt: 'Minutes timed' },
    goal: 'Choose bottle size and hole size so the water drains in exactly 10 minutes.', real: 'Water clocks were used in ancient times; flow rates matter in drips and pipes today.',
    materials: ['Bottle', 'Nail to make a hole', 'Water', 'Stopwatch'],
    controls: [['V', 'Water', 100, 2000, 50, 500, 'mL'], ['d', 'Hole diameter', 0.5, 4, 0.1, 1.5, 'mm']],
    v: (p) => p.V / (Math.PI * (p.d / 2) ** 2 * 3.2 * 60) * 2.2, label: 'Draining time', unit: 'min', band: [9.5, 10.5, 3], max: 30,
    made: (p, v) => `The clock drains in ${f(v)} minutes.`, low: 'Too fast: smaller hole or more water.', high: 'Too slow: bigger hole or less water.', good: 'Accurate 10-minute clock!',
    tips: ['Flow slows as the water gets lower — mark the bottle with a stopwatch.', 'Doubling hole diameter gives about 4× flow.'], home: ['Make a small hole in a bottle cap.', 'Fill and turn upside down over a cup.', 'Time it.', 'Mark minute lines.'],
    safety: 'Use the nail carefully.', skills: ['measure', 'design', 'predict'], f: ['flow-rate', 'continuity'], q: 'Why does the water flow slower near the end?' });
  PJ({ id: 'stormtracker', lab: PH, icon: '⛈️', title: 'How far is the storm?', level: 'P6–S2', kind: 'sound', o: { item: '⚡' },
    goal: 'Time the gap between lightning and thunder to track whether a storm is coming closer.', real: 'Knowing storm distance tells you when to go indoors (30-second rule).',
    materials: ['Stopwatch', 'Notebook'],
    controls: [['t1', 'First gap', 1, 30, 1, 15, 's'], ['t2', 'Gap 5 minutes later', 1, 30, 1, 9, 's']],
    v: (p) => (340 * p.t2) / 1000, label: 'Storm distance now', unit: 'km', band: [10, null, 6], max: 12,
    more: (p) => [['Moving', p.t2 < p.t1 ? 'closer' : p.t2 > p.t1 ? 'away' : 'staying', ''], ['Speed', ((340 * Math.abs(p.t1 - p.t2)) / 1000) * 12, 'km/h']],
    made: (p, v) => `The storm is ${f(v)} km away and moving ${p.t2 < p.t1 ? 'closer' : 'away'}.`, low: 'Too close (under 10 km): go indoors now!', high: '', good: 'The storm is far away — keep watching.',
    tips: ['Light arrives almost instantly; sound takes 3 s per km.', 'If the gap is under 30 s, take shelter.'], home: ['Count seconds from flash to thunder.', 'Divide by 3 for km.', 'Repeat every few minutes.', 'Decide if it is coming closer.'],
    safety: 'Do this from indoors. Lightning is deadly — never shelter under a lone tree.', skills: ['measure', 'safety', 'analyse'], f: ['thunder-distance', 'sound-time'], q: 'Why do we see lightning before we hear thunder?' });
  PJ({ id: 'speedtrap', lab: PH, icon: '🚦', title: 'School road speed survey', level: 'S1–S4', kind: 'motion', o: { col: '#ef4444' },
    goal: 'Measure vehicle speeds near your school and find whether they keep below 40 km/h.', real: 'Speed surveys help authorities plan bumps and crossings to protect pupils.',
    materials: ['Measuring tape', 'Two markers 50 m apart', 'Stopwatch', 'Data sheet'],
    controls: [['d', 'Distance between markers', 20, 100, 5, 50, 'm'], ['t', 'Time taken', 1, 15, 0.1, 5, 's']],
    v: (p) => (p.d / p.t) * 3.6, label: 'Vehicle speed', unit: 'km/h', band: [0, 40, 15], max: 100,
    made: (p, v) => `The vehicle was moving at ${f(v)} km/h.`, low: '', high: 'Too fast near a school: report it — a bump or crossing may be needed.', good: 'Within the school-zone limit.',
    tips: ['Time many vehicles and find the average.', 'Reaction time in starting the watch adds error.'], home: ['Mark two points 50 m apart (safely off the road).', 'Time vehicles passing between them.', 'Calculate speed.', 'Share results with your school.'],
    safety: 'Stay well off the road with a teacher. Never step onto the road.', skills: ['measure', 'communicate', 'real'], f: ['speed', 'speed-units'], q: 'How could you make your measurements more accurate?' });
  PJ({ id: 'quaketower', lab: PH, icon: '🏢', title: 'Earthquake-safe tower', level: 'S2–S5', kind: 'build', o: { item: '🫨' },
    goal: 'Design a tower that stays up on a shaking table: choose base width, height and bracing.', real: 'Western Rwanda has earthquakes; building design saves lives.',
    materials: ['Spaghetti or sticks', 'Marshmallows or clay', 'Tray on balls (shake table)'],
    controls: [['w', 'Base width', 10, 50, 1, 25, 'cm'], ['h', 'Height', 20, 100, 5, 60, 'cm'], ['br', 'Cross braces', 0, 10, 1, 4, '']],
    v: (p) => clamp((p.w / p.h) * 100 * (0.5 + p.br * 0.08), 0, 120), label: 'Stability score', unit: '', band: [60, null, 30], max: 120,
    made: (p, v) => `A ${p.h} cm tower with stability ${f(v)}.`, low: 'It toppled: widen the base, add braces or build lower.', high: '', good: 'It survived the shaking!',
    tips: ['Diagonal braces stop sideways sway.', 'A wide base resists tipping.'], home: ['Build towers from sticks and clay.', 'Place on a tray resting on marbles.', 'Shake for 10 seconds.', 'Improve the losers.'],
    safety: 'Shake gently; sticks can poke.', skills: ['design', 'problem', 'real'], f: ['tipping-angle', 'centre-of-mass-2'], q: 'Why do braces make the tower stronger?' });
  PJ({ id: 'cone', lab: PH, icon: '📣', title: 'Megaphone to make your voice louder', level: 'P6–S2', kind: 'sound', o: { item: '📣' },
    goal: 'Choose cone length and mouth size to make your voice louder at 20 m.', real: 'Megaphones and loudspeaker horns direct sound energy forward.',
    materials: ['Card', 'Tape', 'Sound meter app'],
    controls: [['L', 'Cone length', 10, 80, 5, 40, 'cm'], ['D', 'Mouth diameter', 10, 60, 2, 30, 'cm']],
    v: (p) => 5 * Math.log10(1 + (p.D * p.L) / 300) + 1, label: 'Loudness gain', unit: 'dB', band: [6, null, 3], max: 10,
    made: (p, v) => `Your voice is ${f(v)} dB louder at 20 m.`, low: 'Small gain: make the cone longer and wider.', high: '', good: 'Clearly louder!',
    tips: ['The cone stops sound spreading in all directions.', '+6 dB sounds about 1.5 times as loud.'], home: ['Roll card into a cone.', 'Speak through it to a friend 20 m away.', 'Compare with and without it.', 'Use a sound meter app.'],
    safety: 'Don’t shout into someone’s ear.', skills: ['design', 'measure', 'communicate'], f: ['decibels', 'inverse-square'], q: 'How does the cone direct the sound?' });
  PJ({ id: 'phoneproj', lab: PH, icon: '📽️', title: 'Phone projector with a lens', level: 'S3–S6', kind: 'mirror', o: { item: '🖼️' },
    goal: 'Place a magnifying lens to project a sharp, large image from a phone onto a wall.', real: 'Projectors use a lens to make a large real image — handy for class presentations.',
    materials: ['Shoe box', 'Magnifying glass', 'Phone', 'Wall'],
    controls: [['f', 'Lens focal length', 5, 30, 1, 15, 'cm'], ['u', 'Phone to lens', 6, 40, 0.5, 17, 'cm']],
    v: (p) => (p.u <= p.f ? 0 : (p.f * p.u) / (p.u - p.f) / p.u), label: 'Magnification', unit: '×', band: [6, 15, 4], max: 25,
    more: (p) => [['Lens to wall', p.u <= p.f ? 0 : (p.f * p.u) / (p.u - p.f) / 100, 'm']], made: (p, v) => (v > 0 ? `A sharp image ${f(v)} times bigger, ${f((p.f * p.u) / (p.u - p.f) / 100)} m from the lens.` : 'No real image — the phone is inside the focal length.'),
    low: 'Small image: move the phone closer to the focal point.', high: 'Huge but dim: move the phone a little further back.', good: 'Big, sharp image on the wall.',
    tips: ['The image is upside-down: lock the screen rotation and flip it.', 'Use a dark room.'], home: ['Cut a hole for the lens in a box.', 'Put the phone inside, screen facing the lens.', 'Slide to focus on a wall.', 'Show a video in the dark.'],
    safety: 'Don’t leave the lens in sunlight — it can start fires.', skills: ['design', 'analyse', 'problem'], f: ['lens', 'mirror-magnification'], q: 'Why must the phone be just outside the focal length?' });
  PJ({ id: 'kaleido', lab: PH, icon: '🔷', title: 'Kaleidoscope', level: 'P6–S2', kind: 'mirror', o: { item: '❄️' },
    goal: 'Choose the angle between mirrors to make a beautiful pattern with 5–8 images.', real: 'Multiple reflections are used in kaleidoscopes, lighthouses and laser instruments.',
    materials: ['Three mirror strips or shiny card', 'Tube', 'Beads', 'Clear plastic'],
    controls: [['a', 'Angle between mirrors', 20, 120, 5, 60, '°']],
    v: (p) => 360 / p.a - 1, label: 'Images seen', unit: '', band: [5, 8, 3], max: 18,
    made: (p, v) => `${f(v)} images make the pattern.`, low: 'Few images: make the angle smaller.', high: 'Many tiny images: a slightly bigger angle looks clearer.', good: 'A beautiful symmetrical pattern.',
    tips: ['Number of images = 360 ÷ angle − 1.', '60° gives a lovely six-fold pattern.'], home: ['Fold shiny card into a triangle prism.', 'Put it in a tube.', 'Add beads at one end between clear plastic.', 'Look and turn.'],
    safety: 'Tape mirror edges.', skills: ['predict', 'design', 'communicate'], f: ['mirror-images'], q: 'What happens to the number of images if the angle is halved?' });
  PJ({ id: 'hotair', lab: PH, icon: '🎈', title: 'Tissue hot-air balloon', level: 'S2–S5', kind: 'fly', o: { item: '🎈' },
    goal: 'Choose balloon size and air temperature so it lifts its own paper weight.', real: 'Hot-air balloons fly because warm air is less dense than cool air.',
    materials: ['Tissue paper', 'Glue', 'Hair dryer or safe heat source', 'Thread'],
    controls: [['V', 'Balloon volume', 0.05, 1, 0.05, 0.3, 'm³'], ['T', 'Air inside', 30, 100, 1, 70, '°C'], ['m', 'Paper mass', 10, 120, 5, 40, 'g']],
    v: (p) => (1.2 * p.V * (1 - 298 / (p.T + 273)) * 1000) - p.m, label: 'Spare lift', unit: 'g', band: [5, null, 15], max: 100,
    made: (p, v) => (v > 0 ? `The balloon rises with ${f(v)} g of spare lift.` : `It stays down — ${f(-v)} g too heavy.`), low: 'Too heavy: bigger balloon, hotter air or lighter paper.', high: '', good: 'Up it goes!',
    tips: ['Lift grows with volume and with temperature difference.', 'Tissue is very light.'], home: ['Glue tissue panels into a balloon.', 'Fill with warm air from a hair dryer.', 'Let go and watch.'],
    safety: 'Never use open flames indoors; use a hair dryer with an adult.', skills: ['predict', 'design', 'analyse'], f: ['charles', 'gas-density'], q: 'Why does warm air rise?' });
  PJ({ id: 'cropdryer', lab: PH, icon: '🌽', title: 'Solar crop dryer', level: 'S2–S5', kind: 'sun', o: { dev: 'box', item: '🌽' },
    goal: 'Design a solar dryer to dry 20 kg of maize in two days.', real: 'Proper drying stops mould (aflatoxin) in maize and saves harvests.',
    materials: ['Black collector box', 'Clear plastic', 'Drying racks', 'Vents'],
    controls: [['A', 'Collector area', 0.5, 6, 0.5, 2, 'm²'], ['ve', 'Air vents', 0, 1, 1, 1, '', ['Closed', 'Open']], ['kg', 'Maize load', 5, 50, 5, 20, 'kg']],
    v: (p) => (p.kg * 0.15 * 2.4) / (p.A * 3.5 * 0.35 * (p.ve ? 1 : 0.3)), label: 'Drying time', unit: 'days', band: [0.5, 2, 1.5], max: 8,
    made: (p, v) => `The maize dries in ${f(v)} days.`, low: '', high: 'Too slow — mould risk: bigger collector, open vents or smaller load.', good: 'Dry in time, safe from mould.',
    tips: ['Open vents carry wet air away.', 'Drying takes about 2.4 MJ per kg of water.'], home: ['Build a box with a black base and clear top.', 'Make vents at bottom and top.', 'Put racks of crops inside.', 'Weigh daily.'],
    safety: 'Check grain for mould; never eat mouldy maize.', skills: ['real', 'design', 'analyse'], f: ['latent-heat', 'drying-loss'], q: 'Why are open vents important?' });
  PJ({ id: 'heaterwire', lab: PH, icon: '🔥', title: 'Design a heater element', level: 'S4–S6', kind: 'circuit', o: { dev: 'bulb', cells: () => 4 },
    goal: 'Choose wire length and thickness so a 12 V heater gives about 40 W.', real: 'Kettles, irons and incubators use resistance wire cut to the right length.',
    materials: ['Nichrome wire', '12 V supply', 'Ammeter', 'Heat-proof board'],
    controls: [['L', 'Wire length', 0.2, 5, 0.1, 1.2, 'm'], ['d', 'Wire diameter', 0.2, 1, 0.05, 0.4, 'mm']],
    v: (p) => (12 * 12) / ((1.1e-6 * p.L) / (Math.PI * (p.d / 2000) ** 2)), label: 'Heater power', unit: 'W', band: [35, 45, 15], max: 120,
    more: (p, v) => [['Current', v / 12, 'A']], made: (p, v) => `A heater giving ${f(v)} W at ${f(v / 12)} A.`, low: 'Too cool: shorter or thicker wire.', high: 'Too hot — may melt: longer or thinner wire.', good: 'Just the right power.',
    tips: ['Longer wire = more resistance = less power at fixed voltage.', 'P = V² ÷ R.'], home: ['Only with a teacher.', 'Measure wire resistance.', 'Connect to a 12 V supply.', 'Measure current and heat.'],
    safety: 'Heater wire becomes red hot — use a heat-proof base and low voltage only.', skills: ['design', 'measure', 'safety'], f: ['element-length', 'wire-resistance'], q: 'Why does a shorter wire give more power?' });
  PJ({ id: 'sundial', lab: PH, icon: '🕛', title: 'Shadow clock (sundial)', level: 'P6–S3', kind: 'sun', o: { dev: 'box', item: '🕒' },
    goal: 'Use a stick’s shadow to tell time within 15 minutes.', real: 'People told time with the sun for thousands of years; near the equator the sun is almost overhead at noon.',
    materials: ['Stick', 'Flat board', 'Stones to mark hours', 'Watch for checking'],
    controls: [['h', 'Stick height', 10, 100, 5, 40, 'cm'], ['hr', 'Hours from noon', 0.5, 5, 0.5, 3, 'h']],
    v: (p) => p.h * Math.tan((p.hr * 15 * Math.PI) / 180), label: 'Shadow length', unit: 'cm', band: [10, 80, 10], max: 160,
    made: (p, v) => `The shadow is ${f(v)} cm long, ${p.hr} hours from noon.`, low: 'Shadow too short to read well: use a taller stick.', high: 'Very long shadow — hard to fit on the board.', good: 'Easy to read the time.',
    tips: ['In Rwanda (near the equator) noon shadows are very short.', 'Mark the shadow every hour against a watch.'], home: ['Stand a stick upright on flat ground.', 'Every hour mark the shadow tip.', 'Label the marks.', 'Use it next day.'],
    safety: 'Never look directly at the sun.', skills: ['measure', 'real', 'predict'], f: ['trigonometry', 'shadow-height'], q: 'Why are shadows shortest at noon?' });
  PJ({ id: 'housecool', lab: PH, icon: '🏡', title: 'Cool house model', level: 'S2–S5', kind: 'sun', o: { dev: 'box', item: '🏠' },
    goal: 'Choose roof colour, insulation and shading so a model house stays cool at noon.', real: 'Good design keeps homes and classrooms comfortable without air conditioning.',
    materials: ['Shoe boxes', 'White and black paint', 'Insulation card', 'Thermometers'],
    controls: [['col', 'Roof colour', 0, 2, 1, 1, '', ['Black', 'Bare metal', 'White']], ['ins', 'Roof insulation', 0, 6, 0.5, 2, 'cm'], ['sh', 'Shade (trees/eaves)', 0, 80, 10, 30, '%']],
    v: (p) => 24 + 18 * [1, 0.8, 0.35][p.col] * (1 - p.sh / 100) / (1 + p.ins * 0.35), label: 'Room temperature at noon', unit: '°C', band: [20, 28, 6], max: 45,
    made: (p, v) => `The room reaches ${f(v)} °C at noon.`, low: '', high: 'Too hot: white roof, insulation and shade help.', good: 'Comfortable and cool.',
    tips: ['White roofs reflect sunlight.', 'Trees give shade and cool by evaporation.'], home: ['Make two box houses.', 'Paint one roof white, one black.', 'Put both in the sun.', 'Compare temperatures.'],
    safety: 'Don’t leave thermometers in direct sun for long — they can break.', skills: ['design', 'real', 'analyse'], f: ['heat-loss-rate', 'stefan'], q: 'Why does a white roof keep a house cooler?' });

  /* capacity metadata for the original 12 projects */
  const OLD = {
    cabbage: [['design', 'analyse', 'real'], ['ph'], 'Why does the indicator change colour in acids and bases?'],
    filter: [['design', 'problem', 'real'], ['filtration-recovery'], 'Which layer removes the smallest particles, and why?'],
    ors: [['measure', 'safety', 'real'], ['ors-recipe', 'concentration'], 'Why is too much salt dangerous in ORS?'],
    crystals: [['predict', 'measure', 'analyse'], ['solubility', 'cooling-crystallisation'], 'Why do bigger crystals grow when cooling is slow?'],
    lime: [['measure', 'real', 'analyse'], ['lime-for-soil', 'ph'], 'What happens to soil pH when lime is added?'],
    biogas: [['design', 'real', 'safety'], ['methane-burning', 'fermentation-ethanol'], 'Why must the digester be sealed from air?'],
    solarheater: [['design', 'real', 'analyse'], ['solar-heater', 'heat'], 'Why is the collector painted black?'],
    solarhome: [['real', 'design', 'measure'], ['solar-day-energy', 'battery-wh'], 'How did you balance panel size and battery size?'],
    clock: [['measure', 'predict', 'analyse'], ['pendulum', 'pendulum-length'], 'Why does a longer pendulum swing more slowly?'],
    racer: [['predict', 'measure', 'analyse'], ['coaster-speed', 'friction-work'], 'How did the ramp height change the distance?'],
    rocket: [['predict', 'safety', 'design'], ['momentum', 'projectile'], 'Why does the rocket go up when water goes down?'],
    lemon: [['design', 'measure', 'analyse'], ['cells-in-series', 'cell-emf'], 'Why do you need two different metals?'],
  };
  CHP.PROJECTS.forEach((x) => { if (OLD[x.id] && !x.skills) { x.skills = OLD[x.id][0]; x.f = OLD[x.id][1]; x.q = OLD[x.id][2]; } });
  CHP.PJ = PJ;
})();
