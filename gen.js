/* CHP compact formula builder. G({...}) fills in steps, questions, predict and uses from a short spec,
   then hands a full module to CHP.F. Every formula still has its own summary, real-life uses and examples. */
(function () {
  'use strict';
  const f = CHP.util.fmt;
  CHP.G = function (d) {
    const res = d.r || ['Result', ''];
    const label = (q) => q[1].split('(')[0].trim();
    const o = (p) => [[res[0], d.c(p), res[1]]].concat(d.more ? d.more(p) : []);
    const st = (p) => {
      const v = d.c(p), lines = [];
      lines.push(d.p.map((q) => `${q[0]} = ${q[7] ? q[7](p[q[0]]) : f(p[q[0]])}${q[6] ? ' ' + q[6] : ''}`).join(', '));
      if (d.step) lines.push(d.step(p));
      lines.push(`${res[0]} = <b>${typeof v === 'number' ? f(v, 4) : v}${res[1] ? ' ' + res[1] : ''}</b>`);
      return lines;
    };
    const q = d.q || ((p) => `${d.ask || 'Find the ' + res[0].toLowerCase()} when ${d.p.map((x) => label(x).toLowerCase() + ' = ' + (x[7] ? x[7](p[x[0]]) : f(p[x[0]])) + (x[6] ? ' ' + x[6] : '')).join(', ')}.`);
    const mid = Object.fromEntries(d.p.map((x) => [x[0], x[5]]));
    const pr = d.pr || (() => { const b = Object.assign({}, mid, { [d.p[0][0]]: Math.min(d.p[0][3], d.p[0][5] * 1.25 + d.p[0][4]) }); const a = d.c(mid), c = d.c(b); return [`If the ${label(d.p[0]).toLowerCase()} increases, the ${res[0].toLowerCase()}…`, ['increases', 'decreases', 'stays the same'], c > a ? 0 : c < a ? 1 : 2, `Move the ${label(d.p[0]).toLowerCase()} slider and watch.`]; })();
    const u = d.u || [[d.use1 || 'Real life', d.why], ['At school', 'Used in exercises and practicals for ' + d.y + '.'], ['Check', 'Try the slider limits and see if the answer stays sensible.']];
    CHP.F({ id: d.id, k: d.k ? d.title.toLowerCase() + ' ' + d.k : undefined, s: d.s, t: d.t, y: d.y, title: d.title, sc: d.sc || 'school', f: d.f, sum: d.sum, p: d.p, o, st, q, tol: d.tol != null ? d.tol : 0.01, abs: d.abs, ok: d.ok, gen: d.gen,
      pr, w: d.words || d.w || d.f, an: d.an, how: d.how, mi: d.mi, why: d.why, u, ex: d.ex });
  };
})();
