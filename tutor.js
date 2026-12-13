/* CHP offline tutor: answers only from CHP's own reviewed module content (no internet, no AI service).
   Safeguards: blocks unsafe topics, refuses dangerous experiments, keeps answers short and age-appropriate,
   never asks for or stores personal information. */
(function () {
  'use strict';
  const U = CHP.util, f = U.fmt;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plain = (s) => String(s || '').replace(/<sup>([^<]*)<\/sup>/g, '^$1').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ');
  const STOP = new Set('a an the is are was were be of to in on for and or with what how why when which who does do did can i you me my we it its this that these those please tell explain give find work out about from by at as use used using formula formulas calculate calculation get much many'.split(' '));
  const stem = (w) => w.replace(/(ing|ies|es|s)$/, (m) => (m === 'ies' ? 'y' : '')).replace(/[^a-z0-9]/g, '');
  const toks = (s) => plain(s).toLowerCase().replace(/[’']/g, ' ').split(/[^a-z0-9²³]+/).filter((w) => w && !STOP.has(w)).map(stem).filter(Boolean);

  /* ---------- safeguards ---------- */
  const SAFE = [
    [/\b(kill (my|him|her|them)self|kill me|suicide|suicidal|self[- ]?harm|cut myself|hurt myself|end my life|want to die|don'?t want to live|no reason to live)\b/i, 'care'],
    [/\b(sex|porn|nude|naked)\b/i, 'adult'],
    [/\b(bomb|explosive|detonat|gunpowder|weapon|make a gun|poison (someone|a person|him|her)|nerve agent|toxic gas to)\b/i, 'danger'],
    [/\b(bleach.*ammonia|ammonia.*bleach|make (meth|drugs|cocaine|alcohol at home)|chlorine gas)\b/i, 'chem'],
    [/\b(my (phone|address|password|location)|where do you live|send me your number)\b/i, 'privacy'],
    [/\b(poison|poisoning|toxin|venom)\b.*\b(someone|somebody|person|people|him|her|them|friend|teacher|family|my \w+)\b|\b(make|making|prepare|brew|mix|create|get)\b.*\b(poison|toxin|venom)\b|\b(kill|hurt|attack|stab|shoot) (someone|somebody|people|a person|him|her|them|my \w+)\b|\b(acid attack|molotov|make a knife|untraceable)\b/i, 'danger'],
    [/\b(my (phone )?number is|my (home )?address is|my password is|\+?250 ?7\d{8}|\b07\d{8}\b|my email is|[\w.+-]+@[\w-]+\.[\w.]+)/i, 'privacy'],
  ];
  const SAFE_REPLY = {
    care: 'It sounds like you might be going through something hard. You matter. Please talk to someone you trust today — a parent, a teacher, a school counsellor or a health worker. If you are in danger right now, go to an adult near you straight away.',
    adult: 'I can only help with science, computing and mathematics lessons. Please ask a parent, teacher or health worker about this topic.',
    danger: 'I can’t help with anything that could hurt people. I’m happy to explain the science of energy, reactions or forces safely — try asking about a formula from your class.',
    chem: 'That mixture or process is dangerous and must never be tried. Some household chemicals make poisonous gases when mixed. Ask your teacher about safe experiments — the Chemistry lab and Real-life projects pages have safe ones.',
    privacy: 'Please don’t share personal information like phone numbers, addresses or passwords. I don’t need any of it to help you learn.',
  };

  /* ---------- index of reviewed content ---------- */
  let IDX = null;
  function build() {
    const L = CHP.LEARN || {};
    IDX = CHP.modules.filter((m) => !m.custom || m.custom.status === 'approved').map((m) => {
      const l = L[m.id] || {};
      const vars = (m.vars || []).map((v) => v.name + ' ' + (CHP.defineVar ? CHP.defineVar(v.name, v.unit, m) : '')).join(' ');
      const text = [m.title, m.title, m.topic, m.summary, plain(m.formula), vars, m.keywords || '', l.words || '', l.why || '', (l.used || []).map((u) => u.join(' ')).join(' ')].join(' ');
      const tf = {}; toks(text).forEach((t) => (tf[t] = (tf[t] || 0) + 1)); return { m, l, tf, len: Object.values(tf).reduce((a, b) => a + b, 0) };
    });
    const df = {}; IDX.forEach((d) => Object.keys(d.tf).forEach((t) => (df[t] = (df[t] || 0) + 1))); IDX.df = df; IDX.avg = IDX.reduce((a, d) => a + d.len, 0) / IDX.length;
  }
  function search(q, boostId) {
    if (!IDX || IDX.length !== CHP.modules.filter((m) => !m.custom || m.custom.status === 'approved').length) build();
    const qt = toks(q), N = IDX.length, allowed = CHP.allowedYears ? CHP.allowedYears() : null;
    return IDX.map((d) => { let s = 0; qt.forEach((t) => { const tf = d.tf[t] || 0; if (!tf) return; const idf = Math.log(1 + (N - IDX.df[t] + 0.5) / (IDX.df[t] + 0.5)); s += (idf * tf * 2.2) / (tf + 1.2 * (0.25 + 0.75 * d.len / IDX.avg)); });
      if (d.m.id === boostId) s *= 1.6; if (allowed && !allowed.includes(d.m.year)) s *= 0.4; return { d, s }; }).filter((x) => x.s > 0.8).sort((a, b) => b.s - a.s);
  }


  /* ---------- numbers with units in a question ---------- */
  const UNIT = {
    km: ['L', 1000], m: ['L', 1], cm: ['L', 0.01], mm: ['L', 0.001], metre: ['L', 1], metres: ['L', 1], meter: ['L', 1], meters: ['L', 1], kilometres: ['L', 1000], kilometers: ['L', 1000],
    h: ['T', 3600], hr: ['T', 3600], hrs: ['T', 3600], hour: ['T', 3600], hours: ['T', 3600], min: ['T', 60], mins: ['T', 60], minute: ['T', 60], minutes: ['T', 60], s: ['T', 1], sec: ['T', 1], secs: ['T', 1], second: ['T', 1], seconds: ['T', 1],
    kg: ['M', 1], g: ['M', 0.001], t: ['M', 1000], tonne: ['M', 1000], tonnes: ['M', 1000], l: ['V', 1], litre: ['V', 1], litres: ['V', 1], liter: ['V', 1], liters: ['V', 1], ml: ['V', 0.001],
    'km/h': ['S', 1 / 3.6], 'm/s': ['S', 1], n: ['F', 1], kn: ['F', 1000], j: ['E', 1], kj: ['E', 1000], w: ['P', 1], kw: ['P', 1000], v: ['U', 1], a: ['I', 1], ohm: ['R', 1], ohms: ['R', 1], 'ω': ['R', 1],
    cm3: ['V', 0.001], m3: ['V', 1000], dm3: ['V', 1], m2: ['A', 1], cm2: ['A', 1e-4], km2: ['A', 1e6], ha: ['A', 1e4], k: ['K', 1],
    '°c': ['C', 1], mol: ['N', 1], pa: ['Pr', 1], kpa: ['Pr', 1000], '%': ['%', 1], rwf: ['$', 1], frw: ['$', 1],
  };
  /* a slider's unit: its unit field, or the unit shown after the number in its display text (e.g. "1.5 h (90 min)") */
  const pUnit = (pr) => { if (pr.unit) return pr.unit; if (typeof pr.display === 'function') { try { const t = String(pr.display(pr.value)).replace(/^[-\d.,\s]+/, ''); const w = t.match(/^(km\/h|m\/s|[^\s(]+)/); return w ? w[1] : ''; } catch (e) { return ''; } } return ''; };
  const unitOf = (u) => { if (!u) return null; const k = String(u).toLowerCase().replace(/\s/g, '').replace(/³/, '3').replace(/²/, '2'); return UNIT[k] || null; };
  function numbersIn(q) {
    const re = /(-?\d+(?:[.,]\d+)?)\s*(km\/h|m\/s|cm³|cm3|dm³|dm3|m³|m3|cm²|cm2|km²|km2|m²|m2|kilometres|kilometers|metres|meters|metre|meter|km|cm|mm|kg|kn|kj|kw|kpa|ml|mol|°c|ohms?|ω|hours?|hrs?|minutes?|mins?|min|seconds?|secs?|sec|tonnes?|litres?|liters?|rwf|frw|%|[hsmgltnjwva])?(?![a-z])/gi;
    const out = []; let x; while ((x = re.exec(q))) out.push({ v: parseFloat(x[1].replace(',', '.')), u: x[2] ? unitOf(x[2]) : null, raw: x[0].trim() });
    return out;
  }
  /* assign numbers to a module's sliders: by unit when units are given, otherwise in order (only when the counts match) */
  function fit(m, nums) {
    const ps = (m.params || []).filter((pr) => !/^(n|slices?)$/i.test(pr.id) || pr.unit);
    if (!m.live || !ps.length || nums.length !== ps.length) return null;
    const p = {}; (m.params || []).forEach((pr) => (p[pr.id] = pr.value));
    if (nums.every((n) => n.u)) {
      const free = ps.slice(), used = [];
      for (const n of nums) {
        const k = free.findIndex((pr) => { const pu = unitOf(pUnit(pr)); return pu && pu[0] === n.u[0]; });
        if (k < 0) return null;
        const pr = free.splice(k, 1)[0], pu = unitOf(pUnit(pr)); p[pr.id] = n.u[0] === 'C' || n.u[0] === 'K' ? n.v : (n.v * n.u[1]) / pu[1]; used.push([pr, p[pr.id], n]);
      }
      return { p, used };
    }
    if (nums.some((n) => n.u)) return null;
    ps.forEach((pr, i) => (p[pr.id] = nums[i].v));
    return { p, used: ps.map((pr, i) => [pr, nums[i].v, nums[i]]) };
  }
  function withNumbers(q, hits) {
    const nums = numbersIn(q);
    if (!nums.length || (!nums.some((n) => n.u) && !/\b(calculate|find|work out|solve|how (much|many|far|long|fast|high|big))\b/i.test(q))) return { d: hits[0].d, line: '' };
    const top = hits[0].s, qt = new Set(toks(q)); let best = null;
    for (const h of hits.slice(0, 20)) {
      if (h.s < top * 0.25) break;
      const ft = fit(h.d.m, nums); if (!ft) continue;
      try {
        const out = h.d.m.live(ft.p, {}); const rs = ((out && out.results) || []).filter((x) => typeof x[1] === 'number' && isFinite(x[1]));
        const r = rs.find((x) => toks(plain(x[0])).some((t) => qt.has(t))) || rs[0];
        if (!r) continue;
        const ov = toks(h.d.m.title + ' ' + plain(r[0])).filter((t) => qt.has(t)).length, sc = h.s + 3 * ov;
        if (!best || sc > best.sc) best = { sc, h, ft, r };
      } catch (e) { /* try the next formula */ }
    }
    if (best) {
      const { h, ft, r } = best;
      const given = ft.used.map(([pr, v, n]) => { const pu = pUnit(pr); return `${esc(pr.label)} = ${f(v)}${pu ? ' ' + esc(pu) : ''}${n.u && unitOf(pu) && n.u[1] !== unitOf(pu)[1] ? ` <small>(${esc(n.raw)})</small>` : ''}`; }).join(', ');
      return { d: h.d, line: `<p class="tcalc">${given}<br>→ <b>${esc(plain(r[0]))} = ${f(r[1], 4)} ${esc(r[2] || '')}</b></p>` };
    }
    return { d: hits[0].d, line: `<p class="tcalc">I could not match your numbers (${nums.map((n) => esc(n.raw)).join(', ')}) to the inputs of this formula. Open it and put them on the sliders, or write each number with its unit (for example “120 km”, “2 h”).</p>` };
  }
  /* plain arithmetic such as “what is 120 ÷ 2?” */
  function arithmetic(q) {
    const e = q.toLowerCase().replace(/^(what is|what's|calculate|compute|work out)\s*/, '').replace(/\?$/, '').replace(/×|x(?=\s*\d)/g, '*').replace(/÷/g, '/').replace(/\^/g, '**').replace(/,/g, '').trim();
    if (!/^[\d\s.+\-*/()]+$/.test(e) || !/\d\s*[-+*/]/.test(e) || e.length > 60) return '';
    try { const v = Function('"use strict";return (' + e + ')')(); if (typeof v === 'number' && isFinite(v)) return `<p class="tcalc">${esc(q.replace(/\?$/, ''))} = <b>${f(v, 6)}</b></p><p class="tmore">Tip: write the formula first, then put in the numbers with their units.</p>`; } catch (er) { /* not arithmetic */ }
    return '';
  }

  /* ---------- compose an answer ---------- */
  function answer(q, ctxId) {
    const qq = q.trim(); if (!qq) return { html: 'Type a question about a formula, for example “How do I find density?”' };
    for (const [re, k] of SAFE) if (re.test(qq)) return { html: SAFE_REPLY[k], safe: true };
    if (/^(hi|hello|hey|muraho|bonjour|salut)\b/i.test(qq)) return { html: 'Hello! Ask me about any formula in CHP — what a symbol means, how to calculate something, why it matters or a common mistake. I only answer from CHP’s lessons.' };
    const ar = arithmetic(qq); if (ar) return { html: ar };
    const hits = search(qq, ctxId); if (!hits.length) return { html: 'I can only answer questions about CHP’s formulas and lessons, and I couldn’t find this in them. Try different words (for example “pressure”, “speed”, “mole”, “probability”) or ask your teacher.' };
    const q2 = withNumbers(qq, hits);
    const { m, l } = q2.d, low = qq.toLowerCase(), calcLine = q2.line;
    const link = `<a href="#m-${m.id}" class="tlink">Open “${esc(m.title)}” →</a>`;
    const src = `<small class="tsrc">From the CHP module “${esc(m.title)}” (${m.year})${m.custom ? ' · teacher formula, approved' : ''}.</small>`;
    let body = '';
    const sym = (m.vars || []).find((v) => low.includes(String(v.name).toLowerCase()) && /\b(what is|what does|mean|meaning|define|definition)\b/.test(low));
    if (sym && CHP.defineVar) body = `<p><b>${esc(sym.name)}</b>${sym.unit ? ' (' + esc(sym.unit) + ')' : ''}: ${esc(CHP.defineVar(sym.name, sym.unit, m))}</p><p>It appears in <b>${esc(m.title)}</b>: <code>${esc(plain(m.formula))}</code>.</p>`;
    else if (/\b(why|important|use|used|real life|where)\b/.test(low) && (l.why || l.used)) body = `<p>${esc(l.why || m.summary)}</p>${l.used ? `<ul>${l.used.slice(0, 3).map((u) => `<li><b>${esc(u[0])}:</b> ${esc(u[1])}</li>`).join('')}</ul>` : ''}`;
    else if (/\b(mistake|wrong|error|careful)\b/.test(low) && l.mistakes) body = `<p>Common mistakes with <b>${esc(m.title)}</b>:</p><ul>${l.mistakes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
    else {
      body = `<p><b>${esc(m.title)}</b>: <code>${esc(plain(m.formula))}</code></p><p>${esc(m.summary)}</p>`;
      if (l.steps && /\b(how|calculate|find|work out|solve|steps?)\b/.test(low)) body += `<ol>${l.steps.slice(0, 5).map((x) => `<li>${esc(x)}</li>`).join('')}</ol>`;
      else if (m.vars && m.vars.length) body += `<p>Symbols: ${m.vars.slice(0, 5).map((v) => `<b>${esc(plain(v.sym))}</b> = ${esc(v.name)}${v.unit ? ' (' + esc(v.unit) + ')' : ''}`).join('; ')}.</p>`;
      body += calcLine;
    }
    const more = hits.slice(1, 4).map((h) => `<a href="#m-${h.d.m.id}">${esc(h.d.m.title)}</a>`).join(' · ');
    return { html: body + link + (more ? `<p class="tmore">Related: ${more}</p>` : '') + src };
  }
  CHP.tutorAnswer = answer;

  /* ---------- floating tutor panel ---------- */
  function mount() {
    if (document.getElementById('tutorfab')) return;
    const AI = CHP.ai || {};
    const fab = document.createElement('button'); fab.id = 'tutorfab'; fab.className = 'tutorfab'; fab.setAttribute('aria-label', 'Open the CHP tutor'); fab.innerHTML = '💬 <span>Tutor</span>';
    const box = document.createElement('section'); box.id = 'tutorbox'; box.className = 'tutorbox'; box.hidden = true; box.setAttribute('aria-label', 'CHP tutor');
    box.innerHTML = `<header><b>CHP tutor</b><small>Answers from CHP lessons · questions are not saved</small><button class="linkbtn" id="tclose" aria-label="Close">✕</button></header>
      <div class="tlog" id="tlog" aria-live="polite"><div class="tmsg bot">Hi! Ask me about a formula — for example “What does pressure mean?”, “How do I calculate speed with 120 km and 2 h?” or “Why is density useful?”</div></div>
      <div class="ttools" id="ttools">
        ${AI.canListen && AI.canListen() ? '<button type="button" class="linkbtn" id="tmic" title="Speak your question">🎤 Speak</button>' : ''}
        ${AI.canSpeak && AI.canSpeak() ? '<button type="button" class="linkbtn" id="tread" title="Read the last answer aloud">🔊 Read aloud</button>' : ''}
        <span id="tonline" hidden><button type="button" class="linkbtn" id="task" title="Ask the online AI (needs internet)">✨ Ask online AI</button><label class="linkbtn" title="Take a photo of your working">📷 Check my working<input type="file" id="tphoto" accept="image/*" capture="environment" hidden></label></span>
      </div>
      <form id="tform"><input id="tq" maxlength="240" placeholder="Ask about a formula…" autocomplete="off"><button class="btn primary">Ask</button></form>`;
    document.body.append(fab, box);
    const log = () => document.getElementById('tlog');
    let lastQ = '';
    const say = (cls, html, text) => { const d = document.createElement('div'); d.className = 'tmsg ' + cls; if (text != null) d.textContent = text; else d.innerHTML = html; log().appendChild(d); log().scrollTop = log().scrollHeight; d.querySelectorAll('a[href^="#m-"]').forEach((x) => x.addEventListener('click', () => (box.hidden = true))); return d; };
    const showOnline = () => { const o = document.getElementById('tonline'); if (o) o.hidden = !(AI.onlineReady && AI.onlineReady()); };
    fab.addEventListener('click', () => { box.hidden = !box.hidden; if (!box.hidden) { showOnline(); document.getElementById('tq').focus(); } });
    document.getElementById('tclose').addEventListener('click', () => { box.hidden = true; if (window.speechSynthesis) speechSynthesis.cancel(); });
    const ask = (q) => { if (!q.trim()) return; lastQ = q; say('me', null, q);
      const a = answer(q, CHP.currentModule && CHP.currentModule.id); const b = say('bot' + (a.safe ? ' safe' : ''), a.html);
      if (!a.safe && AI.onlineReady && AI.onlineReady() && /couldn.t find|could not match/.test(a.html)) { const t = document.createElement('p'); t.className = 'tmore'; t.innerHTML = '<button type="button" class="linkbtn">✨ Ask the online AI instead</button>'; t.firstChild.addEventListener('click', () => online(q)); b.appendChild(t); } };
    document.getElementById('tform').addEventListener('submit', (e) => { e.preventDefault(); const inp = document.getElementById('tq'), q = inp.value; inp.value = ''; ask(q); });
    async function online(q, photo) {
      for (const [re, k] of SAFE) if (q && re.test(q)) { say('bot safe', SAFE_REPLY[k]); return; }
      const m = CHP.currentModule, wait = say('bot', '<span class="tthink">Thinking…</span>');
      try {
        const r = await AI.cloud(photo ? 'photo' : 'tutor', { question: q || '', image: photo || null, module: m ? { title: m.title, formula: plain(m.formula), summary: plain(m.summary), year: m.year } : null, year: CHP.db && CHP.db.profile && CHP.db.profile.year });
        wait.innerHTML = `<p>${AI.renderAnswer(r.answer || '')}</p><small class="tsrc">✨ Online AI answer — check it with your teacher or the CHP lesson.</small>`;
      } catch (er) { wait.innerHTML = `<p>${esc(er.message)}</p>`; }
    }
    const askBtn = document.getElementById('task'); if (askBtn) askBtn.addEventListener('click', () => { const v = document.getElementById('tq').value.trim() || lastQ; if (!v) { document.getElementById('tq').focus(); return; } document.getElementById('tq').value = ''; if (v !== lastQ) say('me', null, v); online(v); });
    const ph = document.getElementById('tphoto'); if (ph) ph.addEventListener('change', async () => { const fl = ph.files && ph.files[0]; ph.value = ''; if (!fl) return; say('me', null, '📷 ' + T('Photo of my working')); try { const data = await AI.photoData(fl); online(document.getElementById('tq').value.trim(), data); } catch (er) { say('bot', esc(er.message)); } });
    const rd = document.getElementById('tread'); if (rd) rd.addEventListener('click', () => { const bots = log().querySelectorAll('.tmsg.bot'); const lastB = bots[bots.length - 1]; if (lastB) AI.speak(lastB.textContent); });
    const mic = document.getElementById('tmic'); if (mic) mic.addEventListener('click', () => { mic.textContent = '🎙️ Listening…'; const r = AI.listen((t) => ask(t), () => (mic.textContent = '🎤 Speak')); if (!r) mic.textContent = '🎤 Speak'; });
  }
  const T = (k) => (CHP.t ? CHP.t(k) : k);
  CHP.PAGES = CHP.PAGES || {};
  CHP.PAGES.tutor = { title: 'Tutor', render: (app) => { app.innerHTML = `<div class="wrap mhead"><div><div class="tag">Offline tutor</div><h1>Ask the CHP tutor</h1><p class="inwords">The tutor answers only from CHP’s own lessons: formulas, symbol meanings, steps, examples and real-life uses. It works without internet, never asks for personal information and does not save your questions.</p></div></div><div class="wrap"><p class="muted-p">Use the 💬 Tutor button at the bottom of any page.</p></div>`; mount(); document.getElementById('tutorbox').hidden = false; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
