/* CHP 🎬 Cartoon: a short animated cartoon for every formula, made for children.
   Keza and Manzi meet a real-life problem, Mwarimu Owl explains the idea and every symbol on a chalkboard,
   the numbers go in step by step, everyone celebrates the answer, then it is your turn.
   Characters and scenery are drawn on a canvas; speech bubbles and the chalkboard are HTML (crisp, translatable). */
(function () {
  'use strict';
  const U = CHP.util, K = CHP.toon, INK = '#1f2937';
  const f = (x) => (typeof x === 'number' ? U.fmt(x, 4) : x);
  const strip = (s) => String(s == null ? '' : s).replace(/<sup>([^<]*)<\/sup>/g, (m, x) => CHP.util.supText(x)).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cut = (s, n) => { s = strip(s); if (s.length <= n) return s; const i = s.lastIndexOf(' ', n); return s.slice(0, i > 40 ? i : n) + '…'; };
  const ld = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const sv = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } };
  const lc = (s) => { s = String(s); return /^[A-Z]{2}/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1); };

  /* ---------------- characters ---------------- */
  const CAST = {
    keza: { name: 'Keza', shirt: '#f59e0b', skin: '#8d5524', hair: 'puffs', pitch: 1.45, rate: 1.0 },
    manzi: { name: 'Manzi', shirt: '#2563eb', skin: '#6b3e1f', hair: 'short', pitch: 1.15, rate: 1.0 },
    owl: { name: 'Mwarimu Owl', pitch: 0.75, rate: 0.95 },
  };
  function kid(ctx, x, y, s, c, o) {
    const t = o.t, bob = Math.sin(t * 2.2 + x) * 2 * s - (o.jump ? Math.abs(Math.sin(t * 6)) * 22 * s : 0);
    y += bob;
    // legs and shoes
    K.line(ctx, [[x - 8 * s, y - 34 * s], [x - 9 * s, y - 4 * s]], INK, 6 * s); K.line(ctx, [[x + 8 * s, y - 34 * s], [x + 9 * s, y - 4 * s]], INK, 6 * s);
    K.rr(ctx, x - 17 * s, y - 6 * s, 14 * s, 7 * s, 3 * s, '#111827', null); K.rr(ctx, x + 3 * s, y - 6 * s, 14 * s, 7 * s, 3 * s, '#111827', null);
    // arms (one waves while talking or celebrating)
    const wave = o.talk || o.jump ? Math.sin(t * 8) * 0.5 : 0, sh = [x, y - 66 * s];
    const a1 = o.point ? -2.2 : -0.4 - (o.jump ? 2.2 : 0), a2 = 0.4 + (o.talk || o.jump ? 2.3 + wave : 0);
    K.line(ctx, [[sh[0] - 12 * s, sh[1] + 4 * s], [sh[0] - 12 * s + Math.sin(a1) * 28 * s, sh[1] + 4 * s + Math.cos(a1) * 28 * s]], c.skin, 7 * s);
    K.line(ctx, [[sh[0] + 12 * s, sh[1] + 4 * s], [sh[0] + 12 * s + Math.sin(a2) * 28 * s, sh[1] + 4 * s + Math.cos(a2) * 28 * s]], c.skin, 7 * s);
    // body
    if (c.hair === 'puffs') K.poly(ctx, [[x - 15 * s, y - 72 * s], [x + 15 * s, y - 72 * s], [x + 22 * s, y - 30 * s], [x - 22 * s, y - 30 * s]], c.shirt);
    else K.rr(ctx, x - 17 * s, y - 74 * s, 34 * s, 42 * s, 10 * s, c.shirt);
    // head
    const hy = y - 100 * s, r = 25 * s;
    if (c.hair === 'puffs') { K.circle(ctx, x - 24 * s, hy - 18 * s, 11 * s, '#1f1309', null); K.circle(ctx, x + 24 * s, hy - 18 * s, 11 * s, '#1f1309', null); }
    K.circle(ctx, x, hy, r, c.skin);
    ctx.fillStyle = '#1f1309'; ctx.beginPath(); ctx.arc(x, hy - 3 * s, r + 1 * s, Math.PI * 1.05, Math.PI * 1.95); ctx.closePath(); ctx.fill();
    // eyes with blinking
    const blink = (t + x * 0.01) % 3.4 < 0.13;
    [-9, 9].forEach((dx) => {
      if (blink) K.line(ctx, [[x + dx * s - 4 * s, hy + 2 * s], [x + dx * s + 4 * s, hy + 2 * s]], INK, 2 * s);
      else { K.circle(ctx, x + dx * s, hy + 2 * s, 6 * s, '#ffffff', INK, 1.2 * s); U.dot(ctx, x + dx * s + 1 * s, hy + 3 * s, 3 * s, INK); U.dot(ctx, x + dx * s + 2 * s, hy + 1.5 * s, 1 * s, '#ffffff'); }
    });
    // cheeks and mouth
    ctx.fillStyle = 'rgba(244,114,182,.45)'; ctx.beginPath(); ctx.arc(x - 15 * s, hy + 11 * s, 4 * s, 0, 7); ctx.arc(x + 15 * s, hy + 11 * s, 4 * s, 0, 7); ctx.fill();
    if (o.talk) { const open = 2 + Math.abs(Math.sin(t * 16)) * 5; ctx.fillStyle = '#7f1d1d'; ctx.beginPath(); ctx.ellipse(x, hy + 13 * s, 6 * s, open * s, 0, 0, 7); ctx.fill(); }
    else { ctx.strokeStyle = INK; ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.arc(x, hy + 9 * s, 7 * s, 0.25, Math.PI - 0.25); ctx.stroke(); }
  }
  function owl(ctx, x, y, s, o) {
    const t = o.t, bob = Math.sin(t * 1.8) * 2 * s; y += bob;
    const flap = o.talk ? Math.sin(t * 9) * 0.35 : 0.1;
    // wings
    ctx.save(); ctx.translate(x - 30 * s, y - 55 * s); ctx.rotate(-flap); K.rr(ctx, -10 * s, -20 * s, 20 * s, 48 * s, 10 * s, '#7c5232'); ctx.restore();
    ctx.save(); ctx.translate(x + 30 * s, y - 55 * s); ctx.rotate(flap); K.rr(ctx, -10 * s, -20 * s, 20 * s, 48 * s, 10 * s, '#7c5232'); ctx.restore();
    // body and belly
    ctx.fillStyle = '#9a6a43'; ctx.strokeStyle = INK; ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.ellipse(x, y - 55 * s, 34 * s, 48 * s, 0, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f3dcb6'; ctx.beginPath(); ctx.ellipse(x, y - 45 * s, 22 * s, 32 * s, 0, 0, 7); ctx.fill();
    for (let i = 0; i < 3; i++) { ctx.strokeStyle = '#c9a77a'; ctx.beginPath(); ctx.arc(x, y - 58 * s + i * 11 * s, 9 * s, 0.3, Math.PI - 0.3); ctx.stroke(); }
    // feet
    K.line(ctx, [[x - 10 * s, y - 8 * s], [x - 12 * s, y]], '#f59e0b', 4 * s); K.line(ctx, [[x + 10 * s, y - 8 * s], [x + 12 * s, y]], '#f59e0b', 4 * s);
    // ear tufts and mortarboard
    K.poly(ctx, [[x - 30 * s, y - 92 * s], [x - 22 * s, y - 116 * s], [x - 12 * s, y - 98 * s]], '#7c5232');
    K.poly(ctx, [[x + 30 * s, y - 92 * s], [x + 22 * s, y - 116 * s], [x + 12 * s, y - 98 * s]], '#7c5232');
    K.poly(ctx, [[x - 30 * s, y - 112 * s], [x, y - 124 * s], [x + 30 * s, y - 112 * s], [x, y - 100 * s]], '#111827');
    K.line(ctx, [[x + 2 * s, y - 112 * s], [x + 26 * s, y - 104 * s], [x + 26 * s, y - 90 * s]], '#facc15', 2 * s);
    // big eyes with glasses
    const blink = t % 4.1 < 0.15;
    [-14, 14].forEach((dx) => {
      K.circle(ctx, x + dx * s, y - 80 * s, 14 * s, '#ffffff', INK, 2 * s);
      if (blink) K.line(ctx, [[x + dx * s - 8 * s, y - 80 * s], [x + dx * s + 8 * s, y - 80 * s]], INK, 2.5 * s);
      else { U.dot(ctx, x + dx * s, y - 79 * s, 6 * s, INK); U.dot(ctx, x + dx * s + 2 * s, y - 82 * s, 2 * s, '#ffffff'); }
      K.circle(ctx, x + dx * s, y - 80 * s, 16 * s, null, '#334155', 2.2 * s);
    });
    K.line(ctx, [[x - 2 * s, y - 82 * s], [x + 2 * s, y - 82 * s]], '#334155', 2.2 * s);
    // beak (opens while talking)
    const open = o.talk ? Math.abs(Math.sin(t * 14)) * 5 * s : 0;
    K.poly(ctx, [[x - 6 * s, y - 68 * s], [x + 6 * s, y - 68 * s], [x, y - 58 * s - open]], '#f59e0b');
    if (open > 1) K.poly(ctx, [[x - 4 * s, y - 60 * s], [x + 4 * s, y - 60 * s], [x, y - 54 * s + open * 0.3]], '#d97706');
  }

  /* ---------------- script from the formula's own data ---------------- */
  function buildScript(m, ex) {
    const L = (CHP.LEARN || {})[m.id] || {}, S = [];
    S.push({ k: 'intro', who: 'keza', say: 'Hi! I am Keza, and this is my friend Manzi.' });
    S.push({ k: 'intro', who: 'manzi', say: `Hello! Today we are going to discover: ${strip(m.title)}!` });
    if (ex) {
      S.push({ k: 'story', who: 'keza', say: cut(`${strip(ex.title).replace(/^Climate:\s*/i, 'A climate story: ')}. ${strip(ex.text)}`, 190) });
      S.push({ k: 'story', who: 'manzi', say: `Hmm… how can we find the ${lc(strip(ex.label || 'answer'))}?` });
    }
    S.push({ k: 'idea', who: 'owl', say: cut(`Hoo-hoo! Here is the big idea: ${strip(m.summary)}`, 220) });
    const an = strip(L.analogy || '');
    if (an && an !== strip(m.summary) && !/^Picture this/.test(an)) S.push({ k: 'idea', who: 'owl', say: cut('Think of it like this: ' + an, 230) });
    S.push({ k: 'formula', who: 'owl', say: 'This is the formula. Let me explain every part, one by one.' });
    const rows = (CHP.guideRows ? CHP.guideRows(m) : []).filter((r) => r && r.show && strip(r.show) && strip(r.mean)).slice(0, 8);
    rows.forEach((r, i) => S.push({ k: 'symbol', who: i % 3 === 2 ? 'manzi' : 'owl', sym: r.show, say: cut(`“${strip(r.read || r.show)}” — ${strip(r.mean)}`, 200) }));
    if (ex && (ex.given || []).length) S.push({ k: 'numbers', who: 'keza', say: 'Now let us write down what we know.', given: ex.given });
    const steps = ex ? (ex.steps || []).map(strip).filter(Boolean).slice(0, 5) : [];
    steps.forEach((st, i) => S.push({ k: 'work', who: i % 2 ? 'manzi' : 'owl', say: i === 0 ? 'Put the numbers in place of the letters…' : i === steps.length - 1 ? 'And work it out…' : 'Next step…', steps: steps.slice(0, i + 1), given: ex.given }));
    if (ex) S.push({ k: 'answer', who: 'keza', say: `We did it! The ${lc(strip(ex.label))} is ${f(ex.answer)}${ex.unit ? ' ' + strip(ex.unit) : ''}.`, ans: `${strip(ex.label)} = ${f(ex.answer)}${ex.unit ? ' ' + strip(ex.unit) : ''}`, steps });
    (CHP.relations ? CHP.relations(m) : []).filter((r) => r.dir === 1 || r.dir === -1).slice(0, 2).forEach((r) => S.push({ k: 'relation', who: 'owl', rel: r, say: `If the ${lc(r.label)} gets bigger, the ${lc(r.res)} gets ${r.dir > 0 ? 'bigger too' : 'smaller'}. Watch!` }));
    let q = null; try { q = m.practice(); } catch (e) { /* none */ }
    if (q) S.push({ k: 'turn', who: 'manzi', say: 'Your turn! Try this question in your book, then check the answer.', q });
    S.push({ k: 'end', who: 'keza', say: 'Great job! Now move the sliders at the top and explore. See you next time!' });
    return S;
  }

  /* ---------------- player ---------------- */
  let P = null;
  CHP.stopCartoon = () => { if (!P) return; cancelAnimationFrame(P.raf); clearTimeout(P.timer); try { speechSynthesis.cancel(); } catch (e) { /* none */ } P = null; };

  CHP.renderCartoon = function (pane, cur) {
    CHP.stopCartoon();
    const m = cur.m, L = (CHP.LEARN || {})[m.id] || {}, exs = L.ex || [];
    pane.innerHTML = `<div class="cartoon">
      <div class="ct-top"><label>Story <select id="ctex">${exs.map((e, i) => `<option value="${i}">${esc(strip(e.title))}</option>`).join('') || '<option value="-1">The idea</option>'}</select></label>
        <span class="ct-progress" aria-hidden="true"><i id="ctbar"></i></span></div>
      <div class="ct-stage" id="ctstage">
        <canvas id="ctcv" aria-hidden="true"></canvas>
        <div class="ct-board" id="ctboard" hidden></div>
        <div class="ct-bubble" id="ctbub" hidden><b class="ct-who"></b><span class="ct-say"></span></div>
        <button class="ct-big" id="ctstart" aria-label="Play the cartoon">▶</button>
      </div>
      <div class="ct-controls">
        <button class="btn" id="ctprev" aria-label="Back">⏮</button>
        <button class="btn primary" id="ctplay">⏸ Pause</button>
        <button class="btn" id="ctnext" aria-label="Next">⏭</button>
        <button class="btn" id="ctspeed" aria-label="Speed">1×</button>
        <button class="btn" id="ctvoice" aria-pressed="false">🔇 Voice off</button>
        <button class="btn" id="ctrestart">↺ Start again</button>
      </div>
      <p class="ct-caption" id="ctcap" aria-live="polite"></p>
    </div>`;
    const stage = pane.querySelector('#ctstage'), cv = pane.querySelector('#ctcv'), ctx = cv.getContext('2d');
    const board = pane.querySelector('#ctboard'), bub = pane.querySelector('#ctbub'), cap = pane.querySelector('#ctcap');
    const st = (P = { raf: 0, timer: 0, i: 0, playing: false, speed: 1, voice: ld('chp-ct-voice', false), t0: performance.now(), stepT: 0, typed: 0, confetti: [], script: [] });
    const exIdx = () => +pane.querySelector('#ctex').value;
    const load = () => { const i = exIdx(); st.script = buildScript(m, i >= 0 ? exs[i] : null); st.i = 0; showStep(); };
    let W = 0, H = 0;
    const size = () => { const w = stage.clientWidth || 640, h = Math.round(Math.min(480, Math.max(230, w * 0.56))); const d = window.devicePixelRatio || 1; stage.style.height = h + 'px'; cv.width = w * d; cv.height = h * d; cv.style.width = w + 'px'; cv.style.height = h + 'px'; ctx.setTransform(d, 0, 0, d, 0, 0); W = w; H = h; };
    size();

    function speak(text, who) {
      try {
        speechSynthesis.cancel(); if (!st.voice) return false;
        const u = new SpeechSynthesisUtterance(text.replace(/[“”—…]/g, ' ')); const c = CAST[who];
        const lg = CHP.lang ? CHP.lang() : 'en'; u.lang = lg === 'fr' ? 'fr-FR' : 'en-GB'; u.pitch = c.pitch; u.rate = c.rate * st.speed;
        u.onend = () => { if (P === st && st.playing) schedule(700); };
        speechSynthesis.speak(u); return true;
      } catch (e) { return false; }
    }
    function schedule(ms) { clearTimeout(st.timer); st.timer = setTimeout(() => { if (P !== st || !st.playing) return; if (st.i < st.script.length - 1) { st.i++; showStep(); } else { st.playing = false; syncPlay(); } }, ms / st.speed); }
    function boardHTML(s) {
      const fm = `<div class="ctb-f">${m.formula}</div>`;
      if (s.k === 'formula') return fm;
      if (s.k === 'symbol') return `${fm}<div class="ctb-sym pop"><span class="ctb-big">${s.sym}</span></div>`;
      if (s.k === 'numbers') return `<div class="ctb-h">What we know</div><ul class="ctb-list">${s.given.map((g, i) => `<li class="pop" style="animation-delay:${i * 0.25}s"><b>${esc(strip(g[0]))}</b> = ${esc(strip(g[1]))}</li>`).join('')}</ul>`;
      if (s.k === 'work') return `${fm}<ol class="ctb-steps">${s.steps.map((x, i) => `<li class="${i === s.steps.length - 1 ? 'pop' : ''}">${esc(x)}</li>`).join('')}</ol>`;
      if (s.k === 'answer') return `<div class="ctb-ans pop">⭐ ${esc(s.ans)} ⭐</div>`;
      if (s.k === 'relation') return `<div class="ctb-h">${esc(s.rel.label)} ⬆️</div><div class="ctb-bars"><div><span>${esc(s.rel.label)}</span><i class="grow up"></i></div><div><span>${esc(s.rel.res)}</span><i class="grow ${s.rel.dir > 0 ? 'up' : 'down'}"></i></div></div>`;
      if (s.k === 'turn') return `<div class="ctb-h">Your turn ✏️</div><p class="ctb-q">${s.q.q}</p><button class="btn small" id="ctshow">Show the answer</button><p class="ctb-a" hidden><b>${f(s.q.answer)} ${esc(s.q.unit || '')}</b>${s.q.solution ? '<br><small>' + s.q.solution.map(esc).join(' → ') + '</small>' : ''}</p>`;
      return '';
    }
    function showStep() {
      const s = st.script[st.i]; if (!s) return;
      st.stepT = performance.now(); st.typed = 0;
      const boardOn = ['formula', 'symbol', 'numbers', 'work', 'answer', 'relation', 'turn'].includes(s.k);
      board.hidden = !boardOn; if (boardOn) { board.innerHTML = boardHTML(s); const b = board.querySelector('#ctshow'); if (b) b.addEventListener('click', () => { board.querySelector('.ctb-a').hidden = false; b.remove(); }); }
      bub.hidden = false; bub.className = 'ct-bubble ' + s.who + (boardOn ? ' onboard' : '');
      bub.querySelector('.ct-who').textContent = CAST[s.who].name; bub.querySelector('.ct-say').textContent = '';
      cap.textContent = `${CAST[s.who].name}: ${s.say}`;
      pane.querySelector('#ctbar').style.width = Math.round(((st.i + 1) / st.script.length) * 100) + '%';
      if (s.k === 'answer') st.confetti = Array.from({ length: 70 }, () => ({ x: Math.random() * W, y: -Math.random() * H * 0.6, v: 60 + Math.random() * 90, r: 3 + Math.random() * 4, c: ['#f59e0b', '#ef4444', '#22c55e', '#3b82f6', '#a855f7', '#ec4899'][Math.floor(Math.random() * 6)], w: Math.random() * 6 }));
      clearTimeout(st.timer);
      if (st.playing) { const spoke = speak(s.say, s.who); if (!spoke) schedule(Math.max(2200, s.say.length * 55) + (s.k === 'turn' ? 6000 : 0)); }
    }
    const syncPlay = () => { pane.querySelector('#ctplay').textContent = st.playing ? '⏸ Pause' : '▶ Play'; pane.querySelector('#ctstart').hidden = st.playing || st.i > 0; };
    function play() { st.playing = true; syncPlay(); showStep(); }
    function pause() { st.playing = false; clearTimeout(st.timer); try { speechSynthesis.cancel(); } catch (e) { /* none */ } syncPlay(); }

    function scenery(s, t) {
      if (s.k === 'story') { const e = exs[exIdx()]; if (e && e.scene) { K.compose(ctx, W, H, e.scene, t); return; } }
      if (['intro', 'idea', 'end'].includes(s.k)) {
        const gy = K.bg(ctx, W, H, { gy: 0.78 }); K.sun(ctx, W * 0.88, H * 0.16, Math.min(W, H) * 0.06, t);
        K.cloud(ctx, ((t * 18) % (W + 200)) - 100, H * 0.14, Math.min(1.2, W / 600)); K.cloud(ctx, ((t * 11 + W * 0.5) % (W + 200)) - 100, H * 0.24, Math.min(0.9, W / 800));
        K.tree(ctx, W * 0.5, gy + 4, Math.min(1.4, W / 520)); K.house(ctx, W * 0.36, gy + 2, Math.min(1.2, W / 600), '#fde68a', '#16a34a');
        if (s.k === 'intro') { ctx.save(); ctx.font = `800 ${Math.max(15, W / 30)}px Inter, system-ui, sans-serif`; const tw = Math.min(W * 0.8, ctx.measureText(strip(m.title)).width + 40); ctx.restore(); K.rr(ctx, (W - tw) / 2, H * 0.34, tw, Math.max(34, W / 18), 16, '#ffffff', '#4f46e5', 3); K.text(ctx, cut(m.title, 46), W / 2, H * 0.34 + Math.max(17, W / 36), { size: Math.max(14, W / 34), weight: 800, align: 'center', color: '#312e81' }); }
        return;
      }
      // classroom with chalkboard frame (the board text itself is HTML)
      K.room(ctx, W, H, { gy: 0.84, wall: '#fef3c7', floor: '#d6a36b' });
      K.rr(ctx, W * 0.03, H * 0.05, W * 0.64, H * 0.74, 10, '#14532d', '#92400e', 8);
      for (let i = 0; i < 3; i++) K.rr(ctx, W * 0.06 + i * 14, H * 0.79, 10, 4, 2, '#f8fafc', null);
    }
    function frame(now) {
      if (P !== st) return; if (!cv.isConnected) { CHP.stopCartoon(); return; }
      if (stage.clientWidth && Math.abs(stage.clientWidth - W) > 2) size();
      const t = (now - st.t0) / 1000, s = st.script[st.i] || { k: 'intro', who: 'keza', say: '' };
      ctx.clearRect(0, 0, W, H); scenery(s, t);
      const boardOn = !board.hidden, sc = Math.max(0.55, Math.min(1.25, H / 360)), gy = H * (boardOn ? 0.97 : 0.95);
      const talking = st.typed < s.say.length || (st.voice && st.playing && (() => { try { return speechSynthesis.speaking; } catch (e) { return false; } })());
      const celebrate = s.k === 'answer' || s.k === 'end';
      if (boardOn) {
        owl(ctx, W * 0.8, H * 0.93, sc * 0.95, { t, talk: talking && s.who === 'owl' });
        kid(ctx, W * 0.93, gy, sc * 0.72, CAST.keza, { t, talk: talking && s.who === 'keza', jump: celebrate });
        if (s.who === 'manzi' || celebrate) kid(ctx, W * 0.7, gy, sc * 0.72, CAST.manzi, { t, talk: talking && s.who === 'manzi', jump: celebrate });
      } else {
        kid(ctx, W * 0.13, gy, sc, CAST.keza, { t, talk: talking && s.who === 'keza', jump: celebrate });
        kid(ctx, W * 0.87, gy, sc, CAST.manzi, { t, talk: talking && s.who === 'manzi', jump: celebrate });
        if (s.who === 'owl' || s.k === 'idea') owl(ctx, W * 0.66, H * 0.9, sc * 1.05, { t, talk: talking && s.who === 'owl' });
      }
      if (st.confetti.length && s.k === 'answer') { const dt = 1 / 60; st.confetti.forEach((p) => { p.y += p.v * dt; p.x += Math.sin(t * 3 + p.w) * 0.8; if (p.y > H) p.y = -10; ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, p.r, p.r * 1.6); }); }
      // typewriter
      const el = bub.querySelector('.ct-say'); const n = Math.min(s.say.length, Math.floor(((now - st.stepT) / 1000) * 30 * st.speed));
      if (n !== st.typed) { st.typed = n; el.textContent = s.say.slice(0, n); }
      st.raf = requestAnimationFrame(frame);
    }

    pane.querySelector('#ctex').addEventListener('change', () => { load(); if (st.playing) showStep(); });
    pane.querySelector('#ctstart').addEventListener('click', play);
    pane.querySelector('#ctplay').addEventListener('click', () => (st.playing ? pause() : play()));
    pane.querySelector('#ctnext').addEventListener('click', () => { if (st.i < st.script.length - 1) { st.i++; showStep(); } });
    pane.querySelector('#ctprev').addEventListener('click', () => { if (st.i > 0) { st.i--; showStep(); } });
    pane.querySelector('#ctrestart').addEventListener('click', () => { st.i = 0; st.playing = true; syncPlay(); showStep(); });
    pane.querySelector('#ctspeed').addEventListener('click', (e) => { st.speed = st.speed === 1 ? 1.5 : st.speed === 1.5 ? 0.75 : 1; e.target.textContent = st.speed + '×'; });
    const vb = pane.querySelector('#ctvoice'); const syncVoice = () => { vb.textContent = st.voice ? '🔊 Voice on' : '🔇 Voice off'; vb.setAttribute('aria-pressed', st.voice); };
    if (!('speechSynthesis' in window)) vb.hidden = true;
    vb.addEventListener('click', () => { st.voice = !st.voice; sv('chp-ct-voice', st.voice); syncVoice(); if (!st.voice) { try { speechSynthesis.cancel(); } catch (e) { /* none */ } } if (st.playing) showStep(); });
    syncVoice();
    load(); syncPlay(); bub.hidden = false;
    st.raf = requestAnimationFrame(frame);
  };
})();
