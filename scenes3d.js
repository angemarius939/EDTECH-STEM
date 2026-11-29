/* CHP 3D real-life scenes (Three.js r128).
   Each scene: { camera:[x,y,z], target:[x,y,z], setup(ctx, p, s), update(ctx, p, s, t, dt) -> optional follow target }.
   ctx = { T: THREE, scene, camera, C (theme colours), H (helpers below) }. */
(function () {
  'use strict';
  const U = CHP.util, f = U.fmt;
  const H = (CHP.three = {});
  const SCENES = (CHP.SCENES = {});

  /* ---------- helpers ---------- */
  H.std = (color, o) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.75, metalness: 0.05 }, o || {}));
  H.mesh = (geo, mat, cast = true, recv = false) => { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = recv; return m; };
  H.box = (w, h, d, color, o) => H.mesh(new THREE.BoxGeometry(w, h, d), H.std(color, o));
  H.cyl = (rt, rb, h, color, seg = 24, o) => H.mesh(new THREE.CylinderGeometry(rt, rb, h, seg), H.std(color, o));
  H.ball = (r, color, o) => H.mesh(new THREE.SphereGeometry(r, 24, 16), H.std(color, o));
  H.env = function (scene, C, o) {
    scene.background = new THREE.Color(C.paper);
    const sz0 = o.shadow || 30; scene.fog = new THREE.Fog(C.paper, sz0 * 3, sz0 * 9);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x8a9a7b, 0.75));
    const sun = new THREE.DirectionalLight(0xffffff, 0.85);
    const sz = o.shadow || 30;
    sun.position.set(sz * 0.6, sz * 1.2, sz * 0.5); sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -sz, right: sz, top: sz, bottom: -sz, near: 0.5, far: sz * 5 });
    scene.add(sun);
    if (o.ground !== false) {
      const g = H.mesh(new THREE.PlaneGeometry(o.groundSize || 300, o.groundSize || 300), H.std(o.groundColor || 0x9cc48a), false, true);
      g.rotation.x = -Math.PI / 2; g.position.y = o.groundY || 0; scene.add(g);
    }
  };
  H.label = function (text, o) {
    o = o || {};
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 160;
    const ctx = cv.getContext('2d'), tex = new THREE.CanvasTexture(cv);
    // labels keep the same size on screen however far the camera is
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true, sizeAttenuation: false }));
    const h = o.h && o.h < 0.5 ? 0.05 : 0.065; sp.scale.set(h * 6.4, h, 1); sp.renderOrder = 10;
    sp.set = (t) => {
      if (t === sp._t) return; sp._t = t;
      ctx.clearRect(0, 0, 1024, 160);
      let fs = 64; ctx.font = `600 ${fs}px Inter, system-ui, sans-serif`;
      while (ctx.measureText(t).width > 940 && fs > 30) { fs -= 4; ctx.font = `600 ${fs}px Inter, system-ui, sans-serif`; }
      const w = ctx.measureText(t).width + 56;
      ctx.fillStyle = o.bg || 'rgba(20,33,61,0.85)';
      const x = 512 - w / 2, y = 22, hh = 116, r = 30;
      ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + hh, r); ctx.arcTo(x + w, y + hh, x, y + hh, r); ctx.arcTo(x, y + hh, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.fill();
      ctx.fillStyle = o.color || '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t, 512, 82);
      tex.needsUpdate = true;
    };
    sp.set(text);
    return sp;
  };
  H.line = (points, color, o) => {
    const g = new THREE.BufferGeometry().setFromPoints(points.map((q) => new THREE.Vector3(q[0], q[1], q[2])));
    const m = o && o.dashed ? new THREE.LineDashedMaterial({ color, dashSize: o.dash || 1, gapSize: o.gap || 0.7 }) : new THREE.LineBasicMaterial({ color });
    const l = new THREE.Line(g, m); if (o && o.dashed) l.computeLineDistances(); return l;
  };
  H.setLine = (line, points) => {
    line.geometry.dispose();
    line.geometry = new THREE.BufferGeometry().setFromPoints(points.map((q) => new THREE.Vector3(q[0], q[1], q[2])));
    if (line.material.isLineDashedMaterial) line.computeLineDistances();
  };
  H.tree = (x, z, s = 1) => {
    const g = new THREE.Group();
    const trunk = H.cyl(0.12 * s, 0.16 * s, 1.2 * s, 0x7a5230, 8); trunk.position.y = 0.6 * s; g.add(trunk);
    const top = H.mesh(new THREE.ConeGeometry(0.8 * s, 2 * s, 10), H.std(0x2f7d3b)); top.position.y = 2 * s; g.add(top);
    g.position.set(x, 0, z); return g;
  };
  H.house = (x, z, rot = 0) => {
    const g = new THREE.Group();
    const b = H.box(2, 1.4, 1.6, 0xe7d8c0); b.position.y = 0.7; g.add(b);
    const roof = H.mesh(new THREE.ConeGeometry(1.6, 0.9, 4), H.std(0xa4472f)); roof.position.y = 1.85; roof.rotation.y = Math.PI / 4; roof.scale.z = 0.8; g.add(roof);
    g.position.set(x, 0, z); g.rotation.y = rot; return g;
  };
  H.glass = (color = 0xbfdbfe, opacity = 0.18) => new THREE.MeshPhysicalMaterial({ color, transparent: true, opacity, roughness: 0.05, metalness: 0, depthWrite: false });
  H.water = (color = 0x3b82f6, opacity = 0.45) => new THREE.MeshStandardMaterial({ color, transparent: true, opacity, roughness: 0.2, depthWrite: false });
  H.arrow = (color) => new THREE.ArrowHelper(new THREE.Vector3(0, -1, 0), new THREE.Vector3(), 1, color, 0.35, 0.22);
  H.hex = (css) => new THREE.Color(css);
  const rad = (d) => (d * Math.PI) / 180;

  /* ============ P6 · Speed: a bus between two towns ============ */
  SCENES.speed = {
    camera: [-14, 16, 34], target: [0, 0, 0], env: { shadow: 45 },
    setup({ scene, C }, p, s) {
      const road = H.box(66, 0.06, 4, 0x3f4652); road.receiveShadow = true; road.position.y = 0.03; scene.add(road);
      for (let x = -32; x < 33; x += 3) { const d = H.box(1.4, 0.07, 0.15, 0xf8fafc); d.position.set(x, 0.05, 0); d.castShadow = false; scene.add(d); }
      const rnd = U.seeded(9);
      for (let i = 0; i < 40; i++) { const side = i % 2 ? 1 : -1; scene.add(H.tree(-34 + rnd() * 68, side * (4 + rnd() * 14), 0.8 + rnd() * 0.7)); }
      [[-34, 0], [34, 0]].forEach(([x], k) => { for (let j = 0; j < 4; j++) scene.add(H.house(x + (k ? 2 : -2) + (j % 2) * 3 * (k ? 1 : -1), -6 + j * 3.5, j)); });
      for (let i = 0; i < 5; i++) { const hill = H.mesh(new THREE.SphereGeometry(14 + i * 3, 24, 12), H.std(0x7fae6a), false, true); hill.position.set(-50 + i * 25, -8, -50); scene.add(hill); }
      s.posts = []; for (let k = 0; k <= 4; k++) { const post = H.cyl(0.08, 0.08, 1.6, 0xffffff, 8); post.position.set(-30 + k * 15, 0.8, 2.6); scene.add(post); const lb = H.label('', { h: 0.9 }); lb.position.set(-30 + k * 15, 2.4, 2.6); scene.add(lb); s.posts.push(lb); }
      const bus = new THREE.Group();
      const body = H.box(5, 2, 1.9, H.hex(C.phys)); body.position.y = 1.4; bus.add(body);
      const win = H.box(4.2, 0.6, 1.95, 0xdbeafe, { roughness: 0.1 }); win.position.y = 1.9; bus.add(win);
      s.wheels = [];
      [[-1.7, 1], [1.7, 1], [-1.7, -1], [1.7, -1]].forEach(([x, z]) => { const w = H.cyl(0.45, 0.45, 0.3, 0x1f2937, 18); w.rotation.x = Math.PI / 2; w.position.set(x, 0.45, z * 0.95); bus.add(w); s.wheels.push(w); });
      scene.add(bus); s.bus = bus;
      s.lab = H.label('', { h: 1 }); scene.add(s.lab);
    },
    update(ctx, p, s, t, dt) {
      const dur = p.t * 2, prog = Math.min(1, (t % (dur + 1)) / dur), x = -30 + 60 * prog;
      s.bus.position.x = x;
      s.wheels.forEach((w) => (w.rotation.y += prog < 1 ? dt * (p.d / p.t) * 0.15 : 0));
      s.posts.forEach((lb, k) => lb.set(f((p.d * k) / 4) + ' km'));
      s.lab.position.set(x, 4, 0);
      s.lab.set((prog * p.t).toFixed(2) + ' h · ' + f(prog * p.d) + ' km · ' + f(p.d / p.t) + ' km/h');
      return [x * 0.5, 0, 0];
    },
  };

  /* ============ P6 · Lever: moving a heavy stone with a bar ============ */
  SCENES.lever = {
    camera: [1, 4.5, 9], target: [0.4, 1, 0], env: { shadow: 8, groundColor: 0xc8b28a },
    setup({ scene, C }, p, s) {
      const rock = H.mesh(new THREE.DodecahedronGeometry(0.5), H.std(0x6b7280)); rock.position.y = 0.4; rock.scale.y = 0.9; scene.add(rock);
      const pivot = new THREE.Group(); pivot.position.y = 0.88; scene.add(pivot); s.pivot = pivot;
      const bar = H.box(4.6, 0.12, 0.14, 0x8b5a2b); bar.position.x = 0.5; pivot.add(bar);
      s.stone = H.mesh(new THREE.DodecahedronGeometry(0.5, 0), H.std(0x94a3b8)); pivot.add(s.stone);
      s.effort = H.arrow(H.hex(C.phys)); pivot.add(s.effort);
      // a simple person pushing
      const person = new THREE.Group();
      const legs = H.cyl(0.14, 0.18, 0.9, 0x1e3a8a, 10); legs.position.y = 0.45; person.add(legs);
      const torso = H.cyl(0.2, 0.18, 0.75, H.hex(C.chem), 12); torso.position.y = 1.25; person.add(torso);
      const head = H.ball(0.17, 0x7c4a2d); head.position.y = 1.82; person.add(head);
      scene.add(person); s.person = person;
      s.lE = H.label('', { h: 0.4 }); scene.add(s.lE);
      s.lL = H.label('', { h: 0.4 }); scene.add(s.lL);
    },
    update(ctx, p, s, t) {
      const L = p.m * 10, E = (L * p.d1) / p.d2, a = 0.1 + Math.sin(t * 1.5) * 0.05;
      s.pivot.rotation.z = -a;
      const sz = 0.18 + Math.cbrt(p.m) * 0.09;
      s.stone.scale.setScalar(sz / 0.5); s.stone.position.set(-p.d1, 0.06 + sz * 0.85, 0);
      const len = 0.4 + E / 350;
      s.effort.position.set(p.d2, 0.08 + len, 0); s.effort.setLength(len, 0.25, 0.18);
      const ex = Math.cos(a) * p.d2, ey = 0.88 - Math.sin(a) * p.d2;
      s.person.position.set(ex + 0.55, 0, 0.1); s.person.scale.setScalar(Math.max(0.6, ey + 0.6) / 1.4);
      s.lE.position.set(ex, ey + len + 0.6, 0); s.lE.set('Effort ' + f(E) + ' N');
      s.lL.position.set(-Math.cos(a) * p.d1, 0.88 + Math.sin(a) * p.d1 + sz * 2 + 0.4, 0); s.lL.set('Load ' + f(L) + ' N');
    },
  };

  /* ============ S1 · Density: what floats in the tank ============ */
  SCENES.density = {
    camera: [5, 5, 9], target: [0, 1.4, 0], env: { shadow: 8, groundColor: 0xd6cfc2 },
    setup({ scene }, p, s) {
      const table = H.box(8, 0.2, 5, 0x8b5a2b); table.position.y = -0.1; table.receiveShadow = true; scene.add(table);
      const tank = H.mesh(new THREE.BoxGeometry(6, 3.2, 3.6), H.glass(), false); tank.position.y = 1.6; scene.add(tank);
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(6, 3.2, 3.6)), new THREE.LineBasicMaterial({ color: 0x64748b })); edges.position.y = 1.6; scene.add(edges);
      const water = H.mesh(new THREE.BoxGeometry(5.95, 2.4, 3.55), H.water(), false); water.position.y = 1.2; water.renderOrder = 2; scene.add(water);
      s.top = 2.4;
      s.block = H.box(1, 1, 1, 0xd9b38c); scene.add(s.block); s.y = 3;
      const refs = [['Cork', 0.24, 0xc8a26b], ['Ice', 0.92, 0xe0f2fe], ['Iron', 7.9, 0x475569]];
      s.refs = refs.map(([n, d, col], i) => { const b = H.ball(0.28, col, d > 5 ? { metalness: 0.7, roughness: 0.3 } : {}); const z = -1.2; const x = -2.2 + i * 0.9; scene.add(b); const lb = H.label(n + ' ' + d, { h: 0.32 }); scene.add(lb); return { b, lb, d, x, z }; });
      s.lab = H.label('', { h: 0.5 }); scene.add(s.lab);
    },
    update(ctx, p, s, t, dt) {
      const rho = p.m / p.V, side = Math.cbrt(p.V) * 0.11;
      s.block.scale.setScalar(side);
      s.block.material.color.set(U.mix('#d9b38c', '#475569', U.clamp((rho - 0.2) / 3, 0, 1)));
      const bob = Math.sin(t * 2) * 0.03;
      const target = rho < 1 ? s.top - side * rho + side / 2 + bob : side / 2 + 0.01;
      s.y = U.lerp(s.y, target, Math.min(1, dt * 2.5 || 1));
      s.block.position.set(0.8, s.y, 0.3);
      s.refs.forEach((r, i) => { const rr = 0.28, y = r.d < 1 ? s.top - 2 * rr * r.d + rr + Math.sin(t * 2 + i) * 0.02 : rr; r.b.position.set(r.x, y, r.z); r.lb.position.set(r.x, 3.6, r.z); });
      s.lab.position.set(0.8, 4.3, 0.3);
      s.lab.set(f(rho) + ' g/cm³ · ' + (rho < 1 ? 'floats' : rho > 1 ? 'sinks' : 'hovers'));
    },
  };

  /* ============ S1 · Atom in 3D ============ */
  const ELs = ['H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca'];
  SCENES.atom = {
    camera: [0, 4, 15], target: [0, 0, 0], env: { ground: false },
    setup({ scene }, p, s) { s.g = new THREE.Group(); scene.add(s.g); s.key = ''; s.lab = H.label('', { h: 0.9 }); s.lab.position.set(0, 5.2, 0); scene.add(s.lab); },
    build(p, s, C) {
      while (s.g.children.length) { const o = s.g.children.pop(); if (o.geometry) o.geometry.dispose(); }
      const rnd = U.seeded(p.Z * 50 + p.N), n = p.Z + p.N, rn = 0.35 + Math.cbrt(n) * 0.28;
      const pm = H.std(H.hex(C.bad), { roughness: 0.4 }), nm = H.std(0x9ca3af, { roughness: 0.5 });
      for (let i = 0; i < n; i++) {
        const u = rnd() * 2 - 1, th = rnd() * Math.PI * 2, r = Math.cbrt(rnd()) * rn, q = Math.sqrt(1 - u * u);
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 10), i < p.Z ? pm : nm); b.position.set(r * q * Math.cos(th), r * u, r * q * Math.sin(th)); s.g.add(b);
      }
      const shells = []; let z = p.Z; for (const cap of [2, 8, 8, 2]) { if (z <= 0) break; shells.push(Math.min(cap, z)); z -= cap; }
      s.e = [];
      const em = new THREE.MeshBasicMaterial({ color: H.hex(C.comp) });
      shells.forEach((cnt, k) => {
        const R = 2 + k * 1.4, tilt = new THREE.Group(); tilt.rotation.set(0.5 + k * 0.7, k * 1.1, 0.2 * k); s.g.add(tilt);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(R, 0.02, 6, 96), new THREE.MeshBasicMaterial({ color: 0x94a3b8 })); ring.rotation.x = Math.PI / 2; tilt.add(ring);
        for (let j = 0; j < cnt; j++) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), em); tilt.add(e); s.e.push({ e, R, a: (j / cnt) * Math.PI * 2, w: 1.2 - k * 0.2 }); }
      });
    },
    update({ C }, p, s, t, dt) {
      const key = p.Z + ':' + p.N;
      if (key !== s.key) { s.key = key; this.build(p, s, C); }
      s.e.forEach((o) => { o.a += o.w * dt; o.e.position.set(Math.cos(o.a) * o.R, 0, Math.sin(o.a) * o.R); });
      s.g.rotation.y += dt * 0.15;
      s.lab.set(ELs[p.Z - 1] + '-' + (p.Z + p.N) + ' · ' + p.Z + ' protons · ' + p.N + ' neutrons · ' + p.Z + ' electrons');
    },
  };

  /* ============ S2 · Pressure: a village water tank ============ */
  SCENES['liquid-pressure'] = {
    camera: [16, 9, 20], target: [3, 5, 0], env: { shadow: 20 },
    setup({ scene }, p, s) {
      const base = H.box(6.5, 0.4, 6.5, 0x9ca3af); base.position.y = 0.2; scene.add(base);
      const tank = H.mesh(new THREE.CylinderGeometry(2.6, 2.6, 12.6, 40, 1, true), H.glass(0xe0f2fe, 0.22), false); tank.position.y = 0.4 + 6.3; scene.add(tank);
      const rim = H.mesh(new THREE.TorusGeometry(2.6, 0.06, 8, 48), H.std(0x64748b)); rim.rotation.x = Math.PI / 2; rim.position.y = 13; scene.add(rim);
      s.water = H.mesh(new THREE.CylinderGeometry(2.55, 2.55, 1, 40), H.water(0x2563eb, 0.5), false); scene.add(s.water);
      for (let i = 0; i < 4; i++) scene.add(H.house(12 + (i % 2) * 5, -8 + i * 5, i));
      // jets of droplets
      s.jets = [0.25, 0.55, 0.85].map((k) => {
        const N = 70, geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
        const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0x3b82f6, size: 0.22 })); scene.add(pts);
        const lb = H.label('', { h: 0.6 }); scene.add(lb);
        return { k, pts, N, lb };
      });
    },
    update(ctx, p, s, t) {
      const h = p.h;
      s.water.scale.y = h; s.water.position.y = 0.4 + h / 2;
      s.jets.forEach((j) => {
        const depth = j.k * h, y0 = 0.4 + h - depth, v = Math.sqrt(2 * 9.81 * depth);
        const arr = j.pts.geometry.attributes.position.array;
        for (let i = 0; i < j.N; i++) {
          const tau = ((t * 0.9 + i / j.N) % 1) * 1.6;
          let x = 2.6 + v * tau * 0.45, y = y0 - 4.9 * tau * tau * 0.45;
          if (y < 0.05) y = 0.05;
          arr[i * 3] = x; arr[i * 3 + 1] = y; arr[i * 3 + 2] = (i % 5 - 2) * 0.03;
        }
        j.pts.geometry.attributes.position.needsUpdate = true;
        j.lb.position.set(-4.6, y0, 0); j.lb.set(f(depth) + ' m deep → ' + f((p.rho * 10 * depth) / 1000) + ' kPa');
      });
    },
  };

  /* ============ S2 · Archimedes: a stone on a spring balance ============ */
  SCENES.archimedes = {
    camera: [3.5, 4, 8], target: [0, 2.2, 0], env: { shadow: 8, groundColor: 0xd6cfc2 },
    setup({ scene }, p, s) {
      const table = H.box(6, 0.2, 4, 0x8b5a2b); table.position.y = -0.1; scene.add(table);
      const pole = H.cyl(0.06, 0.06, 5.4, 0x475569, 10); pole.position.set(-1.8, 2.7, -0.8); scene.add(pole);
      const arm = H.box(2.2, 0.08, 0.08, 0x475569); arm.position.set(-0.8, 5.35, -0.8); scene.add(arm);
      s.spring = H.line([[0, 0, 0], [0, -1, 0]], 0x334155); s.spring.position.set(0, 5.3, -0.8); scene.add(s.spring);
      s.stone = H.mesh(new THREE.DodecahedronGeometry(0.5), H.std(0x6b7280)); scene.add(s.stone);
      s.liquid = H.mesh(new THREE.BoxGeometry(2.6, 1.9, 2.2), H.water(), false); s.liquid.position.set(0, 0.95, -0.8); s.liquid.renderOrder = 2; scene.add(s.liquid);
      const beaker = H.mesh(new THREE.BoxGeometry(2.7, 2.6, 2.3), H.glass(), false); beaker.position.set(0, 1.3, -0.8); scene.add(beaker);
      s.lab = H.label('', { h: 0.5 }); s.lab.position.set(1.6, 5.1, -0.8); scene.add(s.lab);
    },
    update(ctx, p, s, t) {
      const Vm = p.V / 1e6, W = p.rho * Vm * 10, Up = p.rf * Vm * 10;
      const r = Math.cbrt(p.V) * 0.045;
      s.stone.scale.setScalar(r / 0.5);
      const dip = (1 - Math.cos(t * 0.8)) / 2; // 0 = in air, 1 = fully under
      const top = 1.9, yAir = 3.1, yIn = 0.95;
      const sy = U.lerp(yAir, yIn, dip);
      const sub = U.clamp((top - (sy - r)) / (2 * r), 0, 1);
      const reading = W - Up * sub;
      const pts = []; for (let i = 0; i <= 80; i++) { const k = i / 80; pts.push([Math.cos(k * 40) * 0.12, -k * Math.max(0.4, 5.3 - sy - r - 0.05), Math.sin(k * 40) * 0.12]); }
      H.setLine(s.spring, pts);
      s.stone.position.set(0, sy, -0.8);
      s.liquid.material.color.set(U.mix('#7dd3fc', '#1d4ed8', U.clamp((p.rf - 800) / 500, 0, 1)));
      s.lab.set('Balance reads ' + f(reading) + ' N  (upthrust ' + f(Up * sub) + ' N)');
    },
  };

  /* ============ S3 · Heat: boiling water on a stove ============ */
  const HMc = [4200, 2000, 900, 450, 390];
  SCENES.heat = {
    camera: [4, 4.5, 7], target: [0, 1.8, 0], env: { shadow: 8, groundColor: 0xd6cfc2 },
    setup({ scene }, p, s) {
      const stove = H.box(2.4, 1, 2.4, 0x334155); stove.position.y = 0.5; scene.add(stove);
      s.flames = []; for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; const fl = H.mesh(new THREE.ConeGeometry(0.1, 0.4, 8), new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.85 }), false); fl.position.set(Math.cos(a) * 0.55, 1.15, Math.sin(a) * 0.55); scene.add(fl); s.flames.push(fl); }
      const pot = H.mesh(new THREE.CylinderGeometry(0.9, 0.85, 1.2, 40, 1, true), H.std(0xcbd5e1, { metalness: 0.6, roughness: 0.3, side: THREE.DoubleSide })); pot.position.y = 1.9; scene.add(pot);
      const bottom = H.cyl(0.85, 0.85, 0.05, 0xcbd5e1, 40); bottom.position.y = 1.3; scene.add(bottom);
      s.water = H.cyl(0.84, 0.84, 0.9, 0x93c5fd, 40); s.water.position.y = 1.78; scene.add(s.water);
      s.thermo = H.cyl(0.05, 0.05, 2.5, 0xef4444, 10); scene.add(s.thermo);
      const tube = H.mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.6, 12), H.glass(0xffffff, 0.3), false); tube.position.set(1.7, 2.3, 0); scene.add(tube);
      const bulb = H.ball(0.16, 0xef4444); bulb.position.set(1.7, 0.95, 0); scene.add(bulb);
      const N = 80, geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
      s.steam = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.18, transparent: true, opacity: 0.6 })); scene.add(s.steam);
      s.lab = H.label('', { h: 0.45 }); s.lab.position.set(0, 4.2, 0); scene.add(s.lab);
    },
    update(ctx, p, s, t) {
      const c = HMc[p.k], Q = p.m * c * p.T, tot = Q / p.P, dur = U.clamp(tot / 60, 2, 8);
      const k = Math.min(1, (t % (dur + 1.5)) / dur), temp = 20 + p.T * k;
      s.water.material.color.set(U.mix('#93c5fd', p.k === 0 ? '#fca5a5' : '#f59e0b', k));
      const hT = (temp / 110) * 2.5; s.thermo.scale.y = Math.max(0.02, hT / 2.5); s.thermo.position.set(1.7, 1.05 + hT / 2, 0);
      s.flames.forEach((fl, i) => { fl.scale.y = 0.8 + Math.sin(t * 12 + i * 1.7) * 0.25 * (p.P / 2000) + p.P / 4000; });
      const arr = s.steam.geometry.attributes.position.array, boiling = temp > 95 && p.k === 0;
      for (let i = 0; i < 80; i++) { const ph = (t * 0.5 + i / 80) % 1; arr[i * 3] = Math.sin(i * 7.3 + ph * 4) * 0.5; arr[i * 3 + 1] = boiling ? 2.4 + ph * 2 : -10; arr[i * 3 + 2] = Math.cos(i * 3.1 + ph * 3) * 0.5; }
      s.steam.geometry.attributes.position.needsUpdate = true;
      s.lab.set(temp.toFixed(0) + ' °C · ' + (k * tot).toFixed(0) + ' s of ' + tot.toFixed(0) + ' s · ' + f((Q * k) / 1000) + ' kJ');
    },
  };

  /* ============ S3 · Transformer and power lines / phone charger ============ */
  SCENES.transformer = {
    camera: [3, 6, 15], target: [3, 2.5, 0], env: { shadow: 16 },
    setup({ scene, C }, p, s) {
      const core = new THREE.Group(); core.position.set(-3, 2.6, 0); scene.add(core);
      const cm = H.std(0x6b7280, { metalness: 0.5, roughness: 0.4 });
      [[0, 1.6, 3.6, 0.5], [0, -1.6, 3.6, 0.5], [-1.55, 0, 0.5, 3.7], [1.55, 0, 0.5, 3.7]].forEach(([x, y, w, h]) => { const b = H.mesh(new THREE.BoxGeometry(w, h, 0.5), cm); b.position.set(x, y, 0); core.add(b); });
      s.core = core; s.coilKey = '';
      const plinth = H.box(4.6, 0.4, 1.6, 0x475569); plinth.position.set(-3, 0.2, 0); scene.add(plinth);
      s.pylons = new THREE.Group(); scene.add(s.pylons);
      for (let i = 0; i < 3; i++) { const g = new THREE.Group(); const leg = H.cyl(0.08, 0.25, 7, 0x94a3b8, 6); leg.position.y = 3.5; g.add(leg); const arm = H.box(2.4, 0.12, 0.12, 0x94a3b8); arm.position.y = 6.8; g.add(arm); g.position.set(2 + i * 6, 0, 0); s.pylons.add(g); }
      s.wires = [-1, 1].map((z) => { const l = H.line([[0, 0, 0]], 0x334155); s.pylons.add(l); return { l, z }; });
      const wpts = (z) => { const out = []; for (let i = 0; i <= 60; i++) { const x = -1.3 + (i / 60) * 15.3; const seg = (x - 2) / 6; const fr = seg - Math.floor(seg); out.push([x, 6.8 - Math.sin(Math.PI * U.clamp(fr, 0, 1)) * 0.7 * (x > 2 ? 1 : 0.2), z * 1.1]); } return out; };
      s.wires.forEach((w) => H.setLine(w.l, wpts(w.z)));
      s.pulses = []; for (let i = 0; i < 6; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfacc15 })); s.pylons.add(b); s.pulses.push(b); }
      s.wpts = wpts;
      s.phone = new THREE.Group(); const ph = H.box(0.8, 1.6, 0.1, 0x111827); s.phone.add(ph); const scr = H.mesh(new THREE.BoxGeometry(0.7, 1.4, 0.02), new THREE.MeshBasicMaterial({ color: H.hex(C.comp) }), false); scr.position.z = 0.06; s.phone.add(scr); s.phone.position.set(3, 1, 0); s.phone.rotation.x = -0.3; scene.add(s.phone);
      s.cable = H.line([[-1.5, 2.6, 0], [0.5, 1.2, 0], [2.6, 1, 0]], 0x111827); scene.add(s.cable);
      s.lab = H.label('', { h: 0.7 }); s.lab.position.set(-3, 5.6, 0); scene.add(s.lab);
    },
    coil(x, turns, color) {
      const n = U.clamp(Math.round(turns / 60), 3, 30), pts = [];
      for (let i = 0; i <= n * 24; i++) { const a = (i / 24) * Math.PI * 2; pts.push(new THREE.Vector3(x + Math.cos(a) * 0.42, -1.2 + (2.4 * i) / (n * 24), Math.sin(a) * 0.42)); }
      return H.mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n * 24, 0.045, 6, false), H.std(color, { metalness: 0.6, roughness: 0.35 }));
    },
    update({ C }, p, s, t) {
      const key = p.Np + ':' + p.Ns;
      if (key !== s.coilKey) {
        s.coilKey = key;
        if (s.coils) s.coils.forEach((c) => { s.core.remove(c); c.geometry.dispose(); });
        s.coils = [this.coil(-1.55, p.Np, 0xb45309), this.coil(1.55, p.Ns, 0x2563eb)]; s.coils.forEach((c) => s.core.add(c));
      }
      const Vs = (p.Vp * p.Ns) / p.Np, up = Vs > p.Vp;
      s.pylons.visible = up; s.phone.visible = !up; s.cable.visible = !up;
      if (up) { const pts = s.wpts(1); s.pulses.forEach((b, i) => { const k = ((t * 0.25 + i / 6) % 1) * 60; const q = pts[Math.floor(k)]; b.position.set(q[0], q[1], i % 2 ? 1.1 : -1.1); }); }
      s.lab.set(p.Vp + ' V in → ' + f(Vs) + ' V out · ' + (up ? 'step-up for power lines' : 'step-down for a phone'));
    },
  };

  /* ============ S4 · Projectile: a goal kick on a football pitch ============ */
  SCENES.projectile = {
    camera: [-10, 26, 62], target: [0, 4, 0], env: { shadow: 60, groundColor: 0x6aa84f, groundSize: 400 },
    setup({ scene }, p, s) {
      const pitch = H.mesh(new THREE.PlaneGeometry(105, 68), H.std(0x4c9a3c), false, true); pitch.rotation.x = -Math.PI / 2; pitch.position.y = 0.01; scene.add(pitch);
      for (let i = 0; i < 10; i++) { const stripe = H.mesh(new THREE.PlaneGeometry(10.5, 68), H.std(i % 2 ? 0x56a845 : 0x4c9a3c), false, true); stripe.rotation.x = -Math.PI / 2; stripe.position.set(-47.25 + i * 10.5, 0.015, 0); scene.add(stripe); }
      const lm = new THREE.LineBasicMaterial({ color: 0xffffff });
      const L = (pts) => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts.map((q) => new THREE.Vector3(q[0], 0.03, q[1]))), lm); scene.add(l); };
      L([[-52.5, -34], [52.5, -34], [52.5, 34], [-52.5, 34], [-52.5, -34]]); L([[0, -34], [0, 34]]);
      const circ = []; for (let i = 0; i <= 64; i++) { const a = (i / 64) * Math.PI * 2; circ.push([Math.cos(a) * 9.15, Math.sin(a) * 9.15]); } L(circ);
      [-1, 1].forEach((sd) => { L([[sd * 52.5, -20], [sd * (52.5 - 16.5), -20], [sd * (52.5 - 16.5), 20], [sd * 52.5, 20]]);
        const gm = H.std(0xffffff); [-3.66, 3.66].forEach((z) => { const post = H.mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.44, 8), gm); post.position.set(sd * 52.5, 1.22, z); scene.add(post); });
        const bar = H.mesh(new THREE.CylinderGeometry(0.06, 0.06, 7.32, 8), gm); bar.rotation.x = Math.PI / 2; bar.position.set(sd * 52.5, 2.44, 0); scene.add(bar); });
      s.ball = H.ball(0.6, 0xffffff, { roughness: 0.5 }); scene.add(s.ball);
      s.path = H.line([[0, 0, 0]], 0xf97316); scene.add(s.path);
      s.ghost = H.line([[0, 0, 0]], 0xffffff, { dashed: true, dash: 1.2, gap: 0.9 }); scene.add(s.ghost);
      s.mark = H.mesh(new THREE.RingGeometry(0.8, 1.1, 32), new THREE.MeshBasicMaterial({ color: 0xf97316 }), false); s.mark.rotation.x = -Math.PI / 2; scene.add(s.mark);
      s.lab = H.label('', { h: 2.2 }); scene.add(s.lab);
      s.key = '';
    },
    update(ctx, p, s, t) {
      const x0 = -45, r = rad(p.th), T = (2 * p.v * Math.sin(r)) / p.g, R = (p.v * p.v * Math.sin(2 * r)) / p.g, Hm = (p.v * Math.sin(r)) ** 2 / (2 * p.g);
      const key = p.v + ':' + p.th + ':' + p.g;
      if (key !== s.key) {
        s.key = key;
        const path = (ang) => { const rr = rad(ang), TT = (2 * p.v * Math.sin(rr)) / p.g, out = []; for (let i = 0; i <= 80; i++) { const tt = (TT * i) / 80; out.push([x0 + p.v * Math.cos(rr) * tt, 0.6 + p.v * Math.sin(rr) * tt - 0.5 * p.g * tt * tt, 0]); } return out; };
        H.setLine(s.path, path(p.th)); H.setLine(s.ghost, path(45));
        s.mark.position.set(x0 + R, 0.04, 0);
      }
      const tau = Math.min(t % (T + 1), T);
      s.ball.position.set(x0 + p.v * Math.cos(r) * tau, 0.6 + p.v * Math.sin(r) * tau - 0.5 * p.g * tau * tau, 0);
      s.ball.rotation.z -= 0.1;
      s.lab.position.set(x0 + R / 2, Hm + 5, 0);
      s.lab.set('Range ' + f(R) + ' m · height ' + f(Hm) + ' m · ' + f(T) + ' s in the air');
      return [x0 + R / 2, Math.min(Hm / 2, 15), 0];
    },
  };

  /* ============ S4 · Ideal gas: particles in a cylinder with a piston ============ */
  SCENES['ideal-gas'] = {
    camera: [4, 5, 13], target: [3.5, 1.6, 0], env: { shadow: 12, groundColor: 0xd6cfc2 },
    setup({ scene }, p, s) {
      s.box = H.mesh(new THREE.BoxGeometry(1, 3, 3), H.glass(0xe0f2fe, 0.15), false); scene.add(s.box);
      s.edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 3, 3)), new THREE.LineBasicMaterial({ color: 0x64748b })); scene.add(s.edges);
      s.piston = H.box(0.3, 3, 3, 0x64748b, { metalness: 0.5, roughness: 0.35 }); scene.add(s.piston);
      s.rod = H.cyl(0.12, 0.12, 4, 0x94a3b8, 12); s.rod.rotation.z = Math.PI / 2; scene.add(s.rod);
      const MAX = 90;
      s.im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.09, 10, 8), H.std(0xffffff, { roughness: 0.4 }), MAX); s.im.castShadow = true; scene.add(s.im);
      s.parts = []; const rnd = Math.random;
      for (let i = 0; i < MAX; i++) { const u = rnd() * 2 - 1, a = rnd() * 6.283, q = Math.sqrt(1 - u * u); s.parts.push({ x: rnd() * 2, y: 0.2 + rnd() * 2.6, z: -1.3 + rnd() * 2.6, dx: q * Math.cos(a), dy: u, dz: q * Math.sin(a), k: 0.6 + rnd() * 0.8 }); }
      s.dummy = new THREE.Object3D();
      s.lab = H.label('', { h: 0.7 }); scene.add(s.lab);
      const stand = H.box(10, 0.1, 3.4, 0x8b5a2b); stand.position.set(4, 0.05, 0); scene.add(stand);
    },
    update(ctx, p, s, t, dt) {
      const len = (p.V / 40) * 8, n = Math.round(p.n * 30), sp = 2.2 * Math.sqrt(p.T / 300), P = (p.n * 8.314 * p.T) / p.V;
      s.box.scale.x = len; s.box.position.set(len / 2, 1.6, 0); s.edges.scale.x = len; s.edges.position.copy(s.box.position);
      s.piston.position.set(len + 0.15, 1.6, 0); s.rod.position.set(len + 2.3, 1.6, 0);
      s.im.count = n;
      s.im.material.color.set(U.mix('#2f6fdb', '#e03a2f', U.clamp((p.T - 150) / 450, 0, 1)));
      for (let i = 0; i < n; i++) {
        const q = s.parts[i];
        q.x += q.dx * sp * q.k * dt; q.y += q.dy * sp * q.k * dt; q.z += q.dz * sp * q.k * dt;
        if (q.x < 0.1) { q.x = 0.1; q.dx = Math.abs(q.dx); } if (q.x > len - 0.1) { q.x = len - 0.1; q.dx = -Math.abs(q.dx); }
        if (q.y < 0.2) { q.y = 0.2; q.dy = Math.abs(q.dy); } if (q.y > 3) { q.y = 3; q.dy = -Math.abs(q.dy); }
        if (q.z < -1.4) { q.z = -1.4; q.dz = Math.abs(q.dz); } if (q.z > 1.4) { q.z = 1.4; q.dz = -Math.abs(q.dz); }
        s.dummy.position.set(q.x, q.y, q.z); s.dummy.updateMatrix(); s.im.setMatrixAt(i, s.dummy.matrix);
      }
      s.im.instanceMatrix.needsUpdate = true;
      s.lab.position.set(len / 2, 4, 0); s.lab.set('P = ' + f(P) + ' kPa · ' + p.T + ' K · ' + f(p.V) + ' L · ' + n + ' particles shown');
      return [len / 2 + 1, 1.6, 0];
    },
  };

  /* ============ S5 · Pendulum: a playground swing ============ */
  SCENES.pendulum = {
    camera: [7, 3.5, 7], target: [0, 1.8, 0], env: { shadow: 8 },
    setup({ scene, C }, p, s) {
      s.frame = new THREE.Group(); scene.add(s.frame);
      s.legs = []; for (let i = 0; i < 4; i++) { const l = H.cyl(0.06, 0.06, 1, 0x1d4ed8, 10); s.frame.add(l); s.legs.push(l); }
      s.top = H.cyl(0.07, 0.07, 2.2, 0x1d4ed8, 10); s.top.rotation.x = Math.PI / 2; s.frame.add(s.top);
      s.swing = new THREE.Group(); s.frame.add(s.swing);
      s.chains = [-0.3, 0.3].map((z) => { const c = H.cyl(0.015, 0.015, 1, 0x9ca3af, 6); c.position.z = z; s.swing.add(c); return c; });
      s.seat = H.box(0.25, 0.06, 0.7, H.hex(C.phys)); s.swing.add(s.seat);
      s.kid = new THREE.Group(); const body = H.cyl(0.13, 0.15, 0.45, 0x16a34a, 10); body.position.y = 0.28; s.kid.add(body); const hd = H.ball(0.12, 0x7c4a2d); hd.position.y = 0.62; s.kid.add(hd); s.swing.add(s.kid);
      s.lab = H.label('', { h: 0.45 }); scene.add(s.lab); s.ph = 0; s.key = -1;
    },
    update(ctx, p, s, t, dt) {
      const T = 2 * Math.PI * Math.sqrt(p.L / p.g), Ht = p.L + 0.5;
      if (s.key !== Ht) {
        s.key = Ht;
        const spread = 0.35 * Ht;
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz], i) => { const l = s.legs[i], len = Math.hypot(Ht, spread); l.scale.y = len; l.position.set((sx * spread) / 2, Ht / 2, sz * 1.05); l.rotation.z = sx * Math.atan(spread / Ht); });
        s.top.position.set(0, Ht, 0); s.swing.position.set(0, Ht, 0);
        s.chains.forEach((c) => { c.scale.y = p.L; c.position.y = -p.L / 2; }); s.seat.position.y = -p.L; s.kid.position.y = -p.L + 0.03;
      }
      s.ph += (dt * 2 * Math.PI) / T;
      s.swing.rotation.z = rad(p.a) * Math.cos(s.ph);
      s.lab.position.set(0, Ht + 0.8, 0); s.lab.set('L = ' + f(p.L) + ' m · one full swing T = ' + f(T) + ' s');
    },
  };

  /* ============ S6 · Photoelectric effect in a vacuum tube ============ */
  const WL = (nm) => { if (nm < 380) return '#8b5cf6'; const st = [[380, [120, 0, 200]], [440, [40, 60, 255]], [490, [0, 200, 255]], [530, [40, 220, 60]], [580, [255, 230, 0]], [620, [255, 120, 0]], [700, [220, 0, 0]]]; for (let i = 1; i < st.length; i++) if (nm <= st[i][0]) { const [a, ca] = st[i - 1], [b, cb] = st[i], k = (nm - a) / (b - a); return 'rgb(' + ca.map((c, j) => Math.round(c + (cb[j] - c) * k)).join(',') + ')'; } return '#dc2626'; };
  const MET = [2.1, 2.3, 2.28, 2.9, 4.3, 4.7];
  SCENES.photoelectric = {
    camera: [2, 4, 10], target: [0, 1.6, 0], env: { shadow: 8, groundColor: 0xd6cfc2 },
    setup({ scene }, p, s) {
      const table = H.box(9, 0.2, 4, 0x334155); table.position.y = -0.1; scene.add(table);
      const tube = H.mesh(new THREE.CylinderGeometry(1, 1, 6, 40, 1, true), H.glass(0xe0f2fe, 0.16), false); tube.rotation.z = Math.PI / 2; tube.position.y = 1.6; scene.add(tube);
      s.plate = H.box(0.15, 1.4, 1.2, 0x9ca3af, { metalness: 0.8, roughness: 0.3 }); s.plate.position.set(-2.4, 1.6, 0); scene.add(s.plate);
      const anode = H.box(0.1, 1.2, 1, 0xd97706, { metalness: 0.7, roughness: 0.3 }); anode.position.set(2.6, 1.6, 0); scene.add(anode);
      s.lamp = H.ball(0.35, 0xffffff, { emissive: 0xffffff, emissiveIntensity: 1 }); s.lamp.position.set(0.5, 3.8, 1.6); scene.add(s.lamp);
      s.light = new THREE.PointLight(0xffffff, 0.6, 8); s.light.position.copy(s.lamp.position); scene.add(s.light);
      const mk = (color, n) => { const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color }), n); im.count = 0; scene.add(im); return im; };
      s.phIm = mk(0xffffff, 120); s.elIm = mk(0x2563eb, 120); s.ph = []; s.el = []; s.d = new THREE.Object3D();
      s.lab = H.label('', { h: 0.5 }); s.lab.position.set(0, 3.4, -1.4); scene.add(s.lab);
    },
    update(ctx, p, s, t, dt) {
      const E = 1240 / p.wl, phi = MET[p.k], KE = E - phi, col = WL(p.wl);
      s.lamp.material.color.set(col); s.lamp.material.emissive.set(col); s.light.color.set(col); s.phIm.material.color.set(col);
      if (dt > 0 && Math.random() < p.I * dt * 4 && s.ph.length < 120) s.ph.push({ k: 0, y: 1.1 + Math.random(), z: -0.4 + Math.random() * 0.8 });
      s.ph.forEach((q) => (q.k += dt * 1.4));
      s.ph = s.ph.filter((q) => { if (q.k >= 1) { if (KE > 0 && s.el.length < 120) s.el.push({ x: -2.3, y: q.y, z: q.z, v: 1 + Math.sqrt(KE) * 2.2 }); return false; } return true; });
      s.el.forEach((e) => (e.x += e.v * dt)); s.el = s.el.filter((e) => e.x < 2.5);
      s.ph.forEach((q, i) => { s.d.position.set(U.lerp(0.5, -2.3, q.k), U.lerp(3.8, q.y, q.k), U.lerp(1.6, q.z, q.k)); s.d.updateMatrix(); s.phIm.setMatrixAt(i, s.d.matrix); });
      s.el.forEach((e, i) => { s.d.position.set(e.x, e.y, e.z); s.d.updateMatrix(); s.elIm.setMatrixAt(i, s.d.matrix); });
      s.phIm.count = s.ph.length; s.elIm.count = s.el.length; s.phIm.instanceMatrix.needsUpdate = true; s.elIm.instanceMatrix.needsUpdate = true;
      s.lab.set(p.wl + ' nm photons · ' + E.toFixed(2) + ' eV · ' + (KE > 0 ? 'electrons escape with up to ' + KE.toFixed(2) + ' eV' : 'not enough energy (φ = ' + phi + ' eV)'));
    },
  };

  /* ============ S6 · Gradient descent on a 3D error surface ============ */
  const Jf = (x, y) => (x - 3) ** 2 + (y - 1) ** 2 + 1, HS = 0.06;
  SCENES['gradient-descent'] = {
    camera: [-14, 14, 18], target: [0, 1.5, 0], env: { ground: false },
    setup({ scene }, p, s) {
      const geo = new THREE.PlaneGeometry(18, 14, 72, 56); geo.rotateX(-Math.PI / 2);
      const pos = geo.attributes.position, cols = new Float32Array(pos.count * 3), c = new THREE.Color();
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i) + 3, y = pos.getZ(i) + 1, j = Jf(x, y); pos.setY(i, j * HS);
        c.setHSL(0.62 - U.clamp(j / 110, 0, 1) * 0.62, 0.65, 0.52); cols.set([c.r, c.g, c.b], i * 3);
      }
      geo.setAttribute('color', new THREE.BufferAttribute(cols, 3)); geo.computeVertexNormals();
      const surf = H.mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, side: THREE.DoubleSide }), false, true); scene.add(surf);
      const wire = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.08 })); scene.add(wire);
      const flag = H.cyl(0.04, 0.04, 1.2, 0x15803d, 8); flag.position.set(0, 0.06 + 0.6, 0); scene.add(flag);
      const cloth = H.box(0.5, 0.3, 0.02, 0x22c55e); cloth.position.set(0.27, 1.1, 0); scene.add(cloth);
      s.ball = H.ball(0.3, 0xffffff, { roughness: 0.3 }); scene.add(s.ball);
      s.path = H.line([[0, 0, 0]], 0x111827); scene.add(s.path);
      s.lab = H.label('', { h: 0.9 }); s.lab.position.set(0, 9, -7); scene.add(s.lab);
      s.key = '';
    },
    restart(p, s) { s.pt = [p.x0, 5]; s.hist = [s.pt.slice()]; s.clock = 0; },
    update(ctx, p, s, t, dt) {
      const key = p.a + ':' + p.x0;
      if (key !== s.key) { s.key = key; this.restart(p, s); }
      s.clock += dt;
      const div = Math.abs(s.pt[0] - 3) > 30 || Math.abs(s.pt[1] - 1) > 30;
      if (s.clock > 0.55 && s.hist.length < 40 && !div) { s.clock = 0; const g = [2 * (s.pt[0] - 3), 2 * (s.pt[1] - 1)]; s.pt = [s.pt[0] - p.a * g[0], s.pt[1] - p.a * g[1]]; s.hist.push(s.pt.slice()); }
      if (s.hist.length >= 40 && s.clock > 3) this.restart(p, s);
      const W = (q) => [U.clamp(q[0] - 3, -9, 9), Jf(q[0], q[1]) * HS + 0.32, U.clamp(q[1] - 1, -7, 7)];
      H.setLine(s.path, s.hist.filter((q) => Math.abs(q[0] - 3) < 9 && Math.abs(q[1] - 1) < 7).map(W));
      const target = W(s.pt);
      s.ball.position.lerp(new THREE.Vector3(...target), Math.min(1, dt * 6 || 1));
      s.lab.set('step ' + (s.hist.length - 1) + ' · α = ' + p.a + ' · error J = ' + (div ? 'growing without limit' : Jf(s.pt[0], s.pt[1]).toFixed(3)));
    },
  };
})();
