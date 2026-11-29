/* CHP: a game inside every formula page.
   1. Hit the target – move the formula's own sliders until the result matches a target (5 rounds).
   2. Speed round   – 45 seconds of quick questions from this formula's practice bank.
   3. Bonus game    – a link to a related game or the chemistry lab when one exists. */
(function () {
  'use strict';
  const U = CHP.util, K = CHP.toon, f = U.fmt;
  const best = { get: (k) => { try { return +localStorage.getItem('chp:best:' + k) || 0; } catch (e) { return 0; } }, set: (k, v) => { try { if (v > best.get(k)) localStorage.setItem('chp:best:' + k, v); } catch (e) { /* storage unavailable */ } } };

  // related bonus games
  const BONUS = {
    projectile: ['game', 'launch', 'Target launcher', 'Hit targets behind walls by choosing angle and speed.'],
    binary: ['game', 'bulbs', 'Binary bulbs', 'Switch bulbs on and off to make numbers against the clock.'],
    'binary-search': ['game', 'bulbs', 'Binary bulbs', 'Practise binary numbers, the language of computers.'],
    mole: ['game', 'balance', 'Balance the equation', 'Moles only work when the equation is balanced. Try 11 equations.'],
    'percent-yield': ['game', 'balance', 'Balance the equation', 'Balance the equation before working out the yield.'],
    'molar-volume': ['game', 'balance', 'Balance the equation', 'Balance gas equations atom by atom.'],
    'reacting-masses': ['game', 'balance', 'Balance the equation', 'Balanced equations give the mole ratio.'],
    ph: ['lab', '', 'Chemistry lab', 'Neutralise an acid with a base and watch the pH meter and indicators.'],
    concentration: ['lab', '', 'Chemistry lab', 'Mix acids and bases in a virtual beaker.'],
    dilution: ['lab', '', 'Chemistry lab', 'Add water and acids to a beaker and watch the pH change.'],
    titration: ['lab', '', 'Chemistry lab', 'Neutralise acid with sodium hydroxide using an indicator.'],
    'reaction-rate': ['lab', '', 'Chemistry lab', 'Drop metals into acid and watch the bubbles.'],
    'rate-law': ['lab', '', 'Chemistry lab', 'Try the catalyst challenge with hydrogen peroxide.'],
    electrolysis: ['lab', '', 'Chemistry lab', 'Try displacement reactions with copper sulfate.'],
    'cell-emf': ['lab', '', 'Chemistry lab', 'Put zinc or iron into copper sulfate and watch copper appear.'],
    'dissolving-mass': ['lab', '', 'Chemistry lab', 'Mix substances and see what dissolves and what reacts.'],
  };

  function numericIndex(m, samples) {
    const outs = samples.map((p) => { try { return m.live(p, {}).results; } catch (e) { return null; } }).filter(Boolean);
    if (!outs.length) return -1;
    for (let i = 0; i < outs[0].length; i++) {
      const vals = outs.map((r) => r[i] && num(r[i][1])).filter((v) => isFinite(v));
      if (vals.length >= outs.length * 0.8 && Math.max(...vals) - Math.min(...vals) > 1e-12 * (1 + Math.abs(vals[0]))) return i;
    }
    return -1;
  }
  function randParams(m, base) {
    const p = Object.assign({}, base);
    m.params.forEach((pr) => {
      const st = pr.step || (pr.max - pr.min) / 100, n = Math.round((pr.max - pr.min) / st);
      p[pr.id] = +(pr.min + st * Math.floor(Math.random() * (n + 1))).toFixed(10);
    });
    return p;
  }
  // results may be numbers or formatted strings such as "15,000" or "60%"
  const num = (x) => { if (typeof x === 'number') return x; if (typeof x !== 'string') return NaN; const s = x.replace(/[,\s\u202f\u00a0]/g, '').replace(/[%×]$/, ''); if (/^[01]{4,}$/.test(s)) return NaN; return /^-?\d*\.?\d+(e[-+]?\d+)?$/i.test(s) ? parseFloat(s) : NaN; };
  const liveAt = (m, p, i) => { try { return num(m.live(p, {}).results[i][1]); } catch (e) { return NaN; } };
  const decimals = (st) => { const s = String(st); return s.includes('.') ? s.split('.')[1].length : 0; };

  CHP.renderGame = function (pane, cur, mode) {
    const m = cur.m, bonus = BONUS[m.id];
    const tabs = [['target', 'Hit the target', 'Move the sliders until the answer matches'], ['speed', 'Speed round', '45 seconds of quick questions']];
    if (bonus) tabs.push(['bonus', bonus[2], 'A related game']);
    mode = mode || 'target';
    pane.innerHTML = `<div class="pgnav">${tabs.map(([k, a, b]) => `<button class="pgchip" data-pg="${k}" aria-pressed="${k === mode}"><b>${a}</b><small>${b}</small></button>`).join('')}</div><div id="pgbox"></div>`;
    pane.querySelectorAll('[data-pg]').forEach((b) => b.addEventListener('click', () => { CHP.stopGame(); CHP.renderGame(pane, cur, b.dataset.pg); }));
    const box = document.getElementById('pgbox');
    if (mode === 'speed') speed(box, cur);
    else if (mode === 'bonus') bonusCard(box, bonus);
    else target(box, cur, pane);
  };

  /* ---------- 1. Hit the target ---------- */
  function target(box, cur, pane) {
    const m = cur.m, ROUNDS = 5, TIME = 40;
    const samples = Array.from({ length: 24 }, () => randParams(m, cur.p));
    const idx = numericIndex(m, samples);
    if (idx < 0 || !m.params.length) { CHP.renderGame(pane, cur, 'speed'); return; }
    const name = m.live(cur.p, cur.st).results[idx][0], unit = m.live(cur.p, cur.st).results[idx][2] || '';
    const vals = samples.map((p) => liveAt(m, p, idx)).filter(isFinite);
    let lo = Math.min(...vals), hi = Math.max(...vals);
    let round = 0, score = 0, goal = 0, left = TIME, raf = 0, last = 0, won = false, hinted = false, goalP = null;
    const key = 't-' + m.id;
    box.innerHTML = `<div class="tg">
      <div class="tghead"><div><div class="qnum">Round <b id="tgr">1</b> of ${ROUNDS}</div><h3>Make <em>${name}</em> = <span id="tgv" class="tgv">…</span> ${unit}</h3><p class="muted-p">Move the sliders below (or in the simulation). Get within 4 % to score. Faster = more points.</p></div>
        <div class="tgscore"><span>Score <b id="tgs">0</b></span><span>Best <b>${best.get(key)}</b></span></div></div>
      <div class="tgtime"><i id="tgt"></i></div>
      <div class="gauge" aria-hidden="true"><div class="gzone" id="gz"></div><div class="gmark" id="gm"><span id="gmv"></span></div><div class="glo">${cf(lo)}</div><div class="ghi">${cf(hi)}</div></div>
      <div class="tgmsg" id="tgmsg">Get closer…</div>
      <div class="tgsliders">${m.params.map((pr) => `<label><span>${pr.label}${pr.sym ? ' (' + pr.sym + ')' : ''}</span><input type="range" id="g-${pr.id}" min="${pr.min}" max="${pr.max}" step="${pr.step || (pr.max - pr.min) / 100}" value="${cur.p[pr.id]}"><output id="go-${pr.id}"></output></label>`).join('')}</div>
      <div class="tgbtns"><button class="btn" id="tghint">Hint (−30)</button><button class="btn" id="tgskip">Skip round</button></div>
      <div id="tgend"></div></div>`;
    const $ = (id) => document.getElementById(id);
    // log scale when values span a wide positive range, so small targets are not squeezed
    const useLog = () => lo > 0 && hi / lo > 20;
    const pos = (v) => Math.max(0, Math.min(100, useLog() ? ((Math.log(Math.max(v, lo)) - Math.log(lo)) / (Math.log(hi) - Math.log(lo))) * 100 : ((v - lo) / (hi - lo || 1)) * 100));
    const sync = () => m.params.forEach((pr) => { const el = $('g-' + pr.id); if (!el) return; if (+el.value !== cur.p[pr.id]) el.value = cur.p[pr.id]; $('go-' + pr.id).textContent = f(cur.p[pr.id], 4) + (pr.unit ? ' ' + pr.unit : ''); });
    m.params.forEach((pr) => $('g-' + pr.id).addEventListener('input', (e) => CHP.setParams({ [pr.id]: +(+e.target.value).toFixed(decimals(pr.step || 0.01)) })));
    function newRound() {
      round++; won = false; hinted = false; left = TIME;
      if (round > ROUNDS) return finish();
      const now = num(m.live(cur.p, cur.st).results[idx][1]);
      for (let k = 0; k < 30; k++) { goalP = randParams(m, cur.p); goal = liveAt(m, goalP, idx); if (isFinite(goal) && Math.abs(goal - now) > 0.15 * Math.max(Math.abs(goal), (hi - lo) * 0.1)) break; }
      lo = Math.min(lo, goal); hi = Math.max(hi, goal);
      $('tgr').textContent = round; $('tgv').textContent = f(goal, 4);
      const tol = tolOf(goal), zl = pos(goal - tol), zh = pos(goal + tol);
      $('gz').style.left = zl + '%'; $('gz').style.width = Math.max(1.5, zh - zl) + '%';
      $('tgmsg').className = 'tgmsg'; $('tgmsg').textContent = 'Get closer…';
      update(m.live(cur.p, cur.st));
    }
    const tolOf = (g) => Math.max(Math.abs(g) * 0.04, useLog() ? 0 : (hi - lo) * 0.004, 1e-12);
    function update(out) {
      sync();
      const v = num(out.results[idx][1]); if (!isFinite(v)) return;
      $('gm').style.left = pos(v) + '%'; $('gmv').textContent = cf(v);
      if (won || round > ROUNDS) return;
      const d = v - goal, tol = tolOf(goal), msg = $('tgmsg');
      if (Math.abs(d) <= tol) {
        won = true; const pts = Math.round(100 + left * 5 - (hinted ? 30 : 0)); score += pts; $('tgs').textContent = score;
        msg.className = 'tgmsg win'; msg.innerHTML = `<b>On target!</b> +${pts} points. ${name} = ${f(v, 4)} ${unit}.`;
        burst(box); setTimeout(() => { if (box.isConnected) newRound(); }, 1600);
      } else {
        const close = Math.abs(d) < tol * 4;
        msg.className = 'tgmsg' + (close ? ' warm' : '');
        msg.innerHTML = (d > 0 ? '▼ Too high' : '▲ Too low') + (close ? ' — very close!' : '') + ` · now ${f(v, 4)} ${unit}`;
      }
    }
    function finish() {
      cancelAnimationFrame(raf); best.set(key, score);
      const stars = score >= 2000 ? 3 : score >= 1200 ? 2 : score > 0 ? 1 : 0;
      $('tgend').innerHTML = `<div class="feedback ok tgfinal"><div class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div><b>Game over: ${score} points.</b> Best on this device: ${Math.max(score, best.get(key))}.<br><button class="btn primary" id="tgagain" style="margin-top:8px">Play again</button></div>`;
      $('tgmsg').textContent = 'Well played. Look at how each slider changed the answer — that is what the formula says.';
      $('tgagain').addEventListener('click', () => { CHP.stopGame(); CHP.renderGame(pane, cur, 'target'); });
    }
    $('tghint').addEventListener('click', () => {
      if (won || round > ROUNDS) return;
      const v = num(m.live(cur.p, cur.st).results[idx][1]);
      // set the slider that moves the answer most towards the goal to its target value
      let bestId = null, bestErr = Infinity;
      m.params.forEach((pr) => { if (cur.p[pr.id] === goalP[pr.id]) return; const t = Object.assign({}, cur.p, { [pr.id]: goalP[pr.id] }); const e = Math.abs(liveAt(m, t, idx) - goal); if (e < bestErr) { bestErr = e; bestId = pr.id; } });
      if (!bestId) return; hinted = true;
      const pr = m.params.find((q) => q.id === bestId);
      $('tgmsg').innerHTML = `Hint: set <b>${pr.label}</b> to ${f(goalP[bestId], 4)} ${pr.unit || ''}.${Math.abs(v - goal) > 0 ? '' : ''}`;
      CHP.setParams({ [bestId]: goalP[bestId] });
    });
    $('tgskip').addEventListener('click', () => { if (round <= ROUNDS && !won) newRound(); });
    CHP.onRefresh = update;
    const loop = (ts) => {
      const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; last = ts;
      if (!won && round <= ROUNDS) {
        left -= dt; const bar = $('tgt'); if (bar) bar.style.width = Math.max(0, (left / TIME) * 100) + '%';
        if (left <= 0) { won = true; $('tgmsg').className = 'tgmsg'; $('tgmsg').innerHTML = `Time is up. One way: ${m.params.map((pr) => pr.label + ' ' + f(goalP[pr.id], 4)).join(', ')}.`; setTimeout(() => { if (box.isConnected) newRound(); }, 2200); }
      }
      raf = requestAnimationFrame(loop);
    };
    newRound(); raf = requestAnimationFrame(loop);
    CHP.gameStop = () => cancelAnimationFrame(raf);
  }

  /* ---------- 2. Speed round ---------- */
  function speed(box, cur) {
    const m = cur.m, TIME = 45, key = 's-' + m.id;
    box.innerHTML = `<div class="sr"><div class="tghead"><div><h3>Speed round: ${m.title}</h3><p class="muted-p">Each correct answer moves the moto 1 step to the finish (10 steps). A wrong answer costs 5 seconds.</p></div><div class="tgscore"><span>Time <b id="srt">${TIME}</b> s</span><span>Score <b id="srs">0</b></span><span>Best <b>${best.get(key)}</b></span></div></div>
      <canvas id="srcv" class="srcv" aria-label="Race track"></canvas><div id="srq"><button class="btn primary" id="srgo">Start</button></div></div>`;
    const $ = (id) => document.getElementById(id), cv = $('srcv');
    let score = 0, left = TIME, raf = 0, last = 0, running = false, q = null, shown = 0, flash = 0;
    function draw(t) {
      const r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1, W = r.width, H = r.height;
      if (!W) return; if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
      const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      K.bg(ctx, W, H, { gy: 0.62 }); ctx.fillStyle = '#4b5563'; ctx.fillRect(0, H * 0.7, W, H * 0.2);
      for (let x = 0; x < W; x += 30) { ctx.fillStyle = '#f9fafb'; ctx.fillRect(x + ((-t * 60) % 30) * (running ? 1 : 0), H * 0.8 - 1, 14, 2); }
      const fx = W - 40; for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) { ctx.fillStyle = (i + j) % 2 ? '#111' : '#fff'; ctx.fillRect(fx + j * 6, H * 0.7 + i * 6, 6, 6); }
      shown += (Math.min(score, 10) - shown) * 0.12;
      const x = 40 + (fx - 70) * (shown / 10);
      K.moto(ctx, x, H * 0.82, 0.9, flash > 0 ? '#16a34a' : '#dc2626', running ? t : 0);
      if (flash > 0) flash -= 0.02;
    }
    function ask() {
      q = m.practice();
      $('srq').innerHTML = `<p class="srqq">${q.q}</p><form class="answer-row" id="srf"><input id="sra" inputmode="decimal" autocomplete="off" placeholder="Answer" aria-label="Answer"><span>${q.unit || ''}</span><button class="btn primary" type="submit">Go</button><button class="btn" type="button" id="srpass">Pass</button></form><div id="srfb"></div>`;
      const inp = $('sra'); inp.focus({ preventScroll: true });
      $('srpass').addEventListener('click', () => { $('srfb').innerHTML = `<div class="feedback no">Answer: ${f(q.answer, 4)} ${q.unit || ''}</div>`; setTimeout(() => running && ask(), 900); });
      $('srf').addEventListener('submit', (e) => {
        e.preventDefault(); const v = parseFloat(inp.value.replace(/,/g, '')); if (isNaN(v)) return;
        const tol = q.tol == null ? 0.02 : q.tol, ok = Math.abs(v - q.answer) <= Math.max(Math.abs(q.answer) * tol, q.abs || 0);
        if (ok) { score++; flash = 1; $('srs').textContent = score; if (score >= 10) return end(true); ask(); }
        else { left -= 5; $('srfb').innerHTML = `<div class="feedback no">Not quite: ${f(q.answer, 4)} ${q.unit || ''}. −5 s</div>`; setTimeout(() => running && ask(), 1100); }
      });
    }
    function end(fin) {
      running = false; best.set(key, score);
      $('srq').innerHTML = `<div class="feedback ok tgfinal"><div class="stars">${'★'.repeat(fin ? 3 : score >= 6 ? 2 : score >= 3 ? 1 : 0)}${'☆'.repeat(3 - (fin ? 3 : score >= 6 ? 2 : score >= 3 ? 1 : 0))}</div><b>${fin ? 'Finish line! ' + Math.round(left) + ' seconds to spare.' : 'Time is up.'}</b> You answered ${score} correctly. Best: ${Math.max(score, best.get(key))}.<br><button class="btn primary" id="srgo" style="margin-top:8px">Race again</button></div>`;
      $('srgo').addEventListener('click', start);
    }
    function start() { score = 0; left = TIME; shown = 0; running = true; $('srs').textContent = 0; ask(); }
    $('srgo').addEventListener('click', start);
    const loop = (ts) => {
      const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; last = ts;
      if (running) { left -= dt; $('srt').textContent = Math.max(0, Math.ceil(left)); if (left <= 0) end(false); }
      draw(ts / 1000); raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    CHP.gameStop = () => cancelAnimationFrame(raf);
  }

  function bonusCard(box, b) {
    box.innerHTML = `<div class="bonus"><h3>${b[2]}</h3><p>${b[3]}</p><button class="btn primary" id="bgo">Open ${b[2]}</button></div>`;
    document.getElementById('bgo').addEventListener('click', () => { if (b[0] === 'game') { CHP.gameWanted = b[1]; location.hash = 'games'; } else location.hash = 'lab'; });
  }

  function burst(box) {
    const el = document.createElement('div'); el.className = 'confetti';
    for (let i = 0; i < 24; i++) { const s = document.createElement('i'); s.style.setProperty('--x', (Math.random() * 2 - 1) * 160 + 'px'); s.style.setProperty('--y', -(60 + Math.random() * 120) + 'px'); s.style.background = ['#16a34a', '#f59e0b', '#2563eb', '#db2777', '#0ea5e9'][i % 5]; s.style.animationDelay = Math.random() * 0.1 + 's'; el.appendChild(s); }
    box.querySelector('.gauge').appendChild(el); setTimeout(() => el.remove(), 1300);
  }
  function cf(q) {
    const a = Math.abs(q);
    if (q === 0) return '0';
    if (a >= 1e9 || a < 1e-3) return q.toExponential(1).replace('e+', 'e');
    if (a >= 1e6) return +(q / 1e6).toPrecision(3) + 'M';
    if (a >= 1e4) return +(q / 1e3).toPrecision(3) + 'k';
    return String(+q.toPrecision(3));
  }
})();
