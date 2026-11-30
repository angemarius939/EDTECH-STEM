/* CHP 3D real-life view for every formula.
   Formulas with a hand-built scene (CHP.SCENES[id]) keep it; every other formula gets a 3D world that
   matches its real-life setting, with moving objects and a live "result tower" that grows and shrinks
   as the learner moves the sliders. */
(function () {
  'use strict';
  const U = CHP.util, f = U.fmt;
  const SUBJ = { physics: 'lab', chemistry: 'lab', computing: 'school' };
  const GROUND = { road: 0x8fbf78, farm: 0x9bc27f, lake: 0x8fbf78, space: 0x1e293b, night: 0x334155, lab: 0x9ca3af, kitchen: 0xb08d6a, room: 0xa98f72, phone: 0xa98f72, market: 0xc9b38f, clinic: 0xcbd5c0, school: 0x9bc27f, factory: 0xa8a29e, power: 0x9bc27f, sport: 0x5fa35a, out: 0x9cc48a };
  const cache = {};
  const hue = (id) => { let h = 0; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; return (h % 360) / 360; };
  const idCol = (id, l = 0.5) => new THREE.Color().setHSL(hue(id), 0.65, l);
  const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  const plain = (x) => String(x).replace(/<sup>([^<]*)<\/sup>/g, (a, b) => b.split('').map((c) => SUP[c] || c).join('')).replace(/<[^>]+>/g, '');

  function world(key, H, scene, s, C) {
    const T = THREE, add = (o, x, y, z) => { o.position.set(x, y, z); scene.add(o); return o; };
    const rnd = U.seeded(key.length * 7 + 3);
    s.anim = [];
    const trees = (n, r0, r1) => { for (let i = 0; i < n; i++) { const a = rnd() * Math.PI * 2, r = r0 + rnd() * (r1 - r0); const t = H.tree(Math.cos(a) * r, Math.sin(a) * r, 0.7 + rnd() * 0.6); scene.add(t); s.anim.push((tt) => (t.rotation.z = Math.sin(tt * 1.2 + i) * 0.03)); } };
    const person = (x, z, col, walk) => {
      const g = new T.Group(); const body = H.cyl(0.35, 0.4, 1.3, col, 12); body.position.y = 1.15; g.add(body);
      const head = H.ball(0.3, 0x8d5524); head.position.y = 2.1; g.add(head);
      const l1 = H.cyl(0.1, 0.1, 0.6, 0x1f2937, 8), l2 = l1.clone(); l1.position.set(-0.15, 0.3, 0); l2.position.set(0.15, 0.3, 0); g.add(l1, l2);
      add(g, x, 0, z); const ph = rnd() * 6;
      s.anim.push((tt) => { g.position.y = Math.abs(Math.sin(tt * 3 + ph)) * 0.08; if (walk) { const a = tt * 0.25 + ph; g.position.x = x + Math.cos(a) * walk; g.position.z = z + Math.sin(a) * walk; g.rotation.y = -a; } });
      return g;
    };
    const building = (x, z, w, h, d, col, roof) => { const b = add(H.box(w, h, d, col), x, h / 2, z); if (roof) { const r = H.mesh(new T.ConeGeometry(Math.max(w, d) * 0.75, h * 0.5, 4), H.std(roof)); r.rotation.y = Math.PI / 4; add(r, x, h + h * 0.25, z); } return b; };
    const smoke = (x, y, z, col = 0xcbd5e1) => { for (let k = 0; k < 6; k++) { const p = add(H.ball(0.5, col, { transparent: true, opacity: 0.6 }), x, y, z); p.castShadow = false; s.anim.push((tt) => { const ph = (tt * 0.25 + k / 6) % 1; p.position.set(x + Math.sin(ph * 6 + k) * 0.6, y + ph * 6, z); p.scale.setScalar(0.6 + ph * 1.6); p.material.opacity = 0.6 * (1 - ph); }); } };
    switch (key) {
      case 'road': {
        add(H.box(80, 0.06, 6, 0x3f4652), 0, 0.03, 6).receiveShadow = true;
        for (let x = -38; x < 40; x += 4) { const d = add(H.box(1.8, 0.07, 0.2, 0xf8fafc), x, 0.06, 6); d.castShadow = false; }
        [[0xdc2626, 1], [0xf59e0b, -1]].forEach(([col, dir], k) => { const car = new T.Group(); const b = H.box(3.6, 1.2, 1.8, col); b.position.y = 0.9; car.add(b); const top = H.box(2, 0.8, 1.6, 0xdbeafe); top.position.set(-0.2, 1.8, 0); car.add(top); add(car, 0, 0, 6 + dir * 1.5); s.anim.push((tt) => { car.position.x = (((tt * 6 * dir + k * 40) % 80) + 80) % 80 - 40; car.rotation.y = dir > 0 ? 0 : Math.PI; }); });
        trees(26, 14, 34); for (let i = 0; i < 4; i++) H.house && scene.add(Object.assign(H.house(-24 + i * 14, -10, i), {}));
        break;
      }
      case 'farm': {
        for (let r = 0; r < 9; r++) for (let c = 0; c < 14; c++) { const pl = add(H.cyl(0.05, 0.25, 0.8 + rnd() * 0.4, 0x4d9a3a, 6), -14 + c * 2, 0.45, -16 + r * 1.6); s.anim.push((tt) => (pl.rotation.z = Math.sin(tt * 1.6 + c * 0.5 + r) * 0.08)); }
        building(14, -8, 5, 3, 4, 0xe7d3b0, 0x9a3412); trees(18, 18, 34); person(-8, 4, 0x16a34a, 3); person(4, 2, 0x7c3aed, 0);
        break;
      }
      case 'lake': {
        const w = add(H.mesh(new T.PlaneGeometry(70, 30, 40, 16), H.water(0x3b82f6, 0.75), false, true), 0, 0.4, -6); w.rotation.x = -Math.PI / 2;
        const pos = w.geometry.attributes.position; s.anim.push((tt) => { for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin(pos.getX(i) * 0.35 + tt * 2) * 0.12 + Math.cos(pos.getY(i) * 0.5 + tt * 1.5) * 0.08); pos.needsUpdate = true; });
        const boat = new T.Group(); const hull = H.box(5, 0.8, 1.8, 0xf8fafc); hull.position.y = 0.5; boat.add(hull); const cab = H.box(1.8, 1, 1.4, 0x2563eb); cab.position.set(-0.6, 1.4, 0); boat.add(cab); add(boat, 0, 0, -6);
        s.anim.push((tt) => { boat.position.x = Math.sin(tt * 0.2) * 20; boat.position.y = Math.sin(tt * 2) * 0.12; boat.rotation.z = Math.sin(tt * 1.7) * 0.04; boat.rotation.y = Math.cos(tt * 0.2) > 0 ? 0 : Math.PI; });
        trees(16, 22, 34); break;
      }
      case 'space': case 'night': {
        const g = new T.BufferGeometry(), pts = []; for (let i = 0; i < 900; i++) { const a = rnd() * 6.28, b = Math.acos(2 * rnd() - 1), r = 150 + rnd() * 50; pts.push(r * Math.sin(b) * Math.cos(a), Math.abs(r * Math.cos(b)), r * Math.sin(b) * Math.sin(a)); }
        g.setAttribute('position', new T.Float32BufferAttribute(pts, 3)); const stars = new T.Points(g, new T.PointsMaterial({ color: 0xffffff, size: 1.4 })); scene.add(stars); s.anim.push((tt) => (stars.rotation.y = tt * 0.01));
        if (key === 'space') { const pl = add(H.ball(6, 0x3b82f6), -14, 10, -14); const moon = add(H.ball(1.6, 0xd1d5db), 0, 10, -14); s.anim.push((tt) => { pl.rotation.y = tt * 0.3; moon.position.set(-14 + Math.cos(tt * 0.5) * 12, 10, -14 + Math.sin(tt * 0.5) * 12); }); }
        else { building(-10, -8, 6, 4, 5, 0x475569, 0x1e293b); const lamp = add(H.ball(0.5, 0xfde68a, { emissive: 0xfde68a, emissiveIntensity: 1 }), -6, 3, -5); s.anim.push((tt) => (lamp.material.emissiveIntensity = 0.7 + Math.sin(tt * 3) * 0.3)); trees(10, 16, 30); }
        break;
      }
      case 'lab': {
        add(H.box(40, 12, 0.4, 0xdcfce7), 0, 6, -12); add(H.box(0.4, 12, 24, 0xd1fae5), -20, 6, 0); add(H.box(16, 1, 5, 0x334155), 0, 1.5, -6); add(H.box(16, 2, 0.3, 0x475569), 0, 1, -3.6);
        for (let k = 0; k < 4; k++) add(H.box(2.4, 0.15, 1, 0x94a3b8), -15 + k * 0.1, 3 + k * 2, -11.4);
        [[-5, 0x60a5fa], [-1.5, 0x34d399], [2, 0xf472b6], [5.5, 0xfbbf24]].forEach(([x, col], k) => {
          add(H.cyl(0.8, 0.8, 2.2, 0xffffff, 20, { transparent: true, opacity: 0.25 }), x, 3.1, -6); const liq = add(H.cyl(0.75, 0.75, 1.2, col, 20, { transparent: true, opacity: 0.8 }), x, 2.6, -6);
          for (let b = 0; b < 4; b++) { const bub = add(H.ball(0.12, 0xffffff, { transparent: true, opacity: 0.8 }), x, 2.2, -6); bub.castShadow = false; s.anim.push((tt) => { const ph = (tt * 0.6 + b / 4 + k * 0.3) % 1; bub.position.set(x + Math.sin(ph * 8 + b) * 0.3, 2.1 + ph * 1.1, -6); }); }
          s.anim.push((tt) => (liq.scale.y = 1 + Math.sin(tt * 2 + k) * 0.04));
        });
        person(9, -3, 0xffffff, 0); break;
      }
      case 'kitchen': {
        add(H.box(10, 1.6, 4, 0xa16207), 0, 0.8, -5); const pot = add(H.cyl(1.2, 1, 1.4, 0x6b7280, 24), 0, 2.3, -5); smoke(0, 3.2, -5, 0xf1f5f9);
        for (let k = 0; k < 3; k++) { const fl = add(H.mesh(new T.ConeGeometry(0.3, 0.8, 8), H.std(0xf97316, { emissive: 0xf97316, emissiveIntensity: 0.8 })), -0.5 + k * 0.5, 1.9, -5); s.anim.push((tt) => (fl.scale.y = 0.8 + Math.abs(Math.sin(tt * 9 + k)) * 0.5)); }
        s.anim.push((tt) => (pot.rotation.y = tt * 0.1)); person(-4, -2, 0xdb2777, 0); break;
      }
      case 'market': {
        for (let i = 0; i < 5; i++) { building(-12 + i * 6, -8, 4, 2.2, 3, [0xfef3c7, 0xdbeafe, 0xfce7f3, 0xdcfce7, 0xffedd5][i], [0xdc2626, 0x2563eb, 0x16a34a, 0xf59e0b, 0x7c3aed][i]); for (let k = 0; k < 4; k++) add(H.ball(0.3, [0xef4444, 0xf59e0b, 0x22c55e][k % 3]), -13 + i * 6 + k * 0.6, 2.4, -6.3); }
        for (let i = 0; i < 6; i++) person(-10 + i * 4, 1 + (i % 2) * 2, [0x2563eb, 0x16a34a, 0xdb2777, 0xf59e0b][i % 4], 2 + (i % 3));
        trees(10, 22, 32); break;
      }
      case 'clinic': {
        building(0, -8, 12, 4, 6, 0xffffff, 0x0ea5e9); add(H.box(1.2, 3.6, 0.2, 0xdc2626), 0, 6.6, -4.9); add(H.box(3.6, 1.2, 0.2, 0xdc2626), 0, 6.6, -4.9);
        person(-4, 0, 0xffffff, 0); person(3, 1, 0x16a34a, 2.5); person(6, -1, 0xdb2777, 0); trees(14, 16, 30); break;
      }
      case 'school': {
        building(0, -9, 16, 4, 6, 0xfef3c7, 0x9a3412); add(H.cyl(0.08, 0.08, 7, 0x9ca3af, 8), 10, 3.5, -3);
        const flag = add(H.mesh(new T.PlaneGeometry(2.4, 1.4, 10, 1), H.std(0x00a1de, { side: T.DoubleSide })), 11.2, 6.2, -3); const fp = flag.geometry.attributes.position;
        s.anim.push((tt) => { for (let i = 0; i < fp.count; i++) fp.setZ(i, Math.sin(fp.getX(i) * 2.5 - tt * 5) * 0.15 * (fp.getX(i) + 1.2)); fp.needsUpdate = true; });
        for (let i = 0; i < 5; i++) person(-8 + i * 3.5, 1, [0x2563eb, 0x0ea5e9][i % 2], i % 2 ? 1.5 : 0); trees(16, 18, 32); break;
      }
      case 'factory': {
        building(-4, -10, 14, 6, 8, 0x94a3b8, 0); add(H.cyl(0.9, 1.1, 10, 0x78716c, 16), 4, 5, -9); smoke(4, 10.3, -9, 0x9ca3af);
        const belt = []; for (let k = 0; k < 6; k++) { const bx = add(H.box(1, 1, 1, 0xd97706), 0, 1, 2); belt.push(bx); s.anim.push((tt) => (bx.position.x = ((tt * 2 + k * 4) % 24) - 12)); }
        add(H.box(26, 0.5, 1.6, 0x334155), 0, 0.25, 2); person(-8, 5, 0xf59e0b, 0); break;
      }
      case 'power': {
        for (let k = 0; k < 3; k++) { const x = -12 + k * 12; add(H.cyl(0.25, 0.4, 12, 0xe5e7eb, 12), x, 6, -10); const hub = add(new T.Group(), x, 12, -9.6);
          for (let b = 0; b < 3; b++) { const bl = H.box(0.4, 6, 0.15, 0xffffff); bl.position.y = 3; const arm = new T.Group(); arm.rotation.z = (b * Math.PI * 2) / 3; arm.add(bl); hub.add(arm); }
          s.anim.push((tt) => (hub.rotation.z = tt * 1.2 + k)); }
        for (let k = 0; k < 4; k++) { const sp = add(H.box(3, 0.1, 2, 0x1e3a8a, { metalness: 0.6, roughness: 0.3 }), -9 + k * 6, 1.2, 4); sp.rotation.x = -0.5; }
        trees(10, 20, 32); break;
      }
      case 'sport': {
        add(H.box(30, 0.04, 18, 0x4ade80), 0, 0.02, -2).receiveShadow = true; [-14, 14].forEach((x) => add(H.box(0.2, 2.4, 6, 0xffffff), x, 1.2, -2));
        const ball = add(H.ball(0.45, 0xffffff), 0, 0.45, -2); s.anim.push((tt) => { ball.position.set(Math.sin(tt * 0.6) * 10, 0.45 + Math.abs(Math.sin(tt * 3)) * 3, -2 + Math.cos(tt * 0.4) * 4); });
        for (let i = 0; i < 6; i++) person(-9 + i * 3.6, -2 + (i % 2 ? 3 : -3), i < 3 ? 0xdc2626 : 0x2563eb, 2); break;
      }
      case 'room': case 'phone': {
        add(H.box(24, 8, 0.4, 0xfdf3e1), 0, 4, -10); add(H.box(8, 0.3, 4, 0x92400e), 0, 2.4, -6); [[-3.6, -7.6], [3.6, -7.6], [-3.6, -4.4], [3.6, -4.4]].forEach(([x, z]) => add(H.box(0.3, 2.4, 0.3, 0x78350f), x, 1.2, z));
        const scr = add(H.box(1.4, 2.6, 0.12, 0x111827), 0, 4, -6.4); const glow = add(H.box(1.2, 2.3, 0.02, 0x60a5fa, { emissive: 0x60a5fa, emissiveIntensity: 0.6 }), 0, 4, -6.33);
        s.anim.push((tt) => { glow.material.emissiveIntensity = 0.45 + Math.sin(tt * 2) * 0.2; scr.rotation.y = Math.sin(tt * 0.5) * 0.25; glow.rotation.y = scr.rotation.y; });
        person(-5, -4, 0x7c3aed, 0); break;
      }
      default: {
        for (let i = 0; i < 5; i++) { const hill = H.mesh(new T.SphereGeometry(14 + i * 3, 24, 12), H.std(0x7fae6a), false, true); hill.position.set(-50 + i * 25, -8, -45); scene.add(hill); }
        trees(24, 12, 34); building(-10, -10, 5, 3, 4, 0xe7d3b0, 0x9a3412); person(4, 2, 0x2563eb, 3); person(-3, 3, 0xdb2777, 0);
      }
    }
    if (key !== 'space' && key !== 'night') { const sun = add(H.ball(2.4, 0xfde047, { emissive: 0xfde047, emissiveIntensity: 0.9 }), 30, 34, -60); sun.castShadow = false; for (let k = 0; k < 3; k++) { const cl = new THREE.Group(); [[0, 0, 2], [1.8, 0.3, 1.6], [-1.8, 0.2, 1.5]].forEach(([x, y, r]) => { const b = H.ball(r, 0xffffff); b.position.set(x, y, 0); b.castShadow = false; cl.add(b); }); add(cl, -30 + k * 25, 22 + k * 3, -40); s.anim.push((tt) => (cl.position.x = ((-30 + k * 25 + tt * 1.5 + 45) % 90) - 45)); } }
  }

  /* ---------- formula-specific apparatus: chosen from what the formula is about, driven by its sliders ---------- */
  const KINDS = [
    ['ai', /neural|neuron|\bai\b|gradient-descent|weight-update|softmax|sigmoid|perplexity|token|training|dropout|nn-|conv-|knn|cluster|centroid|cross-entropy|f1-score|precision|accuracy|gini|cosine-sim|learning/],
    ['space', /orbit|planet|kepler|escape|satellite|hubble|redshift|schwarzschild|black hole|light-year|gravitation|gravity-field|moon|star|wien|stefan|astro/],
    ['atom', /atom|nuclear|isotope|neutron|proton|electron|radioactiv|half-life|decay|bohr|hydrogen-transition|binding|shells|ion-|ionis|activity|radiocarbon|compton|photoelectric|de-broglie|heisenberg|photon/],
    ['money', /money|interest|price|cost|profit|discount|tax|vat|loan|saving|budget|pay|commission|bill|fare|exchange|inflation|real-value|depreciation|markup|shopping|change-money|rule-of-72|effective-rate|unit-price|sales/],
    ['farm', /crop|seed|harvest|yield|plant|feed|fertil|tree|chicken|livestock|farm|hectare|npk|capture/],
    ['body', /heart|body|dose|bmi|pulse|health|nutrition|sugar|food|ors|meal/],
    ['circuit', /ohm|resist|charge-current|electric current|circuit|voltage|fuse|junction|potential-divider|capacitor|charge|battery|cell|emf|internal-res|power-loss|electric|reactance|impedance|rlc|ac-rms|kwh|bulb|led/],
    ['magnet', /magnet|induction|transformer|motor|generator|solenoid|flux|wire-field|cyclotron|motional/],
    ['pendulum', /pendulum|shm|oscillat|period-frequency/],
    ['spring', /spring|hooke|elastic|young-modulus|stretch/],
    ['wave', /wave|sound|frequenc|string|resonance|beats|harmonic|doppler|decibel|echo|thunder|wavelength|wavenumber|slit|grating/],
    ['light', /light|lens|mirror|refract|snell|prism|polar|malus|reflect|optic|critical-angle|pinhole|microscope|magnification|image-size|beer-lambert/],
    ['gas', /gas|boyle|charles|pressure-law|ideal|graham|partial|kinetic theory|molar-volume|combined|air-in-room|balloon|altitude-pressure|barometer/],
    ['fluid', /float|archimedes|buoy|density|liquid|hydraulic|bernoulli|stokes|viscos|flow|continuity|upthrust|raft|displacement|tank|water-use|rain/],
    ['heat', /heat|temperatur|thermal|latent|specific|cooling|boil|melt|calorim|conduction|fahrenheit|cook|evaporat|mixing-temp|carnot|joule-heating|insulat/],
    ['energy', /energy|power|work|efficien|solar|wind|turbine|fuel|hydro|kwh|pump|gpe|ke-|climb/],
    ['motion', /speed|velocity|acceler|motion|fall|launch|projectile|momentum|collision|ramp|brak|stopping|suvat|travel|distance|race|impulse|ticker|boat|trip|terminal|drag|relative|circular|angular|rpm|wheel/],
    ['force', /force|lever|pulley|moment|friction|machine|torque|gear|resultant|tension|weight|newton|balance|ma-vr|pressure/],
    ['reaction', /acid|\bph\b|ph-|reaction|titrat|mole|concentrat|solution|dilut|reaction-rate|rate-law|rate-two|average-rate|equilibri|salt|electroly|actual-yield|percent-yield|buffer|ksp|solub|precipit|neutral|enthalpy|hess|gibbs|kp|ka-|order|arrhenius|percent-compos|empirical|formula|purity|ppm|chromat|rf|crystall|limiting|reacting|alkane|combust|osmotic|molal|raoult|bp-|fp-/],
    ['clock', /clock|age-in|calendar|time-zone|time-difference|time-convert|light-time|days/],
    ['data', /binary|bit|byte|storage|data|memory|file|image|pixel|download|internet|network|password|hex|loop|algorithm|sort|search|cpu|compress|ip-|ppi|print|songs|photos|mbps|typing|text-size|crack|video|audio|amdahl|queue|modulo|mod-power|truth|bandwidth|screen/],
    ['stats', /mean|median|probab|statist|frequency|distribution|survey|normal|binomial|variance|deviation|sample|regression|residual|z-score|chance|venn|expected|poisson|confidence|standard-error|birthday|at-least|conditional|markov|bayes|range|percentile|weighted/],
    ['shape', /cube|cuboid|volume|area|rectangle|floor|room|cylinder|sphere|cone|pyramid|triangle|circle|radius|arc|sector|polygon|prism|perimeter|square|trapezium|kite|parallelogram|annulus|segment|chord|pythagoras|angle|bearing|tiles|bricks|paint|fence|path|surface/],
  ];
  const OVR = {};
  'suvat momentum height-from-speed drag-force impulse collision-ke-loss'.split(' ').forEach((id) => (OVR[id] = 'motion'));
  'bp-elevation candle-burn conduction-heat'.split(' ').forEach((id) => (OVR[id] = 'heat'));
  'arrhenius-two-point reaction-rate conservation-mass neutralisation-enthalpy filtration-recovery atom-economy zero-order-half-life raoult osmotic-pressure kp-simple partition bond-energy co2-fuel percent-yield actual-yield'.split(' ').forEach((id) => (OVR[id] = 'reaction'));
  'trigonometry cosine-rule sine-rule rotation surface-area sphere elevation-height prism-volume vectors dot-product vector-angle area-scale distance-two-points'.split(' ').forEach((id) => (OVR[id] = 'shape'));
  'derivative quadratic print-size fraction-of compression-ratio bisection-steps entropy-bits newton-raphson download-time ip-addresses bandwidth-share network-rtt mod-power hcf typing-speed cpu-speed bus-trips ppi modulo'.split(' ').forEach((id) => (OVR[id] = 'data'));
  'cups-from-litres bottles-filled'.split(' ').forEach((id) => (OVR[id] = 'fluid'));
  'permutations combinations population-density expected-frequency frequency-density frequency-mean venn-union weighted-mean capture-recapture'.split(' ').forEach((id) => (OVR[id] = 'stats'));
  'oxygen-in-air gas-density'.split(' ').forEach((id) => (OVR[id] = 'gas'));
  'friction-work friction-coefficient ma-vr'.split(' ').forEach((id) => (OVR[id] = 'force'));
  'junction-current resistors capacitor reactance rc-discharge capacitors-series'.split(' ').forEach((id) => (OVR[id] = 'circuit'));
  'mirror-magnification mirror-images'.split(' ').forEach((id) => (OVR[id] = 'light'));
  'motor-power-torque'.split(' ').forEach((id) => (OVR[id] = 'magnet'));
  'light-time time-dilation length-contraction'.split(' ').forEach((id) => (OVR[id] = 'space'));
  'spring-mass'.split(' ').forEach((id) => (OVR[id] = 'spring'));
  function kindOf(m) { if (OVR[m.id]) return OVR[m.id]; const t = (m.id + ' ' + m.title + ' ' + m.topic).toLowerCase(); for (const [k, re] of KINDS) if (re.test(t)) return k; return m.subject === 'chemistry' ? 'reaction' : m.subject === 'physics' ? 'motion' : 'data'; }

  function apparatus(kind, m, H, scene, s, C) {
    const T = THREE, G = new T.Group(); G.position.set(-4.5, 0, 0.5); G.scale.setScalar(1.35); scene.add(G); s.app = G;
    const add = (o, x, y, z) => { o.position.set(x, y, z); G.add(o); return o; };
    const col = idCol(m.id);
    const rnd = U.seeded(m.id.length * 13 + m.title.length);
    const A = (s.A = {});
    switch (kind) {
      case 'circuit': {
        const pts = [[-3, 0.3, -2], [3, 0.3, -2], [3, 0.3, 2], [-3, 0.3, 2], [-3, 0.3, -2]]; G.add(H.line(pts, 0x111827));
        add(H.box(1.4, 0.9, 0.8, 0x111827), -3, 0.6, 0); add(H.box(0.5, 0.95, 0.85, 0xdc2626), -3, 0.6, 0.3);
        A.bulbs = [0, 1, 2].map((k) => { const b = add(H.ball(0.45, 0xfef3c7, { emissive: 0xfacc15, emissiveIntensity: 0.4, transparent: true, opacity: 0.9 }), 3, 0.9, -1.2 + k * 1.2); add(H.cyl(0.2, 0.2, 0.4, 0x6b7280, 10), 3, 0.35, -1.2 + k * 1.2); return b; });
        A.el = []; for (let i = 0; i < 18; i++) A.el.push(add(H.ball(0.1, 0x3b82f6), 0, 0.3, 0));
        A.up = (n, R, t) => { A.bulbs.forEach((b) => (b.material.emissiveIntensity = 0.2 + R * 1.6)); A.el.forEach((e, i) => { const d = ((i / 18 + t * (0.05 + n[0] * 0.35)) % 1) * 20; let x, z; if (d < 6) { x = -3 + d; z = -2; } else if (d < 10) { x = 3; z = -2 + d - 6; } else if (d < 16) { x = 3 - (d - 10); z = 2; } else { x = -3; z = 2 - (d - 16); } e.position.set(x, 0.3, z); }); };
        break;
      }
      case 'magnet': {
        for (let k = 0; k < 14; k++) { const r = H.mesh(new T.TorusGeometry(1.2, 0.06, 8, 30), H.std(0xb45309, { metalness: 0.6 })); r.rotation.y = Math.PI / 2; add(r, -1.6 + k * 0.25, 1.6, 0); }
        A.mag = new T.Group(); const n = H.box(1, 0.5, 0.5, 0xdc2626); n.position.x = 0.5; const sp = H.box(1, 0.5, 0.5, 0x2563eb); sp.position.x = -0.5; A.mag.add(n, sp); add(A.mag, 3.4, 1.6, 0);
        A.loops = []; for (let k = 0; k < 4; k++) { const l = H.mesh(new T.TorusGeometry(1.6 + k * 0.6, 0.03, 6, 40), H.std(0x64748b, { transparent: true, opacity: 0.6 }), false); l.scale.set(1.6, 1, 1); add(l, 0, 1.6, 0); A.loops.push(l); }
        A.up = (n, R, t) => { A.mag.rotation.y = t * (0.5 + n[0] * 3); A.loops.forEach((l, k) => (l.material.opacity = 0.2 + 0.5 * Math.abs(Math.sin(t * 2 + k)) * (0.3 + R))); };
        break;
      }
      case 'pendulum': {
        add(H.box(4, 0.25, 0.6, 0x64748b), 0, 6, 0); A.piv = add(new T.Group(), 0, 6, 0); A.str = H.line([[0, 0, 0], [0, -3, 0]], 0x111827); A.piv.add(A.str); A.bob = H.ball(0.45, 0xf59e0b); A.piv.add(A.bob);
        A.up = (n, R, t) => { const L = 1.5 + n[0] * 3.5; H.setLine(A.str, [[0, 0, 0], [0, -L, 0]]); A.bob.position.y = -L; A.piv.rotation.z = Math.sin(t * Math.sqrt(9.8 / L) * 1.2) * (0.2 + (n[1] || 0.3) * 0.4); };
        break;
      }
      case 'spring': {
        add(H.box(3, 0.25, 1, 0x64748b), 0, 6.5, 0); A.coil = new T.Group(); add(A.coil, 0, 6.4, 0);
        for (let k = 0; k < 14; k++) { const r = H.mesh(new T.TorusGeometry(0.4, 0.05, 6, 20), H.std(0x475569, { metalness: 0.5 })); r.rotation.x = Math.PI / 2; r.position.y = -k * 0.2; A.coil.add(r); }
        A.mass = add(H.box(0.9, 0.7, 0.9, col), 0, 3, 0);
        A.up = (n, R, t) => { const ext = 0.6 + R * 1.6 + Math.sin(t * 3) * 0.12; A.coil.scale.y = ext; A.mass.position.y = 6.4 - 14 * 0.2 * ext - 0.4; A.mass.scale.setScalar(0.7 + (n[0] || 0.5) * 0.7); };
        break;
      }
      case 'wave': {
        A.mesh = add(H.mesh(new T.PlaneGeometry(9, 4, 60, 10), H.std(col, { side: T.DoubleSide, roughness: 0.4 }), false), 0, 1.6, 0); A.mesh.rotation.x = -Math.PI / 2.4;
        A.spk = add(H.cyl(0.8, 0.8, 0.5, 0x111827, 24), -5.2, 1.6, 0); A.spk.rotation.z = Math.PI / 2;
        A.up = (n, R, t) => { const pos = A.mesh.geometry.attributes.position, k = 1 + (n[0] || 0.4) * 5, amp = 0.2 + (n[1] || 0.4) * 0.6; for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin(pos.getX(i) * k - t * 4) * amp); pos.needsUpdate = true; A.spk.scale.y = 1 + Math.sin(t * 20) * 0.05; };
        break;
      }
      case 'light': {
        add(H.box(3.4, 1.4, 2.2, 0xbfdbfe, { transparent: true, opacity: 0.4, roughness: 0.05 }), 0, 1, 0);
        add(H.box(0.8, 0.8, 0.8, 0x111827), -5, 1, 0); A.r1 = H.line([[-4.6, 1, 0], [0, 1, 0]], 0xef4444); A.r2 = H.line([[0, 1, 0], [4, 1, 0]], 0xef4444); G.add(A.r1, A.r2);
        A.dots = [0, 1, 2].map(() => add(H.ball(0.1, 0xfecaca), 0, 1, 0));
        A.up = (n, R, t) => { const a = (0.1 + (n[0] || 0.4) * 1.1), b = Math.asin(Math.min(0.99, Math.sin(a) / (1.3 + R * 0.6))); const x0 = -1.7, s0 = [x0 - 3 * Math.cos(a), 1, -3 * Math.sin(a)], e = [x0 + 3.4 * Math.cos(b), 1, 3.4 * Math.sin(b) * 0.6]; H.setLine(A.r1, [s0, [x0, 1, 0]]); H.setLine(A.r2, [[x0, 1, 0], e]); A.dots.forEach((d, k) => { const ph = (t * 0.6 + k / 3) % 1; d.position.set(s0[0] + (x0 - s0[0]) * ph, 1, s0[2] * (1 - ph)); }); };
        break;
      }
      case 'gas': {
        A.box = add(H.box(5, 4, 4, 0xe0f2fe, { transparent: true, opacity: 0.18 }), 0, 2.2, 0); A.box.castShadow = false;
        A.p = []; for (let i = 0; i < 40; i++) { const b = add(H.ball(0.12, i % 3 ? 0x2563eb : 0xef4444), 0, 2, 0); b.v = [rnd() - 0.5, rnd() - 0.5, rnd() - 0.5]; b.q = [rnd() * 4 - 2, rnd() * 3.4 - 1.7, rnd() * 3.4 - 1.7]; A.p.push(b); }
        A.up = (n, R, t, dt) => { const sc = 0.6 + (n[0] || 0.5) * 0.6, sp = 1 + R * 6; A.box.scale.set(sc, 1, 1); A.p.forEach((b) => { for (let k = 0; k < 3; k++) { b.q[k] += b.v[k] * sp * (dt || 0.016); const lim = [2.4 * sc, 1.9, 1.9][k]; if (Math.abs(b.q[k]) > lim) { b.v[k] *= -1; b.q[k] = Math.sign(b.q[k]) * lim; } } b.position.set(b.q[0], 2.2 + b.q[1], b.q[2]); }); };
        break;
      }
      case 'fluid': {
        add(H.box(5, 3.4, 3, 0xffffff, { transparent: true, opacity: 0.15 }), 0, 1.7, 0); A.w = add(H.box(4.9, 2.4, 2.9, 0x3b82f6, { transparent: true, opacity: 0.55 }), 0, 1.2, 0); A.w.castShadow = false;
        A.blk = add(H.box(1.2, 1, 1.2, 0xd97706), 0, 2.5, 0);
        A.up = (n, R, t) => { const lvl = 0.8 + (n[0] || 0.5) * 2.2; A.w.scale.y = lvl / 2.4; A.w.position.y = lvl / 2; const sink = Math.min(1, R); A.blk.position.y = lvl + 0.5 - sink * 0.9 + Math.sin(t * 2) * 0.05; A.blk.rotation.y = t * 0.2; };
        break;
      }
      case 'heat': {
        A.pot = add(H.cyl(1.3, 1.1, 1.6, 0x6b7280, 28), 0, 1.6, 0); add(H.box(3.4, 0.6, 3.4, 0x374151), 0, 0.3, 0);
        A.fl = []; for (let k = 0; k < 5; k++) A.fl.push(add(H.mesh(new T.ConeGeometry(0.25, 0.7, 8), H.std(0xf97316, { emissive: 0xf97316, emissiveIntensity: 0.9 })), -0.8 + k * 0.4, 0.95, 0));
        add(H.cyl(0.12, 0.12, 3.5, 0xffffff, 10, { transparent: true, opacity: 0.6 }), 2.4, 2, 0); A.th = add(H.cyl(0.08, 0.08, 1, 0xef4444, 10), 2.4, 0.8, 0);
        A.st = []; for (let k = 0; k < 6; k++) { const b = add(H.ball(0.35, 0xf1f5f9, { transparent: true, opacity: 0.5 }), 0, 2.6, 0); b.castShadow = false; A.st.push(b); }
        A.up = (n, R, t) => { A.fl.forEach((f2, k) => (f2.scale.y = 0.5 + (n[0] || 0.5) + Math.abs(Math.sin(t * 9 + k)) * 0.5)); const h = 0.3 + R * 3; A.th.scale.y = h; A.th.position.y = 0.3 + h / 2; A.st.forEach((b, k) => { const ph = (t * 0.3 + k / 6) % 1; b.position.set(Math.sin(ph * 6 + k) * 0.5, 2.6 + ph * 3, 0); b.material.opacity = 0.5 * (1 - ph) * (0.3 + R); }); };
        break;
      }
      case 'energy': {
        add(H.cyl(0.18, 0.3, 6, 0xe5e7eb, 12), 0, 3, 0); A.hub = add(new T.Group(), 0, 6, 0.3);
        for (let b = 0; b < 3; b++) { const arm = new T.Group(); const bl = H.box(0.35, 3, 0.1, 0xffffff); bl.position.y = 1.5; arm.add(bl); arm.rotation.z = (b * 2 * Math.PI) / 3; A.hub.add(arm); }
        add(H.box(1.2, 2.4, 0.8, 0x1f2937), 2.6, 1.2, 0); A.bat = add(H.box(1, 0.1, 0.7, 0x22c55e), 2.6, 0.2, 0);
        A.up = (n, R, t, dt) => { A.hub.rotation.z -= (0.5 + R * 6) * (dt || 0.016); const h = 0.1 + R * 2.2; A.bat.scale.y = h / 0.1; A.bat.position.y = 0.1 + h / 2; };
        break;
      }
      case 'motion': {
        add(H.box(12, 0.08, 1.6, 0x475569), 0, 0.04, 0); A.obj = new T.Group(); const b = H.box(1.6, 0.8, 1, col); b.position.y = 0.7; A.obj.add(b); [-0.55, 0.55].forEach((x) => { const w = H.cyl(0.3, 0.3, 1.1, 0x111827, 14); w.rotation.x = Math.PI / 2; w.position.set(x, 0.3, 0); A.obj.add(w); }); add(A.obj, -5, 0, 0);
        A.trail = []; for (let k = 0; k < 6; k++) A.trail.push(add(H.ball(0.15, 0x94a3b8, { transparent: true, opacity: 0.5 }), -5, 0.5, 0));
        A.x = -5; A.up = (n, R, t, dt) => { A.x += (1 + R * 8) * (dt || 0.016); if (A.x > 5) A.x = -5; A.obj.position.x = A.x; A.trail.forEach((tr, k) => tr.position.set(Math.max(-5, A.x - (k + 1) * 0.5 * (0.5 + R)), 0.5, 0)); };
        break;
      }
      case 'force': {
        add(H.mesh(new T.ConeGeometry(0.6, 1.2, 3), H.std(0x64748b)), 0, 0.6, 0); A.beam = add(new T.Group(), 0, 1.25, 0);
        const bm = H.box(8, 0.2, 0.8, 0xa16207); A.beam.add(bm); A.l = H.box(0.9, 0.9, 0.9, col); A.l.position.set(-3.4, 0.55, 0); A.r = H.box(0.6, 0.6, 0.6, 0xf59e0b); A.r.position.set(3, 0.4, 0); A.beam.add(A.l, A.r);
        A.up = (n, R, t) => { const a = ((n[0] || 0.5) - (n[1] || 0.5)) * 0.35 + Math.sin(t * 1.5) * 0.03; A.beam.rotation.z = a; A.l.scale.setScalar(0.6 + (n[0] || 0.5)); A.r.scale.setScalar(0.6 + (n[1] || 0.5)); };
        break;
      }
      case 'reaction': {
        A.lq = []; [[-2, 0x60a5fa], [0, col], [2, 0xf472b6]].forEach(([x, c], k) => { add(H.cyl(0.8, 0.8, 2.4, 0xffffff, 24, { transparent: true, opacity: 0.22 }), x, 1.2, 0); const l = add(H.cyl(0.76, 0.76, 1, c, 24, { transparent: true, opacity: 0.8 }), x, 0.5, 0); A.lq.push(l); });
        A.bub = []; for (let i = 0; i < 14; i++) { const b = add(H.ball(0.1, 0xffffff, { transparent: true, opacity: 0.85 }), 0, 0.3, 0); b.castShadow = false; A.bub.push(b); }
        A.up = (n, R, t) => { A.lq.forEach((l, k) => { const h = 0.3 + ((k === 1 ? R : n[k] || 0.5)) * 1.9; l.scale.y = h; l.position.y = h / 2 + 0.02; }); A.bub.forEach((b, i) => { const ph = (t * (0.3 + R) + i / 14) % 1, h = A.lq[1].scale.y; b.position.set(Math.sin(i * 2) * 0.5, 0.1 + ph * h, Math.cos(i * 3) * 0.4); b.visible = ph < 0.98; }); };
        break;
      }
      case 'money': {
        A.st = []; for (let k = 0; k < 4; k++) { const g = new T.Group(); add(g, -3 + k * 2, 0, 0); A.st.push(g); for (let c = 0; c < 20; c++) { const coin = H.cyl(0.6, 0.6, 0.14, k === 3 ? 0xfacc15 : 0xd4a017, 20, { metalness: 0.7, roughness: 0.3 }); coin.position.y = 0.08 + c * 0.15; g.add(coin); } }
        A.up = (n, R, t) => { A.st.forEach((g, k) => { const v = k === 3 ? R : n[k] || 0.3, cnt = Math.max(1, Math.round(v * 20)); g.children.forEach((c, i) => (c.visible = i < cnt)); g.rotation.y = Math.sin(t + k) * 0.2; }); };
        break;
      }
      case 'farm': {
        add(H.box(8, 0.2, 6, 0x854d0e), 0, 0.1, 0); A.pl = []; for (let r = 0; r < 8; r++) for (let c = 0; c < 10; c++) { const p2 = add(H.cyl(0.04, 0.2, 0.9, 0x4d9a3a, 6), -3.6 + c * 0.8, 0.6, -2.8 + r * 0.8); A.pl.push(p2); }
        A.up = (n, R, t) => { const cnt = Math.round(10 + (n[0] || 0.5) * 70); A.pl.forEach((p2, i) => { p2.visible = i < cnt; p2.scale.y = 0.5 + R * 1.5; p2.rotation.z = Math.sin(t * 1.5 + i) * 0.08; }); };
        break;
      }
      case 'body': {
        A.h = add(H.ball(1.2, 0xdc2626, { roughness: 0.4 }), 0, 2.2, 0); add(H.cyl(0.2, 0.2, 1.4, 0xb91c1c, 10), 0.4, 3.5, 0);
        A.up = (n, R, t) => { const bpm = 50 + (n[0] || 0.4) * 120, ph = (t * bpm / 60) % 1; A.h.scale.setScalar(1 + (ph < 0.15 ? Math.sin((ph / 0.15) * Math.PI) * 0.18 : 0) + R * 0.3); };
        break;
      }
      case 'clock': {
        const face = add(H.cyl(2.2, 2.2, 0.3, 0xffffff, 40), 0, 2.6, 0); face.rotation.x = Math.PI / 2; A.hh = add(H.box(0.15, 1.2, 0.1, 0x111827), 0, 2.6, 0.25); A.mh = add(H.box(0.1, 1.8, 0.1, 0xdc2626), 0, 2.6, 0.3);
        for (let k = 0; k < 12; k++) { const d = add(H.box(0.1, 0.3, 0.05, 0x111827), Math.sin(k * Math.PI / 6) * 1.9, 2.6 + Math.cos(k * Math.PI / 6) * 1.9, 0.2); d.rotation.z = -k * Math.PI / 6; }
        A.up = (n, R, t) => { const m2 = t * (0.5 + R * 4); [A.mh, A.hh].forEach((h, k) => { const a = k ? m2 / 12 : m2, L = k ? 0.6 : 0.9; h.rotation.z = -a; h.position.set(Math.sin(a) * L, 2.6 + Math.cos(a) * L, k ? 0.25 : 0.3); }); };
        break;
      }
      case 'data': {
        A.cells = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) A.cells.push(add(H.box(0.7, 0.7, 0.7, 0x1e293b, { emissive: 0x22d3ee, emissiveIntensity: 0 }), -2.8 + c * 0.8, 0.5 + r * 0.8, 0));
        A.pk = []; for (let k = 0; k < 5; k++) A.pk.push(add(H.box(0.3, 0.3, 0.3, 0xfacc15, { emissive: 0xfacc15, emissiveIntensity: 0.6 }), 0, 4.2, 0));
        A.up = (n, R, t) => { const v = Math.floor(R * 255 + t * 3 * (0.2 + (n[0] || 0.3))); A.cells.forEach((c, i) => (c.material.emissiveIntensity = (((v >> (i % 8)) ^ (i >> 3)) & 1) ? 0.9 : 0.05)); A.pk.forEach((p2, k) => { const ph = (t * (0.3 + R) + k / 5) % 1; p2.position.set(-3.5 + ph * 7, 4.2 + Math.sin(ph * Math.PI) * 0.8, 0); }); };
        break;
      }
      case 'ai': {
        const layers = [3, 5, 5, 2]; A.nodes = []; A.links = [];
        layers.forEach((nn, li) => { for (let i = 0; i < nn; i++) { const nd = add(H.ball(0.3, col, { emissive: 0x60a5fa, emissiveIntensity: 0.2 }), -3 + li * 2, 1 + i * 0.9 + (5 - nn) * 0.45, 0); nd.li = li; A.nodes.push(nd); } });
        A.nodes.forEach((a) => A.nodes.forEach((b) => { if (b.li === a.li + 1) { const l = H.line([[a.position.x, a.position.y, 0], [b.position.x, b.position.y, 0]], 0x94a3b8); G.add(l); } }));
        A.up = (n, R, t) => { A.nodes.forEach((nd, i) => (nd.material.emissiveIntensity = 0.15 + Math.max(0, Math.sin(t * 3 - nd.li * 1.2 + i * 0.3)) * (0.4 + R))); };
        break;
      }
      case 'space': {
        A.pl = add(H.ball(1.4, 0x3b82f6), 0, 2.6, 0); A.sat = add(H.ball(0.35, 0xd1d5db), 3, 2.6, 0); A.orb = H.mesh(new T.TorusGeometry(3, 0.02, 6, 60), H.std(0x94a3b8), false); A.orb.rotation.x = Math.PI / 2; add(A.orb, 0, 2.6, 0);
        A.up = (n, R, t) => { const r = 2 + (n[0] || 0.5) * 2.5; A.orb.scale.setScalar(r / 3); const a = t * (0.3 + R * 2); A.sat.position.set(Math.cos(a) * r, 2.6, Math.sin(a) * r); A.pl.rotation.y = t * 0.4; };
        break;
      }
      case 'atom': {
        A.nuc = new T.Group(); add(A.nuc, 0, 2.6, 0); for (let i = 0; i < 12; i++) { const b = H.ball(0.28, i % 2 ? 0xef4444 : 0x9ca3af); b.position.set((rnd() - 0.5) * 0.7, (rnd() - 0.5) * 0.7, (rnd() - 0.5) * 0.7); A.nuc.add(b); }
        A.e = []; for (let k = 0; k < 3; k++) { const o = H.mesh(new T.TorusGeometry(1.6 + k * 0.7, 0.02, 6, 60), H.std(0x94a3b8), false); o.rotation.set(k * 0.9, k * 0.5, 0); add(o, 0, 2.6, 0); const e = add(H.ball(0.14, 0x3b82f6, { emissive: 0x3b82f6, emissiveIntensity: 0.6 }), 0, 0, 0); e.o = o; e.r = 1.6 + k * 0.7; A.e.push(e); }
        A.up = (n, R, t) => { A.nuc.rotation.y = t * 0.5; A.nuc.scale.setScalar(0.7 + (n[0] || 0.5) * 0.7); A.e.forEach((e, k) => { const a = t * (1 + k * 0.5) * (0.5 + R); const v = new T.Vector3(Math.cos(a) * e.r, Math.sin(a) * e.r, 0).applyEuler(e.o.rotation); e.position.set(v.x, 2.6 + v.y, v.z); }); };
        break;
      }
      case 'stats': {
        A.bars = []; for (let k = 0; k < 7; k++) A.bars.push(add(H.box(0.7, 1, 0.7, k === 3 ? col : 0x94a3b8), -3 + k, 0.5, 0));
        A.up = (n, R, t) => { const mu = 3 + ((n[0] || 0.5) - 0.5) * 3, sd = 0.6 + (n[1] || 0.5) * 1.8; A.bars.forEach((b, k) => { const h = 0.2 + 4 * Math.exp(-((k - mu) ** 2) / (2 * sd * sd)) * (0.5 + R * 0.5) + Math.sin(t * 2 + k) * 0.05; b.scale.y = h; b.position.y = h / 2; }); };
        break;
      }
      default: { // shape
        const t2 = (m.id + ' ' + m.title).toLowerCase();
        let geo = new T.BoxGeometry(2, 2, 2);
        if (/cylinder|tank|pipe|annulus|circle|radius|arc|sector|segment|chord/.test(t2)) geo = new T.CylinderGeometry(1, 1, 2, 40);
        else if (/sphere|ball|planet/.test(t2)) geo = new T.SphereGeometry(1.2, 32, 20);
        else if (/cone/.test(t2)) geo = new T.ConeGeometry(1.2, 2.2, 36);
        else if (/pyramid/.test(t2)) geo = new T.ConeGeometry(1.4, 2.2, 4);
        else if (/triangle|pythagoras|sine|cosine|trig|kite|prism/.test(t2)) geo = new T.CylinderGeometry(1.3, 1.3, 1.6, 3);
        else if (/polygon|hexagon|regular|exterior|angle/.test(t2)) geo = new T.CylinderGeometry(1.3, 1.3, 0.6, 6);
        A.sh = add(H.mesh(geo, H.std(col, { roughness: 0.4, transparent: true, opacity: 0.85 })), 0, 1.6, 0);
        A.ed = new T.LineSegments(new T.EdgesGeometry(geo), new T.LineBasicMaterial({ color: 0x111827 })); A.sh.add(A.ed);
        A.up = (n, R, t) => { A.sh.scale.set(0.6 + (n[0] || 0.5) * 1.4, 0.6 + (n[2] != null ? n[2] : n[1] || 0.5) * 1.4, 0.6 + (n[1] || 0.5) * 1.4); A.sh.position.y = 0.2 + A.sh.scale.y * 1.1; A.sh.rotation.y = t * 0.35; };
      }
    }
  }


  /* ---------- variable glyphs: each quantity in the formula gets its own 3D object ---------- */
  function catU(unit, label) {
    const u = String(unit || '').trim(), l = String(label || '').toLowerCase();
    if (/RWF|\$|francs/.test(u) || /price|cost|money|pay|salary|fee|bill|saving|budget/.test(l)) return 'money';
    if (/°C|°F|^K$/.test(u) || /temperature/.test(l)) return 'temp';
    if (/^(°|rad)$/.test(u) || /angle|bearing/.test(l)) return 'angle';
    if (/%/.test(u) || /percent|rate of|fraction|share|probab|chance/.test(l)) return 'percent';
    if (/km\/h|m\/s$|mph|^m\/s/.test(u) && !/²/.test(u) || /speed|velocity/.test(l)) return 'speed';
    if (/m\/s²|N\/kg/.test(u) || /acceleration|gravity/.test(l)) return 'accel';
    if (/^(s|min|h|ms|days?|years?|weeks?|months?)$/.test(u) || /\btime\b|period|duration|\bage\b/.test(l)) return 'time';
    if (/^(kg|g|mg|t|tonnes?|u)$/.test(u) || /mass/.test(l)) return 'mass';
    if (/^(m²|cm²|km²|mm²|ha)$/.test(u) || /area/.test(l)) return 'area';
    if (/^(L|mL|m³|cm³|dm³|litres?)$/.test(u) || /volume|capacity/.test(l)) return 'volume';
    if (/^(J|kJ|kWh|Wh|eV|MeV|cal|kcal)$/.test(u) || /energy|heat/.test(l)) return 'energy';
    if (/^(W|kW|MW|hp)$/.test(u) || /power/.test(l)) return 'power';
    if (/^(N|kN)$/.test(u) || /force|weight|tension|thrust|load|effort/.test(l)) return 'force';
    if (/Pa|atm|bar|mmHg/.test(u) || /pressure/.test(l)) return 'pressure';
    if (/^(V|mV|kV)$/.test(u) || /voltage|e\.m\.f|emf|potential/.test(l)) return 'voltage';
    if (/^(A|mA|μA)$/.test(u) || /current/.test(l)) return 'current';
    if (/Ω|ohm/.test(u) || /resist/.test(l)) return 'resist';
    if (/Hz|rpm|per min|beats/.test(u) || /frequency|rate/.test(l)) return 'freq';
    if (/mol|g\/L|ppm|M$/.test(u) || /concentration|moles|ph\b/.test(l)) return 'chem';
    if (/bit|byte|B$|MB|GB|KB|TB|Mbps|px|pixel/.test(u) || /data|storage|file|pixel/.test(l)) return 'data';
    if (/^(m|cm|mm|km|nm|μm|pm|fm|in|ft)$/.test(u) || /length|distance|height|width|radius|depth|diameter|side|wavelength/.test(l)) return 'length';
    if (!u) return 'count';
    return 'other';
  }
  const at3 = (o, x, y, z) => { o.position.set(x, y, z); return o; };
  function glyph(cat, H, col, rnd) {
    const T = THREE, g = new T.Group(); let up = () => {};
    switch (cat) {
      case 'money': { const cs = []; for (let i = 0; i < 16; i++) { const c = H.cyl(0.42, 0.42, 0.1, 0xfacc15, 20, { metalness: 0.7, roughness: 0.3 }); c.position.y = 0.06 + i * 0.11; g.add(c); cs.push(c); } up = (n, t) => { const k = Math.max(1, Math.round(1 + n * 15)); cs.forEach((c, i) => (c.visible = i < k)); g.rotation.y = t * 0.6; }; break; }
      case 'temp': { const tube = H.cyl(0.14, 0.14, 2.6, 0xffffff, 12, { transparent: true, opacity: 0.5 }); tube.position.y = 1.5; g.add(tube); g.add(at3(H.ball(0.3, 0xef4444), 0, 0.25, 0)); const liq = H.cyl(0.09, 0.09, 1, 0xef4444, 10); g.add(liq); up = (n) => { const h = 0.2 + n * 2.3; liq.scale.y = h; liq.position.y = 0.3 + h / 2; }; break; }
      case 'angle': { const base = H.cyl(0.9, 0.9, 0.05, 0xe5e7eb, 32); g.add(base); const arm = new T.Group(); const bar = H.box(0.9, 0.08, 0.08, col); bar.position.x = 0.45; arm.add(bar); arm.position.y = 0.1; g.add(arm); const fixed = H.box(0.9, 0.06, 0.06, 0x111827); fixed.position.set(0.45, 0.1, 0); g.add(fixed); up = (n, t) => { arm.rotation.y = -(0.1 + n * Math.PI * 0.95) - Math.sin(t * 2) * 0.03; }; break; }
      case 'percent': { const ring = H.mesh(new T.TorusGeometry(0.7, 0.12, 8, 40), H.std(0xe5e7eb), false); ring.rotation.x = Math.PI / 2; ring.position.y = 0.9; g.add(ring); let arc = null; up = (n, t) => { const a = Math.max(0.05, n) * Math.PI * 2; if (!arc || Math.abs(arc.a - a) > 0.05) { if (arc) { g.remove(arc); arc.geometry.dispose(); } arc = H.mesh(new T.TorusGeometry(0.7, 0.16, 8, 40, a), H.std(col), false); arc.a = a; arc.rotation.x = Math.PI / 2; arc.position.y = 0.9; g.add(arc); } g.rotation.y = t * 0.3; }; break; }
      case 'speed': { const tr = H.mesh(new T.TorusGeometry(0.7, 0.04, 6, 40), H.std(0x334155), false); tr.rotation.x = Math.PI / 2; tr.position.y = 0.3; g.add(tr); const b = H.ball(0.2, col); g.add(b); let a = 0; up = (n, t, dt) => { a += (0.5 + n * 8) * (dt || 0.016); b.position.set(Math.cos(a) * 0.7, 0.35, Math.sin(a) * 0.7); }; break; }
      case 'accel': { const b = H.ball(0.22, col); g.add(b); g.add(at3(H.cyl(0.05, 0.05, 2.4, 0x94a3b8, 8), 0.4, 1.2, 0)); let y = 2.3, v = 0; up = (n, t, dt) => { v += (1 + n * 9) * (dt || 0.016); y -= v * (dt || 0.016); if (y < 0.25) { y = 2.3; v = 0; } b.position.set(0, y, 0); }; break; }
      case 'time': { const top = H.mesh(new T.ConeGeometry(0.5, 0.9, 20), H.std(0xbfdbfe, { transparent: true, opacity: 0.5 })); top.rotation.x = Math.PI; top.position.y = 1.55; const bot = H.mesh(new T.ConeGeometry(0.5, 0.9, 20), H.std(0xbfdbfe, { transparent: true, opacity: 0.5 })); bot.position.y = 0.55; g.add(top, bot); const sand = H.mesh(new T.ConeGeometry(0.4, 0.6, 20), H.std(0xd97706)); g.add(sand); up = (n, t) => { const ph = (t * (0.2 + (1 - n) * 0.3)) % 1; sand.scale.setScalar(0.3 + ph * 0.7); sand.position.y = 0.2 + 0.3 * (0.3 + ph * 0.7); g.rotation.y = Math.sin(t) * 0.2; }; break; }
      case 'mass': { const blk = H.mesh(new T.CylinderGeometry(0.45, 0.6, 0.8, 6), H.std(0x6b7280, { metalness: 0.6, roughness: 0.4 })); blk.position.y = 0.4; g.add(blk); const hd = H.mesh(new T.TorusGeometry(0.2, 0.06, 6, 16), H.std(0x6b7280, { metalness: 0.6 })); hd.position.y = 0.95; g.add(hd); up = (n, t) => { const k = 0.6 + n * 1.2; blk.scale.setScalar(k); blk.position.y = 0.4 * k; hd.position.y = 0.8 * k + 0.15; }; break; }
      case 'area': { const tile = H.box(1, 0.08, 1, col); tile.position.y = 0.05; g.add(tile); const ed = new T.LineSegments(new T.EdgesGeometry(tile.geometry), new T.LineBasicMaterial({ color: 0x111827 })); tile.add(ed); up = (n, t) => { const k = 0.4 + n * 1.4; tile.scale.set(k, 1, k); g.rotation.y = t * 0.2; }; break; }
      case 'volume': { g.add(at3(H.cyl(0.55, 0.55, 1.6, 0xffffff, 24, { transparent: true, opacity: 0.25 }), 0, 0.8, 0)); const liq = H.cyl(0.52, 0.52, 1, 0x38bdf8, 24, { transparent: true, opacity: 0.8 }); g.add(liq); up = (n, t) => { const h = 0.1 + n * 1.45 + Math.sin(t * 2) * 0.02; liq.scale.y = h; liq.position.y = h / 2; }; break; }
      case 'energy': { const orb = H.ball(0.5, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.6 }); orb.position.y = 0.9; g.add(orb); up = (n, t) => { orb.scale.setScalar(0.5 + n * 0.9 + Math.sin(t * 4) * 0.05); orb.material.emissiveIntensity = 0.3 + n; }; break; }
      case 'power': { g.add(at3(H.cyl(0.06, 0.08, 1.4, 0x9ca3af, 8), 0, 0.7, 0)); const hub = new T.Group(); hub.position.set(0, 1.45, 0.08); for (let b = 0; b < 4; b++) { const bl = H.box(0.16, 0.7, 0.03, col); bl.position.y = 0.35; const a = new T.Group(); a.rotation.z = (b * Math.PI) / 2; a.add(bl); hub.add(a); } g.add(hub); up = (n, t, dt) => { hub.rotation.z -= (0.5 + n * 12) * (dt || 0.016); }; break; }
      case 'force': { const ar = new T.ArrowHelper(new T.Vector3(1, 0, 0), new T.Vector3(-0.8, 0.5, 0), 1.2, 0xdc2626, 0.35, 0.25); g.add(ar); const bx = H.box(0.4, 0.4, 0.4, 0x64748b); bx.position.set(0.8, 0.2, 0); g.add(bx); up = (n, t) => { ar.setLength(0.4 + n * 1.4, 0.3, 0.22); bx.position.x = -0.8 + 0.4 + n * 1.4 + 0.25 + Math.sin(t * 3) * 0.02; }; break; }
      case 'pressure': { g.add(at3(H.cyl(0.5, 0.5, 1.6, 0xffffff, 20, { transparent: true, opacity: 0.25 }), 0, 0.8, 0)); const pis = H.cyl(0.48, 0.48, 0.15, 0x475569, 20); g.add(pis); const rod = H.cyl(0.06, 0.06, 1, 0x475569, 8); g.add(rod); up = (n) => { const y = 1.5 - n * 1.2; pis.position.y = y; rod.position.y = y + 0.55; }; break; }
      case 'voltage': { const cells = []; for (let i = 0; i < 6; i++) { const c = H.cyl(0.18, 0.18, 0.55, 0x111827, 14); c.rotation.z = Math.PI / 2; c.position.set(-0.75 + i * 0.3, 0.2, 0); const cap = H.cyl(0.08, 0.08, 0.08, 0xdc2626, 10); cap.rotation.z = Math.PI / 2; cap.position.x = 0.3; c.add(cap); g.add(c); cells.push(c); } up = (n) => { const k = Math.max(1, Math.round(1 + n * 5)); cells.forEach((c, i) => (c.visible = i < k)); }; break; }
      case 'current': { const pts = []; for (let i = 0; i <= 30; i++) { const a = (i / 30) * Math.PI * 2; pts.push([Math.cos(a) * 0.7, 0.3, Math.sin(a) * 0.7]); } g.add(H.line(pts, 0xb45309)); const ds = []; for (let i = 0; i < 8; i++) { const d = H.ball(0.07, 0x3b82f6); g.add(d); ds.push(d); } let ph = 0; up = (n, t, dt) => { ph += (0.3 + n * 3) * (dt || 0.016); ds.forEach((d, i) => { const a = ph + (i / 8) * Math.PI * 2; d.position.set(Math.cos(a) * 0.7, 0.3, Math.sin(a) * 0.7); }); }; break; }
      case 'resist': { const pts = [[-0.9, 0.3, 0], [-0.6, 0.3, 0]]; for (let i = 0; i < 8; i++) pts.push([-0.6 + i * 0.15 + 0.075, 0.3 + (i % 2 ? -0.18 : 0.18), 0]); pts.push([0.6, 0.3, 0], [0.9, 0.3, 0]); const l = H.line(pts, 0x111827); g.add(l); const body = H.box(1.3, 0.5, 0.3, 0xfde68a, { transparent: true, opacity: 0.4 }); body.position.y = 0.3; g.add(body); up = (n) => { l.scale.y = 0.6 + n * 1.4; l.position.y = 0.3 - 0.3 * (0.6 + n * 1.4); }; break; }
      case 'freq': { const rs = []; for (let i = 0; i < 3; i++) { const r = H.mesh(new T.TorusGeometry(0.3, 0.04, 6, 30), H.std(col, { transparent: true, opacity: 0.8 }), false); r.position.y = 0.9; g.add(r); rs.push(r); } g.add(at3(H.ball(0.15, col), 0, 0.9, 0)); up = (n, t) => { rs.forEach((r, i) => { const ph = (t * (0.4 + n * 2.5) + i / 3) % 1; r.scale.setScalar(0.5 + ph * 2.5); r.material.opacity = 0.8 * (1 - ph); }); }; break; }
      case 'chem': { g.add(at3(H.cyl(0.5, 0.42, 1.2, 0xffffff, 20, { transparent: true, opacity: 0.25 }), 0, 0.6, 0)); const liq = H.cyl(0.47, 0.42, 0.8, 0x8b5cf6, 20, { transparent: true, opacity: 0.4 }); liq.position.y = 0.42; g.add(liq); up = (n, t) => { liq.material.opacity = 0.15 + n * 0.8; liq.material.color.setHSL(0.75 - n * 0.6, 0.7, 0.5); }; break; }
      case 'data': { const bs = []; for (let i = 0; i < 12; i++) { const b = H.box(0.3, 0.3, 0.3, 0x0f172a, { emissive: 0x22d3ee, emissiveIntensity: 0.1 }); b.position.set(((i % 3) - 1) * 0.34, 0.17 + Math.floor(i / 3) * 0.34, 0); g.add(b); bs.push(b); } up = (n, t) => { const k = Math.max(1, Math.round(n * 12)); bs.forEach((b, i) => { b.visible = i < k; b.material.emissiveIntensity = 0.2 + 0.7 * Math.abs(Math.sin(t * 3 + i)); }); }; break; }
      case 'length': { const rod = H.box(1, 0.12, 0.25, 0xfde68a); rod.position.y = 0.1; g.add(rod); const ticks = []; for (let i = 0; i <= 10; i++) { const tk = H.box(0.02, 0.14, 0.1, 0x111827); tk.position.set(-0.5 + i * 0.1, 0.2, 0.08); g.add(tk); ticks.push(tk); } up = (n) => { const k = 0.5 + n * 2; rod.scale.x = k; ticks.forEach((tk, i) => (tk.position.x = (-0.5 + i * 0.1) * k)); }; break; }
      case 'count': { const cs = []; for (let i = 0; i < 25; i++) { const c = H.box(0.22, 0.22, 0.22, i % 2 ? col : 0x94a3b8); c.position.set(((i % 5) - 2) * 0.27, 0.12 + Math.floor(i / 5) * 0.27, 0); g.add(c); cs.push(c); } up = (n, t) => { const k = Math.max(1, Math.round(1 + n * 24)); cs.forEach((c, i) => { c.visible = i < k; c.rotation.y = Math.sin(t + i) * 0.2; }); }; break; }
      default: { const gem = H.mesh(new T.OctahedronGeometry(0.5), H.std(col, { roughness: 0.3, metalness: 0.3 })); gem.position.y = 0.8; g.add(gem); up = (n, t) => { gem.scale.setScalar(0.5 + n); gem.rotation.y = t; }; }
    }
    return { g, up };
  }

  function generic(m) {
    const key = m.sc3 || SUBJ[m.subject] || 'out', kind = kindOf(m);
    return {
      kind,
      camera: [6, 11, 21], target: [1.2, 2.4, 2.5], env: { shadow: 40, groundColor: GROUND[key] || 0x9cc48a },
      setup({ scene, H, C }, p, s) {
        world(key, H, scene, s, C);
        const T = THREE, col = idCol(m.id);
        // stage platform for this formula's apparatus
        const stage = H.cyl(7.5, 7.8, 0.3, idCol(m.id, 0.93), 48); stage.position.set(-1.5, 0.15, 1); stage.receiveShadow = true; scene.add(stage);
        apparatus(kind, m, H, scene, s, C);
        s.app.position.y = 0.3;
        // each input of the formula becomes its own 3D object, feeding into the result object
        const rnd = U.seeded(m.id.length * 31 + m.title.length);
        const qs = (m.params || []).filter((q) => typeof q.min === 'number' && q.max > q.min).slice(0, 5);
        const cols = [0x60a5fa, 0x34d399, 0xf472b6, 0xfbbf24, 0xa78bfa];
        const x0 = 1.2, gap = qs.length > 3 ? 1.9 : 2.3;
        s.inp = qs.map((q, k) => {
          const cat = catU(q.unit, q.label), G = glyph(cat, H, cols[k], rnd); G.g.position.set(x0 + k * gap, 0.3, 5.4); G.g.scale.setScalar(1.6); scene.add(G.g);
          const pad = H.cyl(0.8, 0.85, 0.12, 0xffffff, 28); pad.position.set(x0 + k * gap, 0.24, 5.4); scene.add(pad);
          const lb = H.label('', { h: 0.6, bg: 'rgba(255,255,255,0.92)', color: '#14213d' }); scene.add(lb);
          const fl = []; for (let i = 0; i < 4; i++) { const d = H.ball(0.09, cols[k], { emissive: cols[k], emissiveIntensity: 0.6 }); d.castShadow = false; scene.add(d); fl.push(d); }
          const vv = (m.vars || []).find((v) => v.v === q.id); return { q, G, lb, fl, x: x0 + k * gap, cat, sym: vv ? plain(vv.sym) : q.id };
        });
        const rq = { unit: (CHP.lastOut && CHP.lastOut.results && CHP.lastOut.results[0] && CHP.lastOut.results[0][2]) || '', label: (CHP.lastOut && CHP.lastOut.results && CHP.lastOut.results[0] && CHP.lastOut.results[0][0]) || '' };
        s.rcat = catU(rq.unit, rq.label); s.res = glyph(s.rcat, H, col, rnd); s.res.g.scale.setScalar(2.6); s.res.g.position.set(6.4, 0.3, 0.6); scene.add(s.res.g);
        const rpad = H.cyl(1.5, 1.6, 0.2, 0x334155, 32); rpad.position.set(6.4, 0.2, 0.6); scene.add(rpad);
        s.formula = H.label(plain(m.formula || m.title), { h: 0.9, bg: 'rgba(20,33,61,0.9)' }); s.formula.position.set(3.4, 7.6, 3); scene.add(s.formula);
        s.tower = { scale: { y: 1 }, position: { y: 0 } };
        s.ring = H.mesh(new T.TorusGeometry(1.3, 0.07, 8, 48), H.std(0xfbbf24, { emissive: 0xfbbf24, emissiveIntensity: 0.6 }), false); s.ring.rotation.x = Math.PI / 2; scene.add(s.ring);
        s.lab = H.label('', { h: 1 }); scene.add(s.lab); s.h = 1; s.R = 0.5;
        s.title = H.label(m.title, { h: 0.9, bg: 'rgba(255,255,255,0.9)', color: '#14213d' }); s.title.position.set(-4.5, 0.6, 6.4); scene.add(s.title);
      },
      update({ H }, p, s, t, dt) {
        s.anim.forEach((fn) => fn(t));
        const out = CHP.lastOut, r = out && out.results && out.results[0];
        const v = r && typeof r[1] === 'number' && isFinite(r[1]) ? r[1] : null;
        const goalR = v == null ? 0.5 : U.clamp(Math.log10(1 + Math.abs(v)) / 6, 0.05, 1);
        s.R += (goalR - s.R) * Math.min(1, (dt || 0.016) * 4);
        const nrm = s.inp.map(({ q }) => U.clamp((p[q.id] - q.min) / (q.max - q.min), 0, 1));
        s.inp.forEach((o, k) => {
          o.G.up(nrm[k], t, dt);
          o.lb.position.set(o.x, 4 + (k % 2) * 0.8, 5.4);
          o.lb.set(plain(o.sym + ' · ' + o.q.label.split('(')[0].trim().slice(0, 16) + ': ' + f(p[o.q.id]) + (o.q.unit ? ' ' + o.q.unit : '')));
          o.fl.forEach((d, i) => { const ph = (t * (0.25 + nrm[k] * 0.6) + i / 4) % 1, sx = o.x, sz = 5.4, ex = 6.4, ez = 0.6; d.position.set(sx + (ex - sx) * ph, 1.4 + Math.sin(ph * Math.PI) * 2, sz + (ez - sz) * ph); });
        });
        if (s.A && s.A.up) s.A.up(nrm, s.R, t, dt);
        s.res.up(s.R, t, dt);
        s.h = 3.4;
        s.ring.position.set(6.4, 0.45 + Math.sin(t * 2) * 0.1, 0.6); s.ring.scale.setScalar(1.25); s.ring.rotation.z = t;
        s.lab.position.set(6.4, 6, 0.6);
        if (r) s.lab.set(plain(r[0] + ': ' + (typeof r[1] === 'number' ? f(r[1]) : r[1]) + (r[2] ? ' ' + r[2] : '')));
        return [-0.5, 2.5, 1];
      },
    };
  }

  CHP.kind3d = kindOf;
  CHP.scene3d = (m) => (CHP.SCENES && CHP.SCENES[m.id]) || cache[m.id] || (cache[m.id] = generic(m));
})();
