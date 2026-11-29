/* CHP formulas added for Senior 4 to Senior 6 */
(function () {
  'use strict';
  const U = CHP.util, f = U.fmt;
  const v = (k, s) => `<span class="v" data-v="${k}">${s || k}</span>`;

  /* S4 · Quadratic formula */
  CHP.register({
    id: 'quadratic', subject: 'computing', topic: 'Mathematics · Quadratic functions', year: 'S4', keywords: 'quadratic parabola roots discriminant equation vertex',
    title: 'The quadratic formula',
    formula: `${v('x')} = <span class="frac"><span>−${v('b')} ± <span>√</span><span class="sqrt">${v('b')}<sup>2</sup> − 4${v('a')}${v('c')}</span></span><span>2${v('a')}</span></span>`,
    summary: 'The graph of y = ax² + bx + c is a parabola. Its roots, where it crosses the x-axis, come from one formula. The discriminant b² − 4ac tells you how many roots there are before you calculate them.',
    vars: [{ sym: 'x', name: 'Roots (where y = 0)', unit: '' }, { sym: 'a', name: 'Controls width and direction', unit: '' }, { sym: 'b', name: 'Shifts the parabola sideways', unit: '' }, { sym: 'c', name: 'Where it crosses the y-axis', unit: '' }],
    params: [
      { id: 'a', sym: 'a', label: 'a', min: -3, max: 3, step: 0.25, value: 1 },
      { id: 'b', sym: 'b', label: 'b', min: -8, max: 8, step: 0.5, value: -2 },
      { id: 'c', sym: 'c', label: 'c', min: -10, max: 10, step: 0.5, value: -3 },
    ],
    live(p) {
      if (p.a === 0) return { results: [['Type', 'Straight line', ''], ['Root', p.b ? -p.c / p.b : 'none', ''], ['', '', '']], steps: ['!With a = 0 there is no x² term, so the graph is a straight line, not a parabola.'] };
      const D = p.b * p.b - 4 * p.a * p.c, vx = -p.b / (2 * p.a), vy = p.a * vx * vx + p.b * vx + p.c;
      const roots = D > 0 ? [(-p.b - Math.sqrt(D)) / (2 * p.a), (-p.b + Math.sqrt(D)) / (2 * p.a)].sort((m, n) => m - n) : D === 0 ? [vx] : [];
      return {
        results: [['Discriminant', D, ''], ['Roots', roots.length ? roots.map((r) => f(r)).join(' and ') : 'No real roots', ''], ['Vertex', '(' + f(vx) + ', ' + f(vy) + ')', '']],
        steps: [`b² − 4ac = ${f(p.b)}² − 4 × ${f(p.a)} × ${f(p.c)} = <b>${f(D)}</b>`, D > 0 ? `x = (${f(-p.b)} ± √${f(D)}) ÷ ${f(2 * p.a)} = <b>${roots.map((r) => f(r)).join(' or ')}</b>` : D === 0 ? `x = ${f(-p.b)} ÷ ${f(2 * p.a)} = <b>${f(vx)}</b> (one repeated root)` : '!The discriminant is negative, so the parabola never touches the x-axis.', `!${D > 0 ? 'Positive discriminant: two roots.' : D === 0 ? 'Zero discriminant: the vertex just touches the axis.' : 'Negative discriminant: no real roots.'}`],
      };
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const pl = U.plot(ctx, C, { x: 40, y: 20, w: W - 60, h: H - 56 }, [-8, 8], [-15, 15], { xstep: 2, ystep: 5 });
      U.line(ctx, [[pl.X(-8), pl.Y(0)], [pl.X(8), pl.Y(0)]], C.muted, 1.5);
      U.line(ctx, [[pl.X(0), pl.Y(-15)], [pl.X(0), pl.Y(15)]], C.muted, 1.5);
      ctx.save(); ctx.beginPath(); ctx.rect(40, 20, W - 60, H - 56); ctx.clip();
      const pts = []; for (let i = 0; i <= 320; i++) { const x = -8 + (16 * i) / 320; pts.push([pl.X(x), pl.Y(p.a * x * x + p.b * x + p.c)]); }
      U.line(ctx, pts, C.accent, 3);
      ctx.restore();
      if (p.a !== 0) {
        const D = p.b * p.b - 4 * p.a * p.c, vx = -p.b / (2 * p.a), vy = p.a * vx * vx + p.b * vx + p.c;
        if (Math.abs(vx) <= 8 && Math.abs(vy) <= 15) { U.dot(ctx, pl.X(vx), pl.Y(vy), 5, C.ink); U.line(ctx, [[pl.X(vx), pl.Y(-15)], [pl.X(vx), pl.Y(15)]], C.line, 1, [4, 4]); U.text(ctx, 'vertex', pl.X(vx) + 6, pl.Y(vy) + (p.a > 0 ? 14 : -14), { color: C.ink, size: 11 }); }
        if (D >= 0) [(-p.b - Math.sqrt(D)) / (2 * p.a), (-p.b + Math.sqrt(D)) / (2 * p.a)].forEach((r) => { if (Math.abs(r) <= 8) { const pulse = 6 + Math.sin(t * 4) * 2; ctx.strokeStyle = C.good; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(pl.X(r), pl.Y(0), pulse, 0, 7); ctx.stroke(); } });
        U.text(ctx, D > 0 ? 'Two roots' : D === 0 ? 'One root' : 'No real roots', 50, 34, { color: D >= 0 ? C.good : C.bad, size: 13, weight: 700 });
      }
    },
    real: {
      place: 'Sport and engineering',
      title: 'When does the ball land?',
      text: [
        'A ball is thrown upwards at 12 m/s from a height of 2 m. Its height after t seconds is h = −4.9t² + 12t + 2. It lands when h = 0: a = −4.9, b = 12, c = 2.',
        't = (−12 − √(144 + 39.2)) ÷ (−9.8) ≈ 2.6 s. The other root is negative, a time before the throw, so we ignore it.',
        'Engineers use quadratics to design arches and bridges, and businesses use them to find the price that gives the most profit (the vertex).',
      ],
    },
    predict: { q: 'You change a from positive to negative. What happens to the parabola?', options: ['It opens downwards (∩ shape)', 'It moves to the left', 'It becomes a straight line'], answer: 0, why: 'A negative a flips the parabola so its vertex becomes the highest point, like the path of a thrown ball.' },
    practice() {
      const r1 = U.rand(-6, 6, 1), r2 = U.rand(-6, 6, 1), a = U.pick([1, 1, 2, -1]);
      const b = -a * (r1 + r2), c = a * r1 * r2, big = Math.max(r1, r2);
      const fmt = (k, sym) => (k === 0 ? '' : (k < 0 ? ' − ' : ' + ') + (Math.abs(k) === 1 && sym ? '' : Math.abs(k)) + sym);
      return { q: `Solve ${a === 1 ? '' : a === -1 ? '−' : a}x²${fmt(b, 'x')}${fmt(c, '')} = 0. Give the larger root.`, answer: big, unit: '', tol: 0, abs: 0.001, solution: [`a = ${a}, b = ${b}, c = ${c}`, `b² − 4ac = ${b * b - 4 * a * c}`, `x = (${-b} ± √${b * b - 4 * a * c}) ÷ ${2 * a}`, `x = ${Math.min(r1, r2)} or ${big}, so the larger root is ${big}`] };
    },
  });

  /* S5 · The derivative */
  const FNS = [
    { name: 'x²', f: (x) => x * x, d: (x) => 2 * x, rule: (x) => `2 × ${f(x)}` },
    { name: 'x³ ÷ 3', f: (x) => (x * x * x) / 3, d: (x) => x * x, rule: (x) => `${f(x)}²` },
    { name: 'sin x', f: (x) => Math.sin(x), d: (x) => Math.cos(x), rule: (x) => `cos ${f(x)}` },
  ];
  CHP.register({
    id: 'derivative', subject: 'computing', topic: 'Mathematics · Calculus', year: 'S5', keywords: 'derivative differentiation gradient tangent limit calculus slope rate of change',
    title: 'The derivative: slope at a point',
    formula: `${v('fp', 'f′(x)')} = lim<sub>${v('h')}→0</sub> <span class="frac"><span>${v('f', 'f(x + h)')} − ${v('f', 'f(x)')}</span><span>${v('h')}</span></span>`,
    summary: 'The slope of a curve keeps changing. Draw a line through two points on the curve and slide them closer together: the slope of that line settles on the exact slope at one point, the derivative.',
    vars: [{ sym: "f′(x)", v: 'fp', name: 'Derivative: exact slope at x', unit: '' }, { sym: 'f(x)', v: 'f', name: 'The function', unit: '' }, { sym: 'h', name: 'Gap between the two points', unit: '' }],
    params: [
      { id: 'k', label: 'Function', min: 0, max: 2, step: 1, value: 0, display: (x) => 'f(x) = ' + FNS[x].name },
      { id: 'x', sym: 'x', label: 'Point x', min: -2.5, max: 2.5, step: 0.1, value: 1 },
      { id: 'h', sym: 'h', label: 'Gap h', min: 0.01, max: 2, step: 0.01, value: 1.5 },
    ],
    live(p) {
      const F = FNS[p.k], sec = (F.f(p.x + p.h) - F.f(p.x)) / p.h, der = F.d(p.x);
      return {
        results: [['Secant slope', sec.toFixed(4), ''], ['Exact derivative', der.toFixed(4), ''], ['Difference', Math.abs(sec - der).toFixed(4), '']],
        steps: [`[f(${f(p.x + p.h)}) − f(${f(p.x)})] ÷ ${f(p.h)} = <b>${sec.toFixed(4)}</b>`, `Exact: f′(${f(p.x)}) = ${F.rule(p.x)} = <b>${der.toFixed(4)}</b>`, '!Drag the gap h towards 0 and watch the dashed secant turn into the solid tangent line.'],
      };
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const F = FNS[p.k];
      const yr = p.k === 2 ? [-1.6, 1.6] : p.k === 0 ? [-1, 10] : [-6, 6];
      const pl = U.plot(ctx, C, { x: 50, y: 20, w: W - 70, h: H - 56 }, [-3, 4.5], yr, { xstep: 1 });
      ctx.save(); ctx.beginPath(); ctx.rect(50, 20, W - 70, H - 56); ctx.clip();
      const pts = []; for (let i = 0; i <= 300; i++) { const x = -3 + (7.5 * i) / 300; pts.push([pl.X(x), pl.Y(F.f(x))]); }
      U.line(ctx, pts, C.muted, 2.5);
      const x0 = p.x, y0 = F.f(x0), x1 = p.x + p.h, y1 = F.f(x1), m = (y1 - y0) / (x1 - x0), d = F.d(x0);
      U.line(ctx, [[pl.X(-3), pl.Y(y0 + m * (-3 - x0))], [pl.X(4.5), pl.Y(y0 + m * (4.5 - x0))]], C.accent, 2, [6, 5]);
      U.line(ctx, [[pl.X(-3), pl.Y(y0 + d * (-3 - x0))], [pl.X(4.5), pl.Y(y0 + d * (4.5 - x0))]], C.ink, 2.5);
      U.line(ctx, [[pl.X(x0), pl.Y(y0)], [pl.X(x1), pl.Y(y0)], [pl.X(x1), pl.Y(y1)]], C.accent, 1.5);
      ctx.restore();
      U.dot(ctx, pl.X(x0), pl.Y(y0), 6, C.ink);
      U.dot(ctx, pl.X(x1), pl.Y(y1), 6, C.accent);
      U.text(ctx, 'h', (pl.X(x0) + pl.X(x1)) / 2, pl.Y(y0) + 12, { color: C.accent, size: 12, weight: 700, align: 'center' });
      U.text(ctx, 'dashed: secant (slope ' + m.toFixed(3) + ')   solid: tangent (slope ' + d.toFixed(3) + ')', W - 24, 32, { color: C.ink, size: 11.5, align: 'right' });
    },
    real: {
      place: 'Every moving vehicle',
      title: 'What a speedometer shows',
      text: [
        'If a bus’s distance from Kigali is s(t), its average speed over a trip is a secant slope: change in distance ÷ change in time. The speedometer shows the derivative s′(t), the speed at one instant.',
        'Doctors read the derivative of a growth chart to see whether a child is growing faster or slower than before. Economists talk about the rate of change of prices, which is a derivative too.',
        'In Senior 6 the same idea lets an AI model find which direction makes its errors smaller (gradient descent).',
      ],
    },
    predict: { q: 'For f(x) = x², what is the slope of the tangent at x = 0?', options: ['0', '1', '2'], answer: 0, why: 'f′(x) = 2x, so at x = 0 the slope is 0. The tangent is flat at the bottom of the parabola.' },
    practice() {
      const a = U.rand(1, 5, 1), n = U.pick([2, 3, 4]), x = U.rand(-3, 3, 1), d = a * n * Math.pow(x, n - 1);
      return { q: `Find the derivative of f(x) = ${a === 1 ? '' : a}x<sup>${n}</sup> at x = ${x}.`, answer: d, unit: '', tol: 0, abs: 0.001, solution: [`f′(x) = ${a} × ${n} × x^${n - 1} = ${a * n}x^${n - 1}`, `f′(${x}) = ${a * n} × (${x})^${n - 1}`, `= ${d}`], tip: 'Use the power rule: bring the power down and reduce it by one.' };
    },
  });

  /* S6 · Photoelectric effect */
  const METALS = [['Caesium', 2.1], ['Potassium', 2.3], ['Sodium', 2.28], ['Calcium', 2.9], ['Zinc', 4.3], ['Copper', 4.7]];
  const wlColor = (nm) => {
    if (nm < 380) return '#7c3aed';
    const stops = [[380, [120, 0, 200]], [440, [40, 60, 255]], [490, [0, 200, 255]], [530, [40, 220, 60]], [580, [255, 230, 0]], [620, [255, 120, 0]], [700, [220, 0, 0]]];
    for (let i = 1; i < stops.length; i++) if (nm <= stops[i][0]) { const [a, ca] = stops[i - 1], [b, cb] = stops[i], k = (nm - a) / (b - a); return 'rgb(' + ca.map((c, j) => Math.round(c + (cb[j] - c) * k)).join(',') + ')'; }
    return '#b91c1c';
  };
  CHP.register({
    id: 'photoelectric', subject: 'physics', topic: 'Modern physics · Quantum', year: 'S6', keywords: 'photoelectric photon work function planck frequency wavelength electron quantum',
    title: 'The photoelectric effect',
    formula: `${v('KE', 'KE<sub>max</sub>')} = ${v('h')}${v('f')} − ${v('phi', 'φ')}`,
    summary: 'Light arrives in packets called photons, each with energy hf. A photon can knock an electron out of a metal only if its energy beats the metal’s work function φ. Brighter light means more photons, not stronger ones.',
    vars: [{ sym: 'KEmax', v: 'KE', name: 'Largest kinetic energy of an escaping electron', unit: 'eV' }, { sym: 'h', name: 'Planck constant, 6.63 × 10⁻³⁴', unit: 'J·s' }, { sym: 'f', name: 'Frequency of the light (f = c ÷ λ)', unit: 'Hz' }, { sym: 'φ', v: 'phi', name: 'Work function of the metal', unit: 'eV' }],
    params: [
      { id: 'wl', label: 'Wavelength of light', min: 200, max: 700, step: 5, value: 400, unit: 'nm' },
      { id: 'k', label: 'Metal', min: 0, max: 5, step: 1, value: 0, display: (x) => METALS[x][0] + ' (φ = ' + METALS[x][1] + ' eV)' },
      { id: 'I', label: 'Brightness', min: 1, max: 10, step: 1, value: 5 },
    ],
    live(p) {
      const E = 1240 / p.wl, phi = METALS[p.k][1], KE = E - phi, fq = 3e8 / (p.wl * 1e-9);
      return {
        results: [['Photon energy hf', E.toFixed(2), 'eV'], ['KEmax', KE > 0 ? KE.toFixed(2) : 'No electrons', KE > 0 ? 'eV' : ''], ['Longest wavelength that works', (1240 / phi).toFixed(0), 'nm']],
        steps: [`f = c ÷ λ = 3 × 10⁸ ÷ ${p.wl} × 10⁻⁹ = ${f(fq)} Hz`, `hf = 6.63 × 10⁻³⁴ × ${f(fq)} = ${f(6.63e-34 * fq)} J = <b>${E.toFixed(2)} eV</b>`, KE > 0 ? `KEmax = ${E.toFixed(2)} − ${phi} = <b>${KE.toFixed(2)} eV</b>` : `!${E.toFixed(2)} eV is less than φ = ${phi} eV, so no electrons escape however bright the light.`, '!Shortcut: photon energy in eV ≈ 1240 ÷ wavelength in nm.'],
      };
    },
    init(s) { s.ph = []; s.el = []; },
    draw(ctx, W, H, p, s, t, dt, C) {
      const E = 1240 / p.wl, phi = METALS[p.k][1], KE = E - phi, col = wlColor(p.wl);
      const lx = 50, ly = 50, mx = W * 0.5, my = H * 0.72;
      // lamp
      ctx.fillStyle = C.ink; ctx.fillRect(lx - 24, ly - 18, 48, 36);
      U.text(ctx, p.wl < 380 ? 'UV' : 'light', lx, ly, { color: C.card, size: 11, weight: 700, align: 'center' });
      // metal plate
      ctx.fillStyle = U.mix('#9ca3af', '#b45309', p.k / 5); ctx.fillRect(mx - 120, my, 240, 22);
      U.text(ctx, METALS[p.k][0] + ' plate · φ = ' + phi + ' eV', mx, my + 38, { color: C.ink, size: 12, weight: 600, align: 'center' });
      // photons
      if (dt > 0 && Math.random() < p.I * dt * 3) s.ph.push({ k: 0, x: mx - 100 + Math.random() * 200 });
      s.ph.forEach((q) => (q.k += dt * 1.6));
      s.ph = s.ph.filter((q) => {
        if (q.k >= 1) { if (KE > 0) s.el.push({ x: q.x, y: my, vx: (Math.random() - 0.5) * 60, vy: -40 - Math.sqrt(KE) * 70 }); return false; }
        const x = U.lerp(lx + 20, q.x, q.k), y = U.lerp(ly + 10, my, q.k);
        ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
        for (let i = 0; i <= 10; i++) { const kk = i / 10, ax = x - 14 * kk * ((q.x - lx) / 300), ay = y - 14 * kk + Math.sin(kk * 12 + t * 20) * 3; i ? ctx.lineTo(ax, ay) : ctx.moveTo(ax, ay); }
        ctx.stroke();
        return true;
      });
      s.el.forEach((e) => { e.x += e.vx * dt; e.y += e.vy * dt; U.dot(ctx, e.x, e.y, 4, C.comp); });
      s.el = s.el.filter((e) => e.y > -10);
      // energy bar
      const bx = W - 150, bt = 40, bh = H - 110, sc = bh / 6.5;
      U.line(ctx, [[bx, bt + bh], [bx + 100, bt + bh]], C.muted, 1);
      ctx.fillStyle = U.alpha(col, 0.8); ctx.fillRect(bx, bt + bh - Math.min(E, 6.5) * sc, 40, Math.min(E, 6.5) * sc);
      ctx.fillStyle = C.line; ctx.fillRect(bx + 54, bt + bh - phi * sc, 40, phi * sc);
      U.text(ctx, 'hf', bx + 20, bt + bh + 14, { color: C.ink, size: 11, align: 'center' });
      U.text(ctx, 'φ', bx + 74, bt + bh + 14, { color: C.ink, size: 11, align: 'center' });
      U.line(ctx, [[bx - 6, bt + bh - phi * sc], [bx + 100, bt + bh - phi * sc]], C.ink, 1.5, [4, 3]);
      U.text(ctx, KE > 0 ? 'electrons escape' : 'not enough energy', bx + 50, bt - 12, { color: KE > 0 ? C.good : C.bad, size: 12, weight: 700, align: 'center' });
    },
    real: {
      place: 'Sensors and solar energy',
      title: 'Light sensors, cameras and the idea behind solar cells',
      text: [
        'Automatic street lights, phone cameras and the light meters in labs use the fact that light releases electrons in certain materials. Solar panels rely on a closely related effect inside silicon.',
        'Red light (about 700 nm) has photons of only 1.8 eV. That is not enough to free electrons from zinc (4.3 eV), however bright the lamp. Ultraviolet at 250 nm (5 eV) does free them.',
        'This experiment convinced scientists that light behaves as particles as well as waves, and earned Albert Einstein the Nobel Prize in 1921.',
      ],
      preset: { wl: 250, k: 4, I: 6 },
    },
    predict: { q: 'Red light shines on zinc and no electrons come out. You make the red light much brighter. What happens?', options: ['Electrons start to come out', 'Still no electrons come out', 'The electrons come out faster'], answer: 1, why: 'Brightness changes the number of photons, not the energy of each photon. Each red photon still has less energy than zinc’s work function.' },
    practice() {
      const wl = U.rand(200, 450, 10), [n, phi] = U.pick(METALS.filter((m) => 1240 / wl > m[1] + 0.2)) || METALS[0], KE = 1240 / wl - phi;
      return { q: `Light of wavelength ${wl} nm falls on ${n.toLowerCase()} (work function ${phi} eV). What is the maximum kinetic energy of the emitted electrons in eV? (use E = 1240 ÷ λ)`, answer: KE, unit: 'eV', tol: 0.02, abs: 0.02, solution: [`E = 1240 ÷ ${wl} = ${(1240 / wl).toFixed(3)} eV`, `KEmax = ${(1240 / wl).toFixed(3)} − ${phi}`, `= ${KE.toFixed(3)} eV`] };
    },
  });

  /* S6 · Integration as area */
  CHP.register({
    id: 'integration', subject: 'computing', topic: 'Mathematics · Calculus', year: 'S6', keywords: 'integration integral area under curve riemann sum calculus antiderivative',
    title: 'Integration: area under a curve',
    formula: `∫<sub>0</sub><sup>${v('b')}</sup> ${v('f', 'f(x)')} dx ≈ Σ ${v('f', 'f(x<sub>i</sub>)')} Δ${v('x')}`,
    summary: 'To find the area under a curve, fill it with thin rectangles and add them up. As the rectangles get thinner, the total approaches the exact value given by integration.',
    vars: [{ sym: '∫', v: 'int', name: 'Exact area (the integral)', unit: '' }, { sym: 'f(x)', v: 'f', name: 'Height of the curve: here f(x) = x²', unit: '' }, { sym: 'Δx', v: 'x', name: 'Width of each rectangle = b ÷ n', unit: '' }, { sym: 'b', name: 'Upper limit', unit: '' }],
    params: [
      { id: 'n', sym: 'n', label: 'Number of rectangles', min: 1, max: 60, step: 1, value: 6 },
      { id: 'b', sym: 'b', label: 'Upper limit', min: 1, max: 4, step: 0.25, value: 3 },
    ],
    live(p) {
      const dx = p.b / p.n;
      let sum = 0; for (let i = 0; i < p.n; i++) { const x = (i + 0.5) * dx; sum += x * x * dx; }
      const exact = (p.b ** 3) / 3;
      return {
        results: [['Rectangle total', sum.toFixed(4), ''], ['Exact integral', exact.toFixed(4), ''], ['Error', (Math.abs(sum - exact) / exact * 100).toFixed(3), '%']],
        steps: [`Δx = ${f(p.b)} ÷ ${p.n} = ${f(dx, 4)}; heights taken at the middle of each strip`, `Sum of ${p.n} rectangles = <b>${sum.toFixed(4)}</b>`, `Exact: ∫₀^${f(p.b)} x² dx = [x³ ÷ 3]₀^${f(p.b)} = ${f(p.b)}³ ÷ 3 = <b>${exact.toFixed(4)}</b>`],
      };
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const pl = U.plot(ctx, C, { x: 50, y: 20, w: W - 70, h: H - 56 }, [0, 4.2], [0, 17], { xstep: 1, ystep: 4 });
      const dx = p.b / p.n;
      for (let i = 0; i < p.n; i++) {
        const x = i * dx, hgt = (x + dx / 2) ** 2;
        ctx.fillStyle = U.alpha(C.accent, i % 2 ? 0.4 : 0.28); ctx.fillRect(pl.X(x), pl.Y(hgt), pl.X(x + dx) - pl.X(x), pl.Y(0) - pl.Y(hgt));
        ctx.strokeStyle = C.accent; ctx.lineWidth = 1; ctx.strokeRect(pl.X(x), pl.Y(hgt), pl.X(x + dx) - pl.X(x), pl.Y(0) - pl.Y(hgt));
      }
      const pts = []; for (let i = 0; i <= 200; i++) { const x = (4.2 * i) / 200; pts.push([pl.X(x), pl.Y(Math.min(17.5, x * x))]); }
      U.line(ctx, pts, C.ink, 2.5);
      U.line(ctx, [[pl.X(p.b), pl.Y(0)], [pl.X(p.b), pl.Y(p.b * p.b)]], C.ink, 1.5, [4, 3]);
      U.text(ctx, 'b = ' + f(p.b), pl.X(p.b), pl.Y(0) - 12, { color: C.ink, size: 11.5, weight: 600, align: 'center' });
      U.text(ctx, 'f(x) = x²', pl.X(3.7), pl.Y(15), { color: C.ink, size: 12, weight: 700, align: 'right' });
    },
    real: {
      place: 'Transport and water management',
      title: 'Distance from a speed graph, volume from a flow rate',
      text: [
        'The area under a speed-time graph is the distance travelled, as you saw in Senior 2. When speed changes smoothly, integration gives the exact distance.',
        'Water engineers measure how fast a river flows into a reservoir at different times. Integrating the flow rate over a day gives the total volume of water collected.',
        'Doctors integrate a medicine’s concentration in the blood over time to compare how much of a dose the body really receives.',
      ],
      preset: { n: 40, b: 3 },
    },
    predict: { q: 'You double the number of rectangles. What happens to the error?', options: ['It gets bigger', 'It gets smaller', 'It stays the same'], answer: 1, why: 'Thinner rectangles follow the curve more closely, so the gaps and overlaps shrink. With midpoint heights the error drops to about a quarter each time n doubles.' },
    practice() {
      const k = U.rand(1, 6, 1), b = U.rand(1, 5, 1), n = U.pick([1, 2, 3]), exact = (k * b ** (n + 1)) / (n + 1);
      return { q: `Evaluate ∫ from 0 to ${b} of ${k === 1 ? '' : k}x${n === 1 ? '' : '<sup>' + n + '</sup>'} dx.`, answer: exact, unit: '', tol: 0.005, abs: 0.01, solution: [`∫ ${k}x^${n} dx = ${k}x^${n + 1} ÷ ${n + 1}`, `= ${k} × ${b}^${n + 1} ÷ ${n + 1} − 0`, `= ${f(exact, 5)}`] };
    },
  });
})();
