/* CHP “Explained simply”: makes every formula understandable for someone outside the subject.
   1. Fills in plain words, an everyday picture, clear steps and specific warnings for formulas that only had generic text.
   2. Works out, from the formula itself, how each input changes the answer (“more X → bigger Y”).
   3. Adds an “Explained simply” card at the top of the Step-by-step guide. */
(function () {
  'use strict';
  const U = CHP.util, f = (x) => (typeof x === 'number' ? U.fmt(x, 4) : x);
  const strip = (s) => String(s || '').replace(/<sup>([^<]*)<\/sup>/g, (m, x) => CHP.util.supText(x)).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const firstSentence = (s) => { const t = strip(s).trim(); const m = t.match(/^(.+?[.!?])(\s|$)/); return m ? m[1] : t; };
  const GENERIC = /Write down the known values/;
  const numParams = (m) => m.params.filter((q) => typeof q.min === 'number' && typeof q.max === 'number' && q.max > q.min && !q.options);
  /* results can be numbers or formatted text such as "661,384" or "4.0 × 10<sup>-8</sup>" */
  CHP.num = (v) => { if (typeof v === 'number') return isFinite(v) ? v : null; const t = strip(v).replace(/,/g, '').replace(/\s/g, ''); let m = t.match(/^(-?\d*\.?\d+)×10(?:\^)?([−-]?\d+)$/); if (m) return +m[1] * 10 ** +m[2].replace('−', '-'); m = t.match(/^-?\d*\.?\d+$/); return m ? +t : null; };
  const out0 = (m, p) => { try { const r = m.live(Object.assign({}, p), {}).results[0]; const v = r && CHP.num(r[1]); return v == null ? null : [r[0], v, r[2]]; } catch (e) { return null; } };
  const lc = (s) => { s = String(s); return /^[A-Z]{2}/.test(s) || /^[A-Z][a-z]*[₀-₉0-9]/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1); };

  /* how each input changes the answer, measured on the formula itself */
  CHP.relations = function (m) {
    const p = {}; m.params.forEach((q) => (p[q.id] = q.value));
    const r0 = out0(m, p); if (!r0) return [];
    return numParams(m).map((q) => {
      // test the whole slider range (others fixed) so we only claim a direction when it is always true
      const N = 9, vals = []; for (let i = 0; i < N; i++) { const v = q.min + ((q.max - q.min) * i) / (N - 1); const r = out0(m, Object.assign({}, p, { [q.id]: v })); if (r) vals.push(r[1]); }
      if (vals.length < 3) return null;
      let up = 0, down = 0; const tol = Math.max(...vals.map(Math.abs)) * 1e-9 + 1e-12;
      for (let i = 1; i < vals.length; i++) { const d = vals[i] - vals[i - 1]; if (d > tol) up++; else if (d < -tol) down++; }
      const dir = up && !down ? 1 : down && !up ? -1 : !up && !down ? 0 : 2;
      return { q, label: q.label.replace(/\s*\(.*\)$/, ''), dir, res: r0[0] };
    }).filter(Boolean);
  };
  const relText = (r) => r.dir === 2 ? `When the <b>${esc(lc(r.label))}</b> changes, the ${esc(lc(r.res))} goes up and down — move the slider to explore the pattern.` : r.dir === 0 ? `Changing the <b>${esc(lc(r.label))}</b> does not change the ${esc(lc(r.res))} here.` : `If the <b>${esc(lc(r.label))}</b> goes up, the ${esc(lc(r.res))} goes <b>${r.dir > 0 ? 'up ⬆️' : 'down ⬇️'}</b>.`;

  /* fill in plain-language text where a formula only had generic text */
  function enrich() {
    CHP.modules.forEach((m) => {
      const L = CHP.LEARN && CHP.LEARN[m.id]; if (!L) return;
      const fplain = strip(m.formula);
      const weakWords = !L.words || (L.words.includes('=') && L.words.length < fplain.length + 15);
      const weakAn = !L.analogy || L.analogy === L.words || (L.analogy.includes('=') && L.analogy.length < fplain.length + 15);
      const ex = (L.ex || [])[0];
      if (weakWords) L.words = firstSentence(m.summary);
      if (weakAn && ex) L.analogy = `Picture this: ${strip(ex.title)}${ex.text ? ' — ' + strip(ex.text).replace(/\.$/, '') : ''}. Put those numbers into the formula and you get ${lc(strip(ex.label))} = ${f(ex.answer)}${ex.unit ? ' ' + ex.unit : ''}.`;
      if (!L.steps || GENERIC.test(L.steps[0] || '')) {
        const ins = numParams(m).map((q) => `${lc(q.label.replace(/\s*\(.*\)$/, ''))}${q.unit ? ' (' + q.unit + ')' : ''}`);
        const r = out0(m, Object.fromEntries(m.params.map((q) => [q.id, q.value])));
        L.steps = [
          ins.length ? `Write down what you know: ${ins.join(', ')}.` : 'Write down what you know.',
          `Write the formula: ${fplain}.`,
          'Replace each letter with its number. Make sure the units match (for example all in metres, or all in grams).',
          'Work it out in the right order: brackets first, then powers and roots, then × and ÷, then + and −.',
          r ? `Write the answer with its unit${r[2] ? ' (' + r[2] + ')' : ''} and ask: is this a sensible size?` : 'Write the answer with its unit and check that it makes sense.',
        ];
      }
      if (!L.mistakes || (L.mistakes.length === 1 && /Mixing units/.test(L.mistakes[0]))) {
        const mi = [], units = m.params.map((q) => q.unit || '').join(' ');
        if (/%/.test(units)) mi.push('Percentages: change them into decimals when you multiply (25 % = 0.25).');
        if (/\b(cm|mm)\b/.test(units) && /\bm\b/.test(units)) mi.push('Mixing cm or mm with metres: change them all to the same unit first.');
        if (/\b(min)\b/.test(units) && /\bh\b/.test(units)) mi.push('Mixing minutes and hours: 1 hour = 60 minutes.');
        if (/\bg\b/.test(units) && /\bkg\b/.test(units)) mi.push('Mixing grams and kilograms: 1 kg = 1 000 g.');
        if (/[²³^]/.test(fplain)) mi.push('A small 2 means “times itself”: 3² = 3 × 3 = 9, not 6.');
        if (/√/.test(fplain)) mi.push('Work out everything under the √ sign first, then take the square root.');
        if (/÷/.test(fplain)) mi.push('Check what is divided by what: swapping the top and bottom gives a very different answer.');
        if (/−/.test(fplain)) mi.push('In a subtraction, the order matters: 10 − 3 is not the same as 3 − 10.');
        mi.push('Forgetting the unit in the answer: a number without its unit is only half an answer.');
        L.mistakes = mi.slice(0, 4);
      }
    });
  }
  enrich();

  /* the “Explained simply” card */
  CHP.simpleCard = function (m) {
    const L = (CHP.LEARN || {})[m.id] || {}, rel = CHP.relations(m), r0 = out0(m, Object.fromEntries(m.params.map((q) => [q.id, q.value])));
    const ins = numParams(m).map((q) => `<li><b>${esc(q.label.replace(/\s*\(.*\)$/, ''))}</b>${q.unit ? ` <small>(${esc(q.unit)})</small>` : ''}</li>`).join('');
    return `<section class="tcard simple"><h3><span class="tn">💡</span> Explained simply</h3>
      <div class="sgrid">
        <div><div class="sh">What is it about?</div><p>${strip(m.summary)}</p></div>
        <div><div class="sh">Think of it like this</div><p>${esc(strip(L.analogy || L.words || m.summary))}</p></div>
        ${ins ? `<div><div class="sh">What goes in</div><ul class="sin">${ins}</ul></div>` : ''}
        ${r0 ? `<div><div class="sh">What comes out</div><p class="sout">${esc(r0[0])}${r0[2] ? ` <small>(${esc(r0[2])})</small>` : ''}</p></div>` : ''}
      </div>
      ${rel.length ? `<div class="sh">How the answer changes</div><ul class="srel">${rel.map((r) => `<li>${relText(r)}</li>`).join('')}</ul>` : ''}
      ${L.why ? `<div class="sh">Why it matters</div><p>${esc(strip(L.why))}</p>` : ''}
    </section>`;
  };

  /* put the card at the top of the Step-by-step guide */
  const orig = CHP.renderGuide;
  if (orig) CHP.renderGuide = function (pane, cur, which) {
    orig(pane, cur, which);
    try { const t = pane.querySelector('.teach'); const anchor = t && t.querySelector('.tselrow'); if (anchor && !t.querySelector('.tcard.simple')) anchor.insertAdjacentHTML('afterend', CHP.simpleCard(cur.m)); } catch (e) { /* keep the guide */ }
  };
})();
