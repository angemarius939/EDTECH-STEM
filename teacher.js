/* CHP modern teacher portal (#teacher): overview with analytics, classes, class analytics, weekly lesson planner,
   gradebook with CSV export and printable report cards, quiz builder, class messages, and links to every other tool.
   Students get #quizzes: class news and quizzes to take. Works on this device (local) and online (Supabase). */
(function () {
  'use strict';
  const DB = CHP.db, U = CHP.util, f = (x, s = 3) => U.fmt(x, s);
  const T = (k) => (CHP.t ? CHP.t(k) : k);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const YEARS = CHP.YEARS.map((y) => y[0]);
  const yname = (y) => (CHP.YEARS.find((x) => x[0] === y) || [y, y])[1];
  const modOf = (id) => CHP.modules.find((m) => m.id === id);
  const avg = (a) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : null);
  const num = (x) => (x == null || x === '' || isNaN(+x) ? null : +x);
  const pct = (x) => (x == null ? '—' : Math.round(x) + '%');
  const band = (x) => (x == null ? '' : x >= 70 ? 'good' : x >= 50 ? 'mid' : 'low');
  const ld = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const sv = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } };
  const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const monday = (off) => { const d = new Date(); d.setHours(12, 0, 0, 0); const k = (d.getDay() + 6) % 7; d.setDate(d.getDate() - k + off * 7); return d; };
  const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const flash = (el, msg, bad) => { if (!el) return; el.textContent = msg; el.className = 'aflash ' + (bad ? 'bad' : 'ok'); };
  const itemsOf = (a) => (a.kind === 'project' ? (a.project_ids || []).map((id) => 'proj-' + id) : (a.module_ids || []).map((id) => 'hw-' + id));

  /* ---------------- data cache for one visit ---------------- */
  function cache() {
    const C = { members: {}, progress: {}, subs: {}, resp: {} };
    return {
      cls: [], asg: [], posts: [], postErr: '',
      async load() {
        const [cls, asg] = await Promise.all([DB.myClasses(), DB.assignments().catch(() => [])]);
        this.cls = cls; this.asg = asg;
        try { this.posts = await DB.posts(); this.postErr = ''; } catch (e) { this.posts = []; this.postErr = e.message; }
      },
      members: (cid) => C.members[cid] || (C.members[cid] = DB.classMembers(cid).catch(() => [])),
      progress: (cid) => C.progress[cid] || (C.progress[cid] = DB.classProgress(cid).catch(() => [])),
      subs: (aid) => C.subs[aid] || (C.subs[aid] = DB.assignmentSubmissions(aid).catch(() => [])),
      resp: (pid) => C.resp[pid] || (C.resp[pid] = DB.postResponses(pid).catch(() => [])),
      drop() { C.members = {}; C.progress = {}; C.subs = {}; C.resp = {}; },
    };
  }

  /* per-student scores for one class: homework (assignment averages) and quizzes */
  async function classBook(D, c) {
    const mem = await D.members(c.id);
    const asg = D.asg.filter((a) => a.class_id === c.id), quiz = D.posts.filter((p) => p.kind === 'quiz' && p.class_id === c.id);
    const subs = await Promise.all(asg.map((a) => D.subs(a.id))), resp = await Promise.all(quiz.map((q) => D.resp(q.id)));
    const cols = asg.map((a, i) => ({ kind: 'hw', id: a.id, title: a.title, a, rows: subs[i], n: itemsOf(a).length })).concat(quiz.map((q, i) => ({ kind: 'quiz', id: q.id, title: q.title, rows: resp[i] })));
    const cell = (sid, col) => {
      const r = col.rows.filter((x) => x.student_id === sid); if (!r.length) return null;
      const sc = r.map((x) => num(x.score)).filter((x) => x != null); return { score: avg(sc), done: r.length, of: col.kind === 'hw' ? col.n : 1, date: r.map((x) => x.created_at).sort().pop() };
    };
    const students = mem.map((s) => { const cells = cols.map((col) => cell(s.id, col)); const scores = cells.map((x) => x && x.score).filter((x) => x != null); return { s, cells, avg: avg(scores), done: cells.filter(Boolean).length }; });
    return { mem, cols, students };
  }

  /* ---------------- tiny charts (HTML/CSS, no library) ---------------- */
  const bars = (rows, unit = '') => `<div class="tp-bars">${rows.map(([l, v, max, cls]) => `<div class="tp-bar"><span title="${esc(l)}">${esc(l)}</span><div><i class="${cls || ''}" style="width:${max ? Math.max(2, (100 * v) / max) : 0}%"></i></div><b>${typeof v === 'number' ? (unit === '%' ? Math.round(v) + '%' : f(v)) : v}</b></div>`).join('')}</div>`;
  const spark = (vals, labels) => { const mx = Math.max(1, ...vals); return `<div class="tp-spark">${vals.map((v, i) => `<div title="${esc(labels[i])}: ${v}"><i style="height:${(100 * v) / mx}%"></i><small>${esc(labels[i])}</small></div>`).join('')}</div>`; };

  /* ================= portal ================= */
  const TABS = [['overview', '🏠', 'Overview'], ['classes', '👥', 'Classes'], ['analytics', '📊', 'Analytics'], ['planner', '🗓️', 'Lesson planner'], ['gradebook', '📒', 'Gradebook'], ['quizzes', '📝', 'Quizzes'], ['messages', '📣', 'Messages'], ['ai', '🤖', 'AI assistant'], ['tools', '🧰', 'More tools']];
  async function renderPortal(app) {
    await DB.ready;
    if (!DB.profile) { location.hash = '#account'; return; }
    if (DB.profile.role !== 'teacher') { location.hash = '#student'; return; }
    const p = DB.profile, D = cache();
    let tab = (() => { try { return sessionStorage.getItem('chp:ttab') || 'overview'; } catch (e) { return 'overview'; } })();
    app.innerHTML = `<div class="tp">
      <aside class="tp-nav">
        <div class="tp-me"><div class="tp-av">${esc((p.full_name || '?').trim().charAt(0).toUpperCase())}</div><div><b>${esc(p.full_name)}</b><small>${T('Teacher')}${p.school ? ' · ' + esc(p.school) : ''}</small></div></div>
        <nav>${TABS.map(([k, ic, n]) => `<button data-tp="${k}" aria-current="${k === tab}"><span>${ic}</span>${T(n)}</button>`).join('')}</nav>
        <a class="tp-home" href="#home">← ${T('All formulas')}</a>
      </aside>
      <section class="tp-main" id="tpmain"><p class="muted-p">…</p></section>
    </div>`;
    const main = app.querySelector('#tpmain');
    const go = async (k) => { tab = k; try { sessionStorage.setItem('chp:ttab', k); } catch (e) { /* ignore */ } app.querySelectorAll('[data-tp]').forEach((b) => b.setAttribute('aria-current', b.dataset.tp === k)); main.innerHTML = '<p class="muted-p">…</p>'; try { await VIEWS[k](main, D, go); } catch (e) { main.innerHTML = `<div class="notice">${esc(e.message)}</div>`; } };
    app.querySelectorAll('[data-tp]').forEach((b) => b.addEventListener('click', () => go(b.dataset.tp)));
    await D.load();
    go(tab);
  }
  const head = (title, sub, actions = '') => `<div class="tp-head"><div><h1>${title}</h1>${sub ? `<p class="inwords">${sub}</p>` : ''}</div><div class="tp-actions">${actions}</div></div>`;
  const classSelect = (D, id) => `<select id="${id}" class="tp-sel">${D.cls.map((c) => `<option value="${c.id}">${esc(c.name)} · ${c.year}</option>`).join('')}</select>`;
  const noClass = (go) => `<div class="tp-empty"><p>${T('Create a class first: students join with its code.')}</p><button class="btn primary" data-goclasses>${T('Create a class')}</button></div>`;
  const bindEmpty = (el, go) => { const b = el.querySelector('[data-goclasses]'); if (b) b.addEventListener('click', () => go('classes')); };
  const postNote = (D) => (D.postErr ? `<div class="notice">⚠️ ${esc(D.postErr)}</div>` : '');

  const VIEWS = {
    /* ---------- overview ---------- */
    async overview(el, D, go) {
      const mems = await Promise.all(D.cls.map((c) => D.members(c.id)));
      const students = new Set(mems.flat().map((s) => s.id)).size;
      const subs = (await Promise.all(D.asg.slice(0, 40).map((a) => D.subs(a.id)))).flat();
      const quizzes = D.posts.filter((x) => x.kind === 'quiz'), resp = (await Promise.all(quizzes.slice(0, 40).map((q) => D.resp(q.id)))).flat();
      const all = subs.concat(resp), now = Date.now(), wk = all.filter((x) => x.created_at && now - Date.parse(x.created_at) < 7 * 864e5).length;
      const scores = all.map((x) => num(x.score)).filter((x) => x != null);
      const days = [...Array(14)].map((_, i) => { const d = new Date(now - (13 - i) * 864e5); return iso(d); });
      const perDay = days.map((d) => all.filter((x) => (x.created_at || '').slice(0, 10) === d).length);
      const today = iso(new Date()), soon = D.asg.filter((a) => a.due_date && a.due_date >= today && a.due_date <= iso(new Date(now + 7 * 864e5)));
      const dow = (new Date().getDay() + 6) % 7, wkIso = iso(monday(0));
      const plans = D.posts.filter((x) => x.kind === 'plan' && x.data && x.data.day === dow && (x.data.repeat || x.data.week === wkIso)).sort((a, b) => a.data.period - b.data.period);
      // students who need help: lowest average across homework and quizzes
      const byStu = {}; all.forEach((x) => { const v = num(x.score); if (v == null) return; (byStu[x.student_id] = byStu[x.student_id] || { name: x.student_name || '', s: [] }).s.push(v); });
      const help = Object.values(byStu).map((x) => ({ name: x.name, a: avg(x.s) })).filter((x) => x.a < 60).sort((a, b) => a.a - b.a).slice(0, 6);
      const kpi = [['👥', D.cls.length, T('classes')], ['🎒', students, T('students')], ['📝', D.asg.length, T('homework and projects')], ['📥', wk, T('submissions this week')], ['⭐', scores.length ? Math.round(avg(scores)) + '%' : '—', T('average score')], ['🧪', quizzes.length, T('quizzes')]];
      el.innerHTML = `${head(`${T('Hello')}, ${esc(DB.profile.full_name.split(' ')[0])} 👋`, T('Here is what is happening in your classes.'), `<a class="btn primary" href="#assign">＋ ${T('Homework')}</a><button class="btn" data-go="planner">🗓️ ${T('Plan a lesson')}</button><button class="btn" data-go="quizzes">📝 ${T('New quiz')}</button><button class="btn" data-go="messages">📣 ${T('Message')}</button>`)}
        ${postNote(D)}
        <div class="tp-kpis">${kpi.map(([i, v, l]) => `<div class="tp-kpi"><span>${i}</span><b>${v}</b><small>${l}</small></div>`).join('')}</div>
        <div class="tp-grid">
          <section class="tp-card wide"><h3>${T('Activity: last 14 days')}</h3>${all.length ? spark(perDay, days.map((d) => d.slice(8))) : `<p class="muted-p">${T('Submissions will appear here once students start handing in work.')}</p>`}</section>
          <section class="tp-card"><h3>🗓️ ${T('Today')}</h3>${plans.length ? `<ul class="tp-list">${plans.map((x) => `<li><b>P${x.data.period}</b> ${esc(x.title)} <small>${esc((D.cls.find((c) => c.id === x.class_id) || {}).name || '')}</small></li>`).join('')}</ul>` : `<p class="muted-p">${T('No lessons planned for today.')}</p><button class="btn small" data-go="planner">${T('Open the planner')}</button>`}</section>
          <section class="tp-card"><h3>⏰ ${T('Due in the next 7 days')}</h3>${soon.length ? `<ul class="tp-list">${soon.map((a) => `<li>${a.kind === 'project' ? '🛠️' : '📝'} ${esc(a.title)} <small>${esc(a.due_date)}</small></li>`).join('')}</ul>` : `<p class="muted-p">${T('Nothing due this week.')}</p>`}</section>
          <section class="tp-card"><h3>🆘 ${T('Students who may need help')}</h3>${help.length ? bars(help.map((x) => [x.name || '—', x.a, 100, band(x.a)]), '%') : `<p class="muted-p">${T('No student is below 60% at the moment.')}</p>`}</section>
          <section class="tp-card"><h3>👥 ${T('My classes')}</h3>${D.cls.length ? `<ul class="tp-list">${D.cls.map((c, i) => `<li><b>${esc(c.name)}</b> <small>${c.year} · ${mems[i].length} ${T('students')}</small> <span class="code">${esc(c.code)}</span></li>`).join('')}</ul>` : noClass(go)}</section>
        </div>`;
      el.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => go(b.dataset.go))); bindEmpty(el, go);
    },

    /* ---------- classes ---------- */
    async classes(el, D, go) {
      const mems = await Promise.all(D.cls.map((c) => D.members(c.id)));
      el.innerHTML = `${head(T('Classes'), T('Create a class and give its code to your students. They join from their account page.'))}
        ${DB.isApprovedTeacher() ? '<div id="tpreq"></div>' : `<div class="notice">⏳ ${T('Your teacher account is waiting for approval by an approved teacher.')}</div>`}
        <section class="tp-card"><h3>＋ ${T('Create a class')}</h3><form id="tpfc" class="aform inline"><fieldset ${DB.isApprovedTeacher() ? '' : 'disabled'} style="display:contents"><input name="n" placeholder="${T('Class name, e.g. P5 A')}" required maxlength="50"><select name="y">${YEARS.map((y) => `<option value="${y}">${yname(y)}</option>`).join('')}</select><button class="btn primary">${T('Create')}</button></fieldset></form><p class="aflash" id="tpfcm"></p></section>
        <div class="tp-cards">${D.cls.map((c, i) => `<div class="tp-class"><div class="tp-class-h"><b>${esc(c.name)}</b><span class="ybadge">${c.year}</span></div><div class="tp-code"><span>${T('Join code')}</span><b>${esc(c.code)}</b><button class="btn small" data-copy="${esc(c.code)}">${T('Copy')}</button></div><p>${mems[i].length} ${T('students')}</p><ul class="tp-mini">${mems[i].slice(0, 6).map((s) => `<li>${esc(s.full_name)}</li>`).join('')}${mems[i].length > 6 ? `<li>+${mems[i].length - 6}</li>` : ''}</ul><div class="tp-row"><button class="btn small" data-an="${c.id}">📊 ${T('Analytics')}</button><button class="btn small" data-gb="${c.id}">📒 ${T('Gradebook')}</button></div></div>`).join('')}</div>`;
      el.querySelector('#tpfc').addEventListener('submit', async (e) => { e.preventDefault(); const m = el.querySelector('#tpfcm'); try { const c = await DB.createClass(e.target.n.value.trim(), e.target.y.value); flash(m, T('Class created. Code:') + ' ' + c.code); await D.load(); D.drop(); go('classes'); } catch (er) { flash(m, er.message, true); } });
      el.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', () => { try { navigator.clipboard.writeText(b.dataset.copy); b.textContent = '✓'; } catch (e) { /* ignore */ } }));
      el.querySelectorAll('[data-an]').forEach((b) => b.addEventListener('click', () => { try { sessionStorage.setItem('chp:tcls', b.dataset.an); } catch (e) { /* ignore */ } go('analytics'); }));
      el.querySelectorAll('[data-gb]').forEach((b) => b.addEventListener('click', () => { try { sessionStorage.setItem('chp:tcls', b.dataset.gb); } catch (e) { /* ignore */ } go('gradebook'); }));
      const box = el.querySelector('#tpreq');
      if (box) { let pend = []; try { pend = await DB.pendingTeachers(); } catch (e) { /* none */ }
        if (pend.length) { box.innerHTML = `<section class="tp-card"><h3>${T('Teacher accounts waiting for approval')}</h3><ul class="tp-list">${pend.map((u) => `<li><b>${esc(u.full_name)}</b> <small>@${esc(u.username)}${u.school ? ' · ' + esc(u.school) : ''}</small> <button class="btn small" data-appr="${u.id}">${T('Approve')}</button></li>`).join('')}</ul><p class="muted-p">${T('Only approve people you know are teachers.')}</p></section>`;
          box.querySelectorAll('[data-appr]').forEach((b) => b.addEventListener('click', async () => { await DB.approveTeacher(b.dataset.appr); go('classes'); })); } }
    },

    /* ---------- analytics ---------- */
    async analytics(el, D, go) {
      if (!D.cls.length) { el.innerHTML = head(T('Analytics')) + noClass(go); bindEmpty(el, go); return; }
      el.innerHTML = `${head(T('Class analytics'), T('Progress on formulas, homework and quizzes for each student.'), classSelect(D, 'tpac'))}<div id="tpab"><p class="muted-p">…</p></div>`;
      const sel = el.querySelector('#tpac'); try { const k = sessionStorage.getItem('chp:tcls'); if (k && D.cls.some((c) => c.id === k)) sel.value = k; } catch (e) { /* ignore */ }
      const draw = async () => {
        const c = D.cls.find((x) => x.id === sel.value), box = el.querySelector('#tpab'); try { sessionStorage.setItem('chp:tcls', c.id); } catch (e) { /* ignore */ }
        const [book, prog] = await Promise.all([classBook(D, c), D.progress(c.id)]);
        if (!book.mem.length) { box.innerHTML = `<div class="tp-empty"><p>${T('No students yet. Share the code')} <span class="code">${esc(c.code)}</span></p></div>`; return; }
        const pOf = (sid) => prog.filter((x) => x.student_id === sid);
        const rows = book.students.map((x) => { const pr = pOf(x.s.id), att = pr.reduce((s, r) => s + (r.attempts || 0), 0), cor = pr.reduce((s, r) => s + (r.correct || 0), 0), done = pr.filter((r) => r.completed).length;
          const acc = att ? (100 * cor) / att : null, hwItems = book.cols.filter((col) => col.kind === 'hw').reduce((s, col) => s + col.n, 0), hwDone = x.cells.reduce((s, cl, i) => s + (cl && book.cols[i].kind === 'hw' ? cl.done : 0), 0);
          const quizS = x.cells.map((cl, i) => (book.cols[i].kind === 'quiz' && cl ? cl.score : null)).filter((v) => v != null);
          const status = !att && !x.done ? ['none', T('Not started')] : (x.avg != null && x.avg < 50) || (acc != null && acc < 50) ? ['low', T('Needs help')] : ['good', T('On track')];
          return { x, done, acc, hwItems, hwDone, quiz: avg(quizS), status }; });
        // difficulty per formula
        const per = {}; prog.forEach((r) => { const k = r.module_id; (per[k] = per[k] || { att: 0, cor: 0, done: 0 }); per[k].att += r.attempts || 0; per[k].cor += r.correct || 0; per[k].done += r.completed ? 1 : 0; });
        const fm = Object.entries(per).filter(([id]) => modOf(id)).map(([id, v]) => ({ id, t: modOf(id).title, acc: v.att ? (100 * v.cor) / v.att : 0, done: (100 * v.done) / book.mem.length, att: v.att }));
        const hard = fm.filter((x) => x.att >= 2).sort((a, b) => a.acc - b.acc).slice(0, 8), top = fm.sort((a, b) => b.done - a.done).slice(0, 8);
        const active = rows.filter((r) => r.status[0] !== 'none').length, classAvg = avg(rows.map((r) => r.x.avg).filter((v) => v != null));
        box.innerHTML = `<div class="tp-kpis">
            <div class="tp-kpi"><span>🎒</span><b>${book.mem.length}</b><small>${T('students')}</small></div>
            <div class="tp-kpi"><span>⚡</span><b>${Math.round((100 * active) / book.mem.length)}%</b><small>${T('active students')}</small></div>
            <div class="tp-kpi"><span>⭐</span><b>${pct(classAvg)}</b><small>${T('class average')}</small></div>
            <div class="tp-kpi"><span>🆘</span><b>${rows.filter((r) => r.status[0] === 'low').length}</b><small>${T('need help')}</small></div></div>
          <div class="tp-grid">
            <section class="tp-card wide"><h3>${T('Students')}</h3><div class="tscroll"><table class="tp-table"><thead><tr><th>${T('Student')}</th><th>${T('Formulas done')}</th><th>${T('Practice accuracy')}</th><th>${T('Homework handed in')}</th><th>${T('Homework average')}</th><th>${T('Quiz average')}</th><th>${T('Status')}</th></tr></thead>
              <tbody>${rows.map((r) => `<tr><td><b>${esc(r.x.s.full_name)}</b></td><td>${r.done}</td><td class="${band(r.acc)}">${pct(r.acc)}</td><td>${r.hwDone}/${r.hwItems}</td><td class="${band(r.x.avg)}">${pct(avg(r.x.cells.map((cl, i) => (book.cols[i].kind === 'hw' && cl ? cl.score : null)).filter((v) => v != null)))}</td><td class="${band(r.quiz)}">${pct(r.quiz)}</td><td><span class="tp-chip ${r.status[0]}">${r.status[1]}</span></td></tr>`).join('')}</tbody></table></div></section>
            <section class="tp-card"><h3>🧗 ${T('Hardest formulas (lowest accuracy)')}</h3>${hard.length ? bars(hard.map((x) => [x.t, x.acc, 100, band(x.acc)]), '%') : `<p class="muted-p">${T('Not enough practice yet.')}</p>`}</section>
            <section class="tp-card"><h3>✅ ${T('Formulas completed by the class')}</h3>${top.length ? bars(top.map((x) => [x.t, x.done, 100, 'good']), '%') : `<p class="muted-p">${T('No formulas completed yet.')}</p>`}</section>
          </div>`;
      };
      sel.addEventListener('change', draw); draw();
    },

    /* ---------- lesson planner ---------- */
    async planner(el, D, go) {
      let off = 0; const TIMES = ld('chp-tp-times', ['07:30', '08:10', '08:50', '09:30', '10:30', '11:10', '13:30', '14:10']);
      const draw = () => {
        const mon = monday(off), wk = iso(mon), today = iso(new Date());
        const plans = D.posts.filter((x) => x.kind === 'plan' && x.data && (x.data.repeat || x.data.week === wk));
        const at = (d, p) => plans.filter((x) => x.data.day === d && x.data.period === p);
        el.innerHTML = `${head(T('Lesson planner'), T('Plan your week: click a period to add a lesson with formulas, notes and homework.'), `<button class="btn" id="tpprev">◀</button><button class="btn" id="tpnow">${T('This week')}</button><button class="btn" id="tpnext">▶</button><button class="btn" id="tpprint">🖨️ ${T('Print week')}</button>`)}
          ${postNote(D)}<p class="tp-week">${T('Week of')} <b>${mon.toLocaleDateString()}</b></p>
          <div class="tscroll"><table class="tp-plan"><thead><tr><th></th>${DAYS.map((d, i) => { const dt = new Date(mon); dt.setDate(mon.getDate() + i); return `<th class="${iso(dt) === today ? 'today' : ''}">${T(d)}<small>${dt.getDate()}/${dt.getMonth() + 1}</small></th>`; }).join('')}</tr></thead>
          <tbody>${TIMES.map((tm, pi) => `<tr><th><b>P${pi + 1}</b><input class="tp-time" data-ti="${pi}" value="${esc(tm)}" aria-label="Start time of period ${pi + 1}"></th>${DAYS.map((_, di) => `<td><button class="tp-slot" data-d="${di}" data-p="${pi + 1}">${at(di, pi + 1).map((x) => `<span class="tp-lesson" data-id="${x.id}"><b>${esc(x.title)}</b><small>${esc((D.cls.find((c) => c.id === x.class_id) || {}).name || '')}${x.data.repeat ? ' · ↻' : ''}</small></span>`).join('') || '<span class="tp-plus">＋</span>'}</button></td>`).join('')}</tr>`).join('')}</tbody></table></div>
          <dialog class="tp-dlg" id="tpdlg"></dialog>`;
        el.querySelector('#tpprev').addEventListener('click', () => { off--; draw(); }); el.querySelector('#tpnext').addEventListener('click', () => { off++; draw(); }); el.querySelector('#tpnow').addEventListener('click', () => { off = 0; draw(); });
        el.querySelector('#tpprint').addEventListener('click', () => window.print());
        el.querySelectorAll('.tp-time').forEach((i) => i.addEventListener('change', () => { TIMES[+i.dataset.ti] = i.value; sv('chp-tp-times', TIMES); }));
        el.querySelectorAll('.tp-slot').forEach((b) => b.addEventListener('click', (e) => { const ls = e.target.closest('.tp-lesson'); open(+b.dataset.d, +b.dataset.p, ls ? D.posts.find((x) => x.id === ls.dataset.id) : null, wk); }));
      };
      const open = (day, period, plan, wk) => {
        const dlg = el.querySelector('#tpdlg'), d = plan ? plan.data : { module_ids: [], notes: '', repeat: false };
        const picked = (d.module_ids || []).slice();
        dlg.innerHTML = `<form method="dialog" class="aform" id="tpform"><h3>${plan ? T('Edit lesson') : T('New lesson')} · ${T(DAYS[day])} P${period}</h3>
          <label>${T('Title')}<input name="t" required maxlength="80" value="${esc(plan ? plan.title : '')}" placeholder="${T('e.g. Area of a triangle')}"></label>
          <label>${T('Class')}<select name="c">${D.cls.map((c) => `<option value="${c.id}" ${plan && plan.class_id === c.id ? 'selected' : ''}>${esc(c.name)} · ${c.year}</option>`).join('')}</select></label>
          <label>${T('Formulas for this lesson')}<input id="tpfq" placeholder="${T('Search, e.g. area')}"></label><div class="pickl" id="tpfl"></div><div id="tpchips" class="tp-chips"></div>
          <label>${T('Notes: objectives, activities, materials')}<textarea name="n" rows="4" maxlength="1500">${esc(d.notes || '')}</textarea></label>
          <label class="tp-check"><input type="checkbox" name="r" ${d.repeat ? 'checked' : ''}> ${T('Repeat every week (timetable)')}</label>
          <div class="tp-row"><button class="btn primary" value="save">${T('Save')}</button>${plan ? `<button class="btn" type="button" id="tppw">🖨️ ${T('Worksheet')}</button><button class="btn" type="button" id="tppo">▶ ${T('Present')}</button><button class="btn" type="button" id="tpph">📝 ${T('Set as homework')}</button><button class="btn" type="button" id="tppd">${T('Delete')}</button>` : ''}<button class="btn" value="cancel" formnovalidate>${T('Close')}</button></div><p class="aflash" id="tppm"></p></form>`;
        const cls = () => D.cls.find((c) => c.id === dlg.querySelector('[name=c]').value);
        const list = () => { const q = dlg.querySelector('#tpfq').value.toLowerCase(), c = cls(), i = YEARS.indexOf(c ? c.year : 'S6');
          dlg.querySelector('#tpfl').innerHTML = CHP.modules.filter((m) => YEARS.indexOf(m.year) <= i + 1 && (!q || (m.title + ' ' + m.topic).toLowerCase().includes(q))).slice(0, 30).map((m) => `<label class="pick"><input type="checkbox" data-m="${m.id}" ${picked.includes(m.id) ? 'checked' : ''}> <b>${esc(m.title)}</b> <small>${m.year} · ${esc(m.topic)}</small></label>`).join('');
          dlg.querySelectorAll('#tpfl [data-m]').forEach((x) => x.addEventListener('change', () => { const k = x.dataset.m, j = picked.indexOf(k); if (x.checked && j < 0) picked.push(k); if (!x.checked && j >= 0) picked.splice(j, 1); chips(); })); };
        const chips = () => { dlg.querySelector('#tpchips').innerHTML = picked.map((k) => `<span class="chip">${esc((modOf(k) || {}).title || k)}</span>`).join(''); };
        dlg.querySelector('#tpfq').addEventListener('input', list); dlg.querySelector('[name=c]').addEventListener('change', list); list(); chips();
        const msg = dlg.querySelector('#tppm');
        dlg.querySelector('#tpform').addEventListener('submit', async (e) => {
          if (e.submitter && e.submitter.value === 'cancel') return;
          e.preventDefault(); const F = e.target;
          try { await DB.savePost({ id: plan ? plan.id : undefined, kind: 'plan', class_id: F.c.value, title: F.t.value.trim(), data: { day, period, week: wk, repeat: F.r.checked, module_ids: picked, notes: F.n.value.trim() } }); await D.load(); dlg.close(); draw(); } catch (er) { flash(msg, er.message, true); }
        });
        if (plan) {
          dlg.querySelector('#tppw').addEventListener('click', () => (picked.length ? CHP.printWorksheet(picked, plan.title) : flash(msg, T('Add formulas first.'), true)));
          dlg.querySelector('#tppo').addEventListener('click', () => { if (picked[0]) { dlg.close(); location.hash = '#m-' + picked[0]; } else flash(msg, T('Add formulas first.'), true); });
          dlg.querySelector('#tpph').addEventListener('click', async () => { if (!picked.length) return flash(msg, T('Add formulas first.'), true); try { await DB.saveAssignment({ class_id: plan.class_id, kind: 'homework', title: plan.title, instructions: d.notes || '', module_ids: picked, project_ids: [], questions: 3, due_date: null }); await D.load(); flash(msg, T('Homework set for the class.')); } catch (er) { flash(msg, er.message, true); } });
          dlg.querySelector('#tppd').addEventListener('click', async () => { if (!confirm(T('Delete this lesson?'))) return; await DB.deletePost(plan.id); await D.load(); dlg.close(); draw(); });
        }
        if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
      };
      if (!D.cls.length) { el.innerHTML = head(T('Lesson planner')) + noClass(go); bindEmpty(el, go); return; }
      draw();
    },

    /* ---------- gradebook ---------- */
    async gradebook(el, D, go) {
      if (!D.cls.length) { el.innerHTML = head(T('Gradebook')) + noClass(go); bindEmpty(el, go); return; }
      el.innerHTML = `${head(T('Gradebook'), T('Every homework, project and quiz score for each student.'), `${classSelect(D, 'tpgc')}<button class="btn" id="tpcsv">⬇ ${T('Export CSV')}</button><button class="btn" id="tprep">🖨️ ${T('Report cards')}</button>`)}<div id="tpgb"><p class="muted-p">…</p></div>`;
      const sel = el.querySelector('#tpgc'); try { const k = sessionStorage.getItem('chp:tcls'); if (k && D.cls.some((c) => c.id === k)) sel.value = k; } catch (e) { /* ignore */ }
      let book = null, c = null;
      const draw = async () => {
        c = D.cls.find((x) => x.id === sel.value); book = await classBook(D, c); const box = el.querySelector('#tpgb'); try { sessionStorage.setItem('chp:tcls', c.id); } catch (e) { /* ignore */ }
        if (!book.mem.length) { box.innerHTML = `<div class="tp-empty"><p>${T('No students yet.')}</p></div>`; return; }
        if (!book.cols.length) { box.innerHTML = `<div class="tp-empty"><p>${T('No homework or quizzes for this class yet.')}</p><a class="btn primary" href="#assign">＋ ${T('Homework')}</a></div>`; return; }
        box.innerHTML = `<div class="tscroll"><table class="tp-table tp-gb"><thead><tr><th>${T('Student')}</th>${book.cols.map((col) => `<th title="${esc(col.title)}">${col.kind === 'quiz' ? '🧪' : '📝'} ${esc(col.title.slice(0, 18))}</th>`).join('')}<th>${T('Average')}</th></tr></thead>
          <tbody>${book.students.map((x) => `<tr><td><b>${esc(x.s.full_name)}</b></td>${x.cells.map((cl) => `<td class="${cl ? band(cl.score) : 'miss'}">${cl ? (cl.score != null ? Math.round(cl.score) + '%' : '✓') + (cl.of > 1 ? `<small>${cl.done}/${cl.of}</small>` : '') : '—'}</td>`).join('')}<td class="${band(x.avg)}"><b>${pct(x.avg)}</b></td></tr>`).join('')}
          <tr class="tp-foot"><td>${T('Class average')}</td>${book.cols.map((col, i) => `<td>${pct(avg(book.students.map((x) => x.cells[i] && x.cells[i].score).filter((v) => v != null)))}</td>`).join('')}<td>${pct(avg(book.students.map((x) => x.avg).filter((v) => v != null)))}</td></tr></tbody></table></div>
          <p class="muted-p">— ${T('not handed in')} · ${T('Green 70% and above, amber 50–69%, red below 50%.')}</p>`;
      };
      sel.addEventListener('change', draw); await draw();
      el.querySelector('#tpcsv').addEventListener('click', () => {
        if (!book || !book.mem.length) return;
        const lines = [['Student'].concat(book.cols.map((x) => x.title), ['Average'])].concat(book.students.map((x) => [x.s.full_name].concat(x.cells.map((cl) => (cl && cl.score != null ? Math.round(cl.score) : '')), [x.avg != null ? Math.round(x.avg) : ''])));
        const csv = lines.map((l) => l.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
        const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = `CHP-gradebook-${c.name.replace(/\W+/g, '-')}.csv`; document.body.appendChild(a); a.click(); a.remove();
      });
      el.querySelector('#tprep').addEventListener('click', async () => {
        if (!book || !book.mem.length) return; const prog = await D.progress(c.id);
        const pages = book.students.map((x) => { const done = prog.filter((r) => r.student_id === x.s.id && r.completed).length;
          return `<section class="rc"><h1>CHP Learning Lab · ${esc(T('Report card'))}</h1><table class="meta"><tr><td><b>${esc(T('Student'))}</b> ${esc(x.s.full_name)}</td><td><b>${esc(T('Class'))}</b> ${esc(c.name)} (${esc(yname(c.year))})</td></tr><tr><td><b>${esc(T('Teacher'))}</b> ${esc(DB.profile.full_name)}${DB.profile.school ? ' · ' + esc(DB.profile.school) : ''}</td><td><b>${esc(T('Date'))}</b> ${new Date().toLocaleDateString()}</td></tr></table>
            <table class="sc"><tr><th>${esc(T('Work'))}</th><th>${esc(T('Score'))}</th></tr>${book.cols.map((col, i) => `<tr><td>${col.kind === 'quiz' ? 'Quiz' : 'Homework'}: ${esc(col.title)}</td><td>${x.cells[i] ? (x.cells[i].score != null ? Math.round(x.cells[i].score) + '%' : '✓') : esc(T('not handed in'))}</td></tr>`).join('')}<tr class="tot"><td>${esc(T('Average'))}</td><td>${pct(x.avg)}</td></tr></table>
            <p><b>${esc(T('Formulas completed in practice'))}:</b> ${done}</p><p><b>${esc(T('Teacher’s comment'))}:</b></p><div class="lines"></div><p class="sig">${esc(T('Teacher’s signature'))} ____________________ &nbsp; ${esc(T('Parent’s signature'))} ____________________</p></section>`; }).join('');
        const w = window.open('', '_blank'); if (!w) return;
        w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Report cards · ${esc(c.name)}</title><style>body{font-family:Georgia,serif;margin:24px;color:#111}.rc{page-break-after:always;padding-bottom:20px}h1{font-size:20px;border-bottom:3px solid #4338ca;padding-bottom:6px}table{border-collapse:collapse;width:100%;margin:10px 0}td,th{border:1px solid #bbb;padding:6px 8px;text-align:left}table.meta td{border:0;padding:3px 0}.tot td{font-weight:bold;background:#eef2ff}.lines{height:90px;background:repeating-linear-gradient(transparent,transparent 22px,#ccc 23px)}.sig{margin-top:30px}@media print{.noprint{display:none}}</style></head><body><div class="noprint" style="text-align:right"><button onclick="window.print()">🖨️ Print</button></div>${pages}</body></html>`); w.document.close();
      });
    },

    /* ---------- quizzes ---------- */
    async quizzes(el, D, go) {
      const qs = D.posts.filter((x) => x.kind === 'quiz');
      const resp = await Promise.all(qs.map((q) => D.resp(q.id)));
      el.innerHTML = `${head(T('Quizzes'), T('Build a quiz with your own multiple-choice questions and automatic formula questions (new numbers for every student). Scores go to the gradebook.'), D.cls.length ? `<button class="btn primary" id="tpqnew">＋ ${T('New quiz')}</button>` : '')}
        ${postNote(D)}${D.cls.length ? '' : noClass(go)}<div id="tpqb"></div>
        <div class="tp-cards">${qs.map((q, i) => { const sc = resp[i].map((r) => num(r.score)).filter((v) => v != null); return `<div class="tp-class"><div class="tp-class-h"><b>🧪 ${esc(q.title)}</b><span class="ybadge">${(q.data.questions || []).length} Q</span></div><p>${esc((D.cls.find((c) => c.id === q.class_id) || {}).name || '')}${q.data.time ? ' · ⏱ ' + q.data.time + ' min' : ''}</p><p>${resp[i].length} ${T('answers')} · ${T('average')} ${pct(avg(sc))}</p><div class="tp-row"><button class="btn small" data-qr="${q.id}">${T('Results')}</button><button class="btn small" data-qd="${q.id}">${T('Delete')}</button></div></div>`; }).join('') || (D.cls.length ? `<p class="muted-p">${T('No quizzes yet.')}</p>` : '')}</div>`;
      bindEmpty(el, go);
      el.querySelectorAll('[data-qd]').forEach((b) => b.addEventListener('click', async () => { if (!confirm(T('Delete this quiz and its results?'))) return; await DB.deletePost(b.dataset.qd); await D.load(); go('quizzes'); }));
      el.querySelectorAll('[data-qr]').forEach((b) => b.addEventListener('click', async () => { const q = qs.find((x) => x.id === b.dataset.qr), r = await D.resp(q.id), box = el.querySelector('#tpqb');
        box.innerHTML = `<section class="tp-card"><h3>${T('Results')}: ${esc(q.title)}</h3>${r.length ? `<table class="tp-table"><thead><tr><th>${T('Student')}</th><th>${T('Score')}</th><th>${T('Handed in')}</th></tr></thead><tbody>${r.map((x) => `<tr><td>${esc(x.student_name)}</td><td class="${band(num(x.score))}">${pct(num(x.score))}</td><td>${esc((x.created_at || '').slice(0, 16).replace('T', ' '))}</td></tr>`).join('')}</tbody></table>` : `<p class="muted-p">${T('No answers yet.')}</p>`}</section>`; box.scrollIntoView({ behavior: 'smooth' }); }));
      const nb = el.querySelector('#tpqnew'); if (nb) nb.addEventListener('click', () => builder(el.querySelector('#tpqb')));
      function builder(box) {
        const Q = [];
        box.innerHTML = `<section class="tp-card"><h3>＋ ${T('New quiz')}</h3><form id="tpqf" class="aform">
          <div class="aform inline"><label>${T('Title')}<input name="t" required maxlength="80" placeholder="${T('e.g. Fractions check')}"></label><label>${T('Class')}<select name="c">${D.cls.map((c) => `<option value="${c.id}">${esc(c.name)} · ${c.year}</option>`).join('')}</select></label><label>${T('Time limit (minutes, optional)')}<input name="tm" type="number" min="0" max="180" value="0"></label></div>
          <div id="tpqs" class="tp-qs"></div>
          <div class="tp-row"><button type="button" class="btn" id="tpaddmc">＋ ${T('Multiple-choice question')}</button><button type="button" class="btn" id="tpaddf">＋ ${T('Formula question (auto numbers)')}</button></div>
          <div class="tp-row"><button class="btn primary">${T('Publish to the class')}</button></div><p class="aflash" id="tpqm"></p></form></section>`;
        const list = box.querySelector('#tpqs'), F = box.querySelector('#tpqf');
        const yr = () => { const c = D.cls.find((x) => x.id === F.c.value); return YEARS.indexOf(c ? c.year : 'S6'); };
        const draw = () => { list.innerHTML = Q.map((q, i) => q.type === 'mc' ? `<div class="tp-q"><b>${i + 1}.</b> <input data-i="${i}" data-k="q" placeholder="${T('Question')}" value="${esc(q.q)}"><div class="tp-opts">${q.opts.map((o, j) => `<label><input type="radio" name="ok${i}" data-i="${i}" data-ok="${j}" ${q.correct === j ? 'checked' : ''}><input data-i="${i}" data-o="${j}" placeholder="${T('Answer')} ${'ABCD'[j]}" value="${esc(o)}"></label>`).join('')}</div><button type="button" class="linkbtn" data-rm="${i}">✕ ${T('Remove')}</button></div>`
          : `<div class="tp-q tp-qf"><b>${i + 1}.</b> 🧮 <select data-i="${i}" data-k="module_id">${CHP.modules.filter((m) => YEARS.indexOf(m.year) <= yr() + 1).map((m) => `<option value="${m.id}" ${q.module_id === m.id ? 'selected' : ''}>${esc(m.year + ' · ' + m.title)}</option>`).join('')}</select> × <select data-i="${i}" data-k="n">${[1, 2, 3, 4, 5].map((n) => `<option ${q.n === n ? 'selected' : ''}>${n}</option>`).join('')}</select> ${T('questions')}<button type="button" class="linkbtn" data-rm="${i}">✕ ${T('Remove')}</button></div>`).join('') || `<p class="muted-p">${T('Add questions below.')}</p>`;
          list.querySelectorAll('[data-k]').forEach((x) => x.addEventListener('change', () => { Q[+x.dataset.i][x.dataset.k] = x.dataset.k === 'n' ? +x.value : x.value; }));
          list.querySelectorAll('[data-k="q"]').forEach((x) => x.addEventListener('input', () => (Q[+x.dataset.i].q = x.value)));
          list.querySelectorAll('[data-o]').forEach((x) => x.addEventListener('input', () => (Q[+x.dataset.i].opts[+x.dataset.o] = x.value)));
          list.querySelectorAll('[data-ok]').forEach((x) => x.addEventListener('change', () => (Q[+x.dataset.i].correct = +x.dataset.ok)));
          list.querySelectorAll('[data-rm]').forEach((x) => x.addEventListener('click', () => { Q.splice(+x.dataset.rm, 1); draw(); })); };
        box.querySelector('#tpaddmc').addEventListener('click', () => { Q.push({ type: 'mc', q: '', opts: ['', '', '', ''], correct: 0 }); draw(); });
        box.querySelector('#tpaddf').addEventListener('click', () => { const m = CHP.modules.find((x) => YEARS.indexOf(x.year) === yr()) || CHP.modules.find((x) => YEARS.indexOf(x.year) <= yr() + 1); Q.push({ type: 'formula', module_id: m ? m.id : CHP.modules[0].id, n: 2 }); draw(); });
        F.c.addEventListener('change', draw); draw();
        F.addEventListener('submit', async (e) => { e.preventDefault(); const msg = box.querySelector('#tpqm');
          const clean = Q.filter((q) => q.type === 'formula' || (q.q.trim() && q.opts.filter((o) => o.trim()).length >= 2 && (q.opts[q.correct] || '').trim()));
          if (!clean.length) return flash(msg, T('Add at least one complete question.'), true);
          try { await DB.savePost({ kind: 'quiz', class_id: F.c.value, title: F.t.value.trim(), data: { time: +F.tm.value || 0, questions: clean } }); await D.load(); go('quizzes'); } catch (er) { flash(msg, er.message, true); } });
        box.scrollIntoView({ behavior: 'smooth' });
      }
    },

    /* ---------- messages ---------- */
    async messages(el, D, go) {
      const ms = D.posts.filter((x) => x.kind === 'announcement');
      el.innerHTML = `${head(T('Messages'), T('Send announcements to a class: homework reminders, exam dates, congratulations. Students see them in “Quizzes and news”.'))}
        ${postNote(D)}${D.cls.length ? `<section class="tp-card"><h3>📣 ${T('New message')}</h3><form id="tpmf" class="aform"><div class="aform inline"><label>${T('Class')}<select name="c"><option value="*">${T('All my classes')}</option>${D.cls.map((c) => `<option value="${c.id}">${esc(c.name)} · ${c.year}</option>`).join('')}</select></label><label class="grow">${T('Title')}<input name="t" required maxlength="80" placeholder="${T('e.g. Test on Friday')}"></label></div><label>${T('Message')}<textarea name="m" rows="4" maxlength="1500" required></textarea></label><button class="btn primary">${T('Send')}</button><p class="aflash" id="tpmm"></p></form></section>` : noClass(go)}
        <section class="tp-card"><h3>${T('Sent')}</h3>${ms.length ? ms.map((x) => `<div class="tp-msg"><div><b>${esc(x.title)}</b> <small>${esc((D.cls.find((c) => c.id === x.class_id) || {}).name || '')} · ${esc((x.created_at || '').slice(0, 10))}</small><p>${esc(x.data.text || '')}</p></div><button class="btn small" data-md="${x.id}">${T('Delete')}</button></div>`).join('') : `<p class="muted-p">${T('No messages yet.')}</p>`}</section>`;
      bindEmpty(el, go);
      const F = el.querySelector('#tpmf');
      if (F) F.addEventListener('submit', async (e) => { e.preventDefault(); const ids = F.c.value === '*' ? D.cls.map((c) => c.id) : [F.c.value];
        try { for (const id of ids) await DB.savePost({ kind: 'announcement', class_id: id, title: F.t.value.trim(), data: { text: F.m.value.trim() } }); await D.load(); go('messages'); } catch (er) { flash(el.querySelector('#tpmm'), er.message, true); } });
      el.querySelectorAll('[data-md]').forEach((b) => b.addEventListener('click', async () => { await DB.deletePost(b.dataset.md); await D.load(); go('messages'); }));
    },

    /* ---------- more tools ---------- */

    /* ---------- AI assistant: class insights, early warning, lesson and quiz generator ---------- */
    async ai(el, D, go) {
      const online = CHP.ai.onlineReady();
      el.innerHTML = `${head('🤖 ' + T('AI assistant'), T('Insights from your students’ practice, early warning for learners who may need help, and lesson plans and quizzes generated from CHP lessons. You stay in control: check and edit everything before you use it.'))}
        <section class="tp-card"><h3>📈 ${T('Class insights and early warning')}</h3>${D.cls.length ? `<div class="tp-row">${classSelect(D, 'aicls')}<button class="btn primary" id="aiins">${T('Analyse')}</button></div><div id="aiinsout"></div>` : noClass(go)}</section>
        <section class="tp-card"><h3>🗒️ ${T('Lesson plan and quiz generator')}</h3>
          <div class="aform inline"><label>${T('Class level')}<select id="aiy">${YEARS.map((y) => `<option value="${y}">${yname(y)}</option>`).join('')}</select></label><label>${T('Lesson length')}<select id="aimin"><option value="40">40 min</option><option value="80">80 min</option></select></label><label class="grow">${T('Find formulas')}<input id="aiq" placeholder="${T('e.g. pressure, mole, probability')}"></label></div>
          <ul class="alist pick" id="aipick"></ul><p id="aisel" class="muted-p"></p>
          <div class="tp-row"><button class="btn primary" id="aiplan">📄 ${T('Make a lesson plan')}</button>${D.cls.length ? `<button class="btn" id="aiquiz">📝 ${T('Make a quiz for a class')}</button>` : ''}</div><p class="aflash" id="aimsg"></p>
          <div id="aiout"></div></section>
        <section class="tp-card"><h3>🔎 ${T('Content quality')}</h3><p>${T('Run the automatic check of all modules from the Review modules page. It flags broken calculations, worked solutions that do not match the answer, duplicate formulas and missing translations, so reviewers can focus on what matters.')}</p><a class="btn small" href="#review">${T('Open Review modules')}</a>
          <p class="muted-p"><small>${online ? '✨ ' + T('Online AI is switched on: students can ask harder questions and check a photo of their working; reviewers can draft translations.') : T('Online AI is switched off. Everything above works offline from CHP lessons. The administrator can switch on the online AI (see AI-SETUP.md).')}</small></p></section>`;
      bindEmpty(el, go);
      const ib = el.querySelector('#aiins'); if (ib) ib.addEventListener('click', async () => { const cid = el.querySelector('#aicls').value, out = el.querySelector('#aiinsout'); out.innerHTML = '<p class="muted-p">…</p>';
        const [mem, prog] = await Promise.all([D.members(cid), D.progress(cid)]); out.innerHTML = CHP.ai.insightsHTML(CHP.ai.classInsights(mem, prog)); });
      const picked = []; const yEl = el.querySelector('#aiy'), qEl = el.querySelector('#aiq');
      const draw = () => { const y = yEl.value, q = qEl.value.trim().toLowerCase();
        const ms = CHP.modules.filter((m) => !m.custom && m.year === y && (!q || (m.title + ' ' + m.topic + ' ' + (m.keywords || '')).toLowerCase().includes(q))).slice(0, 40);
        el.querySelector('#aipick').innerHTML = ms.map((m) => `<li><label><input type="checkbox" data-m="${m.id}" ${picked.includes(m.id) ? 'checked' : ''}> ${esc(m.title)} <small>${esc(m.topic || '')}</small></label></li>`).join('') || `<li class="muted-p">${T('No formula found.')}</li>`;
        el.querySelectorAll('[data-m]').forEach((c) => c.addEventListener('change', () => { const i = picked.indexOf(c.dataset.m); if (c.checked && i < 0) picked.push(c.dataset.m); if (!c.checked && i >= 0) picked.splice(i, 1); sel(); })); };
      const sel = () => (el.querySelector('#aisel').innerHTML = picked.length ? `${T('Chosen')}: ${picked.map((id) => esc(modOf(id).title)).join(' · ')}` : T('Tick 1 to 3 formulas.'));
      yEl.addEventListener('change', draw); qEl.addEventListener('input', draw); draw(); sel();
      el.querySelector('#aiplan').addEventListener('click', () => { const msg = el.querySelector('#aimsg'); if (!picked.length) return flash(msg, T('Tick 1 to 3 formulas.'), true); flash(msg, '');
        const mods = picked.slice(0, 3).map(modOf); const out = el.querySelector('#aiout');
        out.innerHTML = `<div class="tp-row"><button class="btn small" id="aiprint">🖨️ ${T('Print')}</button><button class="btn small" id="aicopy">📋 ${T('Copy text')}</button></div>` + CHP.ai.lessonPlan(mods, { minutes: +el.querySelector('#aimin').value, cls: yname(yEl.value), title: T('Lesson plan') + ': ' + mods.map((m) => m.title).join(', ') });
        out.querySelector('#aiprint').addEventListener('click', () => { const w = window.open('', '_blank'); if (!w) return; w.document.write(`<html><head><title>${T('Lesson plan')}</title><style>body{font-family:system-ui,sans-serif;max-width:800px;margin:20px auto;line-height:1.45}h4{margin:12px 0 4px}.lp-key{color:#065f46}code{background:#f1f5f9;padding:1px 4px}</style></head><body>${out.querySelector('.lp').outerHTML}</body></html>`); w.document.close(); w.print(); });
        out.querySelector('#aicopy').addEventListener('click', () => { try { navigator.clipboard.writeText(out.querySelector('.lp').innerText); flash(msg, T('Copied.')); } catch (e) { /* ignore */ } }); });
      const qb = el.querySelector('#aiquiz'); if (qb) qb.addEventListener('click', () => { const msg = el.querySelector('#aimsg'); if (!picked.length) return flash(msg, T('Tick 1 to 3 formulas.'), true);
        const mods = picked.slice(0, 5).map(modOf), Q = CHP.ai.quizQuestions(mods, 2), out = el.querySelector('#aiout');
        out.innerHTML = `<div class="tp-card"><h3>📝 ${T('Quiz ready to publish')}</h3><p>${Q.length} ${T('parts')}: ${Q.map((q) => q.type === 'mc' ? '🔘 ' + esc(q.q) : '🧮 ' + esc(modOf(q.module_id).title) + ' × ' + q.n).join('<br>')}</p>
          <form id="aiqf" class="aform inline"><label>${T('Title')}<input name="t" required maxlength="80" value="${esc(T('Quiz') + ': ' + mods.map((m) => m.title).join(', ')).slice(0, 80)}"></label><label>${T('Class')}<select name="c">${D.cls.map((c) => `<option value="${c.id}">${esc(c.name)} · ${c.year}</option>`).join('')}</select></label><button class="btn primary">${T('Publish to the class')}</button></form><p class="muted-p"><small>${T('Formula questions get new numbers for every student. You can edit or delete the quiz in Quizzes.')}</small></p></div>`;
        out.querySelector('#aiqf').addEventListener('submit', async (e) => { e.preventDefault(); const F = e.target; try { await DB.savePost({ kind: 'quiz', class_id: F.c.value, title: F.t.value.trim(), data: { time: 0, questions: Q } }); await D.load(); go('quizzes'); } catch (er) { flash(msg, er.message, true); } }); });
    },
    async tools(el) {
      const L = [['#assign', '📝', 'Homework and projects', 'Set practice questions or a real-life project with a due date; follow every submission.'], ['#lessonbuilder', '🧩', 'Lesson builder', 'Pick formulas in order with notes and assign them to a class.'], ['#newformula', '✍️', 'Create a formula', 'Write your own formula with sliders for your class.'], ['#review', '🔎', 'Review modules', 'Check formulas and approve them for learners.'], ['#trreview', '🌍', 'Translation review', 'Approve the French and Kinyarwanda drafts.'], ['#physprojects', '🛠️', 'Real-life projects', '100 projects to build and assess.'], ['#home', '📚', 'All formulas', 'Every formula from P4 to S6 with cartoons, guides and practice.']];
      el.innerHTML = `${head(T('More tools'))}<div class="tp-tools">${L.map(([h, i, t, d]) => `<a class="tp-tool" href="${h}"><span>${i}</span><b>${T(t)}</b><small>${T(d)}</small></a>`).join('')}<button class="tp-tool" id="tpout"><span>🚪</span><b>${T('Sign out')}</b><small>${T('Leave this device signed out.')}</small></button></div>`;
      el.querySelector('#tpout').addEventListener('click', async () => { await DB.signOut(); location.hash = '#home'; });
    },
  };

  /* ================= student: quizzes and news ================= */
  async function renderStudentQuizzes(app) {
    await DB.ready;
    if (!DB.profile) { location.hash = '#account'; return; }
    let posts = [], mine = [], err = '';
    try { [posts, mine] = await Promise.all([DB.posts(), DB.myResponses()]); } catch (e) { err = e.message; }
    const news = posts.filter((x) => x.kind === 'announcement'), qz = posts.filter((x) => x.kind === 'quiz');
    app.innerHTML = `<div class="acct"><div class="wrap crumbs"><button onclick="location.hash='#home'">${T('All formulas')}</button><span>/</span><span>${T('Quizzes and news')}</span></div>
      <div class="wrap mhead"><div><div class="tag">🎒 ${T('Student')}</div><h1>${T('Quizzes and news')}</h1><p class="inwords">${T('Messages from your teachers and quizzes to take.')}</p></div><div class="mnav"><a class="btn" href="#student">${T('My learning')}</a><a class="btn" href="#homework">📝 ${T('My homework')}</a></div></div>
      ${err ? `<div class="wrap notice">${esc(err)}</div>` : ''}
      <div class="wrap tp-grid">
        <section class="tp-card"><h3>📣 ${T('News from your teachers')}</h3>${news.length ? news.map((x) => `<div class="tp-msg"><div><b>${esc(x.title)}</b> <small>${esc((x.created_at || '').slice(0, 10))}</small><p>${esc(x.data.text || '')}</p></div></div>`).join('') : `<p class="muted-p">${T('No messages yet.')}</p>`}</section>
        <section class="tp-card"><h3>🧪 ${T('Quizzes')}</h3>${qz.length ? qz.map((q) => { const r = mine.find((x) => x.post_id === q.id); return `<div class="tp-msg"><div><b>${esc(q.title)}</b> <small>${(q.data.questions || []).length} ${T('questions')}${q.data.time ? ' · ⏱ ' + q.data.time + ' min' : ''}</small>${r ? `<p>${T('Your score')}: <b class="${band(num(r.score))}">${pct(num(r.score))}</b></p>` : ''}</div><button class="btn small ${r ? '' : 'primary'}" data-take="${q.id}">${r ? T('Try again') : T('Start')}</button></div>`; }).join('') : `<p class="muted-p">${T('No quizzes yet. Make sure you joined your class with its code.')}</p>`}</section>
      </div><div class="wrap" id="sqbox"></div></div>`;
    app.querySelectorAll('[data-take]').forEach((b) => b.addEventListener('click', () => take(qz.find((x) => x.id === b.dataset.take))));
    function take(q) {
      const box = app.querySelector('#sqbox'), items = [];
      (q.data.questions || []).forEach((x) => { if (x.type === 'mc') items.push({ type: 'mc', q: x.q, opts: x.opts.map((o, j) => [o, j]).filter((o) => o[0].trim()), correct: x.correct });
        else { const m = modOf(x.module_id); if (!m) return; for (let i = 0; i < (x.n || 1); i++) { try { const p = m.practice(); items.push({ type: 'num', q: p.q, answer: p.answer, unit: p.unit || '', tol: p.tol, abs: p.abs, title: m.title }); } catch (e) { /* skip */ } } } });
      let left = (q.data.time || 0) * 60, timer = 0;
      box.innerHTML = `<section class="tp-card sq"><h3>🧪 ${esc(q.title)} <span class="tp-timer" id="sqt"></span></h3><form id="sqf">${items.map((it, i) => `<div class="tp-q"><p><b>${i + 1}.</b> ${it.type === 'mc' ? esc(it.q) : it.q}${it.title ? ` <small>(${esc(it.title)})</small>` : ''}</p>${it.type === 'mc' ? it.opts.map(([o, j]) => `<label class="tp-check"><input type="radio" name="a${i}" value="${j}"> ${esc(o)}</label>`).join('') : `<label class="tp-check"><input name="a${i}" type="text" inputmode="decimal" placeholder="${T('Your answer')}"> ${esc(it.unit)}</label>`}</div>`).join('')}<button class="btn primary">${T('Hand in')}</button><p class="aflash" id="sqm"></p></form></section>`;
      box.scrollIntoView({ behavior: 'smooth' });
      const F = box.querySelector('#sqf');
      const tick = () => { const t = box.querySelector('#sqt'); if (!t || !left) return; left--; t.textContent = `⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; if (left <= 0) { clearInterval(timer); F.requestSubmit(); } };
      if (left) timer = setInterval(tick, 1000);
      F.addEventListener('submit', async (e) => { e.preventDefault(); clearInterval(timer);
        let ok = 0; const ans = items.map((it, i) => { const v = (F['a' + i] && F['a' + i].value) || ''; let good = false;
          if (it.type === 'mc') good = +v === it.correct && v !== '';
          else { const x = parseFloat(String(v).replace(',', '.').replace(/\s/g, '')); if (isFinite(x)) { const tol = it.tol != null ? it.tol : 0.02, d = Math.abs(x - it.answer); good = d <= Math.max(Math.abs(it.answer) * tol, it.abs || 0, 1e-9); } }
          if (good) ok++; return { q: String(it.q).replace(/<[^>]+>/g, '').slice(0, 300), given: v, correct: it.type === 'mc' ? (it.opts.find((o) => o[1] === it.correct) || [''])[0] : f(it.answer, 4) + ' ' + it.unit, good }; });
        const score = items.length ? (100 * ok) / items.length : 0;
        try { await DB.submitResponse(q.id, Math.round(score), { answers: ans }); } catch (er) { flash(box.querySelector('#sqm'), er.message, true); return; }
        box.innerHTML = `<section class="tp-card"><h3>${score >= 70 ? '🎉' : score >= 50 ? '👍' : '💪'} ${T('Your score')}: ${Math.round(score)}%</h3><ol>${ans.map((a) => `<li>${a.good ? '✅' : '❌'} ${esc(a.q)}<br><small>${T('You wrote')}: ${esc(a.given || '—')} · ${T('Correct answer')}: <b>${esc(a.correct)}</b></small></li>`).join('')}</ol><a class="btn" href="#quizzes" onclick="location.reload()">${T('Back to quizzes')}</a></section>`; });
    }
  }

  CHP.PAGES = CHP.PAGES || {};
  Object.assign(CHP.PAGES, { teacher: { title: 'Teacher portal', render: renderPortal }, quizzes: { title: 'Quizzes and news', nav: 'student', render: renderStudentQuizzes } });
})();
