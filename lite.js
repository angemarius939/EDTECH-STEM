/* CHP: compact formula builder used by the larger formula library (more5–more8).
   One short description per formula produces: a live scene + graph, "with your numbers" steps,
   Understand content, 3 real-life examples (answers computed from the formula itself),
   a predict question, unlimited practice and the Game tab. */
(function () {
  'use strict';
  const U = CHP.util, f = U.fmt, R = U.rand, K = CHP.toon;
  const { Q, ex, cf, v } = CHP.QB;

  // reusable real-life scenes
  const SC = {
    lab: { bg: 'lab', items: [['box', 0.18, 0.45, 0.14, 0.3, '#bfdbfe', ''], ['box', 0.38, 0.52, 0.12, 0.23, '#fbcfe8', ''], ['flame', 0.44, 0.76], ['person', 0.78, 0.78, 1, { shirt: '#ffffff', arm: 1.6 }]] },
    room: { bg: 'room', items: [['box', 0.12, 0.2, 0.4, 0.28, '#1e3a5f', '', { fg: '#fff' }], ['person', 0.72, 0.78, 1, { shirt: '#2563eb', wave: true }]] },
    out: { bg: 'out', items: [['sun', 0.86, 0.15], ['cloud', 0.15, 0.14], ['tree', 0.12, 0.74], ['house', 0.4, 0.74, 1.1], ['person', 0.72, 0.8, 1, { shirt: '#16a34a' }]] },
    road: { bg: 'out', items: [['sun', 0.86, 0.15], ['road', 0.76], ['bus', 0.3, 0.8, 0.9, { move: 0.1 }], ['moto', 0.72, 0.82, 0.9, { move: 0.08 }]] },
    farm: { bg: 'field', items: [['sun', 0.86, 0.15], ['tree', 0.15, 0.78, 0.8], ['tree', 0.3, 0.78, 0.6], ['person', 0.65, 0.8, 1, { shirt: '#a16207', arm: 2 }], ['rain', 0.4, 0.05]] },
    space: { bg: 'space', items: [['circle', 0.25, 0.75, 34, '#2563eb'], ['circle', 0.75, 0.3, 10, '#d1d5db'], ['circle', 0.85, 0.75, 18, '#d97706']] },
    lake: { bg: 'lake', items: [['sun', 0.85, 0.15], ['box', 0.35, 0.43, 0.25, 0.07, '#f8fafc', 'boat', { move: 0.1 }], ['tree', 0.08, 0.5, 0.8]] },
    kitchen: { bg: 'room', items: [['box', 0.3, 0.52, 0.22, 0.16, '#6b7280', 'pot', { fg: '#fff' }], ['flame', 0.41, 0.74], ['person', 0.78, 0.78, 1, { shirt: '#f97316', arm: 1.8 }]] },
    market: { bg: 'out', items: [['house', 0.22, 0.76, 1.3, { wall: '#fde68a', roof: '#16a34a' }], ['person', 0.55, 0.8, 1, { shirt: '#be185d', arm: 1.6 }], ['coins', 0.7, 0.78, 6], ['sun', 0.88, 0.14]] },
    clinic: { bg: 'room', items: [['box', 0.12, 0.45, 0.4, 0.14, '#e0e7ff', 'bed'], ['person', 0.72, 0.78, 1, { shirt: '#f8fafc', arm: 1.4 }], ['phone', 0.3, 0.3, 0.9, { screen: '#0f172a' }]] },
    school: { bg: 'room', items: [['box', 0.1, 0.18, 0.5, 0.3, '#14532d', '', { fg: '#fff' }], ['person', 0.75, 0.78, 1, { shirt: '#1d4ed8', arm: 2.5 }], ['person', 0.35, 0.86, 0.7, { shirt: '#f59e0b' }]] },
    factory: { bg: 'out', items: [['box', 0.12, 0.45, 0.38, 0.3, '#94a3b8', 'factory'], ['cloud', 0.2, 0.25, 0.8], ['person', 0.75, 0.8, 1, { shirt: '#0f766e' }]] },
    night: { bg: 'night', items: [['house', 0.3, 0.74, 1.4], ['bulb', 0.3, 0.42, 9], ['person', 0.7, 0.8, 1, { shirt: '#7c3aed' }]] },
    phone: { bg: 'room', items: [['phone', 0.3, 0.5, 1.5, { screen: '#3b82f6' }], ['person', 0.72, 0.78, 1, { shirt: '#db2777', arm: 2.6 }]] },
    power: { bg: 'out', items: [['tower', 0.2, 0.25, '#64748b'], ['tower', 0.8, 0.25, '#64748b'], ['line', 0.2, 0.25, 0.8, 0.25, '#475569', 2], ['house', 0.5, 0.74, 1.1], ['sun', 0.9, 0.12]] },
    sport: { bg: 'out', ground: '#16a34a', items: [['ball', 0.5, 0.6, { hop: 0.25 }], ['person', 0.3, 0.8, 1, { shirt: '#dc2626', move: 0.1 }], ['person', 0.75, 0.8, 1, { shirt: '#1d4ed8' }]] },
  };
  const DEF = { physics: 'out', chemistry: 'lab', computing: 'room' };
  const strip = (s) => String(s).replace(/<sup>([^<]*)<\/sup>/g, (m, x) => CHP.util.supText(x)).replace(/<[^>]+>/g, '');

  CHP.F = function F(d) {
    if (!d.v) d.v = d.p.map((q) => [q[0], q[1], q[6] || '']);
    d.how = d.how || ['Write down the known values with their units.', 'Put them into the formula.', 'Calculate and give the unit.'];
    d.mi = d.mi || ['Mixing units (for example cm and m) before calculating.'];
    d.an = d.an || d.w;
    const keyOf = (x) => x[3] || x[0];
    const params = d.p.map(([id, label, min, max, step, value, unit, display]) => {
      const vv = d.v.find((x) => keyOf(x) === id);
      return { id, sym: vv ? vv[0] : undefined, label, min, max, step, value, unit, display };
    });
    const defs = {}; params.forEach((q) => (defs[q.id] = q.value));
    const qi = d.qi || 0, scene = SC[d.sc] || SC[DEF[d.s]];
    const first = d.o(defs)[qi];
    const label = (k) => { const q = params.find((x) => x.id === k); return q ? q.label : k; };
    const unitOf = (k) => { const q = params.find((x) => x.id === k); return q && q.unit ? ' ' + q.unit : ''; };
    Q({
      id: d.id, sc3: d.sc, subject: d.s, topic: d.t, year: d.y, title: d.title, keywords: d.k || d.title.toLowerCase(),
      formula: d.f, summary: d.sum,
      vars: d.v.map((x) => ({ sym: x[0], v: x[3], name: x[1], unit: x[2] })),
      params, x: d.x || params[0].id, y: (p) => d.o(p)[qi][1], yLabel: d.yl || first[0].toLowerCase() + (first[2] ? ' (' + first[2] + ')' : ''), yUnit: first[2],
      calc: (p) => ({ res: d.o(p), steps: d.st(p) }),
      art(ctx, W, H, p, t) {
        K.compose(ctx, W, H, scene, t);
        const r = d.o(p)[qi];
        K.pill(ctx, r[0] + ' = ' + (typeof r[1] === 'number' ? cf(r[1]) : r[1]) + (r[2] ? ' ' + r[2] : ''), W / 2, H * 0.1, { size: 11 });
      },
      predict: { q: d.pr[0], options: d.pr[1], answer: d.pr[2], why: d.pr[3] },
      practice() {
        for (let k = 0; k < 20; k++) {
          let p = {}; params.forEach((q) => (p[q.id] = R(q.min, q.max, q.step))); if (d.gen) p = Object.assign(p, d.gen(R));
          if (d.ok && !d.ok(p)) continue;
          const r = d.o(p)[qi]; if (!isFinite(r[1])) continue;
          return { q: d.q(p), answer: r[1], unit: r[2], tol: d.tol, abs: d.abs, solution: d.st(p).filter((s) => !s.startsWith('!')).map(strip) };
        }
        const r = d.o(defs)[qi]; return { q: d.q(defs), answer: r[1], unit: r[2], tol: d.tol, solution: d.st(defs).map(strip) };
      },
      learn: {
        words: d.w, analogy: d.an, why: d.why, used: d.u, steps: d.how, mistakes: d.mi,
        ex: d.ex.map(([place, title, text, pv, sc]) => {
          const p = Object.assign({}, defs, pv), r = d.o(p)[qi], st = d.st(p).filter((s) => !s.startsWith('!')).map(strip);
          return Object.assign(ex(place, title, text, SC[sc] || scene, Object.keys(pv).map((k) => [label(k), f(pv[k], 6) + unitOf(k)]), st[0] || '', r[0], r[1], r[2], st), { preset: p });
        }),
      },
    });
  };
  CHP.F.v = v; CHP.F.SC = SC;
})();
