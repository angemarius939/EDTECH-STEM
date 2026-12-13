/* CHP core engine: module registry, shared helpers, routing, UI and animation loop.
   Each learning module registers itself with CHP.register({...}); see README.md. */
(function () {
  'use strict';

  const CHP = (window.CHP = { modules: [], dupes: [], register(m) {
    const key = (x) => x.year + '|' + String(x.title || '').toLowerCase().trim();
    const twin = m && m.title && this.modules.find((x) => !x.custom && !m.custom && key(x) === key(m));
    if (twin) { this.dupes.push([m.id, twin.id]); return; }
    this.modules.push(m); } });

  /* ---------- helpers ---------- */
  const U = (CHP.util = {});
  U.sup = (n) => '<sup>' + n + '</sup>';
  U.fmt = function (x, sig = 3) {
    if (!isFinite(x)) return '∞';
    if (x === 0) return '0';
    const a = Math.abs(x);
    if (a >= 1e6 || a < 1e-3) {
      const e = Math.floor(Math.log10(a));
      const m = x / Math.pow(10, e);
      return +m.toPrecision(sig) + ' × 10' + U.sup(e);
    }
    return (+x.toPrecision(sig)).toLocaleString('en-US', { maximumFractionDigits: 6 });
  };
  /* superscript as plain text, so "10<sup>6</sup>" stays "10⁶" when tags are removed (not "106") */
  const SUPC = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '−': '⁻', '+': '⁺', 'n': 'ⁿ' };
  U.supText = (x) => { const s = String(x); return [...s].every((ch) => SUPC[ch]) ? [...s].map((ch) => SUPC[ch]).join('') : '^' + s; };
  U.money = (x) => Math.round(x).toLocaleString('en-US');
  U.dec = (step) => (String(step).split('.')[1] || '').length;
  U.rand = function (min, max, step = 1) {
    const v = Math.round((min + Math.random() * (max - min)) / step) * step;
    return +v.toFixed(U.dec(step));
  };
  U.pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  U.clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  U.lerp = (a, b, t) => a + (b - a) * t;
  U.niceStep = function (raw) {
    const p = Math.pow(10, Math.floor(Math.log10(raw)));
    const n = raw / p;
    return (n < 1.5 ? 1 : n < 3.5 ? 2 : n < 7.5 ? 5 : 10) * p;
  };
  /* seeded random for repeatable example data */
  U.seeded = function (seed) {
    return function () {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
  };
  U.mix = function (c1, c2, t) {
    const a = U.rgb(c1), b = U.rgb(c2);
    return 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',') + ')';
  };
  U.rgb = function (c) {
    c = c.trim();
    if (c[0] === '#') {
      if (c.length === 4) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3];
      return [1, 3, 5].map((i) => parseInt(c.substr(i, 2), 16));
    }
    const m = c.match(/[\d.]+/g);
    return m ? m.slice(0, 3).map(Number) : [0, 0, 0];
  };
  U.alpha = (c, a) => { const v = U.rgb(c); return 'rgba(' + v.join(',') + ',' + a + ')'; };

  /* canvas drawing helpers */
  U.arrow = function (ctx, x1, y1, x2, y2, color, w = 2) {
    const ang = Math.atan2(y2 - y1, x2 - x1), len = Math.hypot(x2 - x1, y2 - y1);
    if (len < 2) return;
    const h = Math.min(10, len * 0.4);
    ctx.save();
    ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - h * Math.cos(ang - 0.4), y2 - h * Math.sin(ang - 0.4));
    ctx.lineTo(x2 - h * Math.cos(ang + 0.4), y2 - h * Math.sin(ang + 0.4));
    ctx.closePath(); ctx.fill();
    ctx.restore();
  };
  U.text = function (ctx, s, x, y, o = {}) {
    ctx.save();
    ctx.font = (o.weight || '500') + ' ' + (o.size || 12) + 'px ' + (o.font || 'Inter, system-ui, sans-serif');
    ctx.fillStyle = o.color || '#000';
    ctx.textAlign = o.align || 'left';
    ctx.textBaseline = o.base || 'middle';
    ctx.fillText(s, x, y);
    ctx.restore();
  };
  U.line = function (ctx, pts, color, w = 2, dash) {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke();
    ctx.restore();
  };
  U.dot = function (ctx, x, y, r, color) { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); };
  /* simple x/y plot frame; returns mapping functions */
  U.plot = function (ctx, C, box, xr, yr, o = {}) {
    const { x, y, w, h } = box;
    const X = (v) => x + ((v - xr[0]) / (xr[1] - xr[0])) * w;
    const Y = (v) => y + h - ((v - yr[0]) / (yr[1] - yr[0])) * h;
    ctx.save();
    ctx.strokeStyle = C.line; ctx.lineWidth = 1;
    const xs = o.xstep || U.niceStep((xr[1] - xr[0]) / 5), ys = o.ystep || U.niceStep((yr[1] - yr[0]) / 4);
    for (let v = Math.ceil(xr[0] / xs) * xs, n = 0; v <= xr[1] + xs * 1e-6 && n < 60; v += xs, n++) {
      ctx.beginPath(); ctx.moveTo(X(v), y); ctx.lineTo(X(v), y + h); ctx.stroke();
      U.text(ctx, o.xfmt ? o.xfmt(v) : U.fmt(Math.abs(v) < xs * 1e-6 ? 0 : v), X(v), y + h + 11, { color: C.muted, size: 10.5, align: 'center' });
    }
    for (let v = Math.ceil(yr[0] / ys) * ys, n = 0; v <= yr[1] + ys * 1e-6 && n < 60; v += ys, n++) {
      ctx.beginPath(); ctx.moveTo(x, Y(v)); ctx.lineTo(x + w, Y(v)); ctx.stroke();
      U.text(ctx, o.yfmt ? o.yfmt(v) : U.fmt(Math.abs(v) < ys * 1e-6 ? 0 : v), x - 5, Y(v), { color: C.muted, size: 10.5, align: 'right' });
    }
    ctx.strokeStyle = C.muted; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.stroke();
    if (o.xlabel) U.text(ctx, o.xlabel, x + w, y + h + 25, { color: C.muted, size: 11, align: 'right' });
    if (o.ylabel) U.text(ctx, o.ylabel, x, y - 10, { color: C.muted, size: 11 });
    ctx.restore();
    return { X, Y };
  };

  /* ---------- storage (per-viewer convenience only) ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('chp:' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('chp:' + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } },
  };
  let done = store.get('done', {});
  CHP.setDone = (o) => { done = o || {}; store.set('done', done); };
  CHP.setYear = (y) => { year = y || 'all'; store.set('year', year); };

  /* ---------- theme colours for canvas ---------- */
  let C = {};
  function readColors(scope) {
    const cs = getComputedStyle(scope || document.documentElement);
    const g = (n) => cs.getPropertyValue(n).trim();
    C = { paper: g('--paper'), card: g('--card'), ink: g('--ink'), muted: g('--muted'), line: g('--line'), soft: g('--soft'),
      phys: g('--phys'), chem: g('--chem'), comp: g('--comp'), good: g('--good'), bad: g('--bad'), warn: g('--warn'), accent: g('--accent') };
    return C;
  }

  const SUBJECTS = {
    chemistry: { name: 'Chemistry', cls: 'chem', blurb: 'Gases, reaction rates, acids and radioactivity' },
    physics: { name: 'Physics', cls: 'phys', blurb: 'Motion, electricity, oscillations and waves' },
    computing: { name: 'Computing, AI & Mathematics', cls: 'comp', blurb: 'How machines learn, probability and growth' },
  };
  CHP.SUBJECTS = SUBJECTS;
  const subjName = (m) => (/^SET\b/.test(m.topic || '') ? 'SET (Science and Elementary Technology)' : SUBJECTS[m.subject].name);
  CHP.subjName = subjName;
  const YEARS = [['P4', 'Primary 4'], ['P5', 'Primary 5'], ['P6', 'Primary 6'], ['S1', 'Senior 1'], ['S2', 'Senior 2'], ['S3', 'Senior 3'], ['S4', 'Senior 4'], ['S5', 'Senior 5'], ['S6', 'Senior 6']];
  CHP.YEARS = YEARS;
  const yearName = (y) => (YEARS.find((x) => x[0] === y) || [y, y])[1];
  const yIdx = (y) => YEARS.findIndex((x) => x[0] === y);
  const sIdx = (s) => Object.keys(SUBJECTS).indexOf(s);
  const ordered = () => CHP.modules.slice().sort((a, b) => yIdx(a.year) - yIdx(b.year) || sIdx(a.subject) - sIdx(b.subject));

  const okYear = (m) => { const a = CHP.allowedYears ? CHP.allowedYears() : null; return !a || a.includes(m.year); };
  const app = document.getElementById('app');
  let filter = 'all', query = '', year = store.get('year', 'all');
  let cur = null; // running module context

  /* ---------- routing ---------- */
  CHP.PAGES = CHP.PAGES || {};
  CHP.gameStop = null; CHP.onRefresh = null;
  CHP.stopGame = function () { if (CHP.gameStop) { try { CHP.gameStop(); } catch (e) { /* ignore */ } } CHP.gameStop = null; CHP.onRefresh = null; };
  const PUBLIC = ['', 'home', 'account'];
  function route() {
    const h = location.hash.replace('#', '');
    if (CHP.db && !CHP.db.isReady) { app.innerHTML = '<div class="wrap loading">Loading…</div>'; CHP.db.ready.then(route); return; }
    if (CHP.db && !CHP.db.profile && !PUBLIC.includes(h)) { try { sessionStorage.setItem('chp:next', '#' + h); sessionStorage.setItem('chp:nextAt', String(Date.now())); } catch (e) { /* ignore */ } location.hash = '#account'; return; }
    const m = CHP.modules.find((x) => 'm-' + x.id === h);
    stop(); CHP.currentModule = null;
    CHP.stopGame();
    if (CHP.pageStop) { try { CHP.pageStop(); } catch (e) { /* ignore */ } CHP.pageStop = null; }
    document.body.classList.remove('present');
    document.querySelectorAll('.topnav a').forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + (CHP.PAGES[h] ? (CHP.PAGES[h].nav || h) : m ? '' : 'home')));
    if (m) openModule(m); else if (CHP.PAGES[h]) { const pg = CHP.PAGES[h]; document.title = pg.title + ' · CHP Learning Lab'; pg.render(app); } else renderHome();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  CHP.refreshHome = () => { if (!location.hash || location.hash === '#home') renderHome(); };
  const go = (hash) => { if (location.hash === '#' + hash) route(); else location.hash = hash; };

  /* ---------- home ---------- */
  function cardHTML(m) {
    const s = SUBJECTS[m.subject];
    return `<button class="card ${s.cls}" data-open="${m.id}">
      <div class="meta"><span>${m.topic}</span><span class="ybadge">${CHP.SCENES && CHP.SCENES[m.id] ? '<span class="b3d">3D</span> ' : ''}${done[m.id] ? '<span class="done">✓</span> ' : ''}${m.year}</span></div>
      <h3>${m.title}</h3>
      <div class="fx">${m.formula}</div>
      <p>${m.summary}</p>
    </button>`;
  }
  function inYear(m) { return year === 'all' || m.year === year; }
  function renderHome() {
    if (year !== 'all' && !okYear({ year })) year = 'all';
    const signedIn = !CHP.db || !!CHP.db.profile;
    document.title = 'CHP Learning Lab';
    const pool = CHP.modules.filter((m) => inYear(m) && okYear(m));
    const counts = Object.keys(SUBJECTS).map((k) => {
      const ms = pool.filter((m) => m.subject === k);
      if (!ms.length) return '';
      const d = ms.filter((m) => done[m.id]).length;
      return `<div class="prow ${SUBJECTS[k].cls}"><span>${SUBJECTS[k].name}</span><div class="pbar"><i style="width:${(100 * d) / ms.length}%"></i></div><span class="n">${d}/${ms.length}</span></div>`;
    }).join('');
    app.innerHTML = `
    <section class="landing">
      <div class="wrap hero2">
        <div class="hero-copy">
          <span class="eyebrow">P4 – S6 · Chemistry · Physics · Maths · Computing &amp; AI</span>
          <h1>See every formula <em>come alive</em>.</h1>
          <p>Move a slider and watch the science react — in 2D, in 3D and in real life. Practise, play, run virtual labs and build real projects, in English, Français or Kinyarwanda.</p>
          <div class="cta">
            ${signedIn ? `<button class="btn primary big" type="button" onclick="document.getElementById('years').scrollIntoView({behavior:'smooth'})">Start learning →</button>` : `<a class="btn primary big" href="#account">Start learning →</a>`}
            <a class="btn big outline" href="${CHP.db && CHP.db.profile ? (CHP.db.profile.role === 'teacher' ? '#teacher' : '#student') : '#account'}">${CHP.db && CHP.db.profile ? 'My dashboard' : 'Create a free account'}</a>
          </div>
          <div class="trust"><span>✅ Works offline</span><span>🧪 No lab needed</span><span>👩🏽‍🏫 Open to teacher review</span></div>
        </div>
        <div class="hero-art" aria-hidden="true">
          <div class="orb o1"></div><div class="orb o2"></div><div class="orb o3"></div>
          <div class="fchip c1">v = d ÷ t</div><div class="fchip c2">pH = −log[H⁺]</div><div class="fchip c3">E = mc²</div><div class="fchip c4">P = V × I</div><div class="fchip c5">σ(z) = 1 ÷ (1+e⁻ᶻ)</div>
          <div class="progress-box glass" aria-label="Your progress"><h3>Your progress · ${year === 'all' ? 'all classes' : yearName(year)}</h3>${counts}</div>
        </div>
      </div>
      <div class="wrap stats">
        <div><b>${CHP.modules.length}</b><span>interactive formulas</span></div>
        <div><b>${YEARS.length}</b><span>classes, P4 to S6</span></div>
        <div><b>3D</b><span>view for every formula</span></div>
        <div><b>3</b><span>virtual labs</span></div>
        <div><b>${(CHP.PROJECTS || []).length || 100}</b><span>real-life projects</span></div>
        <div><b>3</b><span>languages</span></div>
      </div>
    </section>
    <section class="wrap tiles" aria-label="Explore">
      <a class="tile t-chem" href="#lab"><span class="ti">⚗️</span><b>Chemistry lab</b><small>Mix chemicals in a beaker, test gases and read the pH.</small></a>
      <a class="tile t-chem" href="#elements"><span class="ti">🧬</span><b>Periodic table</b><small>118 elements, their uses and what forms when you mix them.</small></a>
      <a class="tile t-phys" href="#physlab"><span class="ti">🔬</span><b>Physics lab</b><small>7 experiments with live readings, tables and graphs.</small></a>
      <a class="tile t-proj" href="#chemprojects"><span class="ti">🛠️</span><b>Real-life projects</b><small>100 projects: build, predict, earn badges and download your report.</small></a>
      <a class="tile t-comp" href="#games"><span class="ti">🎮</span><b>Learning games</b><small>Formula race, memory match, launcher and more.</small></a>
      <a class="tile t-tut" href="#tutor"><span class="ti">💬</span><b>Tutor</b><small>Ask about any formula. Safe, offline, from CHP lessons only.</small></a>
      <a class="tile t-teach" href="${CHP.db && CHP.db.isTeacher && CHP.db.isTeacher() ? '#teacher' : '#account'}"><span class="ti">👩🏽‍🏫</span><b>For teachers</b><small>Class codes, progress, lesson builder, your own formulas, reviews.</small></a>
    </section>
    <section class="wrap how">
      <div><span>1</span><b>Pick your class</b><small>Students see their class, every earlier class and the next class.</small></div>
      <div><span>2</span><b>Play with the formula</b><small>Sliders, live simulation, 3D view, worked steps and symbol meanings.</small></div>
      <div><span>3</span><b>Practise and apply</b><small>Questions with new numbers, games, no-lab practicals and real projects.</small></div>
    </section>
    ${signedIn ? `<nav class="wrap years" id="years" aria-label="Choose your class">
      <span class="years-label">Choose your class</span>
      <div class="years-row">
        <button class="ybtn" data-y="all" aria-pressed="${year === 'all'}"><b>All</b><small>${CHP.modules.filter(okYear).length} formulas</small></button>
        ${YEARS.filter(([k]) => okYear({ year: k })).map(([k, n]) => { const c2 = CHP.modules.filter((m) => m.year === k).length; return `<button class="ybtn" data-y="${k}" aria-pressed="${year === k}" title="${n}"><b>${k}</b><small>${c2} formulas</small></button>`; }).join('')}
      </div>
    </nav>
    <div class="wrap toolbar" role="toolbar" aria-label="Filter formulas">
      <button class="chip" data-f="all" aria-pressed="${filter === 'all'}">All subjects</button>
      ${Object.keys(SUBJECTS).map((k) => `<button class="chip ${SUBJECTS[k].cls}" data-f="${k}" aria-pressed="${filter === k}"><span class="dot"></span>${SUBJECTS[k].name}</button>`).join('')}${CHP.isClimate ? `<button class="chip climate" data-f="climate" aria-pressed="${filter === 'climate'}">🌍 Climate</button>` : ''}
      <input class="search" id="search" type="search" placeholder="Search, e.g. pressure, circle, binary" value="${query.replace(/"/g, '&quot;')}" aria-label="Search formulas">
    </div>
    <main class="wrap" id="list"></main>` : `<section class="wrap gate" id="years"><div class="panel"><h2>Sign in to open the formulas</h2><p class="muted-p">Create a free student or teacher account. Students see the formulas for their class, every earlier class and the next class; teachers see every class and get classroom tools.</p><div class="cta"><a class="btn primary big" href="#account">Sign in or create an account →</a></div></div></section>`}
    <footer class="wrap">CHP Learning Lab · Chemistry, Physics, Computing &amp; Mathematics · Research Analytics and AI Solutions (RAAS). Simulations support, and do not replace, teacher-led lessons and hands-on practical work. Figures marked “illustrative” are for learning only.</footer>`;
    if (!signedIn) return;
    renderList();
    app.querySelectorAll('[data-f]').forEach((b) => b.addEventListener('click', () => { filter = b.dataset.f; renderHome(); }));
    app.querySelectorAll('[data-y]').forEach((b) => b.addEventListener('click', () => { year = b.dataset.y; store.set('year', year); renderHome(); }));
    const s = document.getElementById('search');
    s.addEventListener('input', () => { query = s.value; renderList(); });
  }
  function matches(m, q) {
    return !q || (m.title + ' ' + m.topic + ' ' + m.summary + ' ' + (m.keywords || '') + ' ' + m.year + ' ' + m.vars.map((v) => v.name).join(' ')).toLowerCase().includes(q);
  }
  function renderList() {
    const q = query.trim().toLowerCase();
    const list = document.getElementById('list');
    // a search looks across every class; otherwise show the chosen class
    const ms = ordered().filter((m) => okYear(m) && (q ? true : inYear(m)) && (filter === 'all' || (filter === 'climate' ? CHP.isClimate(m) : m.subject === filter)) && matches(m, q));
    let html = '';
    const groups = q || year === 'all' ? YEARS.map(([k, n]) => [n, ms.filter((m) => m.year === k), '']) : Object.keys(SUBJECTS).map((k) => [SUBJECTS[k].name, ms.filter((m) => m.subject === k), SUBJECTS[k].cls]);
    const myY = CHP.db && CHP.db.profile && CHP.db.profile.role === 'student' ? CHP.db.profile.year : null;
    const tagY = (n) => { if (!myY) return ''; const k = (YEARS.find((y) => y[1] === n) || [])[0]; if (!k) return ''; const d = yIdx(k) - yIdx(myY); return d === 0 ? ' <small class="ytag me">Your class</small>' : d < 0 ? ' <small class="ytag rev">Revision</small>' : ' <small class="ytag next">Look ahead</small>'; };
    groups.forEach(([name, items, cls]) => {
      if (!items.length) return;
      html += `<div class="${cls}"><div class="section-h"><h2>${name}${tagY(name)}</h2><span>${items.length} formula${items.length > 1 ? 's' : ''}</span></div><div class="grid">${items.map(cardHTML).join('')}</div></div>`;
    });
    list.innerHTML = html || `<p class="empty">No formula matches “${q}”. Try a word such as “energy”, “area” or “acid”.</p>`;
    list.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => go('m-' + b.dataset.open)));
  }

  /* ---------- module view ---------- */
  function paramValueHTML(pr, v) {
    if (pr.display) return pr.display(v);
    return U.fmt(v, 4) + (pr.unit ? ' ' + pr.unit : '');
  }
  function openModule(m) {
    if (!okYear(m)) { app.innerHTML = `<div class="wrap mhead"><div><h1>${m.title}</h1><p class="inwords">This formula is for ${yearName(m.year)}. Students can open formulas for their own class, every earlier class and the next class. Ask your teacher if you need it.</p><p><a class="btn primary" href="#home">Back to my formulas</a></p></div></div>`; return; }
    CHP.currentModule = m;
    const s = SUBJECTS[m.subject];
    const list = ordered().filter((x) => x.year === m.year);
    const idx = list.indexOf(m);
    const prev = list[(idx - 1 + list.length) % list.length], next = list[(idx + 1) % list.length];
    document.title = m.title + ' · CHP Learning Lab';
    const LN = (CHP.LEARN || {})[m.id];
    app.innerHTML = `
    <div class="${s.cls}" id="mod">
      <div class="wrap crumbs"><button data-home>All formulas</button><span>/</span><span>${yearName(m.year)}</span><span>/</span><span>${subjName(m)}</span><span>/</span><span>${m.topic}</span></div>
      <div class="wrap mhead">
        <div><div class="tag">${yearName(m.year)} · ${subjName(m)}</div><h1>${m.title}</h1>${LN ? `<p class="inwords"><b>In plain words:</b> ${LN.words}</p>` : ''}</div>
        <div class="mnav"><button class="btn" data-go="${prev.id}" aria-label="Previous formula">← Previous</button><button class="btn" data-go="${next.id}" aria-label="Next formula">Next →</button></div>
      </div>
      <div class="wrap studio">
        <nav class="flist" aria-label="${yearName(m.year)} formulas">
          <div class="flist-h">${yearName(m.year)} formulas</div>
          ${list.map((x, i) => `<button class="fitem ${SUBJECTS[x.subject].cls}${x === m ? ' on' : ''}" data-go="${x.id}" ${x === m ? 'aria-current="page"' : ''}><span class="fi-n">${String(i + 1).padStart(2, '0')}</span><span class="fi-t"><b>${x.title}</b><small>${/^SET\b/.test(x.topic) ? 'SET' : SUBJECTS[x.subject].name}${done[x.id] ? ' · ✓' : ''}</small></span></button>`).join('')}
        </nav>
        <div class="panel stagecol">
          <div class="stage">
            <div class="stagewrap"><canvas id="cv" role="img" aria-label="Interactive simulation of ${m.title}"></canvas><div id="v3wrap" hidden></div></div>
            <div class="stagebar">
              ${CHP.scene3d ? `<div class="seg" role="group" aria-label="View"><button class="segb" id="v2d" aria-pressed="true">2D lab</button><button class="segb" id="v3d" aria-pressed="false">3D real life</button></div>` : ''}
              <button class="btn" id="play">Pause</button>
              <button class="btn" id="reset">Reset values</button>
              ${(m.actions || []).map((a, i) => `<button class="btn" data-act="${i}">${a.label}</button>`).join('')}
              <button class="btn" id="present">Present</button>
              ${m.canvasHint ? `<span class="hint">${m.canvasHint}</span>` : ''}
            </div>
          </div>
          <div class="controls" id="controls"></div>
        </div>
        <div class="side">
          <div class="panel">
            <div class="fbox">
              <div class="fx" id="fx">${m.formula}</div>
              <p id="msum">${m.summary}</p>
              <ul class="legend" id="legend">${m.vars.map((v) => `<li data-v="${v.v || v.sym}"><span class="s">${v.sym}</span><span>${v.name}${CHP.defineVar ? `<small class="vdef">${CHP.defineVar(v.name, v.unit, m)}</small>` : ''}</span><span class="u">${v.unit || ''}</span></li>`).join('')}</ul>
            </div>
          </div>
          <div class="panel">
            <div class="sub-h">With your numbers</div>
            <div class="results" id="results"></div>
            <div class="steps" id="steps"></div>
          </div>
        </div>
        <section class="panel learnpanel" aria-label="Learn more about ${m.title}">
          <div class="tabs" role="tablist">
            ${CHP.renderCartoon ? '<button role="tab" aria-selected="false" data-tab="cartoon">🎬 Cartoon</button>' : ''}
            ${CHP.renderGuide ? '<button role="tab" aria-selected="true" data-tab="guide">Step by step</button>' : ''}
            ${CHP.renderChallenge && m.subject === 'physics' ? '<button role="tab" aria-selected="false" data-tab="challenge">🎯 Challenge</button>' : ''}
            ${CHP.renderNotebook && m.subject === 'physics' ? '<button role="tab" aria-selected="false" data-tab="notebook">📓 Lab notebook</button>' : ''}
            ${LN ? `<button role="tab" aria-selected="${CHP.renderGuide ? 'false' : 'true'}" data-tab="why">Understand</button>` : ''}
            <button role="tab" aria-selected="${LN ? 'false' : 'true'}" data-tab="real">${LN && LN.ex && LN.ex.length !== 3 ? `Real life · ${LN.ex.length} examples` : LN ? 'Real life · 3 examples' : 'Real life'}</button>
            <button role="tab" aria-selected="false" data-tab="predict">Predict</button>
            <button role="tab" aria-selected="false" data-tab="practice">Practice</button>
            ${CHP.renderPractical ? '<button role="tab" aria-selected="false" data-tab="lab">No-lab practical</button>' : ''}
            ${CHP.renderGame ? '<button role="tab" aria-selected="false" data-tab="game">Game</button>' : ''}
          </div>
          <div class="tabpane" id="pane"></div>
        </section>
      </div>
    </div>`;

    const p = {};
    m.params.forEach((pr) => (p[pr.id] = pr.value));
    const st = {};
    cur = { m, p, st, t: 0, last: 0, playing: true, raf: 0, cv: document.getElementById('cv'), mode: '2d' };
    readColors(document.getElementById('mod'));

    // controls
    const controls = document.getElementById('controls');
    controls.innerHTML = m.params.map((pr) => `
      <div class="ctrl" data-v="${pr.id}">
        <label for="p-${pr.id}"><span>${pr.sym ? `<span class="sym">${pr.sym}</span>` : ''}${pr.label}</span><output id="o-${pr.id}">${paramValueHTML(pr, p[pr.id])}</output></label>
        <input type="range" id="p-${pr.id}" min="${pr.min}" max="${pr.max}" step="${pr.step}" value="${pr.value}">
      </div>`).join('');
    m.params.forEach((pr) => {
      const el = document.getElementById('p-' + pr.id);
      el.addEventListener('input', () => setParam(pr.id, +el.value));
    });

    // highlight links between formula symbols, legend and sliders
    const hl = (key, on) => app.querySelectorAll(`[data-v="${key}"]`).forEach((e) => e.classList.toggle('hl', on));
    app.querySelectorAll('#fx .v, #legend li, .ctrl').forEach((el) => {
      const key = el.dataset.v;
      el.addEventListener('mouseenter', () => hl(key, true));
      el.addEventListener('mouseleave', () => hl(key, false));
    });

    // buttons
    app.querySelector('[data-home]').addEventListener('click', () => go('home'));
    app.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => go('m-' + b.dataset.go)));
    const play = document.getElementById('play');
    play.addEventListener('click', () => { cur.playing = !cur.playing; play.textContent = cur.playing ? 'Pause' : 'Play'; });
    document.getElementById('reset').addEventListener('click', () => {
      m.params.forEach((pr) => setParam(pr.id, pr.value, true));
      if (m.init) m.init(st, p);
      refresh();
    });
    app.querySelectorAll('[data-act]').forEach((b) => b.addEventListener('click', () => { m.actions[+b.dataset.act].run(st, p); refresh(); }));
    document.getElementById('present').addEventListener('click', togglePresent);

    // pointer interaction for modules that support it
    if (m.pointer) {
      const cv = cur.cv;
      const pos = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); const [x, y] = pos(e); m.pointer('down', x, y, st, p, cur.W, cur.H); refresh(); });
      cv.addEventListener('pointermove', (e) => { const [x, y] = pos(e); if (m.pointer('move', x, y, st, p, cur.W, cur.H)) refresh(); });
      cv.addEventListener('pointerup', (e) => { const [x, y] = pos(e); m.pointer('up', x, y, st, p, cur.W, cur.H); refresh(); });
    }

    // tabs
    app.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => {
      app.querySelectorAll('[data-tab]').forEach((x) => x.setAttribute('aria-selected', x === b));
      renderTab(b.dataset.tab);
    }));
    const kidBtn = CHP.renderCartoon && /^P[45]$/.test(m.year) ? app.querySelector('[data-tab="cartoon"]') : null;
    if (kidBtn) kidBtn.click(); else renderTab(CHP.renderGuide ? 'guide' : LN ? 'why' : 'real');

    if (m.init) m.init(st, p);
    sizeCanvas();
    refresh();
    cur.raf = requestAnimationFrame(frame);
    if (CHP.afterModule) { try { CHP.afterModule(m); } catch (e) { /* ignore */ } }
    if (CHP.scene3d) {
      document.getElementById('v2d').addEventListener('click', () => setMode('2d'));
      document.getElementById('v3d').addEventListener('click', () => setMode('3d'));
      if (store.get('view', '2d') === '3d') setMode('3d');
    }
  }

  function setParam(id, v, silentInput) {
    const { m, p, st } = cur;
    const pr = m.params.find((x) => x.id === id);
    p[id] = v;
    document.getElementById('o-' + id).innerHTML = paramValueHTML(pr, v);
    const el = document.getElementById('p-' + id);
    if (el && +el.value !== v) el.value = v;
    if (m.onParam) m.onParam(st, p, id);
    if (!silentInput) refresh();
  }
  CHP.setParams = function (obj) {
    Object.keys(obj).forEach((k) => setParam(k, obj[k], true));
    if (cur.m.onParam) cur.m.onParam(cur.st, cur.p, '*');
    refresh();
  };

  function refresh() {
    if (!cur) return;
    const out = cur.m.live(cur.p, cur.st);
    CHP.lastOut = out;
    if (CHP.onRefresh) { try { CHP.onRefresh(out); } catch (e) { /* game hook */ } }
    (CHP.refreshHooks || []).forEach((h) => { try { h(out, cur); } catch (e) { /* hook */ } });
    document.getElementById('results').innerHTML = out.results.map((r) => `<div class="res"><small>${r[0]}</small><b>${typeof r[1] === 'number' ? U.fmt(r[1]) : r[1]}</b><i>${r[2] || ''}</i></div>`).join('');
    document.getElementById('steps').innerHTML = out.steps.map((x) => `<div${x.startsWith('!') ? ' class="note"' : ''}>${x.replace(/^!/, '')}</div>`).join('');
  }
  CHP.refresh = refresh;
  CHP.getCur = () => cur;

  function renderTab(tab) {
    const { m } = cur;
    const pane = document.getElementById('pane');
    cur.story = null;
    CHP.stopGame();
    if (CHP.stopChallenge) CHP.stopChallenge();
    if (CHP.stopCartoon) CHP.stopCartoon();
    if (tab === 'game' && CHP.renderGame) { CHP.renderGame(pane, cur); return; }
    if (tab === 'lab' && CHP.renderPractical) { CHP.renderPractical(pane, cur); return; }
    if (tab === 'guide' && CHP.renderGuide) { CHP.renderGuide(pane, cur); return; }
    if (tab === 'challenge' && CHP.renderChallenge) { CHP.renderChallenge(pane, cur); return; }
    if (tab === 'cartoon' && CHP.renderCartoon) { CHP.renderCartoon(pane, cur); return; }
    if (tab === 'notebook' && CHP.renderNotebook) { CHP.renderNotebook(pane, cur); return; }
    if (tab === 'why') { renderWhy(pane); return; }
    if (tab === 'real' && ((CHP.STORIES && CHP.STORIES[m.id]) || (CHP.LEARN && CHP.LEARN[m.id]))) { renderStory(pane); return; }
    if (tab === 'real') {
      const r = m.real;
      pane.innerHTML = `<span class="place">${r.place}</span><h3>${r.title}</h3>${r.text.map((t) => `<p>${t}</p>`).join('')}${r.preset ? '<button class="btn primary" id="loadreal">Load this example into the simulation</button>' : ''}`;
      if (r.preset) document.getElementById('loadreal').addEventListener('click', () => { CHP.setParams(r.preset); });
    } else if (tab === 'predict') {
      const q = m.predict;
      pane.innerHTML = `<p><b>Predict first, then test it.</b> ${q.q}</p><div class="opts">${q.options.map((o, i) => `<button class="opt" data-o="${i}">${o}</button>`).join('')}</div><div id="pfb"></div>`;
      pane.querySelectorAll('[data-o]').forEach((b) => b.addEventListener('click', () => {
        const i = +b.dataset.o, ok = i === q.answer;
        pane.querySelectorAll('[data-o]').forEach((x) => { x.disabled = true; if (+x.dataset.o === q.answer) x.classList.add('right'); });
        if (!ok) b.classList.add('wrong');
        document.getElementById('pfb').innerHTML = `<div class="feedback ${ok ? 'ok' : 'no'}"><b>${ok ? 'Correct.' : 'Not quite.'}</b> ${q.why}<br><br>Now move the sliders and check it in the simulation.</div><button class="btn" id="pagain" style="margin-top:10px">Try again</button>`;
        document.getElementById('pagain').addEventListener('click', () => renderTab('predict'));
      }));
    } else {
      newPractice(pane, 1);
    }
  }


  /* ---------- Understand tab ---------- */
  function renderWhy(pane) {
    const { m } = cur, L = CHP.LEARN[m.id];
    pane.innerHTML = `
      <div class="why-grid">
        <div class="why-card big"><span class="why-k">Why this formula?</span><p>${L.why}</p><div class="why-analogy"><b>Picture it</b><p>${L.analogy}</p></div></div>
        <div class="why-card"><span class="why-k">How to use it</span><ol class="why-steps">${L.steps.map((x) => `<li>${x}</li>`).join('')}</ol></div>
        <div class="why-card warn"><span class="why-k">Common mistakes</span><ul>${L.mistakes.map((x) => `<li>${x}</li>`).join('')}</ul></div>
      </div>
      <h3 class="why-h">Where it was used successfully</h3>
      <div class="used-grid">${L.used.map(([t, x], i) => `<article class="used"><span class="used-n">${i + 1}</span><b>${t}</b><p>${x}</p></article>`).join('')}</div>
      <div class="why-next"><button class="btn primary" id="gotoreal">See 3 real-life examples →</button></div>`;
    document.getElementById('gotoreal').addEventListener('click', () => { const b = app.querySelector('[data-tab="real"]'); if (b) b.click(); });
  }

  /* ---------- rich, detailed wording for each illustrated example ---------- */
  const lc1 = (t) => (t ? t.charAt(0).toLowerCase() + t.slice(1) : t);
  const noDot = (t) => String(t || '').trim().replace(/[.\s]+$/, '');
  const esc = (t) => String(t).replace(/</g, '&lt;');
  function richEx(e, i, L, m) {
    const place = e.place || 'Rwanda', title = e.title || m.title;
    const openers = [
      `Setting: <b>${esc(place)}</b> — a scene you could meet any day.`,
      `Let us step into the setting: <b>${esc(place)}</b>.`,
      `Our setting is <b>${esc(place)}</b>, and something worth measuring is happening.`,
    ];
    const given = (e.given || []).filter((g) => g && g[0]);
    const facts = given.map(([k, v]) => `the <b>${esc(lc1(k))}</b> is <b>${esc(v)}</b>`);
    const factLine = facts.length === 0 ? '' : facts.length === 1 ? `We know that ${facts[0]}.` : `We know that ${facts.slice(0, -1).join(', ')} and ${facts[facts.length - 1]}.`;
    const used = L && L.used && L.used.length ? L.used[i % L.used.length] : null;
    const why = L && L.why ? noDot(L.why) : '';
    const label = lc1(e.label || 'answer');
    const top = `
      <p><b>The situation.</b> ${openers[i % 3]} In short: <i>${esc(noDot(e.text))}</i>. This example, <i>${esc(title)}</i>, shows <b>${esc(m.title)}</b> at work outside the classroom.</p>
      ${factLine ? `<p><b>The numbers.</b> ${factLine} Everything else follows from the formula — no special equipment is needed, only careful thinking.</p>` : ''}
      ${why ? `<p><b>Why it matters here.</b> ${esc(why)}. Getting the ${esc(label)} right helps people plan, stay safe and avoid waste.</p>` : ''}
      <p><b>Your task.</b> Before you press “Show the answer”, estimate the ${esc(label)} in your head. Is it big or small? Then work it out step by step and compare.</p>`;
    const ans = typeof e.answer === 'number' ? fmtAns(e.answer, e.unit) + (e.unit ? ' ' + e.unit : '') : '';
    const first = given[0] ? lc1(given[0][0]) : '';
    const after = `<div class="exmeaning" id="exmeaning" hidden>
      ${ans ? `<p><b>What the answer tells us.</b> The ${esc(label)} comes out at <b>${esc(ans)}</b>. In a real setting like this, that number is not just maths: it is the figure someone would use to make a real decision about ${esc(lc1(title))}.</p>` : ''}
      ${used ? `<p><b>Where you see this in real life.</b> <b>${esc(used[0])}:</b> ${esc(noDot(used[1]))}.</p>` : ''}
      ${first ? `<p><b>Think further.</b> What would happen to the ${esc(label)} if the ${esc(first)} were twice as large? Or half as large? Load similar numbers into the simulation, move the slider and watch the result change — then explain the pattern in your own words to a classmate.</p>` : ''}
    </div>`;
    return { top, after };
  }
  /* ---------- Real life tab: 3 illustrated examples, infographic and real-life problems ---------- */
  const fmtAns = (x, unit) => (unit === 'RWF' ? U.money(x) : U.fmt(x, 4));
  function renderStory(pane) {
    const { m } = cur, r = m.real, S = CHP.STORIES[m.id], L = (CHP.LEARN || {})[m.id];
    const exs = (S ? [{ kind: 'story', place: r.place, title: r.title, text: r.text, preset: r.preset }] : []).concat(L ? L.ex.map((e) => Object.assign({ kind: 'scene' }, e)) : []);
    pane.innerHTML = `
      ${exs.length > 1 ? `<div class="exnav" role="tablist" aria-label="Real-life examples">${exs.map((e, i) => `<button class="exchip" role="tab" data-ex="${i}" aria-selected="${i === 0}"><span>Example ${i + 1}</span><b>${e.title}</b><small>${e.place}</small></button>`).join('')}</div>` : ''}
      <div class="exbody">
        <div class="excol">
          <div class="story"><canvas id="storycv" role="img" aria-label="Animated illustration of the real-life example"></canvas></div>
          <div class="rlbtns" id="rlbtns"></div>
        </div>
        <div class="excol">
          <span class="place" id="explace"></span><h3 id="extitle"></h3>
          <div class="rltext" id="extext"></div>
          <div id="rlq"></div>
          <div class="info3" id="info3"></div>
          <div id="exmore"></div>
        </div>
      </div>`;
    const cv = document.getElementById('storycv');
    cur.story = { S, cv, ctx: cv.getContext('2d'), v: S ? S.ex : null, t0: cur.t, n: 0, exs };
    sizeStory();
    const pick = (i) => {
      pane.querySelectorAll('[data-ex]').forEach((b) => b.setAttribute('aria-selected', +b.dataset.ex === i));
      const e = exs[i], st = cur.story; st.idx = i; st.kind = e.kind; st.scene = e.scene; st.t0 = cur.t;
      document.getElementById('explace').textContent = e.place;
      document.getElementById('extitle').textContent = e.title;
      const btns = document.getElementById('rlbtns');
      if (e.kind === 'story') {
        document.getElementById('extext').innerHTML = e.text[0];
        document.getElementById('exmore').innerHTML = e.text.length > 1 ? `<details class="more"><summary>Read more</summary>${e.text.slice(1).map((x) => `<p>${x}</p>`).join('')}</details>` : '';
        btns.innerHTML = `<button class="btn primary" id="rlp">Try a real-life problem</button><button class="btn" id="rlex" hidden>Back to the example</button>${e.preset ? '<button class="btn" id="loadreal">Load into the simulation</button>' : ''}`;
        document.getElementById('rlp').addEventListener('click', () => { st.n++; showStory(S.rand(), true); });
        document.getElementById('rlex').addEventListener('click', () => showStory(S.ex, false));
        if (e.preset) document.getElementById('loadreal').addEventListener('click', () => CHP.setParams(e.preset));
        showStory(S.ex, false);
      } else {
        const R = richEx(e, i, L, m);
        document.getElementById('extext').innerHTML = R.top;
        document.getElementById('exmore').innerHTML = R.after;
        btns.innerHTML = `<button class="btn" id="rlreveal">Show the answer</button>`;
        const F = { given: e.given, formula: e.formula, label: e.label, answer: e.answer, unit: e.unit, steps: e.steps, q: 'Work it out from the cartoon and the “What we know” card, then check your answer.', tol: 0.02, abs: 0.005 };
        showFacts(F, true, 'Check yourself');
        document.getElementById('rlreveal').addEventListener('click', () => { document.getElementById('rlsolbox').hidden = false; st.paint(true); const em = document.getElementById('exmeaning'); if (em) em.hidden = false; });
      }
    };
    pane.querySelectorAll('[data-ex]').forEach((b) => b.addEventListener('click', () => pick(+b.dataset.ex)));
    pick(0);
  }
  function showStory(v, practice) {
    const st = cur.story;
    st.v = v; st.t0 = cur.t; st.kind = 'story';
    document.getElementById('rlex').hidden = !practice;
    document.getElementById('rlp').textContent = practice ? 'New real-life problem' : 'Try a real-life problem';
    showFacts(st.S.facts(v), practice, 'Real-life problem ' + st.n + ' · new numbers every time');
  }
  function showFacts(F, practice, qlabel) {
    const st = cur.story;
    const info = (answerShown) => `
      <div class="info"><span class="n">1</span><b>What we know</b><ul>${F.given.map(([k, val]) => `<li><span>${k}</span><strong>${val}</strong></li>`).join('')}</ul></div>
      <div class="info"><span class="n">2</span><b>Use the formula</b>${answerShown || st.hint ? `<code>${F.formula}</code>` : '<button class="btn hintb" id="rlhint" type="button">Show a hint</button>'}</div>
      <div class="info ans"><span class="n">3</span><b>${F.label}</b><big>${answerShown ? fmtAns(F.answer, F.unit) + ' <small>' + (F.unit || '') + '</small>' : '?'}</big></div>`;
    st.hint = false;
    const paint = (shown) => { document.getElementById('info3').innerHTML = info(shown); const hb = document.getElementById('rlhint'); if (hb) hb.addEventListener('click', () => { st.hint = true; paint(false); }); };
    st.paint = paint;
    paint(!practice);
    const q = document.getElementById('rlq');
    if (!practice) { q.innerHTML = ''; return; }
    q.innerHTML = `<div class="rlbox"><div class="qnum">${qlabel}</div><p>${F.q}</p>
      <form class="answer-row" id="rlform"><input id="rlans" inputmode="decimal" autocomplete="off" placeholder="Your answer" aria-label="Your answer"><span>${F.unit || ''}</span><button class="btn primary" type="submit">Check</button></form>
      <div id="rlfb"></div><button class="btn" id="rlsol" type="button">Show worked solution</button>
      <div class="solution" id="rlsolbox" hidden>${F.steps.map((s) => `<div>${s}</div>`).join('')}</div></div>`;
    document.getElementById('rlform').addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = document.getElementById('rlans').value.replace(/,/g, '').trim(), val = parseFloat(raw), fb = document.getElementById('rlfb');
      if (!raw || isNaN(val)) { fb.innerHTML = '<div class="feedback no">Type a number, for example 12.5</div>'; return; }
      const tol = F.tol == null ? 0.02 : F.tol, ok = Math.abs(val - F.answer) <= Math.max(Math.abs(F.answer) * tol, F.abs || 0.0005);
      if (CHP.onDone) CHP.onDone(cur.m.id, ok); if (ok) { done[cur.m.id] = true; store.set('done', done); paint(true); }
      fb.innerHTML = ok ? `<div class="feedback ok"><b>Correct.</b> ${F.label}: ${fmtAns(F.answer, F.unit)} ${F.unit || ''}.</div>` : '<div class="feedback no"><b>Not yet.</b> Look at the cartoon and the “What we know” card, then try again or open the worked solution.</div>';
    });
    document.getElementById('rlsol').addEventListener('click', () => { document.getElementById('rlsolbox').hidden = false; });
  }
  function sizeStory() {
    const st = cur && cur.story; if (!st) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2), rr = st.cv.getBoundingClientRect();
    st.W = rr.width; st.H = rr.height; st.cv.width = Math.round(rr.width * dpr); st.cv.height = Math.round(rr.height * dpr);
    st.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', sizeStory);
  function drawStory() {
    const st = cur.story;
    if (!st || !st.cv.isConnected || !st.W) return;
    st.ctx.clearRect(0, 0, st.W, st.H);
    st.ctx.save();
    if (st.kind === 'scene') CHP.toon.compose(st.ctx, st.W, st.H, st.scene, cur.t - st.t0);
    else st.S.draw(st.ctx, st.W, st.H, st.v, cur.t - st.t0);
    if (st.kind !== 'scene' && CHP.toon.ambient) CHP.toon.ambient(st.ctx, st.W, st.H, 'plain', cur.t - st.t0, st.H * 0.8, st.H / 250);
    st.ctx.restore();
  }

  function newPractice(pane, n) {
    const { m } = cur;
    const adv = cur.pmode === 'adv' && CHP.advancedQuestion;
    const q = (adv && CHP.advancedQuestion(m)) || m.practice();
    pane.innerHTML = `${CHP.advancedQuestion ? `<div class="pmode" role="group" aria-label="Question level"><button class="pmbtn" data-pm="std" aria-pressed="${!adv}">Standard</button><button class="pmbtn" data-pm="adv" aria-pressed="${!!adv}">★ Advanced real-life</button></div>` : ''}<div class="qnum">Question ${n} · ${adv ? 'advanced challenge: several steps or working backwards' : 'new numbers every time'}</div><p>${q.q}</p>
      <form class="answer-row" id="pform"><input id="pans" inputmode="decimal" autocomplete="off" placeholder="Your answer" aria-label="Your answer"><span>${q.unit || ''}</span><button class="btn primary" type="submit">Check</button></form>
      <div id="pfb2"></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn" id="psol">Show worked solution</button><button class="btn" id="pnext">New question</button></div>
      <div class="solution" id="psolbox" hidden>${q.solution.map((s) => `<div>${s}</div>`).join('')}</div>`;
    document.getElementById('pform').addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = document.getElementById('pans').value.replace(/,/g, '').trim();
      const v = parseFloat(raw);
      const fb = document.getElementById('pfb2');
      if (!raw || isNaN(v)) { fb.innerHTML = '<div class="feedback no">Type a number, for example 12.5</div>'; return; }
      const tol = q.tol == null ? 0.02 : q.tol;
      const ok = Math.abs(v - q.answer) <= Math.max(Math.abs(q.answer) * tol, q.abs || 0);
      if (CHP.onDone) CHP.onDone(m.id, ok); if (CHP.ai) CHP.ai.noteAttempt(m.id, ok); if (ok) { done[m.id] = true; store.set('done', done); }
      const hint = !ok && CHP.ai ? CHP.ai.diagnose(v, q) : '';
      fb.innerHTML = ok
        ? `<div class="feedback ok"><b>Correct.</b> The answer is ${U.fmt(q.answer, 4)} ${q.unit || ''}. You can try another question to keep practising.</div>`
        : `<div class="feedback no"><b>Not yet.</b> ${hint ? '🔎 ' + hint : 'Check your steps and try again, or open the worked solution.'}${q.tip ? ' Tip: ' + q.tip : ''}</div>`;
    });
    document.getElementById('psol').addEventListener('click', () => { document.getElementById('psolbox').hidden = false; });
    pane.querySelectorAll('[data-pm]').forEach((b) => b.addEventListener('click', () => { cur.pmode = b.dataset.pm; newPractice(pane, 1); }));
    document.getElementById('pnext').addEventListener('click', () => newPractice(pane, n + 1));
  }

  function togglePresent() {
    document.body.classList.toggle('present');
    const el = document.documentElement;
    try {
      if (document.body.classList.contains('present')) { if (el.requestFullscreen) el.requestFullscreen().catch(() => {}); }
      else if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
    } catch (e) { /* fullscreen not available */ }
    setTimeout(sizeCanvas, 60);
  }
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) { document.body.classList.remove('present'); setTimeout(sizeCanvas, 60); } });

  /* ---------- canvas + loop ---------- */
  function sizeCanvas() {
    if (!cur) return;
    const cv = cur.cv, dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = cv.getBoundingClientRect();
    cur.W = r.width; cur.H = r.height;
    cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
    cur.ctx = cv.getContext('2d');
    cur.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (cur.r3) cur.r3.renderer.setSize(r.width, r.height, false), (cur.r3.camera.aspect = r.width / Math.max(1, r.height)), cur.r3.camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', sizeCanvas);
  let frameCount = 0;
  function frame(ts) {
    if (!cur) return;
    const dt = cur.last ? Math.min(0.05, (ts - cur.last) / 1000) : 0;
    cur.last = ts;
    if (cur.playing) cur.t += dt;
    if (++frameCount % 30 === 0) readColors(document.getElementById('mod'));
    const { ctx, W, H } = cur;
    if (cur.story) drawStory();
    if (cur.mode === '3d' && cur.r3) render3d(cur.playing ? dt : 0);
    else if (ctx && W > 0) {
      ctx.clearRect(0, 0, W, H);
      cur.m.draw(ctx, W, H, cur.p, cur.st, cur.t, cur.playing ? dt : 0, C);
      liveCheck(ctx, W, H);
    }
    cur.raf = requestAnimationFrame(frame);
  }
  /* If a simulation draws a still picture, add gentle motion so every formula feels alive */
  function liveCheck(ctx, W, H) {
    const lc = cur.live || (cur.live = { n: 0, same: 0, h: null, on: false });
    if (!lc.on && lc.n < 6 && frameCount % 20 === 0) {
      lc.n++;
      try { const d = ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height).data; let h = 0; for (let i = 0; i < d.length; i += 211) h = (h * 31 + d[i]) | 0; if (h === lc.h) lc.same++; lc.h = h; if (lc.same >= 2) lc.on = true; } catch (e) { lc.n = 99; }
    }
    if (!lc.on || !cur.playing) return;
    const t = cur.t, s = Math.max(0.6, H / 300);
    ctx.save();
    const x = ((t * 0.18) % 1.4 - 0.2) * W;
    const g = ctx.createLinearGradient(x - 60 * s, 0, x + 60 * s, 0);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(x - 60 * s, 0, 120 * s, H);
    for (let i = 0; i < 10; i++) { const r = U.seeded(i + 91); const ph = (t * (0.04 + r() * 0.05) + r()) % 1; U.dot(ctx, r() * W + Math.sin(t + i) * 5, H * (1 - ph), (1.3 + r() * 1.6) * s, `rgba(37,99,235,${0.28 * (1 - ph)})`); }
    const pr = 0.5 + 0.5 * Math.sin(t * 3);
    U.dot(ctx, W - 16 * s, 16 * s, (4 + pr * 2) * s, `rgba(16,185,129,${0.5 + pr * 0.4})`);
    ctx.restore();
  }
  function stop() { if (cur) { cancelAnimationFrame(cur.raf); dispose3d(); } cur = null; }


  /* ---------- 3D real-life view (Three.js, loaded only when needed) ---------- */
  let threeLoading = null;
  function ensureThree() {
    if (window.THREE) return Promise.resolve();
    if (threeLoading) return threeLoading;
    const load = (src) => new Promise((ok, fail) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = fail; document.head.appendChild(s); });
    threeLoading = load(CHP.THREE_SRC || 'three.min.js').catch(() => load('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'));
    return threeLoading;
  }
  function setMode(mode) {
    if (!cur) return;
    const wrap = document.getElementById('v3wrap');
    document.getElementById('v2d').setAttribute('aria-pressed', mode === '2d');
    document.getElementById('v3d').setAttribute('aria-pressed', mode === '3d');
    store.set('view', mode);
    if (mode === '2d') { cur.mode = '2d'; wrap.hidden = true; cur.cv.style.visibility = ''; return; }
    wrap.hidden = false; cur.cv.style.visibility = 'hidden';
    if (cur.r3) { cur.mode = '3d'; return; }
    wrap.innerHTML = '<p class="v3msg">Loading the 3D scene…</p>';
    const ctxAtStart = cur;
    ensureThree().then(() => { if (cur === ctxAtStart && document.getElementById('v3d').getAttribute('aria-pressed') === 'true') { init3d(); cur.mode = '3d'; } })
      .catch(() => { wrap.innerHTML = '<p class="v3msg">The 3D engine could not load. Check the internet connection, or use the 2D lab.</p>'; });
  }
  function init3d() {
    const T = window.THREE, sc = CHP.scene3d(cur.m), wrap = document.getElementById('v3wrap');
    let renderer;
    try { renderer = new T.WebGLRenderer({ antialias: true }); } catch (e) { wrap.innerHTML = '<p class="v3msg">This device cannot show 3D graphics. The 2D lab still works.</p>'; return; }
    wrap.innerHTML = '';
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
    wrap.appendChild(renderer.domElement);
    const hint = document.createElement('div'); hint.className = 'v3hint'; hint.textContent = 'Drag to look around · scroll or pinch to zoom';
    wrap.appendChild(hint);
    const scene = new T.Scene(), camera = new T.PerspectiveCamera(sc.fov || 45, 1, 0.1, 3000);
    readColors(document.getElementById('mod'));
    const st3 = {};
    CHP.three.env(scene, C, sc.env || {});
    sc.setup({ T, scene, camera, C, H: CHP.three }, cur.p, st3);
    const [cx, cy, cz] = sc.camera, [tx, ty, tz] = sc.target || [0, 0, 0];
    const dx = cx - tx, dy = cy - ty, dz = cz - tz, r = Math.hypot(dx, dy, dz);
    const orbit = { target: new T.Vector3(tx, ty, tz), goal: new T.Vector3(tx, ty, tz), r, theta: Math.atan2(dz, dx), phi: Math.acos(dy / r), minR: r * 0.25, maxR: r * 3 };
    cur.r3 = { renderer, scene, camera, sc, st3, orbit, t: 0 };
    // orbit controls
    const el = renderer.domElement; let drag = null; const pts = new Map();
    el.addEventListener('pointerdown', (e) => { el.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); drag = [e.clientX, e.clientY]; hint.style.opacity = 0; });
    el.addEventListener('pointermove', (e) => {
      if (!pts.has(e.pointerId)) return;
      const prev = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size === 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (drag.pinch) orbit.r = U.clamp(orbit.r * (drag.pinch / d), orbit.minR, orbit.maxR); drag.pinch = d; return; }
      orbit.theta += (e.clientX - prev[0]) * 0.008; orbit.phi = U.clamp(orbit.phi - (e.clientY - prev[1]) * 0.006, 0.12, 1.5);
    });
    const up = (e) => { pts.delete(e.pointerId); if (pts.size < 2 && drag) drag.pinch = 0; };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('wheel', (e) => { e.preventDefault(); orbit.r = U.clamp(orbit.r * (e.deltaY > 0 ? 1.1 : 0.9), orbit.minR, orbit.maxR); }, { passive: false });
    sizeCanvas();
  }
  function render3d(dt) {
    const R = cur.r3, o = R.orbit;
    R.t += dt;
    if (frameCount % 30 === 0 && R.scene.background) { R.scene.background.set(C.paper); if (R.scene.fog) R.scene.fog.color.set(C.paper); }
    const follow = R.sc.update({ T: window.THREE, scene: R.scene, camera: R.camera, C, H: CHP.three }, cur.p, R.st3, R.t, dt);
    if (follow) o.goal.set(follow[0], follow[1], follow[2]);
    o.target.lerp(o.goal, Math.min(1, dt * 3 || 0.05));
    R.camera.position.set(o.target.x + o.r * Math.sin(o.phi) * Math.cos(o.theta), o.target.y + o.r * Math.cos(o.phi), o.target.z + o.r * Math.sin(o.phi) * Math.sin(o.theta));
    R.camera.lookAt(o.target);
    R.renderer.render(R.scene, R.camera);
  }
  function dispose3d() {
    if (!cur || !cur.r3) return;
    const R = cur.r3;
    R.scene.traverse((ob) => { if (ob.geometry) ob.geometry.dispose(); if (ob.material) [].concat(ob.material).forEach((mm) => { if (mm.map) mm.map.dispose(); mm.dispose(); }); });
    R.renderer.dispose(); if (R.renderer.forceContextLoss) R.renderer.forceContextLoss();
    cur.r3 = null;
  }

  /* ---------- theme toggle ---------- */
  CHP.start = function () {
    const tb = document.getElementById('theme');
    if (tb) tb.addEventListener('click', () => {
      const root = document.documentElement;
      const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
      root.dataset.theme = dark ? 'light' : 'dark';
      store.set('theme', root.dataset.theme);
      if (cur) readColors(document.getElementById('mod'));
    });
    const saved = store.get('theme', null);
    if (saved) document.documentElement.dataset.theme = saved;
    document.querySelector('.brand').addEventListener('click', (e) => { e.preventDefault(); go('home'); });
    route();
    if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
      try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) { /* offline cache unavailable here */ }
    }
  };
})();
