/* CHP Virtual Chemistry Lab: drag chemicals into a beaker and watch them react. */
(function () {
  'use strict';
  const U = CHP.util;
  const IND = ['#d7263d', '#e8432c', '#f26b1d', '#f99a1c', '#fcc419', '#e9d91b', '#c3d92a', '#7cc242', '#3fae49', '#1f9e89', '#1f78b4', '#2b59c3', '#4a3fb8', '#5b2a9e', '#4a1d7a'];
  const indColor = (ph) => { const i = U.clamp(Math.floor(ph), 0, 13); return U.mix(IND[i], IND[i + 1], U.clamp(ph - i, 0, 1)); };

  /* ---------- the chemical shelf ---------- */
  const SHELF = [
    ['Acids and bases', [
      { id: 'hcl', name: 'Hydrochloric acid', f: 'HCl (aq)', kind: 'liquid', col: '#f1f5f9', acid: 0.002 },
      { id: 'vinegar', name: 'Vinegar', f: 'CH₃COOH (aq)', kind: 'liquid', col: '#fef9c3', acid: 0.001, weak: true },
      { id: 'naoh', name: 'Sodium hydroxide', f: 'NaOH (aq)', kind: 'liquid', col: '#f1f5f9', base: 0.002 },
      { id: 'limewater', name: 'Limewater', f: 'Ca(OH)₂ (aq)', kind: 'liquid', col: '#f8fafc', base: 0.0008 },
      { id: 'water', name: 'Distilled water', f: 'H₂O', kind: 'liquid', col: '#e0f2fe' },
    ]],
    ['Indicators', [
      { id: 'univ', name: 'Universal indicator', f: 'a few drops', kind: 'drops', col: '#7cc242' },
      { id: 'phph', name: 'Phenolphthalein', f: 'a few drops', kind: 'drops', col: '#f8fafc' },
      { id: 'litmus', name: 'Litmus', f: 'a few drops', kind: 'drops', col: '#7c3aed' },
    ]],
    ['Metals', [
      { id: 'mg', name: 'Magnesium ribbon', f: 'Mg (s)', kind: 'solid', col: '#d1d5db' },
      { id: 'zn', name: 'Zinc granules', f: 'Zn (s)', kind: 'solid', col: '#9ca3af' },
      { id: 'fe', name: 'Iron nail', f: 'Fe (s)', kind: 'solid', col: '#6b7280' },
      { id: 'cu', name: 'Copper turnings', f: 'Cu (s)', kind: 'solid', col: '#b45309' },
    ]],
    ['Salts and solids', [
      { id: 'cuso4', name: 'Copper(II) sulfate', f: 'CuSO₄ (aq)', kind: 'liquid', col: '#3b82f6' },
      { id: 'agno3', name: 'Silver nitrate', f: 'AgNO₃ (aq)', kind: 'liquid', col: '#f8fafc' },
      { id: 'nacl', name: 'Salt solution', f: 'NaCl (aq)', kind: 'liquid', col: '#f8fafc' },
      { id: 'caco3', name: 'Marble chips', f: 'CaCO₃ (s)', kind: 'solid', col: '#f5f5f4' },
      { id: 'nahco3', name: 'Baking soda', f: 'NaHCO₃ (s)', kind: 'solid', col: '#ffffff' },
      { id: 'h2o2', name: 'Hydrogen peroxide', f: 'H₂O₂ (aq)', kind: 'liquid', col: '#f0f9ff' },
      { id: 'mno2', name: 'Manganese(IV) oxide', f: 'MnO₂ (s)', kind: 'solid', col: '#1f2937' },
      { id: 'starch', name: 'Starch solution', f: 'starch (aq)', kind: 'liquid', col: '#f8fafc' },
      { id: 'iodine', name: 'Iodine solution', f: 'I₂ (aq)', kind: 'liquid', col: '#b45309' },
    ]],
    ['Gas tests', [
      { id: 'lit', name: 'Lighted splint', f: 'tests for H₂ and CO₂', kind: 'tool', col: '#f97316' },
      { id: 'glow', name: 'Glowing splint', f: 'tests for O₂', kind: 'tool', col: '#ef4444' },
    ]],
  ];
  const BY = {}; SHELF.forEach(([, items]) => items.forEach((c) => (BY[c.id] = c)));

  const CHALLENGES = [
    { id: 'neutral', t: 'Make a neutral solution (pH 6.5 to 7.5) using an acid and an alkali.', ok: (b) => b.has('naoh') && (b.has('hcl') || b.has('vinegar')) && Math.abs(b.ph() - 7) <= 0.5 },
    { id: 'pop', t: 'Make hydrogen gas and prove it with the squeaky-pop test.', ok: (b) => b.flags.pop },
    { id: 'relight', t: 'Make oxygen and relight a glowing splint.', ok: (b) => b.flags.relight },
    { id: 'milky', t: 'Turn limewater milky with carbon dioxide.', ok: (b) => b.flags.milky },
    { id: 'blueppt', t: 'Make a blue precipitate.', ok: (b) => b.flags.blueppt },
    { id: 'reactivity', t: 'Show that iron is more reactive than copper.', ok: (b) => b.flags.displaceFe },
    { id: 'starch', t: 'Show that starch is present using iodine.', ok: (b) => b.flags.starch },
  ];

  /* ---------- beaker state ---------- */
  function newBeaker() {
    return {
      vol: 0, acid: 0, base: 0, weakOnly: true, items: {}, solids: {}, flags: {}, done: {}, gas: { H2: 0, CO2: 0, O2: 0 }, temp: 22, ppt: [], tint: null, milky: 0, coat: {}, starchBlue: false,
      has(id) { return !!this.items[id]; },
      ph() {
        const V = Math.max(this.vol, 1) / 1000, net = this.acid - this.base;
        if (net > 1e-7) { const p = -Math.log10(net / V); return Math.max(this.weakOnly ? 2.9 : 0.5, p); }
        if (net < -1e-7) return Math.min(13.5, 14 + Math.log10(-net / V));
        if (this.has('cuso4') && !this.done.cuDisplaced) return 4.5;
        if (this.solids.nahco3 > 0) return 8.3;
        return this.vol ? 7 : 7;
      },
    };
  }

  let B, log, ctxL = null, raf = 0, last = 0, t = 0, pours = [], bubbles = [], particles = [];

  function render(app) {
    B = newBeaker(); log = []; pours = []; bubbles = []; particles = [];
    app.innerHTML = `
      <div class="chem" id="lab">
        <div class="wrap crumbs"><button data-home>All formulas</button><span>/</span><span>Chemistry lab</span></div>
        <div class="wrap mhead"><div><div class="tag">Virtual laboratory · S1–S6 chemistry</div><h1>Chemistry lab</h1><p class="inwords">Drag a chemical from the shelf onto the beaker (or tap it) and watch what happens. Every reaction shows what you see, the equation and why it happens.</p></div>
          <div class="mnav"><a class="btn primary" href="#chemprojects">Real-life projects</a><a class="btn" href="#elements">Periodic table &amp; mixer</a><button class="btn" id="labundo">Undo last</button><button class="btn primary" id="labempty">Empty the beaker</button></div></div>
        <div class="wrap labgrid">
          <aside class="shelf" aria-label="Chemical shelf">
            ${SHELF.map(([g, items]) => `<div class="shelf-g"><div class="shelf-h">${g}</div>${items.map((c) => `<button class="chemchip" data-chem="${c.id}" aria-label="Add ${c.name}"><span class="bottle ${c.kind}" style="--c:${c.col}"></span><span class="cc-t"><b>${c.name}</b><small>${c.f}</small></span></button>`).join('')}</div>`).join('')}
          </aside>
          <section class="panel benchpanel">
            <div class="bench"><canvas id="labcv" role="img" aria-label="Beaker on the lab bench"></canvas><div class="dropzone" id="dropzone">Drop here</div></div>
            <div class="meters">
              <div class="meter"><small>pH</small><b id="mph">7.0</b><span id="mphbar" class="phbar"></span></div>
              <div class="meter"><small>Temperature</small><b id="mtemp">22 °C</b></div>
              <div class="meter"><small>Volume</small><b id="mvol">0 mL</b></div>
              <div class="meter"><small>Contents</small><b id="mitems" class="mitems">empty</b></div>
            </div>
          </section>
          <aside class="labside">
            <div class="panel"><div class="sub-h">Challenges</div><ul class="chal" id="chal"></ul></div>
            <div class="panel"><div class="sub-h">Observations</div><div class="obs" id="obs"><p class="muted-p">Nothing yet. Start by adding hydrochloric acid and a few drops of universal indicator.</p></div></div>
          </aside>
        </div>
        <div class="wrap safety"><b>Safety in a real lab:</b> wear goggles, never taste chemicals, add acid to water (not water to acid), and test gases only in small amounts with a teacher present. This virtual lab lets you explore safely first.</div>
      </div>`;
    app.querySelector('[data-home]').addEventListener('click', () => (location.hash = 'home'));
    document.getElementById('labempty').addEventListener('click', () => { B = newBeaker(); log = []; particles = []; bubbles = []; updateUI(); });
    document.getElementById('labundo').addEventListener('click', undo);
    setupDrag();
    const cv = document.getElementById('labcv');
    ctxL = cv.getContext('2d');
    sizeLab(); window.addEventListener('resize', sizeLab);
    updateUI();
    last = 0; raf = requestAnimationFrame(loop);
    CHP.pageStop = () => { cancelAnimationFrame(raf); window.removeEventListener('resize', sizeLab); ctxL = null; };
  }

  let history = [];
  function snapshot() { history.push(JSON.stringify({ B: { ...B, has: undefined, ph: undefined }, log })); if (history.length > 20) history.shift(); }
  function undo() {
    const s = history.pop(); if (!s) return;
    const o = JSON.parse(s), nb = newBeaker(); Object.assign(nb, o.B); nb.has = newBeaker().has; nb.ph = newBeaker().ph; B = nb; log = o.log; particles = []; updateUI();
  }

  /* ---------- drag and drop (works with mouse and touch) ---------- */
  function setupDrag() {
    const zone = () => document.getElementById('labcv').getBoundingClientRect();
    document.querySelectorAll('[data-chem]').forEach((chip) => {
      chip.addEventListener('pointerdown', (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        e.preventDefault(); document.body.classList.add('dragging');
        const id = chip.dataset.chem, c = BY[id], sx = e.clientX, sy = e.clientY; let ghost = null, moved = false;
        const move = (ev) => {
          if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 6) {
            moved = true; ghost = document.createElement('div'); ghost.className = 'ghost'; ghost.innerHTML = `<span class="bottle ${c.kind}" style="--c:${c.col}"></span>${c.name}`; document.body.appendChild(ghost);
            document.getElementById('dropzone').classList.add('show');
          }
          if (ghost) { ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px'; const r = zone(); document.getElementById('dropzone').classList.toggle('hot', ev.clientX > r.left && ev.clientX < r.right && ev.clientY > r.top && ev.clientY < r.bottom); }
        };
        const up = (ev) => {
          window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); document.body.classList.remove('dragging');
          document.getElementById('dropzone').classList.remove('show', 'hot');
          if (ghost) ghost.remove();
          if (!moved) { add(id); return; }
          const r = zone(); if (ev.clientX > r.left && ev.clientX < r.right && ev.clientY > r.top && ev.clientY < r.bottom) add(id);
        };
        window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
      });
      chip.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); add(chip.dataset.chem); } });
    });
  }

  /* ---------- adding a chemical and the reaction rules ---------- */
  function note(title, see, eq, why, kind) { log.unshift({ title, see, eq, why, kind: kind || 'react' }); }
  function add(id) {
    const c = BY[id]; if (!c) return;
    if (c.kind !== 'tool' && B.vol >= 200 && c.kind !== 'solid' && c.kind !== 'drops') { note('Beaker is full', 'There is no room for more liquid.', '', 'Empty the beaker to start a new experiment.', 'info'); updateUI(); return; }
    snapshot();
    pours.push({ c, t: 0 });
    if (c.kind === 'tool') return gasTest(id);
    if (c.kind === 'liquid') { B.vol += 20; B.temp = (B.temp * (B.vol - 20) + 22 * 20) / B.vol; }
    if (c.kind === 'drops') B.vol += 2;
    if (c.acid) { B.acid += c.acid; if (!c.weak) B.weakOnly = false; }
    if (c.base) B.base += c.base;
    if (c.kind === 'solid') B.solids[id] = (B.solids[id] || 0) + 1;
    const first = !B.items[id]; B.items[id] = (B.items[id] || 0) + 1;
    if (first && c.kind === 'drops') note(c.name + ' added', indicatorText(id), '', 'Indicators are dyes that change colour with pH.', 'info');
    react();
    updateUI();
  }
  function indicatorText(id) {
    const ph = B.ph();
    if (id === 'univ') return 'The liquid turns ' + phWord(ph) + ' (pH about ' + ph.toFixed(1) + ').';
    if (id === 'phph') return ph > 8.2 ? 'The liquid turns pink: it is alkaline.' : 'It stays colourless: the liquid is not alkaline.';
    return ph < 6 ? 'Litmus turns red: the liquid is acidic.' : ph > 8 ? 'Litmus turns blue: the liquid is alkaline.' : 'Litmus stays purple: about neutral.';
  }
  const phWord = (ph) => (ph < 3 ? 'red' : ph < 5 ? 'orange' : ph < 6.5 ? 'yellow' : ph <= 7.5 ? 'green' : ph < 10 ? 'blue' : 'purple');
  const acidHere = () => B.acid - B.base > 1e-6;
  function useAcid(mol) { const free = B.acid - B.base; B.acid -= Math.min(Math.max(free, 0), mol); }
  function react() {
    const d = B.done, has = (x) => B.has(x);
    const acidName = has('hcl') ? 'hydrochloric acid' : 'vinegar';
    // neutralisation
    if (has('naoh') && (has('hcl') || has('vinegar')) && !d.neut) { d.neut = true; B.temp += 3; note('Neutralisation', 'The mixture gets slightly warmer. With an indicator, the colour moves towards green as the pH nears 7.', 'HCl + NaOH → NaCl + H₂O', 'H⁺ ions from the acid and OH⁻ ions from the alkali join to make water, releasing heat.'); }
    // metals with acid
    [['mg', 'Magnesium', 'Mg + 2HCl → MgCl₂ + H₂', 8, 1.0, 'Fizzing! The magnesium ribbon gets smaller and the beaker becomes warm.'], ['zn', 'Zinc', 'Zn + 2HCl → ZnCl₂ + H₂', 4, 0.5, 'Steady bubbles form on the zinc.'], ['fe', 'Iron', 'Fe + 2HCl → FeCl₂ + H₂', 2, 0.25, 'Slow bubbles appear and the liquid turns pale green.']].forEach(([m, name, eq, heat, rate, see]) => {
      if (B.solids[m] > 0 && acidHere() && !d['acid_' + m]) { d['acid_' + m] = true; B.temp += heat; B.gas.H2 = Math.max(B.gas.H2, 6 * rate + 2); useAcid(0.001 * rate); if (m === 'fe') B.tint = '#bbf7d0'; note(name + ' + ' + acidName, see, eq, name + ' is above hydrogen in the reactivity series, so it pushes hydrogen out of the acid as hydrogen gas. Test it with a lighted splint.'); }
    });
    if (B.solids.cu > 0 && (has('hcl') || has('vinegar')) && !d.acid_cu) { d.acid_cu = true; note('Copper + ' + acidName, 'Nothing happens.', 'no reaction', 'Copper is below hydrogen in the reactivity series, so it cannot push hydrogen out of the acid.', 'info'); }
    // carbonates
    if (B.solids.caco3 > 0 && acidHere() && !d.carb) { d.carb = true; B.gas.CO2 = 8; useAcid(0.001); note('Marble chips + ' + acidName, 'Lots of fizzing on the marble chips.', 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂', 'Acids react with carbonates to make a salt, water and carbon dioxide. Test the gas with limewater or a lighted splint.'); }
    if (B.solids.nahco3 > 0 && acidHere() && !d.soda) { d.soda = true; B.gas.CO2 = 10; B.temp -= 2; useAcid(0.001); B.solids.nahco3 = 0; note('Baking soda + ' + acidName, 'Strong fizzing and foam; the beaker feels slightly cooler.', 'NaHCO₃ + HCl → NaCl + H₂O + CO₂', 'This is the same reaction that makes cakes rise. It takes in a little heat (endothermic).'); }
    // limewater test
    if (has('limewater') && (B.gas.CO2 > 0 || d.carb || d.soda) && !d.milky) { d.milky = true; B.flags.milky = true; B.milky = 1; note('Limewater turns milky', 'The clear limewater goes cloudy white.', 'Ca(OH)₂ + CO₂ → CaCO₃ + H₂O', 'Carbon dioxide makes insoluble calcium carbonate, the classic test for CO₂.'); }
    // displacement with copper sulfate
    [['fe', 'Iron', 'Fe + CuSO₄ → FeSO₄ + Cu', '#bbf7d0', 'The blue colour fades to pale green and the nail gets a brown coating of copper.', 'displaceFe'], ['zn', 'Zinc', 'Zn + CuSO₄ → ZnSO₄ + Cu', '#f1f5f9', 'The blue colour fades and brown copper forms on the zinc.', 'displaceZn'], ['mg', 'Magnesium', 'Mg + CuSO₄ → MgSO₄ + Cu', '#f1f5f9', 'The blue fades quickly, the beaker warms and copper appears.', 'displaceMg']].forEach(([m, name, eq, tint, see, fl]) => {
      if (B.solids[m] > 0 && has('cuso4') && !d['disp_' + m]) { d['disp_' + m] = true; d.cuDisplaced = true; B.flags[fl] = true; B.tint = tint; B.coat[m] = true; if (m === 'mg') B.temp += 5; note(name + ' + copper sulfate', see, eq, name + ' is more reactive than copper, so it displaces copper from its compound.'); }
    });
    if (B.solids.cu > 0 && has('cuso4') && !d.cucu) { d.cucu = true; note('Copper + copper sulfate', 'Nothing changes.', 'no reaction', 'A metal cannot displace itself.', 'info'); }
    // precipitates
    if (has('cuso4') && has('naoh') && !d.cuoh) { d.cuoh = true; B.flags.blueppt = true; addPpt('#2563eb', 70); note('Copper sulfate + sodium hydroxide', 'A pale blue solid (precipitate) forms and slowly sinks.', 'CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄', 'Copper(II) hydroxide does not dissolve in water, so it appears as a solid. This test identifies Cu²⁺ ions.'); }
    if (has('agno3') && (has('nacl') || has('hcl')) && !d.agcl) { d.agcl = true; addPpt('#ffffff', 80); note('Silver nitrate + chloride', 'A thick white precipitate forms.', 'AgNO₃ + NaCl → AgCl↓ + NaNO₃', 'Silver chloride is insoluble. This is the standard test for chloride ions.'); }
    if (has('agno3') && B.solids.cu > 0 && !d.agcu) { d.agcu = true; B.tint = '#bfdbfe'; B.coat.cu = true; note('Copper + silver nitrate', 'Shiny grey silver crystals grow on the copper and the liquid turns blue.', 'Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag', 'Copper is more reactive than silver, so it displaces silver.'); }
    // catalyst
    if (has('h2o2') && B.solids.mno2 > 0 && !d.o2) { d.o2 = true; B.gas.O2 = 10; B.temp += 4; note('Hydrogen peroxide + manganese(IV) oxide', 'Rapid bubbling. The black powder is still there afterwards.', '2H₂O₂ → 2H₂O + O₂ (MnO₂ catalyst)', 'MnO₂ is a catalyst: it speeds up the breakdown of hydrogen peroxide but is not used up. Test the gas with a glowing splint.'); }
    // starch test
    if (has('starch') && has('iodine') && !d.starch) { d.starch = true; B.flags.starch = true; B.starchBlue = true; note('Iodine + starch', 'The brown iodine turns blue-black.', 'starch + I₂ → blue-black complex', 'Iodine molecules fit inside the coiled starch chains, giving a deep blue-black colour. Used to test foods for starch.'); }
  }
  function gasTest(id) {
    const g = B.gas;
    if (id === 'lit') {
      if (g.H2 > 0) { B.flags.pop = true; note('Lighted splint: squeaky pop!', 'A small “pop” sound.', '2H₂ + O₂ → 2H₂O', 'Hydrogen burns rapidly with oxygen in the air. The squeaky pop is the test for hydrogen.'); }
      else if (g.CO2 > 0) note('Lighted splint goes out', 'The flame is put out.', '', 'Carbon dioxide does not support burning, which is why it is used in fire extinguishers.', 'info');
      else note('Lighted splint', 'It keeps burning normally.', '', 'No hydrogen or carbon dioxide is being given off right now.', 'info');
    } else {
      if (g.O2 > 0) { B.flags.relight = true; note('Glowing splint relights!', 'The glowing splint bursts back into flame.', '', 'Oxygen supports burning. Relighting a glowing splint is the test for oxygen.'); }
      else note('Glowing splint', 'It stays glowing or goes out.', '', 'No oxygen is being given off right now.', 'info');
    }
    updateUI();
  }
  function addPpt(col, n) { for (let i = 0; i < n; i++) particles.push({ x: Math.random(), y: Math.random() * 0.5, v: 0.05 + Math.random() * 0.1, col, settled: false }); B.ppt.push(col); }

  /* ---------- UI ---------- */
  function liquidColor() {
    const ph = B.ph();
    if (B.starchBlue) return '#1e1b4b';
    if (B.has('univ')) return indColor(ph);
    if (B.has('phph') && ph > 8.2) return '#ec4899';
    if (B.has('litmus')) return ph < 6 ? '#ef4444' : ph > 8 ? '#2563eb' : '#7c3aed';
    if (B.tint) return B.tint;
    if (B.has('cuso4')) return '#3b82f6';
    if (B.has('iodine')) return '#b45309';
    if (B.has('vinegar')) return '#fef9c3';
    return '#dbeafe';
  }
  function updateUI() {
    const ph = B.ph();
    const set = (id, v) => { const e = document.getElementById(id); if (e) e.innerHTML = v; };
    set('mph', B.vol ? ph.toFixed(1) : '—'); set('mtemp', B.temp.toFixed(0) + ' °C'); set('mvol', Math.round(B.vol) + ' mL');
    const bar = document.getElementById('mphbar'); if (bar) bar.style.background = B.vol ? indColor(ph) : 'var(--line)';
    set('mitems', Object.keys(B.items).length ? Object.keys(B.items).map((k) => (BY[k].kind === 'drops' ? BY[k].name : BY[k].f.split(' (')[0])).join(', ') : 'empty');
    const obs = document.getElementById('obs');
    if (obs) obs.innerHTML = log.length ? log.slice(0, 12).map((o) => `<article class="ob ${o.kind}"><b>${o.title}</b><p>${o.see}</p>${o.eq ? `<code>${o.eq}</code>` : ''}<p class="why">${o.why}</p></article>`).join('') : '<p class="muted-p">Nothing yet. Start by adding hydrochloric acid and a few drops of universal indicator.</p>';
    const ch = document.getElementById('chal');
    if (ch) {
      CHALLENGES.forEach((c) => { if (c.ok(B)) store(c.id); });
      ch.innerHTML = CHALLENGES.map((c) => `<li class="${got(c.id) ? 'done' : ''}"><span class="tick">${got(c.id) ? '✓' : ''}</span>${c.t}</li>`).join('');
    }
  }
  const KEY = 'chp:labdone';
  const got = (id) => { try { return (JSON.parse(localStorage.getItem(KEY) || '{}'))[id]; } catch (e) { return sessionGot[id]; } };
  const sessionGot = {};
  const store = (id) => { sessionGot[id] = true; try { const o = JSON.parse(localStorage.getItem(KEY) || '{}'); o[id] = true; localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* storage unavailable */ } };

  /* ---------- drawing ---------- */
  let LW = 0, LH = 0;
  function sizeLab() {
    const cv = document.getElementById('labcv'); if (!cv) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2), r = cv.getBoundingClientRect();
    LW = r.width; LH = r.height; cv.width = Math.round(LW * dpr); cv.height = Math.round(LH * dpr); ctxL.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function loop(ts) {
    if (!ctxL) return;
    const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; last = ts; t += dt;
    Object.keys(B.gas).forEach((k) => (B.gas[k] = Math.max(0, B.gas[k] - dt * 0.6)));
    B.temp += (22 - B.temp) * dt * 0.02;
    if (Math.round(t * 2) % 2 === 0) { const e = document.getElementById('mtemp'); if (e) e.textContent = B.temp.toFixed(0) + ' °C'; }
    draw(dt);
    raf = requestAnimationFrame(loop);
  }
  function draw(dt) {
    const c = ctxL, W = LW, H = LH, INK = '#1f2937';
    c.clearRect(0, 0, W, H);
    // bench and wall
    c.fillStyle = '#eef2f7'; c.fillRect(0, 0, W, H); c.fillStyle = '#a16207'; c.fillRect(0, H * 0.84, W, H * 0.16);
    for (let x = 0; x < W; x += 40) U.line(c, [[x, 0], [x, H * 0.84]], 'rgba(148,163,184,.15)', 1);
    const bw = Math.min(W * 0.42, 260), bh = Math.min(H * 0.62, 300), bx = W / 2 - bw / 2, by = H * 0.84 - bh;
    const fill = U.clamp(B.vol / 200, 0, 1), lvl = by + bh - bh * 0.92 * fill;
    // liquid
    if (B.vol > 0) {
      const col = liquidColor();
      c.fillStyle = U.alpha(col, 0.78); c.fillRect(bx + 4, lvl, bw - 8, by + bh - lvl - 4);
      if (B.milky > 0) { c.fillStyle = 'rgba(255,255,255,.65)'; c.fillRect(bx + 4, lvl, bw - 8, by + bh - lvl - 4); }
      c.fillStyle = U.alpha('#ffffff', 0.35); c.fillRect(bx + 4, lvl, bw - 8, 3);
    }
    // solids at the bottom
    const floor = by + bh - 8; let sx = bx + 22;
    const solidDraw = (id, fn) => { if (B.solids[id] > 0) { fn(sx); sx += 46; } };
    solidDraw('mg', (x) => { const fade = B.done.acid_mg ? Math.max(0.15, 1 - (t % 50) / 60) : 1; U.line(c, [[x, floor], [x + 34 * fade, floor - 14 * fade]], B.coat.mg ? '#92400e' : '#cbd5e1', 4); });
    solidDraw('zn', (x) => { for (let i = 0; i < 5; i++) K.circle(c, x + i * 7, floor - 3 - (i % 2) * 4, 4, B.coat.zn ? '#92400e' : '#9ca3af', INK, 1); });
    solidDraw('fe', (x) => { c.save(); c.translate(x + 18, floor - 6); c.rotate(-0.25); K.rr(c, -18, -2, 36, 5, 2, B.coat.fe ? '#9a3412' : '#6b7280', INK, 1); K.rr(c, -22, -4, 6, 9, 2, B.coat.fe ? '#9a3412' : '#6b7280', INK, 1); c.restore(); });
    solidDraw('cu', (x) => { for (let i = 0; i < 4; i++) U.line(c, [[x + i * 8, floor], [x + i * 8 + 6, floor - 10]], B.coat.cu ? '#d1d5db' : '#b45309', 3); });
    solidDraw('caco3', (x) => { for (let i = 0; i < 4; i++) K.rr(c, x + i * 9, floor - 9 - (i % 2) * 3, 8, 8, 2, '#f5f5f4', INK, 1); });
    solidDraw('nahco3', (x) => { c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(x + 16, floor - 2, 18, 5, 0, 0, 7); c.fill(); });
    solidDraw('mno2', (x) => { c.fillStyle = '#111827'; c.beginPath(); c.ellipse(x + 16, floor - 2, 16, 4, 0, 0, 7); c.fill(); });
    // bubbles
    const gasTotal = B.gas.H2 + B.gas.CO2 + B.gas.O2;
    if (dt > 0 && B.vol > 0 && Math.random() < Math.min(1, gasTotal * 0.25)) for (let i = 0; i < Math.ceil(gasTotal / 4); i++) bubbles.push({ x: bx + 18 + Math.random() * (bw - 36), y: floor - 4, r: 2 + Math.random() * 3 });
    bubbles.forEach((b) => (b.y -= (40 + b.r * 10) * dt));
    bubbles = bubbles.filter((b) => b.y > lvl);
    bubbles.forEach((b) => { c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 1.2; c.beginPath(); c.arc(b.x, b.y, b.r, 0, 7); c.stroke(); });
    if (B.gas.CO2 > 3 && B.vol > 0) { c.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 8; i++) { c.beginPath(); c.arc(bx + 20 + i * ((bw - 40) / 7), lvl - 2, 6 + Math.sin(t * 5 + i) * 2, 0, 7); c.fill(); } }
    // precipitate
    particles.forEach((p) => { if (!p.settled) { p.y += p.v * dt; if (p.y > 0.97) { p.y = 0.97; p.settled = true; } } const py = lvl + (floor - lvl) * p.y; if (B.vol > 0) U.dot(c, bx + 8 + p.x * (bw - 16), py, 2.4, p.col); });
    // glass
    c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(bx - 8, by); c.lineTo(bx, by + 8); c.lineTo(bx, by + bh); c.lineTo(bx + bw, by + bh); c.lineTo(bx + bw, by + 8); c.lineTo(bx + bw + 8, by); c.stroke();
    for (let k = 1; k <= 4; k++) { const y = by + bh - (bh * 0.92 * k) / 5; U.line(c, [[bx + bw - 22, y], [bx + bw - 4, y]], 'rgba(31,41,55,.5)', 1.5); U.text(c, k * 40 + ' mL', bx + bw - 26, y, { size: 9, color: 'rgba(31,41,55,.7)', align: 'right' }); }
    c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(bx + 10, by + 14, 8, bh - 30);
    // pouring animations
    pours.forEach((pr) => (pr.t += dt));
    pours = pours.filter((pr) => pr.t < 1.1);
    pours.forEach((pr) => {
      const k = pr.t, x = W / 2 + 30, top = 20;
      if (pr.c.kind === 'tool') {
        const y = by - 20 + Math.sin(k * 3) * 4; U.line(c, [[x + 30, y - 40], [x - 10, y]], '#a16207', 5);
        if (pr.c.id === 'lit' || B.flags.relight) K.flame(c, x - 12, y + 2, 1, t);
        else U.dot(c, x - 10, y, 4, '#ef4444');
        if (pr.c.id === 'lit' && B.flags.pop && k < 0.5) U.text(c, 'POP!', x - 40, y - 30, { size: 22, weight: 800, color: '#dc2626' });
        return;
      }
      K.rr(c, x, top, 26, 46, 6, pr.c.col, INK, 2);
      if (pr.c.kind === 'solid') { const y = U.lerp(top + 46, floor - 6, Math.min(1, k * 1.6)); U.dot(c, x + 6, y, 4, pr.c.col === '#ffffff' ? '#e5e7eb' : pr.c.col); }
      else if (k < 0.8) { c.strokeStyle = U.alpha(pr.c.col === '#f8fafc' || pr.c.col === '#f1f5f9' ? '#93c5fd' : pr.c.col, 0.9); c.lineWidth = pr.c.kind === 'drops' ? 2 : 5; c.beginPath(); c.moveTo(x + 2, top + 46); c.quadraticCurveTo(x - 10, top + 80, x - 4, lvl); c.stroke(); }
    });
    // steam if hot
    if (B.temp > 28 && B.vol > 0) for (let i = 0; i < 3; i++) { const ph = (t * 0.6 + i / 3) % 1; c.strokeStyle = `rgba(148,163,184,${0.6 * (1 - ph)})`; c.lineWidth = 3; c.beginPath(); c.arc(bx + bw * (0.3 + i * 0.2), by - ph * 40, 5 + ph * 6, 0, 7); c.stroke(); }
    // thermometer in beaker
    const tx = bx + bw - 34; K.rr(c, tx, by - 30, 8, bh - 10, 4, '#ffffff', INK, 1.5); const tf = U.clamp((B.temp - 10) / 40, 0.05, 1); K.rr(c, tx + 2, by - 30 + (bh - 14) * (1 - tf), 4, (bh - 14) * tf, 2, '#ef4444', null);
  }
  const K = CHP.toon;

  CHP.PAGES = CHP.PAGES || {};
  CHP.PAGES.lab = { title: 'Chemistry lab', render };
})();
