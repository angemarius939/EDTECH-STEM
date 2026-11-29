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

  function generic(m) {
    const key = m.sc3 || SUBJ[m.subject] || 'out';
    return {
      camera: [16, 13, 22], target: [0, 3, -3], env: { shadow: 40, groundColor: GROUND[key] || 0x9cc48a },
      setup({ scene, H, C }, p, s) {
        world(key, H, scene, s, C);
        const T = THREE, col = H.hex(C[m.subject === 'chemistry' ? 'chem' : m.subject === 'physics' ? 'phys' : 'comp'] || '#2563eb');
        s.base = H.cyl(1.6, 1.8, 0.4, 0x334155, 32); s.base.position.set(0, 0.2, 2); scene.add(s.base);
        s.tower = H.cyl(1, 1, 1, col, 32, { roughness: 0.35, metalness: 0.2 }); s.tower.position.set(0, 0.9, 2); scene.add(s.tower);
        s.ring = H.mesh(new T.TorusGeometry(1.5, 0.08, 8, 48), H.std(0xfbbf24, { emissive: 0xfbbf24, emissiveIntensity: 0.6 }), false); s.ring.rotation.x = Math.PI / 2; scene.add(s.ring);
        s.lab = H.label('', { h: 1 }); scene.add(s.lab); s.h = 1; s.title = H.label(m.title, { h: 0.9, bg: 'rgba(255,255,255,0.88)', color: '#14213d' }); s.title.position.set(0, 0.5, 5.2); scene.add(s.title);
      },
      update({ H }, p, s, t, dt) {
        s.anim.forEach((fn) => fn(t));
        const out = CHP.lastOut, r = out && out.results && out.results[0];
        const v = r && typeof r[1] === 'number' && isFinite(r[1]) ? r[1] : null;
        const goal = v == null ? 2 : U.clamp(1 + Math.log10(1 + Math.abs(v)) * 1.6, 0.6, 12);
        s.h += (goal - s.h) * Math.min(1, (dt || 0.016) * 4);
        s.tower.scale.y = s.h; s.tower.position.y = 0.4 + s.h / 2;
        s.ring.position.set(0, 0.4 + s.h + Math.sin(t * 2) * 0.15, 2); s.ring.rotation.z = t;
        s.lab.position.set(0, 1.6 + s.h, 2);
        if (r) s.lab.set(r[0] + ': ' + (typeof r[1] === 'number' ? f(r[1]) : r[1]) + (r[2] ? ' ' + r[2] : ''));
        return [0, 2 + s.h * 0.3, -2];
      },
    };
  }

  CHP.scene3d = (m) => (CHP.SCENES && CHP.SCENES[m.id]) || cache[m.id] || (cache[m.id] = generic(m));
})();
