/* CHP physics learning tools: 🎯 Challenge mode, 📓 Lab notebook and 🖨️ printable worksheets.
   Challenge: a real-life mission on every physics formula — reach a target with some sliders locked or limited, predict first, earn stars.
   Lab notebook: record readings from the simulation, choose what goes on the x-axis (x, x², √x, 1/x, sin x), see the best-fit line and what it means.
   Worksheet: a printable page (questions + answer key) for any formula or homework, for classes with few devices. */
(function () {
  'use strict';
  const U = CHP.util, f = (x, s = 4) => (typeof x === 'number' ? U.fmt(x, s) : x);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ld = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || d); } catch (e) { return JSON.parse(d); } };
  const sv = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } };
  const rng = (seed) => { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const hashStr = (s) => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const snap = (q, v) => +Math.min(q.max, Math.max(q.min, q.min + Math.round((v - q.min) / q.step) * q.step)).toFixed(6);
  const numParams = (m) => m.params.filter((q) => typeof q.min === 'number' && typeof q.max === 'number' && q.max > q.min && !q.options);
  const result0 = (m, p) => { try { const r = m.live(Object.assign({}, p), {}).results[0]; return r && typeof r[1] === 'number' && isFinite(r[1]) ? r : null; } catch (e) { return null; } };
  const defaults = (m) => { const p = {}; m.params.forEach((q) => (p[q.id] = q.value)); return p; };

  /* ================= challenge generator ================= */
  const LEVELS = [['Easy', 'one slider to change', 0.03], ['Medium', 'two sliders to balance', 0.02], ['Hard', 'every slider, with a limit', 0.01]];
  function makeChallenge(m, level, round) {
    const P = numParams(m); if (!P.length) return null;
    const R = rng(hashStr(m.id + ':' + level + ':' + (round || 0))), base = defaults(m);
    for (let tries = 0; tries < 40; tries++) {
      const goal = Object.assign({}, base); P.forEach((q) => (goal[q.id] = snap(q, q.min + (q.max - q.min) * (0.2 + 0.6 * R()))));
      const r = result0(m, goal); if (!r || Math.abs(r[1]) < 1e-12) continue;
      const order = P.slice().sort(() => R() - 0.5), nFree = level === 1 ? 1 : level === 2 ? Math.min(2, P.length) : P.length;
      const free = order.slice(0, nFree), locked = P.filter((q) => !free.includes(q));
      let cap = null; if (level === 3 && free.length > 1) { const q = free[0]; const cv = snap(q, goal[q.id] + q.step * 0); if (cv < q.max) cap = { q, v: cv }; }
      const start = Object.assign({}, goal); free.forEach((q) => { start[q.id] = snap(q, q.min + (q.max - q.min) * (R() < 0.5 ? 0.12 + 0.1 * R() : 0.78 + 0.1 * R())); if (cap && q === cap.q && start[q.id] > cap.v) start[q.id] = snap(q, q.min + (cap.v - q.min) * 0.3); });
      const rs = result0(m, start); if (!rs) continue;
      const tol = LEVELS[level - 1][2]; if (Math.abs(rs[1] - r[1]) <= Math.abs(r[1]) * tol * 3) continue; // must not start solved
      return { level, goal, start, free, locked, cap, label: r[0], unit: r[2] || '', target: r[1], tol, startVal: rs[1] };
    }
    return null;
  }
  const qLabel = (q) => q.label + (q.unit ? ` (${q.unit})` : '');

  let watch = null;
  CHP.stopChallenge = () => {
    if (!watch) return; CHP.refreshHooks = (CHP.refreshHooks || []).filter((h) => h !== watch.hook);
    watch.restore.forEach((fn) => fn()); watch = null;
  };
  function renderChallenge(pane, cur) {
    const m = cur.m, L = (CHP.LEARN || {})[m.id] || {}, saved = ld('chp-chal', '{}');
    const st = pane._st && pane._st.id === m.id ? pane._st : (pane._st = { id: m.id, level: 1, round: 0 });
    CHP.stopChallenge();
    const ch = makeChallenge(m, st.level, st.round);
    const stars = (k) => saved[m.id + ':' + k] || 0;
    const tabs = LEVELS.map(([n, d], i) => `<button class="tsel" data-lv="${i + 1}" aria-pressed="${st.level === i + 1}">${'★'.repeat(stars(i + 1)) || '☆'} ${n}</button>`).join('');
    if (!ch) { pane.innerHTML = `<div class="teach"><div class="tselrow">${tabs}</div><p class="muted-p">This formula has no adjustable numbers for a challenge.</p>${printBtn()}</div>`; bindCommon(); return; }
    const ex = (L.ex || [])[st.level - 1] || (L.ex || [])[0];
    const firstFree = ch.free[0], dirUp = ch.goal[firstFree.id] > ch.start[firstFree.id];
    pane.innerHTML = `<div class="teach phchal">
      <p class="tintro">Solve a real mission with the simulation above. Some sliders are <b>locked 🔒</b> or <b>limited ⛔</b>. Predict first, then move the sliders until you hit the target.</p>
      <div class="tselrow">${tabs}<button class="tsel" id="cnew">🔄 New mission</button></div>
      <section class="tcard"><h3><span class="tn">🎯</span> Your mission · ${LEVELS[st.level - 1][0]}</h3>
        ${ex ? `<p><span class="place">${esc(ex.place)}</span> ${esc(ex.title)}</p>` : ''}
        <p class="tq">Make the <b>${esc(ch.label.toLowerCase())}</b> equal to <b>${f(ch.target)} ${esc(ch.unit)}</b> (within ${Math.round(ch.tol * 100)} %).</p>
        <ul class="crules">${ch.locked.map((q) => `<li>🔒 <b>${esc(qLabel(q))}</b> is fixed at <b>${f(ch.goal[q.id])}</b></li>`).join('')}${ch.cap ? `<li>⛔ <b>${esc(qLabel(ch.cap.q))}</b> must be <b>no more than ${f(ch.cap.v)}</b></li>` : ''}${ch.free.filter((q) => !ch.cap || q !== ch.cap.q).map((q) => `<li>🎚️ You may change <b>${esc(qLabel(q))}</b></li>`).join('')}</ul>
        <label class="pc predict"><span>🔮 Predict first: should <b>${esc(firstFree.label.toLowerCase())}</b> go up or down from where it starts?</span><select id="cpred"><option value="">— choose —</option><option value="up">Up</option><option value="down">Down</option></select></label>
        <div class="physbtns"><button class="btn primary" id="cgo">▶ Start the mission</button></div>
      </section>
      <section class="tcard" id="clive" hidden><h3><span class="tn">📟</span> Live check</h3>
        <div class="cmeter"><div class="cbar"><span id="cfill"></span></div><p id="cnow"></p></div><p class="muted-p" id="cmoves"></p></section>
      <section class="tcard" id="cdone" hidden></section>
      ${printBtn()}
    </div>`;
    bindCommon();
    pane.querySelector('#cnew').addEventListener('click', () => { st.round++; renderChallenge(pane, cur); });
    pane.querySelector('#cgo').addEventListener('click', () => start());
    function bindCommon() {
      pane.querySelectorAll('[data-lv]').forEach((b) => b.addEventListener('click', () => { st.level = +b.dataset.lv; st.round = 0; renderChallenge(pane, cur); }));
      const pb = pane.querySelector('[data-print]'); if (pb) pb.addEventListener('click', () => CHP.printWorksheet([m.id], m.title));
    }
    function start() {
      const pred = pane.querySelector('#cpred').value; if (!pred) { pane.querySelector('#cpred').focus(); pane.querySelector('#cpred').classList.add('need'); return; }
      CHP.setParams(ch.start);
      const restore = [], ctrlOf = (id) => document.getElementById('p-' + id);
      ch.locked.forEach((q) => { const el = ctrlOf(q.id); if (!el) return; el.disabled = true; el.closest('.ctrl').classList.add('locked'); restore.push(() => { el.disabled = false; el.closest('.ctrl').classList.remove('locked'); }); });
      if (ch.cap) { const el = ctrlOf(ch.cap.q.id); if (el) { const old = el.max; el.max = ch.cap.v; el.closest('.ctrl').classList.add('capped'); restore.push(() => { el.max = old; el.closest('.ctrl').classList.remove('capped'); }); } }
      let moves = 0, done = false; const onMove = () => moves++; ch.free.forEach((q) => { const el = ctrlOf(q.id); if (el) { ['pointerdown', 'keydown'].forEach((ev) => el.addEventListener(ev, onMove)); restore.push(() => ['pointerdown', 'keydown'].forEach((ev) => el.removeEventListener(ev, onMove))); } });
      pane.querySelector('#clive').hidden = false; pane.querySelector('#cgo').disabled = true;
      document.getElementById('cv').scrollIntoView({ behavior: 'smooth', block: 'center' });
      const hook = (out, c) => {
        if (done || !c || c.m.id !== m.id) return;
        if (ch.cap && c.p[ch.cap.q.id] > ch.cap.v + 1e-9) CHP.setParams({ [ch.cap.q.id]: ch.cap.v });
        const r = out.results[0], v = r && r[1]; if (typeof v !== 'number') return;
        const off = Math.abs(v - ch.target) / Math.abs(ch.target), close = Math.max(0, 1 - Math.min(1, off / 0.5));
        const fill = pane.querySelector('#cfill'); if (!fill) return;
        fill.style.width = Math.round(close * 100) + '%'; fill.style.background = off <= ch.tol ? '#16a34a' : off < 0.1 ? '#f59e0b' : '#ef4444';
        pane.querySelector('#cnow').innerHTML = `Now: <b>${f(v)} ${esc(ch.unit)}</b> · target <b>${f(ch.target)}</b> · ${off <= ch.tol ? '✅ on target!' : (v < ch.target ? 'too low ↑' : 'too high ↓') + ` (${f(off * 100, 2)} % away)`}`;
        pane.querySelector('#cmoves').textContent = `Slider moves: ${moves}`;
        if (off <= ch.tol) { done = true; finish(moves, pred); }
      };
      CHP.refreshHooks = (CHP.refreshHooks || []).concat(hook); watch = { hook, restore };
      CHP.refresh();
    }
    function finish(moves, pred) {
      const nStars = moves <= 6 ? 3 : moves <= 15 ? 2 : 1, key = m.id + ':' + st.level, s2 = ld('chp-chal', '{}'); if (!s2[key] || nStars > s2[key]) { s2[key] = nStars; sv('chp-chal', s2); }
      const predOk = (pred === 'up') === (ch.goal[ch.free[0].id] > ch.start[ch.free[0].id]);
      if (CHP.onDone) CHP.onDone('ch-' + m.id + '-' + st.level, true);
      const box = pane.querySelector('#cdone'); box.hidden = false;
      box.innerHTML = `<h3><span class="tn">🏆</span> Mission complete! <span class="cstars">${'★'.repeat(nStars)}${'☆'.repeat(3 - nStars)}</span></h3>
        <p>You reached <b>${f(ch.target)} ${esc(ch.unit)}</b> in ${moves} slider move${moves === 1 ? '' : 's'}. ${nStars < 3 ? 'Fewer moves earn more stars — use the formula to plan before you move.' : 'Excellent planning!'}</p>
        <p class="verdict ${predOk ? 'ok' : 'try'}">🔮 ${predOk ? 'Your prediction was right.' : 'Your prediction was not right — look at the formula: does this quantity make the result bigger or smaller?'}</p>
        <p><b>One possible answer:</b> ${ch.free.map((q) => `${esc(q.label)} = ${f(ch.goal[q.id])} ${esc(q.unit || '')}`).join(', ')}.</p>
        <label class="pc"><span>Explain your strategy: which slider did you change, in which direction, and why does the formula say that works?</span><textarea rows="3" maxlength="600" id="cwhy"></textarea></label>
        <div class="physbtns">${st.level < 3 ? '<button class="btn primary" id="cnext">Next level →</button>' : ''}<button class="btn" id="cagain">🔄 Another mission</button></div>`;
      CHP.stopChallenge();
      const nx = box.querySelector('#cnext'); if (nx) nx.addEventListener('click', () => { st.level++; st.round = 0; renderChallenge(pane, cur); });
      box.querySelector('#cagain').addEventListener('click', () => { st.round++; renderChallenge(pane, cur); });
    }
  }
  const printBtn = () => '<div class="physbtns"><button class="btn" data-print>🖨️ Print a worksheet for this formula</button></div>';
  CHP.renderChallenge = renderChallenge;

  /* ================= lab notebook ================= */
  const TF = { x: ['x', (v) => v], x2: ['x²', (v) => v * v], sqrt: ['√x', (v) => (v >= 0 ? Math.sqrt(v) : NaN)], inv: ['1/x', (v) => (v !== 0 ? 1 / v : NaN)], sin: ['sin x (x in °)', (v) => Math.sin((v * Math.PI) / 180)], cos: ['cos x (x in °)', (v) => Math.cos((v * Math.PI) / 180)] };
  function fit(pts) {
    const n = pts.length; if (n < 2) return null; let sx = 0, sy = 0, sxx = 0, sxy = 0, syy = 0; pts.forEach(([x, y]) => { sx += x; sy += y; sxx += x * x; sxy += x * y; syy += y * y; });
    const d = n * sxx - sx * sx; if (Math.abs(d) < 1e-15) return null; const b = (n * sxy - sx * sy) / d, a = (sy - b * sx) / n;
    const sc = Math.max(1e-300, ...pts.map((p) => Math.abs(p[1]))); const a2 = Math.abs(a) < sc * 1e-9 ? 0 : a; const ss = syy - (sy * sy) / n, res = pts.reduce((s, [x, y]) => s + (y - (a + b * x)) ** 2, 0); return { b, a: a2, r2: ss > 0 ? 1 - res / ss : 1, n };
  }
  function renderNotebook(pane, cur) {
    const m = cur.m, KEY = 'chp-nb-' + m.id, P = numParams(m);
    const nb = ld(KEY, '{"rows":[],"x":"","tf":"x","y":0}'); if (!nb.x && P[0]) nb.x = P[0].id;
    let outs = []; try { outs = m.live(Object.assign({}, cur.p), {}).results.filter((r) => typeof r[1] === 'number'); } catch (e) { /* none */ }
    const save = () => sv(KEY, nb);
    pane.innerHTML = `<div class="teach nb">
      <p class="tintro">Do a real experiment with the simulation: change <b>one slider at a time</b>, press <b>Record reading</b> after each change, then look at your graph. Scientists find patterns this way.</p>
      <section class="tcard"><h3><span class="tn">📓</span> Readings</h3>
        <div class="physbtns"><button class="btn primary" id="nrec">● Record reading</button><button class="btn" id="nundo">↩ Delete last</button><button class="btn" id="nclr">Clear all</button><button class="btn" id="ncsv">⬇ Download CSV</button></div>
        <p class="aflash" id="nmsg"></p>
        <div class="tscroll"><table class="ttable" id="ntab"></table></div></section>
      <section class="tcard"><h3><span class="tn">📈</span> Your graph</h3>
        <div class="aform inline"><label>y-axis<select id="ny">${outs.map((r, i) => `<option value="${i}" ${+nb.y === i ? 'selected' : ''}>${esc(r[0])}</option>`).join('')}</select></label>
          <label>x-axis<select id="nx">${P.map((q) => `<option value="${q.id}" ${nb.x === q.id ? 'selected' : ''}>${esc(q.label)}</option>`).join('')}</select></label>
          <label>Plot x as<select id="ntf">${Object.entries(TF).map(([k, v]) => `<option value="${k}" ${nb.tf === k ? 'selected' : ''}>${v[0]}</option>`).join('')}</select></label></div>
        <canvas id="ncv" class="nbcv" height="300"></canvas><div id="nfit"></div></section>
      <section class="tcard"><h3><span class="tn">🧪</span> How to do a fair experiment</h3><ol><li>Choose the quantity you will change (the <b>independent variable</b>) and put it on the x-axis.</li><li>Keep every other slider the same (the <b>control variables</b>).</li><li>Record at least 5 readings spread across the range.</li><li>If the points curve, try plotting x², √x or 1/x: when you get a straight line, you have found the relationship.</li><li>Use the gradient to find a constant, and compare it with the formula.</li></ol></section>
    </div>`;
    const yLab = () => (outs[+nb.y] || ['Result', 0, ''])[0], yUnit = () => (outs[+nb.y] || ['', 0, ''])[2] || '';
    const table = () => {
      const t = pane.querySelector('#ntab');
      t.innerHTML = `<thead><tr><th>#</th>${P.map((q) => `<th>${esc(q.label)}${q.unit ? ' (' + esc(q.unit) + ')' : ''}</th>`).join('')}<th>${esc(yLab())}${yUnit() ? ' (' + esc(yUnit()) + ')' : ''}</th></tr></thead><tbody>${nb.rows.map((r, i) => `<tr><td>${i + 1}</td>${P.map((q) => `<td>${f(r.p[q.id])}</td>`).join('')}<td><b>${f(r.y[+nb.y])}</b></td></tr>`).join('') || `<tr><td colspan="${P.length + 2}" class="muted-p">No readings yet — set the sliders above and press Record reading.</td></tr>`}</tbody>`;
    };
    const plot = () => {
      const cv = pane.querySelector('#ncv'), w = cv.clientWidth || 600, h = 300, dpr = window.devicePixelRatio || 1; cv.width = w * dpr; cv.height = h * dpr; const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h);
      const tf = TF[nb.tf][1], pts = nb.rows.map((r) => [tf(r.p[nb.x]), r.y[+nb.y]]).filter(([x, y]) => isFinite(x) && isFinite(y));
      const css = getComputedStyle(document.body), ink = css.getPropertyValue('--ink') || '#14213d', mut = css.getPropertyValue('--muted') || '#5a6577';
      const L = 56, B = 40, T = 14, Rr = 14;
      const q = P.find((z) => z.id === nb.x), xl = (TF[nb.tf][0].replace('x', q ? q.label : 'x')) + (q && q.unit && nb.tf === 'x' ? ' (' + q.unit + ')' : '');
      let x0 = Math.min(0, ...pts.map((p) => p[0])), x1 = Math.max(...pts.map((p) => p[0]), 1e-9), y0 = Math.min(0, ...pts.map((p) => p[1])), y1 = Math.max(...pts.map((p) => p[1]), 1e-9);
      if (!pts.length) { x0 = 0; x1 = 1; y0 = 0; y1 = 1; } const px = (v) => L + ((v - x0) / (x1 - x0 || 1)) * (w - L - Rr), py = (v) => h - B - ((v - y0) / (y1 - y0 || 1)) * (h - B - T);
      c.strokeStyle = mut; c.lineWidth = 1; c.beginPath(); c.moveTo(L, T); c.lineTo(L, h - B); c.lineTo(w - Rr, h - B); c.stroke();
      c.fillStyle = mut; c.font = '11px Inter, system-ui, sans-serif'; c.textAlign = 'center'; for (let i = 0; i <= 4; i++) { const v = x0 + ((x1 - x0) * i) / 4; c.fillText(U.fmt(v, 3), px(v), h - B + 14); } c.textAlign = 'right'; for (let i = 0; i <= 4; i++) { const v = y0 + ((y1 - y0) * i) / 4; c.fillText(U.fmt(v, 3), L - 6, py(v) + 4); }
      c.fillStyle = ink; c.textAlign = 'center'; c.font = '12px Inter, system-ui, sans-serif'; c.fillText(xl, (L + w) / 2, h - 6); c.save(); c.translate(14, (T + h - B) / 2); c.rotate(-Math.PI / 2); c.fillText(yLab() + (yUnit() ? ' (' + yUnit() + ')' : ''), 0, 0); c.restore();
      const F = fit(pts);
      if (F && pts.length >= 2) { c.strokeStyle = '#4f46e5'; c.lineWidth = 2; c.setLineDash([6, 4]); c.beginPath(); c.moveTo(px(x0), py(F.a + F.b * x0)); c.lineTo(px(x1), py(F.a + F.b * x1)); c.stroke(); c.setLineDash([]); }
      pts.forEach(([x, y]) => { c.fillStyle = '#ea580c'; c.beginPath(); c.arc(px(x), py(y), 5, 0, 7); c.fill(); });
      const box = pane.querySelector('#nfit');
      if (!F || pts.length < 3) { box.innerHTML = `<p class="muted-p">Record at least 3 readings, changing only <b>${esc(q ? q.label : 'one slider')}</b>, to see the pattern.</p>`; return; }
      const through0 = Math.abs(F.a) <= 0.05 * Math.max(Math.abs(y1), Math.abs(y0)), straight = F.r2 > 0.995, xn = TF[nb.tf][0].replace('x', esc(q.label.toLowerCase()));
      box.innerHTML = `<table class="ttable"><tbody><tr><td>Gradient (slope)</td><td><b>${f(F.b)}</b></td></tr><tr><td>Intercept (where it crosses the y-axis)</td><td><b>${f(F.a)}</b></td></tr><tr><td>How straight (R², 1 = perfect)</td><td><b>${f(F.r2, 4)}</b></td></tr></tbody></table>
        <p class="verdict ${straight ? 'ok' : 'try'}">${straight ? (through0 ? `✅ A straight line through the origin: <b>${esc(yLab().toLowerCase())} is directly proportional to ${xn}</b>. The gradient ${f(F.b)} is the constant that links them.` : `✅ A straight line: ${esc(yLab().toLowerCase())} = ${f(F.b)} × ${xn} ${F.a >= 0 ? '+' : '−'} ${f(Math.abs(F.a))}.`) : `The points curve (R² = ${f(F.r2, 3)}). Try a different “Plot x as” choice — if one gives a straight line, you have found the relationship.`}</p>`;
    };
    const redraw = () => { table(); plot(); };
    pane.querySelector('#nrec').addEventListener('click', () => {
      const c = CHP.getCur(); let rs = []; try { rs = m.live(Object.assign({}, c.p), {}).results.filter((r) => typeof r[1] === 'number'); } catch (e) { return; }
      const row = { p: Object.assign({}, c.p), y: rs.map((r) => r[1]) }, prev = nb.rows[nb.rows.length - 1], msg = pane.querySelector('#nmsg');
      if (prev) { const changed = P.filter((q) => prev.p[q.id] !== row.p[q.id]); if (!changed.length) { msg.className = 'aflash bad'; msg.textContent = 'Nothing changed since the last reading — move a slider first.'; return; } if (changed.length > 1) { msg.className = 'aflash bad'; msg.textContent = `⚠️ You changed ${changed.length} sliders (${changed.map((q) => q.label).join(', ')}). For a fair test, change only one at a time. Reading recorded anyway.`; } else { msg.className = 'aflash ok'; msg.textContent = `Reading ${nb.rows.length + 1} recorded (you changed ${changed[0].label}).`; if (nb.rows.length === 1) { nb.x = changed[0].id; pane.querySelector('#nx').value = nb.x; } } } else { msg.className = 'aflash ok'; msg.textContent = 'Reading 1 recorded. Now change ONE slider and record again.'; }
      nb.rows.push(row); save(); redraw();
    });
    pane.querySelector('#nundo').addEventListener('click', () => { nb.rows.pop(); save(); redraw(); });
    pane.querySelector('#nclr').addEventListener('click', () => { if (!nb.rows.length || confirm('Delete all readings?')) { nb.rows = []; save(); redraw(); } });
    pane.querySelector('#ncsv').addEventListener('click', () => { const head = P.map((q) => q.label + (q.unit ? ' (' + q.unit + ')' : '')).concat(outs.map((r) => r[0] + (r[2] ? ' (' + r[2] + ')' : ''))); const lines = [head].concat(nb.rows.map((r) => P.map((q) => r.p[q.id]).concat(r.y))); const csv = lines.map((l) => l.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n'); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'CHP-notebook-' + m.id + '.csv'; document.body.appendChild(a); a.click(); a.remove(); });
    ['ny', 'nx', 'ntf'].forEach((id) => pane.querySelector('#' + id).addEventListener('change', (e) => { nb[id === 'ny' ? 'y' : id === 'nx' ? 'x' : 'tf'] = e.target.value; save(); redraw(); }));
    redraw();
  }
  CHP.renderNotebook = renderNotebook;

  /* ================= printable worksheet ================= */
  CHP.printWorksheet = function (ids, title, opts) {
    opts = opts || {}; const mods = ids.map((id) => CHP.modules.find((x) => x.id === id)).filter(Boolean); if (!mods.length) return;
    const nQ = opts.questions || 5, keys = [];
    const sec = mods.map((m, mi) => {
      const L = (CHP.LEARN || {})[m.id] || {}, ex = (L.ex || [])[0], rows = CHP.guideRows ? CHP.guideRows(m).filter((r) => r.show !== '—').slice(0, 14) : [];
      const qs = []; for (let i = 0; i < nQ; i++) { try { qs.push(m.practice()); } catch (e) { /* skip */ } }
      const ch = m.subject === 'physics' ? makeChallenge(m, 1, 7) : null;
      keys.push({ m, qs, ch });
      return `<section class="ws"><h2>${mi + 1}. ${esc(m.title)} <small>${esc(m.year)} · ${esc(m.topic)}</small></h2><div class="wf">${m.formula}</div><p>${m.summary}</p>
        ${rows.length ? `<h3>Understand every character</h3><table><tr><th>Character</th><th>Say it as</th><th>Meaning</th></tr>${rows.map((r) => `<tr><td class="c">${r.show}</td><td>${r.read || ''}</td><td>${r.mean.replace(/<span class="tinline">|<\/span>/g, '')}</td></tr>`).join('')}</table>` : ''}
        ${ex ? `<h3>Worked example: ${esc(ex.title)}</h3><p>${ex.text}</p><ol>${(ex.steps || []).map((s) => `<li>${s}</li>`).join('')}</ol><p><b>Answer: ${f(ex.answer)} ${esc(ex.unit || '')}</b></p>` : ''}
        <h3>Your turn</h3><p class="hint">For each question: write what you know, the formula, the numbers put in, and the answer with its unit.</p>
        ${qs.map((q, i) => `<div class="q"><b>${i + 1}.</b> ${q.q}<div class="lines"></div></div>`).join('')}
        ${ch ? `<div class="q"><b>Challenge.</b> Find a value of ${esc(ch.free[0].label.toLowerCase())} that makes the ${esc(ch.label.toLowerCase())} equal to ${f(ch.target)} ${esc(ch.unit)}${ch.locked.length ? ', when ' + ch.locked.map((q) => `${esc(q.label.toLowerCase())} = ${f(ch.goal[q.id])} ${esc(q.unit || '')}`).join(' and ') : ''}.<div class="lines"></div></div>` : ''}
        <div class="q"><b>Explain.</b> In your own words, what does each letter in the formula stand for, and why is this the right formula?<div class="lines"></div></div></section>`;
    }).join('');
    const key = keys.map(({ m, qs, ch }, mi) => `<h3>${mi + 1}. ${esc(m.title)}</h3><ol>${qs.map((q) => `<li><b>${f(q.answer)} ${esc(q.unit || '')}</b>${q.solution ? ' — ' + q.solution.join('; ') : ''}</li>`).join('')}</ol>${ch ? `<p>Challenge: ${esc(ch.free[0].label)} = ${f(ch.goal[ch.free[0].id])} ${esc(ch.free[0].unit || '')}</p>` : ''}`).join('');
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(title || 'CHP worksheet')}</title><style>
      body{font-family:Georgia,'Times New Roman',serif;color:#111;margin:24px;font-size:13.5px;line-height:1.45}h1{font-size:20px;margin:0}h2{font-size:17px;border-bottom:2px solid #4338ca;padding-bottom:3px;margin-top:22px}h2 small{font-weight:normal;color:#555;font-size:12px}h3{font-size:14px;margin:12px 0 4px}
      .head{display:grid;grid-template-columns:2fr 1fr 1fr;gap:10px;margin:12px 0 4px}.head div{border-bottom:1px solid #999;padding:14px 0 2px;font-size:12px;color:#444}.wf{font-size:20px;text-align:center;border:1px solid #c7d2fe;border-radius:8px;padding:8px;margin:8px 0}
      table{border-collapse:collapse;width:100%;font-size:12.5px}th,td{border:1px solid #bbb;padding:4px 6px;text-align:left;vertical-align:top}td.c{text-align:center;font-size:16px;white-space:nowrap}.q{margin:10px 0;break-inside:avoid}.lines{height:64px;background:repeating-linear-gradient(transparent,transparent 20px,#ccc 21px)}.hint{color:#555;font-style:italic}
      .key{page-break-before:always}.frac{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center}.frac>span:first-child{border-bottom:1px solid #111}.ws{break-inside:auto}.foot{color:#777;font-size:11px;margin-top:20px}
      @media print{body{margin:12mm}.noprint{display:none}}</style></head><body>
      <div class="noprint" style="text-align:right"><button onclick="window.print()">🖨️ Print</button></div>
      <h1>${esc(title || 'CHP Learning Lab worksheet')}</h1><div class="head"><div>Name</div><div>Class</div><div>Date</div></div>
      ${sec}<div class="foot">CHP Learning Lab · Chemistry, Physics &amp; Computing</div>
      <div class="key"><h1>Answer key</h1>${key}</div></body></html>`;
    const w = window.open('', '_blank');
    if (w) { w.document.open(); w.document.write(html); w.document.close(); setTimeout(() => { try { w.focus(); } catch (e) { /* ignore */ } }, 200); return; }
    const fr = document.createElement('iframe'); fr.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0'; document.body.appendChild(fr); fr.contentDocument.open(); fr.contentDocument.write(html); fr.contentDocument.close(); setTimeout(() => { fr.contentWindow.focus(); fr.contentWindow.print(); setTimeout(() => fr.remove(), 2000); }, 400);
  };
  CHP.makeChallenge = makeChallenge;
})();
