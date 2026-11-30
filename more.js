/* CHP: additional formulas P6–S6 built with a compact builder.
   Each gets a live illustration + graph, With-your-numbers steps, Understand content,
   3 illustrated real-life examples, a predict question and practice. Load after learn.js. */
(function () {
  'use strict';
  const U = CHP.util, f = U.fmt, R = U.rand, P = U.pick, K = CHP.toon;
  const v = (k, s) => `<span class="v" data-v="${k}">${s || k}</span>`;
  const INK = '#1f2937';

  function Q(d) {
    const m = {
      id: d.id, sc3: d.sc3, subject: d.subject, topic: d.topic, year: d.year, title: d.title, formula: d.formula, summary: d.summary,
      keywords: d.keywords, vars: d.vars, params: d.params, real: d.real || { place: d.learn.ex[0].place, title: d.learn.ex[0].title, text: [d.learn.ex[0].text] },
      predict: d.predict, practice: d.practice,
      live(p) { const c = d.calc(p); return { results: c.res, steps: c.steps }; },
      draw(ctx, W, H, p, s, t, dt, C) {
        const artW = d.art ? Math.min(W * 0.46, 360) : 0;
        if (d.art) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, artW, H); ctx.clip(); d.art(ctx, artW, H, p, t, C); ctx.restore(); }
        const xp = d.params.find((q) => q.id === d.x), N = 120, pts = [];
        let lo = Infinity, hi = -Infinity;
        for (let i = 0; i <= N; i++) { const xv = xp.min + ((xp.max - xp.min) * i) / N, yv = d.y(Object.assign({}, p, { [d.x]: xv })); if (isFinite(yv)) { lo = Math.min(lo, yv); hi = Math.max(hi, yv); } pts.push([xv, yv]); }
        lo = Math.min(lo, 0); if (hi <= lo) hi = lo + 1;
        const gx = artW + 56, box = { x: gx, y: 30, w: W - gx - 18, h: H - 78 };
        const pl = U.plot(ctx, C, box, [xp.min, xp.max], [lo, hi * 1.08], { xlabel: xp.label + (xp.unit ? ' (' + xp.unit + ')' : ''), ylabel: d.yLabel, yfmt: cf, xfmt: cf });
        ctx.save(); ctx.beginPath(); ctx.rect(box.x, box.y, box.w, box.h); ctx.clip();
        U.line(ctx, pts.filter((q) => isFinite(q[1])).map(([a, b]) => [pl.X(a), pl.Y(b)]), C.accent, 3);
        ctx.restore();
        const yv = d.y(p);
        if (isFinite(yv)) {
          U.line(ctx, [[pl.X(p[d.x]), pl.Y(lo)], [pl.X(p[d.x]), pl.Y(yv)]], C.muted, 1, [4, 4]);
          U.dot(ctx, pl.X(p[d.x]), pl.Y(yv), 6 + Math.sin(t * 4) * 1.2, C.accent);
          U.text(ctx, cf(yv) + (d.yUnit ? ' ' + d.yUnit : ''), Math.min(pl.X(p[d.x]) + 10, W - 70), Math.max(pl.Y(yv) - 14, 40), { color: C.ink, size: 12, weight: 700 });
        }
      },
    };
    CHP.register(m);
    CHP.LEARN[d.id] = d.learn;
  }
  // compact number labels for canvas axes: 12k, 3.4M, 8e14
  function cf(q) {
    const a = Math.abs(q);
    if (q === 0) return '0';
    if (a >= 1e9 || a < 1e-3) return q.toExponential(1).replace('e+', 'e');
    if (a >= 1e6) return +(q / 1e6).toPrecision(3) + 'M';
    if (a >= 1e4) return +(q / 1e3).toPrecision(3) + 'k';
    return String(+q.toPrecision(3));
  }
  const ex = (place, title, text, scene, given, formula, label, answer, unit, steps) => ({ place, title, text, scene, given, formula, label, answer, unit, steps });
  const panel = (ctx, W, H, color) => { ctx.fillStyle = color || '#e0f2fe'; ctx.fillRect(0, 0, W, H); };

  /* ======================= PRIMARY 6 ======================= */
  Q({
    id: 'rectangle', subject: 'computing', topic: 'Mathematics · Measurement', year: 'P6', keywords: 'area perimeter rectangle square land plot fence',
    title: 'Area and perimeter of a rectangle',
    formula: `${v('A')} = ${v('l')} × ${v('w')} ,&nbsp; ${v('Pm', 'P')} = 2(${v('l')} + ${v('w')})`,
    summary: 'Area counts the squares that fit inside a shape; perimeter is the distance around its edge. Two plots can have the same perimeter but very different areas.',
    vars: [{ sym: 'A', name: 'Area (space inside)', unit: 'm²' }, { sym: 'P', v: 'Pm', name: 'Perimeter (distance around)', unit: 'm' }, { sym: 'l', name: 'Length', unit: 'm' }, { sym: 'w', name: 'Width', unit: 'm' }],
    params: [{ id: 'l', sym: 'l', label: 'Length', min: 1, max: 30, step: 1, value: 12, unit: 'm' }, { id: 'w', sym: 'w', label: 'Width', min: 1, max: 20, step: 1, value: 8, unit: 'm' }],
    x: 'l', y: (p) => p.l * p.w, yLabel: 'area (m²)', yUnit: 'm²',
    calc: (p) => ({ res: [['Area A', p.l * p.w, 'm²'], ['Perimeter P', 2 * (p.l + p.w), 'm'], ['Fence posts (every 2 m)', Math.ceil((2 * (p.l + p.w)) / 2), '']], steps: [`A = ${p.l} × ${p.w} = <b>${p.l * p.w} m²</b>`, `P = 2 × (${p.l} + ${p.w}) = <b>${2 * (p.l + p.w)} m</b>`] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#ecfccb');
      const sc = Math.min((W - 40) / 30, (H - 60) / 20), x0 = 20, y0 = 30;
      ctx.fillStyle = '#86efac'; ctx.fillRect(x0, y0, p.l * sc, p.w * sc);
      ctx.strokeStyle = 'rgba(22,101,52,.35)'; ctx.lineWidth = 1;
      for (let i = 1; i < p.l; i++) U.line(ctx, [[x0 + i * sc, y0], [x0 + i * sc, y0 + p.w * sc]], 'rgba(22,101,52,.3)', 1);
      for (let j = 1; j < p.w; j++) U.line(ctx, [[x0, y0 + j * sc], [x0 + p.l * sc, y0 + j * sc]], 'rgba(22,101,52,.3)', 1);
      const per = 2 * (p.l + p.w), k = (t * 0.25) % 1, d = k * per;
      const pos = d < p.l ? [x0 + d * sc, y0] : d < p.l + p.w ? [x0 + p.l * sc, y0 + (d - p.l) * sc] : d < 2 * p.l + p.w ? [x0 + (2 * p.l + p.w - d) * sc, y0 + p.w * sc] : [x0, y0 + (per - d) * sc];
      ctx.strokeStyle = '#7c4a2d'; ctx.lineWidth = 3; ctx.strokeRect(x0, y0, p.l * sc, p.w * sc);
      K.person(ctx, pos[0], pos[1] + 6, 0.45, { shirt: '#db2777' });
      K.pill(ctx, p.l + ' m', x0 + (p.l * sc) / 2, y0 - 14); K.pill(ctx, p.w + ' m', x0 + p.l * sc + 4, y0 + (p.w * sc) / 2, { align: 'left' });
    },
    predict: { q: 'A plot of 10 m × 10 m and a plot of 18 m × 2 m have the same perimeter. Which has more area?', options: ['10 m × 10 m', '18 m × 2 m', 'Same area'], answer: 0, why: 'Both have perimeter 40 m, but 10 × 10 = 100 m² while 18 × 2 = 36 m². Square shapes hold the most area for a given fence.' },
    practice() { const l = R(3, 25, 1), w = R(2, 15, 1); return P([true, false]) ? { q: `A classroom floor is ${l} m long and ${w} m wide. What is its area?`, answer: l * w, unit: 'm²', solution: ['A = l × w', `= ${l} × ${w}`, `= ${l * w} m²`] } : { q: `A garden is ${l} m by ${w} m. How much fencing goes around it?`, answer: 2 * (l + w), unit: 'm', solution: ['P = 2(l + w)', `= 2 × (${l} + ${w})`, `= ${2 * (l + w)} m`] }; },
    learn: {
      words: 'Area = length × width. Perimeter = twice (length + width).', analogy: 'Area is how many floor tiles you need; perimeter is how much skirting board goes around the room.',
      why: 'Builders, farmers and families use area to buy tiles, seed or paint, and perimeter to buy fencing or edging.',
      used: [['Land registration', 'Land plots are registered with their measured area, which decides their value and taxes.'], ['Planting maize in rows', 'Farmers use field area to work out how much seed and fertiliser to buy per hectare (10 000 m²).'], ['Sports pitches', 'Football and basketball courts are marked out to exact lengths and widths so games are fair everywhere.']],
      steps: ['Measure length and width in the same unit.', 'Area: multiply them.', 'Perimeter: add them and double.', 'Area is in square units (m²).'], mistakes: ['Adding the sides to get area.', 'Forgetting to double for the perimeter.'],
      ex: [
        ex('Home', 'Tiling a classroom floor', 'A classroom is 9 m long and 7 m wide. How many square metres of tiles are needed?', { bg: 'room', items: [['box', 0.15, 0.55, 0.6, 0.25, '#fde68a', '9 m × 7 m'], ['person', 0.85, 0.78, 1, { shirt: '#2563eb' }]] }, [['Length', '9 m'], ['Width', '7 m']], 'A = 9 × 7', 'Area to tile', 63, 'm²', ['A = l × w', '= 9 × 7', '= 63 m²']),
        ex('Farm', 'Fencing a cattle paddock', 'A rectangular paddock is 40 m by 25 m. How much fencing goes around it?', { bg: 'out', items: [['box', 0.12, 0.6, 0.6, 0.18, 'rgba(255,255,255,.2)', '40 m × 25 m'], ['circle', 0.3, 0.7, 10, '#78350f'], ['circle', 0.5, 0.72, 10, '#f5f5f4'], ['sun', 0.88, 0.15]] }, [['Length', '40 m'], ['Width', '25 m']], 'P = 2 × (40 + 25)', 'Fencing needed', 130, 'm', ['P = 2(l + w)', '= 2 × 65', '= 130 m']),
        ex('Painting', 'Painting a wall', 'A wall is 5 m long and 3 m high. One litre of paint covers 10 m². How many litres are needed?', { bg: 'room', items: [['box', 0.15, 0.25, 0.55, 0.5, '#93c5fd', '5 m × 3 m'], ['person', 0.82, 0.78, 1, { shirt: '#f97316', arm: 2.4 }]] }, [['Area', '5 × 3 = 15 m²'], ['Coverage', '10 m² per litre']], '15 ÷ 10', 'Paint needed', 1.5, 'L', ['A = 5 × 3 = 15 m²', 'litres = 15 ÷ 10', '= 1.5 L']),
      ],
    },
  });
  Q({
    id: 'mean', subject: 'computing', topic: 'Mathematics · Statistics', year: 'P6', keywords: 'average mean data marks sum',
    title: 'The average (mean)',
    formula: `${v('m', 'mean')} = <span class="frac"><span>${v('s', 'sum of values')}</span><span>${v('n', 'number of values')}</span></span>`,
    summary: 'The mean shares the total equally: it is the value each item would have if everything were levelled out.',
    vars: [{ sym: 'mean', v: 'm', name: 'Average value', unit: '' }, { sym: 'sum', v: 's', name: 'All values added together', unit: '' }, { sym: 'n', name: 'How many values', unit: '' }],
    params: [{ id: 'a', label: 'Monday rain', min: 0, max: 40, step: 1, value: 12, unit: 'mm' }, { id: 'b', label: 'Tuesday rain', min: 0, max: 40, step: 1, value: 5, unit: 'mm' }, { id: 'c', label: 'Wednesday rain', min: 0, max: 40, step: 1, value: 20, unit: 'mm' }, { id: 'd', label: 'Thursday rain', min: 0, max: 40, step: 1, value: 3, unit: 'mm' }],
    x: 'a', y: (p) => (p.a + p.b + p.c + p.d) / 4, yLabel: 'mean (mm)', yUnit: 'mm',
    calc: (p) => { const s = p.a + p.b + p.c + p.d; return { res: [['Mean', s / 4, 'mm'], ['Total', s, 'mm'], ['Highest − lowest', Math.max(p.a, p.b, p.c, p.d) - Math.min(p.a, p.b, p.c, p.d), 'mm']], steps: [`sum = ${p.a} + ${p.b} + ${p.c} + ${p.d} = ${s}`, `mean = ${s} ÷ 4 = <b>${f(s / 4)} mm</b>`, '!The dashed line in the picture is the mean: bars above it fill the gaps below it.'] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#eff6ff'); const vals = [p.a, p.b, p.c, p.d], mean = (p.a + p.b + p.c + p.d) / 4, bw = (W - 60) / 4, base = H - 40, sc = (H - 90) / 40;
      vals.forEach((q, i) => { const x = 30 + i * bw + 8; K.rr(ctx, x, base - q * sc, bw - 16, q * sc, 4, '#60a5fa'); K.text(ctx, ['Mon', 'Tue', 'Wed', 'Thu'][i], x + (bw - 16) / 2, base + 14, { size: 11, align: 'center' }); K.text(ctx, q + '', x + (bw - 16) / 2, base - q * sc - 10, { size: 11, align: 'center' }); });
      U.line(ctx, [[22, base - mean * sc], [W - 22, base - mean * sc]], '#dc2626', 2, [6, 4]); K.pill(ctx, 'mean ' + f(mean, 3), W - 24, base - mean * sc - 14, { align: 'right', size: 11 });
      K.cloud(ctx, 30, 22, 0.7); for (let i = 0; i < 5; i++) K.drop(ctx, 30 + i * 9, 40 + ((t * 40 + i * 9) % 20), 2);
    },
    predict: { q: 'Marks are 6, 7, 8 and 99. Is the mean a good “typical” value here?', options: ['Yes, it is 30', 'No, the 99 pulls it far above most marks', 'The mean cannot be found'], answer: 1, why: 'The mean is 120 ÷ 4 = 30, but three marks are under 10. One extreme value drags the mean; the median (middle value) is often better then.' },
    practice() { const n = P([3, 4, 5]), xs = Array.from({ length: n }, () => R(10, 90, 1)), s = xs.reduce((a, b) => a + b, 0); return { q: `A learner scored ${xs.join(', ')} in ${n} tests. What is the mean mark?`, answer: s / n, unit: '', solution: [`sum = ${xs.join(' + ')} = ${s}`, `mean = ${s} ÷ ${n}`, `= ${f(s / n, 4)}`] }; },
    learn: {
      words: 'Add all the values, then share the total equally between them.', analogy: 'Four friends pour their juice into one jug and share it equally. Each glass now holds the mean.',
      why: 'The mean summarises lots of numbers in one: average marks, rainfall, prices and harvests help people compare and plan.',
      used: [['Exam reports', 'Schools report average marks per subject to see where learners need more support.'], ['Weather records', 'Meteorologists report the average monthly rainfall so farmers know when to plant.'], ['Census and surveys', 'National surveys report averages such as household size to plan schools, clinics and roads.']],
      steps: ['Add up all the values.', 'Count how many values there are.', 'Divide the total by the count.', 'Check: the mean lies between the smallest and largest value.'], mistakes: ['Dividing by the wrong count.', 'Forgetting zero values when counting.'],
      ex: [
        ex('School', 'Average test mark', 'A learner scored 65, 72, 80 and 63 in four tests.', { bg: 'room', items: [['person', 0.25, 0.78, 1, { shirt: '#2563eb', arm: 1.3 }], ['box', 0.45, 0.3, 0.4, 0.3, '#ffffff', '65 · 72 · 80 · 63']] }, [['Marks', '65, 72, 80, 63'], ['Number of tests', '4']], '(65 + 72 + 80 + 63) ÷ 4', 'Mean mark', 70, '', ['sum = 280', 'mean = 280 ÷ 4', '= 70']),
        ex('Market', 'Average price of bananas', 'A bunch of bananas costs 1 500, 1 800, 1 200 and 1 500 RWF at four stalls.', { bg: 'out', items: [['house', 0.2, 0.78, 1, { wall: '#fde68a', roof: '#16a34a' }], ['house', 0.45, 0.78, 1, { wall: '#fde68a', roof: '#16a34a' }], ['person', 0.75, 0.8, 1, { shirt: '#be185d' }]] }, [['Prices', '1 500, 1 800, 1 200, 1 500'], ['Stalls', '4']], '6 000 ÷ 4', 'Average price', 1500, 'RWF', ['sum = 6 000', 'mean = 6 000 ÷ 4', '= 1 500 RWF']),
        ex('Farm', 'Average harvest', 'Three plots gave 2.4, 3.0 and 3.3 tonnes of maize.', { bg: 'field', items: [['person', 0.3, 0.78, 1, { shirt: '#16a34a' }], ['box', 0.5, 0.55, 0.12, 0.2, '#facc15', '2.4'], ['box', 0.65, 0.5, 0.12, 0.25, '#facc15', '3.0'], ['box', 0.8, 0.47, 0.12, 0.28, '#facc15', '3.3']] }, [['Harvests', '2.4, 3.0, 3.3 t'], ['Plots', '3']], '8.7 ÷ 3', 'Mean harvest', 2.9, 't', ['sum = 8.7', 'mean = 8.7 ÷ 3', '= 2.9 t']),
      ],
    },
  });
  Q({
    id: 'weight', subject: 'physics', topic: 'Forces', year: 'P6', keywords: 'weight mass gravity newton moon kilogram',
    title: 'Mass and weight',
    formula: `${v('W')} = ${v('m')} × ${v('g')}`,
    summary: 'Mass is how much matter something contains; weight is the pull of gravity on it. Your mass is the same on the Moon, but you weigh far less.',
    vars: [{ sym: 'W', name: 'Weight (a force)', unit: 'N' }, { sym: 'm', name: 'Mass', unit: 'kg' }, { sym: 'g', name: 'Gravity (10 N/kg on Earth)', unit: 'N/kg' }],
    params: [{ id: 'm', sym: 'm', label: 'Mass', min: 1, max: 100, step: 1, value: 40, unit: 'kg' }, { id: 'g', sym: 'g', label: 'Gravity', min: 1.6, max: 25, step: 0.1, value: 10, display: (x) => x + ' N/kg' + (Math.abs(x - 1.6) < 0.05 ? ' (Moon)' : Math.abs(x - 10) < 0.05 ? ' (Earth)' : Math.abs(x - 3.7) < 0.05 ? ' (Mars)' : '') }],
    x: 'm', y: (p) => p.m * p.g, yLabel: 'weight (N)', yUnit: 'N',
    calc: (p) => ({ res: [['Weight W', p.m * p.g, 'N'], ['Mass (never changes)', p.m, 'kg'], ['Compared with Earth', (p.g / 10) * 100, '%']], steps: [`W = ${p.m} × ${p.g} = <b>${f(p.m * p.g)} N</b>`] }),
    art(ctx, W, H, p, t) {
      const sky = p.g < 3 ? '#0f172a' : '#bae6fd'; panel(ctx, W, H, sky);
      ctx.fillStyle = p.g < 3 ? '#9ca3af' : p.g < 5 ? '#c2410c' : '#86efac'; ctx.fillRect(0, H - 40, W, 40);
      const hop = Math.abs(Math.sin(t * 2.2)) * (60 / p.g) * 6; K.person(ctx, W * 0.35, H - 40 - hop, 1.1, { shirt: '#2563eb', arm: 2.5, arm2: -2.5 });
      K.rr(ctx, W * 0.65 - 30, H - 70, 60, 30, 6, '#ffffff'); K.text(ctx, f(p.m * p.g, 3) + ' N', W * 0.65, H - 55, { size: 12, align: 'center' });
      K.pill(ctx, p.g < 3 ? 'On the Moon' : p.g < 5 ? 'On Mars' : 'On Earth', W / 2, 20, { size: 11 });
    },
    predict: { q: 'An astronaut flies from Earth to the Moon. What happens to her mass?', options: ['It falls to one sixth', 'It stays the same', 'It becomes zero'], answer: 1, why: 'Mass is the amount of matter in her body, which does not change. Her weight falls to about one sixth because the Moon’s gravity is weaker.' },
    practice() { const m = R(2, 90, 1); return { q: `A sack of beans has a mass of ${m} kg. What is its weight on Earth? (g = 10 N/kg)`, answer: m * 10, unit: 'N', solution: ['W = mg', `= ${m} × 10`, `= ${m * 10} N`] }; },
    learn: {
      words: 'Weight = mass × gravity.', analogy: 'Mass is how much stuff is in a bag; weight is how hard the Earth pulls that bag down.',
      why: 'Engineers need weight (a force) to design bridges, lifts and vehicles; traders use mass (kilograms) to price goods.',
      used: [['Newton’s law of gravity', 'Isaac Newton (1687) explained that weight is the same force that keeps the Moon in orbit.'], ['Moon landings', 'Apollo astronauts weighed about one sixth of their Earth weight, so they could bounce while carrying heavy suits.'], ['Weighbridges for trucks', 'Weighbridges at borders measure trucks’ weight to stop overloading that damages roads.']],
      steps: ['Write the mass in kg.', 'Use g = 10 N/kg on Earth (1.6 on the Moon).', 'Multiply m × g.', 'Weight is in newtons (N).'], mistakes: ['Giving weight in kg.', 'Thinking mass changes on the Moon.'],
      ex: [
        ex('Market', 'A sack of rice', 'A sack of rice has a mass of 25 kg.', { bg: 'out', items: [['box', 0.35, 0.55, 0.16, 0.2, '#f5f5f4', 'rice 25 kg'], ['person', 0.7, 0.8, 1, { shirt: '#be185d', arm: 1.8 }]] }, [['Mass', '25 kg'], ['g', '10 N/kg']], 'W = 25 × 10', 'Weight', 250, 'N', ['W = mg', '= 25 × 10', '= 250 N']),
        ex('Space', 'An astronaut on the Moon', 'An astronaut has a mass of 70 kg. The Moon’s gravity is 1.6 N/kg.', { bg: 'space', items: [['circle', 0.5, 1.15, 120, '#9ca3af'], ['person', 0.5, 0.72, 1, { shirt: '#f8fafc', wave: true }]] }, [['Mass', '70 kg'], ['Moon g', '1.6 N/kg']], 'W = 70 × 1.6', 'Weight on the Moon', 112, 'N', ['W = mg', '= 70 × 1.6', '= 112 N (700 N on Earth)']),
        ex('Building', 'A load on a crane', 'A crane lifts a 500 kg concrete block.', { bg: 'out', items: [['line', 0.3, 0.74, 0.3, 0.1, '#f59e0b', 5], ['line', 0.3, 0.12, 0.75, 0.12, '#f59e0b', 5], ['line', 0.7, 0.12, 0.7, 0.45, INK, 1.5], ['box', 0.63, 0.45, 0.14, 0.12, '#9ca3af', '500 kg']] }, [['Mass', '500 kg'], ['g', '10 N/kg']], 'W = 500 × 10', 'Weight', 5000, 'N', ['W = mg', '= 500 × 10', '= 5 000 N']),
      ],
    },
  });

  /* ======================= SENIOR 1 ======================= */
  Q({
    id: 'temperature', subject: 'physics', topic: 'Heat and temperature', year: 'S1', keywords: 'celsius kelvin fahrenheit thermometer temperature scale',
    title: 'Temperature scales',
    formula: `${v('K', 'T')}<sub>K</sub> = ${v('c', 'θ')} + 273 ,&nbsp; ${v('F', 'T')}<sub>°F</sub> = <span class="frac"><span>9</span><span>5</span></span>${v('c', 'θ')} + 32`,
    summary: 'Celsius, kelvin and Fahrenheit measure the same hotness with different zero points and step sizes. Science uses kelvin, where 0 K is the coldest possible temperature.',
    vars: [{ sym: 'θ', v: 'c', name: 'Temperature in °C', unit: '°C' }, { sym: 'T_K', v: 'K', name: 'Temperature in kelvin', unit: 'K' }, { sym: 'T_°F', v: 'F', name: 'Temperature in Fahrenheit', unit: '°F' }],
    params: [{ id: 'c', sym: 'θ', label: 'Temperature', min: -40, max: 120, step: 1, value: 37, unit: '°C' }],
    x: 'c', y: (p) => p.c + 273, yLabel: 'kelvin (K)', yUnit: 'K',
    calc: (p) => ({ res: [['Kelvin', p.c + 273, 'K'], ['Fahrenheit', (9 / 5) * p.c + 32, '°F'], ['State of water', p.c <= 0 ? 'Ice' : p.c >= 100 ? 'Steam' : 'Liquid', '']], steps: [`T = ${p.c} + 273 = <b>${p.c + 273} K</b>`, `T = 9/5 × ${p.c} + 32 = <b>${f((9 / 5) * p.c + 32)} °F</b>`] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#f8fafc'); const x = W * 0.3, top = 26, bot = H - 40, k = (p.c + 40) / 160;
      K.rr(ctx, x - 9, top, 18, bot - top, 9, '#ffffff'); K.rr(ctx, x - 5, bot - (bot - top) * k, 10, (bot - top) * k, 5, '#ef4444', null); K.circle(ctx, x, bot + 10, 14, '#ef4444');
      [[-40, ''], [0, 'water freezes'], [37, 'body'], [100, 'water boils']].forEach(([c, l]) => { const y = bot - ((c + 40) / 160) * (bot - top); U.line(ctx, [[x + 10, y], [x + 18, y]], INK, 1.5); K.text(ctx, c + ' °C ' + l, x + 22, y, { size: 10, weight: 500 }); });
      K.pill(ctx, p.c + ' °C = ' + (p.c + 273) + ' K', W * 0.62, 24, { size: 11, bg: '#fef3c7' }); void t;
    },
    predict: { q: 'The temperature rises by 10 °C. By how much does it rise in kelvin?', options: ['10 K', '283 K', '18 K'], answer: 0, why: 'Kelvin and Celsius steps are the same size; only the starting point differs. A rise of 10 °C is a rise of 10 K.' },
    practice() { const c = R(-30, 110, 1); return P([true, false]) ? { q: `Convert ${c} °C to kelvin.`, answer: c + 273, unit: 'K', solution: ['T = θ + 273', `= ${c} + 273`, `= ${c + 273} K`] } : { q: `Convert ${c} °C to Fahrenheit.`, answer: (9 / 5) * c + 32, unit: '°F', solution: ['T = 9/5 θ + 32', `= 1.8 × ${c} + 32`, `= ${f((9 / 5) * c + 32, 4)} °F`] }; },
    learn: {
      words: 'Kelvin = Celsius + 273. Fahrenheit = 1.8 × Celsius + 32.', analogy: 'Like measuring height from the floor or from the table top: same height, different starting point.',
      why: 'Science formulas such as the gas laws only work in kelvin, and travellers and medical devices meet all three scales.',
      used: [['Anders Celsius', 'In 1742 Anders Celsius proposed a scale based on water freezing and boiling, later set to 0 and 100.'], ['Lord Kelvin’s absolute scale', 'In 1848 William Thomson (Lord Kelvin) proposed a scale starting at absolute zero, the coldest possible temperature.'], ['Medical thermometers', 'Clinics check for fever above about 37.5 °C; many imported devices also show °F.']],
      steps: ['For kelvin, add 273.', 'For Fahrenheit, multiply by 1.8 then add 32.', 'To go back from kelvin, subtract 273.', 'Never write “degrees kelvin”: just K.'], mistakes: ['Adding 32 before multiplying.', 'Using °C in gas-law formulas.'],
      ex: [
        ex('Clinic', 'A fever reading', 'A child’s temperature is 39 °C. What is it in kelvin?', { bg: 'room', items: [['person', 0.35, 0.8, 1, { shirt: '#f472b6' }], ['box', 0.6, 0.35, 0.22, 0.14, '#ffffff', '39 °C']] }, [['Temperature', '39 °C']], 'T = 39 + 273', 'In kelvin', 312, 'K', ['T = θ + 273', '= 39 + 273', '= 312 K']),
        ex('Travel', 'Weather abroad', 'A forecast abroad shows 77 °F. Is that hot? Convert to °C with θ = (F − 32) ÷ 1.8.', { bg: 'out', items: [['sun', 0.8, 0.2], ['person', 0.35, 0.8, 1, { shirt: '#0ea5e9' }], ['phone', 0.55, 0.45, 0.9, { screen: '#fde68a' }]] }, [['Temperature', '77 °F']], 'θ = (77 − 32) ÷ 1.8', 'In °C', 25, '°C', ['θ = (F − 32) ÷ 1.8', '= 45 ÷ 1.8', '= 25 °C (warm)']),
        ex('Science', 'Liquid nitrogen', 'Liquid nitrogen boils at 77 K. What is that in °C?', { bg: 'lab', items: [['box', 0.35, 0.4, 0.18, 0.36, '#e0f2fe', 'N₂'], ['cloud', 0.4, 0.35, 0.6]] }, [['Temperature', '77 K']], 'θ = 77 − 273', 'In °C', -196, '°C', ['θ = T − 273', '= 77 − 273', '= −196 °C']),
      ],
    },
  });
  Q({
    id: 'percent-composition', subject: 'chemistry', topic: 'Formulae and composition', year: 'S1', keywords: 'percentage composition mass element compound fertiliser',
    title: 'Percentage composition',
    formula: `% ${v('e', 'element')} = <span class="frac"><span>${v('n', 'n')} × ${v('A', 'A<sub>r</sub>')}</span><span>${v('M', 'M<sub>r</sub>')}</span></span> × 100`,
    summary: 'Every compound has a fixed recipe. Percentage composition tells you what share of its mass comes from each element.',
    vars: [{ sym: 'n', name: 'Atoms of the element in one formula', unit: '' }, { sym: 'Aᵣ', v: 'A', name: 'Relative atomic mass of the element', unit: '' }, { sym: 'Mᵣ', v: 'M', name: 'Relative formula mass of the compound', unit: '' }],
    params: [{ id: 'k', label: 'Compound', min: 0, max: 4, step: 1, value: 0, display: (x) => ['Water H₂O: oxygen', 'Urea CO(NH₂)₂: nitrogen', 'Table salt NaCl: sodium', 'Limestone CaCO₃: calcium', 'Glucose C₆H₁₂O₆: carbon'][x] }, { id: 'kg', label: 'Mass of compound', min: 1, max: 100, step: 1, value: 50, unit: 'kg' }],
    x: 'kg', y: (p) => (p.kg * [16 / 18, 28 / 60, 23 / 58.5, 40 / 100, 72 / 180][p.k]), yLabel: 'mass of element (kg)', yUnit: 'kg',
    calc: (p) => { const D = [['O', 1, 16, 18], ['N', 2, 14, 60], ['Na', 1, 23, 58.5], ['Ca', 1, 40, 100], ['C', 6, 12, 180]][p.k], pc = (D[1] * D[2] * 100) / D[3]; return { res: [['% ' + D[0], pc, '%'], ['In ' + p.kg + ' kg', (pc / 100) * p.kg, 'kg'], ['Mr', D[3], '']], steps: [`% ${D[0]} = ${D[1]} × ${D[2]} ÷ ${D[3]} × 100 = <b>${f(pc)} %</b>`, `In ${p.kg} kg: ${f(pc)} % × ${p.kg} = <b>${f((pc / 100) * p.kg)} kg</b>`] }; },
    art(ctx, W, H, p) {
      panel(ctx, W, H, '#f0fdf4'); const D = [['O', 16, 18], ['N', 28, 60], ['Na', 23, 58.5], ['Ca', 40, 100], ['C', 72, 180]][p.k], fr = D[1] / D[2], cx = W / 2, cy = H / 2 + 6, r = Math.min(W, H) * 0.32;
      ctx.fillStyle = '#d1d5db'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill();
      ctx.fillStyle = '#16a34a'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + fr * Math.PI * 2); ctx.closePath(); ctx.fill();
      K.pill(ctx, D[0] + ' ' + f(fr * 100, 3) + ' %', cx, 18, { size: 12, bg: '#dcfce7' });
    },
    predict: { q: 'Water is H₂O. Which element makes up most of its mass?', options: ['Hydrogen, because there are two atoms', 'Oxygen', 'They are equal'], answer: 1, why: 'Oxygen (16) is much heavier than two hydrogens (2 × 1 = 2), so oxygen is 16 ÷ 18 ≈ 89 % of water’s mass.' },
    practice() { const D = P([['CO₂', 'carbon', 1, 12, 44], ['NH₃', 'nitrogen', 1, 14, 17], ['MgO', 'magnesium', 1, 24, 40], ['CH₄', 'carbon', 1, 12, 16], ['Fe₂O₃', 'iron', 2, 56, 160]]), pc = (D[2] * D[3] * 100) / D[4]; return { q: `What is the percentage by mass of ${D[1]} in ${D[0]} (Mr = ${D[4]}, Ar = ${D[3]})?`, answer: pc, unit: '%', solution: [`% = ${D[2]} × ${D[3]} ÷ ${D[4]} × 100`, `= ${f(pc, 4)} %`] }; },
    learn: {
      words: 'Share of an element = (its atoms × its atomic mass) ÷ the whole formula mass, as a percentage.', analogy: 'In a bag of mixed beans, percentage composition is the share of the bag’s weight that is red beans.',
      why: 'It tells farmers how much nutrient is in fertiliser, miners how much metal is in ore, and nutritionists what is in food.',
      used: [['Fertiliser labels', 'Urea is about 46 % nitrogen; bags are labelled so farmers can apply the right amount per hectare.'], ['Mining ore', 'Iron ore like Fe₂O₃ is 70 % iron by mass, which tells mines how much metal each tonne can give.'], ['Lavoisier and fixed recipes', 'In the 1790s chemists such as Joseph Proust showed that compounds always have the same proportions by mass.']],
      steps: ['Work out Mr by adding atomic masses.', 'Multiply the element’s Ar by its number of atoms.', 'Divide by Mr and multiply by 100.', 'Check all the percentages add up to 100.'], mistakes: ['Forgetting the number of atoms (the subscript).', 'Dividing Mr by the element mass.'],
      ex: [
        ex('Farming', 'Nitrogen in urea fertiliser', 'Urea is CO(NH₂)₂ with Mr = 60. It has 2 nitrogen atoms (Ar = 14).', { bg: 'field', items: [['box', 0.3, 0.55, 0.14, 0.2, '#f8fafc', 'urea'], ['person', 0.65, 0.78, 1, { shirt: '#16a34a' }]] }, [['N atoms', '2'], ['Ar of N', '14'], ['Mr', '60']], '2 × 14 ÷ 60 × 100', '% nitrogen', (28 / 60) * 100, '%', ['% N = 28 ÷ 60 × 100', '= 46.7 %']),
        ex('Mining', 'Iron in iron ore', 'Haematite is Fe₂O₃ (Mr = 160, Fe = 56).', { bg: 'field', items: [['box', 0.25, 0.6, 0.2, 0.15, '#7f1d1d', 'ore', { fg: '#ffffff' }], ['person', 0.65, 0.78, 1, { shirt: '#f59e0b' }]] }, [['Fe atoms', '2'], ['Ar of Fe', '56'], ['Mr', '160']], '2 × 56 ÷ 160 × 100', '% iron', 70, '%', ['% Fe = 112 ÷ 160 × 100', '= 70 %']),
        ex('Kitchen', 'Sodium in salt', 'Table salt NaCl has Mr = 58.5 (Na = 23).', { bg: 'room', items: [['box', 0.35, 0.5, 0.14, 0.24, '#f8fafc', 'salt']] }, [['Na atoms', '1'], ['Ar of Na', '23'], ['Mr', '58.5']], '23 ÷ 58.5 × 100', '% sodium', (23 / 58.5) * 100, '%', ['% Na = 23 ÷ 58.5 × 100', '= 39.3 %']),
      ],
    },
  });
  Q({
    id: 'map-scale', subject: 'computing', topic: 'Mathematics · Ratio and proportion', year: 'S1', keywords: 'scale map ratio proportion distance',
    title: 'Scale and ratio',
    formula: `${v('Rd', 'real distance')} = ${v('Md', 'map distance')} × ${v('S', 'scale')}`,
    summary: 'A map shrinks the world by the same ratio everywhere. Multiply a map measurement by the scale to get the real distance.',
    vars: [{ sym: 'real', v: 'Rd', name: 'Real distance', unit: 'km' }, { sym: 'map', v: 'Md', name: 'Distance measured on the map', unit: 'cm' }, { sym: 'scale', v: 'S', name: '1 : scale (how many times smaller)', unit: '' }],
    params: [{ id: 'd', label: 'Map distance', min: 1, max: 20, step: 0.5, value: 6, unit: 'cm' }, { id: 's', label: 'Scale 1 :', min: 10000, max: 1000000, step: 10000, value: 250000, display: (x) => '1 : ' + U.money(x) }],
    x: 'd', y: (p) => (p.d * p.s) / 100000, yLabel: 'real distance (km)', yUnit: 'km',
    calc: (p) => ({ res: [['Real distance', (p.d * p.s) / 100000, 'km'], ['In metres', (p.d * p.s) / 100, 'm'], ['1 cm on map', p.s / 100000, 'km']], steps: [`real = ${p.d} cm × ${U.money(p.s)} = ${U.money(p.d * p.s)} cm`, `÷ 100 000 = <b>${f((p.d * p.s) / 100000)} km</b>`] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#fef9c3'); ctx.strokeStyle = '#a3e635'; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(10, H * 0.8); ctx.bezierCurveTo(W * 0.3, H * 0.2, W * 0.6, H * 0.9, W - 10, H * 0.3); ctx.stroke();
      const ax = 30, bx = 30 + Math.min(W - 60, p.d * 14), y = H * 0.55;
      K.circle(ctx, ax, y, 7, '#dc2626'); K.circle(ctx, bx, y, 7, '#2563eb'); U.line(ctx, [[ax, y], [bx, y]], INK, 2, [5, 4]);
      K.pill(ctx, p.d + ' cm on the map', (ax + bx) / 2, y - 22, { size: 11 }); K.pill(ctx, '1 : ' + U.money(p.s), W / 2, H - 18, { size: 11, bg: '#ffffff' }); void t;
    },
    predict: { q: 'On a 1 : 50 000 map, how far is 1 cm in real life?', options: ['50 m', '500 m', '5 km'], answer: 1, why: '1 cm × 50 000 = 50 000 cm = 500 m.' },
    practice() { const d = R(1, 15, 0.5), s = P([25000, 50000, 100000, 250000, 500000]); return { q: `Two villages are ${d} cm apart on a map with scale 1 : ${U.money(s)}. How far apart are they in km?`, answer: (d * s) / 100000, unit: 'km', solution: [`real = ${d} × ${U.money(s)} = ${U.money(d * s)} cm`, `÷ 100 000 = ${f((d * s) / 100000, 4)} km`] }; },
    learn: {
      words: 'Real distance = map distance × scale number, then change the units.', analogy: 'A toy car is a scale model: every part of the real car is shrunk by the same number of times.',
      why: 'Maps, building plans and models all use scale so people can plan journeys, roads and houses on paper.',
      used: [['National mapping', 'Topographic maps at scales like 1 : 50 000 are used to plan roads, dams and land use.'], ['House plans', 'Architects draw at 1 : 100 so a 10 m wall is 10 cm on paper.'], ['Model making', 'Engineers test small-scale models of bridges and aircraft before building the real thing.']],
      steps: ['Measure on the map in cm.', 'Multiply by the scale number.', 'Convert cm to m (÷ 100) or km (÷ 100 000).', 'Check the answer is sensible.'], mistakes: ['Forgetting to convert cm to km.', 'Dividing by the scale instead of multiplying.'],
      ex: [
        ex('Travel', 'Distance between two towns', 'On a 1 : 250 000 map, two towns are 8 cm apart.', { bg: 'plain', color: '#fef9c3', items: [['circle', 0.2, 0.5, 8, '#dc2626'], ['circle', 0.8, 0.5, 8, '#2563eb'], ['line', 0.2, 0.5, 0.8, 0.5, INK, 2, { dash: [5, 4] }], ['pill', 0.5, 0.35, '8 cm · 1 : 250 000']] }, [['Map distance', '8 cm'], ['Scale', '1 : 250 000']], '8 × 250 000 ÷ 100 000', 'Real distance', 20, 'km', ['8 × 250 000 = 2 000 000 cm', '÷ 100 000', '= 20 km']),
        ex('Building', 'A house plan', 'On a 1 : 100 plan, a bedroom wall is 4.5 cm long.', { bg: 'plain', color: '#eff6ff', items: [['box', 0.2, 0.25, 0.5, 0.45, '#ffffff', 'plan 1 : 100']] }, [['Plan length', '4.5 cm'], ['Scale', '1 : 100']], '4.5 × 100 ÷ 100', 'Real wall length', 4.5, 'm', ['4.5 × 100 = 450 cm', '= 4.5 m']),
        ex('School', 'Map of the school', 'A school map uses 1 : 2 000. The path from gate to library is 12 cm.', { bg: 'out', items: [['house', 0.75, 0.78, 1.2], ['person', 0.3, 0.8, 1, { shirt: '#2563eb', move: 0.1 }]] }, [['Map distance', '12 cm'], ['Scale', '1 : 2 000']], '12 × 2 000 ÷ 100', 'Real path', 240, 'm', ['12 × 2 000 = 24 000 cm', '÷ 100', '= 240 m']),
      ],
    },
  });

  /* ======================= SENIOR 2 ======================= */
  Q({
    id: 'pressure-solid', subject: 'physics', topic: 'Pressure in solids', year: 'S2', keywords: 'pressure force area needle knife tractor tyre',
    title: 'Pressure on solids',
    formula: `${v('P')} = <span class="frac"><span>${v('F')}</span><span>${v('A')}</span></span>`,
    summary: 'The same force presses harder when it acts on a smaller area. That is why knives are sharp and lorries have many wide tyres.',
    vars: [{ sym: 'P', name: 'Pressure', unit: 'Pa = N/m²' }, { sym: 'F', name: 'Force (weight)', unit: 'N' }, { sym: 'A', name: 'Area of contact', unit: 'm²' }],
    params: [{ id: 'F', sym: 'F', label: 'Force', min: 100, max: 2000, step: 50, value: 600, unit: 'N' }, { id: 'A', sym: 'A', label: 'Contact area', min: 0.002, max: 0.2, step: 0.002, value: 0.04, unit: 'm²' }],
    x: 'A', y: (p) => p.F / p.A, yLabel: 'pressure (Pa)', yUnit: 'Pa',
    calc: (p) => ({ res: [['Pressure P', p.F / p.A, 'Pa'], ['In kPa', p.F / p.A / 1000, 'kPa'], ['Area in cm²', p.A * 10000, 'cm²']], steps: [`P = ${p.F} ÷ ${p.A} = <b>${f(p.F / p.A)} Pa</b>`, '!Halve the area and the pressure doubles.'] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#fef3c7'); ctx.fillStyle = '#d6b98c'; ctx.fillRect(0, H * 0.65, W, H * 0.35);
      const w = 20 + Math.sqrt(p.A) * 260, sink = Math.min(30, (p.F / p.A) / 2000), x = W / 2;
      ctx.fillStyle = '#a16207'; ctx.fillRect(x - w / 2, H * 0.65 - 4, w, sink + 4);
      K.rr(ctx, x - w / 2, H * 0.65 - 50 + sink, w, 46, 4, '#6b7280'); K.text(ctx, p.F + ' N', x, H * 0.65 - 27 + sink, { size: 12, align: 'center', color: '#ffffff' });
      U.arrow(ctx, x, 20, x, H * 0.65 - 56 + sink, '#dc2626', 3); K.pill(ctx, 'sinks ' + f(sink, 2) + ' (deeper = more pressure)', W / 2, H - 16, { size: 10 }); void t;
    },
    predict: { q: 'You stand on soft mud wearing flat shoes, then wearing stiletto heels. When do you sink more?', options: ['Flat shoes', 'Stiletto heels', 'The same'], answer: 1, why: 'Your weight is the same, but heels press it onto a tiny area, so the pressure is far greater and you sink in.' },
    practice() { const F = R(200, 1500, 50), A = P([0.01, 0.02, 0.05, 0.1, 0.25]); return { q: `A box weighing ${F} N rests on an area of ${A} m². What pressure does it exert?`, answer: F / A, unit: 'Pa', solution: ['P = F ÷ A', `= ${F} ÷ ${A}`, `= ${f(F / A, 4)} Pa`] }; },
    learn: {
      words: 'Pressure = force ÷ area.', analogy: 'Pushing a drawing pin with your thumb is easy because the tiny point concentrates your push.',
      why: 'Pressure explains why sharp tools cut, why wide tyres stop vehicles sinking and why foundations must spread a building’s weight.',
      used: [['Tractor and lorry tyres', 'Wide or extra tyres spread a heavy load so vehicles do not sink into soft ground or damage roads.'], ['Building foundations', 'Engineers make foundations wide enough so the pressure on the soil stays below what it can carry.'], ['Medical injections', 'Needles are made very fine so a small push gives enough pressure to pass through skin easily.']],
      steps: ['Find the force in newtons (mass × 10).', 'Find the contact area in m².', 'Divide force by area.', 'Answer in pascals (Pa).'], mistakes: ['Using cm² without converting to m² (÷ 10 000).', 'Using mass instead of force.'],
      ex: [
        ex('School', 'A learner standing on one foot', 'A 50 kg learner (500 N) stands on one foot of area 0.02 m².', { bg: 'out', items: [['person', 0.45, 0.8, 1.1, { shirt: '#2563eb', arm: 2.5 }]] }, [['Force', '500 N'], ['Area', '0.02 m²']], 'P = 500 ÷ 0.02', 'Pressure', 25000, 'Pa', ['P = F ÷ A', '= 500 ÷ 0.02', '= 25 000 Pa']),
        ex('Farm', 'A tractor on a field', 'A tractor weighs 40 000 N and its tyres touch 1.6 m² of ground.', { bg: 'field', items: [['box', 0.3, 0.5, 0.3, 0.18, '#16a34a', 'tractor', { fg: '#ffffff' }], ['circle', 0.35, 0.7, 14, '#1f2937'], ['circle', 0.55, 0.7, 14, '#1f2937']] }, [['Force', '40 000 N'], ['Area', '1.6 m²']], 'P = 40 000 ÷ 1.6', 'Pressure', 25000, 'Pa', ['P = F ÷ A', '= 40 000 ÷ 1.6', '= 25 000 Pa']),
        ex('Kitchen', 'A sharp knife', 'You push a knife with 20 N. The edge touches 0.00002 m².', { bg: 'room', items: [['line', 0.3, 0.4, 0.6, 0.55, '#9ca3af', 5], ['box', 0.3, 0.58, 0.4, 0.1, '#fb923c', 'carrot']] }, [['Force', '20 N'], ['Area', '0.00002 m²']], 'P = 20 ÷ 0.00002', 'Pressure', 1e6, 'Pa', ['P = F ÷ A', '= 20 ÷ 0.00002', '= 1 000 000 Pa']),
      ],
    },
  });
  Q({
    id: 'energy', subject: 'physics', topic: 'Work, energy and power', year: 'S2', keywords: 'kinetic potential energy work hydropower falling',
    title: 'Kinetic and potential energy',
    formula: `${v('KE', 'E<sub>k</sub>')} = ½${v('m')}${v('vv', 'v')}<sup>2</sup> ,&nbsp; ${v('PE', 'E<sub>p</sub>')} = ${v('m')}${v('g')}${v('h')}`,
    summary: 'Moving things carry kinetic energy; raised things store potential energy. As an object falls, potential energy turns into kinetic energy.',
    vars: [{ sym: 'Eₖ', v: 'KE', name: 'Kinetic energy (movement)', unit: 'J' }, { sym: 'Eₚ', v: 'PE', name: 'Potential energy (height)', unit: 'J' }, { sym: 'm', name: 'Mass', unit: 'kg' }, { sym: 'v', v: 'vv', name: 'Speed', unit: 'm/s' }, { sym: 'h', name: 'Height', unit: 'm' }, { sym: 'g', name: 'Gravity (10)', unit: 'N/kg' }],
    params: [{ id: 'm', sym: 'm', label: 'Mass', min: 0.5, max: 80, step: 0.5, value: 2, unit: 'kg' }, { id: 'h', sym: 'h', label: 'Drop height', min: 1, max: 50, step: 1, value: 20, unit: 'm' }],
    x: 'h', y: (p) => p.m * 10 * p.h, yLabel: 'energy (J)', yUnit: 'J',
    calc: (p) => { const PE = p.m * 10 * p.h, vv = Math.sqrt(2 * 10 * p.h); return { res: [['Potential energy at top', PE, 'J'], ['Speed at the bottom', vv, 'm/s'], ['Kinetic energy at bottom', 0.5 * p.m * vv * vv, 'J']], steps: [`Eₚ = ${p.m} × 10 × ${p.h} = <b>${f(PE)} J</b>`, `All Eₚ becomes Eₖ: ½ × ${p.m} × v² = ${f(PE)}`, `v = √(2 × 10 × ${p.h}) = <b>${f(vv)} m/s</b>`] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#e0f2fe'); const top = 24, bot = H - 30, T = Math.sqrt((2 * p.h) / 10), tau = (t % (T + 0.8)), k = Math.min(1, tau / T), y = top + (bot - top) * k * k;
      ctx.fillStyle = '#86efac'; ctx.fillRect(0, bot, W, H - bot); K.rr(ctx, 16, top, 30, bot - top, 3, '#e5e7eb');
      K.circle(ctx, W * 0.42, y - 8, 9, '#dc2626');
      const bw = 26, bx = W * 0.62, bh = bot - top, pe = 1 - k * k;
      K.rr(ctx, bx, top + bh * (1 - pe), bw, bh * pe, 3, '#2563eb', null); K.rr(ctx, bx + bw + 10, top + bh * (1 - (1 - pe)), bw, bh * (1 - pe), 3, '#f97316', null);
      K.text(ctx, 'Eₚ', bx + bw / 2, bot + 12, { size: 11, align: 'center' }); K.text(ctx, 'Eₖ', bx + bw * 1.5 + 10, bot + 12, { size: 11, align: 'center' });
    },
    predict: { q: 'A ball is dropped from twice the height. What happens to its speed at the bottom?', options: ['It doubles', 'It goes up by about 41 %', 'It stays the same'], answer: 1, why: 'v = √(2gh). Doubling h multiplies v by √2 ≈ 1.41. Energy doubles, but speed only rises by about 41 %.' },
    practice() { const m = R(1, 60, 1), vv = R(2, 20, 1); return { q: `A ${m} kg trolley moves at ${vv} m/s. What is its kinetic energy?`, answer: 0.5 * m * vv * vv, unit: 'J', solution: ['Eₖ = ½mv²', `= 0.5 × ${m} × ${vv}²`, `= ${f(0.5 * m * vv * vv, 5)} J`] }; },
    learn: {
      words: 'Movement energy = half × mass × speed². Height energy = mass × gravity × height.', analogy: 'Carrying a bucket of water up a hill stores energy in it; pour it down a channel and that energy turns into fast-moving water.',
      why: 'Energy changes explain hydropower, braking, roller coasters and why fast vehicles are so dangerous in crashes.',
      used: [['Hydropower stations', 'Water stored high behind a dam has potential energy, which turns turbines as it falls, producing electricity.'], ['James Joule', 'In the 1840s James Joule showed that falling weights could warm water, proving energy changes form but is not lost.'], ['Road safety', 'Kinetic energy grows with speed squared, so a car at 60 km/h carries four times the energy of one at 30 km/h.']],
      steps: ['For Eₖ: square the speed, multiply by mass, halve.', 'For Eₚ: multiply mass × 10 × height.', 'When falling with no friction, Eₚ lost = Eₖ gained.', 'Energy is in joules (J).'], mistakes: ['Forgetting to square v.', 'Forgetting the ½ in Eₖ.'],
      ex: [
        ex('Hydropower', 'Water falling 50 m', '1 000 kg of water falls 50 m through a hydropower pipe.', { bg: 'out', items: [['water', 0, 0.25, 0.35, 0.49], ['line', 0.35, 0.3, 0.6, 0.74, '#475569', 6], ['box', 0.6, 0.6, 0.15, 0.14, '#9ca3af', 'turbine']] }, [['Mass', '1 000 kg'], ['Height', '50 m']], 'Eₚ = 1 000 × 10 × 50', 'Energy released', 500000, 'J', ['Eₚ = mgh', '= 1 000 × 10 × 50', '= 500 000 J']),
        ex('Road safety', 'A moto at speed', 'A moto and rider (200 kg) travel at 15 m/s.', { bg: 'out', items: [['road', 0.76], ['moto', 0.4, 0.86, 1, { move: 0.2 }]] }, [['Mass', '200 kg'], ['Speed', '15 m/s']], 'Eₖ = ½ × 200 × 15²', 'Kinetic energy', 22500, 'J', ['Eₖ = ½mv²', '= 0.5 × 200 × 225', '= 22 500 J']),
        ex('Sport', 'A high jumper', 'A 60 kg athlete lifts her body 1.2 m.', { bg: 'out', items: [['line', 0.3, 0.45, 0.7, 0.45, '#dc2626', 3], ['person', 0.5, 0.45, 0.9, { shirt: '#facc15', arm: 3, arm2: 3 }]] }, [['Mass', '60 kg'], ['Height gained', '1.2 m']], 'Eₚ = 60 × 10 × 1.2', 'Energy needed', 720, 'J', ['Eₚ = mgh', '= 60 × 10 × 1.2', '= 720 J']),
      ],
    },
  });
  Q({
    id: 'concentration', subject: 'chemistry', topic: 'The mole concept', year: 'S2', keywords: 'concentration molarity solution moles volume',
    title: 'Concentration of a solution',
    formula: `${v('c')} = <span class="frac"><span>${v('n')}</span><span>${v('V')}</span></span>`,
    summary: 'Concentration tells you how much substance is dissolved in each litre. Same amount in less water means a stronger solution.',
    vars: [{ sym: 'c', name: 'Concentration', unit: 'mol/dm³' }, { sym: 'n', name: 'Amount of solute', unit: 'mol' }, { sym: 'V', name: 'Volume of solution', unit: 'dm³ (L)' }],
    params: [{ id: 'n', sym: 'n', label: 'Solute', min: 0.05, max: 2, step: 0.05, value: 0.5, unit: 'mol' }, { id: 'V', sym: 'V', label: 'Volume', min: 0.1, max: 2, step: 0.05, value: 1, unit: 'dm³' }],
    x: 'V', y: (p) => p.n / p.V, yLabel: 'concentration (mol/dm³)', yUnit: 'mol/dm³',
    calc: (p) => ({ res: [['Concentration c', p.n / p.V, 'mol/dm³'], ['Volume in cm³', p.V * 1000, 'cm³'], ['NaCl mass needed', p.n * 58.5, 'g']], steps: [`c = ${p.n} ÷ ${p.V} = <b>${f(p.n / p.V)} mol/dm³</b>`] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#f0f9ff'); const bw = W * 0.5, bx = W * 0.25, bot = H - 24, hh = (p.V / 2) * (H - 70), c = p.n / p.V;
      ctx.fillStyle = U.alpha('#2563eb', Math.min(0.85, 0.1 + c * 0.2)); ctx.fillRect(bx, bot - hh, bw, hh);
      ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(bx, 30); ctx.lineTo(bx, bot); ctx.lineTo(bx + bw, bot); ctx.lineTo(bx + bw, 30); ctx.stroke();
      const nDots = Math.round(p.n * 30), rnd = U.seeded(5); for (let i = 0; i < nDots; i++) U.dot(ctx, bx + 6 + rnd() * (bw - 12), bot - 6 - rnd() * (hh - 12) + Math.sin(t + i) * 2, 2.5, '#ffffff');
      K.pill(ctx, f(c, 3) + ' mol/dm³', W / 2, 18, { size: 11 });
    },
    predict: { q: 'You add more water to a salt solution. What happens to its concentration?', options: ['It goes up', 'It goes down', 'It stays the same'], answer: 1, why: 'The moles of salt stay the same but the volume grows, so c = n ÷ V falls.' },
    practice() { const n = R(0.1, 2, 0.05), V = P([0.25, 0.5, 1, 2]); return { q: `${n} mol of sugar is dissolved to make ${V} dm³ of solution. What is the concentration?`, answer: n / V, unit: 'mol/dm³', solution: ['c = n ÷ V', `= ${n} ÷ ${V}`, `= ${f(n / V, 4)} mol/dm³`] }; },
    learn: {
      words: 'Concentration = moles ÷ litres.', analogy: 'One spoon of sugar in a cup tastes sweeter than one spoon in a jug: same sugar, less water.',
      why: 'Doctors, pharmacists, farmers and factories must mix solutions at exactly the right strength to be safe and effective.',
      used: [['Intravenous drips', 'Saline drips in hospitals are 0.9 % salt, about 0.15 mol/dm³, matched to body fluids.'], ['Water chlorination', 'Treatment plants add chlorine at a precise low concentration to kill germs without harming people.'], ['Titration in labs', 'Chemists find unknown concentrations by reacting solutions of known concentration, a method used since the 1800s.']],
      steps: ['Find moles n (mass ÷ M if needed).', 'Convert volume to dm³ (cm³ ÷ 1 000).', 'Divide n by V.', 'Units: mol/dm³.'], mistakes: ['Using cm³ instead of dm³.', 'Using grams instead of moles.'],
      ex: [
        ex('Hospital', 'Saline drip', '0.15 mol of salt is dissolved in 1 dm³ of water for a drip.', { bg: 'room', items: [['box', 0.4, 0.15, 0.12, 0.25, '#e0f2fe', 'saline'], ['line', 0.46, 0.4, 0.46, 0.7, INK, 1.5], ['person', 0.7, 0.8, 1, { shirt: '#93c5fd' }]] }, [['Moles', '0.15 mol'], ['Volume', '1 dm³']], 'c = 0.15 ÷ 1', 'Concentration', 0.15, 'mol/dm³', ['c = n ÷ V', '= 0.15 ÷ 1', '= 0.15 mol/dm³']),
        ex('School lab', 'Preparing a solution', '0.2 mol of copper sulfate is dissolved to make 250 cm³ of solution.', { bg: 'lab', items: [['box', 0.35, 0.45, 0.18, 0.3, '#3b82f6', 'CuSO₄', { fg: '#ffffff' }]] }, [['Moles', '0.2 mol'], ['Volume', '250 cm³ = 0.25 dm³']], 'c = 0.2 ÷ 0.25', 'Concentration', 0.8, 'mol/dm³', ['c = n ÷ V', '= 0.2 ÷ 0.25', '= 0.8 mol/dm³']),
        ex('Kitchen', 'Sugar syrup', '1.5 mol of sugar makes 3 dm³ of syrup for preserving fruit.', { bg: 'room', items: [['box', 0.3, 0.4, 0.22, 0.34, '#fde68a', 'syrup'], ['person', 0.75, 0.8, 1, { shirt: '#f8fafc' }]] }, [['Moles', '1.5 mol'], ['Volume', '3 dm³']], 'c = 1.5 ÷ 3', 'Concentration', 0.5, 'mol/dm³', ['c = n ÷ V', '= 1.5 ÷ 3', '= 0.5 mol/dm³']),
      ],
    },
  });
  Q({
    id: 'probability', subject: 'computing', topic: 'Mathematics · Probability', year: 'S2', keywords: 'probability chance dice coin outcomes',
    title: 'Simple probability',
    formula: `P(${v('E', 'event')}) = <span class="frac"><span>${v('f', 'favourable outcomes')}</span><span>${v('t', 'total outcomes')}</span></span>`,
    summary: 'Probability measures how likely something is, from 0 (impossible) to 1 (certain), by comparing the ways it can happen with all possible outcomes.',
    vars: [{ sym: 'P', v: 'E', name: 'Probability of the event', unit: '0 to 1' }, { sym: 'favourable', v: 'f', name: 'Outcomes you want', unit: '' }, { sym: 'total', v: 't', name: 'All equally likely outcomes', unit: '' }],
    params: [{ id: 'r', label: 'Red balls in the bag', min: 0, max: 20, step: 1, value: 3 }, { id: 'b', label: 'Blue balls in the bag', min: 0, max: 20, step: 1, value: 7 }],
    x: 'r', y: (p) => (p.r + p.b ? p.r / (p.r + p.b) : 0), yLabel: 'P(red)', yUnit: '',
    calc: (p) => { const t = p.r + p.b || 1; return { res: [['P(red)', p.r / t, ''], ['As a percentage', (100 * p.r) / t, '%'], ['P(blue)', p.b / t, '']], steps: [`P(red) = ${p.r} ÷ ${p.r + p.b} = <b>${f(p.r / t)}</b>`, '!P(red) + P(blue) = 1, because one of them must happen.'] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#faf5ff'); const cx = W / 2, cy = H / 2 + 10; K.rr(ctx, cx - 70, cy - 60, 140, 120, 30, '#e9d5ff');
      const n = p.r + p.b, rnd = U.seeded(n * 3 + p.r); for (let i = 0; i < n; i++) K.circle(ctx, cx - 55 + rnd() * 110, cy - 45 + rnd() * 95, 7, i < p.r ? '#dc2626' : '#2563eb', INK, 1);
      const pick = Math.floor(t) % Math.max(1, n); const isR = U.seeded(pick + 17)() < p.r / Math.max(1, n);
      K.pill(ctx, 'random draw: ' + (n ? (isR ? 'red' : 'blue') : '—'), cx, 18, { size: 11, bg: isR ? '#fee2e2' : '#dbeafe' });
    },
    predict: { q: 'A fair coin lands heads 5 times in a row. What is the chance of heads next time?', options: ['Less than ½', 'Exactly ½', 'More than ½'], answer: 1, why: 'The coin has no memory. Each toss still has 1 favourable outcome out of 2.' },
    practice() { const r = R(1, 12, 1), b = R(1, 12, 1), g = R(0, 6, 1); return { q: `A bag has ${r} red, ${b} blue and ${g} green sweets. What is the probability of picking a blue sweet? (decimal)`, answer: b / (r + b + g), unit: '', tol: 0.01, abs: 0.005, solution: [`total = ${r + b + g}`, `P(blue) = ${b} ÷ ${r + b + g}`, `= ${f(b / (r + b + g), 4)}`] }; },
    learn: {
      words: 'Chance = ways you want ÷ all possible ways.', analogy: 'In a hat with 10 names, your name has 1 chance in 10 of being picked.',
      why: 'Probability helps with games, weather forecasts, insurance, medical tests and any decision where the result is uncertain.',
      used: [['Pascal and Fermat', 'In 1654 Blaise Pascal and Pierre de Fermat exchanged letters about a gambling problem and founded probability theory.'], ['Weather forecasts', 'A “70 % chance of rain” comes from probability models built on past weather data.'], ['Insurance', 'Insurers use the probability of accidents or illness to set fair premiums for health and crop insurance.']],
      steps: ['Count all equally likely outcomes.', 'Count the favourable ones.', 'Divide favourable by total.', 'Check the answer is between 0 and 1.'], mistakes: ['Forgetting some outcomes in the total.', 'Thinking past results change a fair coin or die.'],
      ex: [
        ex('Games', 'Rolling a six', 'You roll a fair six-sided die. What is the probability of a 6?', { bg: 'plain', color: '#faf5ff', items: [['box', 0.4, 0.35, 0.2, 0.3, '#ffffff', '6']] }, [['Favourable', '1 (the 6)'], ['Total', '6 faces']], 'P = 1 ÷ 6', 'Probability', 1 / 6, '', ['P = 1 ÷ 6', '= 0.167']),
        ex('Raffle', 'A school raffle', 'You bought 5 of the 200 raffle tickets.', { bg: 'room', items: [['box', 0.3, 0.4, 0.3, 0.25, '#fde68a', '200 tickets'], ['person', 0.75, 0.8, 1, { shirt: '#9333ea', wave: true }]] }, [['Your tickets', '5'], ['All tickets', '200']], 'P = 5 ÷ 200', 'Chance of winning', 0.025, '', ['P = 5 ÷ 200', '= 0.025 (2.5 %)']),
        ex('Health', 'Choosing a birthday month', 'A learner is picked at random. What is the probability their birthday is in a month starting with J (Jan, Jun, Jul)?', { bg: 'room', items: [['box', 0.2, 0.3, 0.6, 0.35, '#ffffff', 'Jan Feb Mar … Dec']] }, [['Favourable', '3 months'], ['Total', '12 months']], 'P = 3 ÷ 12', 'Probability', 0.25, '', ['P = 3 ÷ 12', '= 0.25 (assuming equal months)']),
      ],
    },
  });

  /* ======================= SENIOR 3 ======================= */
  Q({
    id: 'hooke', subject: 'physics', topic: 'Elasticity', year: 'S3', keywords: 'hooke spring extension force constant elastic',
    title: 'Hooke’s law',
    formula: `${v('F')} = ${v('k')}${v('x')}`,
    summary: 'A spring stretches in proportion to the force pulling it, as long as you do not stretch it too far. Twice the force, twice the stretch.',
    vars: [{ sym: 'F', name: 'Force (load)', unit: 'N' }, { sym: 'k', name: 'Spring constant (stiffness)', unit: 'N/m' }, { sym: 'x', name: 'Extension (stretch)', unit: 'm' }],
    params: [{ id: 'F', sym: 'F', label: 'Load', min: 0, max: 50, step: 1, value: 20, unit: 'N' }, { id: 'k', sym: 'k', label: 'Spring stiffness', min: 100, max: 1000, step: 50, value: 400, unit: 'N/m' }],
    x: 'F', y: (p) => (p.F / p.k) * 100, yLabel: 'extension (cm)', yUnit: 'cm',
    calc: (p) => ({ res: [['Extension x', (p.F / p.k) * 100, 'cm'], ['Mass hung', p.F / 10, 'kg'], ['Energy stored', (0.5 * p.F * p.F) / p.k, 'J']], steps: [`x = F ÷ k = ${p.F} ÷ ${p.k} = ${f(p.F / p.k)} m = <b>${f((p.F / p.k) * 100)} cm</b>`] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#f8fafc'); const x = W / 2, top = 20, L = 50 + ((p.F / p.k) * 100) * 9 + Math.sin(t * 3) * 1.5;
      U.line(ctx, [[x - 40, top], [x + 40, top]], INK, 5); ctx.strokeStyle = '#6b7280'; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i <= 16; i++) ctx.lineTo(x + (i % 2 ? 12 : -12), top + 6 + (i * L) / 16); ctx.stroke();
      K.rr(ctx, x - 18, top + 10 + L, 36, 22 + p.F / 3, 4, '#9ca3af'); K.text(ctx, p.F + ' N', x, top + 22 + L + p.F / 6, { size: 11, align: 'center' });
      K.pill(ctx, 'x = ' + f((p.F / p.k) * 100, 3) + ' cm', W - 12, H - 18, { align: 'right', size: 11 });
    },
    predict: { q: 'You double the load on a spring (within its limit). What happens to the extension?', options: ['It doubles', 'It halves', 'It becomes four times larger'], answer: 0, why: 'F = kx: extension is proportional to force, so doubling F doubles x.' },
    practice() { const k = R(100, 800, 50), F = R(5, 60, 1); return { q: `A spring has k = ${k} N/m. How far (in cm) does it stretch under a load of ${F} N?`, answer: (F / k) * 100, unit: 'cm', solution: ['x = F ÷ k', `= ${F} ÷ ${k} = ${f(F / k, 4)} m`, `= ${f((F / k) * 100, 4)} cm`] }; },
    learn: {
      words: 'Stretch is proportional to pull: force = stiffness × extension.', analogy: 'Hang one bag on a rubber band and it stretches 2 cm; hang two and it stretches 4 cm.',
      why: 'Springs weigh goods, absorb shocks in vehicles and keep mattresses and pens working. Engineers also use it to check materials stay safe.',
      used: [['Robert Hooke', 'In 1678 Robert Hooke published “as the extension, so the force”, the rule now named after him.'], ['Market spring scales', 'Spring balances in markets turn the stretch of a spring into a reading in kilograms.'], ['Moto suspension', 'Motorcycle shock absorbers use stiff springs chosen with k so the ride is smooth on rough roads.']],
      steps: ['Find the force in N.', 'Find k in N/m.', 'x = F ÷ k (in metres).', 'Only valid below the elastic limit.'], mistakes: ['Using total length instead of extension.', 'Stretching beyond the elastic limit, where the law fails.'],
      ex: [
        ex('Market', 'A spring balance', 'A balance spring has k = 500 N/m. A 5 kg bag of potatoes (50 N) hangs from it.', { bg: 'out', items: [['line', 0.45, 0.1, 0.45, 0.4, '#6b7280', 3], ['box', 0.38, 0.4, 0.14, 0.16, '#a16207', '5 kg', { fg: '#ffffff' }], ['person', 0.7, 0.8, 1, { shirt: '#be185d' }]] }, [['Force', '50 N'], ['k', '500 N/m']], 'x = 50 ÷ 500', 'Extension', 0.1, 'm', ['x = F ÷ k', '= 50 ÷ 500', '= 0.1 m (10 cm)']),
        ex('Transport', 'Moto suspension', 'A rider (700 N) compresses a suspension spring of k = 35 000 N/m.', { bg: 'out', items: [['road', 0.76], ['moto', 0.45, 0.86, 1.2]] }, [['Force', '700 N'], ['k', '35 000 N/m']], 'x = 700 ÷ 35 000', 'Compression', 0.02, 'm', ['x = F ÷ k', '= 700 ÷ 35 000', '= 0.02 m (2 cm)']),
        ex('Lab', 'Finding the spring constant', 'A 6 N load stretches a spring by 0.04 m. What is k?', { bg: 'lab', items: [['line', 0.45, 0.1, 0.45, 0.45, '#6b7280', 3], ['box', 0.4, 0.45, 0.1, 0.12, '#9ca3af', '6 N']] }, [['Force', '6 N'], ['Extension', '0.04 m']], 'k = 6 ÷ 0.04', 'Spring constant', 150, 'N/m', ['k = F ÷ x', '= 6 ÷ 0.04', '= 150 N/m']),
      ],
    },
  });
  Q({
    id: 'efficiency', subject: 'physics', topic: 'Energy transformations', year: 'S3', keywords: 'efficiency energy useful wasted stove bulb engine power',
    title: 'Efficiency',
    formula: `${v('e', 'efficiency')} = <span class="frac"><span>${v('u', 'useful energy out')}</span><span>${v('i', 'total energy in')}</span></span> × 100 %`,
    summary: 'No machine turns all its input into useful output; some is always wasted, mostly as heat. Efficiency is the useful share.',
    vars: [{ sym: 'efficiency', v: 'e', name: 'Useful share', unit: '%' }, { sym: 'useful out', v: 'u', name: 'Energy doing the job', unit: 'J' }, { sym: 'total in', v: 'i', name: 'Energy supplied', unit: 'J' }],
    params: [{ id: 'i', label: 'Energy supplied', min: 100, max: 5000, step: 100, value: 1000, unit: 'J' }, { id: 'u', label: 'Useful energy out', min: 10, max: 5000, step: 10, value: 250, unit: 'J' }],
    x: 'u', y: (p) => Math.min(100, (p.u / p.i) * 100), yLabel: 'efficiency (%)', yUnit: '%',
    calc: (p) => { const u = Math.min(p.u, p.i), e = (u / p.i) * 100; return { res: [['Efficiency', e, '%'], ['Energy wasted', p.i - u, 'J'], ['Useful', u, 'J']], steps: [`efficiency = ${u} ÷ ${p.i} × 100 = <b>${f(e)} %</b>`, p.u > p.i ? '!Useful output cannot be more than the input, so it is capped at 100 %.' : `!${f(p.i - u)} J is wasted, mostly as heat.`] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#fff7ed'); const e = Math.min(1, p.u / p.i), x0 = 16, y0 = H / 2 - 30, w = W - 32;
      K.rr(ctx, x0, y0, w, 60, 8, '#fde68a'); K.text(ctx, 'IN ' + p.i + ' J', x0 + 40, y0 - 12, { size: 11 });
      ctx.fillStyle = '#16a34a'; ctx.beginPath(); ctx.moveTo(x0 + w * 0.5, y0); ctx.lineTo(x0 + w, y0 + 30 - 30 * e); ctx.lineTo(x0 + w, y0 + 30 + 30 * e); ctx.lineTo(x0 + w * 0.5, y0 + 60 * e); ctx.fill();
      ctx.fillStyle = '#f97316'; ctx.fillRect(x0 + w * 0.5, y0 + 60 * e, 24, 60 * (1 - e)); for (let i = 0; i < 3; i++) K.flame(ctx, x0 + w * 0.5 + 12, y0 + 70 + i * 0 + 10, 0.6, t + i);
      K.pill(ctx, 'useful ' + f(e * 100, 3) + ' %', x0 + w - 4, y0 + 78, { align: 'right', size: 11, bg: '#dcfce7' }); K.pill(ctx, 'wasted as heat', x0 + w * 0.5, H - 20, { size: 10, bg: '#ffedd5' });
    },
    predict: { q: 'A machine is 40 % efficient. Out of 1 000 J supplied, how much is wasted?', options: ['400 J', '600 J', '1 000 J'], answer: 1, why: 'Useful = 40 % of 1 000 = 400 J, so 1 000 − 400 = 600 J is wasted.' },
    practice() { const i = R(200, 5000, 100), e = P([10, 20, 25, 35, 40, 60, 80, 90]), u = (i * e) / 100; return { q: `An appliance uses ${i} J and gives ${u} J of useful energy. What is its efficiency?`, answer: e, unit: '%', solution: ['efficiency = useful ÷ total × 100', `= ${u} ÷ ${i} × 100`, `= ${e} %`] }; },
    learn: {
      words: 'Efficiency = useful output ÷ total input, as a percentage.', analogy: 'Pouring water into a leaky bucket: efficiency is the share that is still in the bucket when you arrive.',
      why: 'Efficient stoves, bulbs and engines save fuel and money and reduce pollution and deforestation.',
      used: [['Improved cookstoves', 'Efficient cookstoves deliver more of the fuel’s heat to the pot, cutting the firewood and charcoal families need.'], ['LED lighting', 'LED bulbs turn a far larger share of electricity into light than old filament bulbs, which mostly made heat.'], ['James Watt’s steam engine', 'In the 1760s–70s James Watt’s separate condenser made steam engines several times more efficient, powering the industrial revolution.']],
      steps: ['Find total energy (or power) in.', 'Find useful energy (or power) out.', 'Divide useful by total, × 100.', 'Efficiency is always below 100 %.'], mistakes: ['Dividing input by output.', 'Getting more than 100 %: check the numbers.'],
      ex: [
        ex('Kitchen', 'A charcoal stove', 'A stove burns charcoal releasing 20 000 kJ; 5 000 kJ heats the food.', { bg: 'room', items: [['box', 0.3, 0.45, 0.26, 0.25, '#6b7280', 'pot'], ['flame', 0.43, 0.78]] }, [['Energy in', '20 000 kJ'], ['Useful', '5 000 kJ']], '5 000 ÷ 20 000 × 100', 'Efficiency', 25, '%', ['e = useful ÷ total × 100', '= 0.25 × 100', '= 25 %']),
        ex('Home', 'An LED bulb', 'An LED bulb uses 10 J each second and gives 4 J of light.', { bg: 'night', items: [['house', 0.5, 0.78, 1.6], ['bulb', 0.5, 0.55, 8]] }, [['Energy in', '10 J'], ['Light out', '4 J']], '4 ÷ 10 × 100', 'Efficiency', 40, '%', ['e = 4 ÷ 10 × 100', '= 40 %']),
        ex('Transport', 'A moto engine', 'A moto engine gets 100 kJ from fuel and gives 25 kJ of movement energy.', { bg: 'out', items: [['road', 0.76], ['moto', 0.45, 0.86, 1.1, { move: 0.15 }]] }, [['Energy in', '100 kJ'], ['Useful', '25 kJ']], '25 ÷ 100 × 100', 'Efficiency', 25, '%', ['e = 25 ÷ 100 × 100', '= 25 % (the rest heats the engine and air)']),
      ],
    },
  });
  Q({
    id: 'dilution', subject: 'chemistry', topic: 'Solutions', year: 'S3', keywords: 'dilution concentration c1v1 stock solution',
    title: 'Dilution: c₁V₁ = c₂V₂',
    formula: `${v('c1', 'c<sub>1</sub>')}${v('V1', 'V<sub>1</sub>')} = ${v('c2', 'c<sub>2</sub>')}${v('V2', 'V<sub>2</sub>')}`,
    summary: 'Adding water does not change how many moles of solute you have; it only spreads them out. So concentration × volume stays the same.',
    vars: [{ sym: 'c₁', v: 'c1', name: 'Strong (stock) concentration', unit: 'mol/dm³' }, { sym: 'V₁', v: 'V1', name: 'Volume of stock used', unit: 'cm³' }, { sym: 'c₂', v: 'c2', name: 'New concentration', unit: 'mol/dm³' }, { sym: 'V₂', v: 'V2', name: 'Final volume', unit: 'cm³' }],
    params: [{ id: 'c1', sym: 'c₁', label: 'Stock concentration', min: 0.5, max: 5, step: 0.1, value: 2, unit: 'mol/dm³' }, { id: 'V1', sym: 'V₁', label: 'Stock volume', min: 5, max: 100, step: 5, value: 25, unit: 'cm³' }, { id: 'V2', sym: 'V₂', label: 'Final volume', min: 100, max: 1000, step: 25, value: 250, unit: 'cm³' }],
    x: 'V2', y: (p) => (p.c1 * p.V1) / p.V2, yLabel: 'new concentration', yUnit: 'mol/dm³',
    calc: (p) => ({ res: [['New concentration c₂', (p.c1 * p.V1) / p.V2, 'mol/dm³'], ['Water to add', p.V2 - p.V1, 'cm³'], ['Dilution factor', p.V2 / p.V1, '×']], steps: [`c₂ = c₁V₁ ÷ V₂ = ${p.c1} × ${p.V1} ÷ ${p.V2} = <b>${f((p.c1 * p.V1) / p.V2)} mol/dm³</b>`] }),
    art(ctx, W, H, p) {
      panel(ctx, W, H, '#f0fdf4'); const bot = H - 26, draw = (x, w, vol, c, lab) => { const hh = (vol / 1000) * (H - 80); ctx.fillStyle = U.alpha('#16a34a', Math.min(0.9, 0.12 + c * 0.18)); ctx.fillRect(x, bot - hh, w, hh); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(x, 40, w, bot - 40); K.text(ctx, lab, x + w / 2, 28, { size: 10, align: 'center' }); };
      draw(20, W * 0.25, p.V1 * 4, p.c1, f(p.c1, 2) + ' M'); U.arrow(ctx, W * 0.32, H / 2, W * 0.45, H / 2, INK, 2); draw(W * 0.5, W * 0.4, p.V2, (p.c1 * p.V1) / p.V2, f((p.c1 * p.V1) / p.V2, 2) + ' M');
    },
    predict: { q: 'You dilute 10 cm³ of solution to 100 cm³. What happens to the concentration?', options: ['10 times weaker', '10 times stronger', 'Unchanged'], answer: 0, why: 'The volume grows 10 times with the same moles, so c₂ = c₁ ÷ 10.' },
    practice() { const c1 = P([1, 2, 5]), V1 = P([10, 20, 25, 50]), V2 = P([100, 200, 250, 500]); return { q: `${V1} cm³ of ${c1} mol/dm³ acid is diluted to ${V2} cm³. What is the new concentration?`, answer: (c1 * V1) / V2, unit: 'mol/dm³', solution: ['c₂ = c₁V₁ ÷ V₂', `= ${c1} × ${V1} ÷ ${V2}`, `= ${f((c1 * V1) / V2, 4)} mol/dm³`] }; },
    learn: {
      words: 'Strength × volume before = strength × volume after.', analogy: 'Mixing a cup of strong juice concentrate into a jug of water: the same juice, spread through more water.',
      why: 'Labs, clinics and farms buy concentrated stock and dilute it accurately to safe working strengths.',
      used: [['Hospital disinfectants', 'Bleach and other disinfectants are diluted to set strengths for cleaning wards safely.'], ['Pesticide spraying', 'Farmers dilute concentrated pesticide in knapsack sprayers according to label instructions using this rule.'], ['Science labs', 'Teachers prepare class solutions from stock bottles by dilution.']],
      steps: ['Write c₁, V₁ and the target c₂ or V₂.', 'Multiply c₁ × V₁.', 'Divide by the known c₂ or V₂.', 'Volumes just need the same unit on both sides.'], mistakes: ['Mixing cm³ and dm³ on different sides.', 'Thinking water added = V₂ (it is V₂ − V₁).'],
      ex: [
        ex('Hospital', 'Diluting disinfectant', '50 cm³ of 2 mol/dm³ disinfectant is diluted to 1 000 cm³.', { bg: 'room', items: [['box', 0.2, 0.5, 0.1, 0.24, '#facc15', 'stock'], ['box', 0.5, 0.35, 0.2, 0.39, '#fef9c3', 'bucket']] }, [['c₁', '2 mol/dm³'], ['V₁', '50 cm³'], ['V₂', '1 000 cm³']], 'c₂ = 2 × 50 ÷ 1 000', 'New concentration', 0.1, 'mol/dm³', ['c₂ = c₁V₁ ÷ V₂', '= 100 ÷ 1 000', '= 0.1 mol/dm³']),
        ex('Farm', 'Mixing a sprayer', 'A label says to make 0.05 mol/dm³ in a 15 000 cm³ sprayer from 1.5 mol/dm³ concentrate. How much concentrate?', { bg: 'field', items: [['person', 0.4, 0.8, 1, { shirt: '#16a34a' }], ['box', 0.48, 0.45, 0.1, 0.2, '#facc15', 'tank']] }, [['c₁', '1.5 mol/dm³'], ['c₂', '0.05 mol/dm³'], ['V₂', '15 000 cm³']], 'V₁ = 0.05 × 15 000 ÷ 1.5', 'Concentrate needed', 500, 'cm³', ['V₁ = c₂V₂ ÷ c₁', '= 750 ÷ 1.5', '= 500 cm³']),
        ex('School lab', 'Preparing class acid', '20 cm³ of 5 mol/dm³ acid is diluted to 500 cm³.', { bg: 'lab', items: [['box', 0.35, 0.45, 0.2, 0.3, '#fee2e2', 'acid']] }, [['c₁', '5 mol/dm³'], ['V₁', '20 cm³'], ['V₂', '500 cm³']], 'c₂ = 5 × 20 ÷ 500', 'New concentration', 0.2, 'mol/dm³', ['c₂ = 100 ÷ 500', '= 0.2 mol/dm³']),
      ],
    },
  });
  Q({
    id: 'cylinder', subject: 'computing', topic: 'Mathematics · Mensuration', year: 'S3', keywords: 'volume cylinder tank pipe capacity litres',
    title: 'Volume of a cylinder',
    formula: `${v('V')} = π${v('r')}<sup>2</sup>${v('h')}`,
    summary: 'A cylinder is a stack of identical circles. Its volume is the area of the circle multiplied by the height.',
    vars: [{ sym: 'V', name: 'Volume', unit: 'm³' }, { sym: 'r', name: 'Radius of the base', unit: 'm' }, { sym: 'h', name: 'Height', unit: 'm' }],
    params: [{ id: 'r', sym: 'r', label: 'Radius', min: 0.2, max: 2, step: 0.05, value: 0.6, unit: 'm' }, { id: 'h', sym: 'h', label: 'Height', min: 0.5, max: 4, step: 0.1, value: 1.5, unit: 'm' }],
    x: 'r', y: (p) => Math.PI * p.r * p.r * p.h, yLabel: 'volume (m³)', yUnit: 'm³',
    calc: (p) => { const V = Math.PI * p.r * p.r * p.h; return { res: [['Volume V', V, 'm³'], ['In litres', V * 1000, 'L'], ['Jerrycans (20 L)', Math.floor((V * 1000) / 20), '']], steps: [`V = 3.14 × ${p.r}² × ${p.h} = <b>${f(V)} m³</b>`, `× 1 000 = <b>${f(V * 1000)} L</b>`] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#eff6ff'); const sc = Math.min((W - 60) / 4, (H - 70) / 4.6), cx = W / 2, rw = p.r * sc, hh = p.h * sc, bot = H - 26, lvl = (Math.sin(t * 0.6) + 1) / 2;
      ctx.fillStyle = '#93c5fd'; ctx.fillRect(cx - rw, bot - hh * lvl, rw * 2, hh * lvl); ctx.beginPath(); ctx.ellipse(cx, bot - hh * lvl, rw, rw * 0.25, 0, 0, 7); ctx.fillStyle = '#60a5fa'; ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(cx, bot - hh, rw, rw * 0.25, 0, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.ellipse(cx, bot, rw, rw * 0.25, 0, 0, Math.PI); ctx.stroke();
      U.line(ctx, [[cx - rw, bot - hh], [cx - rw, bot]], INK, 2); U.line(ctx, [[cx + rw, bot - hh], [cx + rw, bot]], INK, 2);
      K.pill(ctx, f(Math.PI * p.r * p.r * p.h * 1000 * lvl, 3) + ' L', cx, 18, { size: 11 });
    },
    predict: { q: 'You double the radius of a water tank and keep the height. What happens to the volume?', options: ['It doubles', 'It becomes four times bigger', 'It stays the same'], answer: 1, why: 'Volume uses r². Doubling r gives 2² = 4 times the base area and so 4 times the volume.' },
    practice() { const r = R(0.3, 1.5, 0.1), h = R(0.5, 3, 0.1), V = 3.14 * r * r * h * 1000; return { q: `A cylindrical tank has radius ${r} m and height ${h} m. How many litres does it hold? (π = 3.14)`, answer: V, unit: 'L', tol: 0.01, solution: ['V = πr²h', `= 3.14 × ${r}² × ${h} = ${f(V / 1000, 4)} m³`, `= ${f(V, 4)} L`] }; },
    learn: {
      words: 'Volume = area of the circle × height.', analogy: 'Stack coins into a tower: the volume is one coin’s area times how tall the tower is.',
      why: 'Water tanks, pipes, cans, silos and wells are cylinders; their volume tells you how much they hold.',
      used: [['Rainwater harvesting', 'Families and schools size rainwater tanks with V = πr²h to store enough water for the dry season.'], ['Archimedes’ favourite result', 'Archimedes proved that a sphere has two thirds of the volume of the cylinder around it, and asked for it on his tombstone.'], ['Engine capacity', 'Engine sizes like “125 cc” are the volume of the cylinders where fuel burns.']],
      steps: ['Find the radius (half the diameter).', 'Square it and multiply by π.', 'Multiply by the height.', '1 m³ = 1 000 litres.'], mistakes: ['Using the diameter instead of the radius.', 'Forgetting to convert m³ to litres.'],
      ex: [
        ex('Water', 'A school water tank', 'A tank has radius 1 m and height 2 m.', { bg: 'out', items: [['box', 0.35, 0.3, 0.25, 0.44, '#60a5fa', 'tank'], ['house', 0.8, 0.78, 1]] }, [['Radius', '1 m'], ['Height', '2 m']], 'V = 3.14 × 1² × 2', 'Volume', 6.28, 'm³', ['V = πr²h', '= 6.28 m³', '= 6 280 litres']),
        ex('Kitchen', 'A tin of tomato paste', 'A tin has radius 4 cm and height 10 cm.', { bg: 'room', items: [['box', 0.4, 0.4, 0.14, 0.3, '#dc2626', 'tin', { fg: '#ffffff' }]] }, [['Radius', '4 cm'], ['Height', '10 cm']], 'V = 3.14 × 4² × 10', 'Volume', 502.4, 'cm³', ['V = 3.14 × 16 × 10', '= 502.4 cm³']),
        ex('Village', 'A water well', 'A well is 1.2 m across (radius 0.6 m) and holds water 5 m deep.', { bg: 'out', items: [['box', 0.4, 0.55, 0.2, 0.2, '#78716c'], ['person', 0.7, 0.8, 1, { shirt: '#f97316' }]] }, [['Radius', '0.6 m'], ['Water depth', '5 m']], 'V = 3.14 × 0.6² × 5', 'Water in the well', 3.14 * 0.36 * 5, 'm³', ['V = 3.14 × 0.36 × 5', '= 5.65 m³ (5 652 L)']),
      ],
    },
  });

  /* ======================= SENIOR 4 ======================= */
  Q({
    id: 'newton2', subject: 'physics', topic: 'Dynamics', year: 'S4', keywords: 'newton second law force mass acceleration',
    title: 'Newton’s second law',
    formula: `${v('F')} = ${v('m')}${v('a')}`,
    summary: 'A resultant force makes a mass speed up, slow down or turn. The bigger the mass, the more force is needed for the same acceleration.',
    vars: [{ sym: 'F', name: 'Resultant force', unit: 'N' }, { sym: 'm', name: 'Mass', unit: 'kg' }, { sym: 'a', name: 'Acceleration', unit: 'm/s²' }],
    params: [{ id: 'F', sym: 'F', label: 'Push', min: 10, max: 2000, step: 10, value: 600, unit: 'N' }, { id: 'm', sym: 'm', label: 'Mass', min: 10, max: 1500, step: 10, value: 200, unit: 'kg' }],
    x: 'F', y: (p) => p.F / p.m, yLabel: 'acceleration (m/s²)', yUnit: 'm/s²',
    calc: (p) => ({ res: [['Acceleration a', p.F / p.m, 'm/s²'], ['Speed after 5 s', (p.F / p.m) * 5, 'm/s'], ['Distance in 5 s', 0.5 * (p.F / p.m) * 25, 'm']], steps: [`a = F ÷ m = ${p.F} ÷ ${p.m} = <b>${f(p.F / p.m)} m/s²</b>`] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#f8fafc'); ctx.fillStyle = '#9ca3af'; ctx.fillRect(0, H - 30, W, 30);
      const a = p.F / p.m, tau = t % 3, x = 30 + Math.min(W - 120, 0.5 * a * tau * tau * 14), bw = 30 + Math.sqrt(p.m) * 2;
      K.rr(ctx, x, H - 30 - bw * 0.7, bw, bw * 0.7, 4, '#2563eb'); K.text(ctx, p.m + ' kg', x + bw / 2, H - 30 - bw * 0.35, { size: 10, align: 'center', color: '#ffffff' });
      K.person(ctx, x - 14, H - 30, 0.8, { shirt: '#dc2626', arm: -1.6, arm2: -1.4 }); U.arrow(ctx, x - 4, H - 30 - bw * 0.35, x + 14, H - 30 - bw * 0.35, '#facc15', 3);
      K.pill(ctx, 'a = ' + f(a, 3) + ' m/s²', W / 2, 18, { size: 11 });
    },
    predict: { q: 'The same push is applied to an empty and a fully loaded cart. Which accelerates more?', options: ['The empty cart', 'The loaded cart', 'Both the same'], answer: 0, why: 'a = F ÷ m. The empty cart has less mass, so the same force gives it more acceleration.' },
    practice() { const m = R(2, 1200, 2), a = P([0.5, 1, 1.5, 2, 3, 4, 5]); return P([true, false]) ? { q: `What force gives a ${m} kg object an acceleration of ${a} m/s²?`, answer: m * a, unit: 'N', solution: ['F = ma', `= ${m} × ${a}`, `= ${m * a} N`] } : { q: `A ${m * a} N force acts on a ${m} kg mass. What is its acceleration?`, answer: a, unit: 'm/s²', solution: ['a = F ÷ m', `= ${m * a} ÷ ${m}`, `= ${a} m/s²`] }; },
    learn: {
      words: 'Force = mass × acceleration.', analogy: 'Pushing an empty wheelbarrow gets it moving fast; the same push on a full one barely moves it.',
      why: 'This is the core law of mechanics, used to design vehicles, rockets, lifts, sports equipment and safety systems.',
      used: [['Newton’s Principia', 'Isaac Newton published his three laws of motion in 1687; this second law links force and motion.'], ['Rocket launches', 'Space agencies calculate the thrust needed to accelerate a rocket’s mass off the launch pad.'], ['Car safety', 'Engineers use F = ma to find the forces on passengers during sudden stops and design seatbelts to match.']],
      steps: ['Find the resultant (overall) force.', 'Find the mass in kg.', 'Use F = ma, or a = F ÷ m, or m = F ÷ a.', 'Units: N, kg, m/s².'], mistakes: ['Using weight in N as mass.', 'Ignoring friction when finding the resultant force.'],
      ex: [
        ex('Transport', 'A moto taxi pulling away', 'A moto with rider and passenger has mass 250 kg and the engine gives a 750 N resultant force.', { bg: 'out', items: [['road', 0.76], ['moto', 0.4, 0.86, 1.1, { move: 0.2 }]] }, [['Force', '750 N'], ['Mass', '250 kg']], 'a = 750 ÷ 250', 'Acceleration', 3, 'm/s²', ['a = F ÷ m', '= 750 ÷ 250', '= 3 m/s²']),
        ex('Sport', 'Kicking a football', 'A 0.45 kg football gets an acceleration of 400 m/s² during a kick.', { bg: 'out', ground: '#4c9a3c', items: [['person', 0.3, 0.8, 1, { shirt: '#facc15' }], ['ball', 0.45, 0.72, { move: 0.1 }]] }, [['Mass', '0.45 kg'], ['Acceleration', '400 m/s²']], 'F = 0.45 × 400', 'Force of the kick', 180, 'N', ['F = ma', '= 0.45 × 400', '= 180 N']),
        ex('Market', 'Pushing a loaded cart', 'A trader pushes a 120 kg cart with a resultant force of 60 N.', { bg: 'out', items: [['box', 0.4, 0.58, 0.25, 0.14, '#a16207', 'cart', { fg: '#ffffff' }], ['person', 0.3, 0.8, 1, { shirt: '#be185d', arm: -1.6 }]] }, [['Force', '60 N'], ['Mass', '120 kg']], 'a = 60 ÷ 120', 'Acceleration', 0.5, 'm/s²', ['a = F ÷ m', '= 60 ÷ 120', '= 0.5 m/s²']),
      ],
    },
  });
  Q({
    id: 'lens', subject: 'physics', topic: 'Optical instruments', year: 'S4', keywords: 'lens focal length image object distance magnification camera eye',
    title: 'The lens formula',
    formula: `<span class="frac"><span>1</span><span>${v('f')}</span></span> = <span class="frac"><span>1</span><span>${v('u')}</span></span> + <span class="frac"><span>1</span><span>${v('vv', 'v')}</span></span>`,
    summary: 'A converging lens bends light to form an image. Knowing the focal length and how far away the object is tells you where the image forms and how big it is.',
    vars: [{ sym: 'f', name: 'Focal length of the lens', unit: 'cm' }, { sym: 'u', name: 'Object distance', unit: 'cm' }, { sym: 'v', v: 'vv', name: 'Image distance', unit: 'cm' }],
    params: [{ id: 'f', sym: 'f', label: 'Focal length', min: 5, max: 20, step: 1, value: 10, unit: 'cm' }, { id: 'u', sym: 'u', label: 'Object distance', min: 12, max: 60, step: 1, value: 30, unit: 'cm' }],
    x: 'u', y: (p) => (p.u * p.f) / (p.u - p.f), yLabel: 'image distance (cm)', yUnit: 'cm',
    calc: (p) => { const vv = (p.u * p.f) / (p.u - p.f), M = vv / p.u; return { res: [['Image distance v', vv, 'cm'], ['Magnification', M, '×'], ['Image is', M > 1 ? 'Bigger, upside down' : 'Smaller, upside down', '']], steps: [`1/v = 1/${p.f} − 1/${p.u} = ${f(1 / p.f - 1 / p.u, 4)}`, `v = <b>${f(vv)} cm</b>, magnification = v ÷ u = ${f(M)}`] }; },
    art(ctx, W, H, p) {
      panel(ctx, W, H, '#f8fafc'); const cy = H / 2, cx = W * 0.45, sc = (W * 0.42) / 60, vv = (p.u * p.f) / (p.u - p.f), ox = cx - p.u * sc, ix = cx + Math.min(vv, 60) * sc, oh = 40, ih = -oh * (vv / p.u);
      U.line(ctx, [[0, cy], [W, cy]], '#9ca3af', 1); ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(cx, cy, 6, 60, 0, 0, 7); ctx.stroke();
      [cx - p.f * sc, cx + p.f * sc].forEach((x) => U.dot(ctx, x, cy, 3, INK));
      U.arrow(ctx, ox, cy, ox, cy - oh, '#dc2626', 3); U.line(ctx, [[ox, cy - oh], [cx, cy - oh], [ix, cy - ih]], '#f59e0b', 1.5); U.line(ctx, [[ox, cy - oh], [ix, cy - ih]], '#f59e0b', 1.5);
      if (vv <= 60) U.arrow(ctx, ix, cy, ix, cy - ih, '#16a34a', 3);
      K.text(ctx, 'object', ox, cy + 14, { size: 10, align: 'center' }); K.text(ctx, 'image', Math.min(ix, W - 20), cy + 14 + 0, { size: 10, align: 'center' });
    },
    predict: { q: 'You move an object closer to a converging lens (but still outside its focal point). What happens to the image?', options: ['It moves further away and gets bigger', 'It moves closer and gets smaller', 'Nothing changes'], answer: 0, why: 'As u decreases towards f, 1/v = 1/f − 1/u gets smaller, so v grows and magnification v ÷ u increases. That is how projectors make big images.' },
    practice() { const fl = P([5, 10, 15, 20]), u = fl + P([5, 10, 15, 20, 30]), vv = (u * fl) / (u - fl); return { q: `An object is ${u} cm from a converging lens of focal length ${fl} cm. Where is the image?`, answer: vv, unit: 'cm', solution: ['1/v = 1/f − 1/u', `= 1/${fl} − 1/${u}`, `v = ${f(vv, 4)} cm`] }; },
    learn: {
      words: 'One over focal length = one over object distance + one over image distance.', analogy: 'A magnifying glass focuses sunlight to a hot spot at one point: that distance is its focal length.',
      why: 'Lenses are in eyes, glasses, cameras, phones, microscopes and projectors. This formula is how they are designed.',
      used: [['Spectacles', 'Opticians choose lenses with the right focal length to correct short and long sight for millions of people.'], ['The microscope', 'In the 1670s Antonie van Leeuwenhoek used tiny powerful lenses to see bacteria for the first time.'], ['Phone cameras', 'Phone cameras move a tiny lens to change the image distance and bring objects into focus.']],
      steps: ['Write f and u (real-is-positive for this course).', 'Work out 1/v = 1/f − 1/u.', 'Flip to find v.', 'Magnification = v ÷ u.'], mistakes: ['Forgetting to flip 1/v at the end.', 'Using the formula when the object is inside the focal length without care (virtual image).'],
      ex: [
        ex('Photography', 'Focusing a camera', 'A camera lens has f = 5 cm and photographs a person 200 cm away.', { bg: 'out', items: [['person', 0.75, 0.8, 1, { shirt: '#ea580c' }], ['box', 0.2, 0.5, 0.14, 0.12, '#111827', 'cam', { fg: '#ffffff' }]] }, [['f', '5 cm'], ['u', '200 cm']], '1/v = 1/5 − 1/200', 'Image distance', (200 * 5) / 195, 'cm', ['1/v = 0.2 − 0.005 = 0.195', 'v = 5.13 cm']),
        ex('School', 'A projector', 'A projector lens with f = 10 cm has the slide 10.5 cm away.', { bg: 'room', items: [['box', 0.15, 0.5, 0.14, 0.12, '#475569', 'projector', { fg: '#ffffff' }], ['box', 0.55, 0.15, 0.35, 0.4, '#ffffff', 'screen']] }, [['f', '10 cm'], ['u', '10.5 cm']], '1/v = 1/10 − 1/10.5', 'Image distance', 210, 'cm', ['1/v = 0.1 − 0.0952 = 0.00476', 'v = 210 cm (magnification 20×)']),
        ex('Lab', 'A magnifying lens image', 'An object is 30 cm from a lens with f = 15 cm.', { bg: 'lab', items: [['circle', 0.5, 0.5, 30, 'rgba(191,219,254,.6)'], ['box', 0.2, 0.5, 0.04, 0.15, '#dc2626']] }, [['f', '15 cm'], ['u', '30 cm']], '1/v = 1/15 − 1/30', 'Image distance', 30, 'cm', ['1/v = 1/30', 'v = 30 cm (same size, upside down)']),
      ],
    },
  });
  Q({
    id: 'resistors', subject: 'physics', topic: 'Direct current circuits', year: 'S4', keywords: 'resistors series parallel combined resistance circuit',
    title: 'Resistors in series and parallel',
    formula: `${v('Rs', 'R<sub>series</sub>')} = ${v('R1', 'R<sub>1</sub>')} + ${v('R2', 'R<sub>2</sub>')} ,&nbsp; <span class="frac"><span>1</span><span>${v('Rp', 'R<sub>parallel</sub>')}</span></span> = <span class="frac"><span>1</span><span>${v('R1', 'R<sub>1</sub>')}</span></span> + <span class="frac"><span>1</span><span>${v('R2', 'R<sub>2</sub>')}</span></span>`,
    summary: 'In series, current must pass through every resistor, so resistances add up. In parallel, current has extra paths, so the total resistance is smaller than either one.',
    vars: [{ sym: 'R₁, R₂', v: 'R1', name: 'The two resistors', unit: 'Ω' }, { sym: 'R_series', v: 'Rs', name: 'Total in series', unit: 'Ω' }, { sym: 'R_parallel', v: 'Rp', name: 'Total in parallel', unit: 'Ω' }],
    params: [{ id: 'R1', sym: 'R₁', label: 'Resistor 1', min: 1, max: 100, step: 1, value: 30, unit: 'Ω' }, { id: 'R2', sym: 'R₂', label: 'Resistor 2', min: 1, max: 100, step: 1, value: 60, unit: 'Ω' }, { id: 'V', label: 'Battery', min: 1.5, max: 24, step: 0.5, value: 12, unit: 'V' }],
    x: 'R2', y: (p) => (p.R1 * p.R2) / (p.R1 + p.R2), yLabel: 'parallel total (Ω)', yUnit: 'Ω',
    calc: (p) => { const s = p.R1 + p.R2, q = (p.R1 * p.R2) / (p.R1 + p.R2); return { res: [['Series total', s, 'Ω'], ['Parallel total', q, 'Ω'], ['Current: series vs parallel', f(p.V / s, 3).replace(/<[^>]+>/g, '') + ' / ' + f(p.V / q, 3).replace(/<[^>]+>/g, ''), 'A']], steps: [`Series: ${p.R1} + ${p.R2} = <b>${s} Ω</b>`, `Parallel: 1/R = 1/${p.R1} + 1/${p.R2} → R = <b>${f(q)} Ω</b>`, '!Homes wire sockets in parallel so each appliance gets the full voltage and can be switched on its own.'] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#f8fafc'); const zig = (x, y, w, lab) => { const pts = [[x, y]]; for (let i = 1; i < 8; i++) pts.push([x + (i * w) / 8, y + (i % 2 ? -6 : 6)]); pts.push([x + w, y]); U.line(ctx, pts, INK, 2); K.text(ctx, lab, x + w / 2, y - 14, { size: 10, align: 'center' }); };
      K.text(ctx, 'series', 12, 20, { size: 11, align: 'left' }); U.line(ctx, [[10, 44], [30, 44]], INK, 2); zig(30, 44, W * 0.3, p.R1 + 'Ω'); zig(30 + W * 0.3, 44, W * 0.3, p.R2 + 'Ω'); U.line(ctx, [[30 + W * 0.6, 44], [W - 10, 44]], INK, 2);
      const y1 = H * 0.55, y2 = H * 0.8; K.text(ctx, 'parallel', 12, H * 0.42, { size: 11, align: 'left' });
      U.line(ctx, [[10, (y1 + y2) / 2], [40, (y1 + y2) / 2], [40, y1], [W * 0.3, y1]], INK, 2); U.line(ctx, [[40, (y1 + y2) / 2], [40, y2], [W * 0.3, y2]], INK, 2);
      zig(W * 0.3, y1, W * 0.35, p.R1 + 'Ω'); zig(W * 0.3, y2, W * 0.35, p.R2 + 'Ω'); U.line(ctx, [[W * 0.65, y1], [W - 40, y1], [W - 40, y2], [W * 0.65, y2]], INK, 2); U.line(ctx, [[W - 40, (y1 + y2) / 2], [W - 10, (y1 + y2) / 2]], INK, 2);
      const k = (t * 0.5) % 1; U.dot(ctx, 10 + k * (W - 20), 44, 4, '#f59e0b'); U.dot(ctx, W * 0.3 + k * W * 0.35, y1, 4, '#f59e0b'); U.dot(ctx, W * 0.3 + ((k + 0.5) % 1) * W * 0.35, y2, 4, '#f59e0b');
    },
    predict: { q: 'Two 10 Ω resistors are connected in parallel. What is the total resistance?', options: ['20 Ω', '10 Ω', '5 Ω'], answer: 2, why: '1/R = 1/10 + 1/10 = 2/10, so R = 5 Ω. Two equal paths halve the resistance.' },
    practice() { const a = R(2, 60, 2), b = R(2, 60, 2); return P([true, false]) ? { q: `Resistors of ${a} Ω and ${b} Ω are connected in series. What is the total resistance?`, answer: a + b, unit: 'Ω', solution: ['R = R₁ + R₂', `= ${a} + ${b}`, `= ${a + b} Ω`] } : { q: `Resistors of ${a} Ω and ${b} Ω are connected in parallel. What is the total resistance?`, answer: (a * b) / (a + b), unit: 'Ω', solution: ['R = R₁R₂ ÷ (R₁ + R₂)', `= ${a * b} ÷ ${a + b}`, `= ${f((a * b) / (a + b), 4)} Ω`] }; },
    learn: {
      words: 'Series: add them. Parallel: add the reciprocals, then flip.', analogy: 'Series is one long narrow road; parallel is opening a second lane, so traffic flows more easily.',
      why: 'Every electrical device and building is wired with combinations of series and parallel paths. Getting it right keeps circuits safe and working.',
      used: [['House wiring', 'Sockets and lights in homes are wired in parallel so each gets the full mains voltage and one fault does not switch off the rest.'], ['Kirchhoff’s laws', 'In 1845 Gustav Kirchhoff set out the rules for current and voltage in networks that lead to these formulas.'], ['Christmas and decoration lights', 'Old strings of bulbs in series all went out when one failed; modern strings use parallel paths.']],
      steps: ['Decide whether the resistors are in series or parallel.', 'Series: R = R₁ + R₂ + …', 'Parallel: 1/R = 1/R₁ + 1/R₂, then take the reciprocal.', 'Then use I = V ÷ R for the current.'], mistakes: ['Forgetting to flip 1/R at the end.', 'Expecting parallel resistance to be bigger than the smallest resistor.'],
      ex: [
        ex('Home', 'Two lamps in parallel', 'Two lamps of 240 Ω each are connected in parallel to the mains.', { bg: 'night', items: [['house', 0.5, 0.78, 1.8], ['bulb', 0.42, 0.55, 7], ['bulb', 0.58, 0.55, 7]] }, [['R₁', '240 Ω'], ['R₂', '240 Ω'], ['Connection', 'parallel']], '1/R = 1/240 + 1/240', 'Total resistance', 120, 'Ω', ['1/R = 2/240', 'R = 120 Ω']),
        ex('Electronics', 'Resistors in series', 'A 100 Ω and a 220 Ω resistor are in series on a circuit board.', { bg: 'lab', items: [['box', 0.15, 0.45, 0.7, 0.2, '#16a34a', '100 Ω — 220 Ω', { fg: '#ffffff' }]] }, [['R₁', '100 Ω'], ['R₂', '220 Ω'], ['Connection', 'series']], 'R = 100 + 220', 'Total resistance', 320, 'Ω', ['R = R₁ + R₂', '= 320 Ω']),
        ex('Car', 'Headlamps in parallel', 'A car has two 3 Ω headlamps in parallel on 12 V. What current flows from the battery?', { bg: 'night', items: [['box', 0.3, 0.55, 0.4, 0.16, '#dc2626', 'car', { fg: '#ffffff' }], ['bulb', 0.72, 0.6, 6]] }, [['Each lamp', '3 Ω'], ['Parallel total', '1.5 Ω'], ['Voltage', '12 V']], 'I = 12 ÷ 1.5', 'Battery current', 8, 'A', ['R = 3 × 3 ÷ 6 = 1.5 Ω', 'I = V ÷ R = 12 ÷ 1.5', '= 8 A']),
      ],
    },
  });
  Q({
    id: 'circular', subject: 'physics', topic: 'Uniform circular motion', year: 'S4', keywords: 'circular motion centripetal force bend roundabout satellite',
    title: 'Centripetal force',
    formula: `${v('F')} = <span class="frac"><span>${v('m')}${v('vv', 'v')}<sup>2</sup></span><span>${v('r')}</span></span>`,
    summary: 'Anything moving in a circle needs a force pointing to the centre. Faster speed or a tighter bend needs much more force.',
    vars: [{ sym: 'F', name: 'Centripetal force (towards the centre)', unit: 'N' }, { sym: 'm', name: 'Mass', unit: 'kg' }, { sym: 'v', v: 'vv', name: 'Speed', unit: 'm/s' }, { sym: 'r', name: 'Radius of the circle', unit: 'm' }],
    params: [{ id: 'v', sym: 'v', label: 'Speed', min: 2, max: 30, step: 1, value: 12, unit: 'm/s' }, { id: 'm', sym: 'm', label: 'Mass', min: 100, max: 2000, step: 50, value: 250, unit: 'kg' }, { id: 'r', sym: 'r', label: 'Radius of the bend', min: 10, max: 200, step: 5, value: 40, unit: 'm' }],
    x: 'v', y: (p) => (p.m * p.v * p.v) / p.r, yLabel: 'force needed (N)', yUnit: 'N',
    calc: (p) => { const F = (p.m * p.v * p.v) / p.r; return { res: [['Centripetal force', F, 'N'], ['Speed in km/h', p.v * 3.6, 'km/h'], ['Time for one lap', (2 * Math.PI * p.r) / p.v, 's']], steps: [`F = ${p.m} × ${p.v}² ÷ ${p.r} = <b>${f(F)} N</b>`, '!On a road, friction between tyres and road must supply this force. If it cannot, the vehicle slides outwards.'] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#86efac'); const cx = W / 2, cy = H / 2, R0 = Math.min(W, H) * 0.12 + (p.r / 200) * Math.min(W, H) * 0.28;
      ctx.strokeStyle = '#4b5563'; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(cx, cy, R0, 0, 7); ctx.stroke();
      const a = (t * p.v) / Math.max(10, p.r) * 2, x = cx + Math.cos(a) * R0, y = cy + Math.sin(a) * R0; K.circle(ctx, x, y, 7, '#dc2626');
      U.arrow(ctx, x, y, x + (cx - x) * 0.45, y + (cy - y) * 0.45, '#facc15', 3); U.arrow(ctx, x, y, x - Math.sin(a) * 26, y + Math.cos(a) * 26, '#2563eb', 2);
      K.pill(ctx, 'force to centre', W / 2, 16, { size: 10, bg: '#fef9c3' });
    },
    predict: { q: 'A moto doubles its speed around the same bend. How much more sideways grip does it need?', options: ['Twice as much', 'Four times as much', 'The same'], answer: 1, why: 'F = mv²/r. Doubling v multiplies v² by 4, so the tyres must supply four times the force. That is why speeding on bends is so dangerous.' },
    practice() { const m = R(100, 1500, 50), vv = R(5, 25, 1), r = R(10, 150, 5); return { q: `A ${m} kg vehicle takes a bend of radius ${r} m at ${vv} m/s. What centripetal force is needed?`, answer: (m * vv * vv) / r, unit: 'N', solution: ['F = mv² ÷ r', `= ${m} × ${vv * vv} ÷ ${r}`, `= ${f((m * vv * vv) / r, 4)} N`] }; },
    learn: {
      words: 'Force to the centre = mass × speed² ÷ radius.', analogy: 'Swing a ball on a string: the string pulls it inwards. Let go and it flies off in a straight line.',
      why: 'It explains safe speeds on bends and roundabouts, how satellites orbit and how washing machines spin water out of clothes.',
      used: [['Christiaan Huygens', 'In 1673 Christiaan Huygens published the formula for the force needed for circular motion.'], ['Road design', 'Engineers bank (tilt) curves and set speed limits so friction can provide the needed force.'], ['Satellites', 'Communication and weather satellites stay in orbit because gravity provides exactly the centripetal force for their speed.']],
      steps: ['Write m, v and r.', 'Square the speed.', 'Multiply by m, divide by r.', 'Compare with the available friction or tension.'], mistakes: ['Forgetting to square v.', 'Thinking there is an outward force pushing the object (it is the lack of enough inward force).'],
      ex: [
        ex('Roads', 'A moto on a roundabout', 'A 250 kg moto goes round a roundabout of radius 20 m at 8 m/s.', { bg: 'out', items: [['circle', 0.5, 0.6, 50, '#4b5563'], ['circle', 0.5, 0.6, 30, '#86efac'], ['moto', 0.3, 0.75, 0.6]] }, [['Mass', '250 kg'], ['Speed', '8 m/s'], ['Radius', '20 m']], 'F = 250 × 8² ÷ 20', 'Force needed', 800, 'N', ['F = mv² ÷ r', '= 250 × 64 ÷ 20', '= 800 N']),
        ex('Sport', 'A hammer thrower', 'A 7 kg hammer swings at 20 m/s on a 1.6 m radius.', { bg: 'out', ground: '#4c9a3c', items: [['person', 0.45, 0.8, 1, { shirt: '#2563eb', arm: 1.8 }], ['circle', 0.68, 0.55, 8, '#374151']] }, [['Mass', '7 kg'], ['Speed', '20 m/s'], ['Radius', '1.6 m']], 'F = 7 × 20² ÷ 1.6', 'Pull on the wire', 1750, 'N', ['F = 7 × 400 ÷ 1.6', '= 1 750 N']),
        ex('Home', 'A washing machine spin', 'A 0.5 kg wet towel spins at 10 m/s in a drum of radius 0.25 m.', { bg: 'room', items: [['box', 0.3, 0.35, 0.3, 0.4, '#f8fafc', 'washer'], ['circle', 0.45, 0.55, 18, '#bfdbfe']] }, [['Mass', '0.5 kg'], ['Speed', '10 m/s'], ['Radius', '0.25 m']], 'F = 0.5 × 10² ÷ 0.25', 'Force on the towel', 200, 'N', ['F = 0.5 × 100 ÷ 0.25', '= 200 N']),
      ],
    },
  });
  Q({
    id: 'coulomb', subject: 'physics', topic: 'Electric force and field', year: 'S4', keywords: 'coulomb electric force charge static lightning',
    title: 'Coulomb’s law',
    formula: `${v('F')} = ${v('k')}<span class="frac"><span>${v('q1', 'q<sub>1</sub>')}${v('q2', 'q<sub>2</sub>')}</span><span>${v('r')}<sup>2</sup></span></span>`,
    summary: 'Electric charges push or pull each other with a force that grows with the charges and drops quickly with distance: twice as far, a quarter of the force.',
    vars: [{ sym: 'F', name: 'Electric force', unit: 'N' }, { sym: 'k', name: 'Coulomb constant, 8.99 × 10⁹', unit: 'N·m²/C²' }, { sym: 'q₁, q₂', v: 'q1', name: 'The two charges', unit: 'C' }, { sym: 'r', name: 'Distance between them', unit: 'm' }],
    params: [{ id: 'q1', sym: 'q₁', label: 'Charge 1', min: -10, max: 10, step: 0.5, value: 4, unit: 'µC' }, { id: 'q2', sym: 'q₂', label: 'Charge 2', min: -10, max: 10, step: 0.5, value: -3, unit: 'µC' }, { id: 'r', sym: 'r', label: 'Distance', min: 0.05, max: 1, step: 0.01, value: 0.2, unit: 'm' }],
    x: 'r', y: (p) => Math.abs((8.99e9 * p.q1 * 1e-6 * p.q2 * 1e-6) / (p.r * p.r)), yLabel: 'force size (N)', yUnit: 'N',
    calc: (p) => { const F = (8.99e9 * p.q1 * 1e-6 * p.q2 * 1e-6) / (p.r * p.r); return { res: [['Force size', Math.abs(F), 'N'], ['Type', F < 0 ? 'Attract' : F > 0 ? 'Repel' : 'None', ''], ['At double distance', Math.abs(F) / 4, 'N']], steps: [`F = 8.99 × 10⁹ × ${p.q1} × 10⁻⁶ × ${p.q2} × 10⁻⁶ ÷ ${p.r}²`, `= <b>${f(Math.abs(F))} N</b> (${F < 0 ? 'opposite charges attract' : 'like charges repel'})`] }; },
    art(ctx, W, H, p) {
      panel(ctx, W, H, '#f8fafc'); const cy = H / 2, d = 30 + p.r * (W - 90), x1 = W / 2 - d / 2, x2 = W / 2 + d / 2, F = p.q1 * p.q2;
      const ch = (x, q) => { K.circle(ctx, x, cy, 12 + Math.abs(q) * 1.4, q > 0 ? '#ef4444' : q < 0 ? '#3b82f6' : '#9ca3af'); K.text(ctx, q > 0 ? '+' : q < 0 ? '−' : '0', x, cy, { size: 16, align: 'center', color: '#ffffff' }); };
      ch(x1, p.q1); ch(x2, p.q2); const L = Math.min(60, 8 + Math.abs((8.99e9 * F * 1e-12) / (p.r * p.r)) * 4);
      if (F !== 0) { const dir = F < 0 ? 1 : -1; U.arrow(ctx, x1, cy - 30, x1 + dir * L, cy - 30, '#f59e0b', 3); U.arrow(ctx, x2, cy - 30, x2 - dir * L, cy - 30, '#f59e0b', 3); }
      K.pill(ctx, F < 0 ? 'attract' : F > 0 ? 'repel' : 'no force', W / 2, H - 18, { size: 11 });
    },
    predict: { q: 'Two charges are moved twice as far apart. What happens to the force?', options: ['It halves', 'It becomes a quarter', 'It doubles'], answer: 1, why: 'Force depends on 1/r². Doubling r gives 1/2² = 1/4 of the force.' },
    practice() { const q1 = R(1, 9, 1), q2 = R(1, 9, 1), r = P([0.1, 0.2, 0.3, 0.5]); const F = (8.99e9 * q1 * q2 * 1e-12) / (r * r); return { q: `Two charges of ${q1} µC and ${q2} µC are ${r} m apart. What is the force between them? (k = 8.99 × 10⁹)`, answer: F, unit: 'N', solution: ['F = kq₁q₂ ÷ r²', `= 8.99 × 10⁹ × ${q1} × 10⁻⁶ × ${q2} × 10⁻⁶ ÷ ${r}²`, `= ${f(F, 4)} N`] }; },
    learn: {
      words: 'Electric force = k × charge × charge ÷ distance².', analogy: 'Rub a balloon on your hair and it pulls your hair up. Move it away and the pull fades fast.',
      why: 'Coulomb’s law explains static electricity, lightning, how atoms hold together and how photocopiers and air filters work.',
      used: [['Charles-Augustin de Coulomb', 'In 1785 Coulomb measured electric forces with a delicate torsion balance and found the inverse-square law.'], ['Photocopiers and laser printers', 'Charged drums attract toner powder to exactly where the image should be.'], ['Electrostatic air filters', 'Factories and power stations use charged plates to pull dust and soot out of smoke.']],
      steps: ['Convert charges to coulombs (µC × 10⁻⁶).', 'Square the distance in metres.', 'F = k q₁ q₂ ÷ r².', 'Like charges repel; unlike charges attract.'], mistakes: ['Forgetting to square r.', 'Forgetting the 10⁻⁶ for microcoulombs.'],
      ex: [
        ex('Lab', 'Two charged spheres', 'Two spheres carry 2 µC each and are 0.3 m apart.', { bg: 'lab', items: [['circle', 0.35, 0.45, 14, '#ef4444'], ['circle', 0.65, 0.45, 14, '#ef4444']] }, [['q₁, q₂', '2 µC each'], ['r', '0.3 m']], 'F = 8.99 × 10⁹ × (2 × 10⁻⁶)² ÷ 0.3²', 'Force', (8.99e9 * 4e-12) / 0.09, 'N', ['F = 8.99e9 × 4e-12 ÷ 0.09', '= 0.40 N (repel)']),
        ex('Weather', 'Charges in a thundercloud', 'Two cloud regions of +20 C and −20 C are 1 000 m apart.', { bg: 'night', items: [['cloud', 0.2, 0.25, 1.4], ['cloud', 0.6, 0.35, 1.4], ['line', 0.5, 0.45, 0.45, 0.74, '#facc15', 3]] }, [['q₁, q₂', '+20 C and −20 C'], ['r', '1 000 m']], 'F = 8.99 × 10⁹ × 20 × 20 ÷ 1 000²', 'Force', (8.99e9 * 400) / 1e6, 'N', ['F = 8.99e9 × 400 ÷ 1e6', '= 3 596 000 N (attract)']),
        ex('Home', 'Static on a comb', 'A comb (−0.01 µC) is 0.02 m from a bit of paper with +0.01 µC induced.', { bg: 'room', items: [['box', 0.3, 0.35, 0.3, 0.06, '#111827'], ['box', 0.42, 0.6, 0.06, 0.04, '#ffffff']] }, [['q₁, q₂', '−0.01 µC and +0.01 µC'], ['r', '0.02 m']], 'F = 8.99 × 10⁹ × 10⁻⁸ × 10⁻⁸ ÷ 0.02²', 'Force', (8.99e9 * 1e-16) / 0.0004, 'N', ['F = 8.99e9 × 1e-16 ÷ 4e-4', '= 0.0022 N, enough to lift paper']),
      ],
    },
  });
  Q({
    id: 'molar-volume', subject: 'chemistry', topic: 'The mole and gases', year: 'S4', keywords: 'molar volume gas moles 24 dm3 stoichiometry',
    title: 'Molar volume of gases',
    formula: `${v('V')} = ${v('n')} × ${v('Vm', 'V<sub>m</sub>')}`,
    summary: 'One mole of any gas takes up about 24 dm³ at room temperature and pressure, whatever the gas. So volumes of gas can be turned straight into moles.',
    vars: [{ sym: 'V', name: 'Volume of gas', unit: 'dm³' }, { sym: 'n', name: 'Amount', unit: 'mol' }, { sym: 'Vm', name: 'Molar volume (24 dm³ at room conditions)', unit: 'dm³/mol' }],
    params: [{ id: 'n', sym: 'n', label: 'Amount of gas', min: 0.05, max: 5, step: 0.05, value: 0.5, unit: 'mol' }, { id: 'Vm', sym: 'Vm', label: 'Conditions', min: 22.4, max: 24, step: 1.6, value: 24, display: (x) => (x > 23 ? '24 dm³/mol (room)' : '22.4 dm³/mol (STP)') }],
    x: 'n', y: (p) => p.n * p.Vm, yLabel: 'volume (dm³)', yUnit: 'dm³',
    calc: (p) => ({ res: [['Volume V', p.n * p.Vm, 'dm³'], ['In cm³', p.n * p.Vm * 1000, 'cm³'], ['Mass if CO₂', p.n * 44, 'g']], steps: [`V = ${p.n} × ${p.Vm} = <b>${f(p.n * p.Vm)} dm³</b>`] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#f0f9ff'); const r = 12 + Math.sqrt(p.n * p.Vm) * 9 + Math.sin(t * 2) * 1.5, cx = W / 2, cy = H / 2 - 4;
      K.circle(ctx, cx, cy, r, 'rgba(147,197,253,.75)'); U.line(ctx, [[cx, cy + r], [cx, H - 20]], INK, 1.5);
      const n = Math.round(p.n * 14), rnd = U.seeded(3); for (let i = 0; i < n; i++) { const a = rnd() * 6.28, d = Math.sqrt(rnd()) * (r - 6); U.dot(ctx, cx + Math.cos(a + t * 0.5) * d, cy + Math.sin(a + t * 0.5) * d, 2.5, '#1e3a8a'); }
      K.pill(ctx, f(p.n * p.Vm, 3) + ' dm³', cx, 18, { size: 11 });
    },
    predict: { q: '1 mol of hydrogen and 1 mol of carbon dioxide at the same conditions: which takes up more space?', options: ['Hydrogen', 'Carbon dioxide', 'The same'], answer: 2, why: 'Gas particles are tiny compared with the spaces between them, so 1 mol of any gas fills the same volume (about 24 dm³ at room conditions).' },
    practice() { const n = R(0.1, 3, 0.05); return P([true, false]) ? { q: `What volume does ${n} mol of oxygen occupy at room temperature and pressure? (Vm = 24 dm³/mol)`, answer: n * 24, unit: 'dm³', solution: ['V = n × 24', `= ${n} × 24`, `= ${f(n * 24, 4)} dm³`] } : { q: `How many moles are in ${f(n * 24, 4)} dm³ of nitrogen at room conditions?`, answer: n, unit: 'mol', solution: ['n = V ÷ 24', `= ${f(n * 24, 4)} ÷ 24`, `= ${n} mol`] }; },
    learn: {
      words: 'Gas volume = moles × 24 dm³ (at room conditions).', analogy: 'Gas particles are like a few flies in a big room: what matters is how many flies, not how big each one is.',
      why: 'It lets chemists and engineers predict how much gas a reaction will make, from airbags to fermentation tanks.',
      used: [['Gay-Lussac’s volumes', 'In 1808 Joseph Gay-Lussac found that gases react in simple whole-number volume ratios.'], ['Avogadro’s hypothesis', 'In 1811 Amedeo Avogadro explained this: equal volumes of gases hold equal numbers of particles.'], ['Biogas digesters', 'Engineers estimate the methane volume a farm biogas digester will produce from the moles of gas formed.']],
      steps: ['Find moles n.', 'Choose Vm: 24 dm³ (room) or 22.4 dm³ (0 °C, 1 atm).', 'V = n × Vm.', 'Or n = V ÷ Vm.'], mistakes: ['Using it for liquids or solids.', 'Mixing dm³ and cm³ (24 dm³ = 24 000 cm³).'],
      ex: [
        ex('Cars', 'Gas for an airbag', 'An airbag needs 60 dm³ of nitrogen at room conditions.', { bg: 'room', items: [['box', 0.2, 0.45, 0.3, 0.2, '#dc2626', 'car', { fg: '#ffffff' }], ['circle', 0.6, 0.5, 30, '#f8fafc']] }, [['Volume', '60 dm³'], ['Vm', '24 dm³/mol']], 'n = 60 ÷ 24', 'Moles of N₂', 2.5, 'mol', ['n = V ÷ Vm', '= 60 ÷ 24', '= 2.5 mol']),
        ex('Bakery', 'CO₂ from baking powder', 'Baking powder in a cake releases 0.1 mol of CO₂.', { bg: 'room', items: [['box', 0.3, 0.5, 0.3, 0.2, '#fde68a', 'cake']] }, [['Moles', '0.1 mol'], ['Vm', '24 dm³/mol']], 'V = 0.1 × 24', 'Gas volume', 2.4, 'dm³', ['V = n × Vm', '= 0.1 × 24', '= 2.4 dm³ (makes the cake rise)']),
        ex('Farm', 'Biogas from a digester', 'A digester produces 50 mol of methane in a day.', { bg: 'field', items: [['circle', 0.4, 0.65, 40, '#84cc16'], ['house', 0.8, 0.78, 1]] }, [['Moles', '50 mol'], ['Vm', '24 dm³/mol']], 'V = 50 × 24', 'Methane volume', 1200, 'dm³', ['V = 50 × 24', '= 1 200 dm³ (1.2 m³)']),
      ],
    },
  });
  Q({
    id: 'percent-yield', subject: 'chemistry', topic: 'Stoichiometry', year: 'S4', keywords: 'percentage yield actual theoretical reaction product',
    title: 'Percentage yield',
    formula: `% ${v('y', 'yield')} = <span class="frac"><span>${v('a', 'actual mass')}</span><span>${v('t', 'theoretical mass')}</span></span> × 100`,
    summary: 'A reaction rarely gives all the product the equation predicts. Percentage yield compares what you actually got with what was possible.',
    vars: [{ sym: 'yield', v: 'y', name: 'Percentage yield', unit: '%' }, { sym: 'actual', v: 'a', name: 'Mass of product obtained', unit: 'g' }, { sym: 'theoretical', v: 't', name: 'Maximum possible mass', unit: 'g' }],
    params: [{ id: 't', label: 'Theoretical mass', min: 10, max: 500, step: 10, value: 200, unit: 'g' }, { id: 'a', label: 'Actual mass', min: 1, max: 500, step: 1, value: 150, unit: 'g' }],
    x: 'a', y: (p) => Math.min(100, (p.a / p.t) * 100), yLabel: 'yield (%)', yUnit: '%',
    calc: (p) => { const a = Math.min(p.a, p.t); return { res: [['Percentage yield', (a / p.t) * 100, '%'], ['Product lost', p.t - a, 'g'], ['Actual', a, 'g']], steps: [`yield = ${a} ÷ ${p.t} × 100 = <b>${f((a / p.t) * 100)} %</b>`, '!Losses come from incomplete reactions, side reactions and product left behind during filtering or transfer.'] }; },
    art(ctx, W, H, p) {
      panel(ctx, W, H, '#fefce8'); const e = Math.min(1, p.a / p.t), bw = W * 0.3, base = H - 30, hh = H - 80;
      K.rr(ctx, W * 0.15, base - hh, bw, hh, 6, '#e5e7eb'); K.rr(ctx, W * 0.15, base - hh * e, bw, hh * e, 6, '#f59e0b', null);
      K.text(ctx, 'possible', W * 0.15 + bw / 2, base + 12, { size: 10, align: 'center' }); K.pill(ctx, f(e * 100, 3) + ' %', W * 0.7, H / 2, { size: 13, bg: '#fef3c7' });
    },
    predict: { q: 'Can a careful chemist get a percentage yield above 100 %?', options: ['Yes, with very pure chemicals', 'No; above 100 % means the product is impure or still wet', 'Only for gases'], answer: 1, why: 'You cannot make more product than the reactants allow. A result above 100 % usually means the product still contains water or impurities.' },
    practice() { const t = R(20, 400, 10), y = P([45, 60, 72, 80, 88, 95]), a = +((t * y) / 100).toFixed(1); return { q: `A reaction could make ${t} g of product but only ${a} g is collected. What is the percentage yield?`, answer: (a / t) * 100, unit: '%', solution: ['yield = actual ÷ theoretical × 100', `= ${a} ÷ ${t} × 100`, `= ${f((a / t) * 100, 4)} %`] }; },
    learn: {
      words: 'Yield = what you got ÷ what you could have got, as a percentage.', analogy: 'Baking 20 chapatis from dough meant for 24: your yield is 20 ÷ 24 ≈ 83 %.',
      why: 'Factories making fertiliser, medicines and cement track yield to cut waste and cost.',
      used: [['The Haber process', 'Ammonia plants recycle unreacted gases because each pass converts only a fraction, raising the overall yield.'], ['Medicine manufacture', 'Drug makers improve yields at each step of a synthesis; small gains save large amounts of money.'], ['Green chemistry', 'Since the 1990s chemists have aimed for high-yield, low-waste reactions to protect the environment.']],
      steps: ['Work out the theoretical mass from the equation.', 'Weigh the actual product (dry).', 'Divide actual by theoretical, × 100.', 'Should be at most 100 %.'], mistakes: ['Dividing theoretical by actual.', 'Weighing product while still wet.'],
      ex: [
        ex('Industry', 'Making lime', 'Heating limestone should give 56 kg of quicklime; the kiln gives 50.4 kg.', { bg: 'out', items: [['box', 0.3, 0.4, 0.2, 0.34, '#9ca3af', 'kiln'], ['flame', 0.4, 0.78]] }, [['Theoretical', '56 kg'], ['Actual', '50.4 kg']], '50.4 ÷ 56 × 100', 'Percentage yield', 90, '%', ['yield = 50.4 ÷ 56 × 100', '= 90 %']),
        ex('School lab', 'Copper sulfate crystals', 'A class expects 25 g of crystals and collects 18 g.', { bg: 'lab', items: [['box', 0.35, 0.5, 0.2, 0.2, '#3b82f6', 'crystals', { fg: '#ffffff' }]] }, [['Theoretical', '25 g'], ['Actual', '18 g']], '18 ÷ 25 × 100', 'Percentage yield', 72, '%', ['yield = 18 ÷ 25 × 100', '= 72 %']),
        ex('Kitchen', 'Making soap', 'A soap recipe could make 4 kg; 3.4 kg of soap is cut and dried.', { bg: 'room', items: [['box', 0.3, 0.5, 0.25, 0.18, '#fef3c7', 'soap']] }, [['Theoretical', '4 kg'], ['Actual', '3.4 kg']], '3.4 ÷ 4 × 100', 'Percentage yield', 85, '%', ['yield = 3.4 ÷ 4 × 100', '= 85 %']),
      ],
    },
  });
  Q({
    id: 'sequences', subject: 'computing', topic: 'Mathematics · Sequences', year: 'S4', keywords: 'arithmetic geometric sequence progression nth term',
    title: 'Arithmetic and geometric sequences',
    formula: `${v('an', 'a<sub>n</sub>')} = ${v('a')} + (${v('n')} − 1)${v('d')} ,&nbsp; ${v('gn', 'g<sub>n</sub>')} = ${v('a')}${v('r')}<sup>${v('n')} − 1</sup>`,
    summary: 'An arithmetic sequence adds the same amount each step; a geometric sequence multiplies by the same amount. Over time, multiplying wins by a mile.',
    vars: [{ sym: 'aₙ', v: 'an', name: 'nth term (adding)', unit: '' }, { sym: 'gₙ', v: 'gn', name: 'nth term (multiplying)', unit: '' }, { sym: 'a', name: 'First term', unit: '' }, { sym: 'd', name: 'Common difference', unit: '' }, { sym: 'r', name: 'Common ratio', unit: '' }, { sym: 'n', name: 'Term number', unit: '' }],
    params: [{ id: 'a', sym: 'a', label: 'First term', min: 1, max: 20, step: 1, value: 2 }, { id: 'd', sym: 'd', label: 'Add each step', min: 1, max: 10, step: 1, value: 3 }, { id: 'r', sym: 'r', label: 'Multiply each step', min: 1.1, max: 3, step: 0.1, value: 1.5 }, { id: 'n', sym: 'n', label: 'Term number', min: 1, max: 15, step: 1, value: 8 }],
    x: 'n', y: (p) => p.a * Math.pow(p.r, p.n - 1), yLabel: 'geometric term', yUnit: '',
    calc: (p) => ({ res: [['Arithmetic term', p.a + (p.n - 1) * p.d, ''], ['Geometric term', p.a * Math.pow(p.r, p.n - 1), ''], ['Arithmetic sum', (p.n / 2) * (2 * p.a + (p.n - 1) * p.d), '']], steps: [`aₙ = ${p.a} + (${p.n} − 1) × ${p.d} = <b>${p.a + (p.n - 1) * p.d}</b>`, `gₙ = ${p.a} × ${p.r}^${p.n - 1} = <b>${f(p.a * Math.pow(p.r, p.n - 1))}</b>`] }),
    art(ctx, W, H, p) {
      panel(ctx, W, H, '#f5f3ff'); const n = p.n, mx = Math.max(p.a + (n - 1) * p.d, p.a * Math.pow(p.r, n - 1)), bw = (W - 30) / n, base = H - 26;
      for (let i = 1; i <= n; i++) { const ar = p.a + (i - 1) * p.d, ge = p.a * Math.pow(p.r, i - 1), x = 15 + (i - 1) * bw; K.rr(ctx, x + 2, base - (ar / mx) * (H - 70), bw / 2 - 3, (ar / mx) * (H - 70), 2, '#22c55e', null); K.rr(ctx, x + bw / 2, base - (ge / mx) * (H - 70), bw / 2 - 3, (ge / mx) * (H - 70), 2, '#8b5cf6', null); }
      K.pill(ctx, 'green: + ' + p.d + ' · purple: × ' + p.r, W / 2, 16, { size: 10 });
    },
    predict: { q: 'Which grows bigger after 20 steps: start at 1 and add 100 each time, or start at 1 and double each time?', options: ['Adding 100', 'Doubling', 'About the same'], answer: 1, why: 'Adding gives 1 + 19 × 100 = 1 901. Doubling gives 2¹⁹ = 524 288. Repeated multiplying overtakes adding.' },
    practice() { const a = R(1, 10, 1), d = R(2, 9, 1), n = R(5, 20, 1); return { q: `An arithmetic sequence starts at ${a} and goes up by ${d} each time. What is term number ${n}?`, answer: a + (n - 1) * d, unit: '', tol: 0, abs: 0, solution: ['aₙ = a + (n − 1)d', `= ${a} + ${n - 1} × ${d}`, `= ${a + (n - 1) * d}`] }; },
    learn: {
      words: 'Adding pattern: first term + (n − 1) × difference. Multiplying pattern: first term × ratioⁿ⁻¹.', analogy: 'Saving 500 RWF more every week is arithmetic; a story shared by 2 friends who each share with 2 more is geometric.',
      why: 'Sequences model savings plans, seat rows in stadiums, population growth, viral spread and loan repayments.',
      used: [['Gauss and the sum 1 to 100', 'As a schoolboy, Carl Friedrich Gauss reportedly added 1 to 100 instantly by pairing terms: 50 pairs of 101 = 5 050.'], ['Disease spread', 'Health agencies use geometric growth to warn how fast cases rise when each person infects more than one other.'], ['Stadium seating', 'Seats per row often increase by a fixed number, an arithmetic sequence used to count total capacity.']],
      steps: ['Decide: same difference (adding) or same ratio (multiplying)?', 'Find a and d (or r).', 'Use the nth-term formula.', 'Check with the first few terms.'], mistakes: ['Using n instead of n − 1.', 'Mixing up difference and ratio.'],
      ex: [
        ex('Savings', 'Weekly savings plan', 'A learner saves 200 RWF in week 1 and 50 RWF more each week. How much in week 12?', { bg: 'room', items: [['person', 0.3, 0.8, 1, { shirt: '#f97316' }], ['coins', 0.5, 0.78, 6], ['coins', 0.6, 0.78, 9]] }, [['First term a', '200'], ['Difference d', '50'], ['Week n', '12']], '200 + 11 × 50', 'Week 12 saving', 750, 'RWF', ['aₙ = a + (n − 1)d', '= 200 + 550', '= 750 RWF']),
        ex('Health', 'Bacteria doubling', 'A bacteria colony starts with 100 cells and doubles every hour. How many after 6 hours (term 7)?', { bg: 'lab', items: [['circle', 0.45, 0.5, 30, '#d9f99d'], ['circle', 0.42, 0.48, 4, '#65a30d'], ['circle', 0.5, 0.52, 4, '#65a30d']] }, [['First term', '100'], ['Ratio', '2'], ['Term', '7']], '100 × 2⁶', 'Cells', 6400, '', ['gₙ = a rⁿ⁻¹', '= 100 × 64', '= 6 400 cells']),
        ex('Stadium', 'Seats in the back row', 'Row 1 has 30 seats and each row has 4 more. How many seats in row 20?', { bg: 'out', items: [['box', 0.15, 0.4, 0.7, 0.34, '#d1d5db', 'rows of seats']] }, [['First row', '30'], ['Extra per row', '4'], ['Row', '20']], '30 + 19 × 4', 'Seats in row 20', 106, '', ['aₙ = 30 + 19 × 4', '= 106 seats']),
      ],
    },
  });
  Q({
    id: 'binary-search', subject: 'computing', topic: 'Computer science · Algorithms', year: 'S4', keywords: 'algorithm binary search logarithm efficiency big o',
    title: 'Binary search: halving the problem',
    formula: `${v('s', 'steps')} = ⌊log<sub>2</sub> ${v('n')}⌋ + 1`,
    summary: 'To find something in a sorted list, check the middle and throw away the half it cannot be in. Each check halves the list, so even a million items need only about 20 checks.',
    vars: [{ sym: 'steps', v: 's', name: 'Worst-case number of checks', unit: '' }, { sym: 'n', name: 'Number of sorted items', unit: '' }],
    params: [{ id: 'n', sym: 'n', label: 'Items in the list', min: 2, max: 1000000, step: 1, value: 1000 }],
    x: 'n', y: (p) => Math.floor(Math.log2(p.n)) + 1, yLabel: 'checks needed', yUnit: '',
    calc: (p) => ({ res: [['Binary search checks', Math.floor(Math.log2(p.n)) + 1, ''], ['Checking one by one (worst)', p.n, ''], ['Times faster', p.n / (Math.floor(Math.log2(p.n)) + 1), '×']], steps: [`log₂ ${U.money(p.n)} = ${f(Math.log2(p.n))}`, `round down → ${Math.floor(Math.log2(p.n))}, then + 1 for the final check → <b>${Math.floor(Math.log2(p.n)) + 1} checks</b>`] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#eef2ff'); const steps = Math.floor(Math.log2(p.n)) + 1, k = Math.floor(t * 1.2) % (Math.min(steps, 8) + 2);
      let lo = 0, hi = 1; for (let i = 0; i < k && i < 8; i++) { if (i % 2) hi = (lo + hi) / 2; else lo = (lo + hi) / 2; }
      const x0 = 14, w = W - 28; ctx.fillStyle = '#e5e7eb'; ctx.fillRect(x0, H / 2 - 14, w, 28); ctx.fillStyle = '#818cf8'; ctx.fillRect(x0 + lo * w, H / 2 - 14, (hi - lo) * w, 28);
      U.line(ctx, [[x0 + ((lo + hi) / 2) * w, H / 2 - 24], [x0 + ((lo + hi) / 2) * w, H / 2 + 24]], '#dc2626', 2);
      K.pill(ctx, 'check ' + k + ': ' + U.money(Math.max(1, Math.round(p.n * (hi - lo)))) + ' items left', W / 2, 20, { size: 11 });
    },
    predict: { q: 'A sorted list grows from 1 000 to 2 000 items. How many extra checks does binary search need?', options: ['About 1 000', 'Just 1', 'Twice as many'], answer: 1, why: 'Doubling n adds exactly one halving step: log₂ 2 000 = log₂ 1 000 + 1.' },
    practice() { const k = R(3, 20, 1), n = Math.pow(2, k); return { q: `How many checks does binary search need, at most, to find a name in a sorted list of ${U.money(n)} names?`, answer: k + 1, unit: 'checks', tol: 0, abs: 0, solution: [`${U.money(n)} = 2^${k}`, `⌊log₂ ${U.money(n)}⌋ = ${k}`, `${k} + 1 = ${k + 1} checks`] }; },
    learn: {
      words: 'Keep halving: the number of checks is how many times you can halve n before reaching 1.', analogy: 'Guessing a number from 1 to 100 with “higher or lower” clues: always guess the middle and you will win in 7 guesses or fewer (⌊log₂ 100⌋ + 1 = 7).',
      why: 'Fast searching powers phone contacts, search engines, databases and national ID lookups. Choosing smart algorithms matters more than faster hardware.',
      used: [['Searching dictionaries', 'People have long found words by opening a dictionary near the middle and halving the search.'], ['Databases', 'Databases use sorted indexes so a record among millions can be found in a few dozen steps.'], ['Debugging code', 'Programmers find which change broke a program by testing the middle version and halving (the “git bisect” tool).']],
      steps: ['Make sure the list is sorted.', 'Check the middle item.', 'Keep only the half that could contain the target.', 'Repeat; worst case is ⌊log₂ n⌋ + 1 checks.'], mistakes: ['Using binary search on an unsorted list.', 'Thinking doubling the data doubles the work (it adds one step).'],
      ex: [
        ex('Phones', 'Finding a contact', 'A phone has 512 contacts sorted by name.', { bg: 'plain', color: '#eef2ff', items: [['phone', 0.3, 0.5, 1.6, { screen: '#f8fafc' }], ['pill', 0.7, 0.4, '512 contacts']] }, [['Items', '512 = 2⁹']], '⌊log₂ 512⌋ + 1', 'Checks at most', 10, '', ['512 = 2⁹', '⌊log₂ 512⌋ = 9', '9 + 1 = 10 checks']),
        ex('Government services', 'Searching ID records', 'A database holds 16 million sorted ID records (about 2²⁴).', { bg: 'room', items: [['box', 0.2, 0.3, 0.2, 0.44, '#111827'], ['box', 0.45, 0.3, 0.2, 0.44, '#111827'], ['person', 0.8, 0.8, 1, { shirt: '#2563eb' }]] }, [['Items', '16 777 216 = 2²⁴']], '⌊log₂ 2²⁴⌋ + 1', 'Checks at most', 25, '', ['2²⁴ ≈ 16.8 million', '⌊log₂⌋ = 24', '24 + 1 = 25 checks instead of millions']),
        ex('Games', 'Guess my number', 'A friend thinks of a number from 1 to 128.', { bg: 'room', items: [['person', 0.3, 0.8, 1, { shirt: '#f97316', wave: true }], ['person', 0.7, 0.8, 1, { shirt: '#22c55e' }], ['pill', 0.5, 0.2, '1 … 128']] }, [['Numbers', '128 = 2⁷']], '⌊log₂ 128⌋ + 1', 'Guesses at most', 8, '', ['128 = 2⁷', '⌊log₂ 128⌋ = 7', '7 + 1 = 8 guesses']),
      ],
    },
  });

  /* ======================= SENIOR 5 ======================= */
  Q({
    id: 'gravitation', subject: 'physics', topic: 'Gravitation', year: 'S5', keywords: 'gravity newton universal gravitation planet moon satellite',
    title: 'Newton’s law of gravitation',
    formula: `${v('F')} = ${v('G')}<span class="frac"><span>${v('m1', 'm<sub>1</sub>')}${v('m2', 'm<sub>2</sub>')}</span><span>${v('r')}<sup>2</sup></span></span>`,
    summary: 'Every mass pulls every other mass. The pull grows with the masses and weakens with the square of the distance between their centres.',
    vars: [{ sym: 'F', name: 'Gravitational force', unit: 'N' }, { sym: 'G', name: 'Gravitational constant, 6.67 × 10⁻¹¹', unit: 'N·m²/kg²' }, { sym: 'm₁, m₂', v: 'm1', name: 'The two masses', unit: 'kg' }, { sym: 'r', name: 'Distance between centres', unit: 'm' }],
    params: [{ id: 'm', sym: 'm₂', label: 'Satellite mass', min: 100, max: 5000, step: 100, value: 1000, unit: 'kg' }, { id: 'h', label: 'Height above Earth', min: 0, max: 36000, step: 500, value: 400, unit: 'km' }],
    x: 'h', y: (p) => (6.67e-11 * 5.97e24 * p.m) / Math.pow(6.371e6 + p.h * 1000, 2), yLabel: 'pull of Earth (N)', yUnit: 'N',
    calc: (p) => { const r = 6.371e6 + p.h * 1000, F = (6.67e-11 * 5.97e24 * p.m) / (r * r); return { res: [['Gravitational force', F, 'N'], ['g at that height', F / p.m, 'N/kg'], ['Orbit speed', Math.sqrt((6.67e-11 * 5.97e24) / r) / 1000, 'km/s']], steps: [`r = 6 371 + ${p.h} = ${U.money(r / 1000)} km`, `F = 6.67 × 10⁻¹¹ × 5.97 × 10²⁴ × ${p.m} ÷ r² = <b>${f(F)} N</b>`] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#0f172a'); for (let i = 0; i < 30; i++) { const r = U.seeded(i + 4); U.dot(ctx, r() * W, r() * H, 1, 'rgba(255,255,255,.6)'); }
      const cx = W / 2, cy = H / 2, re = Math.min(W, H) * 0.16, ro = re + 10 + (p.h / 36000) * (Math.min(W, H) * 0.3);
      K.circle(ctx, cx, cy, re, '#2563eb', null); ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.arc(cx - 6, cy - 4, re * 0.5, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(148,163,184,.4)'; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.arc(cx, cy, ro, 0, 7); ctx.stroke(); ctx.setLineDash([]);
      const a = t * (0.9 * Math.pow(re / ro, 1.5)), sx = cx + Math.cos(a) * ro, sy = cy + Math.sin(a) * ro; K.rr(ctx, sx - 6, sy - 4, 12, 8, 2, '#e5e7eb'); U.arrow(ctx, sx, sy, sx + (cx - sx) * 0.25, sy + (cy - sy) * 0.25, '#facc15', 2);
    },
    predict: { q: 'A satellite moves from 6 400 km to 12 800 km from Earth’s centre. What happens to Earth’s pull on it?', options: ['It halves', 'It falls to a quarter', 'It stays the same'], answer: 1, why: 'F ∝ 1/r². Doubling the distance from the centre gives 1/4 of the force.' },
    practice() { const m1 = P([5, 10, 50, 100]), m2 = P([5, 10, 50, 100]), r = P([1, 2, 5]); const F = (6.67e-11 * m1 * m2) / (r * r); return { q: `Two masses of ${m1} kg and ${m2} kg are ${r} m apart. What is the gravitational force between them? (G = 6.67 × 10⁻¹¹)`, answer: F, unit: 'N', solution: ['F = Gm₁m₂ ÷ r²', `= 6.67 × 10⁻¹¹ × ${m1} × ${m2} ÷ ${r}²`, `= ${f(F, 4)} N`] }; },
    learn: {
      words: 'Gravity = G × mass × mass ÷ distance².', analogy: 'Like a heavy ball on a stretched sheet making a dip that other balls roll towards; the dip is gentler further away.',
      why: 'The same law explains falling fruit, tides, the Moon’s orbit and the paths of satellites that give us GPS, weather data and TV.',
      used: [['Newton’s universal law', 'In 1687 Isaac Newton showed that the force making an apple fall also keeps the Moon in orbit.'], ['Cavendish weighs the Earth', 'In 1798 Henry Cavendish measured G with lead balls, allowing the Earth’s mass to be calculated.'], ['Discovering Neptune', 'In 1846 astronomers predicted Neptune’s position from tiny pulls on Uranus, and found it within about a degree.']],
      steps: ['Write both masses in kg.', 'Distance r is between centres (add Earth’s radius for heights).', 'F = G m₁ m₂ ÷ r².', 'Use G = 6.67 × 10⁻¹¹.'], mistakes: ['Using height instead of distance from the centre.', 'Forgetting to square r.'],
      ex: [
        ex('Space', 'The International Space Station', 'The ISS (about 420 000 kg) orbits 400 km up, 6 771 km from Earth’s centre.', { bg: 'space', items: [['circle', 0.5, 1.2, 140, '#2563eb'], ['box', 0.45, 0.2, 0.1, 0.06, '#e5e7eb']] }, [['ISS mass', '420 000 kg'], ['Earth mass', '5.97 × 10²⁴ kg'], ['r', '6.771 × 10⁶ m']], 'F = G × 5.97e24 × 420 000 ÷ (6.771e6)²', 'Earth’s pull', (6.67e-11 * 5.97e24 * 420000) / Math.pow(6.771e6, 2), 'N', ['F ≈ 3.6 × 10⁶ N', 'about 89 % of its weight on the ground']),
        ex('Moon', 'Earth pulling on the Moon', 'The Moon (7.35 × 10²² kg) is 3.84 × 10⁸ m from Earth.', { bg: 'space', items: [['circle', 0.25, 0.5, 30, '#2563eb'], ['circle', 0.8, 0.45, 12, '#9ca3af']] }, [['Moon mass', '7.35 × 10²² kg'], ['Earth mass', '5.97 × 10²⁴ kg'], ['r', '3.84 × 10⁸ m']], 'F = G m₁m₂ ÷ r²', 'Force', (6.67e-11 * 5.97e24 * 7.35e22) / Math.pow(3.84e8, 2), 'N', ['F ≈ 2.0 × 10²⁰ N', 'this pull also raises ocean tides']),
        ex('Classroom', 'Two learners attract!', 'Two 60 kg learners stand 1 m apart.', { bg: 'room', items: [['person', 0.4, 0.8, 1, { shirt: '#2563eb' }], ['person', 0.6, 0.8, 1, { shirt: '#db2777' }]] }, [['Masses', '60 kg each'], ['r', '1 m']], 'F = 6.67e-11 × 60 × 60 ÷ 1²', 'Force', 6.67e-11 * 3600, 'N', ['F = 2.4 × 10⁻⁷ N', 'far too tiny to feel']),
      ],
    },
  });
  Q({
    id: 'equilibrium', subject: 'chemistry', topic: 'Chemical equilibrium', year: 'S5', keywords: 'equilibrium constant kc reversible le chatelier',
    title: 'The equilibrium constant',
    formula: `${v('Kc', 'K<sub>c</sub>')} = <span class="frac"><span>[${v('C', 'C')}]</span><span>[${v('A', 'A')}][${v('B', 'B')}]</span></span> &nbsp;for A + B ⇌ C`,
    summary: 'In a reversible reaction, forward and backward reactions eventually run at the same rate. The concentrations then settle at a fixed ratio called Kc.',
    vars: [{ sym: 'Kc', name: 'Equilibrium constant', unit: '' }, { sym: '[C]', v: 'C', name: 'Product concentration', unit: 'mol/dm³' }, { sym: '[A], [B]', v: 'A', name: 'Reactant concentrations', unit: 'mol/dm³' }],
    params: [{ id: 'A', sym: '[A]', label: 'Reactant A', min: 0.1, max: 2, step: 0.05, value: 0.5, unit: 'mol/dm³' }, { id: 'B', sym: '[B]', label: 'Reactant B', min: 0.1, max: 2, step: 0.05, value: 0.4, unit: 'mol/dm³' }, { id: 'C', sym: '[C]', label: 'Product C', min: 0.05, max: 3, step: 0.05, value: 1, unit: 'mol/dm³' }],
    x: 'C', y: (p) => p.C / (p.A * p.B), yLabel: 'Kc', yUnit: '',
    calc: (p) => { const Kc = p.C / (p.A * p.B); return { res: [['Kc', Kc, ''], ['Equilibrium lies to the', Kc > 1 ? 'Right (products)' : Kc < 1 ? 'Left (reactants)' : 'Middle', ''], ['[A] × [B]', p.A * p.B, '']], steps: [`Kc = ${p.C} ÷ (${p.A} × ${p.B}) = <b>${f(Kc)}</b>`, '!Kc depends only on temperature. Change concentrations and the mixture shifts until the ratio returns to Kc (Le Chatelier’s principle).'] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#f0fdf4'); const cx = W / 2, base = H * 0.6, Kc = p.C / (p.A * p.B), tilt = Math.max(-0.35, Math.min(0.35, Math.log10(Kc) * 0.25));
      ctx.save(); ctx.translate(cx, base); ctx.rotate(tilt); U.line(ctx, [[-W * 0.38, 0], [W * 0.38, 0]], INK, 5); ctx.restore();
      K.poly(ctx, [[cx - 14, base + 30], [cx, base], [cx + 14, base + 30]], '#9ca3af');
      const lx = cx - Math.cos(tilt) * W * 0.3, ly = base - Math.sin(tilt) * W * 0.3, rx = cx + Math.cos(tilt) * W * 0.3, ry = base + Math.sin(tilt) * W * 0.3;
      K.rr(ctx, lx - 26, ly - 30, 52, 26, 5, '#93c5fd'); K.text(ctx, 'A + B', lx, ly - 17, { size: 11, align: 'center' }); K.rr(ctx, rx - 22, ry - 30, 44, 26, 5, '#fca5a5'); K.text(ctx, 'C', rx, ry - 17, { size: 11, align: 'center' });
      K.text(ctx, '⇌', cx, base - 40 + Math.sin(t * 2) * 2, { size: 22, align: 'center' });
    },
    predict: { q: 'For A + B ⇌ C at equilibrium, you add more A. What happens?', options: ['More C forms until the ratio equals Kc again', 'Kc increases', 'Nothing'], answer: 0, why: 'The system shifts to use up some of the added A, making more C, until [C] ÷ ([A][B]) returns to the same Kc.' },
    practice() { const A = R(0.1, 1.5, 0.1), B = R(0.1, 1.5, 0.1), C = R(0.1, 2, 0.1); return { q: `For A + B ⇌ C at equilibrium, [A] = ${A}, [B] = ${B} and [C] = ${C} mol/dm³. Calculate Kc.`, answer: C / (A * B), unit: '', solution: ['Kc = [C] ÷ ([A][B])', `= ${C} ÷ (${A} × ${B})`, `= ${f(C / (A * B), 4)}`] }; },
    learn: {
      words: 'Kc = products ÷ reactants, each as concentrations, at equilibrium.', analogy: 'Two crowds swapping between two rooms through a door: once as many go each way per minute, the numbers in each room stop changing.',
      why: 'Equilibrium tells industries how to push reactions towards more product, as in making ammonia, sulfuric acid and methanol.',
      used: [['Le Chatelier’s principle', 'In 1884 Henri Le Chatelier described how equilibria shift to oppose changes in concentration, pressure or temperature.'], ['Making fertiliser', 'Ammonia plants choose pressure and temperature to shift N₂ + 3H₂ ⇌ 2NH₃ towards ammonia.'], ['Oxygen in blood', 'Haemoglobin picks up oxygen in the lungs and releases it in tissues through a reversible equilibrium.']],
      steps: ['Write the balanced equation.', 'Kc = [products] ÷ [reactants], each raised to its coefficient.', 'Use equilibrium concentrations only.', 'Kc > 1 favours products; Kc < 1 favours reactants.'], mistakes: ['Using starting concentrations instead of equilibrium ones.', 'Forgetting powers from the coefficients.'],
      ex: [
        ex('Industry', 'An esterification mixture', 'For acid + alcohol ⇌ ester (simplified), [acid] = 0.3, [alcohol] = 0.3, [ester] = 0.36 mol/dm³.', { bg: 'lab', items: [['box', 0.3, 0.4, 0.2, 0.34, '#fde68a', 'flask']] }, [['[acid]', '0.3'], ['[alcohol]', '0.3'], ['[ester]', '0.36']], 'Kc = 0.36 ÷ (0.3 × 0.3)', 'Kc', 4, '', ['Kc = 0.36 ÷ 0.09', '= 4']),
        ex('Gas phase', 'Hydrogen iodide (simplified)', 'For A + B ⇌ C with [A] = 0.2, [B] = 0.5 and [C] = 0.05 mol/dm³.', { bg: 'lab', items: [['circle', 0.45, 0.5, 30, 'rgba(167,139,250,.5)']] }, [['[A]', '0.2'], ['[B]', '0.5'], ['[C]', '0.05']], 'Kc = 0.05 ÷ (0.2 × 0.5)', 'Kc', 0.5, '', ['Kc = 0.05 ÷ 0.1', '= 0.5 (reactants favoured)']),
        ex('Ocean', 'Carbon dioxide in sea water', 'In a simplified model CO₂ + H₂O ⇌ H₂CO₃ with [CO₂] = 0.034 and [H₂CO₃] = 0.0001 (water not included).', { bg: 'lake', items: [['cloud', 0.3, 0.2]] }, [['[CO₂]', '0.034'], ['[H₂CO₃]', '0.0001']], 'Kc = 0.0001 ÷ 0.034', 'Kc', 0.0001 / 0.034, '', ['Kc = 0.0001 ÷ 0.034', '≈ 0.0029 (mostly CO₂)']),
      ],
    },
  });
  Q({
    id: 'std-dev', subject: 'computing', topic: 'Mathematics · Statistics', year: 'S5', keywords: 'standard deviation spread variance statistics data',
    title: 'Standard deviation',
    formula: `${v('s', 'σ')} = <span>√</span><span class="sqrt"><span class="frac"><span>Σ(${v('x')} − ${v('m', 'x̄')})<sup>2</sup></span><span>${v('n')}</span></span></span>`,
    summary: 'Two classes can have the same average mark but very different spreads. Standard deviation measures how far values typically sit from the mean.',
    vars: [{ sym: 'σ', v: 's', name: 'Standard deviation (spread)', unit: '' }, { sym: 'x', name: 'Each value', unit: '' }, { sym: 'x̄', v: 'm', name: 'Mean', unit: '' }, { sym: 'n', name: 'Number of values', unit: '' }],
    params: [{ id: 'mu', label: 'Class mean', min: 40, max: 80, step: 1, value: 60 }, { id: 'sp', label: 'Spread of marks', min: 1, max: 25, step: 1, value: 10 }],
    x: 'sp', y: (p) => { const xs = [-1.5, -1, -0.5, 0, 0.5, 1, 1.5].map((k) => p.mu + k * p.sp); const m = xs.reduce((a, b) => a + b, 0) / xs.length; return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / xs.length); }, yLabel: 'σ', yUnit: '',
    calc: (p) => { const xs = [-1.5, -1, -0.5, 0, 0.5, 1, 1.5].map((k) => Math.round(p.mu + k * p.sp)), m = xs.reduce((a, b) => a + b, 0) / xs.length, sd = Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / xs.length); return { res: [['Standard deviation', sd, ''], ['Mean', m, ''], ['Marks', xs.join(', '), '']], steps: [`x̄ = ${f(m)}`, `σ = √(Σ(x − x̄)² ÷ ${xs.length}) = <b>${f(sd)}</b>`, '!About two thirds of values in a normal spread fall within one σ of the mean.'] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#faf5ff'); const xs = [-1.5, -1, -0.5, 0, 0.5, 1, 1.5].map((k) => p.mu + k * p.sp), X = (v2) => 14 + ((v2 - 0) / 100) * (W - 28), y = H * 0.6;
      U.line(ctx, [[14, y], [W - 14, y]], INK, 1.5); for (let k = 0; k <= 100; k += 20) K.text(ctx, k + '', X(k), y + 14, { size: 9, align: 'center' });
      ctx.fillStyle = 'rgba(139,92,246,.18)'; ctx.fillRect(X(p.mu - p.sp), y - 50, X(p.mu + p.sp) - X(p.mu - p.sp), 50);
      xs.forEach((q, i) => K.person(ctx, X(Math.max(0, Math.min(100, q))), y - 2 + Math.sin(t * 2 + i) * 1.5, 0.45, { shirt: '#8b5cf6' }));
      U.line(ctx, [[X(p.mu), y - 60], [X(p.mu), y]], '#dc2626', 2); K.pill(ctx, 'mean ± σ', X(p.mu), 18, { size: 10 });
    },
    predict: { q: 'Class A’s marks are 58, 60, 62. Class B’s are 20, 60, 100. Both have mean 60. Which has the bigger standard deviation?', options: ['Class A', 'Class B', 'They are equal'], answer: 1, why: 'Class B’s marks lie much further from the mean, so its spread (σ) is far bigger.' },
    practice() { const base = R(5, 15, 1), xs = [base - 2, base, base + 2, base + 4].map((x) => x * 1); const m = xs.reduce((a, b) => a + b, 0) / 4, sd = Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / 4); return { q: `Find the standard deviation of ${xs.join(', ')} (divide by n).`, answer: sd, unit: '', tol: 0.01, solution: [`mean = ${m}`, `squared gaps: ${xs.map((x) => (x - m) ** 2).join(', ')}`, `σ = √(${xs.reduce((a, b) => a + (b - m) ** 2, 0)} ÷ 4) = ${f(sd, 4)}`] }; },
    learn: {
      words: 'Spread = square root of the average squared distance from the mean.', analogy: 'Two buses both average 30 minutes late. One is always 28–32 minutes late; the other is anywhere from on time to an hour late. The second has a bigger standard deviation.',
      why: 'Spread matters as much as averages: in exam results, crop yields, factory quality and investment risk.',
      used: [['Karl Pearson', 'In 1894 Karl Pearson introduced the name “standard deviation” for this measure of spread.'], ['Quality control', 'Factories track the standard deviation of product sizes; “Six Sigma” methods aim for very small spreads.'], ['Exam grading', 'Examiners look at mean and spread to compare papers and set fair grade boundaries.']],
      steps: ['Find the mean.', 'Subtract the mean from each value and square it.', 'Average those squares.', 'Take the square root.'], mistakes: ['Forgetting to square the gaps (positives and negatives cancel).', 'Forgetting the square root at the end.'],
      ex: [
        ex('School', 'Spread of test marks', 'Four marks: 50, 60, 70, 80.', { bg: 'room', items: [['box', 0.2, 0.3, 0.6, 0.3, '#ffffff', '50 · 60 · 70 · 80']] }, [['Marks', '50, 60, 70, 80'], ['Mean', '65']], 'σ = √((225 + 25 + 25 + 225) ÷ 4)', 'Standard deviation', Math.sqrt(125), '', ['squared gaps: 225, 25, 25, 225', 'σ = √(500 ÷ 4) = √125', '= 11.2']),
        ex('Factory', 'Bags of flour', 'Four 2 kg bags weigh 1.98, 2.00, 2.02, 2.00 kg.', { bg: 'room', items: [['box', 0.2, 0.5, 0.12, 0.2, '#f5f5f4', '2 kg'], ['box', 0.4, 0.5, 0.12, 0.2, '#f5f5f4', '2 kg'], ['box', 0.6, 0.5, 0.12, 0.2, '#f5f5f4', '2 kg']] }, [['Masses', '1.98, 2.00, 2.02, 2.00'], ['Mean', '2.00']], 'σ = √((0.0004 + 0 + 0.0004 + 0) ÷ 4)', 'Standard deviation', Math.sqrt(0.0002), 'kg', ['σ = √0.0002', '= 0.014 kg (very consistent)']),
        ex('Weather', 'Daily temperatures', 'Four days: 20, 24, 28, 24 °C.', { bg: 'out', items: [['sun', 0.8, 0.2], ['pill', 0.4, 0.4, '20 · 24 · 28 · 24 °C']] }, [['Temperatures', '20, 24, 28, 24'], ['Mean', '24']], 'σ = √((16 + 0 + 16 + 0) ÷ 4)', 'Standard deviation', Math.sqrt(8), '°C', ['σ = √(32 ÷ 4) = √8', '= 2.83 °C']),
      ],
    },
  });

  /* ======================= SENIOR 6 ======================= */
  Q({
    id: 'gibbs', subject: 'chemistry', topic: 'Thermodynamics', year: 'S6', keywords: 'gibbs free energy enthalpy entropy spontaneous',
    title: 'Gibbs free energy',
    formula: `Δ${v('G')} = Δ${v('H')} − ${v('T')}Δ${v('S')}`,
    summary: 'A reaction happens on its own (is spontaneous) when ΔG is negative. Heat released (negative ΔH) and increasing disorder (positive ΔS) both help.',
    vars: [{ sym: 'ΔG', v: 'G', name: 'Free energy change', unit: 'kJ/mol' }, { sym: 'ΔH', v: 'H', name: 'Enthalpy change (heat)', unit: 'kJ/mol' }, { sym: 'T', name: 'Temperature', unit: 'K' }, { sym: 'ΔS', v: 'S', name: 'Entropy change (disorder)', unit: 'kJ/(mol·K)' }],
    params: [{ id: 'H', sym: 'ΔH', label: 'Enthalpy change', min: -200, max: 200, step: 5, value: 178, unit: 'kJ/mol' }, { id: 'S', sym: 'ΔS', label: 'Entropy change', min: -0.3, max: 0.3, step: 0.01, value: 0.16, unit: 'kJ/(mol·K)' }, { id: 'T', sym: 'T', label: 'Temperature', min: 200, max: 1500, step: 10, value: 1200, unit: 'K' }],
    x: 'T', y: (p) => p.H - p.T * p.S, yLabel: 'ΔG (kJ/mol)', yUnit: 'kJ/mol',
    calc: (p) => { const G = p.H - p.T * p.S; return { res: [['ΔG', G, 'kJ/mol'], ['Spontaneous?', G < 0 ? 'Yes' : 'No', ''], ['Turning temperature', p.S !== 0 ? p.H / p.S : '—', 'K']], steps: [`ΔG = ${p.H} − ${p.T} × ${p.S} = <b>${f(G)} kJ/mol</b>`, `!${G < 0 ? 'Negative ΔG: the reaction can go by itself.' : 'Positive ΔG: it will not go by itself at this temperature.'}`] }; },
    art(ctx, W, H, p, t) {
      const G = p.H - p.T * p.S; panel(ctx, W, H, G < 0 ? '#dcfce7' : '#fee2e2'); const x0 = 30, x1 = W - 30, yA = H * 0.45, yB = yA + Math.max(-80, Math.min(80, G / 3));
      U.line(ctx, [[x0, yA], [W * 0.4, yA]], INK, 3); U.line(ctx, [[W * 0.6, yB], [x1, yB]], INK, 3); U.line(ctx, [[W * 0.4, yA], [W * 0.6, yB]], INK, 1.5, [4, 4]);
      const k = (t * 0.4) % 1; K.circle(ctx, U.lerp(x0 + 20, x1 - 20, G < 0 ? k : Math.min(k, 0.35)), G < 0 || k < 0.35 ? (k < 0.4 ? yA - 8 : U.lerp(yA, yB, Math.min(1, (k - 0.4) / 0.2)) - 8) : yA - 8, 8, '#f59e0b');
      K.pill(ctx, 'ΔG = ' + f(G, 3).replace(/<[^>]+>/g, '') + ' kJ/mol', W / 2, 18, { size: 11 }); K.text(ctx, 'reactants', x0 + 30, yA + 14, { size: 10 }); K.text(ctx, 'products', x1 - 30, yB + 14, { size: 10, align: 'center' });
    },
    predict: { q: 'Limestone breaking down has ΔH positive and ΔS positive. When does it become spontaneous?', options: ['At low temperature', 'At high temperature', 'Never'], answer: 1, why: 'ΔG = ΔH − TΔS. With ΔS positive, a large T makes TΔS bigger than ΔH, so ΔG turns negative. That is why lime kilns run very hot.' },
    practice() { const Hh = R(-150, 150, 10), S = R(-0.2, 0.2, 0.02), T = R(250, 1200, 50); return { q: `For a reaction ΔH = ${Hh} kJ/mol and ΔS = ${S} kJ/(mol·K). Find ΔG at ${T} K.`, answer: Hh - T * S, unit: 'kJ/mol', tol: 0.01, abs: 0.5, solution: ['ΔG = ΔH − TΔS', `= ${Hh} − ${T} × ${S}`, `= ${f(Hh - T * S, 4)} kJ/mol`] }; },
    learn: {
      words: 'Free energy change = heat change − temperature × disorder change. Negative means it can happen by itself.', analogy: 'A ball rolls downhill on its own (negative ΔG); pushing it uphill needs outside energy.',
      why: 'Gibbs energy predicts which reactions can happen, how hot a furnace must be, and how batteries and living cells get usable energy.',
      used: [['Josiah Willard Gibbs', 'In the 1870s Josiah Willard Gibbs developed free energy, linking heat, disorder and spontaneity.'], ['Lime kilns', 'CaCO₃ → CaO + CO₂ only becomes spontaneous above roughly 1 100 K, which is why kilns are so hot.'], ['Living cells', 'Cells couple unfavourable reactions to ATP breakdown, which has a strongly negative ΔG.']],
      steps: ['Write ΔH (kJ/mol) and ΔS — convert J to kJ if needed.', 'Use T in kelvin.', 'ΔG = ΔH − TΔS.', 'Negative ΔG = spontaneous.'], mistakes: ['Mixing J and kJ for ΔS.', 'Using °C for T.'],
      ex: [
        ex('Industry', 'Making quicklime', 'CaCO₃ → CaO + CO₂: ΔH = +178 kJ/mol, ΔS = +0.16 kJ/(mol·K), at 1 200 K.', { bg: 'out', items: [['box', 0.3, 0.4, 0.2, 0.34, '#9ca3af', 'kiln'], ['flame', 0.4, 0.78]] }, [['ΔH', '+178 kJ/mol'], ['ΔS', '+0.16 kJ/(mol·K)'], ['T', '1 200 K']], 'ΔG = 178 − 1 200 × 0.16', 'ΔG', 178 - 192, 'kJ/mol', ['ΔG = 178 − 192', '= −14 kJ/mol → spontaneous']),
        ex('Kitchen', 'Ice melting', 'Ice → water: ΔH = +6.0 kJ/mol, ΔS = +0.022 kJ/(mol·K), at 298 K.', { bg: 'room', items: [['box', 0.4, 0.5, 0.14, 0.14, '#e0f2fe', 'ice']] }, [['ΔH', '+6.0'], ['ΔS', '+0.022'], ['T', '298 K']], 'ΔG = 6.0 − 298 × 0.022', 'ΔG', 6.0 - 298 * 0.022, 'kJ/mol', ['ΔG = 6.0 − 6.56', '= −0.56 kJ/mol → ice melts at room temperature']),
        ex('Fuel', 'Burning methane', 'CH₄ + 2O₂ → CO₂ + 2H₂O: ΔH = −890 kJ/mol, ΔS = −0.24 kJ/(mol·K), at 298 K.', { bg: 'room', items: [['flame', 0.45, 0.7], ['box', 0.35, 0.72, 0.2, 0.06, '#475569']] }, [['ΔH', '−890'], ['ΔS', '−0.24'], ['T', '298 K']], 'ΔG = −890 − 298 × (−0.24)', 'ΔG', -890 + 298 * 0.24, 'kJ/mol', ['ΔG = −890 + 71.5', '= −818.5 kJ/mol → strongly spontaneous']),
      ],
    },
  });
  Q({
    id: 'electrolysis', subject: 'chemistry', topic: 'Electrochemistry', year: 'S6', keywords: 'electrolysis faraday electroplating charge current mass deposited',
    title: 'Faraday’s law of electrolysis',
    formula: `${v('m')} = <span class="frac"><span>${v('I')}${v('t')} × ${v('M')}</span><span>${v('z')} × ${v('F', 'F')}</span></span>`,
    summary: 'Electric current can force metals out of solution onto an electrode. The mass deposited is proportional to the charge passed.',
    vars: [{ sym: 'm', name: 'Mass deposited', unit: 'g' }, { sym: 'I', name: 'Current', unit: 'A' }, { sym: 't', name: 'Time', unit: 's' }, { sym: 'M', name: 'Molar mass of the metal', unit: 'g/mol' }, { sym: 'z', name: 'Charge on the ion (e.g. 2 for Cu²⁺)', unit: '' }, { sym: 'F', name: 'Faraday constant, 96 500', unit: 'C/mol' }],
    params: [{ id: 'I', sym: 'I', label: 'Current', min: 0.1, max: 5, step: 0.1, value: 2, unit: 'A' }, { id: 'min', label: 'Time', min: 1, max: 120, step: 1, value: 30, unit: 'min' }, { id: 'k', label: 'Metal', min: 0, max: 2, step: 1, value: 0, display: (x) => ['Copper Cu²⁺ (63.5)', 'Silver Ag⁺ (108)', 'Zinc Zn²⁺ (65.4)'][x] }],
    x: 'min', y: (p) => { const D = [[63.5, 2], [108, 1], [65.4, 2]][p.k]; return (p.I * p.min * 60 * D[0]) / (D[1] * 96500); }, yLabel: 'mass deposited (g)', yUnit: 'g',
    calc: (p) => { const D = [[63.5, 2, 'Cu'], [108, 1, 'Ag'], [65.4, 2, 'Zn']][p.k], Q = p.I * p.min * 60, m = (Q * D[0]) / (D[1] * 96500); return { res: [['Mass deposited', m, 'g'], ['Charge Q', Q, 'C'], ['Moles of electrons', Q / 96500, 'mol']], steps: [`Q = I × t = ${p.I} × ${p.min * 60} = ${f(Q)} C`, `m = ${f(Q)} × ${D[0]} ÷ (${D[1]} × 96 500) = <b>${f(m)} g of ${D[2]}</b>`] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#f8fafc'); const bx = W * 0.15, bw = W * 0.7, top = H * 0.35, bot = H - 20, col = ['#60a5fa', '#e5e7eb', '#d1d5db'][p.k];
      ctx.fillStyle = U.alpha(col, 0.6); ctx.fillRect(bx, top, bw, bot - top); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(bx, top - 20, bw, bot - top + 20);
      const D = [[63.5, 2], [108, 1], [65.4, 2]][p.k], m = (p.I * p.min * 60 * D[0]) / (D[1] * 96500);
      K.rr(ctx, bx + 20, top - 34, 14, bot - top + 10, 2, '#b45309'); K.rr(ctx, bx + bw - 34 - Math.min(10, m * 2), top - 34, 14 + Math.min(10, m * 2), bot - top + 10, 2, ['#b45309', '#e5e7eb', '#9ca3af'][p.k]);
      for (let i = 0; i < 8; i++) { const k = (t * p.I * 0.3 + i / 8) % 1; U.dot(ctx, U.lerp(bx + 36, bx + bw - 36, k), top + 20 + (i * 13) % (bot - top - 30), 3, '#2563eb'); }
      U.line(ctx, [[bx + 27, top - 34], [bx + 27, 16], [bx + bw - 27, 16], [bx + bw - 27, top - 34]], INK, 1.5); K.rr(ctx, W / 2 - 18, 8, 36, 16, 3, '#111827'); K.text(ctx, p.I + ' A', W / 2, 16, { size: 9, align: 'center', color: '#facc15' });
    },
    predict: { q: 'You double the current and keep the time the same. What happens to the mass of copper plated?', options: ['It doubles', 'It halves', 'It stays the same'], answer: 0, why: 'm ∝ Q = It. Twice the current passes twice the charge, so twice as many copper ions are deposited.' },
    practice() { const I = R(0.5, 4, 0.5), mins = R(5, 90, 5), Q = I * mins * 60, m = (Q * 63.5) / (2 * 96500); return { q: `A current of ${I} A passes through copper sulfate for ${mins} minutes. What mass of copper is deposited? (Cu = 63.5, Cu²⁺, F = 96 500)`, answer: m, unit: 'g', solution: [`Q = ${I} × ${mins * 60} = ${Q} C`, `m = ${Q} × 63.5 ÷ (2 × 96 500)`, `= ${f(m, 4)} g`] }; },
    learn: {
      words: 'Mass deposited = (current × time × molar mass) ÷ (ion charge × 96 500).', analogy: 'Each metal ion needs a fixed number of electrons to become an atom, like each passenger needing one ticket; more tickets sold, more passengers through.',
      why: 'Electrolysis plates jewellery and car parts, purifies copper for wires, and produces aluminium and chlorine.',
      used: [['Michael Faraday', 'In 1833–34 Michael Faraday showed that the mass deposited is proportional to the charge passed.'], ['Copper refining', 'Almost all copper for electrical wiring is purified by electrolysis to over 99.9 % purity.'], ['Electroplating', 'Taps, cutlery and jewellery are coated with chromium, nickel, silver or gold by passing a measured charge.']],
      steps: ['Q = I × t (t in seconds).', 'Moles of electrons = Q ÷ 96 500.', 'Moles of metal = electrons ÷ z.', 'Mass = moles × M.'], mistakes: ['Using minutes instead of seconds.', 'Forgetting to divide by the ion charge z.'],
      ex: [
        ex('Jewellery', 'Silver plating a ring', 'A ring is silver-plated with 0.5 A for 20 minutes (Ag⁺, M = 108).', { bg: 'lab', items: [['box', 0.3, 0.45, 0.3, 0.3, '#e5e7eb', 'Ag⁺ bath'], ['circle', 0.5, 0.6, 8, '#facc15']] }, [['Current', '0.5 A'], ['Time', '1 200 s'], ['Ag⁺', 'M = 108, z = 1']], 'm = 0.5 × 1 200 × 108 ÷ 96 500', 'Silver deposited', (600 * 108) / 96500, 'g', ['Q = 600 C', 'm = 600 × 108 ÷ 96 500', '= 0.67 g']),
        ex('Industry', 'Refining copper', 'A cell runs at 100 A for 1 hour (Cu²⁺, M = 63.5).', { bg: 'room', items: [['box', 0.2, 0.4, 0.6, 0.34, '#93c5fd', 'refining tank']] }, [['Current', '100 A'], ['Time', '3 600 s'], ['Cu²⁺', 'M = 63.5, z = 2']], 'm = 100 × 3 600 × 63.5 ÷ (2 × 96 500)', 'Copper deposited', (360000 * 63.5) / 193000, 'g', ['Q = 360 000 C', 'm = 360 000 × 63.5 ÷ 193 000', '= 118 g']),
        ex('School lab', 'Copper on a coin', 'A class passes 1 A for 10 minutes through copper sulfate.', { bg: 'lab', items: [['box', 0.3, 0.45, 0.3, 0.3, '#60a5fa', 'CuSO₄']] }, [['Current', '1 A'], ['Time', '600 s'], ['Cu²⁺', 'M = 63.5, z = 2']], 'm = 1 × 600 × 63.5 ÷ (2 × 96 500)', 'Copper deposited', (600 * 63.5) / 193000, 'g', ['Q = 600 C', 'm = 600 × 63.5 ÷ 193 000', '= 0.197 g']),
      ],
    },
  });
  Q({
    id: 'capacitor', subject: 'physics', topic: 'Capacitors', year: 'S6', keywords: 'capacitor capacitance charge energy flash',
    title: 'Capacitors: charge and energy',
    formula: `${v('Qc', 'Q')} = ${v('C')}${v('V')} ,&nbsp; ${v('E')} = ½${v('C')}${v('V')}<sup>2</sup>`,
    summary: 'A capacitor stores electric charge on two plates. The stored energy grows with the square of the voltage and can be released in a flash.',
    vars: [{ sym: 'Q', v: 'Qc', name: 'Charge stored', unit: 'C' }, { sym: 'C', name: 'Capacitance', unit: 'F' }, { sym: 'V', name: 'Voltage', unit: 'V' }, { sym: 'E', name: 'Energy stored', unit: 'J' }],
    params: [{ id: 'C', sym: 'C', label: 'Capacitance', min: 10, max: 2000, step: 10, value: 470, unit: 'µF' }, { id: 'V', sym: 'V', label: 'Voltage', min: 1, max: 400, step: 1, value: 300, unit: 'V' }],
    x: 'V', y: (p) => 0.5 * p.C * 1e-6 * p.V * p.V, yLabel: 'energy (J)', yUnit: 'J',
    calc: (p) => { const C = p.C * 1e-6; return { res: [['Charge Q', C * p.V, 'C'], ['Energy E', 0.5 * C * p.V * p.V, 'J'], ['Flash power if released in 1 ms', (0.5 * C * p.V * p.V) / 0.001, 'W']], steps: [`Q = ${p.C} × 10⁻⁶ × ${p.V} = <b>${f(C * p.V)} C</b>`, `E = ½ × ${p.C} × 10⁻⁶ × ${p.V}² = <b>${f(0.5 * C * p.V * p.V)} J</b>`] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#111827'); const cx = W / 2, cy = H / 2, gap = 18, n = Math.round(Math.min(20, p.C / 100 + 2)), lvl = Math.min(1, (t % 4) / 3);
      K.rr(ctx, cx - gap - 10, cy - 50, 10, 100, 2, '#ef4444'); K.rr(ctx, cx + gap, cy - 50, 10, 100, 2, '#3b82f6');
      for (let i = 0; i < n * lvl; i++) { K.text(ctx, '+', cx - gap - 18, cy - 44 + (i * 88) / n, { size: 10, color: '#fca5a5', align: 'center' }); K.text(ctx, '−', cx + gap + 18, cy - 44 + (i * 88) / n, { size: 10, color: '#93c5fd', align: 'center' }); }
      if ((t % 4) > 3.6) { ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fillRect(0, 0, W, H); }
      K.pill(ctx, (t % 4) > 3.6 ? 'FLASH! ' + f(0.5 * p.C * 1e-6 * p.V * p.V, 3).replace(/<[^>]+>/g, '') + ' J' : 'charging…', W / 2, H - 16, { size: 11 });
    },
    predict: { q: 'You double the voltage on a capacitor. What happens to the stored energy?', options: ['It doubles', 'It becomes four times larger', 'It halves'], answer: 1, why: 'E = ½CV². Doubling V multiplies V² by 4.' },
    practice() { const C = P([100, 220, 470, 1000]), V = R(5, 300, 5); return { q: `A ${C} µF capacitor is charged to ${V} V. How much energy does it store?`, answer: 0.5 * C * 1e-6 * V * V, unit: 'J', solution: ['E = ½CV²', `= 0.5 × ${C} × 10⁻⁶ × ${V}²`, `= ${f(0.5 * C * 1e-6 * V * V, 4)} J`] }; },
    learn: {
      words: 'Charge = capacitance × voltage. Energy = half × capacitance × voltage².', analogy: 'A capacitor is like a water tower for electricity: fill it slowly, then release it all at once.',
      why: 'Capacitors power camera flashes and defibrillators, smooth power supplies, and make touch screens work.',
      used: [['The Leyden jar', 'In 1745–46 the Leyden jar, the first capacitor, let scientists store electric charge for experiments.'], ['Defibrillators', 'Defibrillators store about 200 J in a capacitor and release it to restart a heart.'], ['Touch screens', 'Phone screens detect your finger by tiny changes in capacitance.']],
      steps: ['Convert µF to F (× 10⁻⁶).', 'Q = CV for charge.', 'E = ½CV² for energy.', 'Remember V is squared in the energy formula.'], mistakes: ['Forgetting to convert microfarads.', 'Forgetting the ½.'],
      ex: [
        ex('Photography', 'A camera flash', 'A flash capacitor of 200 µF is charged to 330 V.', { bg: 'night', items: [['box', 0.35, 0.45, 0.2, 0.15, '#111827', 'camera', { fg: '#ffffff' }], ['bulb', 0.6, 0.45, 8]] }, [['C', '200 µF'], ['V', '330 V']], 'E = ½ × 200 × 10⁻⁶ × 330²', 'Energy', 0.5 * 200e-6 * 330 * 330, 'J', ['E = 0.5 × 0.0002 × 108 900', '= 10.9 J']),
        ex('Hospital', 'A defibrillator', 'A defibrillator capacitor of 32 µF stores energy at 3 500 V.', { bg: 'room', items: [['box', 0.25, 0.45, 0.25, 0.2, '#dc2626', 'defib', { fg: '#ffffff' }], ['person', 0.7, 0.8, 1, { shirt: '#93c5fd' }]] }, [['C', '32 µF'], ['V', '3 500 V']], 'E = ½ × 32 × 10⁻⁶ × 3 500²', 'Energy', 0.5 * 32e-6 * 3500 * 3500, 'J', ['E = 0.5 × 0.000032 × 12 250 000', '= 196 J']),
        ex('Electronics', 'Charge on a capacitor', 'A 1 000 µF capacitor in a power supply sits at 12 V.', { bg: 'lab', items: [['box', 0.4, 0.4, 0.12, 0.2, '#1e40af', '1000µF', { fg: '#ffffff' }]] }, [['C', '1 000 µF'], ['V', '12 V']], 'Q = 1 000 × 10⁻⁶ × 12', 'Charge stored', 0.012, 'C', ['Q = CV', '= 0.001 × 12', '= 0.012 C']),
      ],
    },
  });
  Q({
    id: 'emc2', subject: 'physics', topic: 'Nuclear physics', year: 'S6', keywords: 'einstein mass energy equivalence nuclear fission sun',
    title: 'Mass–energy equivalence',
    formula: `${v('E')} = ${v('m')}${v('c')}<sup>2</sup>`,
    summary: 'Mass and energy are two forms of the same thing. Because the speed of light is so huge, a tiny loss of mass releases an enormous amount of energy.',
    vars: [{ sym: 'E', name: 'Energy', unit: 'J' }, { sym: 'm', name: 'Mass converted', unit: 'kg' }, { sym: 'c', name: 'Speed of light, 3 × 10⁸', unit: 'm/s' }],
    params: [{ id: 'g', sym: 'm', label: 'Mass converted', min: 0.001, max: 10, step: 0.001, value: 1, unit: 'g' }],
    x: 'g', y: (p) => (p.g / 1000) * 9e16, yLabel: 'energy (J)', yUnit: 'J',
    calc: (p) => { const E = (p.g / 1000) * 9e16; return { res: [['Energy E', E, 'J'], ['In kWh', E / 3.6e6, 'kWh'], ['Homes powered for a year (2 000 kWh)', E / 3.6e6 / 2000, '']], steps: [`E = ${p.g} × 10⁻³ × (3 × 10⁸)² = <b>${f(E)} J</b>`, `= ${f(E / 3.6e6)} kWh`] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#0f172a'); const cx = W / 2, cy = H / 2, r = 8 + Math.cbrt(p.g) * 6, k = (t % 3) / 3;
      for (let i = 0; i < 20; i++) { const a = (i / 20) * 6.28, d = r + k * Math.min(W, H) * 0.45; U.dot(ctx, cx + Math.cos(a) * d, cy + Math.sin(a) * d, 2.5, `rgba(250,204,21,${1 - k})`); }
      K.circle(ctx, cx, cy, r * (1 - k * 0.3), '#facc15', null); K.pill(ctx, p.g + ' g of mass → energy', cx, H - 16, { size: 11 });
    },
    predict: { q: 'About how much energy is released if just 1 gram of mass is fully converted?', options: ['About 9 × 10¹³ J, like a large bomb', 'About 9 J', 'About 9 000 J'], answer: 0, why: 'E = 0.001 × (3 × 10⁸)² = 9 × 10¹³ J, roughly the energy of 20 kilotonnes of TNT.' },
    practice() { const mg = R(1, 100, 1); return { q: `In a nuclear reaction ${mg} mg of mass is converted to energy. How much energy is released? (c = 3 × 10⁸ m/s)`, answer: mg * 1e-6 * 9e16, unit: 'J', solution: [`m = ${mg} × 10⁻⁶ kg`, 'E = mc²', `= ${f(mg * 1e-6 * 9e16, 4)} J`] }; },
    learn: {
      words: 'Energy = mass × (speed of light)².', analogy: 'Mass is like energy stored in a tightly locked safe; nuclear reactions open a tiny corner and huge amounts pour out.',
      why: 'It explains how the Sun shines, how nuclear power stations work and why nuclear weapons are so destructive.',
      used: [['Einstein’s 1905 paper', 'In 1905 Albert Einstein showed that mass and energy are equivalent, summed up in E = mc².'], ['Nuclear power', 'Nuclear power stations release energy from tiny mass losses when uranium nuclei split (fission).'], ['The Sun', 'The Sun turns about 4 million tonnes of mass into energy every second by fusing hydrogen into helium.']],
      steps: ['Convert mass to kg.', 'Square the speed of light: 9 × 10¹⁶.', 'Multiply.', 'Divide by 3.6 × 10⁶ for kWh if needed.'], mistakes: ['Using grams instead of kg.', 'Forgetting to square c.'],
      ex: [
        ex('Energy', 'A nuclear power station', 'A reactor converts 1 g of mass per day into energy.', { bg: 'out', items: [['box', 0.3, 0.35, 0.18, 0.39, '#9ca3af', 'reactor'], ['cloud', 0.3, 0.2], ['line', 0.6, 0.74, 0.6, 0.25, '#94a3b8', 4]] }, [['Mass', '1 g = 0.001 kg'], ['c²', '9 × 10¹⁶']], 'E = 0.001 × 9 × 10¹⁶', 'Energy per day', 9e13, 'J', ['E = mc²', '= 9 × 10¹³ J', '= 25 million kWh']),
        ex('Sun', 'The Sun each second', 'The Sun converts about 4 × 10⁹ kg of mass into energy every second.', { bg: 'space', items: [['circle', 0.5, 0.5, 50, '#facc15']] }, [['Mass per second', '4 × 10⁹ kg'], ['c²', '9 × 10¹⁶']], 'E = 4 × 10⁹ × 9 × 10¹⁶', 'Energy per second', 3.6e26, 'J', ['E = 3.6 × 10²⁶ J every second', '= the Sun’s power output']),
        ex('Medicine', 'A PET scan', 'An electron and a positron (total 1.82 × 10⁻³⁰ kg) annihilate in a PET scanner.', { bg: 'room', items: [['circle', 0.5, 0.45, 40, '#e5e7eb'], ['person', 0.5, 0.82, 0.8, { shirt: '#93c5fd' }]] }, [['Mass', '1.82 × 10⁻³⁰ kg'], ['c²', '9 × 10¹⁶']], 'E = 1.82 × 10⁻³⁰ × 9 × 10¹⁶', 'Energy released', 1.82e-30 * 9e16, 'J', ['E = 1.64 × 10⁻¹³ J', 'as two gamma rays the scanner detects']),
      ],
    },
  });
  Q({
    id: 'z-score', subject: 'computing', topic: 'Mathematics · Probability distributions', year: 'S6', keywords: 'normal distribution z score standard deviation percentile',
    title: 'The normal distribution and z-scores',
    formula: `${v('z')} = <span class="frac"><span>${v('x')} − ${v('mu', 'μ')}</span><span>${v('s', 'σ')}</span></span>`,
    summary: 'Many measurements, such as heights and exam marks, follow a bell-shaped normal curve. A z-score says how many standard deviations a value is from the mean.',
    vars: [{ sym: 'z', name: 'z-score (standard deviations from the mean)', unit: '' }, { sym: 'x', name: 'The value', unit: '' }, { sym: 'μ', v: 'mu', name: 'Mean', unit: '' }, { sym: 'σ', v: 's', name: 'Standard deviation', unit: '' }],
    params: [{ id: 'x', sym: 'x', label: 'Your mark', min: 20, max: 100, step: 1, value: 78 }, { id: 'mu', sym: 'μ', label: 'Class mean', min: 40, max: 80, step: 1, value: 62 }, { id: 's', sym: 'σ', label: 'Standard deviation', min: 3, max: 20, step: 1, value: 8 }],
    x: 'x', y: (p) => (p.x - p.mu) / p.s, yLabel: 'z-score', yUnit: '',
    calc: (p) => { const z = (p.x - p.mu) / p.s, phi = (q) => 0.5 * (1 + erf(q / Math.SQRT2)); return { res: [['z-score', z, ''], ['Better than', phi(z) * 100, '% of the class'], ['Within 1σ?', Math.abs(z) <= 1 ? 'Yes' : 'No', '']], steps: [`z = (${p.x} − ${p.mu}) ÷ ${p.s} = <b>${f(z)}</b>`, `!About ${f(phi(z) * 100, 3)} % of a normal class scores below you.`] }; },
    art(ctx, W, H, p) {
      panel(ctx, W, H, '#faf5ff'); const X = (q) => 10 + ((q - 20) / 80) * (W - 20), base = H - 26, pdf = (q) => Math.exp(-0.5 * ((q - p.mu) / p.s) ** 2), hh = H - 60;
      ctx.fillStyle = 'rgba(139,92,246,.25)'; ctx.beginPath(); ctx.moveTo(X(20), base); for (let q = 20; q <= p.x; q += 0.5) ctx.lineTo(X(q), base - pdf(q) * hh); ctx.lineTo(X(p.x), base); ctx.fill();
      const pts = []; for (let q = 20; q <= 100; q += 0.5) pts.push([X(q), base - pdf(q) * hh]); U.line(ctx, pts, '#7c3aed', 2.5); U.line(ctx, [[10, base], [W - 10, base]], INK, 1.5);
      U.line(ctx, [[X(p.x), base], [X(p.x), base - pdf(p.x) * hh - 10]], '#dc2626', 2); K.pill(ctx, 'you: ' + p.x, X(p.x), 16, { size: 10 });
    },
    predict: { q: 'Your mark has z = 0. What does that mean?', options: ['You scored zero', 'You scored exactly the mean', 'You failed'], answer: 1, why: 'z = (x − μ) ÷ σ = 0 only when x equals the mean.' },
    practice() { const mu = R(50, 70, 1), s = R(5, 12, 1), x = mu + s * P([-2, -1.5, -1, 0.5, 1, 1.5, 2]); return { q: `The mean height is ${mu} and σ = ${s}. Find the z-score for ${x}.`, answer: (x - mu) / s, unit: '', tol: 0, abs: 0.01, solution: ['z = (x − μ) ÷ σ', `= (${x} − ${mu}) ÷ ${s}`, `= ${f((x - mu) / s, 4)}`] }; },
    learn: {
      words: 'z = (value − mean) ÷ standard deviation: how many “spreads” above or below average you are.', analogy: 'Being 1.9 m tall is unusual in one group but normal in a basketball team. The z-score measures unusualness compared with your own group.',
      why: 'z-scores let you compare results from different tests, set growth-chart limits for children and spot unusual measurements.',
      used: [['De Moivre and Gauss', 'Abraham de Moivre (1733) and Carl Friedrich Gauss (1809) developed the bell-shaped normal curve.'], ['Child growth charts', 'Health workers compare a child’s height or weight with WHO growth standards using z-scores to spot undernutrition.'], ['Standardised tests', 'Examination bodies convert raw marks to standard scores so results from different papers can be compared.']],
      steps: ['Find the mean μ and standard deviation σ.', 'Subtract the mean from your value.', 'Divide by σ.', 'Use a normal table to turn z into a percentage.'], mistakes: ['Dividing by the variance instead of σ.', 'Ignoring the sign: negative z means below average.'],
      ex: [
        ex('Health', 'A child growth check', 'Children of a certain age average 87 cm tall with σ = 3.5 cm. A child is 80 cm.', { bg: 'room', items: [['person', 0.4, 0.8, 0.8, { shirt: '#f472b6' }], ['line', 0.55, 0.3, 0.55, 0.8, '#1f2937', 2]] }, [['x', '80 cm'], ['μ', '87 cm'], ['σ', '3.5 cm']], 'z = (80 − 87) ÷ 3.5', 'z-score', -2, '', ['z = −7 ÷ 3.5', '= −2 → below −2 is flagged as stunting']),
        ex('Exams', 'Comparing two subjects', 'Maths: you got 70 (mean 55, σ 10). English: 75 (mean 70, σ 5). Find the maths z-score.', { bg: 'room', items: [['person', 0.3, 0.8, 1, { shirt: '#2563eb' }], ['box', 0.5, 0.35, 0.35, 0.25, '#ffffff', '70 vs 75']] }, [['x', '70'], ['μ', '55'], ['σ', '10']], 'z = (70 − 55) ÷ 10', 'Maths z-score', 1.5, '', ['z = 15 ÷ 10 = 1.5', 'English z = (75 − 70) ÷ 5 = 1', 'Maths was the stronger result']),
        ex('Factory', 'A bottle filling check', 'Bottles hold on average 500 mL with σ = 4 mL. One holds 492 mL.', { bg: 'room', items: [['box', 0.4, 0.35, 0.08, 0.35, '#93c5fd', '492']] }, [['x', '492 mL'], ['μ', '500 mL'], ['σ', '4 mL']], 'z = (492 − 500) ÷ 4', 'z-score', -2, '', ['z = −8 ÷ 4', '= −2 → unusually low, check the machine']),
      ],
    },
  });

  CHP.QB = { Q, cf, ex, panel, v };
  function erf(x) { const s = Math.sign(x), a = Math.abs(x), t = 1 / (1 + 0.3275911 * a); return s * (1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a)); }
})();
