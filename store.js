/* CHP data layer: Supabase when configured, otherwise this device only (demo mode).
   Every call returns a Promise. */
(function () {
  'use strict';
  const CFG = window.CHP_CONFIG || {};
  const DB = (CHP.db = { mode: 'local', profile: null, listeners: [] });
  const emailOf = (u) => String(u).trim().toLowerCase().replace(/[^a-z0-9._-]/g, '') + '@' + (CFG.loginDomain || 'chp-learners.rw');
  const code6 = () => { const a = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; let s = ''; for (let i = 0; i < 6; i++) s += a[Math.floor(Math.random() * a.length)]; return s; };
  const uid = () => 'l' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const emit = () => DB.listeners.forEach((fn) => { try { fn(DB.profile); } catch (e) { /* ignore */ } });
  DB.onChange = (fn) => DB.listeners.push(fn);

  /* ---------------- local (device-only) backend ---------------- */
  const LK = 'chp:db';
  const L = {
    load() { try { return Object.assign({ users: [], classes: [], members: [], progress: [], lessons: [], formulas: [], reviews: [], translations: [], assignments: [], submissions: [], posts: [], responses: [], session: null }, JSON.parse(localStorage.getItem(LK) || '{}')); } catch (e) { return { users: [], classes: [], members: [], progress: [], lessons: [], formulas: [], reviews: [], translations: [], session: null }; } },
    save(d) { try { localStorage.setItem(LK, JSON.stringify(d)); } catch (e) { /* storage full or blocked */ } },
  };
  const hash = (s) => { let h = 5381; for (const c of s) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0; return h.toString(36); };

  const local = {
    async accessToken() { return null; },
    async init() { const d = L.load(); DB.profile = d.session ? d.users.find((u) => u.id === d.session) || null : null; },
    async signUp(o) { const d = L.load(); const un = o.username.trim().toLowerCase(); if (d.users.some((u) => u.username === un)) throw new Error('This username is already taken.');
      const p = { id: uid(), role: o.role, teacher_approved: o.role === 'teacher' && !d.users.some((u) => u.role === 'teacher' && u.teacher_approved), full_name: o.full_name, username: un, year: o.year || null, school: o.school || '', subjects: o.subjects || '', pw: hash(un + ':' + o.password) }; d.users.push(p); d.session = p.id; L.save(d); DB.profile = p; emit(); return p; },
    async signIn(un, pw) { const d = L.load(); un = un.trim().toLowerCase(); const p = d.users.find((u) => u.username === un && u.pw === hash(un + ':' + pw)); if (!p) throw new Error('Wrong username or password.'); d.session = p.id; L.save(d); DB.profile = p; emit(); return p; },
    async signOut() { const d = L.load(); d.session = null; L.save(d); try { localStorage.removeItem('chp:lastprofile'); } catch (e) { /* ignore */ } DB.profile = null; DB.offlineProfile = false; emit(); },
    async updateProfile(f) { const d = L.load(); const p = d.users.find((u) => u.id === DB.profile.id); Object.assign(p, f); L.save(d); DB.profile = p; emit(); return p; },
    async createClass(name, year) { const d = L.load(); const c = { id: uid(), teacher_id: DB.profile.id, name, year, code: code6() }; d.classes.push(c); L.save(d); return c; },
    async myClasses() { const d = L.load(), me = DB.profile; if (!me) return []; return me.role === 'teacher' ? d.classes.filter((c) => c.teacher_id === me.id) : d.classes.filter((c) => d.members.some((m) => m.class_id === c.id && m.student_id === me.id)); },
    async joinClass(code) { const d = L.load(); const c = d.classes.find((x) => x.code === code.trim().toUpperCase()); if (!c) throw new Error('No class has this code. On this device, only classes created here can be joined until the online database is connected.'); if (!d.members.some((m) => m.class_id === c.id && m.student_id === DB.profile.id)) d.members.push({ class_id: c.id, student_id: DB.profile.id }); L.save(d); return c; },
    async classMembers(cid) { const d = L.load(); return d.members.filter((m) => m.class_id === cid).map((m) => d.users.find((u) => u.id === m.student_id)).filter(Boolean); },
    async classProgress(cid) { const d = L.load(); const ids = d.members.filter((m) => m.class_id === cid).map((m) => m.student_id); return d.progress.filter((p) => ids.includes(p.student_id)); },
    async recordProgress(mid, ok) { const d = L.load(); let r = d.progress.find((p) => p.student_id === DB.profile.id && p.module_id === mid); if (!r) d.progress.push((r = { student_id: DB.profile.id, module_id: mid, correct: 0, attempts: 0, completed: false })); r.attempts++; if (ok) { r.correct++; r.completed = true; } r.updated_at = new Date().toISOString(); L.save(d); },
    async myProgress() { const d = L.load(); return d.progress.filter((p) => p.student_id === DB.profile.id); },
    async saveLesson(l) { const d = L.load(); if (l.id) Object.assign(d.lessons.find((x) => x.id === l.id), l); else d.lessons.push(Object.assign({ id: uid(), teacher_id: DB.profile.id, created_at: new Date().toISOString() }, l)); L.save(d); },
    async deleteLesson(id) { const d = L.load(); d.lessons = d.lessons.filter((x) => x.id !== id); L.save(d); },
    async lessons() { const d = L.load(), me = DB.profile; if (me.role === 'teacher') return d.lessons.filter((l) => l.teacher_id === me.id); const cids = d.members.filter((m) => m.student_id === me.id).map((m) => m.class_id); return d.lessons.filter((l) => cids.includes(l.class_id)); },
    async saveFormula(def, id) { const d = L.load(); if (id) { const f = d.formulas.find((x) => x.id === id); f.def = def; f.status = 'draft'; } else d.formulas.push({ id: uid(), author_id: DB.profile.id, status: 'draft', def }); L.save(d); },
    async formulas() { const d = L.load(), me = DB.profile; return d.formulas.filter((f) => f.status === 'approved' || (me && me.role === 'teacher')); },
    async setFormulaStatus(id, status) { const d = L.load(); d.formulas.find((x) => x.id === id).status = status; L.save(d); },
    async submitReview(mid, verdict, checks, comment) { const d = L.load(); d.reviews = d.reviews.filter((r) => !(r.module_id === mid && r.reviewer_id === DB.profile.id)); d.reviews.push({ module_id: mid, reviewer_id: DB.profile.id, reviewer: DB.profile.full_name, verdict, checks, comment, created_at: new Date().toISOString() }); L.save(d); },
    async reviews() { return L.load().reviews; },
    async saveTranslation(mid, lang, field, value, status) { const d = L.load(); d.translations = d.translations.filter((t) => !(t.module_id === mid && t.lang === lang && t.field === field)); d.translations.push({ module_id: mid, lang, field, value, status }); L.save(d); },
    async translations() { return L.load().translations; },
    async pendingTeachers() { const d = L.load(); return d.users.filter((u) => u.role === 'teacher' && !u.teacher_approved); },
    async approveTeacher(id) { const d = L.load(); const u = d.users.find((x) => x.id === id); if (u) u.teacher_approved = true; L.save(d); },
    async saveAssignment(a) { const d = L.load(); if (a.id) Object.assign(d.assignments.find((x) => x.id === a.id), a); else d.assignments.push(Object.assign({ id: uid(), teacher_id: DB.profile.id, created_at: new Date().toISOString() }, a)); L.save(d); },
    async deleteAssignment(id) { const d = L.load(); d.assignments = d.assignments.filter((x) => x.id !== id); d.submissions = d.submissions.filter((x) => x.assignment_id !== id); L.save(d); },
    async assignments() { const d = L.load(), me = DB.profile; if (!me) return []; if (me.role === 'teacher') return d.assignments.filter((a) => a.teacher_id === me.id).reverse(); const cids = d.members.filter((m) => m.student_id === me.id).map((m) => m.class_id); return d.assignments.filter((a) => cids.includes(a.class_id)).reverse(); },
    async submitWork(aid, item, score, answer, reflection) { const d = L.load(); d.submissions = d.submissions.filter((x) => !(x.assignment_id === aid && x.student_id === DB.profile.id && x.item_id === item)); d.submissions.push({ id: uid(), assignment_id: aid, student_id: DB.profile.id, student_name: DB.profile.full_name, item_id: item, score, answer, reflection, created_at: new Date().toISOString() }); L.save(d); },
    async mySubmissions() { const d = L.load(); return d.submissions.filter((x) => x.student_id === DB.profile.id); },
    async assignmentSubmissions(aid) { const d = L.load(); return d.submissions.filter((x) => x.assignment_id === aid); },
    async savePost(o) { const d = L.load(); d.posts = d.posts || []; if (o.id) Object.assign(d.posts.find((x) => x.id === o.id), o); else d.posts.push(Object.assign({ id: uid(), teacher_id: DB.profile.id, created_at: new Date().toISOString() }, o)); L.save(d); },
    async deletePost(id) { const d = L.load(); d.posts = (d.posts || []).filter((x) => x.id !== id); d.responses = (d.responses || []).filter((x) => x.post_id !== id); L.save(d); },
    async posts() { const d = L.load(), me = DB.profile; if (!me) return []; const all = (d.posts || []).slice().reverse(); if (me.role === 'teacher') return all.filter((x) => x.teacher_id === me.id); const cids = d.members.filter((m) => m.student_id === me.id).map((m) => m.class_id); return all.filter((x) => x.kind !== 'plan' && cids.includes(x.class_id)); },
    async submitResponse(pid, score, data) { const d = L.load(); d.responses = (d.responses || []).filter((x) => !(x.post_id === pid && x.student_id === DB.profile.id)); d.responses.push({ id: uid(), post_id: pid, student_id: DB.profile.id, student_name: DB.profile.full_name, score, data, created_at: new Date().toISOString() }); L.save(d); },
    async myResponses() { const d = L.load(); return (d.responses || []).filter((x) => x.student_id === DB.profile.id); },
    async postResponses(pid) { const d = L.load(); return (d.responses || []).filter((x) => x.post_id === pid); },
  };

  /* ---------------- Supabase backend ---------------- */
  let sb = null;
  /* turn database errors into messages a teacher or learner understands (technical detail goes to the console) */
  const friendly = (msg) => {
    const m = String(msg || '');
    if (/row-level security|permission denied|not allowed|violates/i.test(m)) return DB.isTeacher && DB.isTeacher() && !DB.isApprovedTeacher() ? 'Your teacher account is waiting for approval. An approved teacher or the CHP administrator must approve it before you can do this.' : 'You do not have permission to do this.';
    if (/JWT|expired|refresh token|not authenticated/i.test(m)) return 'Your session has ended. Please sign out and sign in again.';
    if (/Failed to fetch|NetworkError|network|timeout/i.test(m)) return 'No connection to the CHP server. Check the internet and try again.';
    if (/does not exist|schema cache|relation|function .* not found/i.test(m)) return 'This feature is not switched on yet on the CHP server. Please tell the CHP administrator.';
    if (/duplicate|unique/i.test(m)) return 'This already exists.';
    return m;
  };
  DB.friendly = friendly;
  const need = (r) => { if (r.error) { console.warn('[CHP database]', r.error.message); throw new Error(friendly(r.error.message)); } return r.data; };
  const need2 = (r) => { if (r.error) { console.warn('[CHP database] run supabase-teacher.sql if this is a missing table:', r.error.message); throw new Error(friendly(r.error.message)); } return r.data; };
  const cloud = {
    async init() {
      const s = need(await sb.auth.getSession());
      if (s.session) DB.profile = need(await sb.from('profiles').select('*').eq('id', s.session.user.id).maybeSingle());
      sb.auth.onAuthStateChange(async (ev, session) => { if (ev === 'SIGNED_OUT') { DB.profile = null; emit(); } });
    },
    async signUp(o) {
      const r = await sb.auth.signUp({ email: emailOf(o.username), password: o.password, options: { data: { role: o.role, full_name: o.full_name, username: o.username.trim().toLowerCase(), year: o.year || '', school: o.school || '', subjects: o.subjects || '' } } });
      if (r.error) throw new Error(/registered/i.test(r.error.message) ? 'This username is already taken.' : r.error.message);
      if (!r.data.session) throw new Error('Account created, but the database asks for email confirmation. The administrator must turn off “Confirm email” in Supabase (Authentication → Sign In / Providers → Email).');
      await new Promise((ok) => setTimeout(ok, 400));
      DB.profile = need(await sb.from('profiles').select('*').eq('id', r.data.user.id).maybeSingle()); emit(); return DB.profile;
    },
    async signIn(un, pw) { const r = await sb.auth.signInWithPassword({ email: emailOf(un), password: pw }); if (r.error) throw new Error(/invalid/i.test(r.error.message) ? 'Wrong username or password.' : r.error.message); DB.profile = need(await sb.from('profiles').select('*').eq('id', r.data.user.id).maybeSingle()); emit(); return DB.profile; },
    async signOut() { await sb.auth.signOut(); DB.profile = null; emit(); },
    async accessToken() { const r = await sb.auth.getSession(); return r.data && r.data.session ? r.data.session.access_token : null; },
    async updateProfile(f) { DB.profile = need(await sb.from('profiles').update(f).eq('id', DB.profile.id).select().single()); emit(); return DB.profile; },
    async createClass(name, year) { for (let i = 0; i < 5; i++) { const r = await sb.from('classes').insert({ teacher_id: DB.profile.id, name, year, code: code6() }).select().single(); if (!r.error) return r.data; if (!/duplicate/i.test(r.error.message)) { console.warn('[CHP database]', r.error.message); throw new Error(friendly(r.error.message)); } } throw new Error('Could not create a unique class code. Try again.'); },
    async myClasses() { if (!DB.profile) return []; if (DB.profile.role === 'teacher') return need(await sb.from('classes').select('*').eq('teacher_id', DB.profile.id).order('created_at')); return need(await sb.from('classes').select('*').order('created_at')); },
    async joinClass(code) { const r = need(await sb.rpc('join_class', { p_code: code })); if (!r.ok) throw new Error(r.error); return r; },
    async classMembers(cid) { const m = need(await sb.from('class_members').select('student_id').eq('class_id', cid)); if (!m.length) return []; return need(await sb.from('profiles').select('id,full_name,username,year').in('id', m.map((x) => x.student_id))); },
    async classProgress(cid) { const m = need(await sb.from('class_members').select('student_id').eq('class_id', cid)); if (!m.length) return []; return need(await sb.from('progress').select('*').in('student_id', m.map((x) => x.student_id))); },
    async recordProgress(mid, ok) { const me = DB.profile.id; const cur = need(await sb.from('progress').select('*').eq('student_id', me).eq('module_id', mid).maybeSingle()) || { correct: 0, attempts: 0, completed: false };
      need(await sb.from('progress').upsert({ student_id: me, module_id: mid, correct: cur.correct + (ok ? 1 : 0), attempts: cur.attempts + 1, completed: cur.completed || !!ok, updated_at: new Date().toISOString() })); },
    async myProgress() { return need(await sb.from('progress').select('*').eq('student_id', DB.profile.id)); },
    async saveLesson(l) { const row = { title: l.title, notes: l.notes, module_ids: l.module_ids, class_id: l.class_id, due_date: l.due_date || null }; if (l.id) need(await sb.from('lessons').update(row).eq('id', l.id)); else need(await sb.from('lessons').insert(Object.assign({ teacher_id: DB.profile.id }, row))); },
    async deleteLesson(id) { need(await sb.from('lessons').delete().eq('id', id)); },
    async lessons() { return need(await sb.from('lessons').select('*').order('created_at', { ascending: false })); },
    async saveFormula(def, id) { if (id) need(await sb.from('custom_formulas').update({ def, status: 'draft', updated_at: new Date().toISOString() }).eq('id', id)); else need(await sb.from('custom_formulas').insert({ author_id: DB.profile.id, def })); },
    async formulas() { return need(await sb.from('custom_formulas').select('*').order('created_at')); },
    async setFormulaStatus(id, status) { need(await sb.from('custom_formulas').update({ status }).eq('id', id)); },
    async submitReview(mid, verdict, checks, comment) { need(await sb.from('reviews').upsert({ module_id: mid, reviewer_id: DB.profile.id, verdict, checks, comment }, { onConflict: 'module_id,reviewer_id' })); },
    async reviews() { return need(await sb.from('reviews').select('*')); },
    async saveTranslation(mid, lang, field, value, status) { need(await sb.from('translations').upsert({ module_id: mid, lang, field, value, status, editor_id: DB.profile.id, updated_at: new Date().toISOString() })); },
    async translations() { return need(await sb.from('translations').select('*')); },
    async pendingTeachers() { return need(await sb.rpc('pending_teachers')); },
    async approveTeacher(id) { need(await sb.rpc('approve_teacher', { t: id })); },
    async saveAssignment(a) { const row = { class_id: a.class_id, kind: a.kind, title: a.title, instructions: a.instructions || '', module_ids: a.module_ids || [], project_ids: a.project_ids || [], questions: a.questions || 3, due_date: a.due_date || null }; if (a.id) need(await sb.from('assignments').update(row).eq('id', a.id)); else need(await sb.from('assignments').insert(Object.assign({ teacher_id: DB.profile.id }, row))); },
    async deleteAssignment(id) { need(await sb.from('assignments').delete().eq('id', id)); },
    async assignments() { if (!DB.profile) return []; let q = sb.from('assignments').select('*').order('created_at', { ascending: false }); if (DB.profile.role === 'teacher') q = q.eq('teacher_id', DB.profile.id); return need(await q); },
    async submitWork(aid, item, score, answer, reflection) { need(await sb.from('submissions').upsert({ assignment_id: aid, student_id: DB.profile.id, student_name: DB.profile.full_name, item_id: item, score, answer, reflection, created_at: new Date().toISOString() }, { onConflict: 'assignment_id,student_id,item_id' })); },
    async mySubmissions() { return need(await sb.from('submissions').select('*').eq('student_id', DB.profile.id)); },
    async assignmentSubmissions(aid) { return need(await sb.from('submissions').select('*').eq('assignment_id', aid)); },
    async savePost(o) { const row = { class_id: o.class_id || null, kind: o.kind, title: o.title, data: o.data || {} }; if (o.id) need2(await sb.from('class_posts').update(row).eq('id', o.id)); else need2(await sb.from('class_posts').insert(Object.assign({ teacher_id: DB.profile.id }, row))); },
    async deletePost(id) { need2(await sb.from('class_posts').delete().eq('id', id)); },
    async posts() { if (!DB.profile) return []; let q = sb.from('class_posts').select('*').order('created_at', { ascending: false }); if (DB.profile.role === 'teacher') q = q.eq('teacher_id', DB.profile.id); return need2(await q); },
    async submitResponse(pid, score, data) { need2(await sb.from('post_responses').upsert({ post_id: pid, student_id: DB.profile.id, student_name: DB.profile.full_name, score, data, created_at: new Date().toISOString() }, { onConflict: 'post_id,student_id' })); },
    async myResponses() { return need2(await sb.from('post_responses').select('*').eq('student_id', DB.profile.id)); },
    async postResponses(pid) { return need2(await sb.from('post_responses').select('*').eq('post_id', pid)); },
  };

  /* ---------------- start ---------------- */
  const api = (DB.api = local);
  ['signUp', 'signIn', 'signOut', 'updateProfile', 'createClass', 'myClasses', 'joinClass', 'classMembers', 'classProgress', 'recordProgress', 'myProgress', 'saveLesson', 'deleteLesson', 'lessons', 'saveFormula', 'formulas', 'setFormulaStatus', 'submitReview', 'reviews', 'saveTranslation', 'translations', 'pendingTeachers', 'approveTeacher', 'saveAssignment', 'deleteAssignment', 'assignments', 'submitWork', 'mySubmissions', 'assignmentSubmissions', 'savePost', 'deletePost', 'posts', 'submitResponse', 'myResponses', 'postResponses', 'accessToken']
    .forEach((k) => (DB[k] = (...a) => DB.api[k](...a)));
  DB.ready = (async () => {
    if (CFG.supabaseUrl && CFG.supabaseKey && window.supabase && window.supabase.createClient) {
      try {
        sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseKey, { auth: { persistSession: true, autoRefreshToken: true } });
        const probe = await Promise.race([sb.from('profiles').select('id', { head: true, count: 'exact' }).limit(1), new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 6000))]);
        if (probe.error) { if (/does not exist|schema cache|relation/i.test(probe.error.message)) DB.setupNeeded = true; throw new Error(probe.error.message || 'unreachable'); }
        DB.api = cloud; DB.mode = 'cloud'; await cloud.init();
      } catch (e) { DB.cloudError = e.message; DB.api = local; DB.mode = 'local'; await local.init(); }
    } else await local.init();
    if (DB.mode === 'cloud' && DB.profile) { try { localStorage.setItem('chp:lastprofile', JSON.stringify(DB.profile)); } catch (e) { /* ignore */ } }
    if (DB.mode === 'local' && !DB.profile && DB.cloudError) { try { const lp = JSON.parse(localStorage.getItem('chp:lastprofile') || 'null'); if (lp && lp.id) { DB.profile = lp; DB.offlineProfile = true; } } catch (e) { /* ignore */ } }
    DB.onChange((p) => { try { if (DB.mode === 'cloud') { if (p) localStorage.setItem('chp:lastprofile', JSON.stringify(p)); else localStorage.removeItem('chp:lastprofile'); } } catch (e) { /* ignore */ } });
    /* a shared school computer must not show the last learner's progress: clear it on sign out, rebuild it on sign in */
    let lastId = DB.profile ? DB.profile.id : null;
    DB.onChange(async (p) => {
      const id = p ? p.id : null; if (id === lastId) return; const was = lastId; lastId = id;
      if (was && CHP.ai) CHP.ai.clearDevice();
      if (CHP.setDone) CHP.setDone({});
      if (p && p.role === 'student') { try { const rows = await DB.myProgress(); const d = {}; rows.forEach((r) => { if (r.completed) d[r.module_id] = true; }); if (CHP.setDone) CHP.setDone(d); if (p.year) localStorage.setItem('chp:year', JSON.stringify(p.year)); if (CHP.refreshHome) CHP.refreshHome(); } catch (e) { /* offline */ } }
    });
    DB.isReady = true;
    emit();
  })();
  DB.isTeacher = () => !!(DB.profile && DB.profile.role === 'teacher');
  DB.isApprovedTeacher = () => DB.isTeacher() && DB.profile.teacher_approved !== false;
  DB.isStudent = () => !!(DB.profile && DB.profile.role === 'student');
})();
