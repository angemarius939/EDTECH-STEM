/* CHP accounts: sign up / sign in as student or teacher, class codes, teacher dashboard,
   lesson builder, teacher-made formulas, and expert review of every module. */
(function () {
  'use strict';
  const DB = CHP.db, U = CHP.util, f = U.fmt;
  const YEARS = CHP.YEARS.map((y) => y[0]);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const T = (k) => (CHP.t ? CHP.t(k) : k);
  const yname = (y) => (CHP.YEARS.find((x) => x[0] === y) || [y, y])[1];

  /* ---------- which classes a student may open: own year, the year before and the year after ---------- */
  CHP.allowedYears = () => { const p = DB.profile; if (!p || p.role !== 'student' || !p.year) return null; const i = YEARS.indexOf(p.year); return YEARS.slice(0, i + 2); };
  CHP.onDone = (mid, ok) => { if (DB.isStudent()) DB.recordProgress(mid, ok !== false).catch(() => {}); };

  /* ---------- header: account button, mode banner ---------- */
  function header() {
    const b = document.getElementById('acctbtn'); if (!b) return;
    const p = DB.profile;
    b.textContent = p ? (p.role === 'teacher' ? '👩🏽‍🏫 ' : '🎒 ') + p.full_name.split(' ')[0] : T('Sign in');
    b.setAttribute('href', p ? (p.role === 'teacher' ? '#teacher' : '#student') : '#account');
  }
  DB.onChange(() => { header(); loadCustom().then(() => { if (/^#?(home)?$/.test(location.hash) && CHP.refreshHome) CHP.refreshHome(); }); });
  const modeNote = () => DB.mode === 'cloud' ? '' : `<div class="wrap notice">${DB.setupNeeded ? '⚠️ The online database is connected but its tables are not set up yet. Run <code>supabase/schema.sql</code> in Supabase → SQL Editor.' : '⚠️ Working offline: accounts, classes and progress are saved on this device only' + (DB.cloudError ? ' (could not reach the online database: ' + esc(DB.cloudError) + ')' : '') + '.'}</div>`;
  const page = (app, crumb, body) => { app.innerHTML = `<div class="acct"><div class="wrap crumbs"><button data-home>${T('All formulas')}</button><span>/</span><span>${crumb}</span></div>${modeNote()}${body}</div>`; app.querySelector('[data-home]').addEventListener('click', () => (location.hash = '#home')); };
  const flash = (el, msg, bad) => { el.textContent = msg; el.className = 'aflash ' + (bad ? 'bad' : 'ok'); };
  /* after sign in: return to the page the learner asked for (only if asked in the last 15 minutes),
     otherwise students go straight to the formulas of their own class and teachers to their dashboard */
  const goNext = (fresh) => { let n = '', t = 0; try { n = sessionStorage.getItem('chp:next') || ''; t = +sessionStorage.getItem('chp:nextAt') || 0; sessionStorage.removeItem('chp:next'); sessionStorage.removeItem('chp:nextAt'); } catch (e) { /* ignore */ }
    if (n && n !== '#account' && !fresh && Date.now() - t < 15 * 60000) { location.hash = n; return; }
    if (DB.isTeacher()) { location.hash = '#teacher'; return; }
    if (CHP.setYear && DB.profile && DB.profile.year) CHP.setYear(DB.profile.year);
    location.hash = '#home'; setTimeout(() => { const y = document.getElementById('years'); if (y) y.scrollIntoView({ behavior: 'smooth' }); }, 300); };
  const need = (role) => { if (!DB.profile) { location.hash = '#account'; return false; } if (role && DB.profile.role !== role) { location.hash = DB.profile.role === 'teacher' ? '#teacher' : '#student'; return false; } return true; };

  /* ================= account page ================= */
  async function renderAccount(app) {
    await DB.ready;
    if (DB.profile) { location.hash = DB.isTeacher() ? '#teacher' : '#student'; return; }
    page(app, T('Account'), `
      <div class="wrap mhead"><div><div class="tag">CHP Learning Lab</div><h1>${T('Welcome')}</h1><p class="inwords">${T('Create a free account as a student or a teacher. Students see the formulas for their class, every earlier class and the next class. Teachers create classes, build lessons, write new formulas and review modules.')}</p></div></div>
      <div class="wrap agrid">
        <section class="panel"><div class="sub-h">${T('Sign in')}</div>
          <form id="fin" class="aform"><label>${T('Username')}<input name="u" required autocomplete="username"></label><label>${T('Password')}<input name="p" type="password" required autocomplete="current-password"></label><button class="btn primary">${T('Sign in')}</button><p class="aflash" id="fin-m"></p></form></section>
        <section class="panel"><div class="sub-h">${T('Create an account')}</div>
          <form id="fup" class="aform">
            <div class="rolepick"><label><input type="radio" name="role" value="student" checked> 🎒 ${T('Student')}</label><label><input type="radio" name="role" value="teacher"> 👩🏽‍🏫 ${T('Teacher')}</label></div>
            <label>${T('Full name')}<input name="n" required maxlength="60"></label>
            <label>${T('Username')} <small>${T('letters and numbers, no email needed')}</small><input name="u" required pattern="[A-Za-z0-9._\\-]{3,30}" maxlength="30" autocomplete="username"></label>
            <label>${T('Password')} <small>${T('at least 6 characters')}</small><input name="p" type="password" required minlength="6" autocomplete="new-password"></label>
            <label class="only-s">${T('Your class')}<select name="y">${YEARS.map((y) => `<option value="${y}">${yname(y)}</option>`).join('')}</select></label>
            <label class="only-t" hidden>${T('Subjects you teach')}<input name="sub" maxlength="80" placeholder="Physics, Mathematics"></label>
            <label>${T('School')} <small>(${T('optional')})</small><input name="sch" maxlength="80"></label>
            <p class="only-t muted-p" hidden>${T('New teacher accounts are checked and approved before you can create classes or approve content.')}</p>
            <button class="btn primary">${T('Create account')}</button><p class="aflash" id="fup-m"></p></form></section>
      </div>`);
    const fup = document.getElementById('fup');
    fup.querySelectorAll('[name=role]').forEach((r) => r.addEventListener('change', () => { const t = fup.role.value === 'teacher'; fup.querySelector('.only-s').hidden = t; fup.querySelectorAll('.only-t').forEach((x) => (x.hidden = !t)); }));
    document.getElementById('fin').addEventListener('submit', async (e) => { e.preventDefault(); const m = document.getElementById('fin-m'); flash(m, '…'); try { await DB.signIn(e.target.u.value, e.target.p.value); goNext(); } catch (er) { flash(m, er.message, true); } });
    fup.addEventListener('submit', async (e) => { e.preventDefault(); const F = e.target, m = document.getElementById('fup-m'); flash(m, '…');
      try { await DB.signUp({ role: F.role.value, full_name: F.n.value.trim(), username: F.u.value, password: F.p.value, year: F.role.value === 'student' ? F.y.value : '', school: F.sch.value.trim(), subjects: F.sub.value.trim() }); goNext(true); } catch (er) { flash(m, er.message, true); } });
  }

  /* ================= student page ================= */
  async function renderStudent(app) {
    await DB.ready; if (!need('student')) return;
    const p = DB.profile, yrs = CHP.allowedYears();
    page(app, T('My learning'), `
      <div class="wrap mhead"><div><div class="tag">🎒 ${T('Student')} · ${yname(p.year)}</div><h1>${T('Hello')}, ${esc(p.full_name.split(' ')[0])}</h1><p class="inwords">${T('You can open formulas for')} <b>${yrs.map(yname).join(', ')}</b>.</p></div>
        <div class="mnav"><a class="btn primary" href="#homework">📝 ${T('My homework')}</a><a class="btn" href="#quizzes">📋 ${T('Quizzes and news')}</a><a class="btn" href="#home">${T('Open my formulas')}</a><a class="btn" href="#tutor">${T('Ask the tutor')}</a><button class="btn" id="out">${T('Sign out')}</button></div></div>
      <div class="wrap agrid">
        <section class="panel"><div class="sub-h">${T('Join a class')}</div><form id="fj" class="aform inline"><input name="c" placeholder="${T('Class code, e.g. K7P2QX')}" required maxlength="8" style="text-transform:uppercase"><button class="btn primary">${T('Join')}</button></form><p class="aflash" id="fj-m"></p><div id="mycls" class="muted-p">…</div>
          <div id="fyw"><div class="sub-h" style="margin-top:14px">${T('Change my class')}</div><form id="fy" class="aform inline"><select name="y">${YEARS.filter((y) => Math.abs(YEARS.indexOf(y) - YEARS.indexOf(p.year)) <= 1).map((y) => `<option value="${y}" ${y === p.year ? 'selected' : ''}>${yname(y)}</option>`).join('')}</select><button class="btn">${T('Save')}</button></form><p class="muted-p"><small>${T('You can move one class up or down (for example at the start of a new school year). Once you join your teacher’s class, your teacher sets your class.')}</small></p></div></section>
        <section class="panel wide"><div class="sub-h">🤖 ${T('My next steps')}</div><p class="muted-p"><small>${T('Chosen for you from your practice: formulas to practise again, quick refreshes and new formulas for your class.')}</small></p><div id="mynext">…</div></section>
        <section class="panel"><div class="sub-h">${T('Lessons from my teachers')}</div><div id="mylessons" class="muted-p">…</div></section>
        <section class="panel"><div class="sub-h">${T('My progress')}</div><div id="myprog" class="muted-p">…</div></section>
      </div>`);
    document.getElementById('out').addEventListener('click', async () => { await DB.signOut(); location.hash = '#home'; });
    document.getElementById('fy').addEventListener('submit', async (e) => { e.preventDefault(); const y = e.target.y.value; if (y === p.year) return; if (!confirm(T('Change your class to') + ' ' + yname(y) + '?')) return; try { await DB.updateProfile({ year: y }); if (CHP.setYear) CHP.setYear(y); } catch (er) { alert(er.message); } renderStudent(app); });
    document.getElementById('fj').addEventListener('submit', async (e) => { e.preventDefault(); const m = document.getElementById('fj-m'); try { const c = await DB.joinClass(e.target.c.value); flash(m, T('Joined') + ' ' + c.name); fill(); } catch (er) { flash(m, er.message, true); } });
    async function fill() {
      const [cls, les, prog] = await Promise.all([DB.myClasses(), DB.lessons(), DB.myProgress()]).catch((e) => [[], [], []]);
      const doneSet = new Set(prog.filter((x) => x.completed).map((x) => x.module_id));
      if (cls.length) { const w = document.getElementById('fyw'); if (w) w.innerHTML = `<p class="muted-p" style="margin-top:14px"><small>${T('Your class is set by your teacher. Ask your teacher if it is wrong.')}</small></p>`; }
      if (CHP.ai) document.getElementById('mynext').innerHTML = CHP.ai.nextStepsHTML(CHP.ai.nextSteps(prog, p));
      document.getElementById('mycls').innerHTML = cls.length ? `<ul class="alist">${cls.map((c) => `<li><b>${esc(c.name)}</b> <small>${yname(c.year)}</small></li>`).join('')}</ul>` : T('You have not joined a class yet. Ask your teacher for the class code.');
      document.getElementById('mylessons').innerHTML = les.length ? les.map((l) => `<div class="lesson"><b>${esc(l.title)}</b>${l.due_date ? `<small> · ${T('due')} ${esc(l.due_date)}</small>` : ''}${l.notes ? `<p>${esc(l.notes)}</p>` : ''}<ol>${l.module_ids.map((id) => { const m = CHP.modules.find((x) => x.id === id); return m ? `<li><a href="#m-${id}">${esc(m.title)}</a> ${doneSet.has(id) ? '✅' : ''}</li>` : ''; }).join('')}</ol></div>`).join('') : T('No lessons yet.');
      const mine = CHP.modules.filter((m) => yrs.includes(m.year)); const d = mine.filter((m) => doneSet.has(m.id)).length;
      document.getElementById('myprog').innerHTML = `<div class="prow"><span>${T('Formulas practised correctly')}</span><div class="pbar"><i style="width:${mine.length ? (100 * d) / mine.length : 0}%"></i></div><span class="n">${d}/${mine.length}</span></div>`;
    }
    fill();
  }

  /* ================= teacher dashboard ================= */
  async function renderTeacher(app) {
    await DB.ready; if (!need('teacher')) return;
    const p = DB.profile;
    page(app, T('Teacher dashboard'), `
      <div class="wrap mhead"><div><div class="tag">👩🏽‍🏫 ${T('Teacher')}${p.school ? ' · ' + esc(p.school) : ''}</div><h1>${T('Teacher dashboard')}</h1><p class="inwords">${T('Create classes and share the code with students, follow their progress, build lessons from any formula, write new formulas and review modules.')}</p></div>
        <div class="mnav"><a class="btn primary" href="#assign">📝 ${T('Homework and projects')}</a><a class="btn" href="#lessonbuilder">${T('Lesson builder')}</a><a class="btn" href="#newformula">${T('Create a formula')}</a><a class="btn" href="#review">${T('Review modules')}</a><a class="btn" href="#trreview">🌍 ${T('Translation review')}</a><button class="btn" id="out">${T('Sign out')}</button></div></div>
      ${DB.isApprovedTeacher() ? '<div class="wrap" id="treq"></div>' : `<div class="wrap notice">⏳ ${T('Your teacher account is waiting for approval by an approved teacher. Until then you can explore everything, but you cannot create classes, lessons, formulas or reviews.')}</div>`}
      <div class="wrap agrid">
        <section class="panel"><div class="sub-h">${T('Create a class')}</div><form id="fc" class="aform inline"><input name="n" placeholder="${T('Class name, e.g. S2 B Physics')}" required maxlength="50"><select name="y">${YEARS.map((y) => `<option value="${y}">${y}</option>`).join('')}</select><button class="btn primary">${T('Create')}</button></form><p class="aflash" id="fc-m"></p><div id="tcls">…</div></section>
        <section class="panel wide"><div class="sub-h">${T('Class progress')}</div><div id="tprog" class="muted-p">${T('Choose a class to see each student’s progress.')}</div></section>
        <section class="panel"><div class="sub-h">${T('My lessons')}</div><div id="tles" class="muted-p">…</div></section>
      </div>`);
    document.getElementById('out').addEventListener('click', async () => { await DB.signOut(); location.hash = '#home'; });
    document.getElementById('fc').addEventListener('submit', async (e) => { e.preventDefault(); const m = document.getElementById('fc-m'); try { const c = await DB.createClass(e.target.n.value.trim(), e.target.y.value); flash(m, T('Class created. Share this code with your students:') + ' ' + c.code); e.target.reset(); fill(); } catch (er) { flash(m, er.message, true); } });
    async function requests() { const box = document.getElementById('treq'); if (!box) return; let pend = []; try { pend = await DB.pendingTeachers(); } catch (e) { return; }
      box.innerHTML = pend.length ? `<div class="panel"><div class="sub-h">${T('Teacher accounts waiting for approval')}</div><ul class="alist">${pend.map((u) => `<li><b>${esc(u.full_name)}</b> <small>@${esc(u.username)}${u.school ? ' · ' + esc(u.school) : ''}${u.subjects ? ' · ' + esc(u.subjects) : ''}</small> <button class="btn small" data-appr="${u.id}">${T('Approve')}</button></li>`).join('')}</ul><p class="muted-p">${T('Only approve people you know are teachers.')}</p></div>` : '';
      box.querySelectorAll('[data-appr]').forEach((b) => b.addEventListener('click', async () => { await DB.approveTeacher(b.dataset.appr); requests(); })); }
    requests();
    async function fill() {
      const [cls, les] = await Promise.all([DB.myClasses(), DB.lessons()]);
      document.getElementById('tcls').innerHTML = cls.length ? `<ul class="alist">${cls.map((c) => `<li><button class="linkbtn" data-cls="${c.id}"><b>${esc(c.name)}</b></button> <small>${c.year}</small> <span class="code">${esc(c.code)}</span></li>`).join('')}</ul>` : `<p class="muted-p">${T('No classes yet.')}</p>`;
      document.getElementById('tles').innerHTML = les.length ? les.map((l) => `<div class="lesson"><b>${esc(l.title)}</b> <small>${esc((cls.find((c) => c.id === l.class_id) || {}).name || '')}${l.due_date ? ' · ' + esc(l.due_date) : ''}</small><ol>${l.module_ids.map((id) => { const m = CHP.modules.find((x) => x.id === id); return m ? `<li><a href="#m-${id}">${esc(m.title)}</a></li>` : ''; }).join('')}</ol><button class="btn small" data-del="${l.id}">${T('Delete')}</button></div>`).join('') : `<p class="muted-p">${T('No lessons yet.')} <a href="#lessonbuilder">${T('Build one')}</a>.</p>`;
      app.querySelectorAll('[data-cls]').forEach((b) => b.addEventListener('click', () => progress(cls.find((c) => c.id === b.dataset.cls), les)));
      app.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', async () => { if (confirm(T('Delete this lesson?'))) { await DB.deleteLesson(b.dataset.del); fill(); } }));
      if (cls[0]) progress(cls[0], les);
    }
    async function progress(c, les) {
      const box = document.getElementById('tprog'); box.innerHTML = '…';
      const [mem, prog] = await Promise.all([DB.classMembers(c.id), DB.classProgress(c.id)]);
      const lessonMods = [...new Set(les.filter((l) => l.class_id === c.id).flatMap((l) => l.module_ids))];
      const yearMods = CHP.modules.filter((m) => m.year === c.year).map((m) => m.id);
      const cols = (lessonMods.length ? lessonMods : yearMods).slice(0, 12);
      if (!mem.length) { box.innerHTML = `<p>${T('No students yet. Share the code')} <span class="code">${esc(c.code)}</span>.</p>`; return; }
      const cell = (sid, mid) => { const r = prog.find((x) => x.student_id === sid && x.module_id === mid); return r ? (r.completed ? '✅' : `<span title="${r.attempts} tries">…</span>`) : ''; };
      const total = (sid) => prog.filter((x) => x.student_id === sid && x.completed).length;
      box.innerHTML = `<p><b>${esc(c.name)}</b> · ${mem.length} ${T('students')} · ${T('code')} <span class="code">${esc(c.code)}</span>${lessonMods.length ? '' : ' · ' + T('showing the first formulas of the class year (add a lesson to choose)')}</p>
        <div class="ptable"><table><thead><tr><th>${T('Student')}</th><th>${T('Done')}</th>${cols.map((id) => { const m = CHP.modules.find((x) => x.id === id); return `<th title="${esc(m ? m.title : id)}">${esc((m ? m.title : id).slice(0, 14))}</th>`; }).join('')}</tr></thead>
        <tbody>${mem.map((s) => `<tr><td>${esc(s.full_name)}</td><td>${total(s.id)}</td>${cols.map((id) => `<td>${cell(s.id, id)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    }
    fill();
  }

  /* ================= lesson builder ================= */
  async function renderLessonBuilder(app) {
    await DB.ready; if (!need('teacher')) return;
    const cls = await DB.myClasses(); const picked = [];
    page(app, T('Lesson builder'), `
      <div class="wrap mhead"><div><div class="tag">👩🏽‍🏫 ${T('Teacher')}</div><h1>${T('Lesson builder')}</h1><p class="inwords">${T('Pick formulas from any class, put them in order, add your notes and assign the lesson to a class.')}</p></div><div class="mnav"><a class="btn" href="#teacher">${T('Back to dashboard')}</a></div></div>
      ${cls.length ? '' : `<div class="wrap notice">${T('Create a class on the dashboard first.')}</div>`}
      <div class="wrap agrid">
        <section class="panel"><div class="sub-h">${T('Find formulas')}</div><div class="aform inline"><input id="lq" placeholder="${T('Search, e.g. pressure')}"><select id="ly"><option value="">${T('All classes')}</option>${YEARS.map((y) => `<option>${y}</option>`).join('')}</select></div><ul class="alist pick" id="lres"></ul></section>
        <section class="panel"><div class="sub-h">${T('Lesson')}</div><form id="fl" class="aform">
          <label>${T('Title')}<input name="t" required maxlength="80" placeholder="${T('e.g. Pressure in liquids and gases')}"></label>
          <label>${T('Class')}<select name="c" required>${cls.map((c) => `<option value="${c.id}">${esc(c.name)} (${c.year})</option>`).join('')}</select></label>
          <label>${T('Due date')} <small>(${T('optional')})</small><input name="d" type="date"></label>
          <label>${T('Notes for students')}<textarea name="n" rows="3" maxlength="600"></textarea></label>
          <div class="sub-h">${T('Formulas in this lesson')}</div><ol id="lpick" class="alist"></ol>
          <button class="btn primary" ${cls.length ? '' : 'disabled'}>${T('Save and assign')}</button><p class="aflash" id="fl-m"></p></form></section>
      </div>`);
    const res = document.getElementById('lres'), pk = document.getElementById('lpick');
    const list = () => { const q = document.getElementById('lq').value.trim().toLowerCase(), y = document.getElementById('ly').value; res.innerHTML = CHP.modules.filter((m) => (!y || m.year === y) && (!q || (m.title + ' ' + m.topic).toLowerCase().includes(q))).slice(0, 40).map((m) => `<li><button class="linkbtn" data-add="${m.id}">＋ ${esc(m.title)}</button> <small>${m.year} · ${esc(m.topic)}</small></li>`).join('') || `<li class="muted-p">${T('No match')}</li>`; res.querySelectorAll('[data-add]').forEach((b) => b.addEventListener('click', () => { if (!picked.includes(b.dataset.add)) picked.push(b.dataset.add); draw(); })); };
    const draw = () => { pk.innerHTML = picked.map((id, i) => `<li>${esc(CHP.modules.find((m) => m.id === id).title)} <button type="button" class="linkbtn" data-up="${i}">↑</button><button type="button" class="linkbtn" data-rm="${i}">✕</button></li>`).join('') || `<li class="muted-p">${T('Add formulas from the left.')}</li>`; pk.querySelectorAll('[data-rm]').forEach((b) => b.addEventListener('click', () => { picked.splice(+b.dataset.rm, 1); draw(); })); pk.querySelectorAll('[data-up]').forEach((b) => b.addEventListener('click', () => { const i = +b.dataset.up; if (i > 0) [picked[i - 1], picked[i]] = [picked[i], picked[i - 1]]; draw(); })); };
    document.getElementById('lq').addEventListener('input', list); document.getElementById('ly').addEventListener('change', list); list(); draw();
    document.getElementById('fl').addEventListener('submit', async (e) => { e.preventDefault(); const m = document.getElementById('fl-m'); if (!picked.length) return flash(m, T('Add at least one formula.'), true);
      try { await DB.saveLesson({ title: e.target.t.value.trim(), class_id: e.target.c.value, due_date: e.target.d.value || null, notes: e.target.n.value.trim(), module_ids: picked.slice() }); flash(m, T('Lesson saved and assigned.')); setTimeout(() => (location.hash = '#teacher'), 900); } catch (er) { flash(m, er.message, true); } });
  }

  /* ================= safe maths for teacher-made formulas ================= */
  const FN = { sqrt: Math.sqrt, abs: Math.abs, exp: Math.exp, ln: Math.log, log: Math.log10, round: Math.round, sin: (d) => Math.sin((d * Math.PI) / 180), cos: (d) => Math.cos((d * Math.PI) / 180), tan: (d) => Math.tan((d * Math.PI) / 180), asin: (x) => (Math.asin(x) * 180) / Math.PI, acos: (x) => (Math.acos(x) * 180) / Math.PI, atan: (x) => (Math.atan(x) * 180) / Math.PI, min: Math.min, max: Math.max };
  const CONST = { pi: Math.PI, e: Math.E, g: 9.8 };
  function compile(src, vars) {
    const toks = String(src).match(/\d+\.?\d*(?:e[+-]?\d+)?|[A-Za-z_]\w*|[-+*/^(),]/g); if (!toks || toks.join('') !== String(src).replace(/\s+/g, '')) throw new Error('The calculation uses characters that are not allowed.');
    const out = [], ops = [], prec = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 3, 'u-': 4 }; let prev = null;
    for (const t of toks) {
      if (/^\d/.test(t)) out.push({ n: +t });
      else if (/^[A-Za-z_]/.test(t)) { if (FN[t]) ops.push({ f: t, argc: 1 }); else if (vars.includes(t)) out.push({ v: t }); else if (t in CONST) out.push({ n: CONST[t] }); else throw new Error('Unknown name “' + t + '”. Use the variable symbols you defined.'); }
      else if (t === '(') ops.push('(');
      else if (t === ',') { while (ops.length && ops[ops.length - 1] !== '(') out.push(ops.pop()); const fi = ops[ops.length - 2]; if (fi && fi.f) fi.argc++; }
      else if (t === ')') { while (ops.length && ops[ops.length - 1] !== '(') out.push(ops.pop()); if (!ops.length) throw new Error('Brackets do not match.'); ops.pop(); if (ops.length && ops[ops.length - 1].f) out.push(ops.pop()); }
      else { let op = t; if (t === '-' && (prev === null || (prev !== 'x' && prev !== ')'))) op = 'u-'; while (ops.length) { const top = ops[ops.length - 1]; if (top === '(' || top.f) break; if (prec[top] > prec[op] || (prec[top] === prec[op] && op !== '^' && op !== 'u-')) out.push(ops.pop()); else break; } ops.push(op); }
      prev = /^[\d A-Za-z_]/.test(t) ? 'x' : t;
    }
    while (ops.length) { const o = ops.pop(); if (o === '(') throw new Error('Brackets do not match.'); out.push(o); }
    return (p) => { const st = []; for (const t of out) { if (t.n != null) st.push(t.n); else if (t.v) st.push(+p[t.v]); else if (t.f) { const a = st.splice(st.length - t.argc, t.argc); st.push(FN[t.f](...a)); } else if (t === 'u-') st.push(-st.pop()); else { const b = st.pop(), a = st.pop(); st.push(t === '+' ? a + b : t === '-' ? a - b : t === '*' ? a * b : t === '/' ? a / b : Math.pow(a, b)); } } if (st.length !== 1) throw new Error('The calculation is incomplete.'); return st[0]; };
  }
  CHP.compileFormula = compile;

  function registerCustom(row) {
    const d = row.def, id = 'cf-' + row.id; if (CHP.modules.some((m) => m.id === id)) return;
    try {
      const vars = d.vars.map((v) => v.sym), fn = compile(d.expr, vars);
      const p = d.vars.map((v) => [v.sym, v.name, +v.min, +v.max, +v.step || (v.max - v.min) / 100, +v.value, v.unit || '']);
      const mid = (k) => Object.fromEntries(d.vars.map((v) => [v.sym, k === 'lo' ? +v.min + (v.max - v.min) * 0.25 : k === 'hi' ? +v.min + (v.max - v.min) * 0.75 : +v.value]));
      CHP.F({ id, s: d.subject, t: (d.topic || 'Teacher formula') + (row.status === 'approved' ? '' : ' · draft'), y: d.year, title: d.title, sc: d.scene || 'school', f: d.formula, sum: d.summary,
        p, o: (q) => [[d.result, fn(q), d.unit || '']], st: (q) => [`${esc(d.result)} = ${d.vars.map((v) => v.sym + ' = ' + f(q[v.sym])).join(', ')}`, `= <b>${f(fn(q))} ${esc(d.unit || '')}</b>`],
        q: (q) => `${d.question || 'Work out the ' + d.result.toLowerCase()} when ${d.vars.map((v) => v.name.toLowerCase() + ' = ' + f(q[v.sym]) + (v.unit ? ' ' + v.unit : '')).join(', ')}.`, tol: 0.01,
        pr: [`If ${d.vars[0].name.toLowerCase()} increases, the ${d.result.toLowerCase()}…`, ['increases', 'decreases', 'depends on the other values'], (() => { const a = mid(), b = Object.assign({}, a, { [d.vars[0].sym]: a[d.vars[0].sym] * 1.2 + 0.01 }); const ya = fn(a), yb = fn(b); return yb > ya ? 0 : yb < ya ? 1 : 2; })(), 'Try it with the slider.'],
        w: d.words || d.formula, why: d.why || d.summary, u: [[d.realTitle || 'Real life', d.real || d.summary], ['In class', 'Created by a teacher on CHP for their students.'], ['Check', row.status === 'approved' ? 'Reviewed and approved by teachers.' : 'Draft: waiting for review by another teacher.']],
        ex: [[d.place || 'Rwanda', d.exTitle || 'Typical values', d.exText || 'Using the default values.', mid()], [d.place || 'Rwanda', 'Smaller values', 'Values near the low end.', mid('lo')], [d.place || 'Rwanda', 'Larger values', 'Values near the high end.', mid('hi')]] });
      const m = CHP.modules.find((x) => x.id === id); if (m) { m.custom = row; m.reviewStatus = row.status; }
    } catch (e) { console.warn('Custom formula skipped', d && d.title, e.message); }
  }
  async function loadCustom() { try { const rows = await DB.formulas(); rows.forEach(registerCustom); } catch (e) { /* offline */ } }

  /* ================= create a formula (teachers) ================= */
  async function renderNewFormula(app) {
    await DB.ready; if (!need('teacher')) return;
    const rows = await DB.formulas().catch(() => []); const mine = rows.filter((r) => r.author_id === DB.profile.id);
    page(app, T('Create a formula'), `
      <div class="wrap mhead"><div><div class="tag">👩🏽‍🏫 ${T('Teacher')}</div><h1>${T('Create a formula')}</h1><p class="inwords">${T('Write a formula with its variables. CHP turns it into a full interactive module (sliders, steps, practice, games, 3D). Students see it after another teacher approves it.')}</p></div><div class="mnav"><a class="btn" href="#teacher">${T('Back to dashboard')}</a></div></div>
      <div class="wrap agrid">
        <section class="panel wide"><form id="fnf" class="aform">
          <div class="aform inline"><label>${T('Title')}<input name="title" required maxlength="80" placeholder="Density of a liquid"></label><label>${T('Class')}<select name="year">${YEARS.map((y) => `<option>${y}</option>`).join('')}</select></label><label>${T('Subject')}<select name="subject"><option value="physics">Physics</option><option value="chemistry">Chemistry</option><option value="computing">Computing, AI &amp; Maths</option></select></label></div>
          <label>${T('Topic')}<input name="topic" maxlength="60" placeholder="Matter · Density"></label>
          <label>${T('Formula as students should see it')}<input name="formula" required maxlength="80" placeholder="ρ = m ÷ V"></label>
          <label>${T('One-sentence summary')}<input name="summary" required maxlength="200"></label>
          <div class="sub-h">${T('Variables (inputs)')}</div>
          <table class="vtab"><thead><tr><th>${T('Symbol')}</th><th>${T('Name')}</th><th>${T('Unit')}</th><th>Min</th><th>Max</th><th>${T('Start')}</th><th></th></tr></thead><tbody id="vrows"></tbody></table>
          <button type="button" class="btn small" id="vadd">＋ ${T('Add a variable')}</button>
          <div class="aform inline"><label>${T('Result name')}<input name="result" required maxlength="40" placeholder="Density"></label><label>${T('Result unit')}<input name="unit" maxlength="15" placeholder="g/cm³"></label></div>
          <label>${T('Calculation using the symbols')} <small>${T('allowed: + − × as *, ÷ as /, ^, brackets, sqrt, sin, cos, tan (degrees), log, ln, pi, g')}</small><input name="expr" required maxlength="160" placeholder="m / V"></label>
          <label>${T('Real-life use')}<textarea name="real" rows="2" maxlength="300"></textarea></label>
          <label>${T('Example place')}<input name="place" maxlength="40" placeholder="Market"></label>
          <div class="physbtns"><button type="button" class="btn" id="ftest">${T('Test the calculation')}</button><button class="btn primary">${T('Save for review')}</button></div><p class="aflash" id="fnf-m"></p></form></section>
        <section class="panel"><div class="sub-h">${T('My formulas')}</div>${mine.length ? `<ul class="alist">${mine.map((r) => `<li><a href="#m-cf-${r.id}">${esc(r.def.title)}</a> <small>${r.def.year}</small> <span class="st ${r.status}">${T(r.status === 'approved' ? 'approved' : r.status === 'changes' ? 'changes requested' : 'awaiting review')}</span></li>`).join('')}</ul>` : `<p class="muted-p">${T('None yet.')}</p>`}</section>
      </div>`);
    const tb = document.getElementById('vrows');
    const addRow = (v = {}) => { const tr = document.createElement('tr'); tr.innerHTML = `<td><input class="vs" maxlength="6" value="${esc(v.sym || '')}" placeholder="m" pattern="[A-Za-z_][A-Za-z0-9_]*"></td><td><input class="vn" maxlength="40" value="${esc(v.name || '')}" placeholder="Mass"></td><td><input class="vu" maxlength="12" value="${esc(v.unit || '')}" placeholder="g"></td><td><input class="vmin" type="number" step="any" value="${v.min != null ? v.min : 0}"></td><td><input class="vmax" type="number" step="any" value="${v.max != null ? v.max : 100}"></td><td><input class="vval" type="number" step="any" value="${v.value != null ? v.value : 50}"></td><td><button type="button" class="linkbtn">✕</button></td>`; tr.querySelector('button').addEventListener('click', () => tr.remove()); tb.appendChild(tr); };
    addRow({ sym: 'm', name: 'Mass', unit: 'g', min: 1, max: 500, value: 100 }); addRow({ sym: 'V', name: 'Volume', unit: 'cm³', min: 1, max: 500, value: 50 });
    document.getElementById('vadd').addEventListener('click', () => addRow());
    const F = document.getElementById('fnf'), msg = document.getElementById('fnf-m');
    const collect = () => { const vars = [...tb.querySelectorAll('tr')].map((tr) => ({ sym: tr.querySelector('.vs').value.trim(), name: tr.querySelector('.vn').value.trim(), unit: tr.querySelector('.vu').value.trim(), min: +tr.querySelector('.vmin').value, max: +tr.querySelector('.vmax').value, value: +tr.querySelector('.vval').value })).filter((v) => v.sym);
      if (!vars.length) throw new Error(T('Add at least one variable.'));
      vars.forEach((v) => { if (!/^[A-Za-z_]\w*$/.test(v.sym)) throw new Error(T('Symbols must start with a letter, e.g. m, V, v0.')); if (!(v.max > v.min)) throw new Error(v.sym + ': max must be bigger than min.'); if (!v.name) throw new Error(v.sym + ': give it a name.'); v.value = Math.min(v.max, Math.max(v.min, v.value)); v.step = +((v.max - v.min) / 100).toPrecision(2); });
      const d = { title: F.title.value.trim(), year: F.year.value, subject: F.subject.value, topic: F.topic.value.trim(), formula: F.formula.value.trim(), summary: F.summary.value.trim(), vars, result: F.result.value.trim(), unit: F.unit.value.trim(), expr: F.expr.value.trim(), real: F.real.value.trim(), place: F.place.value.trim() };
      const fn = compile(d.expr, vars.map((v) => v.sym)); const val = fn(Object.fromEntries(vars.map((v) => [v.sym, v.value]))); if (!isFinite(val)) throw new Error(T('With the start values the result is not a number. Check the calculation or the start values.')); return { d, val }; };
    document.getElementById('ftest').addEventListener('click', () => { try { const { d, val } = collect(); flash(msg, `${d.result} = ${f(val)} ${d.unit}`); } catch (e) { flash(msg, e.message, true); } });
    F.addEventListener('submit', async (e) => { e.preventDefault(); try { const { d } = collect(); await DB.saveFormula(d); flash(msg, T('Saved. It appears for students after another teacher approves it in Review.')); setTimeout(() => renderNewFormula(app), 1200); } catch (er) { flash(msg, er.message, true); } });
  }

  /* ================= review every module ================= */
  const CHECKS = [['formula', 'Formula and units are correct'], ['values', 'Slider ranges and examples are realistic'], ['level', 'Language suits the class level'], ['real', 'Real-life examples are accurate for Rwanda'], ['safety', 'Safety advice is correct'], ['practice', 'Practice answers are correct']];
  async function renderReview(app) {
    await DB.ready; if (!need('teacher')) return;
    const [revs, trs, forms] = await Promise.all([DB.reviews(), DB.translations(), DB.formulas()]).catch(() => [[], [], []]);
    const statusOf = (id) => { const r = revs.filter((x) => x.module_id === id); if (!r.length) return 'none'; return r.some((x) => x.verdict === 'changes') ? 'changes' : 'approved'; };
    const pending = forms.filter((x) => x.status === 'draft' && x.author_id !== DB.profile.id);
    page(app, T('Review modules'), `
      <div class="wrap mhead"><div><div class="tag">👩🏽‍🏫 ${T('Subject teachers and experts')}</div><h1>${T('Review modules')}</h1><p class="inwords">${T('Check each module for correctness, level, real-life accuracy and safety. Approve it or request changes, and correct the French and Kinyarwanda translations.')}</p></div><div class="mnav"><a class="btn" href="#teacher">${T('Back to dashboard')}</a></div></div>
      ${DB.isApprovedTeacher() ? '' : `<div class="wrap notice">⏳ ${T('Your teacher account is waiting for approval. You can read every module and run the automatic check, but approving modules and translations is switched on after approval.')}</div>`}
      <div class="wrap rstats"><span>✅ ${CHP.modules.filter((m) => statusOf(m.id) === 'approved').length} ${T('approved')}</span><span>✏️ ${CHP.modules.filter((m) => statusOf(m.id) === 'changes').length} ${T('changes requested')}</span><span>⏳ ${CHP.modules.filter((m) => statusOf(m.id) === 'none').length} ${T('not reviewed yet')}</span> <button class="btn small" id="autochk">🤖 ${T('Automatic check of all modules')}</button></div>
      <div class="wrap" id="autobox"></div>
      ${pending.length ? `<div class="wrap panel"><div class="sub-h">${T('Teacher formulas waiting for approval')}</div><ul class="alist">${pending.map((r) => `<li><a href="#m-cf-${r.id}">${esc(r.def.title)}</a> <small>${r.def.year} · ${esc(r.def.formula)}</small> <button class="btn small" data-ap="${r.id}">${T('Approve')}</button> <button class="btn small" data-ch="${r.id}">${T('Request changes')}</button></li>`).join('')}</ul></div>` : ''}
      <div class="wrap agrid">
        <section class="panel"><div class="sub-h">${T('Modules')}</div><div class="aform inline"><select id="ry"><option value="">${T('All classes')}</option>${YEARS.map((y) => `<option>${y}</option>`).join('')}</select><select id="rs"><option value="">${T('Any status')}</option><option value="none">${T('not reviewed yet')}</option><option value="changes">${T('changes requested')}</option><option value="approved">${T('approved')}</option></select><input id="rq" placeholder="${T('Search')}"></div><ul class="alist pick" id="rlist"></ul></section>
        <section class="panel wide" id="rform"><p class="muted-p">${T('Choose a module to review.')}</p></section>
      </div>`);
    app.querySelectorAll('[data-ap],[data-ch]').forEach((b) => b.addEventListener('click', async () => { await DB.setFormulaStatus(b.dataset.ap || b.dataset.ch, b.dataset.ap ? 'approved' : 'changes'); renderReview(app); }));
    let shown = 80, flagged = null;
    const list = () => { const y = document.getElementById('ry').value, s = document.getElementById('rs').value, q = document.getElementById('rq').value.toLowerCase();
      const all = CHP.modules.filter((m) => (!y || m.year === y) && (!s || statusOf(m.id) === s) && (!q || m.title.toLowerCase().includes(q)) && (!flagged || flagged.has(m.id)));
      document.getElementById('rlist').innerHTML = all.slice(0, shown).map((m) => `<li><button class="linkbtn" data-r="${m.id}">${{ none: '⏳', changes: '✏️', approved: '✅' }[statusOf(m.id)]} ${esc(m.title)}</button> <small>${m.year}</small></li>`).join('')
        + `<li class="muted-p"><small>${T('Showing')} ${Math.min(shown, all.length)} ${T('of')} ${all.length}</small>${all.length > shown ? ` <button class="btn small" id="rmore">${T('Show more')}</button>` : ''}</li>`;
      document.querySelectorAll('[data-r]').forEach((b) => b.addEventListener('click', () => form(b.dataset.r)));
      const mo = document.getElementById('rmore'); if (mo) mo.addEventListener('click', () => { shown += 120; list(); }); };
    ['ry', 'rs'].forEach((i) => document.getElementById(i).addEventListener('change', () => { shown = 80; list(); })); document.getElementById('rq').addEventListener('input', () => { shown = 80; list(); }); list();
    /* automatic check of every module: finds broken calculations, worked solutions that do not match the answer, duplicates, missing translations */
    document.getElementById('autochk').addEventListener('click', async () => {
      const box = document.getElementById('autobox'); box.innerHTML = `<div class="panel"><p>🤖 ${T('Checking')}… <span id="acp">0</span>/${CHP.modules.length}</p></div>`;
      const res = await CHP.ai.checkAll(CHP.modules.filter((m) => !m.custom), (i) => { const e = document.getElementById('acp'); if (e) e.textContent = i; });
      const bad = res.filter((r) => r.issues.some((x) => x[0] !== 'low')), sev = (r) => (r.issues.some((x) => x[0] === 'high') ? 'high' : 'mid');
      const low = res.filter((r) => r.issues.length && r.issues.every((x) => x[0] === 'low')).length;
      box.innerHTML = `<div class="panel"><div class="sub-h">🤖 ${T('Automatic check')}</div><p>${res.length - bad.length - low} ${T('modules passed every check')} · <b>${bad.length}</b> ${T('need a teacher to look')} · ${low} ${T('only miss a translation or a longer summary')}.</p>
        <p class="muted-p"><small>${T('The automatic check finds likely problems. A teacher still decides: open the module, check it, then approve it or request changes.')}</small></p>
        <div class="tp-row"><button class="btn small" id="acfilter">${T('Show only flagged modules in the list')}</button><button class="btn small" id="accsv">⬇️ CSV</button></div>
        <table class="tp-table"><thead><tr><th>${T('Module')}</th><th>${T('Class')}</th><th>${T('What to check')}</th></tr></thead><tbody>${bad.slice(0, 200).map((r) => `<tr><td><span class="risk ${sev(r)}">${sev(r) === 'high' ? '!' : '?'}</span> <button class="linkbtn" data-r2="${r.m.id}">${esc(r.m.title)}</button></td><td>${r.m.year}</td><td><small>${r.issues.filter((x) => x[0] !== 'low').map((x) => esc(x[1])).join('<br>')}</small></td></tr>`).join('')}</tbody></table></div>`;
      box.querySelectorAll('[data-r2]').forEach((b) => b.addEventListener('click', () => { form(b.dataset.r2); document.getElementById('rform').scrollIntoView({ behavior: 'smooth' }); }));
      document.getElementById('acfilter').addEventListener('click', () => { flagged = new Set(bad.map((r) => r.m.id)); shown = 80; list(); });
      document.getElementById('accsv').addEventListener('click', () => { const rows = [['id', 'class', 'title', 'severity', 'issues']].concat(res.filter((r) => r.issues.length).map((r) => [r.m.id, r.m.year, r.m.title, sev(r), r.issues.map((x) => x[0] + ': ' + x[1]).join(' | ')]));
        const csv = rows.map((r) => r.map((c) => '"' + String(c).replace(/"/g, '""') + '"').join(',')).join('\n'); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'chp-module-check.csv'; a.click(); });
    });
    function form(id) {
      const m = CHP.modules.find((x) => x.id === id), mine = revs.find((r) => r.module_id === id && r.reviewer_id === DB.profile.id) || {}, others = revs.filter((r) => r.module_id === id);
      const tv = (lang, field) => (trs.find((t) => t.module_id === id && t.lang === lang && t.field === field) || {}).value || (CHP.tm ? CHP.tm(m, lang, field) || '' : '');
      const auto = CHP.ai ? CHP.ai.checkModule(m) : [], canAppr = DB.isApprovedTeacher();
      document.getElementById('rform').innerHTML = `<div class="sub-h">${esc(m.year)} · ${esc(m.topic)}</div><h3><a href="#m-${id}">${esc(m.title)}</a></h3><p><code>${m.formula}</code></p><p class="muted-p">${m.summary}</p>
        <div class="ai-check"><b>🤖 ${T('Automatic check')}:</b> ${auto.filter((x) => x[0] !== 'low').length ? `<ul>${auto.filter((x) => x[0] !== 'low').map((x) => `<li><span class="risk ${x[0]}">${x[0] === 'high' ? '!' : '?'}</span> ${esc(x[1])}</li>`).join('')}</ul>` : `${T('no problems found in the calculations, sliders and practice questions. Still check the meaning, level and real-life examples yourself.')}`}</div>
        ${others.length ? `<p><small>${others.map((r) => `${r.verdict === 'approved' ? '✅' : '✏️'} ${esc(r.reviewer || T('teacher'))}${r.comment ? ': ' + esc(r.comment) : ''}`).join('<br>')}</small></p>` : ''}
        <form id="rf" class="aform"><div class="checks">${CHECKS.map(([k, l]) => `<label><input type="checkbox" name="${k}" ${mine.checks && mine.checks[k] ? 'checked' : ''}> ${T(l)}</label>`).join('')}</div>
          <label>${T('Comment for the authors')}<textarea name="c" rows="2" maxlength="500">${esc(mine.comment || '')}</textarea></label>
          <div class="sub-h">${T('Translations')}</div>
          <div class="aform inline"><label>Français — ${T('title')}<input name="fr_title" value="${esc(tv('fr', 'title'))}"></label><label>Kinyarwanda — ${T('title')}<input name="rw_title" value="${esc(tv('rw', 'title'))}"></label></div>
          <div class="aform inline"><label>Français — ${T('summary')}<textarea name="fr_summary" rows="2">${esc(tv('fr', 'summary'))}</textarea></label><label>Kinyarwanda — ${T('summary')}<textarea name="rw_summary" rows="2">${esc(tv('rw', 'summary'))}</textarea></label></div>
          ${CHP.ai && CHP.ai.onlineReady() ? `<p><button type="button" class="btn small" id="aitr">✨ ${T('Draft the translations with AI')}</button> <small class="muted-p">${T('AI drafts are only a start: a teacher who speaks the language must check them.')}</small></p>` : ''}
          <label><input type="checkbox" name="trok"> ${T('I checked these translations (mark as approved)')}</label>
          <div class="physbtns">${canAppr ? `<button class="btn primary" name="v" value="approved">✅ ${T('Approve module')}</button><button class="btn" name="v" value="changes">✏️ ${T('Request changes')}</button>` : `<p class="notice">⏳ ${T('Approving is switched on after your teacher account is approved.')}</p>`}</div><p class="aflash" id="rf-m"></p></form>`;
      const ait = document.getElementById('aitr'); if (ait) ait.addEventListener('click', async () => { const R0 = document.getElementById('rf'), msg = document.getElementById('rf-m'); flash(msg, '…');
        try { const r = await CHP.ai.cloud('translate', { title: m.title, summary: U && m.summary ? m.summary.replace(/<[^>]+>/g, '') : '', year: m.year }); ['fr', 'rw'].forEach((lg) => { if (r[lg]) { if (r[lg].title) R0[lg + '_title'].value = r[lg].title; if (r[lg].summary) R0[lg + '_summary'].value = r[lg].summary; } }); flash(msg, T('Draft ready. Check every word before you save.')); } catch (er) { flash(msg, er.message, true); } });
      const R = document.getElementById('rf'); let verdict = 'approved'; R.querySelectorAll('[name=v]').forEach((b) => b.addEventListener('click', () => (verdict = b.value)));
      R.addEventListener('submit', async (e) => { e.preventDefault(); const msg = document.getElementById('rf-m'); if (!canAppr) { flash(msg, T('Approving is switched on after your teacher account is approved.'), true); return; }
        try { const checks = Object.fromEntries(CHECKS.map(([k]) => [k, R[k].checked])); await DB.submitReview(id, verdict, checks, R.c.value.trim());
          for (const lang of ['fr', 'rw']) for (const field of ['title', 'summary']) { const v = R[lang + '_' + field].value.trim(); if (v) await DB.saveTranslation(id, lang, field, v, R.trok.checked ? 'approved' : 'draft'); }
          flash(msg, T('Review saved. Thank you!')); const fresh = await DB.reviews(); revs.splice(0, revs.length, ...fresh); list(); if (CHP.reloadTranslations) CHP.reloadTranslations(); } catch (er) { flash(msg, er.message, true); } });
    }
  }

  /* ---------- review badge on each module page ---------- */
  let revCache = null;
  CHP.afterModule = async (m) => {
    const h = document.querySelector('.mhead h1'); if (!h || document.getElementById('revbadge')) return;
    const span = document.createElement('span'); span.id = 'revbadge'; span.className = 'revbadge'; h.after(span);
    if (m.custom) { span.textContent = m.custom.status === 'approved' ? '✅ ' + T('Teacher formula · approved') : '⏳ ' + T('Teacher formula · awaiting review'); return; }
    try { revCache = revCache || (await DB.reviews()); } catch (e) { revCache = []; }
    const r = revCache.filter((x) => x.module_id === m.id), ok = r.filter((x) => x.verdict === 'approved').length;
    span.textContent = r.length ? (ok === r.length ? `✅ ${T('Reviewed by')} ${ok} ${ok > 1 ? T('teachers') : T('teacher')}` : `✏️ ${T('Changes requested by a reviewer')}`) : `⏳ ${T('Awaiting teacher review')}`;
  };

  CHP.PAGES = CHP.PAGES || {};
  Object.assign(CHP.PAGES, {
    account: { title: 'Account', render: renderAccount }, student: { title: 'My learning', render: renderStudent }, teacher: { title: 'Teacher dashboard', render: renderTeacher },
    lessonbuilder: { title: 'Lesson builder', nav: 'teacher', render: renderLessonBuilder }, newformula: { title: 'Create a formula', nav: 'teacher', render: renderNewFormula }, review: { title: 'Review modules', nav: 'teacher', render: renderReview },
  });
  DB.ready.then(() => { header(); });
})();
