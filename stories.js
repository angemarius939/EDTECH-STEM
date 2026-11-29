/* CHP real-life stories: an animated 2D cartoon, a 3-step infographic and
   real-life practice problems for every formula.
   story = { ex: example values, rand(): new values, draw(ctx, W, H, v, t), facts(v) } */
(function () {
  'use strict';
  const U = CHP.util, f = U.fmt, money = U.money;
  const K = (CHP.toon = {});
  const ST = (CHP.STORIES = {});
  const INK = '#1f2937';

  /* ---------- cartoon kit ---------- */
  K.rr = (ctx, x, y, w, h, r, fill, stroke = INK, lw = 2) => {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  };
  K.circle = (ctx, x, y, r, fill, stroke = INK, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  K.poly = (ctx, pts, fill, stroke = INK, lw = 2) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  K.line = (ctx, pts, color = INK, lw = 2, dash) => U.line(ctx, pts, color, lw, dash);
  K.text = (ctx, s, x, y, o = {}) => U.text(ctx, s, x, y, Object.assign({ color: INK, size: 12, weight: 600 }, o));
  K.bg = (ctx, W, H, o = {}) => {
    const gy = H * (o.gy || 0.74);
    const g = ctx.createLinearGradient(0, 0, 0, gy); g.addColorStop(0, o.sky || '#9fd8f2'); g.addColorStop(1, o.sky2 || '#e3f4fb');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, gy);
    ctx.fillStyle = o.ground || '#8fcf6e'; ctx.fillRect(0, gy, W, H - gy);
    if (o.hills !== false) { ctx.fillStyle = o.hill || '#7cbf5c'; ctx.beginPath(); ctx.moveTo(0, gy); for (let x = 0; x <= W; x += 10) ctx.lineTo(x, gy - 18 - Math.sin(x / 70) * 14 - Math.sin(x / 31) * 5); ctx.lineTo(W, gy); ctx.fill(); }
    return gy;
  };
  K.room = (ctx, W, H, o = {}) => { const gy = H * (o.gy || 0.78); ctx.fillStyle = o.wall || '#fdf3e1'; ctx.fillRect(0, 0, W, gy); ctx.fillStyle = o.floor || '#d9b48c'; ctx.fillRect(0, gy, W, H - gy); K.line(ctx, [[0, gy], [W, gy]], '#b08b62', 2); return gy; };
  K.sun = (ctx, x, y, r, t = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.3); for (let i = 0; i < 10; i++) { ctx.rotate(Math.PI / 5); K.line(ctx, [[r + 4, 0], [r + 12, 0]], '#f59e0b', 3); } ctx.restore(); K.circle(ctx, x, y, r, '#fcd34d', '#f59e0b'); };
  K.cloud = (ctx, x, y, s = 1) => { ctx.fillStyle = '#ffffff'; [[0, 0, 16], [18, -8, 20], [38, 0, 15], [20, 6, 16]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, 7); ctx.fill(); }); };
  K.tree = (ctx, x, y, s = 1) => { K.rr(ctx, x - 4 * s, y - 26 * s, 8 * s, 26 * s, 2, '#8b5a2b'); K.circle(ctx, x, y - 38 * s, 18 * s, '#3f9d4a'); K.circle(ctx, x - 12 * s, y - 28 * s, 11 * s, '#4fb35a'); K.circle(ctx, x + 12 * s, y - 30 * s, 11 * s, '#4fb35a'); };
  K.house = (ctx, x, y, s = 1, wall = '#f3e2c3', roof = '#c2553a') => { K.rr(ctx, x - 26 * s, y - 34 * s, 52 * s, 34 * s, 2, wall); K.poly(ctx, [[x - 32 * s, y - 32 * s], [x, y - 58 * s], [x + 32 * s, y - 32 * s]], roof); K.rr(ctx, x - 7 * s, y - 20 * s, 14 * s, 20 * s, 2, '#7c4a2d'); K.rr(ctx, x + 12 * s, y - 26 * s, 9 * s, 9 * s, 1, '#bfe3f5'); };
  K.person = (ctx, x, y, s = 1, o = {}) => {
    const shirt = o.shirt || '#2563eb', skin = o.skin || '#8d5524', arm = o.arm == null ? 0.3 : o.arm, arm2 = o.arm2 == null ? -0.3 : o.arm2;
    K.line(ctx, [[x - 5 * s, y - 22 * s], [x - 7 * s, y]], INK, 4 * s); K.line(ctx, [[x + 5 * s, y - 22 * s], [x + 7 * s, y]], INK, 4 * s);
    const sh = [x, y - 44 * s];
    K.line(ctx, [sh, [sh[0] + Math.sin(arm) * 22 * s, sh[1] + Math.cos(arm) * 22 * s]], skin, 4.5 * s);
    K.line(ctx, [sh, [sh[0] + Math.sin(arm2) * 22 * s, sh[1] + Math.cos(arm2) * 22 * s]], skin, 4.5 * s);
    K.rr(ctx, x - 10 * s, y - 48 * s, 20 * s, 28 * s, 7 * s, shirt);
    K.circle(ctx, x, y - 58 * s, 10 * s, skin);
    U.dot(ctx, x - 3.5 * s, y - 60 * s, 1.4 * s, INK); U.dot(ctx, x + 3.5 * s, y - 60 * s, 1.4 * s, INK);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4 * s; ctx.beginPath(); ctx.arc(x, y - 57 * s, 4 * s, 0.2, Math.PI - 0.2); ctx.stroke();
  };
  K.wheel = (ctx, x, y, r, t) => { K.circle(ctx, x, y, r, '#374151'); K.circle(ctx, x, y, r * 0.45, '#d1d5db'); const a = -t * 8; K.line(ctx, [[x + Math.cos(a) * r * 0.45, y + Math.sin(a) * r * 0.45], [x - Math.cos(a) * r * 0.45, y - Math.sin(a) * r * 0.45]], INK, 1.5); };
  K.bus = (ctx, x, y, s = 1, color = '#f59e0b', t = 0) => { K.rr(ctx, x - 40 * s, y - 34 * s, 80 * s, 26 * s, 6 * s, color); for (let i = 0; i < 4; i++) K.rr(ctx, x - 34 * s + i * 17 * s, y - 30 * s, 13 * s, 10 * s, 2, '#dbeafe', INK, 1.5); K.wheel(ctx, x - 24 * s, y - 6 * s, 7 * s, t); K.wheel(ctx, x + 24 * s, y - 6 * s, 7 * s, t); };
  K.moto = (ctx, x, y, s = 1, color = '#dc2626', t = 0, rider = true) => {
    K.wheel(ctx, x - 18 * s, y - 9 * s, 9 * s, t); K.wheel(ctx, x + 18 * s, y - 9 * s, 9 * s, t);
    K.poly(ctx, [[x - 20 * s, y - 14 * s], [x + 12 * s, y - 14 * s], [x + 20 * s, y - 26 * s], [x - 8 * s, y - 26 * s]], color);
    K.line(ctx, [[x + 14 * s, y - 26 * s], [x + 18 * s, y - 36 * s]], INK, 2.5 * s);
    if (rider) { K.rr(ctx, x - 8 * s, y - 50 * s, 14 * s, 22 * s, 5 * s, '#16a34a'); K.circle(ctx, x - 1 * s, y - 58 * s, 8 * s, '#facc15'); K.line(ctx, [[x + 2 * s, y - 44 * s], [x + 17 * s, y - 36 * s]], '#8d5524', 3.5 * s); }
  };
  K.pill = (ctx, text, x, y, o = {}) => {
    ctx.save(); ctx.font = `700 ${o.size || 12}px Inter, system-ui, sans-serif`;
    const w = ctx.measureText(text).width + 16, h = (o.size || 12) + 11; ctx.restore();
    const bx = o.align === 'left' ? x : o.align === 'right' ? x - w : x - w / 2;
    K.rr(ctx, bx, y - h / 2, w, h, h / 2, o.bg || '#ffffff', o.stroke || INK, 1.5);
    K.text(ctx, text, bx + w / 2, y + 0.5, { color: o.fg || INK, size: o.size || 12, weight: 700, align: 'center' });
  };
  K.coin = (ctx, x, y, r = 8) => { K.circle(ctx, x, y, r, '#fbbf24', '#b45309', 1.5); K.circle(ctx, x, y, r * 0.55, null, '#b45309', 1); };
  K.clock = (ctx, x, y, r, frac) => { K.circle(ctx, x, y, r, '#ffffff'); ctx.fillStyle = 'rgba(37,99,235,.25)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r - 2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac); ctx.fill(); const a = -Math.PI / 2 + Math.PI * 2 * frac; K.line(ctx, [[x, y], [x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8]], INK, 2); };
  K.phone = (ctx, x, y, s = 1, screen = '#3b82f6') => { K.rr(ctx, x - 16 * s, y - 30 * s, 32 * s, 60 * s, 6 * s, '#111827'); K.rr(ctx, x - 13 * s, y - 25 * s, 26 * s, 48 * s, 3 * s, screen, null); };
  K.drop = (ctx, x, y, r = 4, color = '#3b82f6') => { ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(x, y - r * 1.8); ctx.quadraticCurveTo(x + r, y - r * 0.2, x, y + r); ctx.quadraticCurveTo(x - r, y - r * 0.2, x, y - r * 1.8); ctx.fill(); };
  K.ball = (ctx, x, y, r = 7) => { K.circle(ctx, x, y, r, '#ffffff'); K.circle(ctx, x, y, r * 0.35, INK, null); };
  K.flame = (ctx, x, y, s, t) => { const h = (14 + Math.sin(t * 11 + x) * 4) * s; K.poly(ctx, [[x - 6 * s, y], [x, y - h], [x + 6 * s, y]], '#f97316', null); K.poly(ctx, [[x - 3 * s, y], [x, y - h * 0.6], [x + 3 * s, y]], '#fde047', null); };
  K.bulb = (ctx, x, y, r, glow) => { if (glow > 0) { const g = ctx.createRadialGradient(x, y, 2, x, y, r * 4); g.addColorStop(0, `rgba(253,224,71,${0.7 * glow})`); g.addColorStop(1, 'rgba(253,224,71,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 4, 0, 7); ctx.fill(); } K.circle(ctx, x, y, r, U.mix('#f3f4f6', '#fde047', glow)); K.rr(ctx, x - r * 0.5, y + r * 0.8, r, r * 0.7, 2, '#9ca3af'); };
  const lerp = U.lerp, clamp = U.clamp, R = U.rand, P = U.pick;

  /* ================= P6 ================= */
  ST.speed = {
    ex: { d: 90, t: 2 }, rand: () => ({ d: R(20, 160, 10), t: P([0.5, 1, 1.5, 2, 2.5, 3, 4]) }),
    draw(ctx, W, H, v, t) {
      const gy = K.bg(ctx, W, H); K.sun(ctx, W - 40, 34, 14, t); K.cloud(ctx, 60, 40); K.cloud(ctx, W * 0.55, 30, 0.8);
      ctx.fillStyle = '#4b5563'; ctx.fillRect(0, gy + 8, W, 22); for (let x = (t * 30) % 30; x < W; x += 30) K.line(ctx, [[x, gy + 19], [x + 14, gy + 19]], '#f9fafb', 2);
      K.house(ctx, 40, gy + 6, 0.8); K.house(ctx, W - 40, gy + 6, 0.8, '#e0e7ff', '#4338ca');
      K.text(ctx, 'Town A', 40, gy + 40, { size: 11 }); K.text(ctx, 'Town B', W - 40, gy + 40, { size: 11 });
      const dur = 4, k = Math.min(1, (t % (dur + 1)) / dur), bx = lerp(90, W - 90, k);
      K.bus(ctx, bx, gy + 26, 0.8, '#f59e0b', k < 1 ? t : 0);
      K.line(ctx, [[90, gy + 50], [W - 90, gy + 50]], INK, 1.5); K.pill(ctx, v.d + ' km', W / 2, gy + 50);
      K.clock(ctx, 36, 36, 18, k); K.pill(ctx, (k * v.t).toFixed(1) + ' h', 36, 68, { size: 11 });
    },
    facts: (v) => ({ given: [['Distance', v.d + ' km'], ['Time', v.t + ' h']], formula: `speed = ${v.d} ÷ ${v.t}`, label: 'Average speed', answer: v.d / v.t, unit: 'km/h', q: `A bus travels ${v.d} km between two towns in ${v.t} hours. What is its average speed?`, steps: ['speed = distance ÷ time', `= ${v.d} ÷ ${v.t}`, `= ${f(v.d / v.t, 4)} km/h`] }),
  };
  ST.circle = {
    ex: { r: 2 }, rand: () => ({ r: R(1, 6, 0.5) }),
    draw(ctx, W, H, v, t) {
      const gy = K.bg(ctx, W, H, { gy: 0.25, hills: false }); K.sun(ctx, W - 36, 30, 12, t);
      const cx = W * 0.42, cy = H * 0.6, rr = Math.min(W * 0.28, H * 0.34) * (0.55 + v.r / 13);
      ctx.fillStyle = '#7a5230'; ctx.beginPath(); ctx.ellipse(cx, cy, rr, rr * 0.55, 0, 0, 7); ctx.fill();
      for (let i = 0; i < 9; i++) { const a = i * 2.4, q = Math.sqrt((i + 1) / 10) * 0.8; const px = cx + Math.cos(a) * rr * q, py = cy + Math.sin(a) * rr * 0.55 * q; K.circle(ctx, px, py, 6, '#22c55e', '#166534', 1.5); }
      const posts = 24, built = Math.floor(((t * 4) % (posts + 8)));
      for (let i = 0; i < Math.min(built, posts); i++) { const a = (i / posts) * Math.PI * 2; const px = cx + Math.cos(a) * rr, py = cy + Math.sin(a) * rr * 0.55; K.line(ctx, [[px, py], [px, py - 14]], '#8b5a2b', 3); }
      K.line(ctx, [[cx, cy], [cx + rr, cy]], '#ffffff', 2, [4, 3]); K.pill(ctx, 'r = ' + v.r + ' m', cx + rr / 2, cy - 12, { size: 11 });
      K.person(ctx, cx + rr + 40, cy + 30, 0.9, { shirt: '#db2777', arm: 2.4 });
      K.pill(ctx, 'Fence = 2πr', W - 70, H - 26, { bg: '#fef3c7' });
    },
    facts: (v) => ({ given: [['Radius', v.r + ' m'], ['π', '3.14']], formula: `C = 2 × 3.14 × ${v.r}`, label: 'Fence needed', answer: 2 * 3.14 * v.r, unit: 'm', q: `A family makes a round kitchen garden with radius ${v.r} m. How many metres of fence go around it? (π = 3.14)`, steps: ['C = 2πr', `= 2 × 3.14 × ${v.r}`, `= ${f(2 * 3.14 * v.r, 4)} m`], tol: 0.01 }),
  };
  ST['simple-interest'] = {
    ex: { P: 50000, R: 10, T: 3 }, rand: () => ({ P: R(20000, 200000, 10000), R: R(5, 15, 1), T: R(1, 5, 1) }),
    draw(ctx, W, H, v, t) {
      K.room(ctx, W, H, { wall: '#ecfdf5' });
      K.person(ctx, 50, H * 0.78, 1, { shirt: '#7c3aed', arm: 1.2 });
      const years = Math.min(v.T, Math.floor((t * 0.8) % (v.T + 2)));
      const base = H * 0.78, colW = Math.min(46, (W - 140) / (v.T + 1));
      for (let y = 0; y <= v.T; y++) {
        const x = 110 + y * (colW + 8), n = 6 + (y <= years ? y * 2 : 0);
        for (let c = 0; c < n; c++) K.coin(ctx, x + colW / 2, base - 6 - c * 5, 9);
        K.text(ctx, y === 0 ? 'start' : 'year ' + y, x + colW / 2, base + 12, { size: 10 });
      }
      const I = (v.P * v.R * v.T) / 100;
      K.pill(ctx, 'Borrow ' + money(v.P) + ' RWF', W - 16, 24, { align: 'right' });
      K.pill(ctx, v.R + ' % each year', W - 16, 50, { align: 'right', bg: '#fef3c7' });
      if (years >= v.T) K.pill(ctx, 'Repay ' + money(v.P + I) + ' RWF', W - 16, 76, { align: 'right', bg: '#dcfce7' });
    },
    facts: (v) => { const I = (v.P * v.R * v.T) / 100; return { given: [['Loan', money(v.P) + ' RWF'], ['Rate', v.R + ' % per year'], ['Time', v.T + ' years']], formula: `I = ${money(v.P)} × ${v.R} × ${v.T} ÷ 100`, label: 'Total to repay', answer: v.P + I, unit: 'RWF', q: `A member borrows ${money(v.P)} RWF from a savings group at ${v.R} % simple interest per year for ${v.T} years. How much must she repay in total?`, steps: [`I = P × R × T ÷ 100 = ${money(I)} RWF`, `Total = ${money(v.P)} + ${money(I)}`, `= ${money(v.P + I)} RWF`], tol: 0.001 }; },
  };
  ST.lever = {
    ex: { m: 60, d1: 0.4, d2: 1.6 }, rand: () => ({ m: R(20, 120, 10), d1: P([0.2, 0.3, 0.4, 0.5]), d2: P([1, 1.2, 1.5, 1.8, 2]) }),
    draw(ctx, W, H, v, t) {
      const gy = K.bg(ctx, W, H, { ground: '#d6b98c', hill: '#c8a774' });
      const fx = W * 0.4, fy = gy - 14, sc = (W * 0.5) / 2.2, a = 0.12 + Math.sin(t * 1.6) * 0.06;
      K.poly(ctx, [[fx - 20, gy], [fx, fy], [fx + 20, gy]], '#9ca3af');
      const L = [fx - Math.cos(a) * v.d1 * sc, fy - Math.sin(a) * v.d1 * sc], E = [fx + Math.cos(a) * v.d2 * sc, fy + Math.sin(a) * v.d2 * sc];
      K.line(ctx, [L, E], '#8b5a2b', 7);
      K.circle(ctx, L[0], L[1] - 14 - v.m / 12, 14 + v.m / 12, '#9ca3af'); K.pill(ctx, v.m + ' kg', L[0], L[1] - 40 - v.m / 6, { size: 11 });
      K.person(ctx, E[0] + 18, gy, 1, { shirt: '#0f766e', arm: -2.6, arm2: -2.2 });
      U.arrow(ctx, E[0], E[1] - 46, E[0], E[1] - 8, '#dc2626', 3);
      K.pill(ctx, 'd₁ = ' + v.d1 + ' m', (L[0] + fx) / 2, gy + 18, { size: 10 }); K.pill(ctx, 'd₂ = ' + v.d2 + ' m', (E[0] + fx) / 2, gy + 18, { size: 10 });
    },
    facts: (v) => { const E = (v.m * 10 * v.d1) / v.d2; return { given: [['Stone', v.m + ' kg = ' + v.m * 10 + ' N'], ['Load arm d₁', v.d1 + ' m'], ['Effort arm d₂', v.d2 + ' m']], formula: `Effort = ${v.m * 10} × ${v.d1} ÷ ${v.d2}`, label: 'Push needed', answer: E, unit: 'N', q: `A builder lifts a ${v.m} kg stone with a bar. The stone is ${v.d1} m from the fulcrum and he pushes ${v.d2} m from it. What push does he need? (g = 10 N/kg)`, steps: [`Load = ${v.m} × 10 = ${v.m * 10} N`, 'Effort = Load × d₁ ÷ d₂', `= ${f(E, 4)} N`] }; },
  };

  /* ================= S1 ================= */
  ST.density = {
    ex: { m: 30000, V: 50000 }, rand: () => { const V = R(10000, 80000, 5000); return { V, m: Math.round(V * P([0.3, 0.5, 0.6, 0.8, 1.2, 2.5])) }; },
    draw(ctx, W, H, v, t) {
      const gy = K.bg(ctx, W, H, { gy: 0.45, ground: '#3b82f6', hills: true, hill: '#5aa865' });
      const wy = H * 0.45; ctx.fillStyle = 'rgba(30,64,175,.35)'; ctx.fillRect(0, wy, W, H - wy);
      for (let x = (t * 20) % 40; x < W; x += 40) K.line(ctx, [[x, wy + 2], [x + 16, wy + 2]], '#bfdbfe', 2);
      void gy; const rho = v.m / v.V, lx = W * 0.35, lw = 110, lh = 26;
      const top = rho < 1 ? wy - lh * (1 - rho) + Math.sin(t * 2) * 2 : Math.min(H - lh - 8, wy + ((t * 40) % (H - wy)));
      K.rr(ctx, lx - lw / 2, top, lw, lh, 12, rho < 1 ? '#a16207' : '#6b7280');
      K.person(ctx, lx - 20, top + (rho < 1 ? 0 : 0), 0.7, { shirt: '#ea580c', arm: 2.2 });
      K.pill(ctx, (rho < 1 ? 'Floats: ' : 'Sinks: ') + f(rho) + ' g/cm³', lx, Math.max(16, top - 50), { bg: rho < 1 ? '#dcfce7' : '#fee2e2' });
      K.circle(ctx, W * 0.75, H - 18, 12, '#6b7280'); K.pill(ctx, 'stone 2.6', W * 0.75, H - 44, { size: 10 });
      K.pill(ctx, 'water = 1 g/cm³', W - 12, wy + 18, { align: 'right', size: 10, bg: '#dbeafe' });
    },
    facts: (v) => { const r = v.m / v.V; return { given: [['Mass', money(v.m) + ' g'], ['Volume', money(v.V) + ' cm³']], formula: `ρ = ${money(v.m)} ÷ ${money(v.V)}`, label: 'Density', answer: r, unit: 'g/cm³', q: `A canoe log has a mass of ${money(v.m)} g and a volume of ${money(v.V)} cm³. What is its density? Will it float on water?`, steps: ['ρ = m ÷ V', `= ${money(v.m)} ÷ ${money(v.V)}`, `= ${f(r, 4)} g/cm³ → it ${r < 1 ? 'floats' : 'sinks'}`] }; },
  };
  const ELN = ['Hydrogen', 'Helium', 'Lithium', 'Beryllium', 'Boron', 'Carbon', 'Nitrogen', 'Oxygen', 'Fluorine', 'Neon', 'Sodium', 'Magnesium', 'Aluminium', 'Silicon', 'Phosphorus', 'Sulfur', 'Chlorine', 'Argon', 'Potassium', 'Calcium'];
  const ELS = ['H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca'];
  const CA = [1, 4, 7, 9, 11, 12, 14, 16, 19, 20, 23, 24, 27, 28, 31, 32, 35, 40, 39, 40];
  ST.atom = {
    ex: { Z: 6, A: 14 }, rand: () => { const Z = R(1, 20, 1); return { Z, A: CA[Z - 1] + P([0, 1, 2]) }; },
    draw(ctx, W, H, v, t) {
      ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 40; i++) { const r = U.seeded(i + 1); U.dot(ctx, r() * W, r() * H, 1, 'rgba(255,255,255,.5)'); }
      const cx = W * 0.4, cy = H / 2, N = v.A - v.Z, rnd = U.seeded(v.A * 7);
      for (let i = 0; i < v.A; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * (6 + Math.sqrt(v.A) * 3); K.circle(ctx, cx + Math.cos(a) * r, cy + Math.sin(a) * r, 5, i < v.Z ? '#ef4444' : '#9ca3af', '#0f172a', 1); }
      let z = v.Z; [2, 8, 8, 2].forEach((cap, k) => { if (z <= 0) return; const n = Math.min(cap, z); z -= cap; const r = 34 + k * 22; ctx.strokeStyle = 'rgba(148,163,184,.6)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(cx, cy, r, r * 0.8, 0, 0, 7); ctx.stroke(); for (let j = 0; j < n; j++) { const a = (j / n) * 6.28 + t * (1 - k * 0.2); K.circle(ctx, cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.8, 4, '#60a5fa', null); } });
      K.rr(ctx, W - 120, 20, 100, 110, 10, '#fef3c7');
      K.text(ctx, String(v.A), W - 108, 36, { size: 13, align: 'left' }); K.text(ctx, ELS[v.Z - 1], W - 70, 76, { size: 38, weight: 800, align: 'center' });
      K.text(ctx, String(v.Z), W - 108, 116, { size: 13, align: 'left' }); K.text(ctx, ELN[v.Z - 1], W - 70, 146, { size: 12, color: '#f8fafc', align: 'center' });
      K.pill(ctx, 'neutrons = ?', cx, H - 20, { bg: '#e2e8f0' }); void N;
    },
    facts: (v) => ({ given: [['Element', ELN[v.Z - 1]], ['Atomic number Z', v.Z], ['Mass number A', v.A]], formula: `N = ${v.A} − ${v.Z}`, label: 'Neutrons', answer: v.A - v.Z, unit: '', q: `A lab sample contains ${ELN[v.Z - 1]}-${v.A}. ${ELN[v.Z - 1]} has atomic number ${v.Z}. How many neutrons are in each atom?`, steps: ['N = A − Z', `= ${v.A} − ${v.Z}`, `= ${v.A - v.Z}`], tol: 0 }),
  };
  ST['straight-line'] = {
    ex: { c: 300, m: 150, x: 6 }, rand: () => ({ c: P([200, 300, 400, 500]), m: P([100, 150, 200, 250]), x: R(2, 15, 1) }),
    draw(ctx, W, H, v, t) {
      const gy = K.bg(ctx, W, H); K.sun(ctx, 36, 32, 12, t);
      ctx.fillStyle = '#4b5563'; ctx.fillRect(0, gy + 6, W, 20);
      const k = (t * 0.2) % 1, km = k * v.x, mx = lerp(40, W - 60, k);
      for (let i = 0; i <= v.x; i++) { const x = lerp(40, W - 60, i / v.x); K.line(ctx, [[x, gy + 28], [x, gy + 34]], INK, 1.5); }
      K.moto(ctx, mx, gy + 22, 0.9, '#dc2626', t);
      K.rr(ctx, W - 150, 16, 134, 64, 8, '#111827');
      K.text(ctx, 'FARE (illustrative)', W - 83, 30, { size: 9, color: '#9ca3af', align: 'center' });
      K.text(ctx, money(v.c + v.m * km) + ' RWF', W - 83, 52, { size: 17, color: '#4ade80', align: 'center', font: 'JetBrains Mono, monospace' });
      K.text(ctx, km.toFixed(1) + ' km', W - 83, 70, { size: 10, color: '#d1d5db', align: 'center' });
      K.pill(ctx, 'start ' + v.c + ' RWF', 16, H - 20, { align: 'left', size: 11 }); K.pill(ctx, '+ ' + v.m + ' RWF per km', 140, H - 20, { align: 'left', size: 11, bg: '#fef3c7' });
    },
    facts: (v) => ({ given: [['Start charge c', v.c + ' RWF'], ['Per km m', v.m + ' RWF'], ['Trip x', v.x + ' km']], formula: `y = ${v.m} × ${v.x} + ${v.c}`, label: 'Fare', answer: v.m * v.x + v.c, unit: 'RWF', q: `A moto fare is ${v.c} RWF to start plus ${v.m} RWF per km (illustrative prices). How much is a ${v.x} km trip?`, steps: ['y = mx + c', `= ${v.m} × ${v.x} + ${v.c}`, `= ${v.m * v.x + v.c} RWF`], tol: 0 }),
  };
  ST.binary = {
    ex: { n: 65 }, rand: () => ({ n: R(33, 126, 1) }),
    draw(ctx, W, H, v, t) {
      ctx.fillStyle = '#eef2ff'; ctx.fillRect(0, 0, W, H);
      K.phone(ctx, 60, H / 2, 1.6, '#f8fafc');
      K.text(ctx, String.fromCharCode(v.n), 60, H / 2 - 6, { size: 40, weight: 800, align: 'center', font: 'Space Grotesk, sans-serif' });
      K.text(ctx, 'you typed', 60, H / 2 + 26, { size: 10, color: '#6b7280', align: 'center' });
      const bits = v.n.toString(2).padStart(8, '0'), bw = (W - 140) / 8;
      [...bits].forEach((b, i) => { const x = 130 + i * bw + bw / 2, on = b === '1', lit = on && ((t * 2) % 10 > i); K.bulb(ctx, x, H / 2 - 14, Math.min(13, bw * 0.3), lit ? 1 : 0); K.text(ctx, b, x, H / 2 + 22, { size: 16, weight: 800, align: 'center', font: 'JetBrains Mono, monospace' }); K.text(ctx, String(2 ** (7 - i)), x, H / 2 + 42, { size: 10, color: '#6b7280', align: 'center' }); });
      K.pill(ctx, 'stored as 8 bits', W / 2 + 40, 22, { bg: '#e0e7ff' });
    },
    facts: (v) => { const b = v.n.toString(2).padStart(8, '0'); return { given: [['Letter', '“' + String.fromCharCode(v.n) + '”'], ['Stored bits', b]], formula: [...b].map((d, i) => (d === '1' ? 2 ** (7 - i) : null)).filter(Boolean).join(' + '), label: 'Number stored', answer: v.n, unit: '', q: `Your phone stores the letter “${String.fromCharCode(v.n)}” as the byte ${b}. What number is that in decimal?`, steps: [...b].map((d, i) => `${d} × ${2 ** (7 - i)}`).concat([`Total = ${v.n}`]), tol: 0 }; },
  };

  /* ================= S2 ================= */
  ST.suvat = {
    ex: { u: 15, a: 3 }, rand: () => ({ u: R(8, 20, 1), a: P([1.5, 2, 2.5, 3, 4, 5]) }),
    draw(ctx, W, H, v, t) {
      const gy = K.bg(ctx, W, H); ctx.fillStyle = '#4b5563'; ctx.fillRect(0, gy + 6, W, 22);
      const s = (v.u * v.u) / (2 * v.a), T = v.u / v.a, cyc = T + 1.5, tau = Math.min(t % cyc, T), pos = v.u * tau - 0.5 * v.a * tau * tau;
      const x0 = 50, sc = (W - 140) / Math.max(s, 20), mx = x0 + pos * sc;
      ctx.strokeStyle = 'rgba(17,24,39,.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0 + (v.u * 0.3) * sc, gy + 22); ctx.lineTo(mx - 14, gy + 22); ctx.stroke();
      K.moto(ctx, mx, gy + 24, 0.9, '#2563eb', tau < T ? t : 0);
      const sx = x0 + s * sc + 30; K.line(ctx, [[sx, gy + 6], [sx, gy - 40]], INK, 3); K.poly(ctx, [[sx - 16, gy - 40], [sx, gy - 66], [sx + 16, gy - 40]], '#facc15'); K.text(ctx, 'SCHOOL', sx, gy - 46, { size: 7, weight: 800, align: 'center' });
      K.house(ctx, sx + 50, gy + 4, 0.7, '#fde68a', '#b45309');
      K.pill(ctx, 'speed ' + f(v.u - v.a * tau) + ' m/s', mx, gy - 50, { size: 11 });
      K.line(ctx, [[x0, gy + 40], [x0 + s * sc, gy + 40]], INK, 1.5); K.pill(ctx, 'braking distance = ?', x0 + (s * sc) / 2, gy + 40, { size: 10, bg: '#fee2e2' });
    },
    facts: (v) => { const s = (v.u * v.u) / (2 * v.a); return { given: [['Speed u', v.u + ' m/s'], ['Braking a', '−' + v.a + ' m/s²'], ['Final v', '0 m/s']], formula: `s = ${v.u}² ÷ (2 × ${v.a})`, label: 'Braking distance', answer: s, unit: 'm', q: `A moto rider travelling at ${v.u} m/s sees a school sign and brakes, slowing at ${v.a} m/s². How far does the moto travel before stopping?`, steps: ['v² = u² + 2as with v = 0', `s = u² ÷ 2a = ${v.u * v.u} ÷ ${2 * v.a}`, `= ${f(s, 4)} m`] }; },
  };
  ST['liquid-pressure'] = {
    ex: { h: 10 }, rand: () => ({ h: R(4, 25, 1) }),
    draw(ctx, W, H, v, t) {
      const gy = K.bg(ctx, W, H); K.sun(ctx, W - 30, 28, 11, t);
      const tx = 70, top = 20, legH = (gy - top - 50) * clamp(v.h / 25, 0.3, 1);
      const tankY = gy - legH - 46;
      K.line(ctx, [[tx - 22, gy], [tx - 14, tankY + 46]], '#6b7280', 4); K.line(ctx, [[tx + 22, gy], [tx + 14, tankY + 46]], '#6b7280', 4);
      K.rr(ctx, tx - 30, tankY, 60, 46, 6, '#60a5fa');
      K.line(ctx, [[tx + 30, tankY + 40], [tx + 40, tankY + 40], [tx + 40, gy - 4], [W - 110, gy - 4], [W - 110, gy - 26]], '#475569', 4);
      K.house(ctx, W - 70, gy + 2, 0.9);
      for (let i = 0; i < 6; i++) { const k = ((t * 1.2 + i / 6) % 1); K.drop(ctx, W - 104 + k * 10, gy - 22 + k * 20, 3); }
      K.line(ctx, [[tx - 46, tankY + 4], [tx - 46, gy - 4]], INK, 1.5); K.pill(ctx, 'h = ' + v.h + ' m', tx - 46, (tankY + gy) / 2, { size: 11 });
      K.pill(ctx, 'pressure at tap = ?', W - 110, gy - 50, { size: 11, bg: '#dbeafe' });
    },
    facts: (v) => ({ given: [['Height of water', v.h + ' m'], ['Water density', '1000 kg/m³'], ['g', '10 N/kg']], formula: `P = 1000 × 10 × ${v.h}`, label: 'Pressure at the tap', answer: (1000 * 10 * v.h) / 1000, unit: 'kPa', q: `The water surface in a village tank is ${v.h} m above a tap. What is the water pressure at the tap in kPa? (ρ = 1000 kg/m³, g = 10 N/kg)`, steps: ['P = ρgh', `= 1000 × 10 × ${v.h} = ${1000 * 10 * v.h} Pa`, `= ${v.h * 10} kPa`] }),
  };
  ST.archimedes = {
    ex: { V: 800, rho: 2700 }, rand: () => ({ V: R(200, 2000, 100), rho: P([2000, 2500, 2700, 3000, 7800]) }),
    draw(ctx, W, H, v, t) {
      const gy = K.bg(ctx, W, H, { gy: 0.5, ground: '#2563eb', hill: '#5aa865' });
      ctx.fillStyle = 'rgba(30,64,175,.35)'; ctx.fillRect(0, H * 0.5, W, H * 0.5); void gy;
      K.rr(ctx, 30, H * 0.5 - 20, 110, 18, 6, '#a16207');
      K.person(ctx, 85, H * 0.5 - 20, 0.9, { shirt: '#be123c', arm: 2.9, arm2: 2.6 });
      const dip = (1 - Math.cos(t * 0.9)) / 2, sy = lerp(H * 0.38, H * 0.78, dip);
      K.line(ctx, [[100, H * 0.5 - 62], [W * 0.55, H * 0.25], [W * 0.55, sy - 14]], INK, 1.5);
      K.circle(ctx, W * 0.55, sy, 14 + v.V / 200, '#6b7280');
      const W0 = (v.rho * v.V * 10) / 1e6, Up = (1000 * v.V * 10) / 1e6, inw = sy > H * 0.5 + 10;
      K.rr(ctx, W - 130, 16, 114, 48, 8, '#ffffff');
      K.text(ctx, 'spring balance', W - 73, 28, { size: 9, color: '#6b7280', align: 'center' });
      K.text(ctx, f(inw ? W0 - Up : W0) + ' N', W - 73, 48, { size: 16, weight: 800, align: 'center', font: 'JetBrains Mono, monospace' });
      if (inw) U.arrow(ctx, W * 0.55 + 30, sy + 20, W * 0.55 + 30, sy - 20, '#16a34a', 3);
      K.pill(ctx, inw ? 'upthrust pushes up' : 'in air', W * 0.55 + 34, sy + 34, { size: 10, align: 'left', bg: inw ? '#dcfce7' : '#ffffff' });
    },
    facts: (v) => { const W0 = (v.rho * v.V * 10) / 1e6, Up = (1000 * v.V * 10) / 1e6; return { given: [['Stone volume', v.V + ' cm³'], ['Weight in air', f(W0, 4) + ' N'], ['Water density', '1000 kg/m³']], formula: `${f(W0, 4)} − 1000 × ${v.V / 1e6} × 10`, label: 'Reading under water', answer: W0 - Up, unit: 'N', q: `A stone of volume ${v.V} cm³ weighs ${f(W0, 4)} N in air. What does the spring balance read when the stone is fully under the lake water? (ρ = 1000 kg/m³, g = 10 N/kg)`, steps: [`Upthrust = 1000 × ${v.V / 1e6} × 10 = ${f(Up, 4)} N`, `Reading = ${f(W0, 4)} − ${f(Up, 4)}`, `= ${f(W0 - Up, 4)} N`] }; },
  };
  ST.pythagoras = {
    ex: { a: 4, b: 3 }, rand: () => P([[3, 4], [6, 8], [5, 12], [2.4, 1.8], [8, 6], [4, 2], [5, 2]]).reduce((o, x, i) => Object.assign(o, i ? { b: x } : { a: x }), {}),
    draw(ctx, W, H, v, t) {
      const gy = K.bg(ctx, W, H); K.cloud(ctx, W * 0.6, 30);
      const sc = Math.min((gy - 30) / v.a, (W * 0.5) / v.b), wx = W * 0.62, top = gy - v.a * sc, foot = wx - v.b * sc;
      K.rr(ctx, wx, top - 20, W - wx - 10, gy - top + 20, 0, '#f3e2c3'); K.rr(ctx, wx + 20, top + 6, 26, 22, 2, '#bfe3f5');
      K.line(ctx, [[foot, gy], [wx, top]], '#b45309', 6);
      for (let i = 1; i < 8; i++) { const k = i / 8; K.line(ctx, [[lerp(foot, wx, k) - 4, lerp(gy, top, k)], [lerp(foot, wx, k) + 4, lerp(gy, top, k)]], '#78350f', 3); }
      const cl = (Math.sin(t) + 1) / 2 * 0.7; K.person(ctx, lerp(foot, wx, cl) - 8, lerp(gy, top, cl), 0.7, { shirt: '#0ea5e9', arm: 2.4, arm2: 2.2 });
      K.pill(ctx, v.a + ' m up', wx + 30, (gy + top) / 2 + 30, { size: 11 }); K.pill(ctx, v.b + ' m out', (foot + wx) / 2, gy + 16, { size: 11 });
      K.pill(ctx, 'ladder = ?', (foot + wx) / 2 - 30, (gy + top) / 2 - 10, { size: 11, bg: '#fef3c7' });
    },
    facts: (v) => { const c = Math.hypot(v.a, v.b); return { given: [['Height up the wall', v.a + ' m'], ['Foot from the wall', v.b + ' m']], formula: `c = √(${v.a}² + ${v.b}²)`, label: 'Ladder length', answer: c, unit: 'm', q: `A painter must reach ${v.a} m up a wall with the foot of the ladder ${v.b} m from the wall. How long must the ladder be?`, steps: ['c² = a² + b²', `= ${v.a * v.a} + ${v.b * v.b} = ${f(v.a * v.a + v.b * v.b, 5)}`, `c = ${f(c, 4)} m`], tol: 0.005 }; },
  };
  ST.mole = {
    ex: { m: 2.9 }, rand: () => ({ m: P([1.17, 2.34, 2.9, 5.85, 11.7, 29.25, 58.5]) }),
    draw(ctx, W, H, v, t) {
      K.room(ctx, W, H, { wall: '#f0f9ff' });
      const gy = H * 0.78; K.rr(ctx, 30, gy - 34, 90, 34, 6, '#e5e7eb'); K.rr(ctx, 44, gy - 26, 62, 16, 3, '#111827'); K.text(ctx, v.m + ' g', 75, gy - 18, { size: 11, color: '#4ade80', align: 'center', font: 'JetBrains Mono, monospace' });
      for (let i = 0; i < 12; i++) { const r = U.seeded(i + 4); K.rr(ctx, 50 + r() * 50, gy - 46 - r() * 8, 5, 5, 1, '#ffffff', '#9ca3af', 1); }
      const gx = W * 0.55; K.poly(ctx, [[gx - 36, gy - 100], [gx + 36, gy - 100], [gx + 28, gy], [gx - 28, gy]], 'rgba(191,219,254,.7)');
      for (let i = 0; i < 16; i++) { const k = (t * 0.4 + i / 16) % 1, r = U.seeded(i + 9); U.dot(ctx, gx - 24 + r() * 48, lerp(gy - 90, gy - 8, k), 2.5, i % 2 ? '#ef4444' : '#22c55e'); }
      K.text(ctx, 'Na⁺ and Cl⁻ spread out', gx, gy + 14, { size: 10, align: 'center' });
      K.person(ctx, W - 50, gy, 1, { shirt: '#f8fafc', arm: 0.8 }); K.pill(ctx, 'health worker', W - 50, gy - 82, { size: 10 });
      K.pill(ctx, 'NaCl: M = 58.5 g/mol', W / 2, 20, { bg: '#fef3c7' });
    },
    facts: (v) => ({ given: [['Salt (NaCl) mass', v.m + ' g'], ['Molar mass', '58.5 g/mol']], formula: `n = ${v.m} ÷ 58.5`, label: 'Amount of salt', answer: v.m / 58.5, unit: 'mol', q: `A health worker measures ${v.m} g of table salt (NaCl, M = 58.5 g/mol) for a rehydration drink (illustrative amount). How many moles is that?`, steps: ['n = m ÷ M', `= ${v.m} ÷ 58.5`, `= ${f(v.m / 58.5, 4)} mol`] }),
  };

  /* ================= S3 ================= */
  ST.ohm = {
    ex: { P: 6, V: 12 }, rand: () => ({ P: P([3, 5, 6, 9, 12, 18, 24]), V: P([6, 12, 24]) }),
    draw(ctx, W, H, v, t) {
      const gy = K.bg(ctx, W, H); K.sun(ctx, 36, 30, 13, t);
      for (let i = 0; i < 6; i++) { const k = (t * 0.6 + i / 6) % 1; U.dot(ctx, lerp(52, W * 0.42, k), lerp(46, gy - 70, k), 2.5, '#f59e0b'); }
      const hx = W * 0.52; K.house(ctx, hx, gy + 4, 1.6);
      K.poly(ctx, [[hx - 40, gy - 60], [hx - 10, gy - 80], [hx + 6, gy - 70], [hx - 24, gy - 50]], '#1e3a8a');
      K.rr(ctx, W - 120, gy - 40, 34, 40, 4, '#111827'); K.text(ctx, v.V + 'V', W - 103, gy - 20, { size: 10, color: '#facc15', align: 'center' });
      K.bulb(ctx, hx, gy - 40, 7, 0.6 + Math.sin(t * 3) * 0.1);
      K.line(ctx, [[W - 103, gy - 40], [W - 103, gy - 64], [hx, gy - 64], [hx, gy - 48]], INK, 1.5);
      K.pill(ctx, v.P + ' W LED', hx, gy - 90, { size: 10, bg: '#fef9c3' }); K.pill(ctx, 'current = ?', W - 103, gy - 82, { size: 10, bg: '#dbeafe' });
    },
    facts: (v) => ({ given: [['Bulb power', v.P + ' W'], ['Battery voltage', v.V + ' V']], formula: `I = ${v.P} ÷ ${v.V}`, label: 'Current drawn', answer: v.P / v.V, unit: 'A', q: `A solar home system has a ${v.V} V battery. How much current does a ${v.P} W LED bulb draw?`, steps: ['P = VI, so I = P ÷ V', `= ${v.P} ÷ ${v.V}`, `= ${f(v.P / v.V, 4)} A`] }),
  };
  ST.momentum = {
    ex: { m1: 200, u1: 5, m2: 120 }, rand: () => ({ m1: R(150, 300, 10), u1: R(2, 8, 1), m2: R(100, 200, 10) }),
    draw(ctx, W, H, v, t) {
      const gy = K.bg(ctx, W, H); ctx.fillStyle = '#4b5563'; ctx.fillRect(0, gy + 6, W, 22);
      const vv = (v.m1 * v.u1) / (v.m1 + v.m2), cyc = 4, tau = t % cyc, hit = 1.6;
      const x2 = W * 0.55, x1 = tau < hit ? lerp(50, x2 - 42, tau / hit) : x2 - 42 + (tau - hit) * vv * 12;
      const x2n = tau < hit ? x2 : x2 + (tau - hit) * vv * 12;
      K.moto(ctx, x1, gy + 24, 0.9, '#dc2626', t, true); K.moto(ctx, x2n, gy + 24, 0.9, '#0ea5e9', tau > hit ? t : 0, false);
      if (tau > hit && tau < hit + 0.4) K.pill(ctx, 'BUMP!', x2 - 20, gy - 40, { bg: '#fde047' });
      K.pill(ctx, v.m1 + ' kg at ' + v.u1 + ' m/s', 80, 24, { size: 11, align: 'left' }); K.pill(ctx, v.m2 + ' kg parked', W - 16, 24, { size: 11, align: 'right' });
      K.pill(ctx, tau > hit ? 'moving together: ' + f(vv) + ' m/s' : 'speed after = ?', W / 2, H - 18, { size: 11, bg: '#fef3c7' });
    },
    facts: (v) => { const vv = (v.m1 * v.u1) / (v.m1 + v.m2); return { given: [['Moving moto + rider', v.m1 + ' kg at ' + v.u1 + ' m/s'], ['Parked moto', v.m2 + ' kg']], formula: `v = ${v.m1} × ${v.u1} ÷ (${v.m1} + ${v.m2})`, label: 'Speed together', answer: vv, unit: 'm/s', q: `A ${v.m1} kg moto (with rider) at ${v.u1} m/s runs into a parked ${v.m2} kg moto and they move off together. What is their shared speed?`, steps: ['m₁u₁ + 0 = (m₁ + m₂)v', `${v.m1 * v.u1} = ${v.m1 + v.m2} v`, `v = ${f(vv, 4)} m/s`] }; },
  };
  ST.heat = {
    ex: { m: 1.5, dT: 75, P: 2000 }, rand: () => ({ m: R(0.5, 3, 0.5), dT: R(40, 80, 5), P: P([1000, 1500, 2000, 2200]) }),
    draw(ctx, W, H, v, t) {
      K.room(ctx, W, H, { wall: '#fff7ed' });
      const gy = H * 0.78; K.rr(ctx, 30, gy - 50, W * 0.5, 50, 4, '#a16207');
      const kx = 120, k = Math.min(1, (t % 7) / 5), temp = 25 + v.dT * k;
      K.rr(ctx, kx - 34, gy - 112, 68, 62, 14, U.mix('#93c5fd', '#f87171', k)); K.poly(ctx, [[kx + 34, gy - 96], [kx + 56, gy - 110], [kx + 34, gy - 80]], '#d1d5db');
      K.rr(ctx, kx - 18, gy - 122, 36, 12, 5, '#374151');
      if (k > 0.9) for (let i = 0; i < 5; i++) { const ph = (t + i / 5) % 1; ctx.strokeStyle = `rgba(148,163,184,${1 - ph})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(kx + 56 + Math.sin(ph * 6 + i) * 6, gy - 120 - ph * 40, 4 + ph * 6, 0, 7); ctx.stroke(); }
      K.rr(ctx, W - 70, 24, 14, gy - 60, 7, '#ffffff'); K.rr(ctx, W - 67, 24 + (gy - 60) * (1 - temp / 110), 8, (gy - 60) * (temp / 110), 4, '#ef4444', null);
      K.pill(ctx, temp.toFixed(0) + ' °C', W - 63, gy - 16, { size: 11 });
      K.pill(ctx, v.m + ' kg water', kx, gy - 140, { size: 11 }); K.pill(ctx, v.P + ' W kettle', W * 0.48, 24, { size: 11, bg: '#fef3c7' });
    },
    facts: (v) => { const Q = v.m * 4200 * v.dT; return { given: [['Water', v.m + ' kg'], ['Temperature rise', v.dT + ' °C'], ['c of water', '4200 J/(kg·°C)']], formula: `Q = ${v.m} × 4200 × ${v.dT}`, label: 'Heat needed', answer: Q / 1000, unit: 'kJ', q: `You heat ${v.m} kg of water for tea, raising its temperature by ${v.dT} °C. How much heat is needed in kJ? (c = 4200 J/(kg·°C))`, steps: ['Q = mcΔT', `= ${v.m} × 4200 × ${v.dT} = ${money(Q)} J`, `= ${f(Q / 1000, 5)} kJ (about ${f(Q / v.P / 60, 3)} min in a ${v.P} W kettle)`] }; },
  };
  ST.transformer = {
    ex: { Np: 1150, Ns: 25 }, rand: () => ({ Np: P([920, 1150, 1840, 2300]), Ns: P([20, 25, 40, 50, 60]) }),
    draw(ctx, W, H, v, t) {
      K.room(ctx, W, H, { wall: '#f1f5f9' });
      const gy = H * 0.78; K.rr(ctx, 24, 40, 56, 70, 8, '#ffffff'); K.circle(ctx, 42, 70, 5, INK, null); K.circle(ctx, 62, 70, 5, INK, null); K.text(ctx, '230 V', 52, 96, { size: 10, align: 'center' });
      K.rr(ctx, 88, 58, 54, 40, 6, '#111827'); K.text(ctx, 'charger', 115, 78, { size: 9, color: '#f9fafb', align: 'center' });
      const pts = [[142, 78], [W * 0.45, 78], [W * 0.5, gy - 70], [W * 0.62, gy - 70]]; K.line(ctx, pts, INK, 3);
      const k = (t * 0.5) % 1, seg = Math.floor(k * 3), kk = k * 3 - seg; U.dot(ctx, lerp(pts[seg][0], pts[seg + 1][0], kk), lerp(pts[seg][1], pts[seg + 1][1], kk), 4, '#facc15');
      K.phone(ctx, W * 0.72, gy - 50, 1.2, '#22c55e');
      const lvl = (t * 0.2) % 1; K.rr(ctx, W * 0.72 - 8, gy - 70, 16, 26, 3, '#ffffff'); K.rr(ctx, W * 0.72 - 6, gy - 46 - 22 * lvl, 12, 22 * lvl, 2, '#16a34a', null);
      K.pill(ctx, v.Np + ' turns → ' + v.Ns + ' turns', W / 2, 22, { bg: '#fef3c7' }); K.pill(ctx, 'output = ?', W * 0.72, gy - 96, { size: 11, bg: '#dbeafe' });
    },
    facts: (v) => ({ given: [['Mains voltage', '230 V'], ['Primary turns', v.Np], ['Secondary turns', v.Ns]], formula: `Vs = 230 × ${v.Ns} ÷ ${v.Np}`, label: 'Output voltage', answer: (230 * v.Ns) / v.Np, unit: 'V', q: `A phone charger’s transformer has ${v.Np} turns on the primary and ${v.Ns} on the secondary. It is plugged into 230 V mains. What is the output voltage?`, steps: ['Vs = Vp × Ns ÷ Np', `= 230 × ${v.Ns} ÷ ${v.Np}`, `= ${f((230 * v.Ns) / v.Np, 4)} V`] }),
  };
  ST['reaction-rate'] = {
    ex: { V: 60, s: 30 }, rand: () => ({ V: R(20, 120, 5), s: P([10, 20, 30, 40, 60]) }),
    draw(ctx, W, H, v, t) {
      K.room(ctx, W, H, { wall: '#f0fdf4' });
      const gy = H * 0.78, fx = 90; K.rr(ctx, 20, gy - 6, W - 40, 6, 0, '#9ca3af', null);
      K.poly(ctx, [[fx - 14, gy - 110], [fx + 14, gy - 110], [fx + 44, gy - 6], [fx - 44, gy - 6]], 'rgba(187,247,208,.8)');
      for (let i = 0; i < 10; i++) { const ph = (t * 1.5 + i / 10) % 1, r = U.seeded(i + 2); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(fx - 25 + r() * 50, lerp(gy - 14, gy - 100, ph), 3, 0, 7); ctx.stroke(); }
      for (let i = 0; i < 5; i++) K.circle(ctx, fx - 24 + i * 12, gy - 14, 5, '#e5e7eb', INK, 1);
      const k = Math.min(1, (t % (6)) / 5);
      K.line(ctx, [[fx, gy - 110], [fx, gy - 130], [W * 0.45, gy - 130]], INK, 3);
      K.rr(ctx, W * 0.45, gy - 146, W * 0.32, 32, 6, '#ffffff'); K.rr(ctx, W * 0.45 + 4, gy - 142, (W * 0.32 - 8) * k, 24, 4, 'rgba(147,197,253,.8)', null);
      K.text(ctx, f(v.V * k) + ' cm³ gas', W * 0.45 + W * 0.16, gy - 160, { size: 11, align: 'center' });
      K.clock(ctx, W - 50, 40, 22, k); K.pill(ctx, (v.s * k).toFixed(0) + ' s', W - 50, 76, { size: 11 });
    },
    facts: (v) => ({ given: [['Gas collected', v.V + ' cm³'], ['Time', v.s + ' s']], formula: `rate = ${v.V} ÷ ${v.s}`, label: 'Average rate', answer: v.V / v.s, unit: 'cm³/s', q: `In a lab, marble chips react with acid and ${v.V} cm³ of carbon dioxide is collected in ${v.s} s. What is the average rate of reaction?`, steps: ['rate = volume ÷ time', `= ${v.V} ÷ ${v.s}`, `= ${f(v.V / v.s, 4)} cm³/s`] }),
  };
  ST.trigonometry = {
    ex: { d: 15, th: 35, e: 1.5 }, rand: () => ({ d: R(8, 30, 1), th: P([25, 30, 35, 40, 45, 50]), e: 1.5 }),
    draw(ctx, W, H, v, t) {
      const gy = K.bg(ctx, W, H); K.cloud(ctx, 40, 30);
      const h = v.d * Math.tan((v.th * Math.PI) / 180) + v.e, sc = Math.min((W - 120) / v.d, (gy - 30) / h), px = 50, tx = px + v.d * sc;
      K.rr(ctx, tx - 5, gy - h * sc, 10, h * sc, 3, '#8b5a2b'); K.circle(ctx, tx, gy - h * sc + 6, Math.max(14, h * sc * 0.18), '#3f9d4a'); K.circle(ctx, tx - 12, gy - h * sc + 20, Math.max(10, h * sc * 0.13), '#4fb35a');
      K.person(ctx, px, gy, 0.9, { shirt: '#ea580c', arm: 1.9 });
      const ey = gy - v.e * sc * 0.0 - 52; K.line(ctx, [[px + 6, ey], [tx, gy - h * sc]], '#dc2626', 1.5, [5, 4]);
      ctx.strokeStyle = '#dc2626'; ctx.beginPath(); ctx.arc(px + 6, ey, 26, -Math.atan2(ey - (gy - h * sc), tx - px), 0); ctx.stroke();
      K.text(ctx, v.th + '°', px + 40, ey - 8, { size: 11, color: '#dc2626' });
      K.line(ctx, [[px, gy + 14], [tx, gy + 14]], INK, 1.5); K.pill(ctx, v.d + ' m', (px + tx) / 2, gy + 14, { size: 10 });
      K.pill(ctx, 'tree height = ?', tx - 10, 22, { size: 11, align: 'right', bg: '#dcfce7' }); void t;
    },
    facts: (v) => { const h = v.d * Math.tan((v.th * Math.PI) / 180) + v.e; return { given: [['Distance to tree', v.d + ' m'], ['Angle to the top', v.th + '°'], ['Eye height', v.e + ' m']], formula: `${v.d} × tan ${v.th}° + ${v.e}`, label: 'Tree height', answer: h, unit: 'm', q: `A student stands ${v.d} m from a eucalyptus tree and measures the angle to its top as ${v.th}°. Her eyes are ${v.e} m above the ground. How tall is the tree?`, steps: [`opp = ${v.d} × tan ${v.th}° = ${f(h - v.e, 4)} m`, `height = ${f(h - v.e, 4)} + ${v.e}`, `= ${f(h, 4)} m`] }; },
  };

  /* ================= S4 ================= */
  ST.projectile = {
    ex: { v: 25, th: 45 }, rand: () => ({ v: R(12, 30, 1), th: P([20, 30, 35, 40, 45, 50, 60]) }),
    draw(ctx, W, H, v, t) {
      const gy = K.bg(ctx, W, H, { ground: '#4c9a3c', hill: '#2f6e2a' });
      for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.06)' : 'rgba(0,0,0,.04)'; ctx.fillRect((i * W) / 8, gy, W / 8, H - gy); }
      const r = (v.th * Math.PI) / 180, R0 = (v.v * v.v * Math.sin(2 * r)) / 9.81, T = (2 * v.v * Math.sin(r)) / 9.81, Hm = (v.v * Math.sin(r)) ** 2 / 19.62;
      const sc = Math.min((W - 110) / Math.max(R0, 30), (gy - 40) / Math.max(Hm, 8)), x0 = 60;
      const pts = []; for (let i = 0; i <= 40; i++) { const tt = (T * i) / 40; pts.push([x0 + v.v * Math.cos(r) * tt * sc, gy - (v.v * Math.sin(r) * tt - 4.9 * tt * tt) * sc]); }
      K.line(ctx, pts, 'rgba(255,255,255,.8)', 2, [5, 5]);
      const tau = Math.min(t % (T + 1), T); K.ball(ctx, x0 + v.v * Math.cos(r) * tau * sc, gy - (v.v * Math.sin(r) * tau - 4.9 * tau * tau) * sc - 6, 6);
      K.person(ctx, x0 - 16, gy, 0.85, { shirt: '#facc15', arm: 0.9, arm2: -1.2 });
      K.line(ctx, [[x0 - 40, gy], [x0 - 40, gy - 30], [x0 - 32, gy - 30]], '#ffffff', 3);
      K.pill(ctx, v.v + ' m/s at ' + v.th + '°', x0 + 30, 22, { size: 11, align: 'left' }); K.pill(ctx, 'lands at ?', x0 + R0 * sc, gy + 16, { size: 10, bg: '#fef3c7' });
    },
    facts: (v) => { const R0 = (v.v * v.v * Math.sin((2 * v.th * Math.PI) / 180)) / 9.81; return { given: [['Kick speed', v.v + ' m/s'], ['Angle', v.th + '°'], ['g', '9.81 m/s²']], formula: `R = ${v.v}² × sin ${2 * v.th}° ÷ 9.81`, label: 'Distance to landing', answer: R0, unit: 'm', q: `A goalkeeper kicks the ball at ${v.v} m/s at ${v.th}° above flat ground. Ignoring air resistance, how far away does it land?`, steps: ['R = v² sin 2θ ÷ g', `= ${v.v * v.v} × ${Math.sin((2 * v.th * Math.PI) / 180).toFixed(4)} ÷ 9.81`, `= ${f(R0, 4)} m`] }; },
  };
  ST.waves = {
    ex: { MHz: 100 }, rand: () => ({ MHz: R(88, 108, 0.5) }),
    draw(ctx, W, H, v, t) {
      const gy = K.bg(ctx, W, H); const mx = 60;
      K.line(ctx, [[mx - 14, gy], [mx, gy - 110], [mx + 14, gy]], '#dc2626', 3); for (let i = 1; i < 6; i++) K.line(ctx, [[mx - 14 + i * 2.3, gy - i * 18], [mx + 14 - i * 2.3, gy - i * 18]], '#dc2626', 1.5);
      K.circle(ctx, mx, gy - 112, 5, '#fca5a5');
      for (let k = 0; k < 5; k++) { const r = ((t * 60 + k * 50) % 250) + 10; ctx.strokeStyle = `rgba(37,99,235,${1 - r / 260})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(mx, gy - 112, r, -0.6, 0.6); ctx.stroke(); }
      K.house(ctx, W - 80, gy + 2, 1.2); K.rr(ctx, W - 98, gy - 30, 36, 20, 4, '#7c2d12'); K.circle(ctx, W - 72, gy - 20, 5, '#fef3c7');
      K.pill(ctx, v.MHz + ' MHz', mx + 40, 22, { size: 11, align: 'left' }); K.pill(ctx, 'wavelength = ?', W / 2, H - 18, { size: 11, bg: '#dbeafe' });
      const pts = []; for (let x = mx + 30; x < W - 120; x += 3) pts.push([x, gy - 70 + Math.sin((x - t * 100) / 18) * 10]); K.line(ctx, pts, '#2563eb', 2);
    },
    facts: (v) => { const lam = 3e8 / (v.MHz * 1e6); return { given: [['Station frequency', v.MHz + ' MHz'], ['Speed of radio waves', '3 × 10⁸ m/s']], formula: `λ = 3 × 10⁸ ÷ ${v.MHz} × 10⁶`, label: 'Wavelength', answer: lam, unit: 'm', q: `A radio station broadcasts at ${v.MHz} MHz. Radio waves travel at 3 × 10⁸ m/s. What is the wavelength?`, steps: ['λ = v ÷ f', `= 3 × 10⁸ ÷ (${v.MHz} × 10⁶)`, `= ${f(lam, 4)} m`] }; },
  };
  ST['ideal-gas'] = {
    ex: { P1: 301, T1: 17, T2: 47 }, rand: () => ({ P1: R(250, 330, 5), T1: R(12, 22, 1), T2: R(35, 55, 1) }),
    draw(ctx, W, H, v, t) {
      const gy = K.bg(ctx, W, H, { ground: '#4b5563', hill: '#7cbf5c' }); K.sun(ctx, W - 40, 34, 16, t);
      for (let i = 0; i < 5; i++) { const ph = (t * 0.8 + i / 5) % 1; ctx.strokeStyle = `rgba(249,115,22,${0.6 * (1 - ph)})`; ctx.lineWidth = 2; ctx.beginPath(); for (let x = 0; x < W; x += 6) ctx.lineTo(x, gy - 6 - ph * 30 + Math.sin(x / 14 + i) * 3); ctx.stroke(); }
      const cx = W * 0.42, cy = gy - 40, k = (Math.sin(t * 0.7) + 1) / 2;
      K.circle(ctx, cx, cy, 40, '#1f2937'); K.circle(ctx, cx, cy, 24, '#9ca3af'); K.circle(ctx, cx, cy, 8, '#4b5563');
      const temp = lerp(v.T1, v.T2, k), P2 = (v.P1 * (v.T2 + 273)) / (v.T1 + 273), Pn = lerp(v.P1, P2, k);
      K.rr(ctx, cx + 60, cy - 50, 110, 46, 8, '#ffffff'); K.text(ctx, 'tyre pressure', cx + 115, cy - 40, { size: 9, color: '#6b7280', align: 'center' }); K.text(ctx, f(Pn) + ' kPa', cx + 115, cy - 22, { size: 15, weight: 800, align: 'center', font: 'JetBrains Mono, monospace' });
      K.pill(ctx, temp.toFixed(0) + ' °C inside', cx, cy - 58, { size: 11, bg: U.mix('#dbeafe', '#fecaca', k) });
    },
    facts: (v) => { const P2 = (v.P1 * (v.T2 + 273)) / (v.T1 + 273); return { given: [['Morning pressure', v.P1 + ' kPa (absolute)'], ['Morning', v.T1 + ' °C = ' + (v.T1 + 273) + ' K'], ['Afternoon', v.T2 + ' °C = ' + (v.T2 + 273) + ' K']], formula: `P₂ = ${v.P1} × ${v.T2 + 273} ÷ ${v.T1 + 273}`, label: 'Afternoon pressure', answer: P2, unit: 'kPa', q: `A moto tyre holds air at ${v.P1} kPa (absolute) at ${v.T1} °C. After riding on hot roads the air reaches ${v.T2} °C, with almost no change in volume. What is the new pressure?`, steps: ['V and n fixed, so P₁/T₁ = P₂/T₂ (in kelvin)', `P₂ = ${v.P1} × ${v.T2 + 273} ÷ ${v.T1 + 273}`, `= ${f(P2, 4)} kPa`] }; },
  };
  ST.quadratic = {
    ex: { u: 12, h0: 2 }, rand: () => ({ u: R(5, 20, 1), h0: P([0.5, 1, 1.5, 2]) }),
    draw(ctx, W, H, v, t) {
      const gy = K.bg(ctx, W, H); K.tree(ctx, W - 40, gy, 1.2);
      const T = (v.u + Math.sqrt(v.u * v.u + 19.6 * v.h0)) / 9.8, Hm = v.h0 + (v.u * v.u) / 19.6, sc = (gy - 30) / Hm, x0 = W * 0.4;
      const tau = Math.min(t % (T + 1), T), hh = -4.9 * tau * tau + v.u * tau + v.h0;
      K.person(ctx, x0, gy, 1, { shirt: '#8b5cf6', arm: 3.1 });
      K.ball(ctx, x0 + 10 + tau * 18, gy - hh * sc, 7);
      K.line(ctx, [[x0 + 40 + T * 18, gy], [x0 + 40 + T * 18, gy - 8]], INK, 1);
      K.pill(ctx, 'h = −4.9t² + ' + v.u + 't + ' + v.h0, 16, 22, { size: 11, align: 'left', bg: '#ede9fe' });
      K.pill(ctx, 't = ' + tau.toFixed(2) + ' s', 16, 48, { size: 11, align: 'left' }); K.pill(ctx, 'lands when h = 0', W - 16, H - 18, { size: 11, align: 'right', bg: '#fef3c7' });
    },
    facts: (v) => { const T = (v.u + Math.sqrt(v.u * v.u + 19.6 * v.h0)) / 9.8; return { given: [['a', '−4.9'], ['b (throw speed)', v.u], ['c (start height)', v.h0]], formula: `t = (−${v.u} − √(${v.u}² + 4 × 4.9 × ${v.h0})) ÷ (−9.8)`, label: 'Time to land', answer: T, unit: 's', q: `A ball is thrown straight up at ${v.u} m/s from a height of ${v.h0} m, so h = −4.9t² + ${v.u}t + ${v.h0}. After how many seconds does it hit the ground?`, steps: [`b² − 4ac = ${v.u * v.u} + ${f(19.6 * v.h0, 4)} = ${f(v.u * v.u + 19.6 * v.h0, 5)}`, `t = (−${v.u} − ${f(Math.sqrt(v.u * v.u + 19.6 * v.h0), 4)}) ÷ (−9.8)`, `= ${f(T, 4)} s (the other root is negative)`], tol: 0.01 }; },
  };
  ST['compound-interest'] = {
    ex: { P: 200000, r: 8, y: 15 }, rand: () => ({ P: R(50000, 500000, 50000), r: P([5, 6, 8, 10, 12]), y: R(3, 15, 1) }),
    draw(ctx, W, H, v, t) {
      const gy = K.bg(ctx, W, H); K.house(ctx, W - 60, gy + 2, 1.3, '#e0e7ff', '#1e40af'); K.text(ctx, 'SCHOOL', W - 60, gy - 52, { size: 9, weight: 800, color: '#ffffff', align: 'center' });
      const yrs = Math.min(v.y, Math.floor((t * 2) % (v.y + 4))), A = v.P * Math.pow(1 + v.r / 1200, 12 * yrs);
      const bx = 50, bw = Math.min(26, (W - 200) / v.y);
      for (let i = 0; i <= yrs; i++) { const a = v.P * Math.pow(1 + v.r / 1200, 12 * i), h = 20 + (a / (v.P * Math.pow(1 + v.r / 1200, 12 * v.y))) * (gy - 70); K.rr(ctx, bx + i * (bw + 3), gy - h, bw, h, 3, i ? '#f59e0b' : '#9ca3af', INK, 1); }
      K.pill(ctx, 'year ' + yrs + ': ' + money(A) + ' RWF', 16, 22, { size: 11, align: 'left', bg: '#fef3c7' }); K.pill(ctx, v.r + ' % a year, added monthly', 16, 48, { size: 10, align: 'left' });
    },
    facts: (v) => { const A = v.P * Math.pow(1 + v.r / 1200, 12 * v.y); return { given: [['Deposit', money(v.P) + ' RWF'], ['Rate', v.r + ' % per year, monthly'], ['Time', v.y + ' years']], formula: `A = ${money(v.P)} × (1 + ${v.r / 100}/12)^(12 × ${v.y})`, label: 'Savings at the end', answer: A, unit: 'RWF', q: `A family saves ${money(v.P)} RWF for school fees at an illustrative ${v.r} % per year, compounded monthly. How much will they have after ${v.y} years?`, steps: ['A = P(1 + r/n)^(nt)', `= ${money(v.P)} × ${Math.pow(1 + v.r / 1200, 12 * v.y).toFixed(5)}`, `= ${money(A)} RWF`], tol: 0.003 }; },
  };

  /* ================= S5 ================= */
  ST.pendulum = {
    ex: { L: 2.5 }, rand: () => ({ L: R(1, 4, 0.5) }),
    draw(ctx, W, H, v, t) {
      const gy = K.bg(ctx, W, H); K.tree(ctx, 40, gy, 1.1);
      const T = 2 * Math.PI * Math.sqrt(v.L / 9.81), px = W * 0.5, top = 24, L = (gy - top - 20) * (0.45 + v.L / 8), a = 0.45 * Math.cos((2 * Math.PI * t) / T);
      K.line(ctx, [[px - 70, gy], [px - 40, top]], '#2563eb', 5); K.line(ctx, [[px + 70, gy], [px + 40, top]], '#2563eb', 5); K.line(ctx, [[px - 44, top], [px + 44, top]], '#2563eb', 6);
      const sx = px + Math.sin(a) * L, sy = top + Math.cos(a) * L; K.line(ctx, [[px, top], [sx, sy]], '#6b7280', 2);
      K.rr(ctx, sx - 16, sy - 3, 32, 6, 2, '#ea580c'); K.person(ctx, sx, sy - 2, 0.6, { shirt: '#16a34a', arm: 3, arm2: 3 });
      K.person(ctx, px - 90, gy, 0.85, { shirt: '#db2777', arm: Math.sin((2 * Math.PI * t) / T) > 0.8 ? 1.6 : 0.6 });
      K.pill(ctx, 'chains ' + v.L + ' m', px + 60, 40, { size: 11, align: 'left' }); K.pill(ctx, 'push every T seconds', W - 16, H - 18, { size: 11, align: 'right', bg: '#fef3c7' });
    },
    facts: (v) => { const T = 2 * Math.PI * Math.sqrt(v.L / 9.81); return { given: [['Chain length', v.L + ' m'], ['g', '9.81 m/s²']], formula: `T = 2π √(${v.L} ÷ 9.81)`, label: 'Time for one full swing', answer: T, unit: 's', q: `A playground swing has chains ${v.L} m long. How often should you push it to keep it in rhythm (its period)?`, steps: ['T = 2π √(L ÷ g)', `= 6.2832 × √(${v.L} ÷ 9.81)`, `= ${f(T, 4)} s`] }; },
  };
  ST.ph = {
    ex: { a: 4.5, b: 6.5 }, rand: () => { const a = R(4, 5.5, 0.5); return { a, b: a + R(1, 3, 1) }; },
    draw(ctx, W, H, v, t) {
      const gy = K.bg(ctx, W, H, { gy: 0.5, ground: '#7c5232', hill: '#5aa865' });
      for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const x = 20 + i * 22 + r * 8, y = gy + 20 + r * 26; const sick = i < 4; K.line(ctx, [[x, y], [x, y - (sick ? 10 : 18)]], sick ? '#a3a33a' : '#16a34a', 3); }
      const sx = W * 0.62; for (let i = 0; i < 8; i++) { const ph = (t * 0.6 + i / 8) % 1; U.dot(ctx, sx + Math.sin(i * 3) * 30, lerp(gy - 20, gy + 40, ph), 3, '#f8fafc'); }
      K.person(ctx, sx - 40, gy, 1, { shirt: '#0f766e', arm: 2.2 });
      const tube = (x, ph, label) => { K.rr(ctx, x - 8, 20, 16, 60, 8, U.mix('#ef4444', '#22c55e', clamp((ph - 3) / 5, 0, 1))); K.pill(ctx, label + ' pH ' + ph, x, 94, { size: 10 }); };
      tube(W - 110, v.a, 'field A'); tube(W - 40, v.b, 'field B');
      K.pill(ctx, 'adding lime', sx, gy - 82, { size: 10, bg: '#f8fafc' });
    },
    facts: (v) => ({ given: [['Field A soil', 'pH ' + v.a], ['Field B soil', 'pH ' + v.b]], formula: `10^(${v.b} − ${v.a})`, label: 'Times more H⁺ in field A', answer: Math.pow(10, v.b - v.a), unit: '×', q: `A soil test shows field A has pH ${v.a} and field B has pH ${v.b}. How many times more hydrogen ions does field A’s soil have?`, steps: [`Difference = ${v.b} − ${v.a} = ${f(v.b - v.a, 3)}`, `Ratio = 10^${f(v.b - v.a, 3)}`, `= ${f(Math.pow(10, v.b - v.a), 4)} times`], tol: 0.01 }),
  };
  ST.bayes = {
    ex: { pr: 2, se: 95, sp: 90 }, rand: () => ({ pr: P([1, 2, 5, 10, 20, 30]), se: P([90, 95, 98]), sp: P([85, 90, 95, 98]) }),
    draw(ctx, W, H, v, t) {
      ctx.fillStyle = '#f0fdfa'; ctx.fillRect(0, 0, W, H);
      K.house(ctx, 70, H * 0.45, 1.3, '#ffffff', '#0f766e'); K.rr(ctx, 62, H * 0.45 - 66, 16, 16, 2, '#ef4444', null); K.text(ctx, '+', 70, H * 0.45 - 58, { size: 14, weight: 800, color: '#fff', align: 'center' });
      K.rr(ctx, 40, H * 0.62, 70, 22, 4, '#ffffff'); K.line(ctx, [[66, H * 0.62 + 3], [66, H * 0.62 + 19]], '#dc2626', 2.5); K.line(ctx, [[84, H * 0.62 + 3], [84, H * 0.62 + 19]], '#dc2626', 2.5); K.text(ctx, 'positive test', 75, H * 0.62 + 36, { size: 10, align: 'center' });
      const N = 100, cols = 10, cell = Math.min((W - 170) / cols, (H - 30) / 10), gx = 150, gy = 15;
      const D = Math.round(N * v.pr / 100) || 1, TP = Math.max(1, Math.round(D * v.se / 100)), FP = Math.round((N - D) * (1 - v.sp / 100));
      const show = Math.floor((t * 20) % (N + 30));
      for (let i = 0; i < Math.min(show, N); i++) { const x = gx + (i % cols) * cell + cell / 2, y = gy + Math.floor(i / cols) * cell + cell / 2; const c = i < TP ? '#dc2626' : i < D ? '#f59e0b' : i < D + FP ? '#fb923c' : '#cbd5e1'; K.circle(ctx, x, y - 3, cell * 0.16, c, null); K.rr(ctx, x - cell * 0.15, y, cell * 0.3, cell * 0.28, 3, c, null); }
      K.pill(ctx, 'red = sick & positive · orange = healthy but positive', W - 8, H - 12, { size: 9, align: 'right' });
    },
    facts: (v) => { const a = (v.se / 100) * (v.pr / 100), b = (1 - v.sp / 100) * (1 - v.pr / 100), post = (100 * a) / (a + b); return { given: [['Patients who have malaria', v.pr + ' %'], ['Test sensitivity', v.se + ' %'], ['Test specificity', v.sp + ' %']], formula: `${f(a, 4)} ÷ (${f(a, 4)} + ${f(b, 4)})`, label: 'Chance of malaria if positive', answer: post, unit: '%', q: `At a health centre, ${v.pr} % of feverish patients really have malaria (illustrative). A rapid test has sensitivity ${v.se} % and specificity ${v.sp} %. A patient tests positive. What is the chance (in %) they have malaria?`, steps: [`P(+ and sick) = ${v.se / 100} × ${v.pr / 100} = ${f(a, 4)}`, `P(+ and healthy) = ${f(1 - v.sp / 100, 3)} × ${f(1 - v.pr / 100, 3)} = ${f(b, 4)}`, `P(sick | +) = ${f(a, 4)} ÷ ${f(a + b, 4)} = ${post.toFixed(1)} %`], tol: 0.02 }; },
  };
  ST.regression = {
    ex: { m: 0.0025, b: 0.6, x: 1000 }, rand: () => ({ m: P([0.002, 0.0025, 0.003]), b: P([0.4, 0.6, 0.8, 1]), x: R(500, 1400, 50) }),
    draw(ctx, W, H, v, t) {
      const gy = K.bg(ctx, W, H, { ground: '#a16207', hill: '#7cbf5c' });
      K.cloud(ctx, 60, 30, 1.2); for (let i = 0; i < 12; i++) { const ph = (t + i / 12) % 1; K.drop(ctx, 50 + (i % 6) * 12, lerp(50, gy - 10, ph), 2.5); }
      const yld = v.m * v.x + v.b, n = Math.round(yld * 3);
      for (let i = 0; i < 12; i++) { const x = W * 0.38 + i * 18, h = 30 + yld * 9; K.line(ctx, [[x, gy], [x, gy - h]], '#16a34a', 3); if (i < n) K.rr(ctx, x - 4, gy - h * 0.7, 8, 16, 4, '#facc15', '#a16207', 1); }
      K.pill(ctx, v.x + ' mm of rain', 120, 22, { size: 11, align: 'left', bg: '#dbeafe' }); K.pill(ctx, 'ŷ = ' + v.m + 'x + ' + v.b, W - 16, 22, { size: 11, align: 'right', bg: '#fef3c7' });
      K.pill(ctx, 'expected yield = ?', W * 0.6, H - 16, { size: 11 });
    },
    facts: (v) => ({ given: [['Best-fit line', 'ŷ = ' + v.m + 'x + ' + v.b], ['Season rainfall x', v.x + ' mm']], formula: `ŷ = ${v.m} × ${v.x} + ${v.b}`, label: 'Expected maize yield', answer: v.m * v.x + v.b, unit: 't/ha', q: `From past seasons (illustrative data), an agronomist found yield ŷ = ${v.m}x + ${v.b}, with x the rainfall in mm. What yield does the line predict for ${v.x} mm of rain?`, steps: ['ŷ = mx + b', `= ${v.m} × ${v.x} + ${v.b}`, `= ${f(v.m * v.x + v.b, 4)} t/ha`] }),
  };
  ST.derivative = {
    ex: { a: 1.5, t: 6 }, rand: () => ({ a: P([0.5, 1, 1.5, 2]), t: R(2, 10, 1) }),
    draw(ctx, W, H, v, t) {
      const gy = K.bg(ctx, W, H); ctx.fillStyle = '#4b5563'; ctx.fillRect(0, gy + 6, W, 20);
      const tt = (t % (v.t + 1)), tau = Math.min(tt, v.t), s = v.a * tau * tau, sMax = v.a * v.t * v.t, bx = lerp(40, W - 160, s / sMax);
      K.bus(ctx, bx, gy + 22, 0.8, '#0ea5e9', t);
      const dx = W - 70, dy = 60, rr = 40; ctx.fillStyle = '#111827'; ctx.beginPath(); ctx.arc(dx, dy, rr, Math.PI, 0); ctx.fill();
      const sp = 2 * v.a * tau, a = Math.PI + Math.PI * clamp(sp / 40, 0, 1); K.line(ctx, [[dx, dy], [dx + Math.cos(a) * rr * 0.85, dy + Math.sin(a) * rr * 0.85]], '#ef4444', 3);
      K.text(ctx, f(sp) + ' m/s', dx, dy + 14, { size: 12, align: 'center' });
      K.pill(ctx, 's(t) = ' + v.a + 't²', 16, 22, { size: 11, align: 'left', bg: '#e0f2fe' }); K.pill(ctx, 't = ' + tau.toFixed(1) + ' s', 16, 48, { size: 11, align: 'left' });
    },
    facts: (v) => ({ given: [['Distance', 's(t) = ' + v.a + 't² metres'], ['Moment', 't = ' + v.t + ' s']], formula: `s′(t) = ${2 * v.a}t = ${2 * v.a} × ${v.t}`, label: 'Speedometer reading', answer: 2 * v.a * v.t, unit: 'm/s', q: `A bus pulling away from a stop has travelled s(t) = ${v.a}t² metres after t seconds. What does its speedometer show at t = ${v.t} s?`, steps: ['speed = s′(t)', `s′(t) = 2 × ${v.a} × t = ${2 * v.a}t`, `s′(${v.t}) = ${2 * v.a * v.t} m/s`], tol: 0 }),
  };

  /* ================= S6 ================= */
  const MET = [['caesium', 2.1], ['potassium', 2.3], ['sodium', 2.28], ['calcium', 2.9]];
  ST.photoelectric = {
    ex: { wl: 400, k: 0 }, rand: () => ({ wl: R(250, 480, 10), k: R(0, 3, 1) }),
    draw(ctx, W, H, v, t) {
      const gy = K.bg(ctx, W, H, { sky: '#1e293b', sky2: '#475569', ground: '#374151', hill: '#334155' });
      const lx = W * 0.6; K.line(ctx, [[lx, gy], [lx, 50], [lx + 40, 50]], '#9ca3af', 5);
      const on = Math.sin(t * 0.8) > 0; K.bulb(ctx, lx + 44, 62, 9, on ? 0 : 1);
      K.rr(ctx, lx - 16, 80, 20, 14, 3, '#e5e7eb'); K.text(ctx, 'sensor', lx - 6, 104, { size: 9, color: '#e5e7eb', align: 'center' });
      if (on) { K.sun(ctx, 50, 40, 14, t); for (let i = 0; i < 5; i++) { const k = (t * 0.9 + i / 5) % 1; U.dot(ctx, lerp(64, lx - 18, k), lerp(46, 86, k), 3, '#a78bfa'); } for (let i = 0; i < 4; i++) { const k = (t * 1.5 + i / 4) % 1; U.dot(ctx, lx - 4 + k * 14, 86 - k * 20, 2.5, '#60a5fa'); } }
      K.house(ctx, W * 0.25, gy + 2, 1); K.person(ctx, W * 0.85, gy, 0.9, { shirt: '#f97316' });
      K.pill(ctx, on ? 'daylight frees electrons → lamp stays off' : 'dark → lamp switches on', W / 2, H - 16, { size: 10 });
      K.pill(ctx, v.wl + ' nm light on ' + MET[v.k][0], W - 10, 22, { size: 10, align: 'right' });
    },
    facts: (v) => { const E = 1240 / v.wl, KE = E - MET[v.k][1]; return { given: [['Light wavelength', v.wl + ' nm'], ['Photon energy', '1240 ÷ ' + v.wl + ' = ' + E.toFixed(2) + ' eV'], ['Work function of ' + MET[v.k][0], MET[v.k][1] + ' eV']], formula: `KE = ${E.toFixed(3)} − ${MET[v.k][1]}`, label: 'Fastest electron energy', answer: KE, unit: 'eV', q: `A street-light sensor uses ${MET[v.k][0]} (work function ${MET[v.k][1]} eV). Light of wavelength ${v.wl} nm falls on it. What is the maximum kinetic energy of the freed electrons? (E in eV = 1240 ÷ λ in nm)`, steps: [`E = 1240 ÷ ${v.wl} = ${E.toFixed(3)} eV`, `KE = ${E.toFixed(3)} − ${MET[v.k][1]}`, `= ${KE.toFixed(3)} eV`], tol: 0.02, abs: 0.02 }; },
  };
  ST['half-life'] = {
    ex: { pc: 25 }, rand: () => ({ pc: P([50, 25, 12.5, 6.25]) }),
    draw(ctx, W, H, v, t) {
      const gy = K.bg(ctx, W, H, { ground: '#d6b98c', hill: '#c8a774' });
      K.person(ctx, 60, gy, 1, { shirt: '#a16207', arm: 1.4 }); K.rr(ctx, 74, gy - 46, 40, 10, 4, '#78350f');
      K.pill(ctx, 'old wooden tool', 94, gy - 62, { size: 10 });
      const hx = W * 0.55, hy = H * 0.42; K.poly(ctx, [[hx - 26, hy - 50], [hx + 26, hy - 50], [hx, hy], [hx + 26, hy + 50], [hx - 26, hy + 50], [hx, hy]], '#fef3c7');
      const k = (t * 0.25) % 1; K.poly(ctx, [[hx - 26 * (1 - k), hy - 50 * (1 - k)], [hx + 26 * (1 - k), hy - 50 * (1 - k)], [hx, hy]], '#f59e0b', null); K.poly(ctx, [[hx, hy + 50 - 50 * k], [hx + 26 * k, hy + 50], [hx - 26 * k, hy + 50]], '#f59e0b', null);
      const n = Math.round(v.pc / 6.25); for (let i = 0; i < 16; i++) K.circle(ctx, W - 130 + (i % 4) * 26, 30 + Math.floor(i / 4) * 26, 9, i < n ? '#16a34a' : '#e5e7eb');
      K.pill(ctx, v.pc + ' % carbon-14 left', W - 90, 140, { size: 11, bg: '#dcfce7' }); K.pill(ctx, 'half-life 5 730 years', hx, H - 16, { size: 10 });
    },
    facts: (v) => { const k = Math.log2(100 / v.pc); return { given: [['Carbon-14 remaining', v.pc + ' %'], ['Half-life', '5 730 years']], formula: `${f(k)} half-lives × 5 730`, label: 'Age of the tool', answer: k * 5730, unit: 'years', q: `An old wooden tool has ${v.pc} % of its original carbon-14 left. Carbon-14 has a half-life of 5 730 years. How old is the tool?`, steps: [`100 % → ${[50, 25, 12.5, 6.25].filter((x) => x >= v.pc).join(' % → ')} %`, `that is ${f(k)} half-lives`, `age = ${f(k)} × 5 730 = ${money(k * 5730)} years`], tol: 0.005 }; },
  };
  ST.arrhenius = {
    ex: { Ea: 50, T1: 4, T2: 30 }, rand: () => ({ Ea: P([40, 50, 60]), T1: P([2, 4, 6, 8]), T2: P([20, 25, 30, 35]) }),
    draw(ctx, W, H, v, t) {
      K.room(ctx, W, H, { wall: '#eff6ff' });
      const gy = H * 0.78; K.rr(ctx, 30, gy - 130, 90, 130, 8, '#e0f2fe'); K.line(ctx, [[30, gy - 70], [120, gy - 70]], '#94a3b8', 2);
      const can = (x, y, hot) => { K.rr(ctx, x - 16, y - 40, 32, 40, 6, '#e5e7eb'); K.rr(ctx, x - 8, y - 48, 16, 9, 3, '#9ca3af'); const n = hot ? 12 : 2; for (let i = 0; i < n; i++) { const r = U.seeded(i + (hot ? 50 : 5)); const bx = x - 30 + r() * 60 + Math.sin(t * 3 + i) * 3, by = y - 44 - r() * 40; K.circle(ctx, bx, by, 3, '#84cc16', '#3f6212', 1); } };
      can(75, gy - 76, false); K.pill(ctx, v.T1 + ' °C cooler', 75, gy - 142, { size: 10, bg: '#dbeafe' });
      K.sun(ctx, W - 50, 40, 14, t); K.rr(ctx, W * 0.5, gy - 40, W * 0.4, 40, 4, '#a16207'); can(W * 0.7, gy - 40, true); K.pill(ctx, v.T2 + ' °C room', W * 0.7, gy - 110, { size: 10, bg: '#fee2e2' });
      K.pill(ctx, 'bacteria react faster when warm', W / 2, 20, { size: 10 });
    },
    facts: (v) => { const r = Math.exp(((v.Ea * 1000) / 8.314) * (1 / (v.T1 + 273) - 1 / (v.T2 + 273))); return { given: [['Activation energy', v.Ea + ' kJ/mol (illustrative)'], ['Cooler', v.T1 + ' °C = ' + (v.T1 + 273) + ' K'], ['Room', v.T2 + ' °C = ' + (v.T2 + 273) + ' K']], formula: `e^[(${v.Ea * 1000}/8.314)(1/${v.T1 + 273} − 1/${v.T2 + 273})]`, label: 'Times faster in the room', answer: r, unit: '×', q: `Milk-spoiling reactions have an illustrative activation energy of ${v.Ea} kJ/mol. How many times faster do they run in a room at ${v.T2} °C than in a cooler at ${v.T1} °C?`, steps: ['k₂ ÷ k₁ = e^[(Eₐ/R)(1/T₁ − 1/T₂)]', `exponent = ${f(((v.Ea * 1000) / 8.314) * (1 / (v.T1 + 273) - 1 / (v.T2 + 273)), 4)}`, `ratio = ${f(r, 4)}`], tol: 0.03 }; },
  };
  ST['gradient-descent'] = {
    ex: { th: -4, a: 0.1 }, rand: () => ({ th: R(-4, 10, 1), a: P([0.05, 0.1, 0.2, 0.25, 0.3]) }),
    draw(ctx, W, H, v, t) {
      ctx.fillStyle = '#e0f2fe'; ctx.fillRect(0, 0, W, H);
      const X = (x) => 30 + ((x + 6) / 18) * (W - 60), Y = (x) => 50 + (1 - Math.min(1, ((x - 3) ** 2) / 81)) * (H - 90); // valley with its lowest point at θ = 3
      ctx.fillStyle = '#86efac'; ctx.beginPath(); ctx.moveTo(0, H); for (let x = -6; x <= 12; x += 0.2) ctx.lineTo(X(x), Y(x)); ctx.lineTo(W, H); ctx.fill();
      K.line(ctx, Array.from({ length: 91 }, (_, i) => { const x = -6 + i * 0.2; return [X(x), Y(x)]; }), '#15803d', 3);
      ctx.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 6; i++) { const fx = ((t * 25 + i * 90) % (W + 100)) - 50; ctx.beginPath(); ctx.ellipse(fx, 60 + (i % 3) * 25, 50, 12, 0, 0, 7); ctx.fill(); }
      let x = v.th; const steps = [x]; for (let i = 0; i < 6; i++) { x = x - v.a * 2 * (x - 3); steps.push(x); }
      const k = Math.min(steps.length - 1, Math.floor((t * 0.8) % (steps.length + 2))); const hx = steps[k];
      steps.slice(0, k + 1).forEach((s) => U.dot(ctx, X(s), Y(s), 3, '#1e3a8a'));
      K.person(ctx, X(hx), Y(hx), 0.6, { shirt: '#ef4444' }); K.line(ctx, [[X(3), Y(3)], [X(3), Y(3) - 26]], INK, 2); K.poly(ctx, [[X(3), Y(3) - 26], [X(3) + 14, Y(3) - 21], [X(3), Y(3) - 16]], '#facc15');
      K.pill(ctx, 'step ' + k + ': θ = ' + hx.toFixed(2), 16, 22, { size: 11, align: 'left' }); K.pill(ctx, 'feel the slope, step downhill', W - 16, 22, { size: 10, align: 'right', bg: '#fef3c7' });
    },
    facts: (v) => { const g = 2 * (v.th - 3), x1 = v.th - v.a * g; return { given: [['Current guess θ', v.th], ['Learning rate α', v.a], ['Slope dJ/dθ', '2(θ − 3) = ' + g]], formula: `θ = ${v.th} − ${v.a} × ${g}`, label: 'Next guess', answer: x1, unit: '', q: `Like a hiker in fog stepping downhill, an AI model at θ = ${v.th} measures the slope of its error J = (θ − 3)² + 1, which is 2(θ − 3). With learning rate ${v.a}, where does its next step land?`, steps: [`slope = 2(${v.th} − 3) = ${g}`, `θ_new = ${v.th} − ${v.a} × ${g}`, `= ${+x1.toFixed(4)}`], tol: 0.005, abs: 0.01 }; },
  };
  ST.neuron = {
    ex: { x1: 6, x2: 4, w1: 0.6, w2: 0.6, b: -5 }, rand: () => ({ x1: R(1, 10, 1), x2: R(0, 8, 1), w1: P([0.5, 0.6, 0.8]), w2: P([0.4, 0.6, 0.7]), b: P([-6, -5, -4]) }),
    draw(ctx, W, H, v, t) {
      ctx.fillStyle = '#f5f3ff'; ctx.fillRect(0, 0, W, H);
      K.person(ctx, 50, H * 0.8, 1.1, { shirt: '#2563eb', arm: 1.3 }); K.rr(ctx, 60, H * 0.8 - 50, 26, 18, 2, '#fde68a');
      K.pill(ctx, v.x1 + ' h study', 110, H * 0.3, { size: 11, align: 'left' }); K.pill(ctx, v.x2 + ' practice tests', 110, H * 0.6, { size: 11, align: 'left' });
      const nx = W * 0.62, ny = H * 0.45; K.circle(ctx, nx, ny, 30, '#c4b5fd'); K.text(ctx, 'σ', nx, ny, { size: 22, align: 'center' });
      [[H * 0.3, 'w₁ ' + v.w1], [H * 0.6, 'w₂ ' + v.w2]].forEach(([y, l]) => { K.line(ctx, [[210, y], [nx - 30, ny]], '#7c3aed', 2); const k = (t * 0.8) % 1; U.dot(ctx, lerp(210, nx - 30, k), lerp(y, ny, k), 4, '#facc15'); K.text(ctx, l, (210 + nx) / 2, (y + ny) / 2 - 10, { size: 10, color: '#6d28d9' }); });
      const p = 1 / (1 + Math.exp(-(v.w1 * v.x1 + v.w2 * v.x2 + v.b)));
      K.line(ctx, [[nx + 30, ny], [W - 70, ny]], '#7c3aed', 2);
      const gx = W - 44, gr = 30; ctx.fillStyle = '#e5e7eb'; ctx.beginPath(); ctx.arc(gx, ny + 10, gr, Math.PI, 0); ctx.fill(); ctx.fillStyle = p >= 0.5 ? '#22c55e' : '#f87171'; ctx.beginPath(); ctx.moveTo(gx, ny + 10); ctx.arc(gx, ny + 10, gr, Math.PI, Math.PI + Math.PI * p); ctx.fill();
      K.text(ctx, 'pass?', gx, ny + 26, { size: 10, align: 'center' }); K.pill(ctx, 'bias ' + v.b, nx, ny + 50, { size: 10 });
    },
    facts: (v) => { const z = v.w1 * v.x1 + v.w2 * v.x2 + v.b, p = 1 / (1 + Math.exp(-z)); return { given: [['Inputs', v.x1 + ' h study, ' + v.x2 + ' tests'], ['Weights', v.w1 + ' and ' + v.w2], ['Bias', v.b]], formula: `σ(${v.w1}×${v.x1} + ${v.w2}×${v.x2} + (${v.b}))`, label: 'Predicted chance of passing', answer: p, unit: '', q: `An early-warning neuron (illustrative) uses w₁ = ${v.w1} for study hours, w₂ = ${v.w2} for practice tests and bias ${v.b}. A learner studies ${v.x1} h a week and did ${v.x2} practice tests. What probability does it give? (3 decimal places)`, steps: [`z = ${v.w1}×${v.x1} + ${v.w2}×${v.x2} + (${v.b}) = ${f(z, 4)}`, `σ(z) = 1 ÷ (1 + e^${f(-z, 4)})`, `= ${p.toFixed(3)}`], tol: 0, abs: 0.002 }; },
  };
  ST.integration = {
    ex: { k: 2, T: 10 }, rand: () => ({ k: P([1, 2, 3, 4, 5]), T: R(4, 12, 1) }),
    draw(ctx, W, H, v, t) {
      const gy = K.bg(ctx, W, H, { gy: 0.55 });
      ctx.fillStyle = '#60a5fa'; ctx.beginPath(); ctx.moveTo(0, gy - 10); ctx.bezierCurveTo(W * 0.2, gy, W * 0.3, gy + 40, W * 0.45, gy + 30); ctx.lineTo(W * 0.45, gy + 50); ctx.bezierCurveTo(W * 0.3, gy + 60, W * 0.2, gy + 20, 0, gy + 14); ctx.fill();
      const k = (t * 0.15) % 1, rx = W * 0.45, rw = W * 0.45, rh = H - gy - 14;
      K.rr(ctx, rx, gy + 4, rw, rh, 6, '#e5e7eb'); ctx.fillStyle = '#3b82f6'; ctx.fillRect(rx + 3, gy + 4 + rh * (1 - k * k), rw - 6, rh * k * k - 3);
      for (let i = 0; i < 6; i++) { const ph = (t * (0.6 + k) + i / 6) % 1; U.dot(ctx, lerp(10, rx, ph), gy + 4 + Math.sin(ph * 6) * 6, 2.5, '#ffffff'); }
      K.pill(ctx, 'flow = ' + v.k + 't m³/min', 16, 22, { size: 11, align: 'left', bg: '#dbeafe' }); K.pill(ctx, 't = ' + (k * v.T).toFixed(1) + ' min', 16, 48, { size: 11, align: 'left' });
      K.pill(ctx, 'volume collected = ?', rx + rw / 2, 24, { size: 11, bg: '#fef3c7' });
    },
    facts: (v) => ({ given: [['Flow rate', v.k + 't m³ per minute'], ['Time', '0 to ' + v.T + ' min']], formula: `∫₀^${v.T} ${v.k}t dt = ${v.k} × ${v.T}² ÷ 2`, label: 'Water collected', answer: (v.k * v.T * v.T) / 2, unit: 'm³', q: `After a storm, water flows into a reservoir at ${v.k}t m³ per minute, t minutes after the gate opens. How much water is collected in the first ${v.T} minutes?`, steps: [`V = ∫₀^${v.T} ${v.k}t dt = [${v.k}t² ÷ 2]₀^${v.T}`, `= ${v.k} × ${v.T * v.T} ÷ 2`, `= ${(v.k * v.T * v.T) / 2} m³`], tol: 0 }),
  };
})();
