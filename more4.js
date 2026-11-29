/* CHP: another batch of formulas across P6–S6. Uses the compact builder from more.js. */
(function () {
  'use strict';
  const U = CHP.util, f = U.fmt, R = U.rand, P = U.pick, K = CHP.toon;
  const { Q, ex, panel, v } = CHP.QB;
  const frac = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;

  /* ---------- P6 ---------- */
  Q({
    id: 'profit-loss', subject: 'computing', topic: 'Mathematics · Money', year: 'P6', keywords: 'profit loss buying selling price percentage business market',
    title: 'Profit and loss',
    formula: `profit = ${v('s', 'selling price')} − ${v('c', 'cost price')} ,&nbsp; profit % = ${frac('profit', v('c', 'cost price'))} × 100`,
    summary: 'If you sell for more than you paid, you make a profit; if you sell for less, you make a loss. The percentage compares it with what you paid.',
    vars: [{ sym: 'selling price', v: 's', name: 'Money received', unit: 'RWF' }, { sym: 'cost price', v: 'c', name: 'Money paid', unit: 'RWF' }],
    params: [{ id: 'c', sym: 'cost', label: 'Cost price', min: 500, max: 20000, step: 500, value: 8000, unit: 'RWF' }, { id: 's', sym: 'selling', label: 'Selling price', min: 500, max: 25000, step: 500, value: 10000, unit: 'RWF' }],
    x: 's', y: (p) => p.s - p.c, yLabel: 'profit (RWF)', yUnit: 'RWF',
    calc: (p) => { const pr = p.s - p.c; return { res: [[pr >= 0 ? 'Profit' : 'Loss', Math.abs(pr), 'RWF'], [pr >= 0 ? 'Profit %' : 'Loss %', (Math.abs(pr) / p.c) * 100, '%']], steps: [`${p.s} − ${p.c} = <b>${pr} RWF</b> (${pr >= 0 ? 'profit' : 'loss'})`, `${Math.abs(pr)} ÷ ${p.c} × 100 = <b>${f((Math.abs(pr) / p.c) * 100)} %</b>`] }; },
    art(ctx, W, H, p, t) {
      K.bg(ctx, W, H, { gy: 0.78 }); K.rr(ctx, W * 0.15, H * 0.42, W * 0.7, H * 0.2, 6, '#fde68a'); K.poly(ctx, [[W * 0.1, H * 0.42], [W * 0.5, H * 0.22], [W * 0.9, H * 0.42]], '#16a34a');
      for (let i = 0; i < 5; i++) K.circle(ctx, W * 0.25 + i * W * 0.12, H * 0.4, 9, ['#f97316', '#facc15', '#16a34a', '#dc2626', '#f97316'][i]);
      K.person(ctx, W * 0.5, H * 0.8, 0.7, { shirt: '#be185d', arm: 2 + Math.sin(t * 3) * 0.2 });
      const pr = p.s - p.c; K.pill(ctx, (pr >= 0 ? 'profit ' : 'loss ') + Math.abs(pr) + ' RWF', W / 2, H * 0.1, { size: 11, bg: pr >= 0 ? '#bbf7d0' : '#fecaca' });
    },
    predict: { q: 'A trader buys a bag of rice for 20 000 RWF and sells it for 18 000 RWF. What happened?', options: ['10 % profit', '10 % loss', '2 % loss'], answer: 1, why: 'Loss = 2 000 RWF; 2 000 ÷ 20 000 × 100 = 10 %.' },
    practice() { const c = R(2, 40, 1) * 500, s = c + R(-8, 12, 1) * 250 || c + 250; return { q: `A trader buys goods for ${c} RWF and sells them for ${s} RWF. What is the ${s >= c ? 'profit' : 'loss'} as a percentage of the cost?`, answer: (Math.abs(s - c) / c) * 100, unit: '%', solution: [`${s >= c ? 'profit' : 'loss'} = ${Math.abs(s - c)} RWF`, `${Math.abs(s - c)} ÷ ${c} × 100`, `= ${f((Math.abs(s - c) / c) * 100)} %`] }; },
    learn: {
      words: 'Profit = selling − cost. Profit % = profit ÷ cost × 100.', analogy: 'Like a harvest: what you get out minus the seed you put in.',
      why: 'Every shop, farm and cooperative must know whether it is making or losing money to survive.',
      used: [['Market traders', 'Traders set prices so they cover transport and still make a profit.'], ['Farming cooperatives', 'Coffee and tea cooperatives calculate profit per kilogram to pay members fairly.'], ['Small businesses', 'Young entrepreneurs track profit % to decide which products to keep selling.']],
      steps: ['Subtract cost from selling price.', 'Positive = profit, negative = loss.', 'Divide by the cost price and × 100.'], mistakes: ['Dividing by the selling price instead of the cost price.'],
      ex: [
        ex('Market', 'Selling tomatoes', 'A trader buys a crate of tomatoes for 12 000 RWF and sells it for 15 000 RWF.', { bg: 'out', items: [['box', 0.2, 0.55, 0.3, 0.18, '#dc2626', 'tomatoes', { fg: '#fff' }], ['person', 0.7, 0.8, 1, { shirt: '#be185d' }], ['coins', 0.58, 0.78, 5]] }, [['Cost', '12 000 RWF'], ['Selling', '15 000 RWF']], '3 000 ÷ 12 000 × 100', 'Profit %', 25, '%', ['profit = 3 000 RWF', '3 000 ÷ 12 000 × 100', '= 25 %']),
        ex('Shop', 'A phone sold at a loss', 'A shop buys a phone for 50 000 RWF and sells it in a sale for 45 000 RWF.', { bg: 'room', items: [['phone', 0.35, 0.5, 1.4], ['person', 0.75, 0.78, 1, { shirt: '#2563eb' }]] }, [['Cost', '50 000 RWF'], ['Selling', '45 000 RWF']], '5 000 ÷ 50 000 × 100', 'Loss %', 10, '%', ['loss = 5 000 RWF', '5 000 ÷ 50 000 × 100', '= 10 %']),
        ex('Cooperative', 'Selling milk', 'A cooperative buys milk at 300 RWF per litre and sells it at 400 RWF per litre.', { bg: 'out', items: [['box', 0.2, 0.45, 0.15, 0.3, '#f8fafc', 'milk'], ['house', 0.7, 0.74, 1.3]] }, [['Cost', '300 RWF/L'], ['Selling', '400 RWF/L']], '100 ÷ 300 × 100', 'Profit %', 100 / 3, '%', ['profit = 100 RWF per litre', '100 ÷ 300 × 100', '≈ 33.3 %']),
      ],
    },
  });

  Q({
    id: 'pulley', subject: 'physics', topic: 'Simple machines', year: 'P6', keywords: 'pulley mechanical advantage load effort simple machine well',
    title: 'Pulleys and mechanical advantage',
    formula: `${v('MA')} = ${frac(v('L', 'load'), v('E', 'effort'))} ≈ number of supporting ropes ${v('n')}`,
    summary: 'A pulley system shares a heavy load between several ropes, so you pull with less force. The more ropes hold the load, the easier it is (but you pull more rope).',
    vars: [{ sym: 'MA', name: 'Mechanical advantage (how many times easier)', unit: '' }, { sym: 'load', v: 'L', name: 'Weight lifted', unit: 'N' }, { sym: 'effort', v: 'E', name: 'Force you pull with', unit: 'N' }, { sym: 'n', name: 'Ropes holding the load', unit: '' }],
    params: [{ id: 'L', sym: 'load', label: 'Load (weight)', min: 100, max: 2000, step: 50, value: 600, unit: 'N' }, { id: 'n', sym: 'n', label: 'Supporting ropes', min: 1, max: 6, step: 1, value: 2, unit: '' }],
    x: 'n', y: (p) => p.L / p.n, yLabel: 'effort (N)', yUnit: 'N',
    calc: (p) => ({ res: [['Effort needed', p.L / p.n, 'N'], ['Mechanical advantage', p.n, ''], ['Rope pulled to lift 1 m', p.n, 'm']], steps: [`effort = ${p.L} ÷ ${p.n} = <b>${f(p.L / p.n)} N</b>`, `to raise the load 1 m you pull ${p.n} m of rope`] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#f0f9ff'); K.rr(ctx, 10, 8, W - 20, 10, 2, '#78350f');
      const lift = (Math.sin(t * 0.8) * 0.5 + 0.5) * H * 0.2, ly = H * 0.6 - lift, cx = W / 2;
      for (let i = 0; i < p.n; i++) { const x = cx - (p.n - 1) * 9 + i * 18; U.line(ctx, [[x, 18], [x, ly]], '#a16207', 2); }
      K.circle(ctx, cx, 30, 12, '#cbd5e1'); K.rr(ctx, cx - 40, ly, 80, 40, 6, '#78716c'); K.text(ctx, p.L + ' N', cx, ly + 20, { size: 12, align: 'center', color: '#fff' });
      K.person(ctx, W * 0.85, H * 0.95, 0.7, { shirt: '#0f766e', arm: 3.1, arm2: 2.9 }); K.pill(ctx, 'pull ' + f(p.L / p.n, 3) + ' N', W * 0.8, H * 0.15, { size: 11 });
    },
    predict: { q: 'A 900 N water drum hangs on 3 supporting ropes. Ignoring friction, what effort is needed?', options: ['900 N', '300 N', '2 700 N'], answer: 1, why: '900 ÷ 3 = 300 N, but you must pull 3 m of rope for each metre the drum rises.' },
    practice() { const n = R(1, 6, 1), L = R(2, 40, 1) * 60; return P([0, 1]) ? { q: `A load of ${L} N is held by ${n} supporting ropes. What effort is needed (no friction)?`, answer: L / n, unit: 'N', solution: ['effort = load ÷ n', `= ${L} ÷ ${n}`, `= ${f(L / n)} N`] } : { q: `A pulley lifts ${L} N with an effort of ${f(L / n)} N. What is its mechanical advantage?`, answer: n, unit: '', solution: ['MA = load ÷ effort', `= ${L} ÷ ${f(L / n)}`, `= ${n}`] }; },
    learn: {
      words: 'Effort = load ÷ number of supporting ropes.', analogy: 'Several friends sharing the weight of a heavy bed: each carries a smaller part.',
      why: 'Pulleys let people lift heavy things on building sites, wells, ships and cranes.',
      used: [['Wells', 'A pulley over a well makes pulling water easier and lets you pull down instead of up.'], ['Building cranes', 'Cranes use many rope falls so motors can lift tonnes of steel.'], ['Archimedes', 'Archimedes is said to have pulled a fully loaded ship with a system of pulleys.']],
      steps: ['Count the ropes holding the moving pulley.', 'Divide the load by that number.', 'Remember: you pull that many times further.'], mistakes: ['Counting the rope you pull on when it goes downwards over a fixed pulley.'],
      ex: [
        ex('Village', 'Water from a well', 'A 200 N bucket is lifted with one fixed pulley (1 supporting rope). What effort?', { bg: 'out', items: [['circle', 0.4, 0.62, 22, '#78716c'], ['line', 0.4, 0.2, 0.4, 0.55, '#a16207', 2], ['person', 0.65, 0.8, 1, { shirt: '#f97316', arm: 3 }]] }, [['Load', '200 N'], ['Ropes', '1']], '200 ÷ 1', 'Effort', 200, 'N', ['effort = 200 ÷ 1', '= 200 N (but pulling down is easier)']),
        ex('Building site', 'Lifting cement', 'A 500 N cement bag hangs from a pulley block with 4 supporting ropes.', { bg: 'out', items: [['house', 0.25, 0.74, 1.6], ['box', 0.55, 0.45, 0.12, 0.12, '#9ca3af', 'cement'], ['person', 0.8, 0.8, 1, { shirt: '#0f766e', arm: 3 }]] }, [['Load', '500 N'], ['Ropes', '4']], '500 ÷ 4', 'Effort', 125, 'N', ['effort = 500 ÷ 4', '= 125 N']),
        ex('Garage', 'Engine hoist', 'A mechanic lifts a 1 800 N engine with 6 supporting ropes.', { bg: 'room', items: [['box', 0.35, 0.45, 0.2, 0.2, '#475569', 'engine', { fg: '#fff' }], ['person', 0.8, 0.78, 1, { shirt: '#1d4ed8', arm: 3 }]] }, [['Load', '1 800 N'], ['Ropes', '6']], '1 800 ÷ 6', 'Effort', 300, 'N', ['effort = 1 800 ÷ 6', '= 300 N']),
      ],
    },
  });

  Q({
    id: 'mixture-percent', subject: 'chemistry', topic: 'Mixtures', year: 'P6', keywords: 'mixture percentage soil sand clay parts purity',
    title: 'What a mixture is made of (percentages)',
    formula: `% of a part = ${frac(v('a', 'mass of the part'), v('t', 'mass of the mixture'))} × 100`,
    summary: 'A mixture contains different substances that keep their own properties. Percentages tell us how much of each is in it, for example how much sand is in soil.',
    vars: [{ sym: 'part', v: 'a', name: 'Mass of one part', unit: 'g' }, { sym: 'mixture', v: 't', name: 'Total mass', unit: 'g' }],
    params: [{ id: 's', label: 'Sand', min: 0, max: 100, step: 5, value: 40, unit: 'g' }, { id: 'c', label: 'Clay', min: 0, max: 100, step: 5, value: 20, unit: 'g' }, { id: 'h', label: 'Humus (dead plants)', min: 5, max: 100, step: 5, value: 40, unit: 'g' }],
    x: 's', y: (p) => (100 * p.s) / (p.s + p.c + p.h), yLabel: '% sand', yUnit: '%',
    calc: (p) => { const T = p.s + p.c + p.h; return { res: [['Sand', (100 * p.s) / T, '%'], ['Clay', (100 * p.c) / T, '%'], ['Humus', (100 * p.h) / T, '%']], steps: [`total = ${p.s} + ${p.c} + ${p.h} = ${T} g`, `sand = ${p.s} ÷ ${T} × 100 = <b>${f((100 * p.s) / T)} %</b>`, '!Soil with lots of humus holds water and feeds plants well.'] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#fefce8'); const T = p.s + p.c + p.h, x = W * 0.3, w = W * 0.4, top = H * 0.15, h = H * 0.7; let y = top + h;
      [[p.s, '#f5d08a', 'sand'], [p.c, '#c2410c', 'clay'], [p.h, '#3f2a1d', 'humus']].reverse().forEach(([m, col, l], i) => { const hh = (m / T) * h; y -= hh; K.rr(ctx, x, y, w, hh, 0, col, null); if (hh > 14) K.text(ctx, l + ' ' + f((100 * m) / T, 3) + '%', x + w / 2, y + hh / 2, { size: 11, align: 'center', color: i === 0 ? '#fff' : '#1f2937' }); });
      K.line(ctx, [[x, top - 6], [x, top + h], [x + w, top + h], [x + w, top - 6]], '#475569', 3); void t;
    },
    predict: { q: 'A 200 g soil sample contains 50 g of sand. What percentage is sand?', options: ['50 %', '25 %', '4 %'], answer: 1, why: '50 ÷ 200 × 100 = 25 %.' },
    practice() { const T = R(2, 10, 1) * 50, a = R(1, T / 10 - 1, 1) * 10; return { q: `A ${T} g mixture contains ${a} g of salt. What percentage of the mixture is salt?`, answer: (100 * a) / T, unit: '%', solution: ['% = part ÷ total × 100', `= ${a} ÷ ${T} × 100`, `= ${f((100 * a) / T)} %`] }; },
    learn: {
      words: 'Percentage = part ÷ whole × 100.', analogy: 'A bowl of mixed beans and maize (githeri): you could count how much of the bowl is beans.',
      why: 'Farmers test soil make-up, cooks follow recipes, and factories check the purity of what they sell.',
      used: [['Soil testing', 'Agronomists measure sand, clay and organic matter to advise which crops and fertilisers suit a field.'], ['Gold purity', 'Carats tell what fraction of jewellery is gold: 18 carat is 75 % gold.'], ['Food labels', 'Labels show the percentage of sugar, fat and salt in food.']],
      steps: ['Add up all the parts for the total.', 'Divide the part by the total.', 'Multiply by 100.'], mistakes: ['Dividing by another part instead of the total.'],
      ex: [
        ex('Farm', 'Testing soil', 'A 500 g soil sample has 200 g of sand. What percentage is sand?', { bg: 'field', items: [['box', 0.3, 0.4, 0.2, 0.35, '#a16207', 'soil'], ['person', 0.7, 0.8, 1, { shirt: '#16a34a' }]] }, [['Sand', '200 g'], ['Total', '500 g']], '200 ÷ 500 × 100', 'Sand', 40, '%', ['200 ÷ 500 = 0.4', '× 100', '= 40 %']),
        ex('Kitchen', 'Githeri', 'A 600 g plate of githeri has 240 g of beans. What percentage is beans?', { bg: 'room', items: [['circle', 0.4, 0.55, 30, '#fde68a'], ['person', 0.75, 0.78, 1, { shirt: '#db2777' }]] }, [['Beans', '240 g'], ['Total', '600 g']], '240 ÷ 600 × 100', 'Beans', 40, '%', ['240 ÷ 600 × 100', '= 40 %']),
        ex('Jewellery', 'Gold in a ring', 'A 4 g ring contains 3 g of gold. What percentage is gold?', { bg: 'room', items: [['circle', 0.45, 0.5, 16, '#fbbf24'], ['person', 0.75, 0.78, 1, { shirt: '#7c3aed' }]] }, [['Gold', '3 g'], ['Ring', '4 g']], '3 ÷ 4 × 100', 'Gold', 75, '%', ['3 ÷ 4 × 100', '= 75 % (18 carat)']),
      ],
    },
  });

  /* ---------- S1–S2 ---------- */
  Q({
    id: 'download-time', subject: 'computing', topic: 'Computing · Networks', year: 'S2', keywords: 'download time data rate megabits bandwidth internet file size',
    title: 'Download time',
    formula: `${v('t', 'time')} = ${frac(v('s', 'file size (bits)'), v('r', 'speed (bits per second)'))}`,
    summary: 'Internet speed is measured in megabits per second (Mbps) but files are measured in megabytes (MB). 1 byte = 8 bits, so multiply MB by 8 before dividing.',
    vars: [{ sym: 'time', v: 't', name: 'Time to download', unit: 's' }, { sym: 'size', v: 's', name: 'File size', unit: 'MB' }, { sym: 'speed', v: 'r', name: 'Connection speed', unit: 'Mbps' }],
    params: [{ id: 's', sym: 'size', label: 'File size', min: 5, max: 2000, step: 5, value: 300, unit: 'MB' }, { id: 'r', sym: 'speed', label: 'Internet speed', min: 1, max: 100, step: 1, value: 10, unit: 'Mbps' }],
    x: 'r', y: (p) => (p.s * 8) / p.r, yLabel: 'time (s)', yUnit: 's',
    calc: (p) => { const t = (p.s * 8) / p.r; return { res: [['Download time', t, 's'], ['In minutes', t / 60, 'min']], steps: [`${p.s} MB × 8 = ${p.s * 8} megabits`, `t = ${p.s * 8} ÷ ${p.r} = <b>${f(t)} s</b> (${f(t / 60)} min)`] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#eef2ff'); K.phone(ctx, W * 0.25, H * 0.5, 1.6, '#1e3a8a'); const T = (p.s * 8) / p.r, k = Math.min(1, (t % Math.max(2, Math.min(T, 12))) / Math.max(2, Math.min(T, 12)));
      K.rr(ctx, W * 0.45, H * 0.45, W * 0.45, 16, 8, '#e5e7eb'); K.rr(ctx, W * 0.45, H * 0.45, W * 0.45 * k, 16, 8, '#22c55e', null);
      for (let i = 0; i < 6; i++) { const ph = (t * p.r * 0.05 + i / 6) % 1; U.dot(ctx, W * 0.85 - ph * W * 0.5, H * 0.3, 3, '#6366f1'); }
      K.pill(ctx, f(T, 3) + ' s', W * 0.67, H * 0.7, { size: 12 });
    },
    predict: { q: 'A 100 MB video downloads on a 10 Mbps connection. About how long does it take?', options: ['10 s', '80 s', '1 000 s'], answer: 1, why: '100 MB × 8 = 800 megabits; 800 ÷ 10 = 80 s.' },
    practice() { const s = R(10, 1000, 10), r = P([2, 4, 5, 8, 10, 20, 25, 50]); return { q: `How many seconds does a ${s} MB file take to download at ${r} Mbps?`, answer: (s * 8) / r, unit: 's', solution: [`${s} × 8 = ${s * 8} megabits`, `t = ${s * 8} ÷ ${r}`, `= ${f((s * 8) / r)} s`] }; },
    learn: {
      words: 'Time = (megabytes × 8) ÷ megabits per second.', analogy: 'Filling a jerrycan from a tap: a bigger jerrycan or a thinner pipe means a longer wait.',
      why: 'It helps you choose internet bundles, plan big downloads and understand why videos buffer.',
      used: [['Mobile data bundles', 'Knowing file sizes helps families and schools choose the right bundle.'], ['Fibre broadband', 'Fibre cables carry hundreds of Mbps, so schools can stream lessons.'], ['Satellite internet', 'Remote areas use satellites; their speed decides what is practical to download.']],
      steps: ['Change MB into megabits (× 8).', 'Divide by the speed in Mbps.', 'Divide by 60 for minutes.'], mistakes: ['Forgetting the × 8 (bytes vs bits).'],
      ex: [
        ex('School', 'Downloading a lesson video', 'A 250 MB lesson video downloads at 20 Mbps.', { bg: 'room', items: [['phone', 0.3, 0.5, 1.4], ['person', 0.7, 0.78, 1, { shirt: '#2563eb' }]] }, [['Size', '250 MB'], ['Speed', '20 Mbps']], '250 × 8 ÷ 20', 'Time', 100, 's', ['250 × 8 = 2 000 megabits', '2 000 ÷ 20', '= 100 s']),
        ex('Home', 'An app update', 'A 60 MB app update on a 4 Mbps mobile connection.', { bg: 'room', items: [['phone', 0.45, 0.5, 1.4, { screen: '#16a34a' }]] }, [['Size', '60 MB'], ['Speed', '4 Mbps']], '60 × 8 ÷ 4', 'Time', 120, 's', ['480 megabits ÷ 4', '= 120 s (2 min)']),
        ex('Office', 'A big data file', 'A 1 500 MB data file over a 50 Mbps fibre link.', { bg: 'room', items: [['box', 0.3, 0.4, 0.3, 0.3, '#1f2937', 'server', { fg: '#a5b4fc' }]] }, [['Size', '1 500 MB'], ['Speed', '50 Mbps']], '1 500 × 8 ÷ 50', 'Time', 240, 's', ['12 000 megabits ÷ 50', '= 240 s (4 min)']),
      ],
    },
  });

  Q({
    id: 'boyle', subject: 'chemistry', topic: 'Gases · Boyle’s law', year: 'S2', keywords: 'boyle law pressure volume gas syringe tyre pump',
    title: 'Boyle’s law',
    formula: `${v('p1', 'P₁')}${v('v1', 'V₁')} = ${v('p2', 'P₂')}${v('v2', 'V₂')}`,
    summary: 'For a fixed amount of gas at the same temperature, squeezing it into half the volume doubles the pressure.',
    vars: [{ sym: 'P₁, V₁', v: 'p1', name: 'Starting pressure and volume', unit: '' }, { sym: 'P₂', v: 'p2', name: 'New pressure', unit: 'kPa' }, { sym: 'V₂', v: 'v2', name: 'New volume', unit: 'cm³' }],
    params: [{ id: 'p1', sym: 'P₁', label: 'Starting pressure', min: 50, max: 200, step: 10, value: 100, unit: 'kPa' }, { id: 'v1', sym: 'V₁', label: 'Starting volume', min: 20, max: 100, step: 5, value: 60, unit: 'cm³' }, { id: 'v2', sym: 'V₂', label: 'New volume', min: 5, max: 100, step: 5, value: 30, unit: 'cm³' }],
    x: 'v2', y: (p) => (p.p1 * p.v1) / p.v2, yLabel: 'pressure (kPa)', yUnit: 'kPa',
    calc: (p) => ({ res: [['New pressure P₂', (p.p1 * p.v1) / p.v2, 'kPa'], ['P × V (stays the same)', p.p1 * p.v1, '']], steps: [`P₂ = ${p.p1} × ${p.v1} ÷ ${p.v2}`, `= <b>${f((p.p1 * p.v1) / p.v2)} kPa</b>`] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#f8fafc'); const x0 = 20, len = W - 60, y = H * 0.4, h = H * 0.22, vx = x0 + (p.v2 / 100) * len;
      K.rr(ctx, x0, y, len, h, 6, 'rgba(255,255,255,.9)', '#64748b'); ctx.fillStyle = 'rgba(147,197,253,.4)'; ctx.fillRect(x0 + 2, y + 2, vx - x0, h - 4);
      K.rr(ctx, vx, y - 4, 10, h + 8, 2, '#475569'); K.rr(ctx, vx + 10, y + h / 2 - 4, len - (vx - x0), 8, 2, '#94a3b8');
      const r = U.seeded(3), sp = (p.p1 * p.v1) / p.v2 / 100; for (let i = 0; i < 26; i++) { const xx = x0 + 6 + ((r() * (vx - x0 - 12) + t * 60 * sp * (r() - 0.5)) % (vx - x0 - 12) + (vx - x0 - 12)) % (vx - x0 - 12), yy = y + 6 + ((r() * (h - 12) + t * 40 * sp * (r() - 0.5)) % (h - 12) + (h - 12)) % (h - 12); U.dot(ctx, xx, yy, 3, '#2563eb'); }
      K.pill(ctx, f((p.p1 * p.v1) / p.v2, 3) + ' kPa', W / 2, H * 0.85, { size: 12 });
    },
    predict: { q: 'You push a syringe of air (blocked at the end) from 40 cm³ to 20 cm³. The pressure…', options: ['halves', 'doubles', 'stays the same'], answer: 1, why: 'Half the volume → the particles hit the walls twice as often → double the pressure.' },
    practice() { const p1 = R(5, 20, 1) * 10, v1 = R(4, 20, 1) * 5, v2 = R(1, 20, 1) * 5; return { q: `A gas at ${p1} kPa has a volume of ${v1} cm³. It is compressed to ${v2} cm³ at the same temperature. What is the new pressure?`, answer: (p1 * v1) / v2, unit: 'kPa', solution: ['P₁V₁ = P₂V₂', `P₂ = ${p1} × ${v1} ÷ ${v2}`, `= ${f((p1 * v1) / v2)} kPa`] }; },
    learn: {
      words: 'Pressure × volume stays the same: squeeze a gas and its pressure rises.', analogy: 'A crowd in a small room bumps into the walls more often than the same crowd in a hall.',
      why: 'It explains pumps, syringes, breathing, diving and why sealed bottles change shape on mountain roads.',
      used: [['Bicycle pumps and tyres', 'Pushing the pump squeezes air into a smaller space, raising its pressure so it flows into the tyre.'], ['Breathing', 'Your diaphragm makes the chest bigger, lowering pressure so air flows in.'], ['Robert Boyle (1662)', 'Boyle measured trapped air in a J-shaped tube and found this law, one of the first in chemistry.']],
      steps: ['Write P₁V₁ = P₂V₂.', 'Put in the three known values.', 'Solve for the unknown.'], mistakes: ['Forgetting the temperature must stay the same.'],
      ex: [
        ex('Clinic', 'A blocked syringe', 'Air at 100 kPa fills 50 cm³ of a blocked syringe and is pushed to 25 cm³.', { bg: 'room', items: [['box', 0.25, 0.45, 0.4, 0.08, '#e0f2fe', 'syringe'], ['person', 0.8, 0.78, 1, { shirt: '#f8fafc' }]] }, [['P₁V₁', '100 × 50'], ['V₂', '25 cm³']], '100 × 50 ÷ 25', 'New pressure', 200, 'kPa', ['P₂ = 5 000 ÷ 25', '= 200 kPa']),
        ex('Road', 'Pumping a tyre', 'A pump holds 300 cm³ of air at 100 kPa and squeezes it to 120 cm³.', { bg: 'out', items: [['circle', 0.3, 0.7, 22, '#374151'], ['person', 0.6, 0.8, 1, { shirt: '#0f766e', arm: 2.5 }]] }, [['P₁V₁', '100 × 300'], ['V₂', '120 cm³']], '100 × 300 ÷ 120', 'New pressure', 250, 'kPa', ['P₂ = 30 000 ÷ 120', '= 250 kPa']),
        ex('Lake', 'Bubble rising', 'A diver’s 10 cm³ bubble at 300 kPa rises to the surface (100 kPa). What is its new volume?', { bg: 'lake', items: [['circle', 0.5, 0.8, 6, '#bfdbfe'], ['circle', 0.5, 0.6, 10, '#bfdbfe'], ['person', 0.3, 0.9, 0.9, { shirt: '#0ea5e9' }]] }, [['P₁V₁', '300 × 10'], ['P₂', '100 kPa']], '300 × 10 ÷ 100', 'New volume', 30, 'cm³', ['V₂ = 3 000 ÷ 100', '= 30 cm³ (divers must breathe out as they rise)']),
      ],
    },
  });

  /* ---------- S4–S6 ---------- */
  Q({
    id: 'stopping-distance', subject: 'physics', topic: 'Motion · Road safety', year: 'S4', keywords: 'stopping distance thinking braking reaction time speed road safety',
    title: 'Stopping distance',
    formula: `${v('d')} = ${v('vv', 'v')}${v('tr', 't<sub>r</sub>')} + ${frac(v('vv', 'v') + '²', '2' + v('a'))}`,
    summary: 'Stopping distance = thinking distance (before you react) + braking distance. Braking distance grows with the square of speed, so double the speed means four times the braking distance.',
    vars: [{ sym: 'd', name: 'Stopping distance', unit: 'm' }, { sym: 'v', v: 'vv', name: 'Speed', unit: 'm/s' }, { sym: 'tr', name: 'Reaction time', unit: 's' }, { sym: 'a', name: 'Braking deceleration', unit: 'm/s²' }],
    params: [{ id: 'k', sym: 'v', label: 'Speed', min: 10, max: 120, step: 5, value: 50, unit: 'km/h' }, { id: 'tr', sym: 'tr', label: 'Reaction time', min: 0.5, max: 3, step: 0.1, value: 1, unit: 's', display: (q) => f(q) + ' s' + (q >= 2 ? ' (distracted / tired)' : '') }, { id: 'a', sym: 'a', label: 'Braking (road)', min: 2, max: 8, step: 0.5, value: 7, unit: 'm/s²', display: (q) => q + ' m/s²' + (q <= 3 ? ' (wet / gravel)' : q >= 7 ? ' (dry tarmac)' : '') }],
    x: 'k', y: (p) => (p.k / 3.6) * p.tr + (p.k / 3.6) ** 2 / (2 * p.a), yLabel: 'stopping distance (m)', yUnit: 'm',
    calc: (p) => { const s = p.k / 3.6, th = s * p.tr, br = (s * s) / (2 * p.a); return { res: [['Stopping distance', th + br, 'm'], ['Thinking distance', th, 'm'], ['Braking distance', br, 'm']], steps: [`v = ${p.k} ÷ 3.6 = ${f(s)} m/s`, `thinking = ${f(s)} × ${f(p.tr)} = ${f(th)} m`, `braking = ${f(s)}² ÷ (2 × ${p.a}) = ${f(br)} m`, `total = <b>${f(th + br)} m</b>`] }; },
    art(ctx, W, H, p, t) {
      K.bg(ctx, W, H, { gy: 0.6 }); ctx.fillStyle = '#4b5563'; ctx.fillRect(0, H * 0.62, W, H * 0.22);
      const s = p.k / 3.6, th = s * p.tr, br = (s * s) / (2 * p.a), tot = th + br, sc = (W - 60) / 140;
      ctx.fillStyle = 'rgba(250,204,21,.6)'; ctx.fillRect(30, H * 0.86, th * sc, 8); ctx.fillStyle = 'rgba(239,68,68,.7)'; ctx.fillRect(30 + th * sc, H * 0.86, br * sc, 8);
      const k = (t * 0.4) % 1.3, pos = Math.min(1, k) * tot; K.bus(ctx, 30 + pos * sc, H * 0.8, 0.6, '#2563eb', t);
      K.person(ctx, Math.min(W - 15, 30 + 140 * sc * 0.55), H * 0.8, 0.5, { shirt: '#f97316' }); K.pill(ctx, f(tot, 3) + ' m', W / 2, H * 0.12, { size: 11, bg: tot > 140 * 0.55 ? '#fecaca' : '#bbf7d0' });
    },
    predict: { q: 'A driver doubles their speed from 40 km/h to 80 km/h. The braking distance becomes…', options: ['2 times longer', '4 times longer', 'the same'], answer: 1, why: 'Braking distance ∝ v². Doubling v makes it 2² = 4 times longer.' },
    practice() { const k = P([36, 54, 72, 90, 108]), tr = P([0.7, 1, 1.5, 2]), a = P([4, 5, 6, 8]), s = k / 3.6; return { q: `A car travels at ${k} km/h (${s} m/s). The driver’s reaction time is ${tr} s and the brakes decelerate at ${a} m/s². Find the total stopping distance.`, answer: s * tr + (s * s) / (2 * a), unit: 'm', solution: [`thinking = ${s} × ${tr} = ${f(s * tr)} m`, `braking = ${s}² ÷ ${2 * a} = ${f((s * s) / (2 * a))} m`, `total = ${f(s * tr + (s * s) / (2 * a))} m`] }; },
    learn: {
      words: 'Stop distance = speed × reaction time + speed² ÷ (2 × braking).', analogy: 'Running and suddenly stopping: you take a few steps before you even decide, then you skid.',
      why: 'It shows why speed limits near schools, keeping a safe distance and never using a phone while driving save lives.',
      used: [['School-zone speed limits', 'At 30 km/h a car stops in about 13 m; at 60 km/h it needs about 36 m, too far to avoid a child.'], ['Road safety campaigns', 'Campaigns use stopping distances to explain why speeding and drink-driving kill.'], ['Speed governors', 'Some countries fit speed governors in buses and lorries to keep stopping distances short.']],
      steps: ['Change km/h to m/s (÷ 3.6).', 'Thinking distance = v × reaction time.', 'Braking distance = v² ÷ (2a).', 'Add them.'], mistakes: ['Using km/h in the formula.', 'Forgetting the thinking distance.'],
      ex: [
        ex('School road', 'Driving past a school', 'A car at 36 km/h (10 m/s), reaction 1 s, braking 5 m/s².', { bg: 'out', items: [['road', 0.76], ['bus', 0.3, 0.8, 0.8, { color: '#2563eb', move: 0.05 }], ['person', 0.8, 0.8, 0.8, { shirt: '#f97316' }], ['house', 0.85, 0.6, 1.1]] }, [['v', '10 m/s'], ['tr', '1 s'], ['a', '5 m/s²']], '10 × 1 + 10² ÷ 10', 'Stopping distance', 20, 'm', ['thinking 10 m', 'braking 100 ÷ 10 = 10 m', 'total 20 m']),
        ex('Highway', 'At 72 km/h', 'A moto at 72 km/h (20 m/s), reaction 1 s, braking 5 m/s².', { bg: 'out', items: [['road', 0.76], ['moto', 0.3, 0.82, 1, { move: 0.1 }]] }, [['v', '20 m/s'], ['tr', '1 s'], ['a', '5 m/s²']], '20 × 1 + 20² ÷ 10', 'Stopping distance', 60, 'm', ['thinking 20 m', 'braking 400 ÷ 10 = 40 m', 'total 60 m']),
        ex('Phone use', 'Distracted driver', 'A driver on a phone at 20 m/s has a reaction time of 2.5 s (braking 5 m/s²).', { bg: 'out', items: [['road', 0.76], ['bus', 0.35, 0.8, 0.8, { color: '#dc2626' }], ['phone', 0.7, 0.4, 1]] }, [['v', '20 m/s'], ['tr', '2.5 s'], ['a', '5 m/s²']], '20 × 2.5 + 40', 'Stopping distance', 90, 'm', ['thinking 50 m', 'braking 40 m', 'total 90 m (30 m more!)']),
      ],
    },
  });

  Q({
    id: 'calorimetry', subject: 'chemistry', topic: 'Energetics · Calorimetry', year: 'S5', keywords: 'enthalpy calorimetry heat of combustion fuel energy mcΔT kJ per mol',
    title: 'Energy from a fuel (calorimetry)',
    formula: `${v('Q')} = ${v('m')} ${v('c')} Δ${v('T')} ,&nbsp; energy per gram = ${frac(v('Q'), v('mf', 'mass of fuel burned'))}`,
    summary: 'Burn a fuel under a can of water and measure how much the water warms. The heat the water gains tells you how much energy the fuel released.',
    vars: [{ sym: 'Q', name: 'Heat gained by the water', unit: 'kJ' }, { sym: 'm', name: 'Mass of water', unit: 'g' }, { sym: 'c', name: '4.18 J/g°C for water', unit: '' }, { sym: 'ΔT', v: 'T', name: 'Temperature rise', unit: '°C' }, { sym: 'fuel', v: 'mf', name: 'Mass of fuel burned', unit: 'g' }],
    params: [{ id: 'm', sym: 'm', label: 'Water', min: 50, max: 500, step: 10, value: 200, unit: 'g' }, { id: 'T', sym: 'ΔT', label: 'Temperature rise', min: 2, max: 60, step: 1, value: 30, unit: '°C' }, { id: 'mf', label: 'Fuel burned', min: 0.2, max: 5, step: 0.1, value: 1, unit: 'g' }],
    x: 'T', y: (p) => (p.m * 4.18 * p.T) / 1000 / p.mf, yLabel: 'energy (kJ per g)', yUnit: 'kJ/g',
    calc: (p) => { const Q = (p.m * 4.18 * p.T) / 1000; return { res: [['Heat to water', Q, 'kJ'], ['Energy per gram of fuel', Q / p.mf, 'kJ/g']], steps: [`Q = ${p.m} × 4.18 × ${p.T} = ${f(p.m * 4.18 * p.T)} J = <b>${f(Q)} kJ</b>`, `per gram = ${f(Q)} ÷ ${f(p.mf)} = <b>${f(Q / p.mf)} kJ/g</b>`, '!Real fuels give more: heat escapes to the air, so the experiment underestimates.'] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#fff7ed'); const cx = W / 2; K.rr(ctx, cx - 45, H * 0.2, 90, H * 0.35, 6, '#cbd5e1', '#64748b'); ctx.fillStyle = `rgba(${59 + p.T * 3},${130 - p.T},${246 - p.T * 3},.6)`; ctx.fillRect(cx - 42, H * 0.25, 84, H * 0.28);
      K.rr(ctx, cx - 15, H * 0.75, 30, H * 0.12, 4, '#fde68a'); K.flame(ctx, cx, H * 0.74, 1.6, t);
      K.rr(ctx, cx + 30, H * 0.05, 6, H * 0.4, 3, '#fff', '#64748b'); K.rr(ctx, cx + 31, H * 0.45 - (p.T / 60) * H * 0.35, 4, (p.T / 60) * H * 0.35, 2, '#ef4444', null);
      K.pill(ctx, '+' + p.T + ' °C', cx, H * 0.95 - 6, { size: 11 });
    },
    predict: { q: 'The same fuel heats 100 g of water by 20 °C, or 200 g of water by…', options: ['10 °C', '20 °C', '40 °C'], answer: 0, why: 'Same energy, twice the water: ΔT halves to 10 °C.' },
    practice() { const m = R(5, 40, 1) * 10, T = R(5, 50, 1), mf = R(0.5, 3, 0.1); return { q: `Burning ${f(mf)} g of fuel heats ${m} g of water by ${T} °C (c = 4.18 J/g°C). How much energy per gram did the fuel release, in kJ/g?`, answer: (m * 4.18 * T) / 1000 / mf, unit: 'kJ/g', solution: [`Q = ${m} × 4.18 × ${T} = ${f(m * 4.18 * T)} J`, `= ${f((m * 4.18 * T) / 1000)} kJ`, `÷ ${f(mf)} = ${f((m * 4.18 * T) / 1000 / mf)} kJ/g`] }; },
    learn: {
      words: 'Energy = mass of water × 4.18 × temperature rise; divide by fuel burned.', analogy: 'Measuring how much a fire warms a pot of water tells you how good the firewood is.',
      why: 'It lets us compare fuels (charcoal, LPG, biogas, ethanol) and design efficient cookstoves.',
      used: [['Cookstove testing', 'Improved cookstoves are tested by timing how fast they boil water using less fuel.'], ['Food energy labels', 'Food energy (kcal) was first measured by burning food in a bomb calorimeter.'], ['Choosing fuels', 'Engineers compare energy per gram: LPG about 50 kJ/g, charcoal about 30 kJ/g, firewood about 15 kJ/g.']],
      steps: ['Find ΔT of the water.', 'Q = m × 4.18 × ΔT (in joules).', 'Divide by 1 000 for kJ.', 'Divide by the mass of fuel burned.'], mistakes: ['Using the mass of fuel instead of the mass of water in Q = mcΔT.'],
      ex: [
        ex('School lab', 'Burning ethanol', '0.5 g of ethanol heats 100 g of water by 25 °C.', { bg: 'lab', items: [['box', 0.4, 0.3, 0.15, 0.2, '#cbd5e1', 'can'], ['flame', 0.47, 0.7], ['person', 0.8, 0.78, 1, { shirt: '#ffffff' }]] }, [['Water', '100 g'], ['ΔT', '25 °C'], ['Fuel', '0.5 g']], '100 × 4.18 × 25 ÷ 1 000 ÷ 0.5', 'Energy per gram', 20.9, 'kJ/g', ['Q = 10 450 J = 10.45 kJ', '÷ 0.5', '= 20.9 kJ/g']),
        ex('Home', 'Testing charcoal', '5 g of charcoal heats 1 000 g of water by 20 °C.', { bg: 'room', items: [['box', 0.35, 0.45, 0.25, 0.2, '#6b7280', 'pot', { fg: '#fff' }], ['flame', 0.47, 0.75]] }, [['Water', '1 000 g'], ['ΔT', '20 °C'], ['Fuel', '5 g']], '1 000 × 4.18 × 20 ÷ 1 000 ÷ 5', 'Energy per gram', 16.72, 'kJ/g', ['Q = 83.6 kJ', '÷ 5', '= 16.7 kJ/g (lots lost to the air)']),
        ex('Kitchen', 'Biogas burner', 'A biogas flame heats 2 000 g of water by 50 °C.', { bg: 'room', items: [['box', 0.35, 0.45, 0.25, 0.2, '#6b7280', 'pot', { fg: '#fff' }], ['flame', 0.47, 0.75], ['person', 0.8, 0.78, 1, { shirt: '#f97316' }]] }, [['Water', '2 000 g'], ['ΔT', '50 °C']], '2 000 × 4.18 × 50 ÷ 1 000', 'Heat to water', 418, 'kJ', ['Q = 2 000 × 4.18 × 50', '= 418 000 J', '= 418 kJ']),
      ],
    },
  });

  Q({
    id: 'escape-velocity', subject: 'physics', topic: 'Gravitation · Space', year: 'S6', keywords: 'escape velocity rocket planet gravity space satellite',
    title: 'Escape velocity',
    formula: `${v('ve', 'v<sub>e</sub>')} = √(${frac('2' + v('G') + v('M'), v('r'))})`,
    summary: 'The minimum speed something needs to escape a planet’s gravity without further push. Bigger, more compact planets need higher speeds.',
    vars: [{ sym: 've', name: 'Escape velocity', unit: 'km/s' }, { sym: 'G', name: '6.67×10⁻¹¹ N m²/kg²', unit: '' }, { sym: 'M', name: 'Mass of the planet', unit: 'Earth masses' }, { sym: 'r', name: 'Radius of the planet', unit: 'Earth radii' }],
    params: [{ id: 'M', sym: 'M', label: 'Planet mass', min: 0.01, max: 320, step: 0.01, value: 1, unit: '× Earth', display: (q) => f(q, 3) + ' × Earth' + (q === 1 ? ' (Earth)' : q === 0.11 ? ' (Mars)' : '') }, { id: 'r', sym: 'r', label: 'Planet radius', min: 0.1, max: 12, step: 0.01, value: 1, unit: '× Earth' }],
    x: 'M', y: (p) => Math.sqrt((2 * 6.67e-11 * p.M * 5.97e24) / (p.r * 6.371e6)) / 1000, yLabel: 'escape velocity (km/s)', yUnit: 'km/s',
    calc: (p) => { const ve = Math.sqrt((2 * 6.67e-11 * p.M * 5.97e24) / (p.r * 6.371e6)); return { res: [['Escape velocity', ve / 1000, 'km/s'], ['In km/h', ve * 3.6, 'km/h']], steps: [`M = ${f(p.M, 3)} × 5.97×10²⁴ kg, r = ${f(p.r, 3)} × 6 371 km`, `vₑ = √(2GM ÷ r) = <b>${f(ve / 1000, 4)} km/s</b>`] }; },
    art(ctx, W, H, p, t) {
      ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 40; i++) { const r = U.seeded(i + 7); U.dot(ctx, r() * W, r() * H, 1, 'rgba(255,255,255,.6)'); }
      const pr = Math.min(W, H) * 0.12 * Math.min(2.2, Math.sqrt(p.r)), cx = W * 0.3, cy = H * 0.7; K.circle(ctx, cx, cy, pr, '#2563eb', '#60a5fa');
      const k = (t * 0.3) % 1, ang = -0.9; const rx = cx + Math.cos(ang) * (pr + k * W * 0.7), ry = cy + Math.sin(ang) * (pr + k * W * 0.7);
      K.poly(ctx, [[rx, ry - 8], [rx - 5, ry + 6], [rx + 5, ry + 6]], '#f8fafc'); K.flame(ctx, rx, ry + 14, 0.6, t);
      const ve = Math.sqrt((2 * 6.67e-11 * p.M * 5.97e24) / (p.r * 6.371e6)) / 1000; K.pill(ctx, f(ve, 3) + ' km/s', W * 0.7, H * 0.15, { size: 11 });
    },
    predict: { q: 'Mars has about 0.11 Earth masses and 0.53 Earth radii. Its escape velocity compared with Earth’s (11.2 km/s) is…', options: ['higher', 'lower (about 5 km/s)', 'the same'], answer: 1, why: 'vₑ ∝ √(M/r) = √(0.11/0.53) ≈ 0.46, so about 5.1 km/s.' },
    practice() { const M = P([0.012, 0.055, 0.11, 0.82, 1, 17, 95]), r = { 0.012: 0.27, 0.055: 0.38, 0.11: 0.53, 0.82: 0.95, 1: 1, 17: 3.9, 95: 9.4 }[M]; return { q: `A world has ${M} Earth masses and ${r} Earth radii. Using vₑ(Earth) = 11.2 km/s and vₑ ∝ √(M/r), find its escape velocity.`, answer: 11.2 * Math.sqrt(M / r), unit: 'km/s', tol: 0.02, solution: [`ratio = √(${M} ÷ ${r}) = ${f(Math.sqrt(M / r), 3)}`, `vₑ = 11.2 × ${f(Math.sqrt(M / r), 3)}`, `= ${f(11.2 * Math.sqrt(M / r))} km/s`] }; },
    learn: {
      words: 'Escape speed = √(2 × G × mass ÷ radius).', analogy: 'Throwing a ball up a hill so hard that it never rolls back.',
      why: 'Rocket engineers use it to plan missions; it also explains why small moons have no air and what a black hole is.',
      used: [['Space missions', 'Probes leaving Earth for Mars or Jupiter must reach about 11.2 km/s.'], ['Black holes', 'A black hole is so compact that its escape velocity is faster than light.'], ['Atmospheres', 'The Moon’s low escape velocity (2.4 km/s) lets gas molecules escape, so it has almost no air.']],
      steps: ['Write M in kg and r in metres.', 'Multiply 2 × G × M.', 'Divide by r and take the square root.'], mistakes: ['Using diameter instead of radius.', 'Forgetting to convert km to m.'],
      ex: [
        ex('Space', 'Leaving the Moon', 'The Moon: M = 7.35×10²² kg, r = 1.74×10⁶ m.', { bg: 'space', items: [['circle', 0.3, 0.7, 30, '#d1d5db'], ['pill', 0.65, 0.2, 'Moon']] }, [['M', '7.35×10²² kg'], ['r', '1.74×10⁶ m']], '√(2 × 6.67×10⁻¹¹ × 7.35×10²² ÷ 1.74×10⁶)', 'Escape velocity', Math.sqrt((2 * 6.67e-11 * 7.35e22) / 1.74e6) / 1000, 'km/s', ['2GM/r = 5.63×10⁶', '√ = 2 374 m/s', '≈ 2.37 km/s']),
        ex('Space', 'Leaving Earth', 'Earth: M = 5.97×10²⁴ kg, r = 6.37×10⁶ m.', { bg: 'space', items: [['circle', 0.3, 0.7, 34, '#2563eb'], ['pill', 0.65, 0.2, 'Earth']] }, [['M', '5.97×10²⁴ kg'], ['r', '6.37×10⁶ m']], '√(2GM ÷ r)', 'Escape velocity', Math.sqrt((2 * 6.67e-11 * 5.97e24) / 6.37e6) / 1000, 'km/s', ['2GM/r = 1.25×10⁸', '√ = 11 181 m/s', '≈ 11.2 km/s']),
        ex('Space', 'Leaving Jupiter', 'Jupiter: M = 1.90×10²⁷ kg, r = 6.99×10⁷ m.', { bg: 'space', items: [['circle', 0.3, 0.7, 44, '#d97706'], ['pill', 0.65, 0.2, 'Jupiter']] }, [['M', '1.90×10²⁷ kg'], ['r', '6.99×10⁷ m']], '√(2GM ÷ r)', 'Escape velocity', Math.sqrt((2 * 6.67e-11 * 1.9e27) / 6.99e7) / 1000, 'km/s', ['2GM/r = 3.63×10⁹', '√ ≈ 60 200 m/s', '≈ 60.2 km/s']),
      ],
    },
  });

  Q({
    id: 'knn-distance', subject: 'computing', topic: 'AI · Nearest neighbours', year: 'S6', keywords: 'euclidean distance nearest neighbour knn classification machine learning',
    title: 'Distance in AI (nearest neighbour)',
    formula: `${v('d')} = √((${v('x1', 'x₁')} − ${v('x2', 'x₂')})² + (${v('y1', 'y₁')} − ${v('y2', 'y₂')})²)`,
    summary: 'A nearest-neighbour AI classifies a new example by finding the most similar examples it has seen. “Similar” means close, measured by this distance formula.',
    vars: [{ sym: 'd', name: 'Distance between two examples', unit: '' }, { sym: 'x, y', v: 'x1', name: 'Two features of each example', unit: '' }],
    params: [{ id: 'x', sym: 'x', label: 'New fruit: weight', min: 0, max: 10, step: 0.5, value: 6, unit: '' }, { id: 'y', sym: 'y', label: 'New fruit: sweetness', min: 0, max: 10, step: 0.5, value: 4, unit: '' }],
    x: 'x', y: (p) => nearest(p).d, yLabel: 'distance to nearest', yUnit: '',
    calc: (p) => { const n = nearest(p); return { res: [['Nearest example', n.label, ''], ['Distance', n.d, ''], ['AI predicts', n.label, '']], steps: [`nearest point (${n.x}, ${n.y})`, `d = √((${p.x} − ${n.x})² + (${p.y} − ${n.y})²) = <b>${f(n.d, 3)}</b>`, `so the new fruit is classified as <b>${n.label}</b>`] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#f8fafc'); const X = (x) => 20 + (x / 10) * (W - 40), Y = (y) => H - 20 - (y / 10) * (H - 40), n = nearest(p);
      DATA.forEach((d) => K.circle(ctx, X(d[0]), Y(d[1]), 6, d[2] === 'mango' ? '#f59e0b' : '#16a34a', null));
      U.line(ctx, [[X(p.x), Y(p.y)], [X(n.x), Y(n.y)]], '#dc2626', 2, [4, 4]); K.circle(ctx, X(p.x), Y(p.y), 8 + Math.sin(t * 4), '#fff', '#dc2626', 3);
      K.pill(ctx, '→ ' + n.label, W / 2, 16, { size: 11 });
    },
    predict: { q: 'Point A is at (1, 1) and B at (4, 5). What is the distance between them?', options: ['5', '7', '25'], answer: 0, why: '√(3² + 4²) = √25 = 5.' },
    practice() { const a = R(0, 9, 1), b = R(0, 9, 1), c = R(0, 9, 1), d = R(0, 9, 1); return { q: `Find the distance between the points (${a}, ${b}) and (${c}, ${d}).`, answer: Math.hypot(a - c, b - d), unit: '', tol: 0.01, abs: 0.01, solution: [`d = √((${a} − ${c})² + (${b} − ${d})²)`, `= √(${(a - c) ** 2} + ${(b - d) ** 2})`, `= ${f(Math.hypot(a - c, b - d), 4)}`] }; },
    learn: {
      words: 'Distance = √(difference in x² + difference in y²). The closest known example decides the answer.', analogy: 'If a new student sits closest to the football players in the canteen, you might guess they play football too.',
      why: 'Distance-based AI recommends songs and products, recognises handwriting and finds similar medical cases.',
      used: [['Recommendation systems', 'Apps suggest songs or videos that are “close” to ones you already like.'], ['Handwriting recognition', 'Early systems compared a new digit with stored examples and picked the nearest.'], ['Crop and soil advice', 'Systems match a farmer’s soil test to the most similar fields with known best crops.']],
      steps: ['Subtract the x values and square.', 'Subtract the y values and square.', 'Add and take the square root.', 'Pick the label of the closest example.'], mistakes: ['Forgetting to square before adding.', 'Mixing features with very different scales.'],
      ex: [
        ex('Market', 'Mango or avocado?', 'A new fruit has features (6, 4). The nearest known fruit is an avocado at (6, 2). How far away is it?', { bg: 'plain', color: '#f0fdf4', items: [['circle', 0.3, 0.4, 10, '#f59e0b'], ['circle', 0.6, 0.6, 10, '#16a34a'], ['circle', 0.55, 0.45, 10, '#ffffff']] }, [['New', '(6, 4)'], ['Avocado', '(6, 2)']], '√(0² + 2²)', 'Distance', 2, '', ['d = √(0 + 4)', '= 2']),
        ex('Music app', 'Similar songs', 'Song A is (tempo 3, energy 7), song B is (6, 3). How far apart are they?', { bg: 'room', items: [['phone', 0.4, 0.5, 1.4, { screen: '#7c3aed' }], ['person', 0.75, 0.78, 1, { shirt: '#db2777', wave: true }]] }, [['A', '(3, 7)'], ['B', '(6, 3)']], '√(3² + 4²)', 'Distance', 5, '', ['d = √(9 + 16)', '= 5']),
        ex('Clinic', 'Similar patients', 'Patient X has (2, 3) and a stored case has (5, 7). Find the distance.', { bg: 'room', items: [['person', 0.3, 0.78, 1, { shirt: '#f8fafc' }], ['phone', 0.65, 0.5, 1.2]] }, [['X', '(2, 3)'], ['Case', '(5, 7)']], '√(3² + 4²)', 'Distance', 5, '', ['d = √(9 + 16)', '= 5']),
      ],
    },
  });
  const DATA = [[2, 8, 'mango'], [3, 7, 'mango'], [2.5, 9, 'mango'], [4, 8.5, 'mango'], [3.5, 6.5, 'mango'], [7, 2, 'avocado'], [8, 3, 'avocado'], [6, 2, 'avocado'], [7.5, 1, 'avocado'], [8.5, 2.5, 'avocado']];
  function nearest(p) { let b = null; DATA.forEach((d) => { const dd = Math.hypot(p.x - d[0], p.y - d[1]); if (!b || dd < b.d) b = { x: d[0], y: d[1], label: d[2], d: dd }; }); return b; }
})();
