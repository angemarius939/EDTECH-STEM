/* CHP Virtual Physics Lab: seven experiments with live apparatus, results table, graph and conclusion. */
(function () {
  'use strict';
  const U = CHP.util, K = CHP.toon, f = U.fmt, INK = '#1f2937';
  const rad = (d) => (d * Math.PI) / 180;
  const noise = (v, pct) => v * (1 + (Math.random() * 2 - 1) * pct);
  const r3 = (v) => +(+v).toPrecision(3);

  /* ---------------- the experiments ---------------- */
  const EXPS = [
    {
      id: 'pendulum', name: 'Simple pendulum', icon: '⟟', level: 'S2–S4', topic: 'Oscillations',
      aim: 'Find the acceleration due to gravity g by timing a pendulum of different lengths.',
      controls: [['L', 'String length', 0.1, 2, 0.05, 0.5, 'm'], ['A', 'Release angle', 2, 30, 1, 10, '°'], ['g', 'Planet', 0, 3, 1, 0, '', ['Earth (9.8)', 'Moon (1.6)', 'Mars (3.7)', 'Jupiter (24.8)']]],
      G: [9.8, 1.6, 3.7, 24.8],
      init: (p) => ({ th: rad(p.A), w: 0, t: 0, swings: 0, last: 0, Tm: 0, prev: rad(p.A) }),
      step(S, p, dt) {
        const g = this.G[p.g]; const n = 8, h = dt / n;
        for (let i = 0; i < n; i++) { S.w += (-(g / p.L) * Math.sin(S.th)) * h; S.th += S.w * h; S.t += h;
          if (S.prev > 0 && S.th <= 0 && S.w < 0) { if (S.last) S.Tm = S.t - S.last; S.last = S.t; S.swings++; } S.prev = S.th; }
      },
      draw(c, W, H, S, p) {
        K.room(c, W, H, { wall: '#eff6ff' });
        const px = W / 2, py = 30, sc = Math.min((H - 80) / 2.1, 200), L = p.L * sc;
        K.rr(c, px - 70, py - 12, 140, 12, 3, '#94a3b8', INK, 1.5);
        const bx = px + Math.sin(S.th) * L, by = py + Math.cos(S.th) * L;
        c.setLineDash([4, 4]); U.line(c, [[px, py], [px, py + L + 20]], 'rgba(31,41,55,.25)', 1); c.setLineDash([]);
        U.line(c, [[px, py], [bx, by]], INK, 2); K.circle(c, bx, by, 13, '#f59e0b', INK, 2);
        c.strokeStyle = 'rgba(220,38,38,.6)'; c.lineWidth = 1.5; c.beginPath(); c.arc(px, py, 40, Math.PI / 2 - rad(p.A), Math.PI / 2 + rad(p.A)); c.stroke();
        K.text(c, ['Earth', 'Moon', 'Mars', 'Jupiter'][p.g], 16, 20, { size: 12, align: 'left' });
        stopwatch(c, W - 70, 56, S.t);
      },
      read: (S, p) => [['Period (measured)', S.Tm || NaN, 's'], ['Swings counted', S.swings, ''], ['Time running', S.t, 's']],
      record(S, p) { const T = noise(S.Tm || 2 * Math.PI * Math.sqrt(p.L / this.G[p.g]), 0.012); return { L: p.L, T: r3(T), T2: r3(T * T) }; },
      cols: [['L', 'L (m)'], ['T', 'T (s)'], ['T2', 'T² (s²)']], gx: ['L', 'Length L (m)'], gy: ['T2', 'T² (s²)'],
      result(m) { const g = (4 * Math.PI * Math.PI) / m; return `Gradient of T² against L = <b>${f(m, 4)} s²/m</b>. Since T² = (4π²/g) L, g = 4π² ÷ gradient = <b>${f(g, 3)} m/s²</b>.`; },
      method: ['Set a length and watch the pendulum swing.', 'Wait until a full swing has been timed (Period shows a value).', 'Press “Record reading”.', 'Repeat for at least five lengths, then read g from the graph.'],
      home: 'Tie a stone or a bunch of keys to a string. Hang it from a door frame. Use a phone stopwatch to time 10 full swings and divide by 10. Measure the length with a tape or a marked stick, and repeat for 4–5 lengths.',
      safety: 'Keep swings small (under 15°) and clear the space so nobody is hit by the bob.',
    },
    {
      id: 'ohm', name: 'Ohm’s law circuit', icon: 'Ω', level: 'S1–S3', topic: 'Electricity',
      aim: 'Measure current for different voltages and find the resistance. Compare a resistor with a filament bulb.',
      controls: [['V', 'Supply voltage', 0, 12, 0.5, 6, 'V'], ['R', 'Resistor', 5, 100, 1, 20, 'Ω'], ['k', 'Component', 0, 1, 1, 0, '', ['Fixed resistor', 'Filament bulb']]],
      init: () => ({ ph: 0 }),
      I(p) { if (p.k === 0) return p.V / p.R; const R0 = p.R * 0.35; let I = p.V / R0; for (let i = 0; i < 30; i++) I = p.V / (R0 * (1 + 2.2 * Math.sqrt(Math.max(0, I * p.V) / 4))); return I; },
      step(S, p, dt) { S.ph += dt * this.I(p) * 6; },
      draw(c, W, H, S, p) {
        K.room(c, W, H, { wall: '#fefce8' });
        const x0 = W * 0.16, x1 = W * 0.84, y0 = H * 0.2, y1 = H * 0.72, I = this.I(p);
        K.rr(c, x0, y0, x1 - x0, y1 - y0, 14, null, INK, 3);
        c.fillStyle = '#fefce8'; c.fillRect(x0 + 40, y1 - 14, 50, 28);
        U.line(c, [[x0 + 52, y1 - 16], [x0 + 52, y1 + 16]], INK, 3); U.line(c, [[x0 + 74, y1 - 9], [x0 + 74, y1 + 9]], INK, 6);
        K.text(c, f(p.V) + ' V', x0 + 63, y1 + 30, { size: 12, align: 'center' });
        const cx = (x0 + x1) / 2; c.fillStyle = '#fefce8'; c.fillRect(cx - 40, y0 - 14, 80, 28);
        if (p.k === 0) { K.rr(c, cx - 34, y0 - 10, 68, 20, 4, '#fde68a', INK, 2); K.text(c, p.R + ' Ω', cx, y0, { size: 11, align: 'center' }); }
        else { const glow = Math.min(1, (I * p.V) / 6); c.fillStyle = `rgba(250,204,21,${0.15 + glow * 0.6})`; c.beginPath(); c.arc(cx, y0, 18 + glow * 22, 0, 7); c.fill(); K.circle(c, cx, y0, 16, '#fff7ed', INK, 2); U.line(c, [[cx - 8, y0 + 4], [cx - 3, y0 - 6], [cx + 3, y0 + 4], [cx + 8, y0 - 6]], glow > 0.05 ? '#f59e0b' : INK, 2); }
        meter(c, x1, (y0 + y1) / 2, 'A', f(I, 3)); meter(c, cx, y1 + 60 > H - 10 ? y1 - 50 : (y0 + y1) / 2 + 10, 'V', f(p.V, 3), true);
        const per = 2 * ((x1 - x0) + (y1 - y0));
        for (let i = 0; i < 26; i++) { const d = ((i / 26 + S.ph * 0.02) % 1) * per; dotOnRect(c, x0, y0, x1, y1, d, '#2563eb'); }
      },
      read(S, p) { const I = this.I(p); return [['Current', I, 'A'], ['Voltage', p.V, 'V'], ['V ÷ I', I > 0 ? p.V / I : NaN, 'Ω']]; },
      record(S, p) { const I = noise(this.I(p), 0.01); return { V: p.V, I: r3(I) }; },
      cols: [['V', 'V (V)'], ['I', 'I (A)']], gx: ['I', 'Current I (A)'], gy: ['V', 'Voltage V (V)'],
      result(m, b, rows, p) { return `Gradient of V against I = <b>${f(m, 3)} Ω</b>, which is the resistance. ${p.k === 1 ? 'For the bulb the points curve upwards: the hot filament’s resistance rises, so it is <b>non-ohmic</b>.' : 'A straight line through the origin shows the resistor obeys <b>Ohm’s law</b>.'}`; },
      method: ['Choose a component.', 'Set a voltage and read the ammeter.', 'Press “Record reading”.', 'Repeat for at least six voltages from 0 to 12 V.'],
      home: 'With a torch battery, a small torch bulb and some wire, count how bright the bulb is with one, two and three cells in series. A cheap multimeter (about 3 000 RWF) lets you read real volts and amps.',
      safety: 'Never experiment with mains (230 V) electricity. Use only low-voltage batteries, and disconnect if wires get hot.',
    },
    {
      id: 'spring', name: 'Stretching a spring', icon: '⌇', level: 'S1–S3', topic: 'Forces',
      aim: 'Hang masses on a spring, measure the extension and find the spring constant k. Discover the elastic limit.',
      controls: [['m', 'Mass hung', 0, 1000, 50, 200, 'g'], ['k', 'Spring', 0, 2, 1, 0, '', ['Soft spring (20 N/m)', 'Medium (50 N/m)', 'Stiff (120 N/m)']]],
      KS: [20, 50, 120], LIM: [6, 15, 36],
      init: () => ({ y: 0, v: 0, perm: [0, 0, 0] }),
      eq(S, p) { const k = this.KS[p.k], F = (p.m / 1000) * 9.8, lim = this.LIM[p.k]; if (F > lim) S.perm[p.k] = Math.max(S.perm[p.k], (F - lim) / k * 0.6); return F / k + S.perm[p.k] + (F > lim ? ((F - lim) / k) * 0.8 : 0); },
      step(S, p, dt) { const e = this.eq(S, p), k = 40; S.v += (-(S.y - e) * k - S.v * 3) * dt; S.y += S.v * dt; },
      draw(c, W, H, S, p) {
        K.room(c, W, H, { wall: '#f0fdf4' });
        const x = W * 0.42, top = 26, sc = Math.min(500, (H - 140) / 0.5), L0 = 80, len = L0 + S.y * sc;
        K.rr(c, x - 60, top - 12, 120, 12, 3, '#94a3b8', INK, 1.5);
        const coils = 16, pts = []; for (let i = 0; i <= coils * 2; i++) pts.push([x + (i === 0 || i === coils * 2 ? 0 : i % 2 ? 12 : -12), top + (i / (coils * 2)) * len]); U.line(c, pts, '#475569', 2);
        if (p.m > 0) { const n = p.m / 50; K.rr(c, x - 18, top + len, 36, 10 + n * 4, 3, '#64748b', INK, 2); K.text(c, p.m + ' g', x, top + len + 6 + n * 2, { size: 10, align: 'center', color: '#fff' }); } else U.dot(c, x, top + len, 4, INK);
        const rx = W * 0.68; K.rr(c, rx, top, 24, H - top - 20, 3, '#fef3c7', INK, 1.5);
        for (let cm = 0; cm * sc / 100 < H - top - 30; cm += 2) { const yy = top + L0 + (cm * sc) / 100; if (yy > H - 22) break; U.line(c, [[rx, yy], [rx + (cm % 10 ? 8 : 14), yy]], INK, 1); if (cm % 10 === 0) K.text(c, cm + '', rx + 30, yy, { size: 9, align: 'left' }); }
        U.line(c, [[x + 18, top + len], [rx, top + len]], '#dc2626', 1.5, [4, 3]);
        if (S.perm[p.k] > 0.001) K.pill(c, 'Elastic limit passed! The spring is permanently stretched.', W / 2, H - 14, { size: 11, bg: '#fee2e2' });
      },
      read(S, p) { return [['Force (weight)', (p.m / 1000) * 9.8, 'N'], ['Extension', S.y * 100, 'cm']]; },
      record(S, p) { return { F: r3((p.m / 1000) * 9.8), x: r3(noise(this.eq(S, p) * 100, 0.015)) }; },
      cols: [['F', 'F (N)'], ['x', 'x (cm)']], gx: ['x', 'Extension x (cm)'], gy: ['F', 'Force F (N)'],
      result(m) { return `Gradient of F against x = <b>${f(m, 3)} N/cm</b>, so the spring constant k = <b>${f(m * 100, 3)} N/m</b>. If the last points bend away from the line, the spring has passed its elastic limit.`; },
      method: ['Start with no mass and note the zero.', 'Add 50 g at a time, wait for the spring to settle, then record.', 'Keep going until the line bends (elastic limit).', 'Use the straight part of the graph to find k.'],
      home: 'Hang a rubber band or the spring from a clothes peg on a nail. Use bags of sugar, water bottles (1 L = 1 kg) or sachets as masses and a ruler taped to the wall to measure the stretch.',
      safety: 'Wear eye protection if a spring or band might snap, and keep feet clear of falling masses.',
    },
    {
      id: 'refraction', name: 'Refraction of light', icon: '◢', level: 'S2–S4', topic: 'Light',
      aim: 'Shine a ray into a block, measure the angle of refraction and find the refractive index. See total internal reflection.',
      controls: [['i', 'Angle of incidence', 0, 89, 1, 40, '°'], ['n', 'Material', 0, 3, 1, 0, '', ['Glass (1.50)', 'Water (1.33)', 'Perspex (1.49)', 'Diamond (2.42)']], ['d', 'Direction', 0, 1, 1, 0, '', ['Air → material', 'Material → air']]],
      N: [1.5, 1.33, 1.49, 2.42],
      init: () => ({ t: 0 }), step(S, p, dt) { S.t += dt; },
      calc(p) { const n = this.N[p.n], n1 = p.d ? n : 1, n2 = p.d ? 1 : n, s = (n1 / n2) * Math.sin(rad(p.i)); return { n, tir: s > 1, r: s > 1 ? NaN : (Math.asin(s) * 180) / Math.PI, crit: (Math.asin(1 / n) * 180) / Math.PI }; },
      draw(c, W, H, S, p) {
        c.fillStyle = '#0f172a'; c.fillRect(0, 0, W, H);
        const cy = H / 2, cx = W / 2, R = Math.min(W, H) * 0.42, k = this.calc(p);
        c.fillStyle = p.d ? 'rgba(125,211,252,.0)' : 'rgba(125,211,252,.0)';
        c.fillStyle = 'rgba(125,211,252,.18)'; if (p.d) c.fillRect(0, 0, W, cy); else c.fillRect(0, cy, W, H - cy);
        U.line(c, [[0, cy], [W, cy]], 'rgba(255,255,255,.6)', 1.5); c.setLineDash([5, 5]); U.line(c, [[cx, cy - R], [cx, cy + R]], 'rgba(255,255,255,.4)', 1); c.setLineDash([]);
        const a = rad(p.i), sx = cx - Math.sin(a) * R, sy = cy - Math.cos(a) * R, pulse = 0.7 + 0.3 * Math.sin(S.t * 6);
        beam(c, sx, sy, cx, cy, `rgba(248,113,113,${pulse})`, S.t);
        if (!k.tir) { const b = rad(k.r); beam(c, cx, cy, cx + Math.sin(b) * R, cy + Math.cos(b) * R, `rgba(248,113,113,${pulse})`, S.t);
          beam(c, cx, cy, cx + Math.sin(a) * R * 0.8, cy - Math.cos(a) * R * 0.8, 'rgba(248,113,113,.25)', S.t); }
        else beam(c, cx, cy, cx + Math.sin(a) * R, cy - Math.cos(a) * R, `rgba(248,113,113,${pulse})`, S.t);
        c.strokeStyle = '#fbbf24'; c.lineWidth = 1.5; c.beginPath(); c.arc(cx, cy, 34, -Math.PI / 2 - a, -Math.PI / 2); c.stroke();
        K.text(c, 'i = ' + p.i + '°', cx - 50, cy - 46, { size: 12, color: '#fbbf24', align: 'right' });
        if (!k.tir) { c.strokeStyle = '#34d399'; c.beginPath(); c.arc(cx, cy, 34, Math.PI / 2 - rad(k.r), Math.PI / 2); c.stroke(); K.text(c, 'r = ' + f(k.r, 3) + '°', cx + 50, cy + 50, { size: 12, color: '#34d399', align: 'left' }); }
        else K.pill(c, 'Total internal reflection! (critical angle ' + f(k.crit, 3) + '°)', cx, H - 18, { size: 11, bg: '#fef3c7' });
        K.text(c, p.d ? 'material' : 'air', 14, cy - 14, { size: 11, color: '#e2e8f0', align: 'left' }); K.text(c, p.d ? 'air' : 'material', 14, cy + 16, { size: 11, color: '#e2e8f0', align: 'left' });
      },
      read(S, p) { const k = this.calc(p); return [['Angle of refraction', k.r, '°'], ['sin i', Math.sin(rad(p.i)), ''], ['sin r', k.tir ? NaN : Math.sin(rad(k.r)), '']]; },
      record(S, p) { const k = this.calc(p); if (k.tir) return null; const r = noise(k.r || 0.0001, 0.015); return { i: p.i, r: r3(r), si: r3(Math.sin(rad(p.i))), sr: r3(Math.sin(rad(r))) }; },
      cols: [['i', 'i (°)'], ['r', 'r (°)'], ['si', 'sin i'], ['sr', 'sin r']], gx: ['sr', 'sin r'], gy: ['si', 'sin i'],
      result(m, b, rows, p) { return p.d ? `Gradient = <b>${f(m, 3)}</b>. Going from material to air the gradient is 1/n, so n = <b>${f(1 / m, 3)}</b>.` : `Gradient of sin i against sin r = <b>${f(m, 3)}</b>. By Snell’s law this is the refractive index n of the material.`; },
      method: ['Choose a material, Air → material.', 'Set an angle of incidence and read r.', 'Record for 6 angles between 10° and 80°.', 'Then switch to Material → air and find the critical angle.'],
      home: 'Put a pencil in a clear glass of water and look from the side: it seems bent at the surface. Or shine a phone torch through a glass of water in a dark room onto paper and trace the beam.',
      safety: 'Never shine a laser pointer into anyone’s eyes, and never look directly at the Sun.',
    },
    {
      id: 'heating', name: 'Heating water', icon: '♨', level: 'S2–S5', topic: 'Thermal physics',
      aim: 'Heat water with an electric heater, record temperature over time and find the specific heat capacity.',
      controls: [['P', 'Heater power', 100, 2000, 50, 500, 'W'], ['m', 'Mass of water', 0.1, 2, 0.05, 0.5, 'kg'], ['x', 'Time speed-up', 1, 30, 1, 10, '×']],
      init: () => ({ T: 20, t: 0 }),
      step(S, p, dt) { const d = dt * p.x; if (S.T < 100) { S.T += ((p.P - 4 * (S.T - 20)) * d) / (p.m * 4200); S.t += d; } else S.T = 100; },
      draw(c, W, H, S, p) {
        K.room(c, W, H, { wall: '#fff7ed' });
        const bx = W * 0.3, bw = W * 0.3, by = H * 0.22, bh = H * 0.55, lvl = by + bh * (1 - Math.min(0.9, 0.3 + p.m * 0.3));
        c.fillStyle = U.mix('#93c5fd', '#fca5a5', (S.T - 20) / 80); c.fillRect(bx, lvl, bw, by + bh - lvl);
        for (let i = 0; i < Math.floor((S.T - 20) / 8); i++) { const ph = (S.t * 0.4 / p.x * 3 + i * 0.37) % 1; c.strokeStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.arc(bx + 14 + ((i * 37) % (bw - 28)), by + bh - 8 - ph * (by + bh - lvl - 10), 2 + (i % 3), 0, 7); c.stroke(); }
        if (S.T > 60) for (let i = 0; i < 3; i++) { const ph = (S.t / p.x * 0.6 + i / 3) % 1; c.strokeStyle = `rgba(148,163,184,${0.6 * (1 - ph)})`; c.lineWidth = 3; c.beginPath(); c.arc(bx + bw * (0.3 + i * 0.2), lvl - ph * 50, 5 + ph * 6, 0, 7); c.stroke(); }
        c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(bx, by); c.lineTo(bx, by + bh); c.lineTo(bx + bw, by + bh); c.lineTo(bx + bw, by); c.stroke();
        U.line(c, [[bx + bw * 0.25, by - 30], [bx + bw * 0.25, by + bh - 12]], '#475569', 6); const glow = 0.5 + 0.5 * Math.sin(S.t / p.x * 8); U.line(c, [[bx + bw * 0.25, by + bh * 0.6], [bx + bw * 0.25, by + bh - 12]], `rgba(239,68,68,${0.5 + glow * 0.5})`, 6);
        const tx = bx + bw * 0.7; K.rr(c, tx, by - 40, 10, bh + 20, 5, '#fff', INK, 1.5); const tf = (S.T - 0) / 110; K.rr(c, tx + 2.5, by - 40 + (bh + 16) * (1 - tf), 5, (bh + 16) * tf, 2, '#ef4444', null);
        K.text(c, f(S.T, 3) + ' °C', tx + 18, by - 30, { size: 13, align: 'left', weight: 700 });
        stopwatch(c, W * 0.82, 60, S.t);
        if (S.T >= 99.9) K.pill(c, 'Boiling: temperature stays at 100 °C (energy now changes water to steam)', W / 2, H - 16, { size: 11, bg: '#fef3c7' });
      },
      read: (S) => [['Temperature', S.T, '°C'], ['Time', S.t, 's']],
      record: (S) => ({ t: r3(S.t), T: r3(noise(S.T, 0.003)) }),
      cols: [['t', 't (s)'], ['T', 'T (°C)']], gx: ['t', 'Time t (s)'], gy: ['T', 'Temperature T (°C)'],
      result(m, b, rows, p) { const c = p.P / (p.m * m); return `Gradient = <b>${f(m, 3)} °C/s</b>. Energy supplied per second = P, so c = P ÷ (m × gradient) = <b>${f(c, 4)} J/kg°C</b> (true value 4 200; heat lost to the air makes real results a little high).`; },
      method: ['Set the power and mass and watch the temperature rise.', 'Record the temperature every 30–60 s.', 'Stop before the water boils.', 'Use the straight part of the graph to find c.'],
      home: 'Use an electric kettle with its power rating on the label (e.g. 1 500 W). Pour in a measured volume (1 L = 1 kg), note the starting temperature with a cooking thermometer, and time how long it takes to boil.',
      safety: 'Hot water and steam burn. Keep the kettle on a stable surface, keep children away, and never touch heater elements.',
    },
    {
      id: 'waves', name: 'Waves on a rope', icon: '∿', level: 'S2–S4', topic: 'Waves',
      aim: 'Change the frequency of a wave, measure the wavelength and find the wave speed using v = f λ.',
      controls: [['fq', 'Frequency', 0.5, 6, 0.1, 2, 'Hz'], ['T', 'Rope tension', 0, 2, 1, 1, '', ['Loose (v = 2 m/s)', 'Medium (v = 4 m/s)', 'Tight (v = 6 m/s)']], ['A', 'Amplitude', 0.05, 0.4, 0.01, 0.2, 'm']],
      V: [2, 4, 6],
      init: () => ({ t: 0 }), step(S, p, dt) { S.t += dt; },
      draw(c, W, H, S, p) {
        K.bg(c, W, H, { ground: '#d9f99d' });
        const v = this.V[p.T], lam = v / p.fq, x0 = 40, x1 = W - 20, len = 6, sc = (x1 - x0) / len, cy = H * 0.45;
        const pts = []; for (let x = 0; x <= len; x += 0.02) { const on = x <= v * S.t; pts.push([x0 + x * sc, cy - (on ? Math.sin(2 * Math.PI * (p.fq * S.t - x / lam)) * p.A * sc * 0.5 : 0)]); }
        U.line(c, pts, '#b45309', 4);
        K.person(c, x0 - 8, cy + 46, 0.9, { arm: 2.2 + Math.sin(2 * Math.PI * p.fq * S.t) * 0.4, shirt: '#7c3aed' });
        K.rr(c, x1, cy - 40, 10, 80, 2, '#64748b', INK, 1.5);
        const ry = H - 34; U.line(c, [[x0, ry], [x1, ry]], INK, 2); for (let m = 0; m <= len; m += 0.5) { U.line(c, [[x0 + m * sc, ry], [x0 + m * sc, ry - (m % 1 ? 5 : 10)]], INK, 1.5); if (m % 1 === 0) K.text(c, m + ' m', x0 + m * sc, ry + 12, { size: 9, align: 'center' }); }
        if (lam < len && v * S.t > lam * 1.5) { const xa = x0 + 0.2 * sc, xb = xa + lam * sc; U.line(c, [[xa, cy - p.A * sc * 0.5 - 20], [xb, cy - p.A * sc * 0.5 - 20]], '#2563eb', 2); K.text(c, 'λ = ' + f(lam, 3) + ' m', (xa + xb) / 2, cy - p.A * sc * 0.5 - 32, { size: 12, align: 'center', color: '#1d4ed8' }); }
      },
      read(S, p) { const v = this.V[p.T]; return [['Wavelength', v / p.fq, 'm'], ['Frequency', p.fq, 'Hz'], ['Period', 1 / p.fq, 's']]; },
      record(S, p) { const v = this.V[p.T], lam = noise(v / p.fq, 0.015); return { fq: p.fq, lam: r3(lam), inv: r3(1 / p.fq) }; },
      cols: [['fq', 'f (Hz)'], ['lam', 'λ (m)'], ['inv', '1/f (s)']], gx: ['inv', '1/f (s)'], gy: ['lam', 'Wavelength λ (m)'],
      result(m) { return `Gradient of λ against 1/f = <b>${f(m, 3)} m/s</b>. Since λ = v × (1/f), this gradient is the wave speed v.`; },
      method: ['Keep the tension fixed.', 'Set a frequency and wait for the wave to fill the rope.', 'Read λ off the ruler and record.', 'Repeat for six frequencies, then change the tension and compare speeds.'],
      home: 'Tie a skipping rope or long cloth to a tree. Shake one end steadily while a friend counts shakes in 10 s (frequency) and paces out the distance between crests (wavelength). Or drop stones in still water and watch the ripples.',
      safety: 'Stand back from roads and keep the rope away from people’s faces.',
    },
    {
      id: 'freefall', name: 'Free fall', icon: '⇣', level: 'S1–S4', topic: 'Motion',
      aim: 'Drop a ball from different heights, time the fall and find g from a graph of height against time².',
      controls: [['h', 'Drop height', 0.2, 5, 0.1, 1.5, 'm'], ['air', 'Object', 0, 1, 1, 0, '', ['Steel ball (no drag)', 'Paper ball (drag)']]],
      init: () => ({ y: 0, v: 0, t: 0, done: false, wait: 0 }),
      step(S, p, dt) {
        if (S.done) { S.wait += dt; if (S.wait > 1.4) { S.y = 0; S.v = 0; S.t = 0; S.done = false; S.wait = 0; } return; }
        const n = 6, hh = dt / n; for (let i = 0; i < n; i++) { const a = 9.8 - (p.air ? 0.9 * S.v * S.v : 0); S.v += a * hh; S.y += S.v * hh; S.t += hh; if (S.y >= p.h) { S.y = p.h; S.done = true; S.last = S.t; break; } }
      },
      draw(c, W, H, S, p) {
        K.room(c, W, H, { wall: '#f5f3ff' });
        const top = 30, bot = H - 30, sc = (bot - top) / 5.2, x = W * 0.4;
        K.rr(c, x - 40, top - 12, 80, 10, 3, '#94a3b8', INK, 1.5); U.line(c, [[x - 60, top + p.h * sc + 10], [x + 60, top + p.h * sc + 10]], '#16a34a', 4);
        U.line(c, [[W * 0.65, top], [W * 0.65, bot]], INK, 2); for (let m = 0; m <= 5; m += 0.5) { const yy = top + m * sc; U.line(c, [[W * 0.65, yy], [W * 0.65 + (m % 1 ? 6 : 12), yy]], INK, 1.5); if (m % 1 === 0) K.text(c, m + ' m', W * 0.65 + 18, yy, { size: 9, align: 'left' }); }
        for (let k = 1; k <= 4; k++) { const tt = S.t - k * 0.06; if (tt > 0 && !S.done) U.dot(c, x, top + Math.min(p.h, 4.9 * tt * tt) * sc, (p.air ? 9 : 8) - k, `rgba(100,116,139,${0.25 - k * 0.05})`); }
        K.circle(c, x, top + S.y * sc, p.air ? 10 : 8, p.air ? '#f8fafc' : '#64748b', INK, 2);
        if (S.done) K.pill(c, 'Landed in ' + f(S.last, 3) + ' s', x, top + p.h * sc - 26, { size: 11, bg: '#dcfce7' });
        stopwatch(c, W * 0.85, 56, S.done ? S.last : S.t);
      },
      read: (S, p) => [['Fall time', S.last || NaN, 's'], ['Speed now', S.v, 'm/s']],
      record(S, p) { const t = noise(S.last || Math.sqrt((2 * p.h) / 9.8), 0.01); return { h: p.h, t: r3(t), t2: r3(t * t) }; },
      cols: [['h', 'h (m)'], ['t', 't (s)'], ['t2', 't² (s²)']], gx: ['t2', 't² (s²)'], gy: ['h', 'Height h (m)'],
      result(m, b, rows, p) { return `Gradient of h against t² = <b>${f(m, 3)} m/s²</b>. Since h = ½ g t², g = 2 × gradient = <b>${f(2 * m, 3)} m/s²</b>${p.air ? ' — lower than 9.8 because air resistance slows the paper ball' : ''}.`; },
      method: ['Set a height and watch the ball land.', 'Record the fall time.', 'Repeat for six heights from 0.5 m to 5 m.', 'Use the gradient to find g. Then try the paper ball.'],
      home: 'Drop a stone from a measured height (a table, a window sill on the ground floor, a wall) and film it with a phone in slow motion. Count frames to get the time. Compare a stone with a crumpled paper ball.',
      safety: 'Never drop objects where people are walking, and do not lean out of upper windows.',
    },
  ];

  /* ---------------- drawing helpers ---------------- */
  function stopwatch(c, x, y, t) { K.circle(c, x, y, 28, '#ffffff', INK, 2.5); K.rr(c, x - 5, y - 38, 10, 8, 2, INK); const a = ((t % 60) / 60) * Math.PI * 2; U.line(c, [[x, y], [x + Math.sin(a) * 22, y - Math.cos(a) * 22]], '#dc2626', 2); K.text(c, f(t, 3) + ' s', x, y + 42, { size: 11, align: 'center', weight: 700 }); }
  function meter(c, x, y, sym, val, side) { K.circle(c, x, y, 20, '#ffffff', INK, 2); K.text(c, sym, x, y - 4, { size: 13, align: 'center', weight: 700 }); K.text(c, val, x, y + 9, { size: 9, align: 'center' }); }
  function dotOnRect(c, x0, y0, x1, y1, d, col) { const w = x1 - x0, h = y1 - y0; let x, y; if (d < w) { x = x0 + d; y = y0; } else if (d < w + h) { x = x1; y = y0 + d - w; } else if (d < 2 * w + h) { x = x1 - (d - w - h); y = y1; } else { x = x0; y = y1 - (d - 2 * w - h); } U.dot(c, x, y, 3, col); }
  function beam(c, x0, y0, x1, y1, col, t) { c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); const L = Math.hypot(x1 - x0, y1 - y0); for (let k = 0; k < 3; k++) { const ph = (t * 0.8 + k / 3) % 1; U.dot(c, x0 + (x1 - x0) * ph, y0 + (y1 - y0) * ph, 3.5, 'rgba(254,226,226,.95)'); } return L; }

  function fit(rows, gx, gy) {
    const pts = rows.map((r) => [+r[gx], +r[gy]]).filter((p) => isFinite(p[0]) && isFinite(p[1]));
    const n = pts.length; if (n < 2) return null;
    let sx = 0, sy = 0, sxx = 0, sxy = 0; pts.forEach(([x, y]) => { sx += x; sy += y; sxx += x * x; sxy += x * y; });
    const d = n * sxx - sx * sx; if (Math.abs(d) < 1e-12) return null;
    const m = (n * sxy - sx * sy) / d; return { m, b: (sy - m * sx) / n, pts };
  }
  function drawGraph(c, W, H, E, rows) {
    c.clearRect(0, 0, W, H); const st = getComputedStyle(document.documentElement);
    const ink = st.getPropertyValue('--ink').trim() || INK, mut = st.getPropertyValue('--muted').trim() || '#64748b';
    const pad = { l: 46, r: 12, t: 12, b: 34 }, gx = E.gx[0], gy = E.gy[0];
    const pts = rows.map((r) => [+r[gx], +r[gy]]).filter((p) => isFinite(p[0]) && isFinite(p[1]));
    const xm = Math.max(1e-9, ...pts.map((p) => p[0]), 0) * 1.12 || 1, ym = Math.max(1e-9, ...pts.map((p) => p[1]), 0) * 1.12 || 1;
    const X = (v) => pad.l + (v / xm) * (W - pad.l - pad.r), Y = (v) => H - pad.b - (v / ym) * (H - pad.t - pad.b);
    c.strokeStyle = 'rgba(148,163,184,.35)'; c.lineWidth = 1;
    for (let i = 0; i <= 4; i++) { const yv = (ym / 4) * i, xv = (xm / 4) * i; c.beginPath(); c.moveTo(pad.l, Y(yv)); c.lineTo(W - pad.r, Y(yv)); c.stroke(); c.beginPath(); c.moveTo(X(xv), pad.t); c.lineTo(X(xv), H - pad.b); c.stroke();
      U.text(c, f(yv, 2), pad.l - 5, Y(yv), { size: 9.5, color: mut, align: 'right' }); U.text(c, f(xv, 2), X(xv), H - pad.b + 11, { size: 9.5, color: mut, align: 'center' }); }
    U.text(c, E.gx[1], (pad.l + W - pad.r) / 2, H - 6, { size: 10.5, color: ink, align: 'center' });
    c.save(); c.translate(11, (pad.t + H - pad.b) / 2); c.rotate(-Math.PI / 2); U.text(c, E.gy[1], 0, 0, { size: 10.5, color: ink, align: 'center' }); c.restore();
    const F = fit(rows, gx, gy);
    if (F && pts.length >= 2) { c.strokeStyle = '#2563eb'; c.lineWidth = 2; c.setLineDash([6, 4]); c.beginPath(); c.moveTo(X(0), Y(F.b)); c.lineTo(X(xm), Y(F.b + F.m * xm)); c.stroke(); c.setLineDash([]); }
    pts.forEach(([x, y]) => { c.strokeStyle = '#dc2626'; c.lineWidth = 2; c.beginPath(); c.moveTo(X(x) - 5, Y(y) - 5); c.lineTo(X(x) + 5, Y(y) + 5); c.moveTo(X(x) + 5, Y(y) - 5); c.lineTo(X(x) - 5, Y(y) + 5); c.stroke(); });
    if (!pts.length) U.text(c, 'Record readings to plot your graph', W / 2, H / 2, { size: 12, color: mut, align: 'center' });
  }

  /* ---------------- page ---------------- */
  let st = null;
  function render(app, wantId) {
    if (st) cancelAnimationFrame(st.raf);
    const E = EXPS.find((e) => e.id === (wantId || (st && st.id))) || EXPS[0];
    const p = {}; E.controls.forEach((q) => (p[q[0]] = q[5]));
    st = { id: E.id, E, p, S: E.init(p), rows: [], playing: true, last: 0, t: 0 };
    app.innerHTML = `
      <div class="phys" id="physlab">
        <div class="wrap crumbs"><button data-home>All formulas</button><span>/</span><span>Physics lab</span></div>
        <div class="wrap mhead"><div><div class="tag">Virtual laboratory · P6–S6 physics</div><h1>Physics lab</h1>
          <p class="inwords">Choose an experiment, change the settings, take real readings and let the lab draw your graph. Every experiment also shows how to do it at home with everyday things — no laboratory needed.</p></div>
          <div class="mnav"><a class="btn primary" href="#physprojects">Real-life projects</a><a class="btn" href="#lab">Chemistry lab</a></div></div>
        <div class="wrap expnav" role="tablist" aria-label="Experiments">${EXPS.map((e) => `<button class="expchip" role="tab" data-exp="${e.id}" aria-selected="${e.id === E.id}"><span class="expi">${e.icon}</span><b>${e.name}</b><small>${e.topic} · ${e.level}</small></button>`).join('')}</div>
        <div class="wrap physgrid">
          <section class="panel">
            <p class="aim"><b>Aim:</b> ${E.aim}</p>
            <div class="bench"><canvas id="physcv" role="img" aria-label="${E.name} apparatus"></canvas></div>
            <div class="physctl">${E.controls.map((q) => q[7] ? `<label class="pc"><span>${q[1]}</span><select data-pc="${q[0]}">${q[7].map((o, i) => `<option value="${i}" ${i === q[5] ? 'selected' : ''}>${o}</option>`).join('')}</select></label>` : `<label class="pc"><span>${q[1]} <output id="o_${q[0]}">${q[5]} ${q[6]}</output></span><input type="range" data-pc="${q[0]}" min="${q[2]}" max="${q[3]}" step="${q[4]}" value="${q[5]}"></label>`).join('')}</div>
            <div class="physbtns"><button class="btn" id="pplay">Pause</button><button class="btn" id="preset">Restart</button><button class="btn primary" id="prec">Record reading</button></div>
            <div class="meters" id="pmeters"></div>
          </section>
          <aside class="physside">
            <div class="panel"><div class="sub-h">Results table</div><div class="ptable" id="ptable"></div><div class="physbtns"><button class="btn" id="pundo">Remove last</button><button class="btn" id="pclear">Clear table</button></div></div>
            <div class="panel"><div class="sub-h">Graph</div><canvas id="pgraph" class="pgraph" role="img" aria-label="Graph of results"></canvas><div class="presult" id="presult"></div></div>
          </aside>
        </div>
        <div class="wrap physinfo">
          <div class="panel"><div class="sub-h">Method</div><ol>${E.method.map((m) => `<li>${m}</li>`).join('')}</ol></div>
          <div class="panel nolab"><div class="sub-h">No laboratory? Do it at home</div><p>${E.home}</p></div>
          <div class="panel warn"><div class="sub-h">Safety</div><p>${E.safety}</p></div>
        </div>
      </div>`;
    app.querySelector('[data-home]').addEventListener('click', () => (location.hash = '#home'));
    app.querySelectorAll('[data-exp]').forEach((b) => b.addEventListener('click', () => render(app, b.dataset.exp)));
    app.querySelectorAll('[data-pc]').forEach((el) => el.addEventListener('input', () => {
      const id = el.dataset.pc, q = E.controls.find((c) => c[0] === id); p[id] = +el.value;
      const o = document.getElementById('o_' + id); if (o) o.textContent = f(p[id]) + ' ' + q[6];
      if (['L', 'A', 'g', 'h', 'air', 'm', 'P'].includes(id) && (E.id === 'pendulum' || E.id === 'freefall' || (E.id === 'heating' && id === 'm'))) st.S = E.init(p);
    }));
    document.getElementById('pplay').addEventListener('click', (ev) => { st.playing = !st.playing; ev.target.textContent = st.playing ? 'Pause' : 'Play'; });
    document.getElementById('preset').addEventListener('click', () => { st.S = E.init(p); });
    document.getElementById('prec').addEventListener('click', () => {
      const row = E.record(st.S, p);
      if (!row) { flash('No refracted ray to measure here — this is total internal reflection.'); return; }
      st.rows.push(row); table(); flash('Reading recorded.');
    });
    document.getElementById('pundo').addEventListener('click', () => { st.rows.pop(); table(); });
    document.getElementById('pclear').addEventListener('click', () => { st.rows = []; table(); });
    const cv = document.getElementById('physcv'), gcv = document.getElementById('pgraph');
    const size = () => { [cv, gcv].forEach((c) => { const r = c.getBoundingClientRect(), d = window.devicePixelRatio || 1; c.width = Math.max(1, r.width * d); c.height = Math.max(1, r.height * d); c.getContext('2d').setTransform(d, 0, 0, d, 0, 0); c._w = r.width; c._h = r.height; }); table(); };
    function flash(msg) { const el = document.getElementById('presult'); const n = document.createElement('div'); n.className = 'pflash'; n.textContent = msg; el.prepend(n); setTimeout(() => n.remove(), 1800); }
    function table() {
      const T = document.getElementById('ptable'); if (!T) return;
      T.innerHTML = `<table><thead><tr><th>#</th>${E.cols.map((c) => `<th>${c[1]}</th>`).join('')}</tr></thead><tbody>${st.rows.map((r, i) => `<tr><td>${i + 1}</td>${E.cols.map((c) => `<td>${f(r[c[0]], 3)}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${E.cols.length + 1}" class="muted-p">No readings yet</td></tr>`}</tbody></table>`;
      if (gcv._w) drawGraph(gcv.getContext('2d'), gcv._w, gcv._h, E, st.rows);
      const F = fit(st.rows, E.gx[0], E.gy[0]);
      document.getElementById('presult').innerHTML = st.rows.length >= 3 && F ? `<p><b>Conclusion.</b> ${E.result(F.m, F.b, st.rows, p)}</p>` : `<p class="muted-p">Record at least 3 readings to get a line of best fit and a result (${st.rows.length}/3).</p>`;
    }
    size(); window.addEventListener('resize', size, { once: true });
    const loop = (ts) => {
      if (!document.getElementById('physcv')) return;
      const dt = st.last ? Math.min(0.05, (ts - st.last) / 1000) : 0; st.last = ts;
      if (st.playing) E.step.call(E, st.S, p, dt);
      const c = cv.getContext('2d'); c.clearRect(0, 0, cv._w, cv._h); c.save(); E.draw.call(E, c, cv._w, cv._h, st.S, p, ts / 1000); c.restore();
      if (Math.floor(ts / 150) !== st.mt) { st.mt = Math.floor(ts / 150); document.getElementById('pmeters').innerHTML = E.read.call(E, st.S, p).map(([l, v, u]) => `<div class="meter"><small>${l}</small><b>${isFinite(v) ? f(v, 4) : '—'} ${isFinite(v) ? u : ''}</b></div>`).join(''); }
      st.raf = requestAnimationFrame(loop);
    };
    st.raf = requestAnimationFrame(loop);
  }

  CHP.PHYSLAB = EXPS;
  CHP.PAGES = CHP.PAGES || {};
  CHP.PAGES.physlab = { title: 'Physics lab', render: (app) => render(app) };
})();
