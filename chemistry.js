/* CHP Chemistry modules */
(function () {
  'use strict';
  const U = CHP.util, f = U.fmt;
  const v = (k, s) => `<span class="v" data-v="${k}">${s || k}</span>`;
  const R = 8.314;

  /* 1. Ideal gas law */
  CHP.register({
    id: 'ideal-gas', subject: 'chemistry', topic: 'States of matter · Gases', level: 'S3–S6', keywords: 'pressure volume temperature moles tyre cylinder kinetic',
    title: 'The ideal gas law',
    formula: `${v('P')}${v('V')} = ${v('n')}${v('R')}${v('T')}`,
    summary: 'Gas pressure comes from billions of particles hitting the walls. More particles, faster particles (hotter gas) or less space all mean more hits every second, and so more pressure.',
    vars: [
      { sym: 'P', name: 'Pressure', unit: 'kPa' }, { sym: 'V', name: 'Volume', unit: 'L' }, { sym: 'n', name: 'Amount of gas', unit: 'mol' },
      { sym: 'R', name: 'Gas constant, 8.314', unit: 'J/(mol·K)' }, { sym: 'T', name: 'Absolute temperature', unit: 'K' },
    ],
    params: [
      { id: 'n', sym: 'n', label: 'Amount of gas', min: 0.5, max: 3, step: 0.1, value: 1, unit: 'mol' },
      { id: 'T', sym: 'T', label: 'Temperature', min: 150, max: 600, step: 5, value: 300, display: (x) => x + ' K (' + Math.round(x - 273) + ' °C)' },
      { id: 'V', sym: 'V', label: 'Volume', min: 5, max: 40, step: 0.5, value: 20, unit: 'L' },
    ],
    live(p) {
      const P = (p.n * R * p.T) / p.V;
      return {
        results: [['Pressure P', P, 'kPa'], ['In atmospheres', P / 101.325, 'atm'], ['Particles shown', Math.round(p.n * 30), '']],
        steps: [`P = nRT ÷ V`, `P = ${f(p.n)} × 8.314 × ${p.T} ÷ ${f(p.V)}`, `P = <b>${f(P)} kPa</b>`, '!With volume in litres, nRT/V gives kPa directly. Temperature must be in kelvin: K = °C + 273.'],
      };
    },
    init(s) { s.parts = []; s.hits = 0; s.rate = 0; },
    draw(ctx, W, H, p, s, t, dt, C) {
      const maxW = W * 0.58, bw = (p.V / 40) * maxW, bh = H * 0.68, bx = 24, by = (H - bh) / 2;
      const want = Math.round(p.n * 30), rnd = Math.random;
      while (s.parts.length < want) { const a = rnd() * 6.283; s.parts.push({ x: rnd() * bw, y: rnd() * bh, dx: Math.cos(a), dy: Math.sin(a), k: 0.6 + rnd() * 0.8, flash: 0 }); }
      s.parts.length = want;
      const speed = 75 * Math.sqrt(p.T / 300);
      const hot = U.clamp((p.T - 150) / 450, 0, 1), col = U.mix('#2f6fdb', '#e03a2f', hot);
      // container + piston
      ctx.strokeStyle = C.ink; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(bx + bw, by); ctx.lineTo(bx, by); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.stroke();
      ctx.fillStyle = C.muted; ctx.fillRect(bx + bw, by - 6, 10, bh + 12);
      ctx.fillRect(bx + bw + 10, by + bh / 2 - 4, Math.max(10, W * 0.64 - bx - bw), 8);
      let hits = 0;
      s.parts.forEach((q) => {
        q.x += q.dx * speed * q.k * dt; q.y += q.dy * speed * q.k * dt;
        if (q.x < 4) { q.x = 4; q.dx = Math.abs(q.dx); hits++; q.flash = 1; }
        if (q.x > bw - 4) { q.x = bw - 4; q.dx = -Math.abs(q.dx); hits++; q.flash = 1; }
        if (q.y < 4) { q.y = 4; q.dy = Math.abs(q.dy); hits++; q.flash = 1; }
        if (q.y > bh - 4) { q.y = bh - 4; q.dy = -Math.abs(q.dy); hits++; q.flash = 1; }
        q.flash = Math.max(0, q.flash - dt * 4);
        U.dot(ctx, bx + q.x, by + q.y, 4 + q.flash * 2, q.flash > 0.2 ? C.ink : col);
      });
      if (dt > 0) { s.hits += hits; s.acc = (s.acc || 0) + dt; if (s.acc > 0.5) { s.rate = U.lerp(s.rate, s.hits / s.acc, 0.5); s.hits = 0; s.acc = 0; } }
      U.text(ctx, 'Wall hits per second (scaled): ' + Math.round(s.rate), bx, by + bh + 22, { color: C.muted, size: 11.5 });
      // pressure gauge
      const P = (p.n * R * p.T) / p.V, gx = W * 0.83, gy = H * 0.46, gr = Math.min(W * 0.12, H * 0.28);
      ctx.fillStyle = C.card; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(gx, gy, gr, 0, 7); ctx.fill(); ctx.stroke();
      const a0 = Math.PI * 0.75, span = Math.PI * 1.5, max = 3000;
      for (let k = 0; k <= 6; k++) {
        const a = a0 + (span * k) / 6;
        U.line(ctx, [[gx + Math.cos(a) * gr * 0.82, gy + Math.sin(a) * gr * 0.82], [gx + Math.cos(a) * gr * 0.95, gy + Math.sin(a) * gr * 0.95]], C.ink, 2);
        U.text(ctx, String((max * k) / 6), gx + Math.cos(a) * gr * 0.62, gy + Math.sin(a) * gr * 0.62, { color: C.muted, size: 9.5, align: 'center' });
      }
      s.needle = s.needle == null ? P : U.lerp(s.needle, P, Math.min(1, dt * 6 || 1));
      const an = a0 + span * U.clamp(s.needle / max, 0, 1);
      U.line(ctx, [[gx, gy], [gx + Math.cos(an) * gr * 0.85, gy + Math.sin(an) * gr * 0.85]], C.accent, 3);
      U.dot(ctx, gx, gy, 5, C.ink);
      U.text(ctx, f(P) + ' kPa', gx, gy + gr + 18, { color: C.ink, size: 14, weight: 700, align: 'center' });
    },
    real: {
      place: 'Moto taxis on Kigali roads',
      title: 'Tyre pressure on a hot afternoon',
      text: [
        'A moto tyre is filled to 200 kPa (gauge) in the cool morning at 17 °C, which is about 301 kPa absolute pressure at 290 K. After riding on hot tarmac, the air inside reaches 47 °C (320 K).',
        'The volume barely changes, so P₂ = P₁ × T₂ ÷ T₁ = 301 × 320 ÷ 290 ≈ 332 kPa absolute. The gauge reading rises by about 30 kPa. This is why tyre pressure should be checked when tyres are cold.',
        'The same law explains why cooking gas cylinders must be kept away from heat.',
      ],
      preset: { n: 2.4, T: 320, V: 19 },
    },
    predict: {
      q: 'You push the piston in so the volume halves, keeping temperature and amount of gas the same. What happens to the pressure?',
      options: ['It halves', 'It stays the same', 'It doubles', 'It becomes four times larger'],
      answer: 2,
      why: 'P = nRT ÷ V. Halving V doubles P. The particles hit the walls twice as often because they have half as far to travel.',
    },
    practice() {
      const n = U.rand(0.5, 3, 0.1), T = U.rand(250, 450, 5), V = U.rand(5, 30, 1), P = (n * R * T) / V;
      return { q: `${n} mol of gas is held in a ${V} L container at ${T} K. What is the pressure in kPa? (R = 8.314 J/(mol·K))`, answer: P, unit: 'kPa', solution: ['P = nRT ÷ V', `= ${n} × 8.314 × ${T} ÷ ${V}`, `= ${f(P, 4)} kPa`], tip: 'With V in litres the answer comes out in kPa.' };
    },
  });

  /* 2. Radioactive decay */
  CHP.register({
    id: 'half-life', subject: 'chemistry', topic: 'Nuclear chemistry · Kinetics', level: 'S5–S6', keywords: 'radioactive half life decay carbon dating exponential first order',
    title: 'Radioactive decay and half-life',
    formula: `${v('N')} = ${v('N0', 'N<sub>0</sub>')} <span>(½)</span><sup style="font-size:.6em">${v('t')} / ${v('th', 't<sub>½</sub>')}</sup>`,
    summary: 'Each unstable atom decays at a random moment, yet a large group behaves very predictably: after every half-life, half of the remaining atoms are gone.',
    vars: [
      { sym: 'N', name: 'Atoms remaining', unit: '' }, { sym: 'N₀', v: 'N0', name: 'Atoms at the start', unit: '' },
      { sym: 't', name: 'Time passed', unit: 's' }, { sym: 't½', v: 'th', name: 'Half-life', unit: 's' },
    ],
    params: [{ id: 'th', sym: 't½', label: 'Half-life', min: 1, max: 8, step: 0.5, value: 3, unit: 's' }],
    actions: [{ label: 'Restart decay', run: (s) => restartDecay(s) }],
    canvasHint: 'Each square is one atom',
    live(p) {
      const k = Math.LN2 / p.th;
      return {
        results: [['Decay constant', k, 'per s'], ['Left after 2 t½', '25', '%'], ['Left after 3 t½', '12.5', '%']],
        steps: [`After t = 2 × ${f(p.th)} s: N = 400 × (½)² = <b>100 atoms</b>`, `Decay constant λ = ln 2 ÷ t½ = 0.693 ÷ ${f(p.th)} = <b>${f(k)} s⁻¹</b>`, '!The dots on the graph are the real count from the simulation. They wobble around the smooth curve because each decay is random.'],
      };
    },
    init(s) { restartDecay(s); },
    onParam(s) { restartDecay(s); },
    draw(ctx, W, H, p, s, t, dt, C) {
      const N0 = 400, size = Math.min(W * 0.42, H - 50), cell = size / 20, gx0 = 20, gy0 = (H - size) / 2;
      if (dt > 0 && s.time < p.th * 6) {
        s.time += dt;
        const pr = 1 - Math.pow(0.5, dt / p.th);
        for (let i = 0; i < N0; i++) if (!s.atoms[i] && Math.random() < pr) s.atoms[i] = s.time;
        s.acc += dt; if (s.acc > 0.1) { s.acc = 0; s.hist.push([s.time, s.atoms.filter((a) => !a).length]); }
      }
      let left = 0;
      for (let i = 0; i < N0; i++) {
        const x = gx0 + (i % 20) * cell, y = gy0 + Math.floor(i / 20) * cell;
        const d = s.atoms[i];
        if (!d) left++;
        const fresh = d && s.time - d < 0.4;
        ctx.fillStyle = !d ? C.accent : fresh ? C.warn : C.line;
        ctx.fillRect(x + 1, y + 1, cell - 2, cell - 2);
      }
      U.text(ctx, left + ' of 400 atoms left · t = ' + s.time.toFixed(1) + ' s', gx0, gy0 - 10, { color: C.ink, size: 12, weight: 600 });
      const px = gx0 + size + 60, pw = W - px - 16;
      const pl = U.plot(ctx, C, { x: px, y: 30, w: pw, h: H - 80 }, [0, p.th * 5], [0, 400], { xlabel: 'time (s)', ylabel: 'atoms left', ystep: 100, xstep: p.th });
      const curve = []; for (let i = 0; i <= 100; i++) { const tt = (p.th * 5 * i) / 100; curve.push([pl.X(tt), pl.Y(N0 * Math.pow(0.5, tt / p.th))]); }
      U.line(ctx, curve, C.muted, 2, [5, 4]);
      for (let k = 1; k <= 4; k++) { U.line(ctx, [[pl.X(k * p.th), pl.Y(0)], [pl.X(k * p.th), pl.Y(N0 / 2 ** k)]], C.line, 1, [2, 3]); U.text(ctx, N0 / 2 ** k, pl.X(k * p.th) + 4, pl.Y(N0 / 2 ** k) - 8, { color: C.muted, size: 10 }); }
      s.hist.forEach(([tt, n]) => { if (tt <= p.th * 5) U.dot(ctx, pl.X(tt), pl.Y(n), 2.5, C.accent); });
    },
    real: {
      place: 'Hospitals and archaeology',
      title: 'Carbon dating and medical tracers',
      text: [
        'Carbon-14 has a half-life of about 5 730 years. A piece of old wood with 25 % of its original carbon-14 has passed two half-lives, so it is about 11 500 years old.',
        'Hospitals use iodine-131 (half-life about 8 days) to diagnose and treat thyroid problems. After 24 days only (½)³ = 12.5 % remains, which helps doctors plan safe doses.',
      ],
    },
    predict: {
      q: 'A sample starts with 800 atoms. How many are left after three half-lives?',
      options: ['400', '200', '100', '0'],
      answer: 2,
      why: '800 → 400 → 200 → 100. Each half-life halves what is left, so the amount never quite reaches zero in theory.',
    },
    practice() {
      const N0 = U.pick([200, 400, 800, 1000, 1600, 3200]), th = U.pick([2, 5, 8, 10, 12]), k = U.pick([1, 2, 3, 4]), t = th * k, N = N0 * Math.pow(0.5, k);
      return { q: `A radioactive sample has a half-life of ${th} days and starts with ${N0} mg. How many mg remain after ${t} days?`, answer: N, unit: 'mg', solution: [`Number of half-lives = ${t} ÷ ${th} = ${k}`, `N = ${N0} × (½)^${k}`, `= ${f(N, 4)} mg`] };
    },
  });
  function restartDecay(s) { s.atoms = new Array(400).fill(0); s.time = 0; s.hist = [[0, 400]]; s.acc = 0; }

  /* 3. pH scale */
  const IND = ['#d7263d', '#e8432c', '#f26b1d', '#f99a1c', '#fcc419', '#e9d91b', '#c3d92a', '#7cc242', '#3fae49', '#1f9e89', '#1f78b4', '#2b59c3', '#4a3fb8', '#5b2a9e', '#4a1d7a'];
  const indColor = (ph) => { const i = U.clamp(Math.floor(ph), 0, 13); return U.mix(IND[i], IND[i + 1], U.clamp(ph - i, 0, 1)); };
  const ITEMS = [['Battery acid', 0.8], ['Lemon juice', 2.2], ['Vinegar', 2.9], ['Tomato', 4.3], ['Black coffee', 5], ['Milk', 6.6], ['Pure water', 7], ['Blood', 7.4], ['Baking soda', 8.3], ['Soap', 10], ['Ammonia', 11.5], ['Bleach', 12.6]];
  const pow10 = (e) => { const m = Math.pow(10, e - Math.floor(e)); return m.toFixed(1) + ' × 10' + U.sup(Math.floor(e)); };
  CHP.register({
    id: 'ph', subject: 'chemistry', topic: 'Acids and bases', level: 'S2–S6', keywords: 'acid base hydrogen ion logarithm soil lime indicator',
    title: 'The pH scale',
    formula: `pH = −log<sub>10</sub>[${v('H', 'H<sup>+</sup>')}]`,
    summary: 'pH counts powers of ten. Each step down the scale means ten times more hydrogen ions, so a pH 3 drink is a hundred times more acidic than a pH 5 one.',
    vars: [{ sym: '[H⁺]', v: 'H', name: 'Hydrogen ion concentration', unit: 'mol/L' }, { sym: 'pH', v: 'pH', name: 'Acidity on a 0–14 scale (at 25 °C)', unit: '' }],
    params: [{ id: 'H', sym: '[H⁺]', label: 'Hydrogen ions (log slider)', min: -14, max: 0, step: 0.1, value: -6.6, display: (e) => pow10(e) + ' mol/L' }],
    live(p) {
      const ph = -p.H;
      const kind = ph < 6.5 ? 'acidic' : ph > 7.5 ? 'basic (alkaline)' : 'about neutral';
      return {
        results: [['pH', ph.toFixed(1), ''], ['Solution is', kind, ''], ['[OH⁻]', pow10(-14 - p.H), 'mol/L']],
        steps: [`pH = −log₁₀(${pow10(p.H)})`, `pH = −(${p.H.toFixed(1)}) = <b>${ph.toFixed(1)}</b>`, `[H⁺] × [OH⁻] = 10⁻¹⁴, so [OH⁻] = ${pow10(-14 - p.H)} mol/L`, `!Compared with pure water (pH 7), this solution has ${f(Math.pow(10, 7 - ph))} times the hydrogen ion concentration.`],
      };
    },
    init(s) { s.ions = Array.from({ length: 60 }, () => [Math.random(), Math.random(), Math.random() * 6.28]); },
    draw(ctx, W, H, p, s, t, dt, C) {
      const ph = -p.H;
      // beaker
      const bw = Math.min(W * 0.3, 220), bh = H * 0.62, bx = 30, by = H * 0.2;
      const liqTop = by + bh * 0.18;
      ctx.fillStyle = U.alpha(indColor(ph), 0.85); ctx.fillRect(bx, liqTop, bw, by + bh - liqTop);
      const nH = Math.round(3 + (14 - ph) * 2), nOH = Math.round(3 + ph * 2);
      s.ions.forEach((q, i) => {
        if (i >= nH + nOH) return;
        const x = bx + 10 + q[0] * (bw - 20) + Math.sin(t * 1.5 + q[2]) * 4, y = liqTop + 10 + q[1] * (by + bh - liqTop - 20) + Math.cos(t * 1.3 + q[2]) * 4;
        const isH = i < nH;
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, 8, 0, 7); ctx.fill();
        U.text(ctx, isH ? 'H⁺' : 'OH⁻', x, y + 0.5, { color: isH ? '#b91c1c' : '#1d4ed8', size: isH ? 9 : 7.5, weight: 700, align: 'center' });
      });
      ctx.strokeStyle = C.ink; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(bx - 6, by); ctx.lineTo(bx, by + 6); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by + 6); ctx.lineTo(bx + bw + 6, by); ctx.stroke();
      U.text(ctx, 'Ion dots show the trend, not real numbers', bx, by + bh + 18, { color: C.muted, size: 10.5 });
      // scale
      const sx = bx + bw + 50, sw = W - sx - 24, sy = H * 0.48, sh = 26;
      const g = ctx.createLinearGradient(sx, 0, sx + sw, 0);
      IND.forEach((c, i) => g.addColorStop(i / 14, c));
      ctx.fillStyle = g; ctx.fillRect(sx, sy, sw, sh);
      for (let k = 0; k <= 14; k++) U.text(ctx, String(k), sx + (sw * k) / 14, sy + sh + 12, { color: C.ink, size: 11, align: 'center', weight: 600 });
      ITEMS.forEach(([name, val], i) => {
        const x = sx + (sw * val) / 14, up = i % 2 === 0, y2 = up ? sy - 30 - (i % 4) * 7 : sy + sh + 38 + (i % 4) * 7;
        U.line(ctx, [[x, up ? sy : sy + sh + 20], [x, y2 + (up ? 6 : -6)]], C.line, 1);
        U.text(ctx, name, x, y2, { color: C.muted, size: 10.5, align: 'center' });
      });
      const mx = sx + (sw * U.clamp(ph, 0, 14)) / 14;
      ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(mx, sy - 2); ctx.lineTo(mx - 9, sy - 16); ctx.lineTo(mx + 9, sy - 16); ctx.fill();
      U.text(ctx, 'pH ' + ph.toFixed(1), mx, sy - 84, { color: C.ink, size: 16, weight: 700, align: 'center' });
      U.text(ctx, '← more acidic', sx, H - 22, { color: C.muted, size: 11 });
      U.text(ctx, 'more basic →', sx + sw, H - 22, { color: C.muted, size: 11, align: 'right' });
    },
    real: {
      place: 'Farms in Rwanda’s highlands',
      title: 'Liming acidic soil',
      text: [
        'Many farm soils in Rwanda’s high-rainfall areas are acidic, often below pH 5.5. At that acidity, crops such as beans and maize take up nutrients poorly.',
        'Soil at pH 4.5 has ten times more H⁺ than soil at pH 5.5. Farmers spread agricultural lime (calcium carbonate), which reacts with the H⁺ ions and raises the pH. A soil test tells them how much lime they need.',
        'In your body, blood is kept between pH 7.35 and 7.45. A small change in pH is a big change in [H⁺].',
      ],
      preset: { H: -4.5 },
    },
    predict: {
      q: 'Solution A has pH 3 and solution B has pH 5. How many times more H⁺ ions does A have?',
      options: ['2 times', '10 times', '100 times', '1000 times'],
      answer: 2,
      why: 'The pH values differ by 2, and each unit is a factor of 10, so A has 10 × 10 = 100 times more H⁺.',
    },
    practice() {
      const kind = U.pick(['toPH', 'toH']);
      if (kind === 'toPH') {
        const m = U.pick([1, 2, 2.5, 3, 4, 5, 6.3, 8]), e = -U.rand(1, 12, 1), Hc = m * Math.pow(10, e), ph = -Math.log10(Hc);
        return { q: `A solution has [H⁺] = ${m} × 10<sup>${e}</sup> mol/L. What is its pH? (give 2 decimal places)`, answer: ph, unit: '', tol: 0, abs: 0.02, solution: ['pH = −log₁₀[H⁺]', `= −log₁₀(${m} × 10^${e})`, `= −(${Math.log10(m).toFixed(3)} + (${e}))`, `= ${ph.toFixed(2)}`] };
      }
      const a = U.rand(1, 6, 1), b = a + U.rand(1, 4, 1);
      return { q: `Rainwater has pH ${b} and a lemon drink has pH ${a}. How many times greater is [H⁺] in the drink?`, answer: Math.pow(10, b - a), unit: 'times', solution: [`Difference in pH = ${b} − ${a} = ${b - a}`, `Ratio = 10^${b - a} = ${Math.pow(10, b - a)}`] };
    },
  });

  /* 4. Arrhenius equation */
  CHP.register({
    id: 'arrhenius', subject: 'chemistry', topic: 'Reaction rates', level: 'S5–S6', keywords: 'activation energy temperature rate constant milk spoil fridge catalyst',
    title: 'The Arrhenius equation',
    formula: `${v('k')} = ${v('A')} e<sup style="font-size:.6em">−${v('Ea', 'E<sub>a</sub>')} / ${v('R')}${v('T')}</sup>`,
    summary: 'Molecules only react when they collide with enough energy. A small rise in temperature greatly increases the share of molecules with that energy, so reactions speed up quickly.',
    vars: [
      { sym: 'k', name: 'Rate constant (how fast)', unit: 's⁻¹' }, { sym: 'A', name: 'Collision frequency factor (here 10¹¹)', unit: 's⁻¹' },
      { sym: 'Eₐ', v: 'Ea', name: 'Activation energy', unit: 'kJ/mol' }, { sym: 'R', name: 'Gas constant, 8.314', unit: 'J/(mol·K)' }, { sym: 'T', name: 'Temperature', unit: 'K' },
    ],
    params: [
      { id: 'Ea', sym: 'Eₐ', label: 'Activation energy', min: 20, max: 120, step: 1, value: 50, unit: 'kJ/mol' },
      { id: 'T', sym: 'T', label: 'Temperature', min: 273, max: 373, step: 1, value: 298, display: (x) => x + ' K (' + (x - 273) + ' °C)' },
    ],
    live(p) {
      const k = 1e11 * Math.exp((-p.Ea * 1000) / (R * p.T)), k25 = 1e11 * Math.exp((-p.Ea * 1000) / (R * 298));
      return {
        results: [['Rate constant k', k, 's⁻¹'], ['Speed vs 25 °C', k / k25, '×'], ['Share with enough energy', Math.exp((-p.Ea * 1000) / (R * p.T)), '']],
        steps: [`Eₐ ÷ RT = ${p.Ea * 1000} ÷ (8.314 × ${p.T}) = ${f((p.Ea * 1000) / (R * p.T), 4)}`, `k = 10¹¹ × e<sup>−${f((p.Ea * 1000) / (R * p.T), 4)}</sup> = <b>${f(k)} s⁻¹</b>`, `!Rule of thumb: for Eₐ near 50 kJ/mol, the rate roughly doubles for every 10 °C rise near room temperature.`],
      };
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const pl = U.plot(ctx, C, { x: 50, y: 30, w: W * 0.62 - 50, h: H - 84 }, [0, 150], [0, 1], { xlabel: 'molecular energy (kJ/mol)', ylabel: 'share of molecules', xstep: 25, ystep: 0.25, yfmt: () => '' });
      // shape exaggerated so the high-energy tail is visible
      const kT = (T) => T * 0.075;
      const fE = (E, T) => (2 / Math.sqrt(Math.PI)) * Math.sqrt(E) * Math.pow(kT(T), -1.5) * Math.exp(-E / kT(T));
      const ymax = fE(kT(273) / 2, 273) * 1.1;
      const curve = (T) => { const a = []; for (let i = 0; i <= 200; i++) { const E = (150 * i) / 200; a.push([pl.X(E), pl.Y(fE(E, T) / ymax)]); } return a; };
      // shaded tail
      ctx.fillStyle = U.alpha(C.accent, 0.3); ctx.beginPath(); ctx.moveTo(pl.X(p.Ea), pl.Y(0));
      for (let E = p.Ea; E <= 150; E += 0.75) ctx.lineTo(pl.X(E), pl.Y(fE(E, p.T) / ymax));
      ctx.lineTo(pl.X(150), pl.Y(0)); ctx.closePath(); ctx.fill();
      U.line(ctx, curve(298), C.muted, 1.5, [5, 4]);
      U.line(ctx, curve(p.T), C.accent, 3);
      U.line(ctx, [[pl.X(p.Ea), pl.Y(0)], [pl.X(p.Ea), pl.Y(0.95)]], C.ink, 2);
      U.text(ctx, 'Eₐ = ' + p.Ea, pl.X(p.Ea) + 5, pl.Y(0.92), { color: C.ink, size: 12, weight: 700 });
      U.text(ctx, 'dashed: 25 °C · solid: ' + (p.T - 273) + ' °C', pl.X(150), pl.Y(0.97), { color: C.muted, size: 11, align: 'right' });
      U.text(ctx, 'curve shape exaggerated for visibility', pl.X(150), pl.Y(0.97) + 15, { color: C.muted, size: 10.5, align: 'right' });
      // rate meter
      const k = Math.exp((-p.Ea * 1000) / (R * p.T)), k25 = Math.exp((-p.Ea * 1000) / (R * 298)), ratio = k / k25;
      const mx = W * 0.72, mw = W - mx - 20, my = 40, mh = H - 100;
      U.text(ctx, 'Reaction speed', mx, my - 14, { color: C.ink, size: 12, weight: 700 });
      U.text(ctx, '(log scale, 1 = speed at 25 °C)', mx, my + 2, { color: C.muted, size: 10.5 });
      const lg = U.clamp((Math.log10(ratio) + 3) / 6, 0, 1);
      ctx.fillStyle = C.soft; ctx.fillRect(mx + mw / 2 - 18, my + 16, 36, mh);
      ctx.fillStyle = C.accent; ctx.fillRect(mx + mw / 2 - 18, my + 16 + mh * (1 - lg), 36, mh * lg);
      [-3, -2, -1, 0, 1, 2, 3].forEach((e) => U.text(ctx, e === 0 ? '1×' : '10' + (e < 0 ? '⁻' : '') + '¹²³'[Math.abs(e) - 1] + '×', mx + mw / 2 + 24, my + 16 + mh * (1 - (e + 3) / 6), { color: C.muted, size: 10 }));
      U.text(ctx, f(ratio) + '×', mx + mw / 2, my + mh + 34, { color: C.accent, size: 15, weight: 700, align: 'center' });
    },
    real: {
      place: 'Dairy cooperatives and school milk',
      title: 'Why milk must stay cold',
      text: [
        'Milk spoils because bacteria break it down through chemical reactions. Take an illustrative activation energy of 50 kJ/mol and compare a cooler at 4 °C (277 K) with a warm room at 30 °C (303 K).',
        'k(303) ÷ k(277) = e^(50 000/8.314 × (1/277 − 1/303)) ≈ 6. Spoiling reactions run about six times faster in the warm room, which is why collection centres chill milk quickly after milking.',
        'Catalysts work the other way: they lower Eₐ, so more collisions succeed without raising the temperature.',
      ],
      preset: { Ea: 50, T: 303 },
    },
    predict: {
      q: 'A catalyst lowers the activation energy while the temperature stays the same. What happens to the shaded area under the curve?',
      options: ['It gets smaller', 'It gets bigger', 'It stays the same'],
      answer: 1,
      why: 'Moving Eₐ to the left means more molecules have enough energy, so the shaded area and the reaction rate both increase.',
    },
    practice() {
      const Ea = U.pick([40, 50, 60, 75]), T1 = U.pick([278, 288, 298]), T2 = T1 + U.pick([10, 20, 30]);
      const r = Math.exp(((Ea * 1000) / R) * (1 / T1 - 1 / T2));
      return { q: `A reaction has Eₐ = ${Ea} kJ/mol. How many times faster is it at ${T2} K than at ${T1} K?`, answer: r, unit: 'times', tol: 0.03, solution: ['k₂ ÷ k₁ = e^[(Eₐ/R)(1/T₁ − 1/T₂)]', `= e^[(${Ea * 1000}/8.314)(1/${T1} − 1/${T2})]`, `= e^${f(((Ea * 1000) / R) * (1 / T1 - 1 / T2), 4)}`, `= ${f(r, 4)}`], tip: 'Convert kJ to J by multiplying by 1000.' };
    },
  });
})();
