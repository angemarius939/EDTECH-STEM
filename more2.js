/* CHP: more formulas, Primary 6 to Senior 3. Uses the compact builder from more.js. */
(function () {
  'use strict';
  const U = CHP.util, f = U.fmt, R = U.rand, P = U.pick, K = CHP.toon;
  const { Q, ex, panel, v } = CHP.QB;
  const frac = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;
  const rad = (d) => (d * Math.PI) / 180;

  /* ======================= PRIMARY 6 ======================= */
  Q({
    id: 'dissolving-mass', subject: 'chemistry', topic: 'Mixtures and solutions', year: 'P6', keywords: 'dissolve solution solute solvent salt sugar water mass conserved',
    title: 'Dissolving: mass is not lost',
    formula: `${v('ms', 'mass of solution')} = ${v('mu', 'mass of solute')} + ${v('mw', 'mass of solvent')}`,
    summary: 'When sugar or salt dissolves, it seems to disappear, but it is still there in tiny particles. The mass of the solution is the mass of the water plus the mass of what dissolved.',
    vars: [{ sym: 'solution', v: 'ms', name: 'Mass of the solution', unit: 'g' }, { sym: 'solute', v: 'mu', name: 'Mass of what dissolves (salt, sugar)', unit: 'g' }, { sym: 'solvent', v: 'mw', name: 'Mass of the liquid (water)', unit: 'g' }],
    params: [{ id: 'mu', sym: 'solute', label: 'Sugar added', min: 0, max: 60, step: 1, value: 20, unit: 'g' }, { id: 'mw', sym: 'solvent', label: 'Water', min: 50, max: 400, step: 10, value: 200, unit: 'g' }],
    x: 'mu', y: (p) => p.mu + p.mw, yLabel: 'mass of solution (g)', yUnit: 'g',
    calc: (p) => ({ res: [['Mass of solution', p.mu + p.mw, 'g'], ['Sugar in every 100 g', (100 * p.mu) / (p.mu + p.mw), 'g']], steps: [`mass of solution = ${p.mu} + ${p.mw} = <b>${p.mu + p.mw} g</b>`, '!The sugar is still there: taste the water, or boil it away and the sugar is left behind.'] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#f0fdf4');
      const bx = W * 0.2, bw = W * 0.6, by = H * 0.22, bh = H * 0.5, lvl = by + bh * (1 - (p.mw / 400) * 0.85);
      ctx.fillStyle = 'rgba(147,197,253,.55)'; ctx.fillRect(bx, lvl, bw, by + bh - lvl);
      const r = U.seeded(4); for (let i = 0; i < p.mu; i++) { const x = bx + 6 + r() * (bw - 12), y = lvl + 6 + ((r() * (by + bh - lvl - 10) + t * 8 * (r() - 0.5)) % (by + bh - lvl - 10)); U.dot(ctx, x, Math.max(lvl + 4, y), 1.6, '#f8fafc'); }
      K.line(ctx, [[bx, by], [bx, by + bh], [bx + bw, by + bh], [bx + bw, by]], '#334155', 3);
      K.rr(ctx, W * 0.15, H * 0.76, W * 0.7, H * 0.1, 6, '#1f2937'); K.text(ctx, (p.mu + p.mw) + ' g', W / 2, H * 0.81, { color: '#4ade80', size: 14, align: 'center' });
      K.pill(ctx, p.mu + ' g sugar + ' + p.mw + ' g water', W / 2, H * 0.1, { size: 11 });
    },
    predict: { q: '50 g of salt dissolves completely in 250 g of water. What does the salty water weigh?', options: ['250 g', '300 g', 'Less than 250 g because the salt disappeared'], answer: 1, why: 'Dissolving does not destroy matter. 250 + 50 = 300 g.' },
    practice() { const a = R(5, 60, 5), w = R(100, 500, 50); return P([0, 1]) ? { q: `${a} g of sugar dissolves in ${w} g of water. What is the mass of the solution?`, answer: a + w, unit: 'g', solution: ['solution = solute + solvent', `= ${a} + ${w}`, `= ${a + w} g`] } : { q: `A salt solution has a mass of ${a + w} g. It was made with ${w} g of water. How much salt was dissolved?`, answer: a, unit: 'g', solution: ['solute = solution − solvent', `= ${a + w} − ${w}`, `= ${a} g`] }; },
    learn: {
      words: 'Solution = what dissolved + the water.', analogy: 'Sugar dissolving is like a crowd of people walking into a big market: you cannot see them any more, but they are all still inside.',
      why: 'It shows that matter is never lost, only spread out. Cooks, nurses mixing oral rehydration salts and factories making drinks all rely on this.',
      used: [['Oral rehydration solution', 'Health workers mix a measured mass of salts and sugar in 1 litre of water to treat dehydration from diarrhoea.'], ['Salt from sea water', 'Salt makers let sea water evaporate in shallow ponds; the dissolved salt is left behind.'], ['Juice factories', 'Factories weigh sugar and water exactly so every bottle tastes the same.']],
      steps: ['Weigh the solid you dissolve.', 'Weigh the water.', 'Add the two masses.', 'The answer is the same before and after dissolving.'], mistakes: ['Thinking the solid “disappears” and has no mass.', 'Mixing up volume (mL) and mass (g).'],
      ex: [
        ex('Health centre', 'Making ORS for a child', 'A nurse dissolves 21 g of ORS powder in 1 000 g of clean water. What is the mass of the drink?', { bg: 'room', items: [['box', 0.2, 0.4, 0.18, 0.38, '#bfdbfe', 'water'], ['box', 0.45, 0.6, 0.12, 0.18, '#fde68a', 'ORS'], ['person', 0.8, 0.78, 1, { shirt: '#f8fafc', arm: 1.8 }]] }, [['Powder', '21 g'], ['Water', '1 000 g']], '21 + 1 000', 'Mass of ORS drink', 1021, 'g', ['solution = solute + solvent', '= 21 + 1 000', '= 1 021 g']),
        ex('Kitchen', 'Sweet tea', 'Two spoons of sugar (12 g) dissolve in a 250 g cup of tea.', { bg: 'room', items: [['box', 0.35, 0.55, 0.2, 0.23, '#b45309', 'tea'], ['person', 0.75, 0.78, 1, { shirt: '#be185d', arm: 2 }], ['pill', 0.45, 0.2, '12 g sugar']] }, [['Sugar', '12 g'], ['Tea', '250 g']], '12 + 250', 'Mass of sweet tea', 262, 'g', ['solution = 12 + 250', '= 262 g']),
        ex('Salt pans', 'Getting salt back', 'A 520 g salt solution is left in the sun. The 480 g of water evaporates. How much salt is left?', { bg: 'out', items: [['sun', 0.85, 0.15], ['water', 0.15, 0.7, 0.6, 0.08], ['pill', 0.45, 0.35, '520 g − 480 g water']] }, [['Solution', '520 g'], ['Water', '480 g']], '520 − 480', 'Salt left', 40, 'g', ['solute = solution − solvent', '= 520 − 480', '= 40 g']),
      ],
    },
  });

  Q({
    id: 'cuboid', subject: 'computing', topic: 'Mathematics · Volume', year: 'P6', keywords: 'volume cuboid box tank litre capacity',
    title: 'Volume of a cuboid',
    formula: `${v('V')} = ${v('l')} × ${v('w')} × ${v('h')}`,
    summary: 'Volume is how much space a box takes up: the number of 1 cm cubes that fill it. 1 000 cm³ holds exactly 1 litre.',
    vars: [{ sym: 'V', name: 'Volume', unit: 'cm³' }, { sym: 'l', name: 'Length', unit: 'cm' }, { sym: 'w', name: 'Width', unit: 'cm' }, { sym: 'h', name: 'Height', unit: 'cm' }],
    params: [{ id: 'l', sym: 'l', label: 'Length', min: 5, max: 100, step: 5, value: 40, unit: 'cm' }, { id: 'w', sym: 'w', label: 'Width', min: 5, max: 60, step: 5, value: 25, unit: 'cm' }, { id: 'h', sym: 'h', label: 'Height', min: 5, max: 60, step: 5, value: 20, unit: 'cm' }],
    x: 'h', y: (p) => p.l * p.w * p.h, yLabel: 'volume (cm³)', yUnit: 'cm³',
    calc: (p) => { const V = p.l * p.w * p.h; return { res: [['Volume', V, 'cm³'], ['Holds', V / 1000, 'litres']], steps: [`V = ${p.l} × ${p.w} × ${p.h} = <b>${V} cm³</b>`, `${V} ÷ 1 000 = <b>${f(V / 1000)} L</b>`] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#eff6ff');
      const s = Math.min((W - 80) / 130, (H - 70) / 90), l = p.l * s, h = p.h * s, d = p.w * s * 0.5, x0 = 24, y0 = H - 30;
      const fill = 0.5 + 0.5 * Math.sin(t * 0.8);
      K.poly(ctx, [[x0, y0 - h * fill], [x0 + l, y0 - h * fill], [x0 + l + d, y0 - h * fill - d], [x0 + d, y0 - h * fill - d]], 'rgba(59,130,246,.35)', null);
      ctx.fillStyle = 'rgba(59,130,246,.45)'; ctx.fillRect(x0, y0 - h * fill, l, h * fill);
      K.poly(ctx, [[x0, y0], [x0 + l, y0], [x0 + l, y0 - h], [x0, y0 - h]], null, '#1e3a8a');
      K.poly(ctx, [[x0, y0 - h], [x0 + d, y0 - h - d], [x0 + l + d, y0 - h - d], [x0 + l, y0 - h]], null, '#1e3a8a');
      K.poly(ctx, [[x0 + l, y0], [x0 + l + d, y0 - d], [x0 + l + d, y0 - h - d], [x0 + l, y0 - h]], null, '#1e3a8a');
      K.pill(ctx, f((p.l * p.w * p.h) / 1000) + ' L', x0 + l / 2, y0 - h / 2, { size: 12 });
    },
    predict: { q: 'If you double only the height of a water tank, what happens to its volume?', options: ['It doubles', 'It becomes 4 times bigger', 'It becomes 8 times bigger'], answer: 0, why: 'V = l × w × h. Doubling one side doubles V. Doubling all three sides would make it 8 times bigger.' },
    practice() { const l = R(10, 80, 5), w = R(10, 50, 5), h = R(10, 50, 5); return P([0, 1]) ? { q: `A box is ${l} cm long, ${w} cm wide and ${h} cm high. What is its volume?`, answer: l * w * h, unit: 'cm³', solution: ['V = l × w × h', `= ${l} × ${w} × ${h}`, `= ${l * w * h} cm³`] } : { q: `A fish tank is ${l} cm × ${w} cm × ${h} cm. How many litres of water does it hold?`, answer: (l * w * h) / 1000, unit: 'L', solution: [`V = ${l * w * h} cm³`, '1 L = 1 000 cm³', `= ${(l * w * h) / 1000} L`] }; },
    learn: {
      words: 'Volume = length × width × height.', analogy: 'Fill the floor of a box with sugar cubes (length × width), then stack layers up to the top (× height).',
      why: 'Volume tells you how much water a tank holds, how much sand fills a lorry and how much concrete a building needs.',
      used: [['Rainwater tanks', 'Families and schools size rainwater tanks in litres so they store enough water for the dry season.'], ['Shipping containers', 'Every container has the same inside size, so ships and lorries across the world can be loaded efficiently.'], ['Concrete for buildings', 'Builders work out the volume of foundations and slabs to order the right amount of concrete.']],
      steps: ['Use the same unit for all three sides.', 'Multiply length × width × height.', 'For litres, divide cm³ by 1 000.'], mistakes: ['Adding instead of multiplying.', 'Mixing metres and centimetres.'],
      ex: [
        ex('School', 'Rainwater tank', 'A school tank is 2 m long, 1 m wide and 1.5 m high. 1 m³ = 1 000 L. How many litres does it hold?', { bg: 'out', items: [['rain', 0.2, 0.15], ['box', 0.45, 0.4, 0.3, 0.34, '#93c5fd', 'tank'], ['house', 0.15, 0.74, 1.2], ['cloud', 0.15, 0.12]] }, [['Size', '2 m × 1 m × 1.5 m']], '2 × 1 × 1.5 × 1 000', 'Water held', 3000, 'L', ['V = 2 × 1 × 1.5 = 3 m³', '3 × 1 000', '= 3 000 L']),
        ex('Market', 'A box of soap bars', 'A carton is 30 cm × 20 cm × 10 cm. Each soap bar takes 200 cm³. How many bars fit?', { bg: 'room', items: [['box', 0.25, 0.45, 0.35, 0.3, '#fcd34d', 'soap carton'], ['person', 0.8, 0.78, 1, { shirt: '#16a34a' }]] }, [['Carton', '30 × 20 × 10 cm'], ['Bar', '200 cm³']], '6 000 ÷ 200', 'Bars that fit', 30, 'bars', ['V = 30 × 20 × 10 = 6 000 cm³', '6 000 ÷ 200', '= 30 bars']),
        ex('Building site', 'Sand in a lorry', 'A lorry box is 4 m × 2 m × 0.5 m. What volume of sand does it carry when full?', { bg: 'out', ground: '#d6b98c', items: [['box', 0.2, 0.5, 0.5, 0.18, '#f59e0b', 'sand 4 × 2 × 0.5 m'], ['circle', 0.3, 0.72, 10, '#374151'], ['circle', 0.6, 0.72, 10, '#374151'], ['sun', 0.88, 0.15]] }, [['Box', '4 m × 2 m × 0.5 m']], '4 × 2 × 0.5', 'Sand', 4, 'm³', ['V = l × w × h', '= 4 × 2 × 0.5', '= 4 m³']),
      ],
    },
  });

  Q({
    id: 'cells', subject: 'physics', topic: 'Electricity · Circuits', year: 'P6', keywords: 'cell battery series voltage bulb torch circuit',
    title: 'Cells in series',
    formula: `${v('V', 'V<sub>total</sub>')} = ${v('n')} × ${v('Vc', 'V<sub>cell</sub>')}`,
    summary: 'Cells joined end to end (+ to −) add their voltages, so the bulb gets a bigger push and shines brighter.',
    vars: [{ sym: 'V total', v: 'V', name: 'Total voltage', unit: 'V' }, { sym: 'n', name: 'Number of cells', unit: '' }, { sym: 'V cell', v: 'Vc', name: 'Voltage of one cell', unit: 'V' }],
    params: [{ id: 'n', sym: 'n', label: 'Number of cells', min: 1, max: 6, step: 1, value: 2, unit: '' }, { id: 'Vc', sym: 'V cell', label: 'Voltage of one cell', min: 1.2, max: 3, step: 0.3, value: 1.5, unit: 'V' }],
    x: 'n', y: (p) => p.n * p.Vc, yLabel: 'total voltage (V)', yUnit: 'V',
    calc: (p) => ({ res: [['Total voltage', p.n * p.Vc, 'V'], ['Bulb brightness (6 V bulb)', Math.min(100, ((p.n * p.Vc) / 6) ** 2 * 100), '%']], steps: [`V = ${p.n} × ${f(p.Vc)} = <b>${f(p.n * p.Vc)} V</b>`, p.n * p.Vc > 7 ? '!Too much voltage for a 6 V bulb: it could burn out.' : '!More cells in series → brighter bulb.'] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#fefce8');
      const V = p.n * p.Vc, cw = Math.min(34, (W - 60) / p.n - 4), y = H * 0.75;
      K.line(ctx, [[30, y], [30, H * 0.25], [W - 30, H * 0.25], [W - 30, y]], '#475569', 3);
      for (let i = 0; i < p.n; i++) { const x = W / 2 - (p.n * (cw + 4)) / 2 + i * (cw + 4); K.rr(ctx, x, y - 12, cw, 24, 4, '#1f2937'); K.rr(ctx, x + cw - 6, y - 12, 6, 24, 2, '#f59e0b', null); K.text(ctx, '+', x + cw - 3, y - 18, { size: 10, align: 'center' }); }
      K.line(ctx, [[30, y], [W / 2 - (p.n * (cw + 4)) / 2, y]], '#475569', 3); K.line(ctx, [[W / 2 + (p.n * (cw + 4)) / 2, y], [W - 30, y]], '#475569', 3);
      K.bulb(ctx, W / 2, H * 0.25, 16, Math.min(1, V / 6) * (V > 7 ? (Math.sin(t * 20) > 0 ? 1 : 0.3) : 1));
      for (let k = 0; k < 8; k++) { const ph = ((t * V * 0.08 + k / 8) % 1); const per = 2 * (W - 60) + 2 * (y - H * 0.25); let d = ph * per, x, yy; if (d < y - H * 0.25) { x = 30; yy = y - d; } else if ((d -= y - H * 0.25) < W - 60) { x = 30 + d; yy = H * 0.25; } else if ((d -= W - 60) < y - H * 0.25) { x = W - 30; yy = H * 0.25 + d; } else { d -= y - H * 0.25; x = W - 30 - d; yy = y; } U.dot(ctx, x, yy, 3, '#2563eb'); }
      K.pill(ctx, f(V) + ' V', W / 2, H * 0.9, { size: 12 });
    },
    predict: { q: 'A torch uses 3 cells of 1.5 V in series. What voltage does the bulb get?', options: ['1.5 V', '3 V', '4.5 V'], answer: 2, why: '3 × 1.5 = 4.5 V. In series, voltages add up.' },
    practice() { const n = R(2, 8, 1), c = P([1.2, 1.5, 2, 3]); return P([0, 1]) ? { q: `${n} cells of ${c} V are joined in series. What is the total voltage?`, answer: n * c, unit: 'V', solution: ['V = n × V cell', `= ${n} × ${c}`, `= ${f(n * c)} V`] } : { q: `How many ${c} V cells in series are needed to make ${f(n * c)} V?`, answer: n, unit: 'cells', solution: ['n = V ÷ V cell', `= ${f(n * c)} ÷ ${c}`, `= ${n}`] }; },
    learn: {
      words: 'Total voltage = number of cells × voltage of one cell.', analogy: 'Each cell is a person pushing a cart. Line up more people behind each other and the push gets stronger.',
      why: 'It lets you choose the right batteries for torches, radios, solar lamps and toys without burning out the bulb.',
      used: [['Solar home systems', 'Solar battery packs join many cells in series to reach 12 V for lights and phone charging in homes off the grid.'], ['Electric motorcycles', 'E-moto battery packs connect dozens of cells in series to reach about 60–72 V.'], ['Torches and radios', 'Two or three 1.5 V cells in a row power most torches and radios.']],
      steps: ['Count the cells joined + to −.', 'Multiply by the voltage of one cell.', 'Check the bulb or device can take that voltage.'], mistakes: ['Putting one cell the wrong way round (it cancels another).', 'Using too many cells for the bulb.'],
      ex: [
        ex('Home', 'Solar lamp battery', 'A solar lamp battery has 4 cells of 3 V in series. What voltage does it give?', { bg: 'night', items: [['house', 0.3, 0.74, 1.3], ['bulb', 0.3, 0.45, 9], ['box', 0.65, 0.6, 0.2, 0.12, '#1f2937', '4 × 3 V', { fg: '#fde047' }]] }, [['Cells', '4'], ['Each', '3 V']], '4 × 3', 'Battery voltage', 12, 'V', ['V = 4 × 3', '= 12 V']),
        ex('Shop', 'Radio batteries', 'A radio needs 6 V. How many 1.5 V cells are needed in series?', { bg: 'room', items: [['box', 0.3, 0.5, 0.3, 0.2, '#7c3aed', 'radio 6 V', { fg: '#ffffff' }], ['person', 0.8, 0.78, 1, { shirt: '#0ea5e9' }]] }, [['Needed', '6 V'], ['One cell', '1.5 V']], '6 ÷ 1.5', 'Cells needed', 4, 'cells', ['n = V ÷ V cell', '= 6 ÷ 1.5', '= 4 cells']),
        ex('Road', 'Electric moto pack', 'An electric moto battery pack has 20 cells of 3.6 V in series.', { bg: 'out', items: [['road', 0.76], ['moto', 0.45, 0.82, 1.1, { color: '#16a34a', move: 0.15 }], ['pill', 0.5, 0.2, '20 cells × 3.6 V']] }, [['Cells', '20'], ['Each', '3.6 V']], '20 × 3.6', 'Pack voltage', 72, 'V', ['V = 20 × 3.6', '= 72 V']),
      ],
    },
  });

  Q({
    id: 'ratio', subject: 'computing', topic: 'Mathematics · Ratio', year: 'P6', keywords: 'ratio share proportion divide parts',
    title: 'Sharing in a ratio',
    formula: `${v('s', 'share')} = ${v('T', 'total')} × ${frac(v('a', 'your parts'), v('n', 'all parts'))}`,
    summary: 'A ratio like 2 : 3 splits a total into 5 equal parts. One person gets 2 of the parts, the other gets 3.',
    vars: [{ sym: 'share', v: 's', name: 'What one side receives', unit: '' }, { sym: 'total', v: 'T', name: 'Amount to share', unit: 'RWF' }, { sym: 'parts', v: 'a', name: 'Parts for this side', unit: '' }],
    params: [{ id: 'T', sym: 'total', label: 'Amount to share', min: 1000, max: 50000, step: 1000, value: 20000, unit: 'RWF' }, { id: 'a', sym: 'a', label: 'Parts for Aline', min: 1, max: 9, step: 1, value: 2, unit: '' }, { id: 'b', sym: 'b', label: 'Parts for Eric', min: 1, max: 9, step: 1, value: 3, unit: '' }],
    x: 'a', y: (p) => (p.T * p.a) / (p.a + p.b), yLabel: 'Aline’s share (RWF)', yUnit: 'RWF',
    calc: (p) => { const n = p.a + p.b, one = p.T / n; return { res: [['Aline gets', one * p.a, 'RWF'], ['Eric gets', one * p.b, 'RWF'], ['One part', one, 'RWF']], steps: [`total parts = ${p.a} + ${p.b} = ${n}`, `one part = ${p.T} ÷ ${n} = ${f(one)} RWF`, `Aline: ${p.a} × ${f(one)} = <b>${f(one * p.a)} RWF</b>`, `Eric: ${p.b} × ${f(one)} = <b>${f(one * p.b)} RWF</b>`] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#fff7ed'); const n = p.a + p.b, bw = (W - 40) / n;
      for (let i = 0; i < n; i++) K.rr(ctx, 20 + i * bw + 2, H * 0.35, bw - 4, H * 0.18, 4, i < p.a ? '#f472b6' : '#60a5fa');
      K.person(ctx, 20 + (p.a * bw) / 2, H * 0.88, 0.6, { shirt: '#db2777', arm: 2.2 + Math.sin(t * 3) * 0.2 }); K.person(ctx, 20 + p.a * bw + (p.b * bw) / 2, H * 0.88, 0.6, { shirt: '#2563eb', arm2: -2.2 });
      K.pill(ctx, p.a + ' : ' + p.b, W / 2, H * 0.18, { size: 13 });
    },
    predict: { q: 'Two farmers share 12 bags of maize in the ratio 1 : 2. How many bags does the second farmer get?', options: ['6', '8', '4'], answer: 1, why: '3 parts → 4 bags per part. The second farmer gets 2 parts = 8 bags.' },
    practice() { const a = R(1, 5, 1), b = R(1, 5, 1), one = R(200, 3000, 100), T = one * (a + b); return { q: `Share ${T} RWF between two friends in the ratio ${a} : ${b}. How much does the first friend get?`, answer: one * a, unit: 'RWF', solution: [`parts = ${a} + ${b} = ${a + b}`, `one part = ${T} ÷ ${a + b} = ${one}`, `first friend = ${a} × ${one} = ${one * a} RWF`] }; },
    learn: {
      words: 'Add the parts, find one part, then multiply.', analogy: 'Cutting a cake into equal slices and giving 2 slices to one friend and 3 to another.',
      why: 'Ratios are used to share profits fairly, mix cement and concrete, and follow recipes for any number of people.',
      used: [['Cooperative profits', 'Farming cooperatives share profits in the ratio of what each member delivered.'], ['Concrete mixes', 'Builders mix cement, sand and gravel in ratios like 1 : 2 : 4 so concrete is strong.'], ['Map scales', 'A map scale is a ratio that turns centimetres on paper into kilometres on the ground.']],
      steps: ['Add the ratio parts.', 'Divide the total by the number of parts.', 'Multiply by each person’s parts.', 'Check the shares add up to the total.'], mistakes: ['Dividing by one number of the ratio instead of the total parts.'],
      ex: [
        ex('Cooperative', 'Sharing profit', 'Two members share 90 000 RWF profit in the ratio 4 : 5. How much does the second member get?', { bg: 'out', items: [['house', 0.2, 0.74, 1.2], ['person', 0.5, 0.8, 1, { shirt: '#db2777' }], ['person', 0.7, 0.8, 1, { shirt: '#2563eb' }], ['coins', 0.6, 0.78, 6], ['pill', 0.6, 0.15, '90 000 RWF · 4 : 5']] }, [['Total', '90 000 RWF'], ['Ratio', '4 : 5']], '90 000 ÷ 9 × 5', 'Second share', 50000, 'RWF', ['parts = 9', 'one part = 10 000', '5 × 10 000 = 50 000 RWF']),
        ex('Building site', 'Mixing mortar', 'Mortar is cement and sand in the ratio 1 : 3. How much sand goes with 2 bags of cement?', { bg: 'out', ground: '#d6b98c', items: [['box', 0.2, 0.55, 0.12, 0.2, '#9ca3af', 'cement'], ['box', 0.4, 0.5, 0.25, 0.25, '#f59e0b', 'sand'], ['person', 0.8, 0.8, 1, { shirt: '#0f766e' }]] }, [['Ratio', '1 : 3'], ['Cement', '2 bags']], '2 × 3', 'Sand needed', 6, 'bags', ['1 part = 2 bags', 'sand = 3 parts', '= 6 bags']),
        ex('Kitchen', 'Rice and water', 'Rice is cooked with water in the ratio 1 : 2. How much water for 3 cups of rice?', { bg: 'room', items: [['box', 0.3, 0.55, 0.2, 0.2, '#f8fafc', 'rice'], ['flame', 0.4, 0.78], ['person', 0.8, 0.78, 1, { shirt: '#f97316' }]] }, [['Ratio', '1 : 2'], ['Rice', '3 cups']], '3 × 2', 'Water', 6, 'cups', ['water = 2 × rice', '= 2 × 3', '= 6 cups']),
      ],
    },
  });

  /* ======================= SENIOR 1 ======================= */
  Q({
    id: 'relative-mass', subject: 'chemistry', topic: 'Atoms and molecules', year: 'S1', keywords: 'relative formula mass molecular mass Mr Ar compound',
    title: 'Relative formula mass',
    formula: `${v('M', 'M<sub>r</sub>')} = 12×${v('c', 'C')} + 1×${v('h', 'H')} + 16×${v('o', 'O')}`,
    summary: 'Add up the relative atomic masses of every atom in the formula. Carbon is 12, hydrogen 1 and oxygen 16.',
    vars: [{ sym: 'Mr', v: 'M', name: 'Relative formula mass', unit: '' }, { sym: 'C', v: 'c', name: 'Carbon atoms (Ar 12)', unit: '' }, { sym: 'H', v: 'h', name: 'Hydrogen atoms (Ar 1)', unit: '' }, { sym: 'O', v: 'o', name: 'Oxygen atoms (Ar 16)', unit: '' }],
    params: [{ id: 'c', sym: 'C', label: 'Carbon atoms', min: 0, max: 12, step: 1, value: 6, unit: '' }, { id: 'h', sym: 'H', label: 'Hydrogen atoms', min: 0, max: 24, step: 1, value: 12, unit: '' }, { id: 'o', sym: 'O', label: 'Oxygen atoms', min: 0, max: 12, step: 1, value: 6, unit: '' }],
    x: 'c', y: (p) => 12 * p.c + p.h + 16 * p.o, yLabel: 'Mr', yUnit: '',
    calc: (p) => { const M = 12 * p.c + p.h + 16 * p.o, nm = { '6,12,6': 'glucose', '0,2,1': 'water', '1,0,2': 'carbon dioxide', '1,4,0': 'methane', '2,6,1': 'ethanol', '12,22,11': 'table sugar' }[[p.c, p.h, p.o].join()]; return { res: [['Mr', M, ''], ['Formula', 'C' + sub(p.c) + 'H' + sub(p.h) + 'O' + sub(p.o), nm || '']], steps: [`Mr = 12×${p.c} + 1×${p.h} + 16×${p.o}`, `= ${12 * p.c} + ${p.h} + ${16 * p.o} = <b>${M}</b>`] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#f8fafc'); const atoms = [].concat(Array(p.c).fill(['C', '#374151', 11]), Array(p.h).fill(['H', '#e5e7eb', 7]), Array(p.o).fill(['O', '#ef4444', 10]));
      const r = U.seeded(9), cols = Math.ceil(Math.sqrt(atoms.length || 1));
      atoms.forEach((a, i) => { const x = 30 + ((i % cols) + 0.5) * ((W - 60) / cols) + Math.sin(t * 2 + i) * 2, y = 40 + (Math.floor(i / cols) + 0.5) * ((H - 80) / cols) + (r() - 0.5) * 6; K.circle(ctx, x, y, a[2], a[1]); K.text(ctx, a[0], x, y, { size: 9, align: 'center', color: a[0] === 'C' ? '#fff' : '#111' }); });
      K.pill(ctx, 'Mr = ' + (12 * p.c + p.h + 16 * p.o), W / 2, H - 20, { size: 12 });
    },
    predict: { q: 'Which has the bigger relative formula mass: water (H₂O) or carbon dioxide (CO₂)?', options: ['Water, 18', 'Carbon dioxide, 44', 'They are equal'], answer: 1, why: 'H₂O = 2 + 16 = 18. CO₂ = 12 + 32 = 44.' },
    practice() { const list = [['H₂O', 18], ['CO₂', 44], ['CH₄', 16], ['C₂H₆O (ethanol)', 46], ['C₆H₁₂O₆ (glucose)', 180], ['O₂', 32], ['C₃H₈ (propane)', 44], ['CH₃COOH (vinegar acid)', 60]], it = P(list); return { q: `Using C = 12, H = 1, O = 16, find the relative formula mass of ${it[0]}.`, answer: it[1], unit: '', tol: 0, abs: 0.01, solution: ['Add up the mass of every atom.', `Mr = ${it[1]}`] }; },
    learn: {
      words: 'Mr = add the masses of all the atoms in the formula.', analogy: 'Like adding up the price of every item in a shopping basket to get the bill.',
      why: 'Mr links the mass you weigh to the number of particles, so it is the first step in every chemical calculation.',
      used: [['Medicines', 'Pharmacists use molecular masses to work out doses of medicines such as paracetamol.'], ['Fertilisers', 'The nitrogen content of fertilisers like urea is found from its formula mass.'], ['Brewing and baking', 'Fermentation turns glucose (Mr 180) into ethanol (Mr 46) and CO₂ (Mr 44).']],
      steps: ['Write the formula.', 'Count each type of atom.', 'Multiply each count by its atomic mass.', 'Add them up.'], mistakes: ['Forgetting the small number applies only to the atom before it.', 'Using atomic number instead of atomic mass.'],
      ex: [
        ex('Hospital', 'Glucose drip', 'A glucose drip contains C₆H₁₂O₆. What is its Mr?', { bg: 'room', items: [['box', 0.3, 0.2, 0.12, 0.25, '#e0f2fe', 'glucose'], ['line', 0.36, 0.45, 0.36, 0.7, '#64748b', 2], ['person', 0.7, 0.78, 1, { shirt: '#f8fafc' }]] }, [['C', '6 × 12 = 72'], ['H', '12 × 1 = 12'], ['O', '6 × 16 = 96']], '72 + 12 + 96', 'Mr of glucose', 180, '', ['Mr = 72 + 12 + 96', '= 180']),
        ex('Kitchen', 'Cooking gas', 'Cooking gas contains propane, C₃H₈. What is its Mr?', { bg: 'room', items: [['box', 0.25, 0.5, 0.12, 0.28, '#2563eb', 'gas', { fg: '#ffffff' }], ['flame', 0.55, 0.7], ['person', 0.8, 0.78, 1, { shirt: '#f97316' }]] }, [['C', '3 × 12 = 36'], ['H', '8 × 1 = 8']], '36 + 8', 'Mr of propane', 44, '', ['Mr = 36 + 8', '= 44']),
        ex('Farm', 'Urea fertiliser', 'Urea is CO(NH₂)₂. Using C = 12, O = 16, N = 14, H = 1, what is its Mr?', { bg: 'field', items: [['box', 0.2, 0.5, 0.15, 0.2, '#f8fafc', 'urea'], ['person', 0.6, 0.8, 1, { shirt: '#16a34a' }], ['sun', 0.88, 0.15]] }, [['C + O', '12 + 16'], ['N', '2 × 14 = 28'], ['H', '4 × 1 = 4']], '12 + 16 + 28 + 4', 'Mr of urea', 60, '', ['Mr = 12 + 16 + 28 + 4', '= 60']),
      ],
    },
  });
  function sub(n) { return n === 1 ? '' : n === 0 ? '₀' : String(n).split('').map((d) => '₀₁₂₃₄₅₆₇₈₉'[d]).join(''); }

  Q({
    id: 'shells', subject: 'chemistry', topic: 'Structure of the atom', year: 'S1', keywords: 'electron shell arrangement configuration valence 2n2 periodic table group',
    title: 'Electron shells (2n²)',
    formula: `max electrons in shell ${v('n')} = 2${v('n')}²`,
    summary: 'Electrons fill shells from the inside out: 2 in the first shell, then 8, then 8 (for the first 20 elements). The outer electrons decide how an element reacts.',
    vars: [{ sym: 'n', name: 'Shell number', unit: '' }, { sym: 'Z', name: 'Atomic number (number of electrons)', unit: '' }],
    params: [{ id: 'Z', sym: 'Z', label: 'Atomic number', min: 1, max: 20, step: 1, value: 11, unit: '' }],
    x: 'Z', y: (p) => conf(p.Z).slice(-1)[0], yLabel: 'outer electrons', yUnit: '',
    calc: (p) => { const c = conf(p.Z); return { res: [['Arrangement', c.join(', '), EL[p.Z - 1]], ['Outer electrons', c[c.length - 1], ''], ['Shells used', c.length, '']], steps: [`${EL[p.Z - 1]} has ${p.Z} electrons`, `fill 2, then 8, then 8: <b>${c.join(', ')}</b>`, `group ${c[c.length - 1] === 8 || p.Z === 2 ? '0 (full outer shell, unreactive)' : c[c.length - 1]}, period ${c.length}`] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#0f172a'); const c = conf(p.Z), cx = W / 2, cy = H / 2, R0 = Math.min(W, H) * 0.12;
      K.circle(ctx, cx, cy, R0 * 0.6, '#ef4444', '#fca5a5'); K.text(ctx, EL[p.Z - 1].split(' ')[0], cx, cy, { size: 11, align: 'center', color: '#fff' });
      c.forEach((nE, s) => { const r = R0 * (1.2 + s * 0.85); ctx.strokeStyle = 'rgba(148,163,184,.6)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke(); for (let k = 0; k < nE; k++) { const a = t * (0.8 - s * 0.2) + (k / nE) * Math.PI * 2; U.dot(ctx, cx + Math.cos(a) * r, cy + Math.sin(a) * r, 4, s === c.length - 1 ? '#fde047' : '#60a5fa'); } });
      K.pill(ctx, c.join(', '), cx, H - 18, { size: 12 });
    },
    predict: { q: 'Sodium has 11 electrons. How many are in its outer shell?', options: ['1', '3', '8'], answer: 0, why: '2 + 8 fill the first two shells; the 11th electron goes alone into the third shell. That lone electron makes sodium very reactive.' },
    practice() { if (P([0, 1])) { const n = R(1, 4, 1); return { q: `What is the greatest number of electrons that shell ${n} can hold?`, answer: 2 * n * n, unit: '', solution: ['max = 2n²', `= 2 × ${n}²`, `= ${2 * n * n}`] }; } const Z = R(3, 20, 1), c = conf(Z); return { q: `An atom has atomic number ${Z}. How many electrons are in its outer shell?`, answer: c[c.length - 1], unit: '', solution: [`fill 2, 8, 8: ${c.join(', ')}`, `outer shell has ${c[c.length - 1]}`] }; },
    learn: {
      words: 'Shells fill 2, then 8, then 8. Shell n can hold at most 2n².', analogy: 'Like seats in a stadium: the front row fills first, then the next rows, which have more seats.',
      why: 'Outer electrons explain the periodic table: elements with the same number of outer electrons react in similar ways.',
      used: [['The periodic table', 'Mendeleev arranged elements by their properties; electron shells later explained why his table works.'], ['Neon signs', 'Neon has a full outer shell, so it does not react; it glows safely in lights.'], ['Sodium in salt', 'Sodium gives away its single outer electron to chlorine, forming table salt.']],
      steps: ['Find the atomic number Z (electrons).', 'Put 2 in shell 1.', 'Put up to 8 in shell 2, then shell 3.', 'The last number is the outer electrons (= group number).'], mistakes: ['Putting 8 in the first shell.', 'Using mass number instead of atomic number.'],
      ex: [
        ex('Kitchen', 'Chlorine in table salt', 'Chlorine has 17 electrons. How many are in its outer shell?', { bg: 'room', items: [['atom', 0.35, 0.42], ['box', 0.65, 0.5, 0.14, 0.28, '#f8fafc', 'salt'], ['pill', 0.35, 0.12, 'Cl · Z = 17']] }, [['Electrons', '17'], ['Fill', '2, 8, 7']], '17 − 2 − 8', 'Outer electrons', 7, '', ['2 + 8 = 10', '17 − 10 = 7', 'arrangement 2, 8, 7']),
        ex('Town', 'Neon sign', 'Neon (Z = 10) does not react. How many electrons are in its outer shell?', { bg: 'night', items: [['box', 0.25, 0.3, 0.5, 0.18, '#f43f5e', 'OPEN', { fg: '#ffffff' }], ['house', 0.5, 0.74, 1.6]] }, [['Electrons', '10'], ['Fill', '2, 8']], '10 − 2', 'Outer electrons', 8, '', ['2 in shell 1', '8 in shell 2', 'full outer shell → unreactive']),
        ex('Hospital', 'Calcium in bones', 'Calcium (Z = 20) is in bones and milk. How many outer electrons does it have?', { bg: 'room', items: [['atom', 0.3, 0.4], ['box', 0.6, 0.45, 0.12, 0.3, '#f8fafc', 'milk'], ['pill', 0.3, 0.12, 'Ca · Z = 20']] }, [['Electrons', '20'], ['Fill', '2, 8, 8, 2']], '20 − 18', 'Outer electrons', 2, '', ['2 + 8 + 8 = 18', '20 − 18 = 2', 'group 2']),
      ],
    },
  });
  const EL = ['H hydrogen', 'He helium', 'Li lithium', 'Be beryllium', 'B boron', 'C carbon', 'N nitrogen', 'O oxygen', 'F fluorine', 'Ne neon', 'Na sodium', 'Mg magnesium', 'Al aluminium', 'Si silicon', 'P phosphorus', 'S sulfur', 'Cl chlorine', 'Ar argon', 'K potassium', 'Ca calcium'];
  function conf(Z) { const c = []; let left = Z; [2, 8, 8, 2].forEach((cap) => { if (left > 0) { c.push(Math.min(cap, left)); left -= cap; } }); return c; }

  Q({
    id: 'reflection', subject: 'physics', topic: 'Light · Reflection', year: 'S1', keywords: 'mirror reflection angle incidence normal periscope image',
    title: 'Law of reflection',
    formula: `angle of reflection ${v('r')} = angle of incidence ${v('i')}`,
    summary: 'Light bounces off a mirror at the same angle it arrives, measured from the normal (the line at 90° to the mirror).',
    vars: [{ sym: 'i', name: 'Angle of incidence (from the normal)', unit: '°' }, { sym: 'r', name: 'Angle of reflection', unit: '°' }],
    params: [{ id: 'i', sym: 'i', label: 'Angle of incidence', min: 0, max: 85, step: 1, value: 35, unit: '°' }],
    x: 'i', y: (p) => 180 - 2 * p.i, yLabel: 'angle between rays (°)', yUnit: '°',
    calc: (p) => ({ res: [['Angle of reflection r', p.i, '°'], ['Angle between the two rays', 2 * p.i, '°'], ['Angle ray turns through', 180 - 2 * p.i, '°']], steps: [`r = i = <b>${p.i}°</b>`, `the two rays are i + r = ${2 * p.i}° apart`] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#0b1220'); const mx = W / 2, my = H * 0.78, L = Math.min(W, H) * 0.6, a = rad(p.i);
      K.rr(ctx, 20, my, W - 40, 8, 2, '#cbd5e1', '#94a3b8'); U.line(ctx, [[mx, my], [mx, my - L * 0.9]], '#94a3b8', 1, [5, 5]);
      const sx = mx - Math.sin(a) * L, sy = my - Math.cos(a) * L, ex2 = mx + Math.sin(a) * L, ey = my - Math.cos(a) * L;
      U.line(ctx, [[sx, sy], [mx, my]], '#fde047', 3); U.line(ctx, [[mx, my], [ex2, ey]], '#fde047', 3);
      const k = (t * 0.5) % 1, pt = k < 0.5 ? [sx + (mx - sx) * k * 2, sy + (my - sy) * k * 2] : [mx + (ex2 - mx) * (k - 0.5) * 2, my + (ey - my) * (k - 0.5) * 2]; U.dot(ctx, pt[0], pt[1], 5, '#fff');
      K.pill(ctx, 'i = ' + p.i + '°', mx - 50, my - 40, { size: 11 }); K.pill(ctx, 'r = ' + p.i + '°', mx + 50, my - 40, { size: 11 });
    },
    predict: { q: 'A ray hits a mirror at 30° to the normal. At what angle does it leave?', options: ['30° to the normal', '60° to the normal', '90° to the normal'], answer: 0, why: 'r = i, so it leaves at 30° to the normal on the other side.' },
    practice() { const i = R(10, 80, 5); return P([0, 1]) ? { q: `A light ray strikes a mirror with an angle of incidence of ${i}°. What is the angle between the incident and reflected rays?`, answer: 2 * i, unit: '°', solution: ['r = i', `angle between rays = ${i} + ${i}`, `= ${2 * i}°`] } : { q: `A ray makes ${90 - i}° with the surface of a mirror. What is the angle of reflection?`, answer: i, unit: '°', solution: ['measure from the normal', `i = 90 − ${90 - i} = ${i}°`, `r = ${i}°`] }; },
    learn: {
      words: 'Light leaves a mirror at the same angle it came in.', analogy: 'Like a ball bouncing off a wall without spin: it comes off at the same angle it hit.',
      why: 'Mirrors, periscopes, car mirrors and solar cookers all depend on aiming reflected light.',
      used: [['Solar cookers', 'Shiny panels reflect sunlight onto one pot, cooking food without firewood.'], ['Periscopes', 'Two mirrors at 45° let submarine crews and soldiers see over obstacles.'], ['Laser ranging to the Moon', 'Mirrors left on the Moon reflect laser light straight back, measuring its distance to a few centimetres.']],
      steps: ['Draw the normal at 90° to the mirror.', 'Measure i from the normal, not the mirror.', 'Draw r equal to i on the other side.'], mistakes: ['Measuring the angle from the mirror surface.'],
      ex: [
        ex('Road', 'A blind-corner mirror', 'Light from a car hits a road mirror at 40° to the normal. What is the angle between the incoming and reflected rays?', { bg: 'out', items: [['road', 0.78], ['line', 0.6, 0.3, 0.6, 0.78, '#6b7280', 4], ['circle', 0.6, 0.28, 16, '#cbd5e1'], ['bus', 0.25, 0.8, 0.8, { move: 0.08 }]] }, [['i', '40°'], ['r', '40°']], '40 + 40', 'Angle between rays', 80, '°', ['r = i = 40°', 'between rays = 80°']),
        ex('School', 'A periscope', 'In a periscope the mirrors sit at 45° to the light. What is the angle of incidence on each mirror?', { bg: 'room', items: [['box', 0.4, 0.2, 0.1, 0.55, '#a16207', 'periscope', { fg: '#fff' }], ['person', 0.75, 0.78, 1, { shirt: '#2563eb' }]] }, [['Mirror tilt', '45°']], '90 − 45', 'Angle of incidence', 45, '°', ['i = 45°', 'r = 45°', 'light turns 90° at each mirror']),
        ex('Village', 'Solar cooker', 'Sunlight hits a solar cooker panel at 25° to the normal. What is the angle of reflection?', { bg: 'out', items: [['sun', 0.15, 0.15], ['box', 0.45, 0.5, 0.3, 0.06, '#cbd5e1'], ['flame', 0.6, 0.48], ['person', 0.88, 0.8, 1, { shirt: '#f97316' }]] }, [['i', '25°']], 'r = i', 'Angle of reflection', 25, '°', ['r = i', '= 25°']),
      ],
    },
  });

  Q({
    id: 'triangle-area', subject: 'computing', topic: 'Mathematics · Geometry', year: 'S1', keywords: 'triangle area base height half',
    title: 'Area of a triangle',
    formula: `${v('A')} = ½ × ${v('b')} × ${v('h')}`,
    summary: 'A triangle is half of a rectangle with the same base and height, so its area is half of base × height.',
    vars: [{ sym: 'A', name: 'Area', unit: 'm²' }, { sym: 'b', name: 'Base', unit: 'm' }, { sym: 'h', name: 'Perpendicular height', unit: 'm' }],
    params: [{ id: 'b', sym: 'b', label: 'Base', min: 1, max: 20, step: 1, value: 10, unit: 'm' }, { id: 'h', sym: 'h', label: 'Height', min: 1, max: 15, step: 1, value: 6, unit: 'm' }, { id: 'k', label: 'Top point position', min: 0, max: 1, step: 0.05, value: 0.4, unit: '' }],
    x: 'b', y: (p) => 0.5 * p.b * p.h, yLabel: 'area (m²)', yUnit: 'm²',
    calc: (p) => ({ res: [['Area', 0.5 * p.b * p.h, 'm²'], ['Rectangle around it', p.b * p.h, 'm²']], steps: [`A = ½ × ${p.b} × ${p.h} = <b>${f(0.5 * p.b * p.h)} m²</b>`, '!Slide the top point: the area does not change while base and height stay the same.'] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#fdf4ff'); const s = Math.min((W - 40) / 20, (H - 60) / 15), x0 = 20, y0 = H - 25, bx = p.b * s, hy = p.h * s;
      ctx.strokeStyle = '#c084fc'; ctx.setLineDash([4, 4]); ctx.strokeRect(x0, y0 - hy, bx, hy); ctx.setLineDash([]);
      K.poly(ctx, [[x0, y0], [x0 + bx, y0], [x0 + bx * p.k, y0 - hy]], '#e879f9');
      U.line(ctx, [[x0 + bx * p.k, y0], [x0 + bx * p.k, y0 - hy]], '#7e22ce', 1.5, [3, 3]);
      K.pill(ctx, 'A = ' + f(0.5 * p.b * p.h) + ' m²', x0 + bx / 2, 24, { size: 12 });
    },
    predict: { q: 'Two triangles have the same base and the same height but different shapes. Their areas are…', options: ['the same', 'different', 'it depends on the angles'], answer: 0, why: 'A = ½bh only uses base and height, so the areas are equal.' },
    practice() { const b = R(2, 30, 1), h = R(2, 20, 1); return P([0, 1]) ? { q: `A triangle has a base of ${b} cm and a height of ${h} cm. Find its area.`, answer: 0.5 * b * h, unit: 'cm²', solution: ['A = ½ × b × h', `= ½ × ${b} × ${h}`, `= ${f(0.5 * b * h)} cm²`] } : { q: `A triangle has area ${f(0.5 * b * h)} m² and base ${b} m. What is its height?`, answer: h, unit: 'm', solution: ['h = 2A ÷ b', `= 2 × ${f(0.5 * b * h)} ÷ ${b}`, `= ${h} m`] }; },
    learn: {
      words: 'Area = half of base times height.', analogy: 'Cut a rectangular cake along the diagonal: each triangle piece is half the cake.',
      why: 'Roofs, sails, land plots and bridge frames are made of triangles, so their areas are needed for materials and land size.',
      used: [['Roof sheets', 'The triangular gable ends of a roof are measured as ½bh to buy iron sheets or bricks.'], ['Land surveying', 'Surveyors split odd-shaped plots into triangles and add their areas (triangulation).'], ['Computer graphics', 'Every 3D game model is made of thousands of tiny triangles.']],
      steps: ['Find the base.', 'Find the perpendicular height (at 90° to the base).', 'Multiply and halve.'], mistakes: ['Using the sloping side instead of the height.', 'Forgetting the ½.'],
      ex: [
        ex('Building site', 'Gable end of a house', 'The triangular end wall of a roof has a base of 8 m and a height of 3 m. What is its area?', { bg: 'out', items: [['house', 0.5, 0.74, 2.2], ['sun', 0.88, 0.15], ['pill', 0.5, 0.15, 'base 8 m · height 3 m']] }, [['Base', '8 m'], ['Height', '3 m']], '½ × 8 × 3', 'Area', 12, 'm²', ['A = ½ × 8 × 3', '= 12 m²']),
        ex('Farm', 'A corner plot', 'A triangular plot has a base of 50 m and a height of 30 m. What is its area?', { bg: 'field', items: [['line', 0.1, 0.8, 0.8, 0.8, '#7c2d12', 3], ['line', 0.8, 0.8, 0.5, 0.35, '#7c2d12', 3], ['line', 0.5, 0.35, 0.1, 0.8, '#7c2d12', 3], ['person', 0.88, 0.8, 0.9, { shirt: '#16a34a' }]] }, [['Base', '50 m'], ['Height', '30 m']], '½ × 50 × 30', 'Area', 750, 'm²', ['A = ½ × 50 × 30', '= 750 m²']),
        ex('Lake Kivu', 'A boat sail', 'A sail has a base of 2 m and a height of 4.5 m. How much cloth is needed?', { bg: 'lake', items: [['box', 0.3, 0.5, 0.3, 0.06, '#7c2d12'], ['line', 0.45, 0.5, 0.45, 0.15, '#1f2937', 3], ['sun', 0.85, 0.15]] }, [['Base', '2 m'], ['Height', '4.5 m']], '½ × 2 × 4.5', 'Cloth', 4.5, 'm²', ['A = ½ × 2 × 4.5', '= 4.5 m²']),
      ],
    },
  });

  /* ======================= SENIOR 2 ======================= */
  Q({
    id: 'work-power', subject: 'physics', topic: 'Work, energy and power', year: 'S2', keywords: 'work done power watt joule force distance time',
    title: 'Work and power',
    formula: `${v('W')} = ${v('F')} × ${v('d')} ,&nbsp; ${v('Pw', 'P')} = ${frac(v('W'), v('t'))}`,
    summary: 'Work is done when a force moves something. Power is how fast the work is done: the same job done in half the time needs twice the power.',
    vars: [{ sym: 'W', name: 'Work done (energy transferred)', unit: 'J' }, { sym: 'F', name: 'Force', unit: 'N' }, { sym: 'd', name: 'Distance moved along the force', unit: 'm' }, { sym: 'P', v: 'Pw', name: 'Power', unit: 'W' }, { sym: 't', name: 'Time', unit: 's' }],
    params: [{ id: 'F', sym: 'F', label: 'Force (weight lifted)', min: 50, max: 1000, step: 50, value: 500, unit: 'N' }, { id: 'd', sym: 'd', label: 'Height climbed', min: 1, max: 20, step: 1, value: 6, unit: 'm' }, { id: 't', sym: 't', label: 'Time taken', min: 2, max: 60, step: 1, value: 10, unit: 's' }],
    x: 't', y: (p) => (p.F * p.d) / p.t, yLabel: 'power (W)', yUnit: 'W',
    calc: (p) => ({ res: [['Work done', p.F * p.d, 'J'], ['Power', (p.F * p.d) / p.t, 'W']], steps: [`W = ${p.F} × ${p.d} = <b>${p.F * p.d} J</b>`, `P = ${p.F * p.d} ÷ ${p.t} = <b>${f((p.F * p.d) / p.t)} W</b>`] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#f0f9ff'); const steps = 8, sw = (W - 40) / steps, sh = (H - 70) / steps;
      for (let i = 0; i < steps; i++) K.rr(ctx, 20 + i * sw, H - 20 - (i + 1) * sh, W - 40 - i * sw, sh, 0, '#cbd5e1', '#94a3b8', 1);
      const k = ((t / (p.t / 4)) % 1), i = k * steps; K.person(ctx, 20 + i * sw + sw / 2, H - 20 - Math.floor(i + 1) * sh + sh * 0 + 0, 0.6, { shirt: '#ea580c', arm: Math.sin(t * 8) * 0.6 });
      K.pill(ctx, f((p.F * p.d) / p.t) + ' W', W - 60, 24, { size: 12 });
    },
    predict: { q: 'Two students of the same weight climb the same stairs. One takes 5 s, the other 10 s. Who does more work?', options: ['The faster one', 'The slower one', 'Both do the same work'], answer: 2, why: 'Work = F × d is the same. The faster student has more power (twice as much).' },
    practice() { const F = R(100, 900, 50), d = R(2, 20, 1), t = R(4, 40, 2); return P([0, 1]) ? { q: `A porter lifts a ${F} N sack through ${d} m. How much work is done?`, answer: F * d, unit: 'J', solution: ['W = F × d', `= ${F} × ${d}`, `= ${F * d} J`] } : { q: `A ${F} N student climbs ${d} m of stairs in ${t} s. What is their power?`, answer: (F * d) / t, unit: 'W', solution: [`W = ${F} × ${d} = ${F * d} J`, `P = ${F * d} ÷ ${t}`, `= ${f((F * d) / t)} W`] }; },
    learn: {
      words: 'Work = force × distance. Power = work ÷ time.', analogy: 'Carrying water up a hill is the same work whether you walk or run, but running needs more power.',
      why: 'Power ratings tell you what machines can do: motors, pumps, generators and even people are compared in watts.',
      used: [['James Watt’s horsepower', 'Watt measured how much work a horse did per minute to sell his steam engines; the unit of power is named after him.'], ['Water pumps', 'Engineers choose pump power from the height and amount of water to lift for irrigation.'], ['Hydropower stations', 'Stations on rivers in Rwanda are rated in megawatts, the work they can do every second.']],
      steps: ['Find the force (weight = mass × 10).', 'Multiply by distance for work.', 'Divide work by time for power.'], mistakes: ['Using mass in kg instead of force in N.', 'Forgetting to change minutes into seconds.'],
      ex: [
        ex('Building site', 'Lifting bricks', 'A builder lifts 300 N of bricks up 4 m in 6 s. What is the power?', { bg: 'out', items: [['house', 0.3, 0.74, 1.6], ['person', 0.65, 0.8, 1, { shirt: '#ea580c', arm: 3 }], ['box', 0.6, 0.3, 0.1, 0.08, '#b45309', 'bricks', { fg: '#fff' }]] }, [['Force', '300 N'], ['Height', '4 m'], ['Time', '6 s']], '300 × 4 ÷ 6', 'Power', 200, 'W', ['W = 300 × 4 = 1 200 J', 'P = 1 200 ÷ 6', '= 200 W']),
        ex('School', 'Running up stairs', 'A 500 N student climbs 3 m of stairs in 4 s.', { bg: 'room', items: [['box', 0.2, 0.6, 0.6, 0.18, '#cbd5e1', 'stairs 3 m'], ['person', 0.6, 0.6, 1, { shirt: '#2563eb', move: 0.1 }]] }, [['Weight', '500 N'], ['Height', '3 m'], ['Time', '4 s']], '500 × 3 ÷ 4', 'Power', 375, 'W', ['W = 1 500 J', 'P = 1 500 ÷ 4', '= 375 W']),
        ex('Farm', 'Pumping water', 'A pump lifts water weighing 2 000 N up 10 m every 40 s.', { bg: 'field', items: [['water', 0.05, 0.75, 0.3, 0.2], ['line', 0.2, 0.75, 0.6, 0.35, '#1f2937', 4], ['box', 0.55, 0.25, 0.2, 0.12, '#93c5fd', 'tank'], ['sun', 0.88, 0.15]] }, [['Weight', '2 000 N'], ['Height', '10 m'], ['Time', '40 s']], '2 000 × 10 ÷ 40', 'Pump power', 500, 'W', ['W = 20 000 J', 'P = 20 000 ÷ 40', '= 500 W']),
      ],
    },
  });

  Q({
    id: 'echo', subject: 'physics', topic: 'Sound · Echoes', year: 'S2', keywords: 'echo sound speed distance sonar bat ultrasound',
    title: 'Echoes: measuring distance with sound',
    formula: `${v('d')} = ${frac(v('v') + ' × ' + v('t'), '2')}`,
    summary: 'Sound travels to a wall and back. Halve the total time (or the total distance) to get how far away the wall is.',
    vars: [{ sym: 'd', name: 'Distance to the reflector', unit: 'm' }, { sym: 'v', name: 'Speed of sound', unit: 'm/s' }, { sym: 't', name: 'Time for the echo to return', unit: 's' }],
    params: [{ id: 't', sym: 't', label: 'Echo time', min: 0.1, max: 4, step: 0.1, value: 1.2, unit: 's' }, { id: 'v', sym: 'v', label: 'Speed of sound', min: 330, max: 1500, step: 10, value: 340, unit: 'm/s', display: (q) => q + ' m/s' + (q >= 1400 ? ' (water)' : q <= 350 ? ' (air)' : '') }],
    x: 't', y: (p) => (p.v * p.t) / 2, yLabel: 'distance (m)', yUnit: 'm',
    calc: (p) => ({ res: [['Distance to wall', (p.v * p.t) / 2, 'm'], ['Total path of sound', p.v * p.t, 'm']], steps: [`there and back = ${p.v} × ${f(p.t)} = ${f(p.v * p.t)} m`, `d = ${f(p.v * p.t)} ÷ 2 = <b>${f((p.v * p.t) / 2)} m</b>`] }),
    art(ctx, W, H, p, t) {
      K.bg(ctx, W, H, { gy: 0.8 }); const wx = W - 40; K.rr(ctx, wx, H * 0.2, 30, H * 0.6, 2, '#a8a29e');
      K.person(ctx, 40, H * 0.8, 0.7, { shirt: '#2563eb', arm: 2.4 });
      const ph = (t / p.t) % 1, x = ph < 0.5 ? 50 + (wx - 50) * ph * 2 : wx - (wx - 50) * (ph - 0.5) * 2;
      for (let k = 0; k < 3; k++) { ctx.strokeStyle = `rgba(37,99,235,${0.8 - k * 0.25})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x - (ph < 0.5 ? k * 8 : -k * 8), H * 0.55, 14, ph < 0.5 ? -0.8 : Math.PI - 0.8, ph < 0.5 ? 0.8 : Math.PI + 0.8); ctx.stroke(); }
      K.pill(ctx, 'd = ' + f((p.v * p.t) / 2) + ' m', W / 2, H * 0.12, { size: 12 });
    },
    predict: { q: 'You clap and hear the echo from a cliff 2 s later. Sound travels 340 m/s. How far is the cliff?', options: ['680 m', '340 m', '170 m'], answer: 1, why: 'The sound went 680 m there and back, so the cliff is 340 m away.' },
    practice() { const t = R(0.4, 6, 0.2), v = P([330, 340, 1500]); return { q: `A pulse of sound travels at ${v} m/s and returns ${f(t)} s after it was sent. How far away is the reflecting surface?`, answer: (v * t) / 2, unit: 'm', solution: ['d = v × t ÷ 2', `= ${v} × ${f(t)} ÷ 2`, `= ${f((v * t) / 2)} m`] }; },
    learn: {
      words: 'Distance = speed × time ÷ 2 (because the sound goes there and back).', analogy: 'Throwing a ball at a wall and catching it: the ball travels the distance twice.',
      why: 'Echoes let us measure distances we cannot reach: the depth of lakes, the inside of the body, and obstacles in the dark.',
      used: [['Sonar on ships', 'Ships send sound pulses down and time the echo to map lake and sea beds (water ≈ 1 500 m/s).'], ['Ultrasound scans', 'Doctors use echoes of high-pitched sound to see babies and organs safely.'], ['Bats', 'Bats find insects in the dark by timing echoes of their own squeaks.']],
      steps: ['Measure the time from sound to echo.', 'Multiply by the speed of sound.', 'Halve it.'], mistakes: ['Forgetting to halve.', 'Using the speed of sound in air for water.'],
      ex: [
        ex('Lake Kivu', 'Depth of the lake', 'A boat’s sonar hears its echo 0.6 s after sending it. Sound in water travels 1 500 m/s. How deep is the lake there?', { bg: 'lake', items: [['box', 0.35, 0.44, 0.25, 0.07, '#f8fafc', 'boat'], ['line', 0.47, 0.52, 0.47, 0.95, '#1e3a8a', 2, { dash: [4, 4] }]] }, [['Time', '0.6 s'], ['Speed', '1 500 m/s']], '1 500 × 0.6 ÷ 2', 'Depth', 450, 'm', ['d = v × t ÷ 2', '= 1 500 × 0.6 ÷ 2', '= 450 m']),
        ex('Hills', 'Shouting at a hill', 'A student shouts and hears the echo from a hillside 1.5 s later (sound 340 m/s).', { bg: 'out', items: [['person', 0.15, 0.8, 1, { shirt: '#db2777', arm: 2.4 }], ['tree', 0.85, 0.7, 1.5], ['sun', 0.5, 0.15]] }, [['Time', '1.5 s'], ['Speed', '340 m/s']], '340 × 1.5 ÷ 2', 'Distance to hill', 255, 'm', ['d = 340 × 1.5 ÷ 2', '= 255 m']),
        ex('Hospital', 'Ultrasound scan', 'An ultrasound echo returns from an organ after 0.0001 s. Sound in the body travels 1 540 m/s. How deep is the organ (in cm)?', { bg: 'room', items: [['box', 0.15, 0.55, 0.4, 0.12, '#e0e7ff', 'patient'], ['phone', 0.75, 0.5, 1.2, { screen: '#0f172a' }]] }, [['Time', '0.0001 s'], ['Speed', '1 540 m/s']], '1 540 × 0.0001 ÷ 2', 'Depth', 7.7, 'cm', ['d = 1 540 × 0.0001 ÷ 2', '= 0.077 m', '= 7.7 cm']),
      ],
    },
  });

  Q({
    id: 'polygon-angles', subject: 'computing', topic: 'Mathematics · Geometry', year: 'S2', keywords: 'polygon interior angles sum hexagon pentagon regular',
    title: 'Angles in a polygon',
    formula: `${v('S', 'sum')} = (${v('n')} − 2) × 180°`,
    summary: 'Any polygon with n sides can be cut into n − 2 triangles, and each triangle has 180°.',
    vars: [{ sym: 'sum', v: 'S', name: 'Sum of interior angles', unit: '°' }, { sym: 'n', name: 'Number of sides', unit: '' }],
    params: [{ id: 'n', sym: 'n', label: 'Number of sides', min: 3, max: 12, step: 1, value: 6, unit: '' }],
    x: 'n', y: (p) => (p.n - 2) * 180, yLabel: 'sum of angles (°)', yUnit: '°',
    calc: (p) => ({ res: [['Sum of interior angles', (p.n - 2) * 180, '°'], ['Each angle (regular)', ((p.n - 2) * 180) / p.n, '°'], ['Each exterior angle', 360 / p.n, '°']], steps: [`${p.n} sides → ${p.n - 2} triangles`, `sum = ${p.n - 2} × 180 = <b>${(p.n - 2) * 180}°</b>`, `regular: ${(p.n - 2) * 180} ÷ ${p.n} = <b>${f(((p.n - 2) * 180) / p.n)}°</b>`] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#fefce8'); const cx = W / 2, cy = H / 2, r = Math.min(W, H) * 0.38, pts = [];
      for (let i = 0; i < p.n; i++) { const a = -Math.PI / 2 + (i / p.n) * Math.PI * 2; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
      K.poly(ctx, pts, '#fde68a', '#a16207');
      const show = Math.floor(t * 1.5) % (p.n - 1); for (let i = 1; i < p.n - 1; i++) { if (i <= show) K.poly(ctx, [pts[0], pts[i], pts[i + 1]], ['rgba(244,114,182,.5)', 'rgba(96,165,250,.5)', 'rgba(74,222,128,.5)'][i % 3], '#a16207', 1); }
      K.pill(ctx, (p.n - 2) + ' triangles', cx, H - 16, { size: 11 });
    },
    predict: { q: 'What is the sum of the interior angles of a pentagon (5 sides)?', options: ['360°', '540°', '720°'], answer: 1, why: '(5 − 2) × 180 = 540°.' },
    practice() { const n = R(4, 12, 1); return P([0, 1]) ? { q: `Find the sum of the interior angles of a polygon with ${n} sides.`, answer: (n - 2) * 180, unit: '°', solution: ['sum = (n − 2) × 180', `= ${n - 2} × 180`, `= ${(n - 2) * 180}°`] } : { q: `What is each interior angle of a regular polygon with ${n} sides?`, answer: ((n - 2) * 180) / n, unit: '°', solution: [`sum = ${(n - 2) * 180}°`, `each = ${(n - 2) * 180} ÷ ${n}`, `= ${f(((n - 2) * 180) / n)}°`] }; },
    learn: {
      words: 'Sum of angles = (sides − 2) × 180°.', analogy: 'Cut the shape into triangles from one corner, like slicing a pizza from the edge.',
      why: 'Tiles, honeycombs, nuts and bolts, and road signs are polygons; their angles decide whether they fit together.',
      used: [['Honeycombs', 'Bees build hexagons: each angle is 120°, so three fit perfectly round a point with no gaps.'], ['Floor tiles', 'Tilers choose shapes whose angles add to 360° at each corner.'], ['Football design', 'A classic football is stitched from pentagons and hexagons.']],
      steps: ['Count the sides n.', 'Subtract 2.', 'Multiply by 180°.', 'For a regular polygon, divide by n.'], mistakes: ['Multiplying n by 180 without subtracting 2.'],
      ex: [
        ex('Nature', 'A honeycomb cell', 'A honeycomb cell is a regular hexagon. What is each angle?', { bg: 'plain', color: '#fef3c7', items: [['circle', 0.5, 0.5, 40, '#fbbf24'], ['pill', 0.5, 0.15, '6 sides']] }, [['Sides', '6']], '4 × 180 ÷ 6', 'Each angle', 120, '°', ['sum = 4 × 180 = 720°', 'each = 720 ÷ 6', '= 120°']),
        ex('Road', 'A STOP sign', 'A STOP sign is a regular octagon. What is the sum of its angles?', { bg: 'out', items: [['road', 0.78], ['line', 0.5, 0.78, 0.5, 0.4, '#6b7280', 4], ['circle', 0.5, 0.32, 26, '#dc2626'], ['text', 0.5, 0.32, 'STOP', { color: '#fff', size: 11 }]] }, [['Sides', '8']], '(8 − 2) × 180', 'Sum of angles', 1080, '°', ['sum = 6 × 180', '= 1 080°']),
        ex('Building', 'Floor tiles', 'A regular pentagon tile: what is each angle?', { bg: 'room', items: [['box', 0.2, 0.6, 0.6, 0.15, '#e5e7eb', 'tiles'], ['person', 0.85, 0.78, 1, { shirt: '#0f766e' }]] }, [['Sides', '5']], '540 ÷ 5', 'Each angle', 108, '°', ['sum = 3 × 180 = 540°', 'each = 540 ÷ 5', '= 108° (so pentagons cannot tile a floor)']),
      ],
    },
  });

  Q({
    id: 'solubility', subject: 'chemistry', topic: 'Solutions · Solubility', year: 'S2', keywords: 'solubility saturated dissolve grams per 100 g water crystals',
    title: 'Solubility',
    formula: `${v('m', 'mass that dissolves')} = ${v('S')} × ${frac(v('w', 'mass of water'), '100')}`,
    summary: 'Solubility S is the greatest mass of a substance that dissolves in 100 g of water at a given temperature. Add more and the extra stays as solid at the bottom.',
    vars: [{ sym: 'S', name: 'Solubility', unit: 'g per 100 g water' }, { sym: 'water', v: 'w', name: 'Mass of water', unit: 'g' }, { sym: 'm', name: 'Most that can dissolve', unit: 'g' }],
    params: [{ id: 'S', sym: 'S', label: 'Solubility', min: 5, max: 200, step: 5, value: 36, unit: 'g/100 g', display: (q) => q + ' g/100 g' + (q === 36 ? ' (salt)' : q === 200 ? ' (sugar)' : '') }, { id: 'w', sym: 'water', label: 'Water', min: 50, max: 500, step: 25, value: 200, unit: 'g' }, { id: 'a', label: 'Solid added', min: 0, max: 400, step: 10, value: 100, unit: 'g' }],
    x: 'w', y: (p) => (p.S * p.w) / 100, yLabel: 'max dissolved (g)', yUnit: 'g',
    calc: (p) => { const m = (p.S * p.w) / 100; return { res: [['Most that dissolves', m, 'g'], ['Left undissolved', Math.max(0, p.a - m), 'g'], ['Solution is', p.a >= m ? 'saturated' : 'not saturated', '']], steps: [`max = ${p.S} × ${p.w} ÷ 100 = <b>${f(m)} g</b>`, p.a > m ? `${p.a} − ${f(m)} = <b>${f(p.a - m)} g</b> stays as solid` : `all ${p.a} g dissolves`] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#f0fdfa'); const m = (p.S * p.w) / 100, left = Math.max(0, p.a - m), bx = W * 0.2, bw = W * 0.6, by = H * 0.2, bh = H * 0.62, lvl = by + bh * (1 - p.w / 550);
      ctx.fillStyle = `rgba(56,189,248,${0.3 + 0.4 * Math.min(1, p.a / Math.max(m, 1))})`; ctx.fillRect(bx, lvl, bw, by + bh - lvl);
      const pile = Math.min(bh * 0.4, Math.sqrt(left) * 4); K.poly(ctx, [[bx + 4, by + bh], [bx + bw / 2, by + bh - pile], [bx + bw - 4, by + bh]], '#f8fafc', '#cbd5e1', 1);
      K.line(ctx, [[bx, by], [bx, by + bh], [bx + bw, by + bh], [bx + bw, by]], '#334155', 3);
      K.pill(ctx, p.a >= m ? 'saturated' : 'all dissolved', W / 2, H * 0.1, { size: 11, bg: p.a >= m ? '#fde68a' : '#bbf7d0' });
    },
    predict: { q: 'Salt has a solubility of 36 g per 100 g water. You add 50 g salt to 100 g water. What happens?', options: ['All 50 g dissolves', '36 g dissolves and 14 g stays solid', 'None dissolves'], answer: 1, why: 'Only 36 g can dissolve in 100 g of water; 50 − 36 = 14 g stays at the bottom.' },
    practice() { const S = R(10, 100, 5), w = R(50, 400, 50); return { q: `A substance has a solubility of ${S} g per 100 g of water. What is the greatest mass that dissolves in ${w} g of water?`, answer: (S * w) / 100, unit: 'g', solution: ['m = S × w ÷ 100', `= ${S} × ${w} ÷ 100`, `= ${f((S * w) / 100)} g`] }; },
    learn: {
      words: 'Most that dissolves = solubility × water ÷ 100.', analogy: 'A bus has a fixed number of seats; once they are full, extra passengers must stand outside.',
      why: 'Solubility explains crystals, kidney stones, how fertiliser reaches roots, and how factories purify substances.',
      used: [['Sugar factories', 'Sugar is purified by dissolving it in hot water and letting crystals form as it cools.'], ['Making salt crystals', 'Salt makers evaporate water until the solution is saturated and crystals appear.'], ['Medicines', 'Drug makers must know solubility so medicine dissolves in the body at the right speed.']],
      steps: ['Find the solubility at that temperature.', 'Scale it to the mass of water.', 'Compare with what you added.'], mistakes: ['Forgetting the solubility is per 100 g of water.'],
      ex: [
        ex('Kitchen', 'Salty water', 'Salt dissolves 36 g per 100 g water. How much can dissolve in 250 g of water?', { bg: 'room', items: [['box', 0.3, 0.45, 0.2, 0.3, '#bae6fd', 'water'], ['box', 0.55, 0.6, 0.12, 0.15, '#f8fafc', 'salt'], ['person', 0.85, 0.78, 1, { shirt: '#f97316' }]] }, [['S', '36 g/100 g'], ['Water', '250 g']], '36 × 250 ÷ 100', 'Most salt', 90, 'g', ['m = 36 × 2.5', '= 90 g']),
        ex('Factory', 'Sugar syrup', 'Sugar dissolves about 200 g per 100 g of water. How much sugar dissolves in 1 000 g of water?', { bg: 'room', items: [['box', 0.2, 0.3, 0.3, 0.45, '#fde68a', 'syrup'], ['person', 0.75, 0.78, 1, { shirt: '#0ea5e9' }]] }, [['S', '200 g/100 g'], ['Water', '1 000 g']], '200 × 10', 'Sugar dissolved', 2000, 'g', ['m = 200 × 1 000 ÷ 100', '= 2 000 g']),
        ex('School lab', 'Left at the bottom', 'Copper sulfate dissolves 32 g per 100 g water. 50 g is added to 100 g water. How much stays solid?', { bg: 'lab', items: [['box', 0.35, 0.45, 0.2, 0.3, '#60a5fa', 'CuSO₄'], ['person', 0.8, 0.78, 1, { shirt: '#ffffff' }]] }, [['S', '32 g/100 g'], ['Added', '50 g']], '50 − 32', 'Undissolved', 18, 'g', ['32 g dissolves', '50 − 32', '= 18 g stays solid']),
      ],
    },
  });

  /* ======================= SENIOR 3 ======================= */
  Q({
    id: 'electricity-cost', subject: 'physics', topic: 'Electricity · Energy at home', year: 'S3', keywords: 'kilowatt hour kwh electricity bill cost power energy cash power',
    title: 'Electrical energy and its cost',
    formula: `${v('E')} = ${v('Pk', 'P')} × ${v('t')} ,&nbsp; cost = ${v('E')} × ${v('c', 'price')}`,
    summary: 'Energy used (kWh) = power (kW) × time (hours). Your electricity token or bill charges for every kWh.',
    vars: [{ sym: 'E', name: 'Energy used', unit: 'kWh' }, { sym: 'P', v: 'Pk', name: 'Power of the appliance', unit: 'kW' }, { sym: 't', name: 'Time switched on', unit: 'h' }, { sym: 'price', v: 'c', name: 'Price per kWh (illustrative)', unit: 'RWF' }],
    params: [{ id: 'P', sym: 'P', label: 'Appliance power', min: 5, max: 2000, step: 5, value: 1000, unit: 'W' }, { id: 'h', sym: 't', label: 'Hours per day', min: 0.5, max: 24, step: 0.5, value: 2, unit: 'h' }, { id: 'c', sym: 'price', label: 'Price per kWh (illustrative)', min: 50, max: 400, step: 10, value: 250, unit: 'RWF' }],
    x: 'h', y: (p) => (p.P / 1000) * p.h * 30 * p.c, yLabel: 'cost per month (RWF)', yUnit: 'RWF',
    calc: (p) => { const E = (p.P / 1000) * p.h; return { res: [['Energy per day', E, 'kWh'], ['Cost per day', E * p.c, 'RWF'], ['Cost per 30 days', E * p.c * 30, 'RWF']], steps: [`P = ${p.P} W = ${f(p.P / 1000)} kW`, `E = ${f(p.P / 1000)} × ${f(p.h)} = <b>${f(E)} kWh</b> per day`, `cost = ${f(E)} × ${p.c} = <b>${f(E * p.c)} RWF</b> per day`] }; },
    art(ctx, W, H, p, t) {
      K.room(ctx, W, H); const glow = Math.min(1, p.P / 2000); K.bulb(ctx, W * 0.3, H * 0.3, 14, 0.4 + glow * 0.6);
      K.rr(ctx, W * 0.55, H * 0.35, W * 0.3, H * 0.25, 6, '#1f2937'); const d = ((t * p.P) / 400) % 1000; K.text(ctx, String(Math.floor(d)).padStart(4, '0') + ' Wh', W * 0.7, H * 0.47, { color: '#4ade80', size: 13, align: 'center' });
      K.person(ctx, W * 0.2, H * 0.78, 0.8, { shirt: '#7c3aed' }); K.pill(ctx, f((p.P / 1000) * p.h * p.c * 30) + ' RWF / month', W / 2, H * 0.12, { size: 11 });
    },
    predict: { q: 'Which uses more energy: a 1 000 W kettle for 6 minutes, or a 10 W LED bulb for 8 hours?', options: ['The kettle (0.1 kWh)', 'The bulb (0.08 kWh)', 'They are the same'], answer: 0, why: 'Kettle: 1 kW × 0.1 h = 0.1 kWh. Bulb: 0.01 kW × 8 h = 0.08 kWh. Close, but the kettle uses a little more.' },
    practice() { const Pw = P([10, 60, 100, 500, 1000, 1500, 2000]), h = R(1, 10, 0.5), c = R(100, 300, 10); return P([0, 1]) ? { q: `A ${Pw} W appliance is used for ${f(h)} hours. How much energy does it use in kWh?`, answer: (Pw / 1000) * h, unit: 'kWh', solution: [`P = ${Pw / 1000} kW`, `E = ${Pw / 1000} × ${f(h)}`, `= ${f((Pw / 1000) * h)} kWh`] } : { q: `A ${Pw} W appliance runs ${f(h)} h. Electricity costs ${c} RWF per kWh. What is the cost?`, answer: (Pw / 1000) * h * c, unit: 'RWF', solution: [`E = ${Pw / 1000} × ${f(h)} = ${f((Pw / 1000) * h)} kWh`, `cost = ${f((Pw / 1000) * h)} × ${c}`, `= ${f((Pw / 1000) * h * c)} RWF`] }; },
    learn: {
      words: 'kWh = kW × hours; cost = kWh × price.', analogy: 'Like buying fuel: a big engine (high power) running for a long time burns the most.',
      why: 'It helps families choose efficient appliances, plan their electricity tokens and save money. Prices here are illustrative.',
      used: [['LED lighting', 'Replacing 60 W bulbs with 9 W LEDs cuts lighting energy by about 85 % for the same light.'], ['Prepaid meters', 'Token meters count kWh and stop when the units you bought are used up.'], ['Solar sizing', 'Engineers add up kWh per day to choose the right solar panels and batteries for a home or school.']],
      steps: ['Change W to kW (÷ 1 000).', 'Change minutes to hours (÷ 60).', 'Multiply kW × h.', 'Multiply by the price.'], mistakes: ['Multiplying watts by hours and calling it kWh.', 'Forgetting to convert minutes.'],
      ex: [
        ex('Home', 'An electric iron', 'A 1 200 W iron is used for 30 minutes. How many kWh?', { bg: 'room', items: [['box', 0.3, 0.6, 0.25, 0.08, '#e5e7eb', 'iron'], ['person', 0.75, 0.78, 1, { shirt: '#db2777', arm: 1.5 }]] }, [['Power', '1.2 kW'], ['Time', '0.5 h']], '1.2 × 0.5', 'Energy', 0.6, 'kWh', ['E = 1.2 × 0.5', '= 0.6 kWh']),
        ex('School', 'Computer lab', '20 computers of 150 W each run for 5 hours. How many kWh?', { bg: 'room', items: [['phone', 0.2, 0.5, 1.2], ['phone', 0.4, 0.5, 1.2], ['phone', 0.6, 0.5, 1.2], ['person', 0.85, 0.78, 1, { shirt: '#2563eb' }]] }, [['Power', '20 × 0.15 kW = 3 kW'], ['Time', '5 h']], '3 × 5', 'Energy', 15, 'kWh', ['P = 3 kW', 'E = 3 × 5', '= 15 kWh']),
        ex('Shop', 'A fridge', 'A shop fridge uses 2 kWh per day. At an illustrative 200 RWF per kWh, what does it cost for 30 days?', { bg: 'room', items: [['box', 0.25, 0.25, 0.2, 0.53, '#f8fafc', 'fridge'], ['person', 0.75, 0.78, 1, { shirt: '#16a34a' }]] }, [['Energy', '2 kWh/day'], ['Price', '200 RWF/kWh']], '2 × 30 × 200', 'Monthly cost', 12000, 'RWF', ['E = 2 × 30 = 60 kWh', 'cost = 60 × 200', '= 12 000 RWF']),
      ],
    },
  });

  Q({
    id: 'latent-heat', subject: 'physics', topic: 'Heat · Change of state', year: 'S3', keywords: 'latent heat melting boiling evaporation ice steam fusion vaporisation',
    title: 'Latent heat',
    formula: `${v('Q')} = ${v('m')} × ${v('L')}`,
    summary: 'To melt or boil something you must give it energy without its temperature rising. Latent heat L is the energy needed per kilogram.',
    vars: [{ sym: 'Q', name: 'Energy needed', unit: 'kJ' }, { sym: 'm', name: 'Mass', unit: 'kg' }, { sym: 'L', name: 'Specific latent heat', unit: 'kJ/kg' }],
    params: [{ id: 'm', sym: 'm', label: 'Mass', min: 0.1, max: 5, step: 0.1, value: 1, unit: 'kg' }, { id: 'L', sym: 'L', label: 'Latent heat', min: 334, max: 2260, step: 1926, value: 2260, unit: 'kJ/kg', display: (q) => q + ' kJ/kg' + (q === 334 ? ' (melting ice)' : ' (boiling water)') }],
    x: 'm', y: (p) => p.m * p.L, yLabel: 'energy (kJ)', yUnit: 'kJ',
    calc: (p) => ({ res: [['Energy needed', p.m * p.L, 'kJ'], ['Same energy could heat water by', (p.m * p.L) / (p.m * 4.2), '°C']], steps: [`Q = ${f(p.m)} × ${p.L} = <b>${f(p.m * p.L)} kJ</b>`, p.L === 2260 ? '!Boiling needs almost 7 times more energy than melting the same mass.' : '!The ice stays at 0 °C until it has all melted.'] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#f8fafc'); const boil = p.L === 2260, cx = W / 2, base = H * 0.72;
      K.rr(ctx, cx - 50, base - 50, 100, 50, 6, boil ? '#93c5fd' : '#e0f2fe'); for (let i = -1; i <= 1; i++) K.flame(ctx, cx + i * 22, base + 22, 1.2, t + i);
      if (boil) for (let k = 0; k < 6; k++) { const ph = (t * 0.6 + k / 6) % 1; ctx.fillStyle = `rgba(203,213,225,${1 - ph})`; ctx.beginPath(); ctx.arc(cx - 30 + k * 12 + Math.sin(t + k) * 5, base - 55 - ph * 70, 8 + ph * 8, 0, 7); ctx.fill(); }
      else for (let k = 0; k < Math.ceil(p.m * 3); k++) K.rr(ctx, cx - 40 + (k % 5) * 16, base - 22 - Math.floor(k / 5) * 14, 13, 12, 2, '#f0f9ff', '#93c5fd', 1);
      K.pill(ctx, (boil ? '100 °C' : '0 °C') + ' · ' + f(p.m * p.L) + ' kJ', cx, H * 0.12, { size: 11 });
    },
    predict: { q: 'While water is boiling on a stove, its temperature…', options: ['keeps rising', 'stays at 100 °C', 'falls'], answer: 1, why: 'The energy goes into turning liquid into steam (latent heat), not into raising the temperature.' },
    practice() { const m = R(0.2, 4, 0.2), L = P([334, 2260]); return { q: `How much energy is needed to ${L === 334 ? 'melt' : 'boil away'} ${f(m)} kg of ${L === 334 ? 'ice at 0 °C' : 'water at 100 °C'}? (L = ${L} kJ/kg)`, answer: m * L, unit: 'kJ', solution: ['Q = m × L', `= ${f(m)} × ${L}`, `= ${f(m * L)} kJ`] }; },
    learn: {
      words: 'Energy to change state = mass × latent heat.', analogy: 'Like paying an entry fee at a gate: energy is spent to get through, but you are no further along the road (no temperature rise).',
      why: 'It explains why sweating cools you, why steam burns are so bad, and how fridges and cooling towers work.',
      used: [['Sweating', 'Each gram of sweat that evaporates takes about 2.4 kJ from your skin, cooling you down.'], ['Fridges', 'A fridge liquid evaporates inside the cabinet, taking latent heat from the food.'], ['Clay water pots', 'Water seeping through a clay pot evaporates and keeps drinking water cool without electricity.']],
      steps: ['Decide: melting (334 kJ/kg) or boiling (2 260 kJ/kg) for water.', 'Change mass to kg.', 'Multiply m × L.'], mistakes: ['Using Q = mcΔT during a change of state (ΔT is 0).', 'Using grams with kJ/kg.'],
      ex: [
        ex('Kitchen', 'Boiling off water', 'While cooking beans, 0.5 kg of water boils away. How much energy did that take?', { bg: 'room', items: [['box', 0.35, 0.5, 0.25, 0.2, '#6b7280', 'pot', { fg: '#fff' }], ['flame', 0.47, 0.75], ['person', 0.85, 0.78, 1, { shirt: '#f97316' }]] }, [['Mass', '0.5 kg'], ['L', '2 260 kJ/kg']], '0.5 × 2 260', 'Energy', 1130, 'kJ', ['Q = 0.5 × 2 260', '= 1 130 kJ']),
        ex('Market', 'Melting ice for fish', 'A fish seller’s 3 kg of ice melts during the day. How much heat did it absorb?', { bg: 'out', items: [['box', 0.3, 0.55, 0.3, 0.2, '#e0f2fe', 'ice + fish'], ['person', 0.75, 0.8, 1, { shirt: '#0ea5e9' }], ['sun', 0.88, 0.15]] }, [['Mass', '3 kg'], ['L', '334 kJ/kg']], '3 × 334', 'Heat absorbed', 1002, 'kJ', ['Q = 3 × 334', '= 1 002 kJ']),
        ex('Sports', 'Cooling by sweat', 'A runner loses 0.2 kg of sweat by evaporation (L ≈ 2 400 kJ/kg at skin temperature).', { bg: 'out', items: [['person', 0.4, 0.8, 1.1, { shirt: '#16a34a', move: 0.15 }], ['sun', 0.85, 0.15]] }, [['Mass', '0.2 kg'], ['L', '2 400 kJ/kg']], '0.2 × 2 400', 'Heat removed', 480, 'kJ', ['Q = 0.2 × 2 400', '= 480 kJ']),
      ],
    },
  });

  Q({
    id: 'snell', subject: 'physics', topic: 'Light · Refraction', year: 'S3', keywords: 'refraction snell refractive index glass water bending light',
    title: 'Refraction (Snell’s law)',
    formula: `${v('n')} = ${frac('sin ' + v('i'), 'sin ' + v('r'))}`,
    summary: 'Light slows down and bends towards the normal when it enters glass or water. The refractive index n says how much.',
    vars: [{ sym: 'n', name: 'Refractive index of the material', unit: '' }, { sym: 'i', name: 'Angle in air', unit: '°' }, { sym: 'r', name: 'Angle in the material', unit: '°' }],
    params: [{ id: 'i', sym: 'i', label: 'Angle in air', min: 0, max: 85, step: 1, value: 45, unit: '°' }, { id: 'n', sym: 'n', label: 'Refractive index', min: 1, max: 2.4, step: 0.01, value: 1.5, unit: '', display: (q) => f(q, 3) + (q === 1.33 ? ' (water)' : q === 1.5 ? ' (glass)' : q === 2.42 ? ' (diamond)' : '') }],
    x: 'i', y: (p) => (Math.asin(Math.sin(rad(p.i)) / p.n) * 180) / Math.PI, yLabel: 'angle in material (°)', yUnit: '°',
    calc: (p) => { const r = (Math.asin(Math.sin(rad(p.i)) / p.n) * 180) / Math.PI; return { res: [['Angle in material r', r, '°'], ['Speed of light inside', 3e8 / p.n, 'm/s'], ['Critical angle', (Math.asin(1 / p.n) * 180) / Math.PI, '°']], steps: [`sin r = sin ${p.i}° ÷ ${f(p.n, 3)} = ${f(Math.sin(rad(p.i)) / p.n, 3)}`, `r = <b>${f(r)}°</b>`] }; },
    art(ctx, W, H, p, t) {
      ctx.fillStyle = '#0b1220'; ctx.fillRect(0, 0, W, H / 2); ctx.fillStyle = `rgba(56,189,248,${0.15 + (p.n - 1) * 0.25})`; ctx.fillRect(0, H / 2, W, H / 2);
      const cx = W / 2, cy = H / 2, L = Math.min(W, H) * 0.45, a = rad(p.i), r = Math.asin(Math.sin(a) / p.n);
      U.line(ctx, [[cx, 10], [cx, H - 10]], '#94a3b8', 1, [5, 5]);
      U.line(ctx, [[cx - Math.sin(a) * L, cy - Math.cos(a) * L], [cx, cy]], '#fde047', 3); U.line(ctx, [[cx, cy], [cx + Math.sin(r) * L, cy + Math.cos(r) * L]], '#fde047', 3);
      U.line(ctx, [[cx, cy], [cx + Math.sin(a) * L * 0.6, cy - Math.cos(a) * L * 0.6]], 'rgba(253,224,71,.25)', 2);
      K.pill(ctx, 'i = ' + p.i + '°', cx - 60, cy - 30, { size: 11 }); K.pill(ctx, 'r = ' + f((r * 180) / Math.PI, 3) + '°', cx + 60, cy + 30, { size: 11 });
    },
    predict: { q: 'Light goes from air into water at 40°. The angle inside the water is…', options: ['bigger than 40°', 'smaller than 40°', 'exactly 40°'], answer: 1, why: 'Light slows down in water and bends towards the normal, so r < i.' },
    practice() { const i = R(20, 70, 5), n = P([1.33, 1.5, 1.6]); const r = (Math.asin(Math.sin(rad(i)) / n) * 180) / Math.PI; return P([0, 1]) ? { q: `Light enters a material of refractive index ${n} at ${i}° to the normal. Find the angle of refraction.`, answer: r, unit: '°', tol: 0.02, solution: ['sin r = sin i ÷ n', `= sin ${i}° ÷ ${n} = ${f(Math.sin(rad(i)) / n, 3)}`, `r = ${f(r)}°`] } : { q: `A ray in air at ${i}° refracts to ${f(r, 3)}° in a block. Find the refractive index.`, answer: n, unit: '', tol: 0.02, solution: ['n = sin i ÷ sin r', `= sin ${i}° ÷ sin ${f(r, 3)}°`, `= ${n}`] }; },
    learn: {
      words: 'n = sin i ÷ sin r. Bigger n → more bending.', analogy: 'A wheelbarrow rolling at an angle from a road onto sand: one wheel slows first, so it turns.',
      why: 'Lenses in glasses, cameras and microscopes, and optical fibres for the internet all depend on refraction.',
      used: [['Fibre-optic internet', 'Light stays trapped inside glass fibres by total internal reflection, carrying internet across Rwanda and under oceans.'], ['Eyeglasses', 'Opticians choose lens shapes and glass with the right n to correct sight.'], ['Diamonds', 'Diamond’s high n (2.42) bends and reflects light strongly, making it sparkle.']],
      steps: ['Measure angles from the normal.', 'Find sin i and sin r.', 'Divide: n = sin i ÷ sin r.'], mistakes: ['Measuring from the surface instead of the normal.', 'Calculator in radians instead of degrees.'],
      ex: [
        ex('Swimming pool', 'A coin under water', 'Light leaves a coin and enters water (n = 1.33) at 30° in air. What is the angle in the water?', { bg: 'plain', color: '#e0f2fe', items: [['water', 0, 0.5, 1, 0.5], ['circle', 0.5, 0.85, 8, '#fbbf24'], ['person', 0.85, 0.48, 1, { shirt: '#db2777' }]] }, [['i', '30°'], ['n', '1.33']], 'sin r = 0.5 ÷ 1.33', 'Angle in water', 22.08, '°', ['sin r = sin 30° ÷ 1.33 = 0.376', 'r = 22.1°']),
        ex('School lab', 'Glass block', 'In a glass block experiment, i = 50° and r = 30.7°. What is n?', { bg: 'lab', items: [['box', 0.3, 0.45, 0.4, 0.2, '#bae6fd', 'glass'], ['line', 0.15, 0.2, 0.45, 0.45, '#f59e0b', 3], ['person', 0.85, 0.78, 1, { shirt: '#ffffff' }]] }, [['i', '50°'], ['r', '30.7°']], 'sin 50° ÷ sin 30.7°', 'Refractive index', Math.sin(rad(50)) / Math.sin(rad(30.7)), '', ['n = 0.766 ÷ 0.511', '≈ 1.5']),
        ex('Internet', 'Speed of light in fibre', 'Optical fibre glass has n = 1.5. How fast does light travel in it (light in air = 300 000 km/s)?', { bg: 'out', items: [['line', 0.05, 0.75, 0.95, 0.75, '#f97316', 4], ['tower', 0.2, 0.3], ['house', 0.85, 0.74, 1.2]] }, [['n', '1.5'], ['c', '300 000 km/s']], '300 000 ÷ 1.5', 'Speed in fibre', 200000, 'km/s', ['v = c ÷ n', '= 300 000 ÷ 1.5', '= 200 000 km/s']),
      ],
    },
  });

  Q({
    id: 'titration', subject: 'chemistry', topic: 'Acids and bases · Titration', year: 'S3', keywords: 'titration concentration burette neutralisation acid base moles volume',
    title: 'Titration',
    formula: `${v('ca', 'c<sub>acid</sub>')} = ${frac(v('cb', 'c<sub>base</sub>') + ' × ' + v('vb', 'V<sub>base</sub>'), v('va', 'V<sub>acid</sub>'))}`,
    summary: 'In a titration you add a base of known concentration to an acid until it is exactly neutralised. For a 1 : 1 reaction, moles of acid = moles of base.',
    vars: [{ sym: 'c acid', v: 'ca', name: 'Concentration of the acid', unit: 'mol/L' }, { sym: 'c base', v: 'cb', name: 'Concentration of the base', unit: 'mol/L' }, { sym: 'V base', v: 'vb', name: 'Volume of base added at the end point', unit: 'mL' }, { sym: 'V acid', v: 'va', name: 'Volume of acid in the flask', unit: 'mL' }],
    params: [{ id: 'cb', sym: 'c base', label: 'Base concentration (NaOH)', min: 0.05, max: 1, step: 0.05, value: 0.1, unit: 'mol/L' }, { id: 'vb', sym: 'V base', label: 'Base volume at end point', min: 5, max: 50, step: 0.5, value: 20, unit: 'mL' }, { id: 'va', sym: 'V acid', label: 'Acid volume in flask', min: 10, max: 50, step: 5, value: 25, unit: 'mL' }],
    x: 'vb', y: (p) => (p.cb * p.vb) / p.va, yLabel: 'acid concentration (mol/L)', yUnit: 'mol/L',
    calc: (p) => { const n = (p.cb * p.vb) / 1000; return { res: [['Acid concentration', (p.cb * p.vb) / p.va, 'mol/L'], ['Moles of base used', n, 'mol']], steps: [`moles NaOH = ${f(p.cb)} × ${f(p.vb)} ÷ 1 000 = ${f(n, 4)} mol`, `HCl + NaOH → NaCl + H₂O (1 : 1), so moles HCl = ${f(n, 4)}`, `c = ${f(n, 4)} ÷ (${p.va} ÷ 1 000) = <b>${f((p.cb * p.vb) / p.va, 4)} mol/L</b>`] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#f8fafc'); const bx = W / 2 - 8, by = 14, bh = H * 0.48, done = Math.min(1, (t * 0.15) % 1.3);
      K.rr(ctx, bx, by, 16, bh, 3, '#ffffff', '#64748b'); ctx.fillStyle = 'rgba(147,197,253,.7)'; ctx.fillRect(bx + 2, by + 2 + bh * done * (p.vb / 50), 12, bh - 4 - bh * done * (p.vb / 50));
      if (done < 1 && Math.sin(t * 9) > 0) K.drop(ctx, bx + 8, by + bh + 14, 3, '#93c5fd');
      const pink = done >= 1 ? 'rgba(244,114,182,.75)' : 'rgba(255,255,255,.8)'; K.poly(ctx, [[W / 2 - 14, H * 0.6], [W / 2 + 14, H * 0.6], [W / 2 + 46, H * 0.9], [W / 2 - 46, H * 0.9]], pink, '#475569');
      K.pill(ctx, done >= 1 ? 'end point: faint pink' : 'adding NaOH…', W / 2, H * 0.96 - 4, { size: 10 });
    },
    predict: { q: '25 mL of acid needs 50 mL of 0.1 mol/L NaOH. Compared with the base, the acid is…', options: ['more concentrated (0.2 mol/L)', 'less concentrated (0.05 mol/L)', 'the same'], answer: 0, why: 'It took twice the volume of base, so the acid must be twice as concentrated: 0.1 × 50 ÷ 25 = 0.2 mol/L.' },
    practice() { const cb = P([0.1, 0.2, 0.5]), vb = R(10, 40, 0.5), va = P([10, 20, 25]); return { q: `${va} mL of hydrochloric acid is neutralised by ${f(vb)} mL of ${cb} mol/L sodium hydroxide. What is the concentration of the acid?`, answer: (cb * vb) / va, unit: 'mol/L', solution: [`moles NaOH = ${cb} × ${f(vb)} ÷ 1 000 = ${f((cb * vb) / 1000, 4)}`, 'ratio 1 : 1', `c = ${f((cb * vb) / 1000, 4)} ÷ ${va / 1000} = ${f((cb * vb) / va, 4)} mol/L`] }; },
    learn: {
      words: 'Moles of base = moles of acid (1 : 1), so c acid = c base × V base ÷ V acid.', analogy: 'Like finding how sour a juice is by counting how many spoons of baking soda it takes to stop the fizz.',
      why: 'Titration is how laboratories check the strength of vinegar, medicines, water and food acids exactly.',
      used: [['Water treatment', 'Water plants titrate samples to keep drinking water at a safe pH.'], ['Food industry', 'Factories check the acidity of juices, milk and vinegar by titration.'], ['Medicine quality', 'Pharmacies and quality labs titrate tablets to confirm they contain the stated dose.']],
      steps: ['Moles of base = c × V (in litres).', 'Use the equation to find moles of acid.', 'Divide by the acid volume in litres.'], mistakes: ['Not converting mL to L.', 'Ignoring the ratio for acids like H₂SO₄ (1 : 2).'],
      ex: [
        ex('School lab', 'Strength of vinegar', '25 mL of diluted vinegar needs 20 mL of 0.1 mol/L NaOH. What is the acid concentration?', { bg: 'lab', items: [['line', 0.45, 0.1, 0.45, 0.5, '#64748b', 6], ['box', 0.38, 0.55, 0.14, 0.2, '#fbcfe8', 'flask'], ['person', 0.8, 0.78, 1, { shirt: '#ffffff' }]] }, [['NaOH', '0.1 mol/L × 20 mL'], ['Acid', '25 mL']], '0.1 × 20 ÷ 25', 'Acid concentration', 0.08, 'mol/L', ['moles = 0.002', 'c = 0.002 ÷ 0.025', '= 0.08 mol/L']),
        ex('Water plant', 'Checking a sample', '50 mL of an acidic water sample needs 5 mL of 0.02 mol/L NaOH.', { bg: 'room', items: [['box', 0.2, 0.4, 0.2, 0.35, '#bae6fd', 'sample'], ['person', 0.7, 0.78, 1, { shirt: '#0ea5e9' }]] }, [['NaOH', '0.02 mol/L × 5 mL'], ['Sample', '50 mL']], '0.02 × 5 ÷ 50', 'Acid concentration', 0.002, 'mol/L', ['moles = 0.0001', 'c = 0.0001 ÷ 0.05', '= 0.002 mol/L']),
        ex('Factory', 'Juice acidity', '10 mL of fruit juice acid is neutralised by 12 mL of 0.05 mol/L NaOH (1 : 1).', { bg: 'room', items: [['box', 0.25, 0.45, 0.14, 0.3, '#fb923c', 'juice'], ['box', 0.45, 0.45, 0.14, 0.3, '#fb923c', 'juice'], ['person', 0.8, 0.78, 1, { shirt: '#16a34a' }]] }, [['NaOH', '0.05 × 12 mL'], ['Juice', '10 mL']], '0.05 × 12 ÷ 10', 'Acid concentration', 0.06, 'mol/L', ['moles = 0.0006', 'c = 0.0006 ÷ 0.01', '= 0.06 mol/L']),
      ],
    },
  });

  Q({
    id: 'arc-sector', subject: 'computing', topic: 'Mathematics · Circles', year: 'S3', keywords: 'arc length sector area angle circle radius',
    title: 'Arc length and sector area',
    formula: `arc = ${frac(v('th', 'θ'), '360')} × 2π${v('r')} ,&nbsp; sector = ${frac(v('th', 'θ'), '360')} × π${v('r')}²`,
    summary: 'A sector is a slice of a circle. Its share of the whole circle is θ out of 360°, so its arc and area are that fraction of the full circumference and area.',
    vars: [{ sym: 'θ', v: 'th', name: 'Angle at the centre', unit: '°' }, { sym: 'r', name: 'Radius', unit: 'm' }],
    params: [{ id: 'th', sym: 'θ', label: 'Angle', min: 10, max: 360, step: 5, value: 90, unit: '°' }, { id: 'r', sym: 'r', label: 'Radius', min: 1, max: 20, step: 0.5, value: 5, unit: 'm' }],
    x: 'th', y: (p) => (p.th / 360) * Math.PI * p.r * p.r, yLabel: 'sector area (m²)', yUnit: 'm²',
    calc: (p) => ({ res: [['Arc length', (p.th / 360) * 2 * Math.PI * p.r, 'm'], ['Sector area', (p.th / 360) * Math.PI * p.r * p.r, 'm²'], ['Fraction of circle', p.th / 360, '']], steps: [`fraction = ${p.th} ÷ 360 = ${f(p.th / 360, 3)}`, `arc = ${f(p.th / 360, 3)} × 2π × ${f(p.r)} = <b>${f((p.th / 360) * 2 * Math.PI * p.r)} m</b>`, `area = ${f(p.th / 360, 3)} × π × ${f(p.r)}² = <b>${f((p.th / 360) * Math.PI * p.r * p.r)} m²</b>`] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#fff7ed'); const cx = W / 2, cy = H / 2 + 6, R = Math.min(W, H) * 0.38;
      K.circle(ctx, cx, cy, R, '#fde68a', '#d97706'); ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + rad(p.th)); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#7c2d12'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + rad(p.th) * Math.min(1, (t * 0.4) % 1.4)); ctx.stroke();
      K.pill(ctx, p.th + '°', cx, 18, { size: 12 });
    },
    predict: { q: 'A 90° sector is what fraction of the circle?', options: ['a half', 'a quarter', 'a third'], answer: 1, why: '90 ÷ 360 = ¼.' },
    practice() { const th = P([30, 45, 60, 72, 90, 120, 150, 180, 270]), r = R(2, 14, 1); return P([0, 1]) ? { q: `Find the arc length of a sector with angle ${th}° and radius ${r} cm. (Use π = 3.14)`, answer: (th / 360) * 2 * 3.14 * r, unit: 'cm', tol: 0.02, solution: [`arc = ${th}/360 × 2 × 3.14 × ${r}`, `= ${f((th / 360) * 2 * 3.14 * r)} cm`] } : { q: `Find the area of a sector with angle ${th}° and radius ${r} cm. (Use π = 3.14)`, answer: (th / 360) * 3.14 * r * r, unit: 'cm²', tol: 0.02, solution: [`area = ${th}/360 × 3.14 × ${r}²`, `= ${f((th / 360) * 3.14 * r * r)} cm²`] }; },
    learn: {
      words: 'Take the fraction θ/360 of the full circle.', analogy: 'A slice of a round cake: a 60° slice is one sixth of the cake and one sixth of its edge.',
      why: 'Sectors appear in pie charts, sprinklers, windscreen wipers, curved roads and running tracks.',
      used: [['Irrigation sprinklers', 'A sprinkler turning through 180° waters a semicircle; farmers use sector area to place them.'], ['Pie charts', 'Every slice of a pie chart is a sector whose angle shows a share of the data.'], ['Curved roads and rails', 'Engineers use arc length to find how much road or rail is needed on a bend.']],
      steps: ['Write θ/360 as a fraction.', 'Multiply by 2πr for arc or πr² for area.'], mistakes: ['Using the diameter instead of radius.', 'Mixing up arc and area formulas.'],
      ex: [
        ex('Farm', 'A sprinkler', 'A sprinkler sprays 10 m and turns through 120°. What area does it water?', { bg: 'field', items: [['circle', 0.5, 0.75, 6, '#475569'], ['water', 0.2, 0.55, 0.6, 0.2], ['sun', 0.88, 0.15]] }, [['θ', '120°'], ['r', '10 m']], '120/360 × 3.14 × 100', 'Area watered', (120 / 360) * 3.14 * 100, 'm²', ['fraction = ⅓', 'area = ⅓ × 3.14 × 100', '≈ 104.7 m²']),
        ex('Car', 'Windscreen wiper', 'A 0.5 m wiper blade swings through 150°. How far does its tip travel?', { bg: 'out', items: [['bus', 0.5, 0.8, 1.4, { color: '#2563eb' }], ['sun', 0.88, 0.15]] }, [['θ', '150°'], ['r', '0.5 m']], '150/360 × 2 × 3.14 × 0.5', 'Tip distance', (150 / 360) * 2 * 3.14 * 0.5, 'm', ['arc = 150/360 × 3.14', '≈ 1.31 m']),
        ex('Stadium', 'Track bend', 'The bend of a running track is a 180° arc of radius 36.5 m. How long is it?', { bg: 'out', ground: '#c2410c', items: [['circle', 0.5, 0.8, 50, '#16a34a'], ['person', 0.3, 0.85, 0.8, { shirt: '#2563eb', move: 0.1 }]] }, [['θ', '180°'], ['r', '36.5 m']], '½ × 2 × 3.14 × 36.5', 'Bend length', 3.14 * 36.5, 'm', ['arc = ½ × 2 × 3.14 × 36.5', '≈ 114.6 m']),
      ],
    },
  });
})();
