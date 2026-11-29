/* CHP learning games: formula race, memory match, target launcher, equation balancer, binary bulbs. */
(function () {
  'use strict';
  const U = CHP.util, K = CHP.toon, f = U.fmt;
  const GAMES = [
    { id: 'race', name: 'Formula race', sub: 'Answer as many real questions as you can in 60 seconds', subj: 'All subjects' },
    { id: 'memory', name: 'Memory match', sub: 'Pair each formula with its name', subj: 'All subjects' },
    { id: 'launch', name: 'Target launcher', sub: 'Choose angle and speed to hit the target', subj: 'Physics' },
    { id: 'balance', name: 'Balance the equation', sub: 'Make atoms equal on both sides', subj: 'Chemistry' },
    { id: 'bulbs', name: 'Binary bulbs', sub: 'Switch on bulbs to make the number', subj: 'Computing' },
  ];
  const best = { get: (k) => { try { return +localStorage.getItem('chp:best:' + k) || 0; } catch (e) { return 0; } }, set: (k, v) => { try { if (v > best.get(k)) localStorage.setItem('chp:best:' + k, v); } catch (e) { /* storage unavailable */ } } };
  let stopFns = [];
  const onStop = (fn) => stopFns.push(fn);
  const stopAll = () => { stopFns.forEach((fn) => { try { fn(); } catch (e) { /* ignore */ } }); stopFns = []; };

  function render(app, which) {
    stopAll();
    const g = which || 'race';
    app.innerHTML = `
      <div class="comp" id="games">
        <div class="wrap crumbs"><button data-home>All formulas</button><span>/</span><span>Games</span></div>
        <div class="wrap mhead"><div><div class="tag">Learn by playing</div><h1>Learning games</h1><p class="inwords">Short visual games built on the same formulas you study. Your best scores are saved on this device.</p></div></div>
        <div class="wrap gamenav" role="tablist">${GAMES.map((x) => `<button class="gamechip" role="tab" data-game="${x.id}" aria-selected="${x.id === g}"><span>${x.subj}</span><b>${x.name}</b><small>${x.sub}</small></button>`).join('')}</div>
        <div class="wrap"><section class="panel gamepanel" id="gamebox"></section></div>
      </div>`;
    app.querySelector('[data-home]').addEventListener('click', () => (location.hash = 'home'));
    app.querySelectorAll('[data-game]').forEach((b) => b.addEventListener('click', () => render(app, b.dataset.game)));
    const box = document.getElementById('gamebox');
    ({ race, memory, launch, balance, bulbs })[g](box);
    CHP.pageStop = stopAll;
  }
  const yearSelect = (id, def) => `<label class="gsel">Class <select id="${id}"><option value="all">All classes</option>${CHP.YEARS.map(([k, n]) => `<option value="${k}" ${k === def ? 'selected' : ''}>${n}</option>`).join('')}</select></label>`;

  /* ---------- 1. Formula race ---------- */
  function race(box) {
    box.innerHTML = `<div class="ghead"><div><h2>Formula race</h2><p>Every correct answer moves your moto forward. Wrong answers cost 3 seconds. Questions come from the practice bank.</p></div><div class="gctrl">${yearSelect('ry', 'all')}<button class="btn primary" id="rstart">Start the race</button></div></div>
      <div class="racetrack"><canvas id="racecv" aria-label="Race track"></canvas></div>
      <div class="racebar"><span>Time <b id="rtime">60</b> s</span><span>Score <b id="rscore">0</b></span><span>Streak <b id="rstreak">0</b></span><span>Best <b id="rbest">${best.get('race')}</b></span></div>
      <div id="rq" class="rq"><p class="muted-p">Choose a class and press Start.</p></div>`;
    const cv = document.getElementById('racecv'), ctx = cv.getContext('2d'); let W = 0, H = 0;
    const size = () => { const dpr = Math.min(devicePixelRatio || 1, 2), r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); window.addEventListener('resize', size); onStop(() => window.removeEventListener('resize', size));
    let st = { on: false, time: 60, score: 0, streak: 0, pos: 0, q: null, flash: 0 }, raf, last = 0, tt = 0;
    const loop = (ts) => {
      const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; last = ts; tt += dt;
      if (st.on) { st.time -= dt; if (st.time <= 0) end(); document.getElementById('rtime').textContent = Math.max(0, Math.ceil(st.time)); }
      st.flash = Math.max(0, st.flash - dt);
      const gy = K.bg(ctx, W, H, { gy: 0.62 }); ctx.fillStyle = '#4b5563'; ctx.fillRect(0, gy + 6, W, 26);
      for (let x = (-tt * (st.on ? 60 : 0)) % 30; x < W; x += 30) U.line(ctx, [[x, gy + 19], [x + 14, gy + 19]], '#f9fafb', 2);
      const fx = W - 40; U.line(ctx, [[fx, gy - 30], [fx, gy + 32]], '#1f2937', 3); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { ctx.fillStyle = (i + j) % 2 ? '#111827' : '#ffffff'; ctx.fillRect(fx + j * 8, gy - 30 + i * 8, 8, 8); }
      const mx = 40 + Math.min(1, st.pos / 20) * (W - 110);
      K.moto(ctx, mx, gy + 28, 1, '#dc2626', st.on ? tt : 0);
      if (st.flash > 0) K.pill(ctx, st.lastOk ? '+1  correct!' : '−3 s', mx, gy - 60, { bg: st.lastOk ? '#dcfce7' : '#fee2e2' });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop); onStop(() => cancelAnimationFrame(raf));
    const pool = () => { const y = document.getElementById('ry').value; return CHP.modules.filter((m) => y === 'all' || m.year === y); };
    const nextQ = () => {
      const ms = pool(), m = ms[Math.floor(Math.random() * ms.length)], q = m.practice(); st.q = q;
      document.getElementById('rq').innerHTML = `<div class="qnum">${m.title} · ${m.year}</div><p>${q.q}</p><form class="answer-row" id="rform"><input id="rans" inputmode="decimal" autocomplete="off" placeholder="Your answer" aria-label="Your answer"><span>${q.unit || ''}</span><button class="btn primary" type="submit">Go</button><button class="btn" type="button" id="rskip">Skip</button></form>`;
      const inp = document.getElementById('rans'); inp.focus();
      document.getElementById('rform').addEventListener('submit', (e) => { e.preventDefault(); check(inp.value); });
      document.getElementById('rskip').addEventListener('click', () => { st.streak = 0; upd(); nextQ(); });
    };
    const check = (raw) => {
      if (!st.on) return; const v = parseFloat(String(raw).replace(/,/g, '')); if (isNaN(v)) return;
      const q = st.q, tol = q.tol == null ? 0.02 : q.tol, ok = Math.abs(v - q.answer) <= Math.max(Math.abs(q.answer) * tol, q.abs || 0.0005);
      st.lastOk = ok; st.flash = 0.8;
      if (ok) { st.score++; st.streak++; st.pos++; if (st.streak % 3 === 0) st.time += 2; } else { st.streak = 0; st.time -= 3; }
      upd(); nextQ();
    };
    const upd = () => { document.getElementById('rscore').textContent = st.score; document.getElementById('rstreak').textContent = st.streak; };
    const end = () => { st.on = false; best.set('race', st.score); document.getElementById('rbest').textContent = best.get('race'); document.getElementById('rq').innerHTML = `<div class="feedback ok"><b>Time! You scored ${st.score}.</b> ${st.score >= best.get('race') ? 'That is your best score on this device.' : 'Your best is ' + best.get('race') + '.'} Every 3 correct in a row gave you 2 extra seconds.</div>`; };
    document.getElementById('rstart').addEventListener('click', () => { st = { on: true, time: 60, score: 0, streak: 0, pos: 0, q: null, flash: 0 }; upd(); nextQ(); });
  }

  /* ---------- 2. Memory match ---------- */
  function memory(box) {
    box.innerHTML = `<div class="ghead"><div><h2>Memory match</h2><p>Turn over two cards. If the formula matches its name, they stay face up. Find all 6 pairs in as few moves as you can.</p></div><div class="gctrl">${yearSelect('my', 'S3')}<button class="btn primary" id="mnew">New game</button></div></div>
      <div class="racebar"><span>Moves <b id="mmoves">0</b></span><span>Pairs <b id="mpairs">0</b> / 6</span><span>Best (fewest moves) <b id="mbest">${best.get('memoryInv') ? 100 - best.get('memoryInv') : '—'}</b></span></div>
      <div class="memgrid" id="memgrid"></div><div id="mmsg"></div>`;
    const start = () => {
      const y = document.getElementById('my').value; let ms = CHP.modules.filter((m) => y === 'all' || m.year === y);
      ms = ms.sort(() => Math.random() - 0.5).slice(0, 6);
      while (ms.length < 6) { const extra = CHP.modules[Math.floor(Math.random() * CHP.modules.length)]; if (!ms.includes(extra)) ms.push(extra); }
      const cards = ms.flatMap((m) => [{ id: m.id, html: `<div class="fx">${m.formula}</div>`, k: 'f' }, { id: m.id, html: `<b>${m.title}</b><small>${m.year} · ${CHP.SUBJECTS[m.subject].name}</small>`, k: 't' }]).sort(() => Math.random() - 0.5);
      let open = [], moves = 0, pairs = 0, lock = false;
      const grid = document.getElementById('memgrid');
      grid.innerHTML = cards.map((c, i) => `<button class="mcard ${CHP.SUBJECTS[CHP.modules.find((m) => m.id === c.id).subject].cls}" data-i="${i}" aria-label="Card ${i + 1}"><span class="mback">CHP</span><span class="mface ${c.k}">${c.html}</span></button>`).join('');
      document.getElementById('mmoves').textContent = 0; document.getElementById('mpairs').textContent = 0; document.getElementById('mmsg').innerHTML = '';
      grid.querySelectorAll('.mcard').forEach((el) => el.addEventListener('click', () => {
        const i = +el.dataset.i; if (lock || el.classList.contains('up')) return;
        el.classList.add('up'); open.push(i);
        if (open.length === 2) {
          moves++; document.getElementById('mmoves').textContent = moves;
          const [a, b] = open, A = cards[a], B2 = cards[b];
          if (A.id === B2.id && A.k !== B2.k) { pairs++; document.getElementById('mpairs').textContent = pairs; grid.querySelectorAll(`[data-i="${a}"],[data-i="${b}"]`).forEach((x) => x.classList.add('matched')); open = [];
            if (pairs === 6) { best.set('memoryInv', 100 - moves); document.getElementById('mbest').textContent = 100 - best.get('memoryInv'); document.getElementById('mmsg').innerHTML = `<div class="feedback ok"><b>All pairs found in ${moves} moves!</b> Open any of these formulas from the list to explore them.</div>`; }
          } else { lock = true; setTimeout(() => { grid.querySelectorAll(`[data-i="${a}"],[data-i="${b}"]`).forEach((x) => x.classList.remove('up')); open = []; lock = false; }, 900); }
        }
      }));
    };
    document.getElementById('mnew').addEventListener('click', start); start();
  }

  /* ---------- 3. Target launcher ---------- */
  function launch(box) {
    box.innerHTML = `<div class="ghead"><div><h2>Target launcher</h2><p>Set the launch angle and speed, then fire. Land within 3 m of the flag to reach the next level. Use R = v² sin 2θ ÷ g to plan your shot.</p></div><div class="gctrl"><span class="racebar inline">Level <b id="llevel">1</b> · Shots <b id="lshots">0</b> · Best level <b id="lbest">${best.get('launch') || 1}</b></span></div></div>
      <div class="launchwrap"><canvas id="launchcv" aria-label="Launcher field"></canvas></div>
      <div class="controls lctrl">
        <div class="ctrl"><label for="lang"><span><span class="sym">θ</span>Angle</span><output id="oang">45°</output></label><input type="range" id="lang" min="10" max="80" value="45"></div>
        <div class="ctrl"><label for="lspd"><span><span class="sym">v</span>Speed</span><output id="ospd">20 m/s</output></label><input type="range" id="lspd" min="5" max="35" step="0.5" value="20"></div>
        <div class="lbtns"><button class="btn primary" id="lfire">Fire!</button><button class="btn" id="lhint">Show my predicted range</button></div>
      </div><div id="lmsg"></div>`;
    const cv = document.getElementById('launchcv'), ctx = cv.getContext('2d'); let W = 0, H = 0;
    const size = () => { const dpr = Math.min(devicePixelRatio || 1, 2), r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); window.addEventListener('resize', size); onStop(() => window.removeEventListener('resize', size));
    let level = 1, shots = 0, target = 0, wall = 0, ball = null, trail = [], raf, last = 0, tt = 0, showHint = false;
    const g = 9.81, worldW = 110;
    const newLevel = () => { target = 15 + Math.random() * (40 + level * 6); target = Math.min(target, 100); wall = level >= 3 ? 3 + Math.random() * (level * 1.5) : 0; trail = []; ball = null; document.getElementById('llevel').textContent = level; };
    newLevel();
    const ang = document.getElementById('lang'), spd = document.getElementById('lspd');
    const upd = () => { document.getElementById('oang').textContent = ang.value + '°'; document.getElementById('ospd').textContent = spd.value + ' m/s'; };
    ang.addEventListener('input', upd); spd.addEventListener('input', upd);
    document.getElementById('lhint').addEventListener('click', () => { showHint = !showHint; });
    document.getElementById('lfire').addEventListener('click', () => { if (ball) return; shots++; document.getElementById('lshots').textContent = shots; const r = (ang.value * Math.PI) / 180; ball = { t: 0, vx: spd.value * Math.cos(r), vy: spd.value * Math.sin(r) }; trail = []; document.getElementById('lmsg').innerHTML = ''; });
    const loop = (ts) => {
      const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; last = ts; tt += dt;
      const gy = H - 34, sc = (W - 40) / worldW, X = (m) => 20 + m * sc, Y = (m) => gy - m * sc;
      K.bg(ctx, W, H, { gy: (gy) / H, ground: '#4c9a3c' }); K.sun(ctx, W - 40, 34, 14, tt);
      for (let m = 0; m <= worldW; m += 10) { U.line(ctx, [[X(m), gy], [X(m), gy + 6]], '#1f2937', 1); U.text(ctx, m + ' m', X(m), gy + 16, { size: 9, align: 'center', color: '#1f2937' }); }
      // target flag
      U.line(ctx, [[X(target), gy], [X(target), gy - 40]], '#1f2937', 2); K.poly(ctx, [[X(target), gy - 40], [X(target) + 20, gy - 33], [X(target), gy - 26]], '#dc2626');
      ctx.fillStyle = 'rgba(220,38,38,.18)'; ctx.fillRect(X(target - 3), gy - 4, 6 * sc, 4);
      if (wall) { const wx = target * 0.55; K.rr(ctx, X(wx) - 6, Y(wall), 12, wall * sc, 2, '#9ca3af'); }
      // cannon
      const r = (ang.value * Math.PI) / 180; ctx.save(); ctx.translate(X(0) + 6, gy - 8); ctx.rotate(-r); K.rr(ctx, 0, -6, 36, 12, 4, '#374151'); ctx.restore(); K.circle(ctx, X(0) + 6, gy - 6, 10, '#6b7280');
      if (showHint) { const R2 = (spd.value * spd.value * Math.sin(2 * r)) / g; U.line(ctx, [[X(R2), gy - 50], [X(R2), gy]], '#2563eb', 2, [5, 4]); K.pill(ctx, 'R = ' + f(R2, 3) + ' m', X(R2), gy - 60, { size: 10, bg: '#dbeafe' }); }
      if (ball) {
        ball.t += dt * 1.6; const bx = ball.vx * ball.t, by = ball.vy * ball.t - 0.5 * g * ball.t * ball.t; trail.push([X(bx), Y(by)]);
        const wx = target * 0.55, hitWall = wall && Math.abs(bx - wx) < 0.8 && by < wall;
        if (by < 0 || hitWall || bx > worldW) {
          const land = hitWall ? wx : bx, ok = !hitWall && Math.abs(land - target) <= 3;
          document.getElementById('lmsg').innerHTML = ok ? `<div class="feedback ok"><b>Hit! Landed at ${f(land, 3)} m.</b> On to level ${level + 1}.</div>` : `<div class="feedback no"><b>${hitWall ? 'Blocked by the wall.' : 'Landed at ' + f(land, 3) + ' m'}</b> — the flag is at ${f(target, 3)} m. ${hitWall ? 'Try a steeper angle.' : land < target ? 'Try more speed or an angle nearer 45°.' : 'Try less speed.'}</div>`;
          ball = null; if (ok) { level++; best.set('launch', level); document.getElementById('lbest').textContent = best.get('launch'); setTimeout(newLevel, 900); }
        } else K.ball(ctx, X(bx), Y(by), 6);
      }
      if (trail.length > 1) U.line(ctx, trail, 'rgba(255,255,255,.85)', 2, [4, 4]);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop); onStop(() => cancelAnimationFrame(raf));
  }

  /* ---------- 4. Balance the equation ---------- */
  const EQS = [
    { r: [['H₂', { H: 2 }], ['O₂', { O: 2 }]], p: [['H₂O', { H: 2, O: 1 }]], name: 'Making water' },
    { r: [['Mg', { Mg: 1 }], ['O₂', { O: 2 }]], p: [['MgO', { Mg: 1, O: 1 }]], name: 'Burning magnesium' },
    { r: [['Na', { Na: 1 }], ['Cl₂', { Cl: 2 }]], p: [['NaCl', { Na: 1, Cl: 1 }]], name: 'Making table salt' },
    { r: [['N₂', { N: 2 }], ['H₂', { H: 2 }]], p: [['NH₃', { N: 1, H: 3 }]], name: 'Making ammonia for fertiliser' },
    { r: [['CH₄', { C: 1, H: 4 }], ['O₂', { O: 2 }]], p: [['CO₂', { C: 1, O: 2 }], ['H₂O', { H: 2, O: 1 }]], name: 'Burning methane (biogas)' },
    { r: [['Zn', { Zn: 1 }], ['HCl', { H: 1, Cl: 1 }]], p: [['ZnCl₂', { Zn: 1, Cl: 2 }], ['H₂', { H: 2 }]], name: 'Zinc and acid' },
    { r: [['CaCO₃', { Ca: 1, C: 1, O: 3 }], ['HCl', { H: 1, Cl: 1 }]], p: [['CaCl₂', { Ca: 1, Cl: 2 }], ['H₂O', { H: 2, O: 1 }], ['CO₂', { C: 1, O: 2 }]], name: 'Marble and acid' },
    { r: [['Fe', { Fe: 1 }], ['O₂', { O: 2 }]], p: [['Fe₂O₃', { Fe: 2, O: 3 }]], name: 'Iron rusting' },
    { r: [['Al', { Al: 1 }], ['O₂', { O: 2 }]], p: [['Al₂O₃', { Al: 2, O: 3 }]], name: 'Aluminium oxide' },
    { r: [['C₃H₈', { C: 3, H: 8 }], ['O₂', { O: 2 }]], p: [['CO₂', { C: 1, O: 2 }], ['H₂O', { H: 2, O: 1 }]], name: 'Burning cooking gas (propane)' },
    { r: [['C₆H₁₂O₆', { C: 6, H: 12, O: 6 }], ['O₂', { O: 2 }]], p: [['CO₂', { C: 1, O: 2 }], ['H₂O', { H: 2, O: 1 }]], name: 'Respiration' },
  ];
  const ACOL = { H: '#e5e7eb', O: '#ef4444', C: '#374151', N: '#3b82f6', Na: '#a855f7', Cl: '#22c55e', Mg: '#94a3b8', Zn: '#64748b', Ca: '#f59e0b', Fe: '#b45309', Al: '#cbd5e1' };
  function balance(box) {
    let i = 0, solved = 0;
    const show = () => {
      const E = EQS[i], coef = E.r.concat(E.p).map(() => 1);
      box.innerHTML = `<div class="ghead"><div><h2>Balance the equation</h2><p>Atoms are never created or destroyed. Use + and − to set the numbers in front of each formula until every atom bar matches.</p></div><div class="gctrl"><span class="racebar inline">Equation <b>${i + 1}</b> / ${EQS.length} · Solved <b id="bsolved">${solved}</b></span></div></div>
        <div class="eqname">${E.name}</div><div class="equation" id="eqrow"></div><div class="atombars" id="atoms"></div><div id="bmsg"></div>
        <div class="lbtns"><button class="btn" id="bprev">← Previous</button><button class="btn primary" id="bnext">Next equation →</button></div>`;
      const row = document.getElementById('eqrow');
      const paint = () => {
        const all = E.r.concat(E.p);
        row.innerHTML = all.map(([fm], k) => `${k === E.r.length ? '<span class="arrow">→</span>' : k ? '<span class="plus">+</span>' : ''}<span class="term"><span class="stepper"><button data-k="${k}" data-d="1" aria-label="More ${fm}">+</button><b>${coef[k]}</b><button data-k="${k}" data-d="-1" aria-label="Fewer ${fm}">−</button></span><span class="fm">${fm}</span><span class="mols">${Array.from({ length: coef[k] }, () => '<i></i>').join('')}</span></span>`).join('');
        row.querySelectorAll('[data-k]').forEach((b) => b.addEventListener('click', () => { const k = +b.dataset.k; coef[k] = U.clamp(coef[k] + +b.dataset.d, 1, 9); paint(); }));
        const count = (side, off) => { const c = {}; side.forEach(([, at], k) => Object.entries(at).forEach(([el, n]) => (c[el] = (c[el] || 0) + n * coef[k + off]))); return c; };
        const L = count(E.r, 0), Rr = count(E.p, E.r.length), els = [...new Set(Object.keys(L).concat(Object.keys(Rr)))];
        const mx = Math.max(...els.map((e) => Math.max(L[e] || 0, Rr[e] || 0)));
        document.getElementById('atoms').innerHTML = els.map((e) => `<div class="abar ${L[e] === Rr[e] ? 'ok' : ''}"><span class="ael" style="--c:${ACOL[e] || '#9ca3af'}">${e}</span><span class="aside"><i style="width:${((L[e] || 0) / mx) * 100}%"></i><em>${L[e] || 0}</em></span><span class="aeq">${L[e] === Rr[e] ? '=' : '≠'}</span><span class="aside"><i style="width:${((Rr[e] || 0) / mx) * 100}%"></i><em>${Rr[e] || 0}</em></span></div>`).join('');
        const ok = els.every((e) => L[e] === Rr[e]);
        if (ok && !E.solved) { E.solved = true; solved++; document.getElementById('bsolved').textContent = solved; best.set('balance', solved); }
        document.getElementById('bmsg').innerHTML = ok ? `<div class="feedback ok"><b>Balanced!</b> ${E.r.map(([fm], k) => (coef[k] > 1 ? coef[k] : '') + fm).join(' + ')} → ${E.p.map(([fm], k) => (coef[k + E.r.length] > 1 ? coef[k + E.r.length] : '') + fm).join(' + ')}</div>` : '';
      };
      paint();
      document.getElementById('bnext').addEventListener('click', () => { i = (i + 1) % EQS.length; show(); });
      document.getElementById('bprev').addEventListener('click', () => { i = (i - 1 + EQS.length) % EQS.length; show(); });
    };
    show();
  }

  /* ---------- 5. Binary bulbs ---------- */
  function bulbs(box) {
    box.innerHTML = `<div class="ghead"><div><h2>Binary bulbs</h2><p>Switch on the right bulbs to make the target number. Each bulb is worth double the one to its right. Beat the clock to build a streak.</p></div><div class="gctrl"><span class="racebar inline">Streak <b id="bstreak">0</b> · Best <b id="bbest">${best.get('bulbs')}</b></span></div></div>
      <div class="bulbtarget">Make <b id="btarget">0</b><span id="bnow">You have 0</span></div>
      <div class="bulbrow" id="bulbrow"></div><div class="btimer"><i id="btimebar"></i></div><div id="bmsg2"></div>`;
    let target = 0, val = 0, streak = 0, left = 15, raf, last = 0;
    const row = document.getElementById('bulbrow');
    row.innerHTML = [128, 64, 32, 16, 8, 4, 2, 1].map((p, i) => `<button class="bulb" data-b="${7 - i}" aria-pressed="false"><span class="glass"></span><b>${p}</b></button>`).join('');
    const nextT = () => { target = 1 + Math.floor(Math.random() * Math.min(255, 15 + streak * 25)); val = 0; left = 15; row.querySelectorAll('.bulb').forEach((b) => b.setAttribute('aria-pressed', 'false')); document.getElementById('btarget').textContent = target; document.getElementById('bnow').textContent = 'You have 0'; };
    row.querySelectorAll('.bulb').forEach((b) => b.addEventListener('click', () => {
      val ^= 1 << +b.dataset.b; b.setAttribute('aria-pressed', String(!!(val & (1 << +b.dataset.b))));
      document.getElementById('bnow').textContent = 'You have ' + val + ' = ' + (val.toString(2).padStart(8, '0'));
      if (val === target) { streak++; best.set('bulbs', streak); document.getElementById('bstreak').textContent = streak; document.getElementById('bbest').textContent = best.get('bulbs'); document.getElementById('bmsg2').innerHTML = `<div class="feedback ok"><b>${target} = ${target.toString(2)}</b> in binary. Next one is harder!</div>`; setTimeout(nextT, 700); }
    }));
    const loop = (ts) => {
      const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; last = ts; left -= dt;
      const bar = document.getElementById('btimebar'); if (bar) bar.style.width = Math.max(0, (left / 15) * 100) + '%';
      if (left <= 0) { document.getElementById('bmsg2').innerHTML = `<div class="feedback no"><b>Time is up.</b> ${target} in binary is ${target.toString(2).padStart(8, '0')}. Streak reset.</div>`; streak = 0; document.getElementById('bstreak').textContent = 0; nextT(); }
      raf = requestAnimationFrame(loop);
    };
    nextT(); raf = requestAnimationFrame(loop); onStop(() => cancelAnimationFrame(raf));
  }

  CHP.PAGES = CHP.PAGES || {};
  CHP.PAGES.games = { title: 'Learning games', render: (app) => { const w = CHP.gameWanted; CHP.gameWanted = null; render(app, w); } };
})();
