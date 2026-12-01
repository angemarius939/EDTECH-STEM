/* CHP homework and real-life project assignments, plus the translation review queue.
   Teachers: #assign — set homework (practice questions on chosen formulas) or a real-life project for a class, with a due date, then see every submission.
   Students: #homework — see work set by their teachers, answer the questions, explain the symbols, or do the project and submit the result.
   Teachers: #trreview — check the draft French and Kinyarwanda titles and summaries quickly, page by page. */
(function () {
  'use strict';
  const DB = CHP.db, U = CHP.util, f = (x) => (typeof x === 'number' ? U.fmt(x, 4) : x);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const T = (k) => (CHP.t ? CHP.t(k) : k);
  const YEARS = CHP.YEARS.map((y) => y[0]), ORDER = YEARS;
  const yname = (y) => (CHP.YEARS.find((x) => x[0] === y) || [y, y])[1];
  const PJ = () => CHP.PROJECTS || [];
  const fitsLevel = (lv, y) => { const m = lv.split(/[–-]/); const a = ORDER.indexOf(m[0].trim()), b = ORDER.indexOf((m[1] || m[0]).trim()), w = ORDER.indexOf(y); return w >= a && w <= b; };
  const page = (app, crumb, body) => { app.innerHTML = `<div class="acct"><div class="wrap crumbs"><button data-home>${T('All formulas')}</button><span>/</span><span>${crumb}</span></div>${DB.mode === 'cloud' ? '' : `<div class="wrap notice">${T('Working on this device only: your work is saved in this browser until the online database is reachable.')}</div>`}${body}</div>`; app.querySelector('[data-home]').addEventListener('click', () => (location.hash = '#home')); };
  const need = (role) => { if (!DB.profile) { location.hash = '#account'; return false; } if (role && DB.profile.role !== role) { location.hash = DB.profile.role === 'teacher' ? '#teacher' : '#student'; return false; } return true; };
  const flash = (el, msg, bad) => { el.textContent = msg; el.className = 'aflash ' + (bad ? 'bad' : 'ok'); };
  const today = () => new Date().toISOString().slice(0, 10);
  const itemsOf = (a) => (a.kind === 'project' ? (a.project_ids || []).map((id) => 'proj-' + id) : (a.module_ids || []).map((id) => 'hw-' + id));
  const itemTitle = (it) => { if (it.startsWith('proj-')) { const p = PJ().find((x) => x.id === it.slice(5)); return p ? p.icon + ' ' + p.title : it; } const m = CHP.modules.find((x) => x.id === it.slice(3)); return m ? m.title : it; };

  /* ================= teacher: set homework or a project ================= */
  async function renderAssign(app) {
    await DB.ready; if (!need('teacher')) return;
    let cls = [], asg = []; try { [cls, asg] = await Promise.all([DB.myClasses(), DB.assignments()]); } catch (e) { /* offline */ }
    page(app, T('Homework and projects'), `
      <div class="wrap mhead"><div><div class="tag">👩🏽‍🏫 ${T('Teacher')}</div><h1>${T('Homework and projects')}</h1><p class="inwords">${T('Set homework from any formula (students answer practice questions and explain the symbols) or ask a class to do a real-life project and send you the result. Follow every submission here.')}</p></div>
        <div class="mnav"><a class="btn" href="#teacher">${T('Teacher dashboard')}</a></div></div>
      ${cls.length ? '' : `<div class="wrap notice">${T('Create a class first on the teacher dashboard, then come back to set work.')}</div>`}
      <div class="wrap agrid">
        <section class="panel wide"><div class="sub-h">${T('Set new work')}</div>
          <form id="af" class="aform">
            <div class="aform inline"><label>${T('Class')}<select name="cls">${cls.map((c) => `<option value="${c.id}" data-y="${c.year}">${esc(c.name)} · ${c.year}</option>`).join('')}</select></label>
              <label>${T('Type of work')}<select name="kind"><option value="homework">📝 ${T('Homework: practice questions')}</option><option value="project">🛠️ ${T('Real-life project')}</option></select></label>
              <label>${T('Due date')}<input type="date" name="due" min="${today()}"></label></div>
            <label>${T('Title')}<input name="title" required maxlength="80" placeholder="${T('e.g. Week 3 homework: density')}"></label>
            <label>${T('Instructions for students')}<textarea name="ins" rows="2" maxlength="600" placeholder="${T('e.g. Do the questions, then explain each symbol in your own words.')}"></textarea></label>
            <div id="hwpick"><div class="aform inline"><label>${T('Questions per formula')}<select name="nq">${[1, 2, 3, 4, 5].map((n) => `<option ${n === 3 ? 'selected' : ''}>${n}</option>`).join('')}</select></label><label class="grow">${T('Find formulas')}<input id="aq" placeholder="${T('search, e.g. speed')}"></label></div><div id="alist" class="pickl"></div></div>
            <div id="pjpick" hidden><label class="grow">${T('Find a project')}<input id="pq" placeholder="${T('search, e.g. solar')}"></label><div id="plist" class="pickl"></div></div>
            <p class="muted-p" id="asel">${T('Nothing chosen yet.')}</p>
            <div class="physbtns"><button class="btn primary">${T('Assign to the class')}</button></div><p class="aflash" id="af-m"></p>
          </form></section>
        <section class="panel wide"><div class="sub-h">${T('Work I have set')}</div><div id="alistset">${asg.length ? '' : `<p class="muted-p">${T('No homework or projects yet.')}</p>`}</div></section>
        <section class="panel wide" id="asubs" hidden></section>
      </div>`);
    const F = document.getElementById('af'); if (!F) return;
    const chosenM = new Set(), chosenP = new Set();
    const year = () => { const o = F.cls.selectedOptions[0]; return o ? o.dataset.y : 'S1'; };
    const showSel = () => { const a = F.kind.value === 'project' ? [...chosenP].map((id) => 'proj-' + id) : [...chosenM].map((id) => 'hw-' + id); document.getElementById('asel').innerHTML = a.length ? `${T('Chosen')}: ${a.map((x) => `<span class="chip">${esc(itemTitle(x))}</span>`).join(' ')}` : T('Nothing chosen yet.'); };
    const listM = () => { const q = document.getElementById('aq').value.toLowerCase(), y = year(), i = YEARS.indexOf(y);
      const mods = CHP.modules.filter((m) => { const j = YEARS.indexOf(m.year); return Math.abs(j - i) <= 1 && (!q || (m.title + ' ' + m.topic).toLowerCase().includes(q)); }).slice(0, 60);
      document.getElementById('alist').innerHTML = mods.map((m) => `<label class="pick"><input type="checkbox" data-m="${m.id}" ${chosenM.has(m.id) ? 'checked' : ''}> <b>${esc(m.title)}</b> <small>${m.year} · ${esc(m.topic)}</small></label>`).join('') || `<p class="muted-p">${T('No match.')}</p>`;
      document.querySelectorAll('[data-m]').forEach((c) => c.addEventListener('change', () => { if (c.checked) { if (chosenM.size >= 10) { c.checked = false; return; } chosenM.add(c.dataset.m); } else chosenM.delete(c.dataset.m); showSel(); })); };
    const listP = () => { const q = document.getElementById('pq').value.toLowerCase(), y = year();
      const pj = PJ().filter((p) => fitsLevel(p.level, y) && (!q || (p.title + ' ' + p.goal).toLowerCase().includes(q)));
      document.getElementById('plist').innerHTML = pj.map((p) => `<label class="pick"><input type="checkbox" data-p="${p.id}" ${chosenP.has(p.id) ? 'checked' : ''}> ${p.icon} <b>${esc(p.title)}</b> <small>${p.lab === 'chem' ? T('Chemistry') : T('Physics')} · ${p.level}</small></label>`).join('') || `<p class="muted-p">${T('No match.')}</p>`;
      document.querySelectorAll('[data-p]').forEach((c) => c.addEventListener('change', () => { if (c.checked) { if (chosenP.size >= 5) { c.checked = false; return; } chosenP.add(c.dataset.p); } else chosenP.delete(c.dataset.p); showSel(); })); };
    F.kind.addEventListener('change', () => { const pr = F.kind.value === 'project'; document.getElementById('hwpick').hidden = pr; document.getElementById('pjpick').hidden = !pr; showSel(); });
    F.cls.addEventListener('change', () => { listM(); listP(); });
    document.getElementById('aq').addEventListener('input', listM); document.getElementById('pq').addEventListener('input', listP); listM(); listP();
    F.addEventListener('submit', async (e) => { e.preventDefault(); const msg = document.getElementById('af-m');
      const kind = F.kind.value, ids = kind === 'project' ? [...chosenP] : [...chosenM];
      if (!F.cls.value) return flash(msg, T('Create a class first.'), true);
      if (!ids.length) return flash(msg, kind === 'project' ? T('Choose at least one project.') : T('Choose at least one formula.'), true);
      try { await DB.saveAssignment({ class_id: F.cls.value, kind, title: F.title.value.trim(), instructions: F.ins.value.trim(), module_ids: kind === 'homework' ? ids : [], project_ids: kind === 'project' ? ids : [], questions: +F.nq.value, due_date: F.due.value || null });
        flash(msg, T('Assigned! Students in the class will see it under “My homework”.')); setTimeout(() => renderAssign(app), 900); } catch (er) { flash(msg, er.message, true); } });
    const box = document.getElementById('alistset');
    if (asg.length) box.innerHTML = asg.map((a) => { const c = cls.find((x) => x.id === a.class_id); return `<div class="lesson"><b>${a.kind === 'project' ? '🛠️' : '📝'} ${esc(a.title)}</b> <small>${esc(c ? c.name : '')}${a.due_date ? ' · ' + T('due') + ' ' + esc(a.due_date) : ''}</small>${a.instructions ? `<p>${esc(a.instructions)}</p>` : ''}<ol>${itemsOf(a).map((it) => `<li>${esc(itemTitle(it))}</li>`).join('')}</ol><button class="btn small" data-subs="${a.id}">${T('See submissions')}</button> ${a.kind !== 'project' && CHP.printWorksheet ? `<button class="btn small" data-aprint="${a.id}">🖨️ ${T('Print worksheet')}</button> ` : ''}<button class="btn small" data-adel="${a.id}">${T('Delete')}</button></div>`; }).join('');
    box.querySelectorAll('[data-aprint]').forEach((b) => b.addEventListener('click', () => { const a = asg.find((x) => x.id === b.dataset.aprint); CHP.printWorksheet(a.module_ids || [], a.title, { questions: a.questions || 3 }); }));
    box.querySelectorAll('[data-adel]').forEach((b) => b.addEventListener('click', async () => { if (confirm(T('Delete this work and all its submissions?'))) { await DB.deleteAssignment(b.dataset.adel); renderAssign(app); } }));
    box.querySelectorAll('[data-subs]').forEach((b) => b.addEventListener('click', () => subs(asg.find((a) => a.id === b.dataset.subs))));
    async function subs(a) {
      const sec = document.getElementById('asubs'); sec.hidden = false; sec.innerHTML = '…'; sec.scrollIntoView({ behavior: 'smooth' });
      let mem = [], rows = []; try { [mem, rows] = await Promise.all([DB.classMembers(a.class_id), DB.assignmentSubmissions(a.id)]); } catch (e) { sec.innerHTML = esc(e.message); return; }
      const items = itemsOf(a), cell = (sid, it) => { const r = rows.find((x) => x.student_id === sid && x.item_id === it); return r ? `<button class="linkbtn" data-sv="${r.id}">${r.score != null ? Math.round(r.score) + '%' : '✓'}</button>` : '—'; };
      const names = new Map(mem.map((s) => [s.id, s.full_name])); rows.forEach((r) => { if (!names.has(r.student_id)) names.set(r.student_id, r.student_name || '?'); });
      const done = (sid) => items.filter((it) => rows.some((x) => x.student_id === sid && x.item_id === it)).length;
      sec.innerHTML = `<div class="sub-h">${T('Submissions')} · ${esc(a.title)}</div>${names.size ? `<div class="ptable"><table><thead><tr><th>${T('Student')}</th><th>${T('Done')}</th>${items.map((it) => `<th title="${esc(itemTitle(it))}">${esc(itemTitle(it).slice(0, 18))}</th>`).join('')}</tr></thead><tbody>${[...names].map(([sid, nm]) => `<tr><td>${esc(nm)}</td><td>${done(sid)}/${items.length}</td>${items.map((it) => `<td>${cell(sid, it)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : `<p class="muted-p">${T('No students in this class yet.')}</p>`}<div id="sv"></div>`;
      sec.querySelectorAll('[data-sv]').forEach((b) => b.addEventListener('click', () => { const r = rows.find((x) => x.id === b.dataset.sv); let ans = r.answer; try { const j = JSON.parse(r.answer); if (Array.isArray(j)) ans = '<ol>' + j.map((q) => `<li>${q.q}<br>${T('Answer given')}: <b>${esc(q.given)}</b> ${q.ok ? '✅' : '❌ (' + T('correct') + ': ' + esc(q.answer) + ')'}</li>`).join('') + '</ol>'; } catch (e) { ans = esc(ans || ''); }
        document.getElementById('sv').innerHTML = `<div class="tcard"><b>${esc(names.get(r.student_id) || '')}</b> · ${esc(itemTitle(r.item_id))} · ${r.score != null ? Math.round(r.score) + '%' : ''} <small>${esc((r.created_at || '').slice(0, 16).replace('T', ' '))}</small><div>${ans}</div>${r.reflection ? `<p><b>${T('Explanation / reflection')}:</b><br>${esc(r.reflection).replace(/\n/g, '<br>')}</p>` : ''}</div>`; }));
    }
  }

  /* ================= student: my homework ================= */
  async function renderHomework(app) {
    await DB.ready; if (!need('student')) return;
    let asg = [], mine = []; try { [asg, mine] = await Promise.all([DB.assignments(), DB.mySubmissions()]); } catch (e) { /* offline */ }
    let open = null; try { open = sessionStorage.getItem('chp:hwopen'); } catch (e) { /* ignore */ }
    const doneN = (a) => itemsOf(a).filter((it) => mine.some((s) => s.assignment_id === a.id && s.item_id === it)).length;
    page(app, T('My homework'), `
      <div class="wrap mhead"><div><div class="tag">🎒 ${T('Student')}</div><h1>${T('My homework')}</h1><p class="inwords">${T('Work set by your teachers: practice questions on formulas and real-life projects. Submit each part and your teacher will see your answers.')}</p></div>
        <div class="mnav"><a class="btn" href="#student">${T('My learning')}</a></div></div>
      <div class="wrap">${asg.length ? asg.map((a) => { const n = itemsOf(a).length, d = doneN(a), late = a.due_date && a.due_date < today() && d < n; return `<div class="panel hwcard ${open === a.id ? 'open' : ''}"><div class="hwhead"><div><b>${a.kind === 'project' ? '🛠️' : '📝'} ${esc(a.title)}</b><br><small>${a.due_date ? (late ? '⚠️ ' : '') + T('due') + ' ' + esc(a.due_date) + ' · ' : ''}${d}/${n} ${T('submitted')}</small></div><button class="btn ${open === a.id ? '' : 'primary'}" data-open="${a.id}">${open === a.id ? T('Close') : d === n ? T('Review') : T('Start')}</button></div><div class="hwbody" id="hw-${a.id}"></div></div>`; }).join('') : `<div class="panel"><p class="muted-p">${T('No homework yet. When your teacher sets work for your class, it appears here. Make sure you have joined your class with its code.')}</p></div>`}</div>`);
    app.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => { try { if (open === b.dataset.open) sessionStorage.removeItem('chp:hwopen'); else sessionStorage.setItem('chp:hwopen', b.dataset.open); } catch (e) { /* ignore */ } renderHomework(app); }));
    const a = asg.find((x) => x.id === open); if (!a) return;
    const body = document.getElementById('hw-' + a.id);
    body.innerHTML = `${a.instructions ? `<p class="aim"><b>${T('Your teacher says')}:</b> ${esc(a.instructions)}</p>` : ''}` + itemsOf(a).map((it, k) => {
      const sub = mine.find((s) => s.assignment_id === a.id && s.item_id === it);
      if (it.startsWith('proj-')) { const p = PJ().find((x) => x.id === it.slice(5)); if (!p) return '';
        return `<div class="tcard"><h3>${p.icon} ${esc(p.title)} ${sub ? `<span class="chip ok">✅ ${Math.round(sub.score || 0)}/100</span>` : ''}</h3><p>${esc(p.goal)}</p>${p.target ? `<p class="aim tgt">🎯 ${esc(p.target)}</p>` : ''}<p class="muted-p">${T('Plan it, predict, make it, answer the three reflection questions, then press “Submit to my teacher”. You can submit again to improve your score.')}</p><button class="btn primary" data-proj="${p.id}" data-lab="${p.lab}">${sub ? T('Do it again') : T('Start this project')}</button></div>`; }
      const m = CHP.modules.find((x) => x.id === it.slice(3)); if (!m) return '';
      const qs = []; for (let i = 0; i < (a.questions || 3); i++) { try { qs.push(m.practice()); } catch (e) { /* skip */ } }
      body._qs = body._qs || {}; body._qs[it] = qs;
      return `<div class="tcard" data-item="${it}"><h3>📐 ${esc(m.title)} ${sub ? `<span class="chip ok">✅ ${Math.round(sub.score || 0)}%</span>` : ''}</h3><p><a href="#m-${m.id}">${T('Study this formula first (Step by step tab)')}</a></p>
        ${qs.map((q, i) => `<div class="hwq"><p><b>${i + 1}.</b> ${q.q}</p><input class="hwin" data-i="${i}" inputmode="decimal" placeholder="${T('Your answer')}${q.unit ? ' (' + esc(q.unit) + ')' : ''}"></div>`).join('')}
        <label class="pc"><span>${T('In your own words: what does each letter in the formula stand for, and why is this the right formula?')}</span><textarea class="hwref" rows="3" maxlength="800">${sub && sub.reflection ? esc(sub.reflection) : ''}</textarea></label>
        <button class="btn primary" data-submit="${it}">${sub ? T('Submit again') : T('Submit my answers')}</button><p class="aflash"></p><div class="hwres"></div></div>`;
    }).join('');
    body.querySelectorAll('[data-proj]').forEach((b) => b.addEventListener('click', () => { try { sessionStorage.setItem('chp:hw', JSON.stringify({ aid: a.id, pid: b.dataset.proj })); sessionStorage.setItem('chp:proj', b.dataset.proj); } catch (e) { /* ignore */ } location.hash = b.dataset.lab === 'chem' ? '#chemprojects' : '#physprojects'; }));
    body.querySelectorAll('[data-submit]').forEach((b) => b.addEventListener('click', async () => {
      const card = b.closest('[data-item]'), it = b.dataset.submit, qs = body._qs[it], msg = card.querySelector('.aflash');
      const res = qs.map((q, i) => { const raw = card.querySelector(`.hwin[data-i="${i}"]`).value.trim().replace(/\s/g, '').replace(',', '.'), v = parseFloat(raw); const tol = q.tol != null ? q.tol : 0.02, abs = q.abs != null ? q.abs : 1e-9; const ok = isFinite(v) && Math.abs(v - q.answer) <= Math.max(abs, Math.abs(q.answer) * tol); return { q: q.q, given: raw, answer: f(q.answer) + (q.unit ? ' ' + q.unit : ''), ok, solution: q.solution }; });
      if (res.some((r) => !r.given)) return flash(msg, T('Answer every question first.'), true);
      const ref = card.querySelector('.hwref').value.trim(); if (ref.length < 15) return flash(msg, T('Please also write your explanation (at least one sentence).'), true);
      const score = (100 * res.filter((r) => r.ok).length) / res.length;
      try { await DB.submitWork(a.id, it, score, JSON.stringify(res.map(({ q, given, answer, ok }) => ({ q, given, answer, ok }))), ref);
        flash(msg, `${T('Submitted!')} ${T('Score')}: ${Math.round(score)}%`);
        card.querySelector('.hwres').innerHTML = res.map((r, i) => `<div class="tex">${i + 1}. ${r.ok ? '✅' : '❌'} ${T('Correct answer')}: <b>${esc(r.answer)}</b>${r.ok ? '' : `<details><summary>${T('See the working')}</summary><ol>${(r.solution || []).map((s) => `<li>${s}</li>`).join('')}</ol></details>`}</div>`).join('');
      } catch (er) { flash(msg, er.message, true); } }));
  }

  /* hand a finished project back to the teacher (called from the project page) */
  CHP.hwProject = () => { try { const c = JSON.parse(sessionStorage.getItem('chp:hw') || 'null'); return c && DB.isStudent() ? c : null; } catch (e) { return null; } };
  CHP.hwSubmitProject = async (pid, score, made, refl) => { const c = CHP.hwProject(); if (!c || c.pid !== pid) throw new Error('No homework open for this project.'); await DB.submitWork(c.aid, 'proj-' + pid, score, made, refl.filter(Boolean).join('\n')); };

  /* ================= teacher: translation review queue ================= */
  async function renderTrReview(app) {
    await DB.ready; if (!need('teacher')) return;
    let trs = []; try { trs = await DB.translations(); } catch (e) { /* offline */ }
    const st = { y: 'P6', lg: 'rw', only: 'draft', pg: 0 };
    try { Object.assign(st, JSON.parse(sessionStorage.getItem('chp:trq') || '{}')); } catch (e) { /* ignore */ }
    const approved = (id, lg) => ['title', 'summary'].every((fd) => trs.some((t) => t.module_id === id && t.lang === lg && t.field === fd && t.status === 'approved'));
    const val = (m, lg, fd) => { const r = trs.find((t) => t.module_id === m.id && t.lang === lg && t.field === fd); return r ? r.value : (CHP.tm ? CHP.tm(m, lg, fd) : ''); };
    const draw = () => {
      try { sessionStorage.setItem('chp:trq', JSON.stringify(st)); } catch (e) { /* ignore */ }
      const all = CHP.modules.filter((m) => !m.custom && m.year === st.y), list = all.filter((m) => st.only === 'all' || !approved(m.id, st.lg)), per = 10, pages = Math.max(1, Math.ceil(list.length / per)); st.pg = Math.min(st.pg, pages - 1);
      const shown = list.slice(st.pg * per, st.pg * per + per), nOk = all.filter((m) => approved(m.id, st.lg)).length;
      const totOk = (lg) => CHP.modules.filter((m) => !m.custom && approved(m.id, lg)).length;
      page(app, T('Translation review'), `
        <div class="wrap mhead"><div><div class="tag">👩🏽‍🏫 ${T('Teachers who speak French or Kinyarwanda')}</div><h1>${T('Translation review')}</h1><p class="inwords">${T('Every formula has a draft French and Kinyarwanda title and summary. Read each one next to the English, correct it if needed, and approve it. Approved translations lose the “draft translation” label for every learner.')}</p></div>
          <div class="mnav"><a class="btn" href="#teacher">${T('Teacher dashboard')}</a><a class="btn" href="#review">${T('Review modules')}</a></div></div>
        <div class="wrap rstats"><span>🇫🇷 ${T('French approved')}: <b>${totOk('fr')}</b>/${CHP.modules.length}</span><span>🇷🇼 ${T('Kinyarwanda approved')}: <b>${totOk('rw')}</b>/${CHP.modules.length}</span></div>
        <div class="wrap panel"><div class="aform inline">
          <label>${T('Class')}<select id="ty">${YEARS.map((y) => `<option value="${y}" ${y === st.y ? 'selected' : ''}>${yname(y)}</option>`).join('')}</select></label>
          <label>${T('Language')}<select id="tl"><option value="rw" ${st.lg === 'rw' ? 'selected' : ''}>Kinyarwanda</option><option value="fr" ${st.lg === 'fr' ? 'selected' : ''}>Français</option></select></label>
          <label>${T('Show')}<select id="to"><option value="draft" ${st.only === 'draft' ? 'selected' : ''}>${T('Only drafts still to check')}</option><option value="all" ${st.only === 'all' ? 'selected' : ''}>${T('All')}</option></select></label></div>
          <p class="muted-p">${yname(st.y)}: <b>${nOk}</b>/${all.length} ${T('approved')} · ${list.length} ${T('to show')} · ${T('page')} ${st.pg + 1}/${pages}</p>
          <div id="trrows">${shown.length ? shown.map((m) => `<div class="trrow" data-m="${m.id}"><div class="tren"><small>${m.year} · ${esc(m.topic)}</small><b>${esc(m.title)}</b><p>${m.summary}</p></div>
            <div class="trtr"><label>${T('Title')}<input data-f="title" value="${esc(val(m, st.lg, 'title'))}"></label><label>${T('Summary')}<textarea data-f="summary" rows="3">${esc(val(m, st.lg, 'summary'))}</textarea></label>
            <div class="physbtns"><button class="btn primary small" data-ok="${m.id}">✅ ${T('Approve')}</button><button class="btn small" data-sv="${m.id}">${T('Save as draft')}</button>${approved(m.id, st.lg) ? `<span class="chip ok">${T('approved')}</span>` : ''}</div><p class="aflash"></p></div></div>`).join('') : `<p>🎉 ${T('Everything in this class is approved for this language.')}</p>`}</div>
          <div class="physbtns">${st.pg > 0 ? `<button class="btn" id="tprev">← ${T('Previous')}</button>` : ''}${shown.length ? `<button class="btn primary" id="tall">✅ ${T('Approve all on this page')}</button>` : ''}${st.pg < pages - 1 ? `<button class="btn" id="tnext">${T('Next')} →</button>` : ''}</div><p class="aflash" id="tall-m"></p></div>`);
      document.getElementById('ty').addEventListener('change', (e) => { st.y = e.target.value; st.pg = 0; draw(); });
      document.getElementById('tl').addEventListener('change', (e) => { st.lg = e.target.value; st.pg = 0; draw(); });
      document.getElementById('to').addEventListener('change', (e) => { st.only = e.target.value; st.pg = 0; draw(); });
      const p1 = document.getElementById('tprev'), p2 = document.getElementById('tnext'); if (p1) p1.addEventListener('click', () => { st.pg--; draw(); }); if (p2) p2.addEventListener('click', () => { st.pg++; draw(); });
      const save = async (id, status) => { const row = app.querySelector(`.trrow[data-m="${id}"]`); for (const fd of ['title', 'summary']) { const v = row.querySelector(`[data-f="${fd}"]`).value.trim(); if (!v) throw new Error(T('Fill in both the title and the summary.')); await DB.saveTranslation(id, st.lg, fd, v, status); trs = trs.filter((t) => !(t.module_id === id && t.lang === st.lg && t.field === fd)); trs.push({ module_id: id, lang: st.lg, field: fd, value: v, status }); } };
      app.querySelectorAll('[data-ok],[data-sv]').forEach((b) => b.addEventListener('click', async () => { const id = b.dataset.ok || b.dataset.sv, msg = b.closest('.trtr').querySelector('.aflash'); try { await save(id, b.dataset.ok ? 'approved' : 'draft'); flash(msg, b.dataset.ok ? T('Approved ✓') : T('Saved')); if (CHP.reloadTranslations) CHP.reloadTranslations(); if (b.dataset.ok && st.only === 'draft') setTimeout(draw, 500); } catch (er) { flash(msg, er.message, true); } }));
      const ta = document.getElementById('tall'); if (ta) ta.addEventListener('click', async () => { if (!confirm(T('Approve every translation shown on this page? Only do this if you have read them all.'))) return; const msg = document.getElementById('tall-m'); try { for (const m of shown) await save(m.id, 'approved'); if (CHP.reloadTranslations) CHP.reloadTranslations(); draw(); } catch (er) { flash(msg, er.message, true); } });
    };
    draw();
  }

  CHP.PAGES = CHP.PAGES || {};
  Object.assign(CHP.PAGES, { assign: { title: 'Homework and projects', nav: 'teacher', render: renderAssign }, homework: { title: 'My homework', nav: 'student', render: renderHomework }, trreview: { title: 'Translation review', nav: 'teacher', render: renderTrReview } });
})();
