/* CHP smart helpers ("AI" features).
   Everything here works offline, on the device, from CHP's own lesson data:
     - mistake finder for practice answers
     - "my next steps" (adaptive practice and spaced review)
     - class insights and early warning for teachers
     - automatic content check of every module
     - lesson plan and quiz generator
     - voice (read aloud and speak a question)
   Optional online AI (CHP_CONFIG.aiFunction = true): a Supabase Edge Function "chp-ai"
   that answers harder questions, reads a photo of handwritten working and drafts translations.
   It is only used when switched on, when the device is online and the user is signed in. */
(function () {
  'use strict';
  const U = CHP.util, f = (x, s = 3) => U.fmt(x, s);
  const T = (k) => (CHP.t ? CHP.t(k) : k);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plain = (s) => String(s || '').replace(/<sup>([^<]*)<\/sup>/g, '^$1').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ');
  const AI = (CHP.ai = {});
  const YEARS = () => CHP.YEARS.map((y) => y[0]);
  const near = (a, b, tol = 0.02) => isFinite(a) && isFinite(b) && Math.abs(a - b) <= Math.max(Math.abs(b) * tol, 1e-9);

  /* =====================================================================
     1. Mistake finder: when a practice answer is wrong, guess WHY.
     ===================================================================== */
  const FACTORS = [
    [1000, 'Your answer is 1000 times too big. Check your units: did you mix metres and kilometres, grams and kilograms, or mL and L?'],
    [0.001, 'Your answer is 1000 times too small. Check your units: did you mix metres and kilometres, grams and kilograms, or mL and L?'],
    [100, 'Your answer is 100 times too big. Did you forget to divide a percentage by 100, or mix centimetres and metres?'],
    [0.01, 'Your answer is 100 times too small. Did you divide by 100 when it was not needed, or mix centimetres and metres?'],
    [60, 'Your answer is 60 times too big. Check minutes and hours (or seconds and minutes).'],
    [1 / 60, 'Your answer is 60 times too small. Check minutes and hours (or seconds and minutes).'],
    [3600, 'Your answer is 3600 times too big. Check seconds and hours.'],
    [1 / 3600, 'Your answer is 3600 times too small. Check seconds and hours.'],
    [3.6, 'Your answer is 3.6 times too big: you may have mixed km/h and m/s (divide km/h by 3.6 to get m/s).'],
    [1 / 3.6, 'Your answer is 3.6 times too small: you may have mixed km/h and m/s (multiply m/s by 3.6 to get km/h).'],
    [10, 'Your answer is 10 times too big. Check the decimal point and the units.'],
    [0.1, 'Your answer is 10 times too small. Check the decimal point and the units.'],
    [2, 'Your answer is exactly double. Did you forget a “½” or divide by 2 at the end?'],
    [0.5, 'Your answer is exactly half. Did you forget to multiply by 2 (or use the diameter instead of the radius)?'],
    [Math.PI, 'Your answer is π times too big. Check whether π belongs in this formula.'],
    [1 / Math.PI, 'Your answer is π times too small. Did you forget π?'],
    [9.8, 'Your answer is about 9.8 times too big. Did you multiply by g when it was not needed?'],
    [1 / 9.8, 'Your answer is about 9.8 times too small. Did you forget to multiply by g (9.8 N/kg)?'],
  ];
  AI.diagnose = function (v, q) {
    const a = q && q.answer;
    if (!isFinite(v) || !isFinite(a) || a === 0) return '';
    if (near(v, -a)) return 'You have the right size but the wrong sign (+ or −). Check which value is subtracted from which.';
    if (near(v, a, 0.06)) return 'Very close! You may have rounded too early. Keep all the digits until the last step, then round.';
    for (const [k, msg] of FACTORS) if (near(v, a * k, 0.015)) return msg;
    if (near(v * a, 1, 0.02) || (Math.abs(a) > 1e-9 && near(v, 1 / a, 0.02))) return 'Your answer looks upside down (1 ÷ the answer). Check which quantity goes on top of the fraction.';
    if (a > 0 && near(v, a * a, 0.02)) return 'Your answer is the square of the correct one. Did you square a value that should not be squared?';
    if (a > 0 && v > 0 && near(v * v, a, 0.02)) return 'Your answer is the square root of the correct one. Did you forget to square a value (for example r² or v²)?';
    // numbers in the question: did the learner just copy, add or multiply them?
    const nums = (plain(q.q).replace(/,/g, '').match(/-?\d+(?:\.\d+)?/g) || []).map(Number).filter((x) => isFinite(x)).slice(0, 4);
    if (nums.some((x) => near(v, x, 0.001))) return 'Your answer is one of the numbers in the question. Use the formula to combine the values, then calculate.';
    for (let i = 0; i < nums.length; i++) for (let j = 0; j < nums.length; j++) {
      if (i === j) continue; const x = nums[i], y = nums[j];
      if (i < j && near(v, x * y, 0.005) && !near(a, x * y, 0.02)) return 'You multiplied two values from the question. Check the formula: maybe one of them should divide instead.';
      if (y !== 0 && near(v, x / y, 0.005) && !near(a, x / y, 0.02)) return 'You divided two values, but maybe the other way round or the wrong pair. Look again at which quantity is on top.';
      if (i < j && near(v, x + y, 0.005) && !near(a, x + y, 0.02)) return 'You added two values from the question. This formula needs multiplying or dividing, not adding.';
    }
    const r = v / a;
    if (r > 0 && Math.abs(Math.log10(r)) > 0.95 && Math.abs(Math.log10(r) - Math.round(Math.log10(r))) < 0.02) return `Your answer is ${f(Math.abs(r) >= 1 ? r : 1 / r, 2)} times too ${r > 1 ? 'big' : 'small'}: a power of ten. Check the units and the “× 10ⁿ” part.`;
    return '';
  };

  /* =====================================================================
     2. Student: my next steps (adaptive practice + spaced review)
     ===================================================================== */
  const SEEN = 'chp:seen';
  const seen = () => { try { return JSON.parse(localStorage.getItem(SEEN) || '{}'); } catch (e) { return {}; } };
  AI.noteAttempt = (mid, ok) => { try { const s = seen(); const r = s[mid] || { a: 0, c: 0 }; r.a++; if (ok) r.c++; r.t = Date.now(); s[mid] = r; localStorage.setItem(SEEN, JSON.stringify(s)); } catch (e) { /* ignore */ } };
  AI.clearDevice = () => { try { ['chp:seen', 'chp:done', 'chp:year'].forEach((k) => localStorage.removeItem(k)); sessionStorage.removeItem('chp:next'); } catch (e) { /* ignore */ } };
  /* rows: [{module_id, correct, attempts, completed, updated_at}] from the database (or local) */
  AI.nextSteps = function (rows, profile, max = 6) {
    const loc = seen(), byId = {};
    (rows || []).forEach((r) => (byId[r.module_id] = { a: r.attempts || 0, c: r.correct || 0, done: !!r.completed, t: r.updated_at ? Date.parse(r.updated_at) : 0 }));
    Object.keys(loc).forEach((id) => { const l = loc[id], b = byId[id]; if (!b) byId[id] = { a: l.a, c: l.c, done: l.c > 0, t: l.t || 0 }; else b.t = Math.max(b.t || 0, l.t || 0); });
    const allowed = CHP.allowedYears ? CHP.allowedYears() : null, own = profile && profile.year;
    const pool = CHP.modules.filter((m) => !m.custom && (!allowed || allowed.includes(m.year)));
    const out = [], used = new Set(), now = Date.now();
    const add = (m, kind, why) => { if (m && !used.has(m.id) && out.length < max) { used.add(m.id); out.push({ m, kind, why }); } };
    // a) struggling: tried at least twice, accuracy under 50%
    pool.filter((m) => byId[m.id] && byId[m.id].a >= 2 && byId[m.id].c / byId[m.id].a < 0.5).sort((a, b) => byId[a.id].c / byId[a.id].a - byId[b.id].c / byId[b.id].a)
      .slice(0, 2).forEach((m) => add(m, 'again', `${T('Practise again')}: ${byId[m.id].c}/${byId[m.id].a} ${T('correct so far')}`));
    // b) spaced review: done more than 7 days ago
    pool.filter((m) => byId[m.id] && byId[m.id].done && byId[m.id].t && now - byId[m.id].t > 7 * 864e5).sort((a, b) => byId[a.id].t - byId[b.id].t)
      .slice(0, 2).forEach((m) => add(m, 'review', `${T('Quick refresh')}: ${Math.round((now - byId[m.id].t) / 864e5)} ${T('days since you practised')}`));
    // c) new formulas from my own class, one per subject in turn
    const fresh = pool.filter((m) => !byId[m.id] && (!own || m.year === own));
    const subj = Object.keys(CHP.SUBJECTS); let i = 0;
    while (out.length < max && fresh.length) { const s = subj[i++ % subj.length]; const k = fresh.findIndex((m) => m.subject === s); if (k >= 0) add(fresh.splice(k, 1)[0], 'new', T('New for your class')); else if (i > subj.length * 3) add(fresh.shift(), 'new', T('New for your class')); }
    // d) look ahead to the next class when the own class is finished
    if (out.length < max) pool.filter((m) => !byId[m.id]).slice(0, max).forEach((m) => add(m, 'ahead', T('Look ahead')));
    return out;
  };
  AI.nextStepsHTML = (list) => list.length ? `<ul class="ai-next">${list.map((x) => `<li class="k-${x.kind}"><a href="#m-${x.m.id}"><b>${esc(x.m.title)}</b> <small>${x.m.year}</small></a><span>${esc(x.why)}</span></li>`).join('')}</ul>`
    : `<p class="muted-p">${T('Practise a few formulas and your next steps will appear here.')}</p>`;

  /* =====================================================================
     3. Teacher: class insights and early warning
     ===================================================================== */
  AI.classInsights = function (members, progress) {
    const now = Date.now(), byStu = {}, byMod = {};
    members.forEach((s) => (byStu[s.id] = { s, a: 0, c: 0, done: 0, last: 0 }));
    progress.forEach((r) => {
      const st = byStu[r.student_id]; const t = r.updated_at ? Date.parse(r.updated_at) : 0;
      if (st) { st.a += r.attempts || 0; st.c += r.correct || 0; if (r.completed) st.done++; st.last = Math.max(st.last, t); }
      const md = (byMod[r.module_id] = byMod[r.module_id] || { a: 0, c: 0, n: 0 }); md.a += r.attempts || 0; md.c += r.correct || 0; md.n++;
    });
    const list = Object.values(byStu);
    const doneSorted = list.map((x) => x.done).sort((a, b) => a - b), median = doneSorted.length ? doneSorted[Math.floor(doneSorted.length / 2)] : 0;
    const risk = list.map((x) => {
      const why = [];
      if (!x.a) why.push(T('has not practised yet'));
      else if (x.last && now - x.last > 7 * 864e5) why.push(`${T('no practice for')} ${Math.round((now - x.last) / 864e5)} ${T('days')}`);
      if (x.a >= 5 && x.c / x.a < 0.5) why.push(`${T('accuracy')} ${Math.round((100 * x.c) / x.a)}%`);
      if (median >= 4 && x.done < median / 2) why.push(`${x.done} ${T('formulas done (class median')} ${median})`);
      return { ...x, why, level: why.length >= 2 ? 'high' : why.length ? 'mid' : 'ok' };
    }).filter((x) => x.why.length).sort((a, b) => b.why.length - a.why.length);
    const hard = Object.keys(byMod).map((id) => ({ m: CHP.modules.find((x) => x.id === id), ...byMod[id] })).filter((x) => x.m && x.a >= 3)
      .map((x) => ({ ...x, acc: x.c / x.a })).sort((a, b) => a.acc - b.acc).slice(0, 5);
    const active = list.filter((x) => x.last && now - x.last < 7 * 864e5).length;
    const acc = list.reduce((s, x) => s + x.c, 0) / Math.max(1, list.reduce((s, x) => s + x.a, 0));
    let summary = members.length ? `${active} ${T('of')} ${members.length} ${T('students practised in the last 7 days.')}` : T('No students in this class yet.');
    if (progress.length) summary += ` ${T('Average accuracy')}: ${Math.round(acc * 100)}%.`;
    if (hard[0] && hard[0].acc < 0.6) summary += ` ${T('Hardest formula so far')}: “${hard[0].m.title}” (${Math.round(hard[0].acc * 100)}% ${T('correct')}).`;
    if (risk.length) summary += ` ${risk.length} ${risk.length > 1 ? T('students may need help.') : T('student may need help.')}`;
    return { summary, risk, hard, active };
  };
  AI.insightsHTML = function (ins) {
    const L = CHP.LEARN || {};
    return `<p class="ai-summary">🤖 ${esc(ins.summary)}</p>
      <div class="tp-grid">
        <section class="tp-card"><h3>🆘 ${T('Early warning')}</h3>${ins.risk.length ? `<ul class="tp-list">${ins.risk.slice(0, 12).map((x) => `<li><span class="risk ${x.level}">${x.level === 'high' ? T('High') : T('Watch')}</span> <b>${esc(x.s.full_name || x.s.username || '—')}</b><br><small>${x.why.map(esc).join(' · ')}</small></li>`).join('')}</ul>` : `<p class="muted-p">${T('Nobody is flagged right now.')}</p>`}</section>
        <section class="tp-card wide"><h3>🧩 ${T('Formulas the class finds hardest')}</h3>${ins.hard.length ? ins.hard.map((x) => { const l = L[x.m.id] || {}; return `<div class="ai-hard"><div><a href="#m-${x.m.id}"><b>${esc(x.m.title)}</b></a> <small>${x.m.year} · ${Math.round(x.acc * 100)}% ${T('correct')} · ${x.a} ${T('attempts')}</small></div>${l.mistakes && l.mistakes.length ? `<p><b>${T('Re-teach idea')}:</b> ${T('start with the common mistake')} “${esc(l.mistakes[0])}”${l.analogy ? `, ${T('then use the picture')}: ${esc(plain(l.analogy)).slice(0, 160)}` : ''}.</p>` : ''}<div class="tp-row"><a class="btn small" href="#m-${x.m.id}">${T('Open the formula')}</a><a class="btn small" href="#assign">${T('Set as homework')}</a></div></div>`; }).join('') : `<p class="muted-p">${T('Not enough practice data yet (each formula needs at least 3 attempts).')}</p>`}</section>
      </div>`;
  };

  /* =====================================================================
     4. Content auto-check of every module (for reviewers)
     ===================================================================== */
  const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' };
  const numsIn = (s) => (plain(s).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, (m) => '^' + m.split('').map((c) => SUP[c]).join(''))
    .replace(/(\d),(\d{3})/g, '$1$2').replace(/(\d)[\s ](\d{3})\b/g, '$1$2').replace(/(\d)[\s ](\d{3})\b/g, '$1$2')
    .replace(/\s*[×x]\s*10\s*\^\s*([−-])?\s*(\d+)/g, (m, neg, e) => 'e' + (neg ? '-' : '') + e)
    .match(/-?\d+(?:\.\d+)?(?:e-?\d+)?/g) || []).map(Number);
  const badPow = (s) => /[1-9]\.\d+\s*×\s*10(-\d+|[1-9]\b|[1-9]\d\b)/.test(String(s || '').replace(/<sup>[^<]*<\/sup>/g, ''));
  AI.checkModule = function (m) {
    const out = [], add = (sev, msg) => out.push([sev, msg]);
    if (!m.title || !m.formula) add('high', 'Title or formula missing');
    if (!m.summary || plain(m.summary).length < 25) add('low', 'Summary missing or very short');
    const p = {};
    (m.params || []).forEach((pr) => {
      p[pr.id] = pr.value;
      if (!(pr.min < pr.max)) add('high', `Slider “${pr.label || pr.id}”: min is not below max`);
      if (pr.value < pr.min || pr.value > pr.max) add('mid', `Slider “${pr.label || pr.id}”: starting value ${pr.value} is outside ${pr.min}–${pr.max}`);
      if (pr.step != null && !(pr.step > 0)) add('mid', `Slider “${pr.label || pr.id}”: step must be above 0`);
    });
    if (m.live) {
      try { const r = m.live(p, {}); const res = (r && r.results) || []; if (!res.length) add('mid', 'Live calculation returns no result'); res.forEach((x) => { if (typeof x[1] === 'number' && !isFinite(x[1])) add('high', `Live result “${plain(x[0])}” is not a finite number with the starting values`); }); }
      catch (e) { add('high', 'Live calculation fails: ' + e.message); }
    }
    if (m.predict) { const pr = m.predict; if (!pr.options || pr.answer == null || pr.answer < 0 || pr.answer >= pr.options.length) add('high', 'Predict question: answer index is not one of the options'); }
    if (typeof m.practice === 'function') {
      let bad = 0, mism = 0, nosol = 0, pow = 0, thrown = '';
      for (let i = 0; i < 12; i++) {
        let q; try { q = m.practice(); } catch (e) { thrown = e.message; break; }
        if (!q || !q.q || !isFinite(q.answer)) { bad++; continue; }
        if (!q.solution || !q.solution.length) { nosol++; continue; }
        if (q.solution.some(badPow) || badPow(q.q)) { pow++; continue; }
        const last = q.solution.slice(-2).join(' '), ns = numsIn(last), tol = Math.max(q.tol == null ? 0.02 : q.tol, 0.011);
        if (ns.length && !ns.some((x) => near(x, q.answer, tol) || near(x, Math.abs(q.answer), tol))) mism++;
      }
      if (thrown) add('high', 'Practice question generator fails: ' + thrown);
      if (bad) add('high', `${bad} of 12 practice questions have no valid answer`);
      if (nosol) add('mid', `${nosol} of 12 practice questions have no worked solution`);
      if (pow) add('mid', `Powers of ten are shown wrongly in ${pow} of 12 questions (for example “2.93 × 106” instead of “2.93 × 10⁶”)`);
      if (mism >= 3) add('mid', `${mism} of 12 worked solutions end with a number that differs from the marked answer — check rounding or the answer`);
    } else add('mid', 'No practice questions');
    if (CHP.tm) { const miss = ['fr', 'rw'].filter((lg) => !CHP.tm(m, lg, 'title')); if (miss.length) add('low', 'No translation of the title yet: ' + miss.join(', ').toUpperCase()); }
    return out;
  };
  AI.checkAll = function (mods, onProgress) {
    return new Promise((resolve) => {
      const res = [], seenT = {}; let i = 0;
      mods.forEach((m) => { const k = m.year + '|' + plain(m.title).toLowerCase().trim(); (seenT[k] = seenT[k] || []).push(m.id); });
      const step = () => {
        const end = Math.min(mods.length, i + 25);
        for (; i < end; i++) { const m = mods[i], iss = AI.checkModule(m); const k = m.year + '|' + plain(m.title).toLowerCase().trim(); if (seenT[k].length > 1) iss.unshift(['mid', 'Same title as another formula in this class: ' + seenT[k].filter((x) => x !== m.id).join(', ')]); res.push({ m, issues: iss }); }
        if (onProgress) onProgress(i, mods.length);
        if (i < mods.length) setTimeout(step, 0); else resolve(res);
      };
      step();
    });
  };

  /* =====================================================================
     5. Lesson plan and quiz generator
     ===================================================================== */
  AI.lessonPlan = function (mods, opt = {}) {
    const L = CHP.LEARN || {}, mins = opt.minutes || 40;
    const share = (k) => Math.max(5, Math.round(mins * k));
    const sec = (title, body) => `<section class="lp-sec"><h4>${title}</h4>${body}</section>`;
    const blocks = mods.map((m, idx) => {
      const l = L[m.id] || {}; let qs = []; try { qs = [0, 1, 2].map(() => m.practice()).filter((q) => q && q.q); } catch (e) { qs = []; }
      const vars = (m.vars || []).slice(0, 6).map((v) => `<li><b>${esc(plain(v.sym || ''))}</b> — ${esc(v.name)}${v.unit ? ' (' + esc(v.unit) + ')' : ''}</li>`).join('');
      return `<div class="lp-mod"><h3>${idx + 1}. ${esc(m.title)} <small>${m.year} · ${esc(m.topic || '')}</small></h3>
        ${sec(`🎯 ${T('Learning objectives')}`, `<ul><li>${T('Explain in words what the formula means')}: ${esc(plain(m.summary)).slice(0, 220)}</li><li>${T('Use')} <code>${esc(plain(m.formula))}</code> ${T('to calculate an unknown value, with correct units')}.</li><li>${T('Connect the formula to a real situation in Rwanda.')}</li></ul>`)}
        ${m.predict ? sec(`💡 ${T('Starter')} (${share(0.12)} min) — ${T('predict first')}`, `<p>${esc(m.predict.q)}</p><ol type="A">${m.predict.options.map((o) => `<li>${esc(o)}</li>`).join('')}</ol><p class="lp-key">${T('Answer')}: ${esc(m.predict.options[m.predict.answer])}. ${esc(m.predict.why || '')}</p>`) : ''}
        ${sec(`📖 ${T('Teach')} (${share(0.25)} min)`, `<p><code>${esc(plain(m.formula))}</code></p>${vars ? `<ul>${vars}</ul>` : ''}${l.analogy ? `<p><b>${T('Everyday picture')}:</b> ${esc(plain(l.analogy))}</p>` : ''}${l.steps ? `<ol>${l.steps.slice(0, 5).map((s) => `<li>${esc(plain(s))}</li>`).join('')}</ol>` : ''}<p>${T('Show the live simulation in Present mode and move one slider at a time.')}</p>`)}
        ${qs[0] ? sec(`✍️ ${T('Guided practice')} (${share(0.2)} min)`, `<p>${qs[0].q}</p><div class="lp-key">${(qs[0].solution || []).map((s) => `<div>${s}</div>`).join('')}</div>`) : ''}
        ${l.used || (m.real && m.real.title) ? sec(`🌍 ${T('Real life')}`, l.used ? `<ul>${l.used.slice(0, 2).map((u) => `<li><b>${esc(u[0])}:</b> ${esc(plain(u[1]))}</li>`).join('')}</ul>` : `<p>${esc(m.real.title)}</p>`) : ''}
        ${l.mistakes ? sec(`⚠️ ${T('Common mistakes to watch')}`, `<ul>${l.mistakes.slice(0, 3).map((x) => `<li>${esc(plain(x))}</li>`).join('')}</ul>`) : ''}
        ${qs.length > 1 ? sec(`🚪 ${T('Exit ticket')} (${share(0.15)} min)`, `<ol>${qs.slice(1).map((q) => `<li>${q.q} <span class="lp-key">→ ${f(q.answer, 4)} ${esc(q.unit || '')}</span></li>`).join('')}</ol>`) : ''}
      </div>`;
    }).join('');
    return `<div class="lp"><h2>${esc(opt.title || T('Lesson plan'))}</h2><p class="muted-p">${opt.cls ? esc(opt.cls) + ' · ' : ''}${mins} ${T('minutes')} · ${T('generated from CHP lessons — adapt it to your class')}</p>${blocks}
      ${sec(`🏠 ${T('Homework idea')}`, `<p>${T('Assign the practice questions of these formulas, or a real-life project, from Homework and projects.')}</p>`)}</div>`;
  };
  AI.quizQuestions = function (mods, perFormula = 2) {
    const Q = [];
    mods.forEach((m) => {
      if (m.predict && m.predict.options && m.predict.options.length >= 2) { const opts = m.predict.options.slice(0, 4); while (opts.length < 4) opts.push(''); Q.push({ type: 'mc', q: m.predict.q, opts, correct: Math.min(m.predict.answer, 3) }); }
      if (typeof m.practice === 'function') Q.push({ type: 'formula', module_id: m.id, n: perFormula });
    });
    return Q;
  };

  /* =====================================================================
     6. Voice: read aloud and speak a question (browser speech, works offline on many phones)
     ===================================================================== */
  const LANGS = { en: 'en-GB', fr: 'fr-FR', rw: 'rw-RW' };
  AI.canSpeak = () => 'speechSynthesis' in window;
  AI.canListen = () => !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  AI.speak = function (text) {
    if (!AI.canSpeak()) return false;
    const lg = LANGS[CHP.lang ? CHP.lang() : 'en'] || 'en-GB';
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(plain(text).replace(/[→←✅✏️⏳💡🎯📖✍️🌍⚠️🚪]/g, '').slice(0, 1200));
    const voices = speechSynthesis.getVoices(); const v = voices.find((x) => x.lang === lg) || voices.find((x) => x.lang && x.lang.slice(0, 2) === lg.slice(0, 2));
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = lg === 'rw-RW' ? 'en-GB' : lg;
    u.rate = 0.95; speechSynthesis.speak(u); return true;
  };
  AI.listen = function (onText, onEnd) {
    const R = window.SpeechRecognition || window.webkitSpeechRecognition; if (!R) return null;
    const r = new R(); r.lang = LANGS[CHP.lang ? CHP.lang() : 'en'] || 'en-GB'; r.interimResults = false; r.maxAlternatives = 1;
    r.onresult = (e) => onText(e.results[0][0].transcript); r.onend = () => onEnd && onEnd(); r.onerror = () => onEnd && onEnd();
    try { r.start(); } catch (e) { return null; } return r;
  };

  /* =====================================================================
     7. Optional online AI (Supabase Edge Function "chp-ai")
     ===================================================================== */
  AI.onlineReady = () => {
    const C = window.CHP_CONFIG || {};
    return !!(C.aiFunction && C.supabaseUrl && navigator.onLine && CHP.db && CHP.db.mode === 'cloud' && CHP.db.profile);
  };
  AI.cloud = async function (task, payload) {
    if (!AI.onlineReady()) throw new Error(T('Online AI is not available right now.'));
    const C = window.CHP_CONFIG, token = CHP.db.accessToken ? await CHP.db.accessToken() : null;
    if (!token) throw new Error(T('Please sign in again.'));
    const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 40000);
    try {
      const r = await fetch(C.supabaseUrl.replace(/\/$/, '') + '/functions/v1/chp-ai', { method: 'POST', signal: ctrl.signal, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token, apikey: C.supabaseKey }, body: JSON.stringify(Object.assign({ task, lang: CHP.lang ? CHP.lang() : 'en' }, payload)) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || T('The online AI could not answer. Try again later.'));
      return j;
    } catch (e) { throw new Error(e.name === 'AbortError' ? T('The online AI took too long. Try again.') : e.message); } finally { clearTimeout(timer); }
  };
  /* shrink a photo before sending it (keeps data use low) */
  AI.photoData = (file) => new Promise((resolve, reject) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => { const k = Math.min(1, 1100 / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); resolve(c.toDataURL('image/jpeg', 0.8).split(',')[1]); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error(T('Could not read this photo.'))); };
    img.src = url;
  });
  AI.renderAnswer = (text) => esc(text).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\n{2,}/g, '</p><p>').replace(/\n/g, '<br>');
})();
