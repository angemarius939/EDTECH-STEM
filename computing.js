/* CHP Computing, AI & Mathematics modules */
(function () {
  'use strict';
  const U = CHP.util, f = U.fmt;
  const v = (k, s) => `<span class="v" data-v="${k}">${s || k}</span>`;

  /* 1. Gradient descent */
  const J = (x) => (x - 3) ** 2 + 1, dJ = (x) => 2 * (x - 3);
  function gdRestart(s, p) { s.th = p.x0; s.hist = [p.x0]; s.clock = 0; }
  CHP.register({
    id: 'gradient-descent', subject: 'computing', topic: 'Artificial intelligence · Optimisation', level: 'S6 / University', keywords: 'machine learning learning rate loss training neural network',
    title: 'Gradient descent: how AI learns',
    formula: `${v('th', 'θ')}<sub>new</sub> = ${v('th', 'θ')} − ${v('a', 'α')} · <span class="frac"><span>d${v('J')}</span><span>d${v('th', 'θ')}</span></span>`,
    summary: 'An AI model learns by measuring its error J and taking small steps downhill. The learning rate α sets the step size: too small is slow, too big overshoots and can blow up.',
    vars: [
      { sym: 'θ', v: 'th', name: 'Model parameter being learned', unit: '' }, { sym: 'α', v: 'a', name: 'Learning rate (step size)', unit: '' },
      { sym: 'J', name: 'Error (loss). Here J = (θ − 3)² + 1', unit: '' }, { sym: 'dJ/dθ', v: 'J', name: 'Slope of the error curve', unit: '' },
    ],
    params: [
      { id: 'a', sym: 'α', label: 'Learning rate', min: 0.02, max: 1.1, step: 0.01, value: 0.15 },
      { id: 'x0', sym: 'θ₀', label: 'Starting guess', min: -5, max: 11, step: 0.5, value: -4 },
    ],
    actions: [{ label: 'Restart learning', run: (s, p) => gdRestart(s, p) }],
    live(p) {
      const g = dJ(p.x0), x1 = p.x0 - p.a * g;
      const regime = p.a < 0.5 ? 'Slides smoothly to the minimum' : p.a === 0.5 ? 'Lands on the minimum in one step' : p.a < 1 ? 'Zig-zags but still settles' : p.a === 1 ? 'Bounces back and forth forever' : 'Overshoots more each step and diverges';
      return {
        results: [['First step lands at', x1, ''], ['Best θ', '3', ''], ['Behaviour', regime, '']],
        steps: [`Slope at θ₀: dJ/dθ = 2(${f(p.x0)} − 3) = ${f(g)}`, `θ₁ = ${f(p.x0)} − ${f(p.a)} × ${f(g)} = <b>${f(x1)}</b>`, '!For this error curve, any α between 0 and 1 eventually reaches θ = 3. Real AI models have millions of θ values and use the same rule on each.'],
      };
    },
    init(s, p) { gdRestart(s, p); },
    onParam(s, p) { gdRestart(s, p); },
    draw(ctx, W, H, p, s, t, dt, C) {
      s.clock += dt;
      if (s.clock > 0.55 && s.hist.length < 40 && Math.abs(s.th) < 1e4) { s.clock = 0; s.th = s.th - p.a * dJ(s.th); s.hist.push(s.th); }
      const xr = [-6, 12], yr = [0, 85];
      const pl = U.plot(ctx, C, { x: 50, y: 26, w: W - 70, h: H - 76 }, xr, yr, { xlabel: 'θ (model parameter)', ylabel: 'error J', xstep: 2, ystep: 20 });
      const pts = []; for (let i = 0; i <= 200; i++) { const x = xr[0] + ((xr[1] - xr[0]) * i) / 200; pts.push([pl.X(x), pl.Y(J(x))]); }
      ctx.save(); ctx.beginPath(); ctx.rect(50, 26, W - 70, H - 76); ctx.clip();
      U.line(ctx, pts, C.muted, 2.5);
      const vis = s.hist.filter((x) => x >= xr[0] && x <= xr[1] && J(x) <= yr[1]);
      for (let i = 1; i < s.hist.length; i++) {
        const a = s.hist[i - 1], b = s.hist[i];
        if (Math.abs(a) > 100 || Math.abs(b) > 100) break;
        U.arrow(ctx, pl.X(a), pl.Y(J(a)), pl.X(b), pl.Y(J(b)), U.alpha(C.accent, 0.35 + (0.65 * i) / s.hist.length), 1.8);
      }
      vis.forEach((x, i) => U.dot(ctx, pl.X(x), pl.Y(J(x)), i === vis.length - 1 ? 7 : 4, C.accent));
      const cx = s.th;
      if (Math.abs(cx) < 100) {
        const m = dJ(cx);
        U.line(ctx, [[pl.X(cx - 2), pl.Y(J(cx) - 2 * m)], [pl.X(cx + 2), pl.Y(J(cx) + 2 * m)]], C.ink, 1.5, [4, 3]);
      }
      ctx.restore();
      const diverged = Math.abs(s.th) > 40;
      U.text(ctx, 'step ' + (s.hist.length - 1) + ' · θ = ' + (diverged ? 'too large to show' : s.th.toFixed(3)) + ' · J = ' + (diverged ? '∞' : J(s.th).toFixed(3)), 58, 40, { color: diverged ? C.bad : C.ink, size: 12.5, weight: 600 });
      U.line(ctx, [[pl.X(3), pl.Y(0)], [pl.X(3), pl.Y(1)]], C.good, 3);
      U.text(ctx, 'minimum', pl.X(3), pl.Y(0) - 14, { color: C.good, size: 11, align: 'center' });
    },
    real: {
      place: 'AI tools used in Rwanda',
      title: 'Teaching a model to spot crop disease',
      text: [
        'Researchers build apps that look at a photo of a cassava or bean leaf and say whether it is diseased. The model starts with random parameters and makes many mistakes.',
        'After each batch of labelled photos, it calculates its error and moves every parameter a small step downhill using this exact rule. After thousands of steps, the error is low enough to help farmers.',
        'Engineers spend a lot of time choosing α: too small and training takes days, too large and the model never settles.',
      ],
      preset: { a: 0.05, x0: -4 },
    },
    predict: {
      q: 'Set the learning rate to 1.05. What do you expect to happen?',
      options: ['It reaches the minimum faster', 'It moves very slowly', 'Each step overshoots further and the error grows'],
      answer: 2,
      why: 'For this curve, each step multiplies the distance from the minimum by (1 − 2α). With α = 1.05 that factor is −1.1, so the distance grows by 10 % every step and the learning diverges.',
    },
    practice() {
      const x = U.rand(-4, 10, 0.5), a = U.pick([0.05, 0.1, 0.2, 0.25, 0.3, 0.4]), x1 = x - a * 2 * (x - 3);
      return { q: `The error is J(θ) = (θ − 3)² + 1, so dJ/dθ = 2(θ − 3). Starting at θ = ${x} with learning rate α = ${a}, what is θ after one step?`, answer: x1, unit: '', tol: 0.005, abs: 0.01, solution: [`dJ/dθ = 2(${x} − 3) = ${2 * (x - 3)}`, `θ_new = ${x} − ${a} × ${2 * (x - 3)}`, `= ${+x1.toFixed(4)}`] };
    },
  });

  /* 2. Linear regression */
  const DATA0 = [[520, 1.9], [610, 2.4], [700, 2.3], [780, 2.9], [860, 3.1], [940, 3.0], [1010, 3.6], [1090, 3.4], [1160, 4.1], [1250, 4.2], [1320, 4.0]];
  const fit = (d) => {
    const n = d.length, mx = d.reduce((a, q) => a + q[0], 0) / n, my = d.reduce((a, q) => a + q[1], 0) / n;
    let sxy = 0, sxx = 0, syy = 0;
    d.forEach(([x, y]) => { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; syy += (y - my) ** 2; });
    const m = sxx ? sxy / sxx : 0, b = my - m * mx;
    const sse = (mm, bb) => d.reduce((a, [x, y]) => a + (y - (mm * x + bb)) ** 2, 0);
    return { m, b, mx, my, r2: syy ? 1 - sse(m, b) / syy : 1, sse };
  };
  const RX = [400, 1500], RY = [0, 6];
  CHP.register({
    id: 'regression', subject: 'computing', topic: 'Data science · Statistics', level: 'S5–S6', keywords: 'least squares line of best fit prediction rainfall yield statistics machine learning',
    title: 'Line of best fit (least squares)',
    formula: `${v('m')} = <span class="frac"><span>Σ(${v('x')} − x̄)(${v('y')} − ȳ)</span><span>Σ(${v('x')} − x̄)<sup>2</sup></span></span>`,
    summary: 'The best straight line through data is the one that makes the squared vertical gaps (the residuals) as small as possible. It is the simplest form of machine learning.',
    vars: [
      { sym: 'm', name: 'Slope of the best line', unit: 't/ha per mm' }, { sym: 'x', name: 'Input (season rainfall)', unit: 'mm' },
      { sym: 'y', name: 'Output (maize yield)', unit: 't/ha' }, { sym: 'b', name: 'Intercept: b = ȳ − m x̄', unit: 't/ha' },
    ],
    params: [
      { id: 'm', sym: 'm', label: 'Your guess: slope', min: 0, max: 0.006, step: 0.0001, value: 0.0015, display: (x) => x.toFixed(4) },
      { id: 'b', sym: 'b', label: 'Your guess: intercept', min: -2, max: 4, step: 0.05, value: 1.5, display: (x) => x.toFixed(2) },
    ],
    actions: [{ label: 'Reset data', run: (s) => { s.d = DATA0.map((q) => q.slice()); } }, { label: 'Snap my line to best fit', run: (s) => { const F = fit(s.d); CHP.setParams({ m: +U.clamp(F.m, 0, 0.006).toFixed(4), b: +U.clamp(F.b, -2, 4).toFixed(2) }); } }],
    canvasHint: 'Drag points · tap empty space to add one',
    live(p, s) {
      const F = fit(s.d || DATA0);
      return {
        results: [['Best slope m', F.m.toFixed(5), ''], ['Best intercept b', F.b.toFixed(2), ''], ['R² (fit quality)', F.r2.toFixed(3), ''], ['Your error vs best', (F.sse(p.m, p.b) / Math.max(F.sse(F.m, F.b), 1e-9)).toFixed(2) + '×', '']],
        steps: [`x̄ = ${F.mx.toFixed(1)} mm, ȳ = ${F.my.toFixed(2)} t/ha`, `m = ${F.m.toFixed(5)}, b = ȳ − m x̄ = <b>${F.b.toFixed(2)}</b>`, `Prediction for 1 000 mm: ŷ = ${F.m.toFixed(5)} × 1000 + ${F.b.toFixed(2)} = <b>${(F.m * 1000 + F.b).toFixed(2)} t/ha</b>`, `!Sum of squared errors: best line ${F.sse(F.m, F.b).toFixed(2)}, your line ${F.sse(p.m, p.b).toFixed(2)}. No other straight line can beat the best one.`],
      };
    },
    init(s) { s.d = DATA0.map((q) => q.slice()); s.drag = -1; },
    box(W, H) { return { x: 56, y: 24, w: W - 76, h: H - 72 }; },
    pointer(type, x, y, s, p, W, H) {
      const b = this.box(W, H);
      const toD = (px, py) => [RX[0] + ((px - b.x) / b.w) * (RX[1] - RX[0]), RY[0] + ((b.y + b.h - py) / b.h) * (RY[1] - RY[0])];
      const toP = (d) => [b.x + ((d[0] - RX[0]) / (RX[1] - RX[0])) * b.w, b.y + b.h - ((d[1] - RY[0]) / (RY[1] - RY[0])) * b.h];
      if (type === 'down') {
        let best = -1, bd = 18;
        s.d.forEach((q, i) => { const [px, py] = toP(q); const dd = Math.hypot(px - x, py - y); if (dd < bd) { bd = dd; best = i; } });
        if (best >= 0) s.drag = best;
        else if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h && s.d.length < 40) { s.d.push(toD(x, y)); s.drag = s.d.length - 1; }
        return true;
      }
      if (type === 'move' && s.drag >= 0) {
        const d = toD(x, y); s.d[s.drag] = [U.clamp(d[0], RX[0], RX[1]), U.clamp(d[1], RY[0], RY[1])]; return true;
      }
      if (type === 'up') { s.drag = -1; return true; }
      return false;
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const pl = U.plot(ctx, C, this.box(W, H), RX, RY, { xlabel: 'season rainfall (mm)', ylabel: 'maize yield (t/ha) · illustrative data', xstep: 200, ystep: 1 });
      const F = fit(s.d);
      s.d.forEach(([x, y]) => U.line(ctx, [[pl.X(x), pl.Y(y)], [pl.X(x), pl.Y(F.m * x + F.b)]], U.alpha(C.accent, 0.45), 1.5));
      ctx.save(); ctx.beginPath(); ctx.rect(56, 24, W - 76, H - 72); ctx.clip();
      U.line(ctx, [[pl.X(RX[0]), pl.Y(p.m * RX[0] + p.b)], [pl.X(RX[1]), pl.Y(p.m * RX[1] + p.b)]], C.muted, 2, [6, 5]);
      U.line(ctx, [[pl.X(RX[0]), pl.Y(F.m * RX[0] + F.b)], [pl.X(RX[1]), pl.Y(F.m * RX[1] + F.b)]], C.accent, 3);
      ctx.restore();
      s.d.forEach(([x, y], i) => { U.dot(ctx, pl.X(x), pl.Y(y), i === s.drag ? 8 : 6, C.ink); U.dot(ctx, pl.X(x), pl.Y(y), 3, C.card); });
      U.text(ctx, '— best fit    - - your line    | residuals', W - 20, 16, { color: C.muted, size: 11, align: 'right' });
    },
    real: {
      place: 'Agriculture planning',
      title: 'Predicting harvests from rainfall',
      text: [
        'Agronomists collect rainfall and yield records from many plots. A best-fit line turns those records into a rule such as “each extra 100 mm of rain adds about 0.25 t/ha”, which helps plan seed, fertiliser and food stocks.',
        'The data in this simulation is illustrative, made up for learning. Drag a point far from the others to see how a single unusual farm, an outlier, can pull the whole line.',
        'R² near 1 means rainfall explains most of the differences in yield. A low R² means other factors, such as soil and seed variety, matter more.',
      ],
    },
    predict: {
      q: 'You drag one point far above all the others. What happens to the best-fit line?',
      options: ['Nothing, one point does not matter', 'It tilts or shifts towards that point', 'It disappears'],
      answer: 1,
      why: 'Errors are squared, so one large residual has a big effect. Least squares is sensitive to outliers, which is why data cleaning matters in data science.',
    },
    practice() {
      const x1 = U.rand(1, 5, 1), y1 = U.rand(2, 10, 1), x2 = x1 + U.rand(2, 6, 1), y2 = y1 + U.rand(-4, 12, 1), x3 = x1 + x2;
      const m = (y2 - y1) / (x2 - x1), b = y1 - m * x1, y3 = m * x3 + b;
      return { q: `A straight line passes through (${x1}, ${y1}) and (${x2}, ${y2}). Using ŷ = mx + b, what is ŷ when x = ${x3}?`, answer: y3, unit: '', tol: 0.01, abs: 0.02, solution: [`m = (${y2} − ${y1}) ÷ (${x2} − ${x1}) = ${f(m, 4)}`, `b = ${y1} − ${f(m, 4)} × ${x1} = ${f(b, 4)}`, `ŷ = ${f(m, 4)} × ${x3} + ${f(b, 4)} = ${f(y3, 4)}`] };
    },
  });

  /* 3. Artificial neuron (logistic regression) */
  const rnd = U.seeded(42);
  const PTS = Array.from({ length: 30 }, () => { const x1 = rnd() * 10, x2 = rnd() * 10; return [x1, x2, x1 * 0.9 + x2 * 0.7 + (rnd() - 0.5) * 3 > 9 ? 1 : 0]; });
  const sig = (z) => 1 / (1 + Math.exp(-z));
  CHP.register({
    id: 'neuron', subject: 'computing', topic: 'Artificial intelligence · Neural networks', level: 'S6 / University', keywords: 'sigmoid logistic classification neural network weights bias prediction',
    title: 'An artificial neuron',
    formula: `${v('y', 'ŷ')} = σ(${v('w1', 'w<sub>1</sub>')}${v('x1', 'x<sub>1</sub>')} + ${v('w2', 'w<sub>2</sub>')}${v('x2', 'x<sub>2</sub>')} + ${v('b')}) ,&nbsp; σ(z) = <span class="frac"><span>1</span><span>1 + e<sup>−z</sup></span></span>`,
    summary: 'A neuron weighs its inputs, adds a bias, and squeezes the total into a probability between 0 and 1. Networks of millions of these neurons power image and speech recognition.',
    vars: [
      { sym: 'ŷ', v: 'y', name: 'Predicted probability of passing', unit: '0–1' }, { sym: 'x₁', v: 'x1', name: 'Hours of study per week', unit: 'h' },
      { sym: 'x₂', v: 'x2', name: 'Practice tests completed', unit: '' }, { sym: 'w₁, w₂', v: 'w1', name: 'Weights: how much each input matters', unit: '' }, { sym: 'b', name: 'Bias: the starting threshold', unit: '' },
    ],
    params: [
      { id: 'w1', sym: 'w₁', label: 'Weight for study hours', min: -2, max: 3, step: 0.05, value: 0.6 },
      { id: 'w2', sym: 'w₂', label: 'Weight for practice tests', min: -2, max: 3, step: 0.05, value: 0.6 },
      { id: 'b', sym: 'b', label: 'Bias', min: -15, max: 5, step: 0.1, value: -5 },
    ],
    canvasHint: 'Tap a learner to inspect them',
    acc(p) { return PTS.filter(([a, c, y]) => (sig(p.w1 * a + p.w2 * c + p.b) >= 0.5 ? 1 : 0) === y).length / PTS.length; },
    live(p, s) {
      const q = PTS[s.sel || 0], z = p.w1 * q[0] + p.w2 * q[1] + p.b, y = sig(z);
      return {
        results: [['Accuracy', Math.round(this.acc(p) * 100) + '%', 'of 30'], ['Selected ŷ', y.toFixed(3), ''], ['Truth', q[2] ? 'Passed' : 'Did not pass', '']],
        steps: [`Selected learner: x₁ = ${q[0].toFixed(1)} h, x₂ = ${q[1].toFixed(1)} tests`, `z = ${f(p.w1)} × ${q[0].toFixed(1)} + ${f(p.w2)} × ${q[1].toFixed(1)} + (${f(p.b)}) = ${z.toFixed(2)}`, `ŷ = 1 ÷ (1 + e<sup>${(-z).toFixed(2)}</sup>) = <b>${y.toFixed(3)}</b> → predicts ${y >= 0.5 ? 'pass' : 'not pass'}`, '!Training means finding the weights and bias with the best accuracy. Try to reach 90 % or more by hand.'],
      };
    },
    init(s) { s.sel = 0; },
    pointer(type, x, y, s, p, W, H) {
      if (type !== 'down') return false;
      const sz = Math.min(W * 0.55, H - 60), bx = 50, by = 20;
      let best = -1, bd = 20;
      PTS.forEach((q, i) => { const d = Math.hypot(bx + (q[0] / 10) * sz - x, by + sz - (q[1] / 10) * sz - y); if (d < bd) { bd = d; best = i; } });
      if (best >= 0) s.sel = best;
      return true;
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const sz = Math.min(W * 0.55, H - 60), bx = 50, by = 20, n = 36, cell = sz / n;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const a = ((i + 0.5) / n) * 10, c = ((j + 0.5) / n) * 10, y = sig(p.w1 * a + p.w2 * c + p.b);
        ctx.fillStyle = U.alpha(y >= 0.5 ? C.good : C.bad, 0.08 + Math.abs(y - 0.5) * 0.45);
        ctx.fillRect(bx + i * cell, by + sz - (j + 1) * cell, cell + 0.5, cell + 0.5);
      }
      const pl = U.plot(ctx, C, { x: bx, y: by, w: sz, h: sz }, [0, 10], [0, 10], { xlabel: 'study hours x₁', ylabel: '', xstep: 2, ystep: 2 });
      U.text(ctx, 'tests x₂', bx - 40, by - 8, { color: C.muted, size: 11 });
      // decision boundary z = 0
      if (Math.abs(p.w2) > 1e-6) {
        const yA = -(p.w1 * 0 + p.b) / p.w2, yB = -(p.w1 * 10 + p.b) / p.w2;
        ctx.save(); ctx.beginPath(); ctx.rect(bx, by, sz, sz); ctx.clip();
        U.line(ctx, [[pl.X(0), pl.Y(yA)], [pl.X(10), pl.Y(yB)]], C.ink, 2, [6, 4]); ctx.restore();
      }
      PTS.forEach((q, i) => {
        const x = pl.X(q[0]), y = pl.Y(q[1]);
        if (q[2]) { U.dot(ctx, x, y, 6, C.good); U.dot(ctx, x, y, 2.5, C.card); }
        else { U.line(ctx, [[x - 5, y - 5], [x + 5, y + 5]], C.bad, 2.5); U.line(ctx, [[x - 5, y + 5], [x + 5, y - 5]], C.bad, 2.5); }
        if (i === (s.sel || 0)) { ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 11, 0, 7); ctx.stroke(); }
      });
      // sigmoid inset
      const ix = bx + sz + 50, iw = W - ix - 18;
      if (iw > 120) {
        const ip = U.plot(ctx, C, { x: ix, y: 40, w: iw, h: H * 0.42 }, [-8, 8], [0, 1], { xlabel: 'z', ylabel: 'σ(z)', xstep: 4, ystep: 0.5 });
        const cv = []; for (let k = 0; k <= 100; k++) { const z = -8 + (16 * k) / 100; cv.push([ip.X(z), ip.Y(sig(z))]); }
        U.line(ctx, cv, C.accent, 2.5);
        const q = PTS[s.sel || 0], z = U.clamp(p.w1 * q[0] + p.w2 * q[1] + p.b, -8, 8);
        U.dot(ctx, ip.X(z), ip.Y(sig(z)), 6, C.ink);
        U.text(ctx, 'Accuracy ' + Math.round(this.acc(p) * 100) + '%', ix, H * 0.42 + 90, { color: C.ink, size: 18, weight: 700 });
        U.text(ctx, '● passed   ✕ did not pass', ix, H * 0.42 + 116, { color: C.muted, size: 11.5 });
        U.text(ctx, 'Illustrative data, 30 learners', ix, H * 0.42 + 134, { color: C.muted, size: 11 });
      }
    },
    real: {
      place: 'Schools and mobile services',
      title: 'Early warning for learners who need support',
      text: [
        'A school could combine signals such as attendance, homework completion and practice-test scores to flag learners who may need extra help before the national exam. The flag is a probability, not a verdict, and a teacher always makes the decision.',
        'The same neuron, with different inputs, filters spam SMS messages and helps mobile money services spot unusual transactions.',
        'If the training data is unfair or incomplete, the weights learn that unfairness too. Checking the data is part of using AI responsibly.',
      ],
      preset: { w1: 0.9, w2: 0.7, b: -9 },
    },
    predict: {
      q: 'You make the bias b much more negative and leave the weights alone. What happens?',
      options: ['More learners are predicted to pass', 'Fewer learners are predicted to pass', 'Nothing changes'],
      answer: 1,
      why: 'A more negative b lowers z for everyone, so a learner needs higher inputs before σ(z) reaches 0.5. The boundary line moves up and to the right.',
    },
    practice() {
      const w1 = U.pick([0.5, 1, 1.5, 2]), w2 = U.pick([0.5, 1, -1]), b = U.pick([-6, -4, -2, 0, 1]), x1 = U.rand(0, 5, 1), x2 = U.rand(0, 5, 1);
      const z = w1 * x1 + w2 * x2 + b, y = sig(z);
      return { q: `A neuron has w₁ = ${w1}, w₂ = ${w2}, b = ${b}. For inputs x₁ = ${x1}, x₂ = ${x2}, what is the output σ(z)? (3 decimal places)`, answer: y, unit: '', tol: 0, abs: 0.002, solution: [`z = ${w1} × ${x1} + ${w2} × ${x2} + (${b}) = ${z}`, `σ(z) = 1 ÷ (1 + e^${-z})`, `= 1 ÷ (1 + ${Math.exp(-z).toFixed(4)})`, `= ${y.toFixed(3)}`] };
    },
  });

  /* 4. Bayes' theorem */
  CHP.register({
    id: 'bayes', subject: 'computing', topic: 'Probability · Mathematics', level: 'S5–S6', keywords: 'probability conditional test false positive diagnosis malaria medicine',
    title: 'Bayes’ theorem',
    formula: `P(${v('D')}|+) = <span class="frac"><span>${v('se', 'P(+|D)')} · ${v('pr', 'P(D)')}</span><span>P(+)</span></span>`,
    summary: 'A positive test does not always mean you have the disease. Bayes’ theorem combines how accurate the test is with how common the disease is to give the real chance.',
    vars: [
      { sym: 'P(D|+)', v: 'D', name: 'Chance of disease given a positive test', unit: '' }, { sym: 'P(+|D)', v: 'se', name: 'Sensitivity: positive if sick', unit: '' },
      { sym: 'P(D)', v: 'pr', name: 'Prevalence: how common the disease is', unit: '' }, { sym: 'P(+)', v: 'sp', name: 'All positives, true and false (uses specificity)', unit: '' },
    ],
    params: [
      { id: 'pr', sym: 'P(D)', label: 'Prevalence', min: 0.5, max: 50, step: 0.5, value: 5, unit: '%' },
      { id: 'se', sym: 'Se', label: 'Sensitivity', min: 50, max: 99.9, step: 0.1, value: 95, unit: '%' },
      { id: 'sp', sym: 'Sp', label: 'Specificity', min: 50, max: 99.9, step: 0.1, value: 90, unit: '%' },
    ],
    counts(p) {
      const D = Math.round(10 * p.pr), TP = Math.round(D * p.se / 100), FN = D - TP, ND = 1000 - D, FP = Math.round(ND * (1 - p.sp / 100)), TN = ND - FP;
      return { D, TP, FN, FP, TN };
    },
    live(p) {
      const a = (p.se / 100) * (p.pr / 100), b = (1 - p.sp / 100) * (1 - p.pr / 100), post = a / (a + b), c = this.counts(p);
      return {
        results: [['P(D | positive)', (post * 100).toFixed(1), '%'], ['True positives', c.TP, 'of 1000'], ['False positives', c.FP, 'of 1000']],
        steps: [`P(+) = ${f(p.se / 100)} × ${f(p.pr / 100)} + ${f(1 - p.sp / 100)} × ${f(1 - p.pr / 100)} = ${f(a + b, 4)}`, `P(D|+) = ${f(a, 4)} ÷ ${f(a + b, 4)} = <b>${(post * 100).toFixed(1)} %</b>`, `!Counting is easier: of ${c.TP + c.FP} people who test positive, ${c.TP} are really sick, so ${c.TP} ÷ ${c.TP + c.FP} = ${(post * 100).toFixed(1)} %.`],
      };
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const c = this.counts(p), cols = 40, rows = 25, cw = Math.min((W - 40) / cols, (H - 80) / rows), gx = (W - cols * cw) / 2, gy = 16;
      const kinds = [[c.TP, C.accent, 'Sick, test positive'], [c.FN, C.warn, 'Sick, test negative (missed)'], [c.FP, C.bad, 'Healthy, test positive (false alarm)'], [c.TN, C.line, 'Healthy, test negative']];
      let i = 0;
      kinds.forEach(([n, col]) => { for (let k = 0; k < n; k++, i++) { const x = gx + (i % cols) * cw, y = gy + Math.floor(i / cols) * cw; U.dot(ctx, x + cw / 2, y + cw / 2, cw * 0.36, col); } });
      let lx = 20, ly = gy + rows * cw + 18;
      ctx.font = '11.5px Inter, system-ui, sans-serif';
      kinds.forEach(([n, col, label]) => {
        const txt = label + ': ' + n, w = ctx.measureText(txt).width + 30;
        if (lx + w > W - 10) { lx = 20; ly += 18; }
        U.dot(ctx, lx + 6, ly, 5, col); U.text(ctx, txt, lx + 15, ly, { color: C.ink, size: 11.5 }); lx += w;
      });
    },
    real: {
      place: 'Health centres',
      title: 'Malaria rapid tests in high and low transmission areas',
      text: [
        'The numbers here are illustrative. Suppose a rapid diagnostic test catches 95 % of real cases and correctly clears 90 % of healthy people.',
        'Where 30 % of feverish patients really have malaria, a positive result means about an 80 % chance of malaria. Where only 2 % do, the same positive result means only about a 16 % chance, because false alarms from the large healthy group outnumber the true cases.',
        'This is why health workers combine test results with symptoms and local data, and why screening programmes are designed carefully.',
      ],
      preset: { pr: 2, se: 95, sp: 90 },
    },
    predict: {
      q: 'The disease becomes much rarer while the test stays equally accurate. What happens to P(D | positive)?',
      options: ['It goes up', 'It goes down', 'It stays the same'],
      answer: 1,
      why: 'With fewer sick people, true positives shrink, while false positives from the larger healthy group stay about the same. A bigger share of positives are false alarms.',
    },
    practice() {
      const pr = U.pick([1, 2, 5, 10, 20]), se = U.pick([90, 95, 99]), sp = U.pick([90, 95, 98]);
      const a = (se / 100) * (pr / 100), b = (1 - sp / 100) * (1 - pr / 100), post = (100 * a) / (a + b);
      return { q: `A disease affects ${pr} % of people. A test has sensitivity ${se} % and specificity ${sp} %. If someone tests positive, what is the probability (in %) that they have the disease?`, answer: post, unit: '%', tol: 0.02, solution: [`P(+|D)P(D) = ${se / 100} × ${pr / 100} = ${f(a, 4)}`, `P(+|healthy)P(healthy) = ${f(1 - sp / 100, 3)} × ${f(1 - pr / 100, 3)} = ${f(b, 4)}`, `P(D|+) = ${f(a, 4)} ÷ (${f(a, 4)} + ${f(b, 4)}) = ${post.toFixed(1)} %`], tip: 'Think of 1000 people and count the true and false positives.' };
    },
  });

  /* 5. Compound interest */
  CHP.register({
    id: 'compound-interest', subject: 'computing', topic: 'Mathematics · Exponential growth', level: 'S3–S6', keywords: 'exponential growth savings interest money sacco bank finance',
    title: 'Compound interest',
    formula: `${v('A')} = ${v('P')}<span style="font-size:1.2em">(</span>1 + <span class="frac"><span>${v('r')}</span><span>${v('n')}</span></span><span style="font-size:1.2em">)</span><sup style="font-size:.6em">${v('n')}${v('t')}</sup>`,
    summary: 'With compound interest you earn interest on your interest. Growth starts slowly and then speeds up, which is the signature of exponential functions.',
    vars: [
      { sym: 'A', name: 'Final amount', unit: 'RWF' }, { sym: 'P', name: 'Starting amount (principal)', unit: 'RWF' }, { sym: 'r', name: 'Yearly interest rate', unit: '%' },
      { sym: 'n', name: 'Times interest is added per year', unit: '' }, { sym: 't', name: 'Number of years', unit: 'years' },
    ],
    params: [
      { id: 'P', sym: 'P', label: 'Starting amount', min: 10000, max: 1000000, step: 10000, value: 200000, display: (x) => U.money(x) + ' RWF' },
      { id: 'r', sym: 'r', label: 'Interest rate', min: 1, max: 20, step: 0.5, value: 8, unit: '% per year' },
      { id: 'n', sym: 'n', label: 'Compounding', min: 1, max: 12, step: 1, value: 12, display: (x) => ({ 1: 'yearly', 2: 'twice a year', 4: 'quarterly', 12: 'monthly' }[x] || x + ' times a year') },
      { id: 't', sym: 't', label: 'Years', min: 1, max: 30, step: 1, value: 15, unit: 'years' },
    ],
    A(p, t) { return p.P * Math.pow(1 + p.r / 100 / p.n, p.n * t); },
    live(p) {
      const A = this.A(p, p.t), simple = p.P * (1 + (p.r / 100) * p.t);
      return {
        results: [['Final amount A', U.money(A), 'RWF'], ['Interest earned', U.money(A - p.P), 'RWF'], ['Extra vs simple interest', U.money(A - simple), 'RWF']],
        steps: [`A = ${U.money(p.P)} × (1 + ${f(p.r / 100)} ÷ ${p.n})<sup>${p.n} × ${p.t}</sup>`, `A = ${U.money(p.P)} × ${(1 + p.r / 100 / p.n).toFixed(5)}<sup>${p.n * p.t}</sup> = <b>${U.money(A)} RWF</b>`, `!Rule of 72: money doubles in about 72 ÷ ${p.r} ≈ ${f(72 / p.r)} years at this rate.`],
      };
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const Amax = this.A(p, p.t) * 1.08;
      const pl = U.plot(ctx, C, { x: 74, y: 26, w: W - 94, h: H - 76 }, [0, p.t + 1], [0, Amax], { xlabel: 'years', ylabel: 'RWF', xstep: p.t > 15 ? 5 : p.t > 6 ? 2 : 1, yfmt: (v) => (v >= 1e6 ? +(v / 1e6).toFixed(1) + 'M' : Math.round(v / 1000) + 'k') });
      const bw = Math.max(3, ((W - 94) / (p.t + 1)) * 0.62);
      for (let y = 1; y <= p.t; y++) {
        const A = this.A(p, y), x = pl.X(y) - bw / 2;
        ctx.fillStyle = C.line; ctx.fillRect(x, pl.Y(Math.min(p.P, A)), bw, pl.Y(0) - pl.Y(Math.min(p.P, A)));
        if (A > p.P) { ctx.fillStyle = C.accent; ctx.fillRect(x, pl.Y(A), bw, pl.Y(p.P) - pl.Y(A)); }
      }
      U.line(ctx, [[pl.X(0), pl.Y(p.P)], [pl.X(p.t), pl.Y(p.P * (1 + (p.r / 100) * p.t))]], C.ink, 1.8, [6, 4]);
      U.text(ctx, '■ principal (grey)   ■ interest (colour)   - - simple interest', W - 20, 14, { color: C.muted, size: 11, align: 'right' });
      const A = this.A(p, p.t);
      U.text(ctx, U.money(A) + ' RWF', pl.X(p.t), pl.Y(A) - 10, { color: C.accent, size: 12, weight: 700, align: 'right' });
    },
    real: {
      place: 'Savings groups and SACCOs',
      title: 'Saving for school fees',
      text: [
        'A family deposits 200 000 RWF in a savings account that pays an illustrative 8 % a year, added monthly. After 15 years the formula gives about 661 000 RWF, more than three times the deposit.',
        'With simple interest, which is paid only on the original deposit, they would have 440 000 RWF. The difference of over 200 000 RWF is interest earned on interest.',
        'The same formula works in reverse for loans: unpaid debt also grows exponentially. Real rates vary by institution, so always check the actual terms.',
      ],
      preset: { P: 200000, r: 8, n: 12, t: 15 },
    },
    predict: {
      q: 'Money grows at 9 % a year compounded yearly. Roughly how long does it take to double?',
      options: ['About 4 years', 'About 8 years', 'About 11 years', 'About 20 years'],
      answer: 1,
      why: 'By the rule of 72, 72 ÷ 9 = 8 years. Check it: 1.09⁸ ≈ 1.99.',
    },
    practice() {
      const P = U.rand(50000, 500000, 10000), r = U.pick([5, 6, 8, 10, 12]), n = U.pick([1, 4, 12]), t = U.rand(2, 10, 1), A = P * Math.pow(1 + r / 100 / n, n * t);
      const nm = { 1: 'yearly', 4: 'quarterly', 12: 'monthly' }[n];
      return { q: `You save ${U.money(P)} RWF at ${r} % per year, compounded ${nm}, for ${t} years. What is the final amount? (nearest RWF)`, answer: A, unit: 'RWF', tol: 0.002, solution: ['A = P(1 + r/n)^(nt)', `= ${U.money(P)} × (1 + ${r / 100}/${n})^(${n}×${t})`, `= ${U.money(P)} × ${Math.pow(1 + r / 100 / n, n * t).toFixed(5)}`, `= ${U.money(A)} RWF`] };
    },
  });
})();
