/* CHP offline tutor: answers only from CHP's own reviewed module content (no internet, no AI service).
   Safeguards: blocks unsafe topics, refuses dangerous experiments, keeps answers short and age-appropriate,
   never asks for or stores personal information. */
(function () {
  'use strict';
  const U = CHP.util, f = U.fmt;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plain = (s) => String(s || '').replace(/<sup>([^<]*)<\/sup>/g, '^$1').replace(/<[^>]+>/g, '');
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

  /* ---------- compose an answer ---------- */
  function answer(q, ctxId) {
    const qq = q.trim(); if (!qq) return { html: 'Type a question about a formula, for example “How do I find density?”' };
    for (const [re, k] of SAFE) if (re.test(qq)) return { html: SAFE_REPLY[k], safe: true };
    if (/^(hi|hello|hey|muraho|bonjour|salut)\b/i.test(qq)) return { html: 'Hello! Ask me about any formula in CHP — what a symbol means, how to calculate something, why it matters or a common mistake. I only answer from CHP’s lessons.' };
    const hits = search(qq, ctxId); if (!hits.length) return { html: 'I can only answer questions about CHP’s formulas and lessons, and I couldn’t find this in them. Try different words (for example “pressure”, “speed”, “mole”, “probability”) or ask your teacher.' };
    const { m, l } = hits[0].d, low = qq.toLowerCase();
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
      // use numbers in the question, in the order of the sliders
      const nums = (qq.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
      if (nums.length && m.params && nums.length >= m.params.length && m.live) {
        const p = {}; m.params.forEach((pr, i) => (p[pr.id] = nums[i]));
        try { const out = m.live(p, {}); const r = out.results[0]; if (r && typeof r[1] === 'number' && isFinite(r[1])) body += `<p class="tcalc">With ${m.params.map((pr, i) => `${esc(pr.label)} = ${nums[i]}${pr.unit ? ' ' + esc(pr.unit) : ''}`).join(', ')}: <b>${esc(r[0])} = ${f(r[1])} ${esc(r[2] || '')}</b></p>`; } catch (e) { /* ignore */ }
      }
    }
    const more = hits.slice(1, 4).map((h) => `<a href="#m-${h.d.m.id}">${esc(h.d.m.title)}</a>`).join(' · ');
    return { html: body + link + (more ? `<p class="tmore">Related: ${more}</p>` : '') + src };
  }
  CHP.tutorAnswer = answer;

  /* ---------- floating tutor panel ---------- */
  function mount() {
    if (document.getElementById('tutorfab')) return;
    const fab = document.createElement('button'); fab.id = 'tutorfab'; fab.className = 'tutorfab'; fab.setAttribute('aria-label', 'Open the CHP tutor'); fab.innerHTML = '💬 <span>Tutor</span>';
    const box = document.createElement('section'); box.id = 'tutorbox'; box.className = 'tutorbox'; box.hidden = true; box.setAttribute('aria-label', 'CHP tutor');
    box.innerHTML = `<header><b>CHP tutor</b><small>Answers only from CHP lessons · questions are not saved</small><button class="linkbtn" id="tclose" aria-label="Close">✕</button></header>
      <div class="tlog" id="tlog" aria-live="polite"><div class="tmsg bot">Hi! Ask me about a formula — for example “What does pressure mean?”, “How do I calculate speed with 120 km and 2 h?” or “Why is density useful?”</div></div>
      <form id="tform"><input id="tq" maxlength="240" placeholder="Ask about a formula…" autocomplete="off"><button class="btn primary">Ask</button></form>`;
    document.body.append(fab, box);
    fab.addEventListener('click', () => { box.hidden = !box.hidden; if (!box.hidden) document.getElementById('tq').focus(); });
    document.getElementById('tclose').addEventListener('click', () => (box.hidden = true));
    document.getElementById('tform').addEventListener('submit', (e) => { e.preventDefault(); const inp = document.getElementById('tq'), q = inp.value; if (!q.trim()) return; inp.value = '';
      const log = document.getElementById('tlog'); const me = document.createElement('div'); me.className = 'tmsg me'; me.textContent = q; log.appendChild(me);
      const a = answer(q, CHP.currentModule && CHP.currentModule.id); const bot = document.createElement('div'); bot.className = 'tmsg bot' + (a.safe ? ' safe' : ''); bot.innerHTML = a.html; log.appendChild(bot); log.scrollTop = log.scrollHeight;
      bot.querySelectorAll('a[href^="#m-"]').forEach((x) => x.addEventListener('click', () => (box.hidden = true))); });
  }
  CHP.PAGES = CHP.PAGES || {};
  CHP.PAGES.tutor = { title: 'Tutor', render: (app) => { app.innerHTML = `<div class="wrap mhead"><div><div class="tag">Offline tutor</div><h1>Ask the CHP tutor</h1><p class="inwords">The tutor answers only from CHP’s own lessons: formulas, symbol meanings, steps, examples and real-life uses. It works without internet, never asks for personal information and does not save your questions.</p></div></div><div class="wrap"><p class="muted-p">Use the 💬 Tutor button at the bottom of any page.</p></div>`; mount(); document.getElementById('tutorbox').hidden = false; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
