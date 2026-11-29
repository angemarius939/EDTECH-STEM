/* CHP formulas for Senior 2 and Senior 3 */
(function () {
  'use strict';
  const U = CHP.util, f = U.fmt, rad = (d) => (d * Math.PI) / 180;
  const v = (k, s) => `<span class="v" data-v="${k}">${s || k}</span>`;

  /* ============ SENIOR 2 ============ */

  /* S2 · Equations of uniformly accelerated motion */
  CHP.register({
    id: 'suvat', subject: 'physics', topic: 'Linear motion', year: 'S2', keywords: 'acceleration velocity displacement equations of motion braking suvat',
    title: 'Equations of motion',
    formula: `${v('v')} = ${v('u')} + ${v('a')}${v('t')} ,&nbsp;&nbsp; ${v('s')} = ${v('u')}${v('t')} + ½${v('a')}${v('t')}<sup>2</sup>`,
    summary: 'When something speeds up or slows down at a steady rate, two equations predict its final speed and how far it travels. The distance is the area under the speed-time graph.',
    vars: [{ sym: 'u', name: 'Starting velocity', unit: 'm/s' }, { sym: 'v', name: 'Final velocity', unit: 'm/s' }, { sym: 'a', name: 'Acceleration (negative = braking)', unit: 'm/s²' }, { sym: 't', name: 'Time', unit: 's' }, { sym: 's', name: 'Distance travelled', unit: 'm' }],
    params: [
      { id: 'u', sym: 'u', label: 'Starting velocity', min: 0, max: 25, step: 0.5, value: 15, unit: 'm/s' },
      { id: 'a', sym: 'a', label: 'Acceleration', min: -5, max: 4, step: 0.1, value: -3, unit: 'm/s²' },
      { id: 't', sym: 't', label: 'Time', min: 1, max: 10, step: 0.5, value: 5, unit: 's' },
    ],
    calc(p) {
      // a vehicle that brakes stops and does not reverse
      let t = p.t;
      if (p.a < 0 && p.u + p.a * t < 0) t = -p.u / p.a;
      return { t, v: p.u + p.a * t, s: p.u * t + 0.5 * p.a * t * t };
    },
    live(p) {
      const c = this.calc(p), stopped = c.t < p.t;
      return {
        results: [['Final velocity v', c.v, 'm/s'], ['Distance s', c.s, 'm'], ['Speed in km/h', c.v * 3.6, 'km/h']],
        steps: [`v = ${f(p.u)} + (${f(p.a)}) × ${f(c.t)} = <b>${f(c.v)} m/s</b>`, `s = ${f(p.u)} × ${f(c.t)} + ½ × (${f(p.a)}) × ${f(c.t)}² = <b>${f(c.s)} m</b>`, stopped ? `!The vehicle stops after ${f(c.t)} s, before your chosen time, so the equations are used only up to the moment it stops.` : '!The shaded area under the speed-time graph equals the distance travelled.'],
      };
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const c = this.calc(p);
      const dur = Math.max(c.t, 0.5), tau = Math.min(t % (dur + 1.2), dur);
      const pos = p.u * tau + 0.5 * p.a * tau * tau, vel = p.u + p.a * tau;
      const maxS = Math.max(20, ...[0, 0.25, 0.5, 0.75, 1].map((k) => { const tt = k * c.t; return p.u * tt + 0.5 * p.a * tt * tt; }));
      const x0 = 40, x1 = W - 60, ry = H * 0.2;
      ctx.fillStyle = C.soft; ctx.fillRect(x0 - 20, ry - 16, x1 - x0 + 60, 32);
      const step = U.niceStep(maxS / 5);
      for (let m = 0; m <= maxS + 1e-6; m += step) { const x = x0 + (m / maxS) * (x1 - x0); U.line(ctx, [[x, ry + 16], [x, ry + 22]], C.muted, 1); U.text(ctx, f(m) + ' m', x, ry + 32, { color: C.muted, size: 10, align: 'center' }); }
      const cx = x0 + (pos / maxS) * (x1 - x0);
      ctx.fillStyle = C.accent; ctx.fillRect(cx - 20, ry - 11, 40, 18);
      U.dot(ctx, cx - 11, ry + 8, 5, C.ink); U.dot(ctx, cx + 11, ry + 8, 5, C.ink);
      U.text(ctx, f(vel) + ' m/s', cx, ry - 22, { color: C.ink, size: 11.5, weight: 600, align: 'center' });
      // speed-time graph with shaded area
      const vmax = Math.max(5, p.u, p.u + p.a * 10) * 1.15;
      const pl = U.plot(ctx, C, { x: 56, y: H * 0.42, w: W - 80, h: H * 0.46 }, [0, 10], [0, vmax], { xlabel: 'time (s)', ylabel: 'velocity (m/s)', xstep: 1 });
      ctx.fillStyle = U.alpha(C.accent, 0.25); ctx.beginPath(); ctx.moveTo(pl.X(0), pl.Y(0)); ctx.lineTo(pl.X(0), pl.Y(p.u)); ctx.lineTo(pl.X(c.t), pl.Y(c.v)); ctx.lineTo(pl.X(c.t), pl.Y(0)); ctx.closePath(); ctx.fill();
      U.line(ctx, [[pl.X(0), pl.Y(p.u)], [pl.X(c.t), pl.Y(c.v)]], C.accent, 3);
      U.dot(ctx, pl.X(tau), pl.Y(vel), 5, C.ink);
      U.text(ctx, 'area = ' + f(c.s) + ' m', pl.X(c.t / 2), pl.Y(Math.min(p.u, c.v) / 2), { color: C.ink, size: 12, weight: 700, align: 'center' });
    },
    real: {
      place: 'Road safety',
      title: 'How far does a moto travel while braking?',
      text: [
        'A moto travels at 15 m/s (54 km/h). The rider brakes hard, slowing at 3 m/s² on dry tarmac. It stops after t = 15 ÷ 3 = 5 s and travels s = 15 × 5 − ½ × 3 × 5² = 37.5 m.',
        'On a wet road the slowdown might be only 1.5 m/s², so the braking distance doubles to 75 m. Braking distance grows with the square of speed, which is why speed limits near schools are low.',
      ],
      preset: { u: 15, a: -3, t: 5 },
    },
    predict: { q: 'A car doubles its starting speed and brakes with the same deceleration. What happens to its braking distance?', options: ['It doubles', 'It becomes four times longer', 'It stays the same'], answer: 1, why: 'Stopping time doubles and the average speed doubles, so the distance is 2 × 2 = 4 times longer. (From v² = u² + 2as, s depends on u².)' },
    practice() {
      const u = U.rand(0, 20, 1), a = U.pick([0.5, 1, 1.5, 2, 2.5, 3]), t = U.rand(2, 8, 1);
      return U.pick([true, false])
        ? { q: `A bus starts at ${u} m/s and accelerates at ${a} m/s² for ${t} s. What is its final velocity?`, answer: u + a * t, unit: 'm/s', solution: ['v = u + at', `= ${u} + ${a} × ${t}`, `= ${u + a * t} m/s`] }
        : { q: `A cyclist starts at ${u} m/s and accelerates at ${a} m/s² for ${t} s. How far does she travel?`, answer: u * t + 0.5 * a * t * t, unit: 'm', solution: ['s = ut + ½at²', `= ${u} × ${t} + ½ × ${a} × ${t}²`, `= ${u * t} + ${0.5 * a * t * t}`, `= ${u * t + 0.5 * a * t * t} m`] };
    },
  });

  /* S2 · Pressure in liquids */
  CHP.register({
    id: 'liquid-pressure', subject: 'physics', topic: 'Pressure in fluids', year: 'S2', keywords: 'pressure depth liquid density dam water tank hydrostatic',
    title: 'Pressure in liquids',
    formula: `${v('P')} = ${v('rho', 'ρ')}${v('g')}${v('h')}`,
    summary: 'The deeper you go in a liquid, the more liquid is pressing down on you. Pressure grows steadily with depth and with the density of the liquid.',
    vars: [{ sym: 'P', name: 'Pressure from the liquid', unit: 'Pa' }, { sym: 'ρ', v: 'rho', name: 'Density of the liquid', unit: 'kg/m³' }, { sym: 'g', name: 'Gravitational field strength (10)', unit: 'N/kg' }, { sym: 'h', name: 'Depth below the surface', unit: 'm' }],
    params: [
      { id: 'h', sym: 'h', label: 'Height of water in the tank', min: 0.5, max: 12, step: 0.5, value: 6, unit: 'm' },
      { id: 'rho', sym: 'ρ', label: 'Liquid density', min: 700, max: 1300, step: 10, value: 1000, display: (x) => x + ' kg/m³' + (x === 1000 ? ' (water)' : '') },
    ],
    live(p) {
      const P = p.rho * 10 * p.h;
      return {
        results: [['Pressure at the bottom', P / 1000, 'kPa'], ['Pressure halfway down', P / 2000, 'kPa'], ['Force on 1 cm²', P / 1e4, 'N']],
        steps: [`P = ${p.rho} × 10 × ${f(p.h)} = <b>${f(P)} Pa</b> = ${f(P / 1000)} kPa`, '!Pressure depends only on depth and density, not on the shape or width of the container. That is why a dam wall is thicker at the bottom.'],
      };
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const tx = 30, tw = Math.min(170, W * 0.28), base = H - 30, scale = (H - 70) / 12, top = base - p.h * scale;
      const col = U.mix('#7dd3fc', '#1d4ed8', U.clamp((p.rho - 700) / 600, 0, 1));
      ctx.fillStyle = U.alpha(col, 0.55); ctx.fillRect(tx, top, tw, base - top);
      ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(tx, base - 12 * scale - 6); ctx.lineTo(tx, base); ctx.lineTo(tx + tw, base); ctx.lineTo(tx + tw, base - 12 * scale - 6); ctx.stroke();
      // holes at three depths with jets
      [0.25, 0.55, 0.85].forEach((k, i) => {
        const y = top + k * (base - top), depth = k * p.h, P = p.rho * 10 * depth;
        const vj = Math.sqrt(2 * 10 * depth); // Torricelli
        const pts = [];
        for (let tt = 0; tt <= 1.5; tt += 0.03) { const x = tx + tw + vj * tt * 14, yy = y + 0.5 * 10 * tt * tt * 14; if (yy > base) break; pts.push([x, yy]); }
        U.line(ctx, pts, col, 3);
        const ph = (t * 2 + i * 0.3) % 1, drop = pts[Math.floor(ph * (pts.length - 1))];
        if (drop) U.dot(ctx, drop[0], drop[1], 3, col);
        U.text(ctx, f(depth) + ' m deep → ' + f(P / 1000) + ' kPa', tx + 6, y, { color: C.ink, size: 11, weight: 600 });
        U.dot(ctx, tx + tw, y, 3, C.ink);
      });
      U.text(ctx, 'Deeper holes squirt further', tx + tw + 20, top - 14, { color: C.muted, size: 11.5 });
      // pressure vs depth graph
      const gx = W * 0.62, pl = U.plot(ctx, C, { x: gx, y: 30, w: W - gx - 20, h: H - 80 }, [0, 160], [0, 12], { xlabel: 'pressure (kPa)', ylabel: 'depth (m)', xstep: 40, ystep: 3 });
      U.line(ctx, [[pl.X(0), pl.Y(0)], [pl.X((p.rho * 10 * 12) / 1000), pl.Y(12)]], C.line, 1.5, [4, 4]);
      U.line(ctx, [[pl.X(0), pl.Y(0)], [pl.X((p.rho * 10 * p.h) / 1000), pl.Y(p.h)]], C.accent, 3);
      U.dot(ctx, pl.X((p.rho * 10 * p.h) / 1000), pl.Y(p.h), 5, C.accent);
    },
    real: {
      place: 'Village water supply',
      title: 'Why water tanks stand on tall towers',
      text: [
        'A community water tank sits on a tower so the water surface is 10 m above the taps. The pressure at the taps is P = 1000 × 10 × 10 = 100 000 Pa (100 kPa), enough to push water through long pipes to homes.',
        'Divers feel the same effect: every 10 m of water adds about 100 kPa, roughly the pressure of the whole atmosphere.',
        'Dams are built thicker at the bottom because that is where the water pushes hardest.',
      ],
      preset: { h: 10, rho: 1000 },
    },
    predict: { q: 'Two tanks hold water to the same depth. One is wide, one is narrow. Where is the pressure at the bottom greater?', options: ['The wide tank', 'The narrow tank', 'It is the same in both'], answer: 2, why: 'P = ρgh uses only depth and density. The wide tank holds more water, but it is spread over a bigger area, so the pressure is the same.' },
    practice() {
      const h = U.rand(1, 20, 0.5), rho = U.pick([800, 1000, 1030, 1200]);
      return { q: `What is the pressure ${h} m below the surface of a liquid with density ${rho} kg/m³? (g = 10 N/kg, answer in kPa)`, answer: (rho * 10 * h) / 1000, unit: 'kPa', solution: ['P = ρgh', `= ${rho} × 10 × ${h}`, `= ${rho * 10 * h} Pa`, `= ${(rho * 10 * h) / 1000} kPa`] };
    },
  });

  /* S2 · Archimedes' principle */
  CHP.register({
    id: 'archimedes', subject: 'physics', topic: 'Pressure in fluids', year: 'S2', keywords: 'upthrust buoyancy archimedes displaced water apparent weight float',
    title: 'Archimedes’ principle',
    formula: `${v('U', 'Upthrust')} = ${v('rf', 'ρ<sub>fluid</sub>')} × ${v('V', 'V<sub>submerged</sub>')} × ${v('g')}`,
    summary: 'Any object in a liquid is pushed up by a force equal to the weight of the liquid it pushes aside. That is why things feel lighter in water.',
    vars: [{ sym: 'Upthrust', v: 'U', name: 'Upward force from the liquid', unit: 'N' }, { sym: 'ρ_fluid', v: 'rf', name: 'Density of the liquid', unit: 'kg/m³' }, { sym: 'V', name: 'Volume under the surface', unit: 'm³' }, { sym: 'g', name: 'Gravitational field strength (10)', unit: 'N/kg' }],
    params: [
      { id: 'V', sym: 'V', label: 'Volume of the stone', min: 100, max: 2000, step: 50, value: 800, unit: 'cm³' },
      { id: 'rho', label: 'Density of the stone', min: 1500, max: 8000, step: 100, value: 2700, unit: 'kg/m³' },
      { id: 'rf', sym: 'ρ', label: 'Liquid density', min: 800, max: 1300, step: 10, value: 1000, unit: 'kg/m³' },
    ],
    calc(p) { const Vm = p.V / 1e6, Wt = p.rho * Vm * 10, Up = p.rf * Vm * 10; return { Wt, Up, app: Wt - Up, disp: p.V }; },
    live(p) {
      const c = this.calc(p);
      return {
        results: [['Weight in air', c.Wt, 'N'], ['Upthrust', c.Up, 'N'], ['Reading in liquid', c.app, 'N']],
        steps: [`V = ${p.V} cm³ = ${f(p.V / 1e6)} m³`, `Upthrust = ${p.rf} × ${f(p.V / 1e6)} × 10 = <b>${f(c.Up)} N</b>`, `Apparent weight = ${f(c.Wt)} − ${f(c.Up)} = <b>${f(c.app)} N</b>`, `!The overflow cup collects ${p.V} cm³ of liquid, whose weight is exactly the upthrust.`],
      };
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const c = this.calc(p);
      // spring balances: in air (left) and in liquid (right)
      const drawBalance = (x, reading, inLiquid) => {
        const top = 30, ext = 20 + reading * 3.2;
        U.line(ctx, [[x - 30, top], [x + 30, top]], C.ink, 4);
        ctx.strokeStyle = C.muted; ctx.lineWidth = 2; ctx.beginPath();
        for (let i = 0; i <= 12; i++) ctx.lineTo(x + (i % 2 ? 8 : -8), top + 8 + (i * ext) / 12);
        ctx.stroke();
        const sy = top + 8 + ext + 10, side = 16 + Math.cbrt(p.V) * 3;
        U.line(ctx, [[x, sy - 10], [x, sy]], C.ink, 1.5);
        ctx.fillStyle = '#6b7280'; ctx.fillRect(x - side / 2, sy, side, side);
        U.text(ctx, f(reading) + ' N', x + 36, top + 20, { color: C.accent, size: 14, weight: 700 });
        U.text(ctx, inLiquid ? 'in liquid' : 'in air', x, H - 14, { color: C.muted, size: 12, align: 'center' });
        return { sy, side };
      };
      drawBalance(W * 0.22, c.Wt, false);
      const bx = W * 0.6, b = drawBalance(bx, c.app, true);
      // beaker with spout, water level just at stone
      const bw = 150, bTop = b.sy - 18, bBot = H - 36;
      ctx.fillStyle = U.alpha('#3b82f6', 0.2); ctx.fillRect(bx - bw / 2, bTop, bw, bBot - bTop);
      ctx.fillStyle = '#6b7280'; ctx.fillRect(bx - b.side / 2, b.sy, b.side, b.side);
      ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(bx - bw / 2, bTop - 20); ctx.lineTo(bx - bw / 2, bBot); ctx.lineTo(bx + bw / 2, bBot); ctx.lineTo(bx + bw / 2, bTop); ctx.lineTo(bx + bw / 2 + 24, bTop + 8); ctx.stroke();
      // overflow cup
      const cupX = bx + bw / 2 + 34, cupH = 70, fill = Math.min(1, p.V / 2000);
      ctx.fillStyle = U.alpha('#3b82f6', 0.45); ctx.fillRect(cupX, bBot - cupH * fill, 46, cupH * fill);
      ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.moveTo(cupX, bBot - cupH); ctx.lineTo(cupX, bBot); ctx.lineTo(cupX + 46, bBot); ctx.lineTo(cupX + 46, bBot - cupH); ctx.stroke();
      const ph = (t * 3) % 1; U.dot(ctx, bx + bw / 2 + 26, bTop + 10 + ph * 30, 2.5, '#3b82f6');
      U.text(ctx, p.V + ' cm³ out', cupX + 23, bBot - cupH - 10, { color: C.ink, size: 11, align: 'center' });
      U.arrow(ctx, bx - b.side / 2 - 14, b.sy + b.side, bx - b.side / 2 - 14, b.sy + b.side - 10 - c.Up * 4, C.good, 2.5);
      U.text(ctx, 'upthrust', bx - b.side / 2 - 18, b.sy + b.side - 18 - c.Up * 4, { color: C.good, size: 11, align: 'right' });
    },
    real: {
      place: 'Fetching water and swimming',
      title: 'Why a full jerrycan feels lighter under water',
      text: [
        'When you lift a 20 L jerrycan of water out of a lake, it feels light while under the surface and heavy once it leaves the water. Under water, the upthrust almost cancels its weight.',
        'Ships are designed so the water they push aside weighs as much as the ship and its cargo. Load more cargo and the ship sinks lower until the upthrust balances again.',
      ],
      preset: { V: 800, rho: 2700, rf: 1000 },
    },
    predict: { q: 'You lower the same stone into salty water, which is denser than fresh water. What happens to the balance reading?', options: ['It goes up', 'It goes down', 'It stays the same'], answer: 1, why: 'Upthrust = ρ_fluid × V × g. A denser liquid gives more upthrust, so the stone seems lighter and the reading goes down.' },
    practice() {
      const V = U.rand(100, 1500, 50), rho = U.pick([2000, 2500, 2700, 7800]), Wt = (rho * V * 10) / 1e6, Up = (1000 * V * 10) / 1e6;
      return { q: `A stone of volume ${V} cm³ weighs ${f(Wt, 4)} N in air. What does it weigh when fully under water? (ρ water = 1000 kg/m³, g = 10 N/kg)`, answer: Wt - Up, unit: 'N', solution: [`V = ${V} cm³ = ${V / 1e6} m³`, `Upthrust = 1000 × ${V / 1e6} × 10 = ${f(Up, 4)} N`, `Apparent weight = ${f(Wt, 4)} − ${f(Up, 4)} = ${f(Wt - Up, 4)} N`] };
    },
  });

  /* S2 · Pythagoras */
  CHP.register({
    id: 'pythagoras', subject: 'computing', topic: 'Mathematics · Geometry', year: 'S2', keywords: 'pythagoras right triangle hypotenuse square ladder distance',
    title: 'Pythagoras’ theorem',
    formula: `${v('a')}<sup>2</sup> + ${v('b')}<sup>2</sup> = ${v('c')}<sup>2</sup>`,
    summary: 'In any right-angled triangle, the square drawn on the longest side has exactly the same area as the two smaller squares added together.',
    vars: [{ sym: 'a', name: 'One short side', unit: 'm' }, { sym: 'b', name: 'Other short side', unit: 'm' }, { sym: 'c', name: 'Hypotenuse (longest side, opposite the right angle)', unit: 'm' }],
    params: [
      { id: 'a', sym: 'a', label: 'Side a', min: 1, max: 10, step: 0.5, value: 3, unit: 'm' },
      { id: 'b', sym: 'b', label: 'Side b', min: 1, max: 10, step: 0.5, value: 4, unit: 'm' },
    ],
    live(p) {
      const c = Math.hypot(p.a, p.b);
      return {
        results: [['Hypotenuse c', c, 'm'], ['a² + b²', p.a * p.a + p.b * p.b, 'm²'], ['Angle opposite a', (Math.atan2(p.a, p.b) * 180) / Math.PI, '°']],
        steps: [`c² = ${f(p.a)}² + ${f(p.b)}² = ${f(p.a * p.a)} + ${f(p.b * p.b)} = ${f(p.a * p.a + p.b * p.b)}`, `c = √${f(p.a * p.a + p.b * p.b)} = <b>${f(c)} m</b>`, Number.isInteger(c) ? `!${p.a}, ${p.b}, ${c} is a Pythagorean triple: all whole numbers.` : '!Try a = 3, b = 4 or a = 6, b = 8 to find whole-number answers.'],
      };
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const c = Math.hypot(p.a, p.b);
      const sc = Math.min((W - 40) / (p.a + p.b + c * 0.8 + p.b), (H - 40) / (p.a + p.b + c * 0.6)) * 0.95;
      const ox = 20 + p.b * sc + 10, oy = 20 + p.b * sc + p.a * sc * 0 + c * sc * 0.55;
      const A = [ox, oy], B = [ox + p.b * sc, oy], Cc = [ox, oy - p.a * sc]; // right angle at A
      const sq = (P1, P2, col, label) => {
        const dx = P2[0] - P1[0], dy = P2[1] - P1[1];
        const P3 = [P2[0] + dy, P2[1] - dx], P4 = [P1[0] + dy, P1[1] - dx];
        ctx.fillStyle = U.alpha(col, 0.28); ctx.strokeStyle = col; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(...P1); ctx.lineTo(...P2); ctx.lineTo(...P3); ctx.lineTo(...P4); ctx.closePath(); ctx.fill(); ctx.stroke();
        U.text(ctx, label, (P1[0] + P3[0]) / 2, (P1[1] + P3[1]) / 2, { color: C.ink, size: 13, weight: 700, align: 'center' });
      };
      sq(A, B, C.chem, 'b² = ' + f(p.b * p.b)); // below
      sq(Cc, A, C.phys, 'a² = ' + f(p.a * p.a)); // left
      sq(B, Cc, C.comp, 'c² = ' + f(c * c)); // on hypotenuse
      ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(...A); ctx.lineTo(...B); ctx.lineTo(...Cc); ctx.closePath(); ctx.stroke();
      ctx.strokeRect(A[0], A[1] - 12, 12, 12);
      U.text(ctx, 'b = ' + f(p.b), (A[0] + B[0]) / 2, A[1] - 12, { color: C.ink, size: 11.5, align: 'center' });
      U.text(ctx, 'a = ' + f(p.a), A[0] + 6, (A[1] + Cc[1]) / 2, { color: C.ink, size: 11.5 });
    },
    real: {
      place: 'Construction',
      title: 'How long must the ladder be?',
      text: [
        'A painter needs to reach a window 4 m up a wall, and the foot of the ladder must stand 3 m from the wall for safety. The ladder must be √(3² + 4²) = √25 = 5 m long.',
        'Builders use the 3-4-5 rule to check that the corners of a house foundation are perfectly square: if the diagonal of a 3 m by 4 m corner measures 5 m, the angle is 90°.',
      ],
      preset: { a: 4, b: 3 },
    },
    predict: { q: 'A triangle has sides 5, 12 and 13. Is it right-angled?', options: ['Yes, because 5² + 12² = 13²', 'No, because 5 + 12 is not 13', 'You cannot tell without measuring the angle'], answer: 0, why: '25 + 144 = 169 = 13². When the squares add up like this, the triangle must contain a right angle.' },
    practice() {
      const triples = [[3, 4], [6, 8], [5, 12], [8, 15], [7, 24], [9, 12], [2, 7], [4, 9], [1.5, 2]];
      const [a, b] = U.pick(triples), c = Math.hypot(a, b);
      return { q: `A right-angled triangle has short sides ${a} cm and ${b} cm. How long is the hypotenuse?`, answer: c, unit: 'cm', tol: 0.005, solution: ['c² = a² + b²', `= ${a * a} + ${b * b} = ${a * a + b * b}`, `c = √${a * a + b * b} = ${f(c, 4)} cm`] };
    },
  });

  /* S2 · The mole */
  const SUBS = [['Water', 'H₂O', 18], ['Table salt', 'NaCl', 58.5], ['Carbon dioxide', 'CO₂', 44], ['Calcium carbonate (limestone)', 'CaCO₃', 100], ['Glucose', 'C₆H₁₂O₆', 180], ['Iron', 'Fe', 56]];
  CHP.register({
    id: 'mole', subject: 'chemistry', topic: 'The mole concept', year: 'S2', keywords: 'mole molar mass avogadro particles amount of substance',
    title: 'The mole: counting particles by weighing',
    formula: `${v('n')} = <span class="frac"><span>${v('m')}</span><span>${v('M')}</span></span> ,&nbsp; ${v('N')} = ${v('n')} × ${v('NA', 'N<sub>A</sub>')}`,
    summary: 'Atoms are far too small to count one by one, so chemists count them in moles. One mole is 6.02 × 10²³ particles, and it weighs the molar mass in grams.',
    vars: [{ sym: 'n', name: 'Amount of substance', unit: 'mol' }, { sym: 'm', name: 'Mass', unit: 'g' }, { sym: 'M', name: 'Molar mass', unit: 'g/mol' }, { sym: 'N', name: 'Number of particles', unit: '' }, { sym: 'Nₐ', v: 'NA', name: 'Avogadro constant, 6.02 × 10²³', unit: 'per mol' }],
    params: [
      { id: 'k', label: 'Substance', min: 0, max: 5, step: 1, value: 0, display: (x) => SUBS[x][0] + ' ' + SUBS[x][1] },
      { id: 'm', sym: 'm', label: 'Mass on the balance', min: 1, max: 360, step: 1, value: 36, unit: 'g' },
    ],
    live(p) {
      const [name, fm, M] = SUBS[p.k], n = p.m / M;
      return {
        results: [['Amount n', n, 'mol'], ['Particles N', n * 6.02e23, ''], ['Molar mass M', M, 'g/mol']],
        steps: [`n = ${p.m} g ÷ ${M} g/mol = <b>${f(n)} mol</b>`, `N = ${f(n)} × 6.02 × 10²³ = <b>${f(n * 6.02e23)}</b> particles of ${fm}`, `!${name}: one mole weighs ${M} g. A teaspoon of water (about 5 g) already holds about ${f((5 / 18) * 6.02e23)} molecules.`],
      };
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const [name, fm, M] = SUBS[p.k], n = p.m / M;
      // balance
      const bx = W * 0.28, by = H * 0.62;
      ctx.fillStyle = C.ink; ctx.fillRect(bx - 80, by, 160, 14); ctx.fillRect(bx - 50, by + 14, 100, 30);
      ctx.fillStyle = C.card; ctx.fillRect(bx - 34, by + 20, 68, 18);
      U.text(ctx, p.m + ' g', bx, by + 29, { color: C.ink, size: 12, weight: 700, align: 'center', font: 'JetBrains Mono, monospace' });
      const pile = Math.min(110, 12 + Math.sqrt(p.m) * 6);
      ctx.fillStyle = U.alpha(C.accent, 0.8); ctx.beginPath(); ctx.moveTo(bx - pile, by); ctx.quadraticCurveTo(bx, by - pile * 1.1, bx + pile, by); ctx.fill();
      U.text(ctx, name + ' (' + fm + ')', bx, by - pile - 16, { color: C.ink, size: 13, weight: 600, align: 'center' });
      // mole boxes: each box = 1 mol
      const gx = W * 0.56, gw = W - gx - 20;
      U.text(ctx, 'Each box = 1 mole = 6.02 × 10²³ particles', gx, 26, { color: C.muted, size: 11.5 });
      const full = Math.floor(n), part = n - full, cols = 5, cell = Math.min(gw / cols - 8, 56);
      for (let i = 0; i < Math.min(20, Math.ceil(n)); i++) {
        const x = gx + (i % cols) * (cell + 8), y = 44 + Math.floor(i / cols) * (cell + 8);
        ctx.strokeStyle = C.accent; ctx.lineWidth = 2; ctx.strokeRect(x, y, cell, cell);
        const fr = i < full ? 1 : part;
        ctx.fillStyle = U.alpha(C.accent, 0.35); ctx.fillRect(x, y + cell * (1 - fr), cell, cell * fr);
        const rnd = U.seeded(i + 7);
        for (let d = 0; d < 14 * fr; d++) U.dot(ctx, x + 6 + rnd() * (cell - 12), y + cell - 6 - rnd() * (cell * fr - 12 > 0 ? cell * fr - 12 : 0), 2.2, C.ink);
      }
      if (n > 20) U.text(ctx, '… and more (' + f(n) + ' mol in total)', gx, 44 + 4 * (cell + 8) + 10, { color: C.ink, size: 12 });
      U.text(ctx, f(n) + ' mol', gx, H - 24, { color: C.accent, size: 22, weight: 700, font: 'JetBrains Mono, monospace' });
    },
    real: {
      place: 'Kitchens and clinics',
      title: 'Making oral rehydration solution',
      text: [
        'Health workers mix oral rehydration salts so the right number of particles reaches the body. Recipes are measured by mass, but what matters inside the body is the number of moles.',
        'For example, 58.5 g of table salt is exactly 1 mole of NaCl. 2.9 g of salt (an illustrative amount) is 2.9 ÷ 58.5 ≈ 0.05 mol.',
        'Farmers buying fertiliser and factories making soap use the same calculation to mix ingredients in the right ratio.',
      ],
      preset: { k: 1, m: 117 },
    },
    predict: { q: 'Which contains more molecules: 18 g of water or 44 g of carbon dioxide?', options: ['18 g of water', '44 g of carbon dioxide', 'They contain the same number'], answer: 2, why: '18 g of water is 18 ÷ 18 = 1 mol and 44 g of CO₂ is 44 ÷ 44 = 1 mol. Equal moles means an equal number of molecules.' },
    practice() {
      const [name, fm, M] = U.pick(SUBS), n = U.pick([0.1, 0.25, 0.5, 1.5, 2, 3]), m = +(n * M).toFixed(2);
      return { q: `How many moles are in ${m} g of ${name.toLowerCase()} (${fm}, M = ${M} g/mol)?`, answer: n, unit: 'mol', solution: ['n = m ÷ M', `= ${m} ÷ ${M}`, `= ${n} mol`] };
    },
  });

  /* ============ SENIOR 3 ============ */

  /* S3 · Momentum */
  CHP.register({
    id: 'momentum', subject: 'physics', topic: 'Newton’s laws and momentum', year: 'S3', keywords: 'momentum collision conservation newton impulse mass velocity',
    title: 'Conservation of momentum',
    formula: `${v('m1', 'm<sub>1</sub>')}${v('u1', 'u<sub>1</sub>')} + ${v('m2', 'm<sub>2</sub>')}${v('u2', 'u<sub>2</sub>')} = (${v('m1', 'm<sub>1</sub>')} + ${v('m2', 'm<sub>2</sub>')})${v('v')}`,
    summary: 'Momentum is mass times velocity. In a collision the total momentum before equals the total after. When two objects stick together they share that momentum.',
    vars: [{ sym: 'm₁, m₂', v: 'm1', name: 'Masses of the two trolleys', unit: 'kg' }, { sym: 'u₁, u₂', v: 'u1', name: 'Velocities before (right is positive)', unit: 'm/s' }, { sym: 'v', name: 'Shared velocity after sticking together', unit: 'm/s' }],
    params: [
      { id: 'm1', sym: 'm₁', label: 'Mass of trolley A', min: 1, max: 10, step: 0.5, value: 4, unit: 'kg' },
      { id: 'u1', sym: 'u₁', label: 'Velocity of A', min: 0, max: 6, step: 0.5, value: 3, unit: 'm/s' },
      { id: 'm2', sym: 'm₂', label: 'Mass of trolley B', min: 1, max: 10, step: 0.5, value: 2, unit: 'kg' },
      { id: 'u2', sym: 'u₂', label: 'Velocity of B', min: -6, max: 2, step: 0.5, value: 0, unit: 'm/s' },
    ],
    vAfter(p) { return (p.m1 * p.u1 + p.m2 * p.u2) / (p.m1 + p.m2); },
    live(p) {
      const v2 = this.vAfter(p), pb = p.m1 * p.u1 + p.m2 * p.u2, keB = 0.5 * p.m1 * p.u1 ** 2 + 0.5 * p.m2 * p.u2 ** 2, keA = 0.5 * (p.m1 + p.m2) * v2 * v2;
      return {
        results: [['Velocity after v', v2, 'm/s'], ['Total momentum', pb, 'kg·m/s'], ['Kinetic energy lost', keB - keA, 'J']],
        steps: [`Before: ${f(p.m1)} × ${f(p.u1)} + ${f(p.m2)} × (${f(p.u2)}) = ${f(pb)} kg·m/s`, `v = ${f(pb)} ÷ ${f(p.m1 + p.m2)} = <b>${f(v2)} m/s</b>`, '!Momentum is conserved, but some kinetic energy turns into sound, heat and bending when the trolleys stick together.'],
      };
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const v2 = this.vAfter(p), cyc = 4, tau = t % cyc, sc = (W - 80) / 24;
      const gap0 = 8;
      const relV = p.u1 - p.u2, tHit = relV > 0 ? Math.min(gap0 / relV, 2.6) : 99;
      const xA0 = 4, xB0 = 4 + gap0; // front of A and back of B, in metres
      let xA, xB;
      if (tau < tHit) { xA = xA0 + p.u1 * tau; xB = xB0 + p.u2 * tau; }
      else { const xa = xA0 + p.u1 * tHit; xA = xa + v2 * (tau - tHit); xB = xA; }
      const ty = H * 0.38, wA = 30 + p.m1 * 5, wB = 30 + p.m2 * 5;
      U.line(ctx, [[20, ty + 22], [W - 20, ty + 22]], C.muted, 2);
      const X = (m) => 40 + m * sc;
      ctx.save(); ctx.beginPath(); ctx.rect(20, 0, W - 40, H); ctx.clip();
      ctx.fillStyle = C.accent; ctx.fillRect(X(xA) - wA, ty - 14, wA, 30); U.text(ctx, 'A ' + p.m1 + ' kg', X(xA) - wA / 2, ty + 1, { color: C.card, size: 11, weight: 700, align: 'center' });
      ctx.fillStyle = C.comp; ctx.fillRect(X(xB), ty - 14, wB, 30); U.text(ctx, 'B ' + p.m2 + ' kg', X(xB) + wB / 2, ty + 1, { color: C.card, size: 11, weight: 700, align: 'center' });
      ctx.restore();
      // momentum bars before and after
      const bx = 60, bw = W - 120, by = H * 0.62, pmax = 70;
      const bar = (y, val, col, label) => { const x0 = bx + bw / 2, x1 = x0 + (val / pmax) * (bw / 2); ctx.fillStyle = col; ctx.fillRect(Math.min(x0, x1), y, Math.abs(x1 - x0), 16); U.text(ctx, label + ' ' + f(val), Math.max(x0, x1) + 6, y + 8, { color: C.ink, size: 11 }); };
      U.line(ctx, [[bx + bw / 2, by - 10], [bx + bw / 2, by + 86]], C.muted, 1.5);
      U.text(ctx, 'Momentum (kg·m/s) before', bx, by - 16, { color: C.muted, size: 11.5 });
      bar(by, p.m1 * p.u1, C.accent, 'A');
      bar(by + 20, p.m2 * p.u2, C.comp, 'B');
      U.text(ctx, 'after', bx, by + 52, { color: C.muted, size: 11.5 });
      bar(by + 62, (p.m1 + p.m2) * v2, C.ink, 'A+B');
    },
    real: {
      place: 'Roads and sport',
      title: 'When a fast moto hits a parked one',
      text: [
        'A loaded moto (200 kg including rider) at 5 m/s runs into a parked moto of 120 kg and they move off together. Their shared speed is 200 × 5 ÷ 320 ≈ 3.1 m/s.',
        'Helmets and crumple zones do not change the momentum, but they make the change happen over a longer time. A longer time means a smaller force on the rider (F = change in momentum ÷ time).',
        'In football, a heavier player running at the same speed is harder to stop because he carries more momentum.',
      ],
      preset: { m1: 10, u1: 5, m2: 6, u2: 0 },
    },
    predict: { q: 'A heavy trolley hits a light trolley at rest and they stick. Compared with the heavy trolley’s speed before, their speed after is:', options: ['Higher', 'Lower', 'Exactly the same'], answer: 1, why: 'The same momentum is now shared by a larger mass, so the velocity must be smaller: v = m₁u₁ ÷ (m₁ + m₂).' },
    practice() {
      const m1 = U.rand(1, 8, 1), u1 = U.rand(2, 8, 1), m2 = U.rand(1, 8, 1), u2 = U.pick([0, 0, -1, -2, 1]), vv = (m1 * u1 + m2 * u2) / (m1 + m2);
      return { q: `A ${m1} kg trolley moving at ${u1} m/s hits a ${m2} kg trolley moving at ${u2} m/s (same line, right is positive). They stick together. What is their velocity after?`, answer: vv, unit: 'm/s', tol: 0.01, abs: 0.01, solution: ['m₁u₁ + m₂u₂ = (m₁ + m₂)v', `${m1}×${u1} + ${m2}×(${u2}) = ${m1 + m2} v`, `v = ${m1 * u1 + m2 * u2} ÷ ${m1 + m2} = ${f(vv, 4)} m/s`] };
    },
  });

  /* S3 · Quantity of heat */
  const HM = [['Water', 4200], ['Cooking oil', 2000], ['Aluminium', 900], ['Iron', 450], ['Copper', 390]];
  CHP.register({
    id: 'heat', subject: 'physics', topic: 'Heat and temperature', year: 'S3', keywords: 'heat specific heat capacity temperature energy kettle boiling',
    title: 'Quantity of heat',
    formula: `${v('Q')} = ${v('m')}${v('c')}Δ${v('T')}`,
    summary: 'The heat needed to warm something depends on how much there is, what it is made of, and how much hotter it gets. Water needs a lot of heat, which is why it warms slowly.',
    vars: [{ sym: 'Q', name: 'Heat energy', unit: 'J' }, { sym: 'm', name: 'Mass', unit: 'kg' }, { sym: 'c', name: 'Specific heat capacity', unit: 'J/(kg·°C)' }, { sym: 'ΔT', v: 'T', name: 'Temperature rise', unit: '°C' }],
    params: [
      { id: 'k', label: 'Material', min: 0, max: 4, step: 1, value: 0, display: (x) => HM[x][0] + ' (c = ' + HM[x][1] + ')' },
      { id: 'm', sym: 'm', label: 'Mass', min: 0.1, max: 5, step: 0.1, value: 1.5, unit: 'kg' },
      { id: 'T', sym: 'ΔT', label: 'Temperature rise', min: 5, max: 80, step: 1, value: 75, unit: '°C' },
      { id: 'P', label: 'Heater power', min: 500, max: 3000, step: 100, value: 2000, unit: 'W' },
    ],
    live(p) {
      const c = HM[p.k][1], Q = p.m * c * p.T, time = Q / p.P;
      return {
        results: [['Heat Q', Q / 1000, 'kJ'], ['Heating time', time / 60, 'min'], ['Energy in kWh', Q / 3.6e6, 'kWh']],
        steps: [`Q = ${f(p.m)} × ${c} × ${p.T} = <b>${f(Q)} J</b> = ${f(Q / 1000)} kJ`, `time = Q ÷ power = ${f(Q)} ÷ ${p.P} = <b>${f(time)} s</b> (no heat lost)`, '!Real kettles take a bit longer because some heat escapes to the air.'],
      };
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const c = HM[p.k][1], Q = p.m * c * p.T, tot = Q / p.P;
      const dur = U.clamp(tot / 60, 2, 8), k = Math.min(1, (t % (dur + 1.5)) / dur);
      const temp = 20 + p.T * k;
      // pot
      const px = W * 0.22, py = H * 0.55, pw = 130, ph = 70;
      for (let i = 0; i < 6; i++) { const fx = px - 50 + i * 20, fl = 14 + Math.sin(t * 9 + i) * 5; ctx.fillStyle = U.alpha('#f97316', 0.8); ctx.beginPath(); ctx.moveTo(fx - 6, py + ph + 30); ctx.quadraticCurveTo(fx, py + ph + 30 - fl * 2, fx + 6, py + ph + 30); ctx.fill(); }
      ctx.fillStyle = U.mix('#93c5fd', '#ef4444', k); ctx.fillRect(px - pw / 2, py + 10, pw, ph - 10);
      ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.strokeRect(px - pw / 2, py, pw, ph);
      if (k > 0.85 && p.k === 0) for (let i = 0; i < 5; i++) { const yy = py - ((t * 30 + i * 14) % 50); U.line(ctx, [[px - 40 + i * 20, yy], [px - 36 + i * 20, yy - 8]], C.muted, 2); }
      // thermometer
      const tx = px + pw / 2 + 40, top = 40, bot = H - 60;
      ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.strokeRect(tx - 6, top, 12, bot - top);
      const ty = bot - ((temp - 0) / 110) * (bot - top);
      ctx.fillStyle = C.bad; ctx.fillRect(tx - 4, ty, 8, bot - ty); U.dot(ctx, tx, bot + 8, 10, C.bad);
      U.text(ctx, temp.toFixed(0) + ' °C', tx + 14, ty, { color: C.ink, size: 13, weight: 700 });
      // energy comparison across materials
      const gx = W * 0.55, gw = W - gx - 24;
      U.text(ctx, 'Heat needed for the same mass and ΔT', gx, 30, { color: C.muted, size: 11.5 });
      HM.forEach(([n, cc], i) => {
        const q = p.m * cc * p.T, w = Math.max(2, (q / (p.m * 4200 * p.T)) * (gw - 90)), y = 50 + i * 34;
        ctx.fillStyle = i === p.k ? C.accent : C.line; ctx.fillRect(gx, y, w, 20);
        U.text(ctx, n, gx, y - 7, { color: C.ink, size: 11 });
        U.text(ctx, f(q / 1000) + ' kJ', gx + w + 6, y + 10, { color: C.muted, size: 11 });
      });
      U.text(ctx, 'Heating: ' + (k * tot).toFixed(0) + ' s of ' + tot.toFixed(0) + ' s (sped up)', 20, H - 16, { color: C.muted, size: 11.5 });
    },
    real: {
      place: 'Making tea at home',
      title: 'How long does the kettle take?',
      text: [
        'To make tea for a family, you heat 1.5 kg (1.5 L) of water from 25 °C to 100 °C. That needs Q = 1.5 × 4200 × 75 = 472 500 J.',
        'A 2 000 W electric kettle supplies 2 000 J every second, so it needs at least 472 500 ÷ 2 000 ≈ 236 s, about 4 minutes.',
        'Water’s large heat capacity is also why Lake Kivu changes temperature slowly and keeps the air around it mild.',
      ],
      preset: { k: 0, m: 1.5, T: 75, P: 2000 },
    },
    predict: { q: 'You heat 1 kg of water and 1 kg of iron with the same heater for the same time. Which gets hotter?', options: ['The water', 'The iron', 'Both reach the same temperature'], answer: 1, why: 'Iron’s specific heat capacity (450) is much smaller than water’s (4200), so the same heat raises its temperature about nine times more.' },
    practice() {
      const [n, c] = U.pick(HM), m = U.rand(0.2, 4, 0.1), dT = U.rand(10, 70, 5), Q = m * c * dT;
      return { q: `How much heat (in kJ) is needed to raise ${m} kg of ${n.toLowerCase()} by ${dT} °C? (c = ${c} J/(kg·°C))`, answer: Q / 1000, unit: 'kJ', solution: ['Q = mcΔT', `= ${m} × ${c} × ${dT}`, `= ${f(Q, 5)} J = ${f(Q / 1000, 5)} kJ`] };
    },
  });

  /* S3 · Transformer */
  CHP.register({
    id: 'transformer', subject: 'physics', topic: 'Electromagnetic induction', year: 'S3', keywords: 'transformer turns voltage step up step down coil electricity transmission',
    title: 'The transformer equation',
    formula: `<span class="frac"><span>${v('Vs', 'V<sub>s</sub>')}</span><span>${v('Vp', 'V<sub>p</sub>')}</span></span> = <span class="frac"><span>${v('Ns', 'N<sub>s</sub>')}</span><span>${v('Np', 'N<sub>p</sub>')}</span></span>`,
    summary: 'A transformer changes the voltage of alternating current. The voltage changes in the same ratio as the number of turns of wire on the two coils.',
    vars: [{ sym: 'Vp', name: 'Primary (input) voltage', unit: 'V' }, { sym: 'Vs', name: 'Secondary (output) voltage', unit: 'V' }, { sym: 'Np', name: 'Turns on the primary coil', unit: '' }, { sym: 'Ns', name: 'Turns on the secondary coil', unit: '' }],
    params: [
      { id: 'Vp', sym: 'Vp', label: 'Input voltage', min: 12, max: 400, step: 1, value: 230, unit: 'V' },
      { id: 'Np', sym: 'Np', label: 'Primary turns', min: 100, max: 2000, step: 10, value: 1150 },
      { id: 'Ns', sym: 'Ns', label: 'Secondary turns', min: 10, max: 4000, step: 5, value: 25 },
    ],
    live(p) {
      const Vs = (p.Vp * p.Ns) / p.Np;
      return {
        results: [['Output voltage Vs', Vs, 'V'], ['Turns ratio', p.Ns / p.Np, ''], ['Type', p.Ns > p.Np ? 'Step-up' : p.Ns < p.Np ? 'Step-down' : 'Isolating', '']],
        steps: [`Vs = Vp × Ns ÷ Np = ${p.Vp} × ${p.Ns} ÷ ${p.Np} = <b>${f(Vs)} V</b>`, '!An ideal transformer keeps power the same: Vp × Ip = Vs × Is. Stepping the voltage up makes the current smaller.'],
      };
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const Vs = (p.Vp * p.Ns) / p.Np;
      const cx = W / 2, cy = H * 0.4, cw = Math.min(260, W * 0.45), ch = 150;
      ctx.strokeStyle = C.muted; ctx.lineWidth = 22; ctx.strokeRect(cx - cw / 2, cy - ch / 2, cw, ch);
      U.text(ctx, 'iron core', cx, cy, { color: C.muted, size: 11, align: 'center' });
      const coil = (x, turns, col) => { const n = U.clamp(Math.round(turns / 60), 2, 26), h = ch - 30; ctx.strokeStyle = col; ctx.lineWidth = 3; for (let i = 0; i < n; i++) { const y = cy - h / 2 + (i * h) / (n - 1); ctx.beginPath(); ctx.ellipse(x, y, 20, 4, 0, 0, Math.PI * 2); ctx.stroke(); } };
      coil(cx - cw / 2, p.Np, C.phys);
      coil(cx + cw / 2, p.Ns, C.comp);
      U.text(ctx, 'Np = ' + p.Np, cx - cw / 2, cy + ch / 2 + 24, { color: C.phys, size: 12, weight: 700, align: 'center' });
      U.text(ctx, 'Ns = ' + p.Ns, cx + cw / 2, cy + ch / 2 + 24, { color: C.comp, size: 12, weight: 700, align: 'center' });
      // AC waves in and out
      const wave = (x0, w, amp, col, label) => {
        const pts = []; for (let i = 0; i <= 60; i++) { const x = x0 + (i / 60) * w; pts.push([x, H - 50 - Math.sin(i / 60 * 4 * Math.PI - t * 6) * amp]); }
        U.line(ctx, [[x0, H - 50], [x0 + w, H - 50]], C.line, 1); U.line(ctx, pts, col, 2.5);
        U.text(ctx, label, x0 + w / 2, H - 14, { color: col, size: 12, weight: 700, align: 'center' });
      };
      const maxV = Math.max(p.Vp, Vs);
      wave(20, W / 2 - 40, (p.Vp / maxV) * 34, C.phys, 'input ' + p.Vp + ' V a.c.');
      wave(W / 2 + 20, W / 2 - 40, (Vs / maxV) * 34, C.comp, 'output ' + f(Vs) + ' V a.c.');
    },
    real: {
      place: 'Phone chargers and power lines',
      title: 'From 230 V at the socket to 5 V in your phone',
      text: [
        'Rwanda’s mains electricity is 230 V a.c. A phone charger needs about 5 V, so its transformer stage has about 46 times fewer turns on the output coil (for example 1 150 turns in and 25 out).',
        'Power stations do the opposite: they step the voltage up to very high values for long-distance lines. Higher voltage means smaller current, and power lost as heat in the cables (P = I²R) falls sharply.',
      ],
      preset: { Vp: 230, Np: 1150, Ns: 25 },
    },
    predict: { q: 'A transformer has more turns on the secondary coil than on the primary. What does it do?', options: ['Steps the voltage up', 'Steps the voltage down', 'Changes a.c. into d.c.'], answer: 0, why: 'Vs ÷ Vp = Ns ÷ Np. More secondary turns give a bigger output voltage. Transformers only work with a.c.' },
    practice() {
      const Vp = U.pick([12, 24, 110, 230, 240]), Np = U.rand(100, 2000, 50), Ns = U.rand(20, 4000, 10), Vs = (Vp * Ns) / Np;
      return { q: `A transformer has ${Np} primary turns and ${Ns} secondary turns. The input is ${Vp} V a.c. What is the output voltage?`, answer: Vs, unit: 'V', solution: ['Vs = Vp × Ns ÷ Np', `= ${Vp} × ${Ns} ÷ ${Np}`, `= ${f(Vs, 4)} V`] };
    },
  });

  /* S3 · Rate of reaction */
  CHP.register({
    id: 'reaction-rate', subject: 'chemistry', topic: 'Rate of reactions', year: 'S3', keywords: 'rate of reaction speed collision concentration temperature surface area catalyst gas syringe',
    title: 'Rate of reaction',
    formula: `${v('r', 'rate')} = <span class="frac"><span>Δ${v('Vg', 'V')}</span><span>Δ${v('t')}</span></span>`,
    summary: 'Marble chips fizz in acid and give off carbon dioxide. Hotter, stronger acid and smaller pieces mean more successful collisions every second, so the gas comes off faster.',
    vars: [{ sym: 'rate', v: 'r', name: 'How fast product forms', unit: 'cm³/s' }, { sym: 'ΔV', v: 'Vg', name: 'Change in volume of CO₂ collected', unit: 'cm³' }, { sym: 'Δt', v: 't', name: 'Time taken', unit: 's' }],
    params: [
      { id: 'c', label: 'Acid concentration', min: 0.5, max: 2, step: 0.1, value: 1, unit: 'mol/dm³' },
      { id: 'T', label: 'Temperature', min: 20, max: 60, step: 1, value: 25, unit: '°C' },
      { id: 'sa', label: 'Size of marble pieces', min: 1, max: 3, step: 1, value: 1, display: (x) => ['', 'large chips', 'small chips', 'powder'][x] },
    ],
    k(p) { return 0.012 * p.c * Math.pow(2, (p.T - 25) / 10) * [0, 1, 2.2, 5][p.sa]; },
    live(p) {
      const k = this.k(p), Vmax = 120, V60 = Vmax * (1 - Math.exp(-k * 60));
      return {
        results: [['Starting rate', Vmax * k, 'cm³/s'], ['CO₂ after 60 s', V60, 'cm³'], ['Average rate, first 60 s', V60 / 60, 'cm³/s']],
        steps: [`Average rate = ${f(V60)} cm³ ÷ 60 s = <b>${f(V60 / 60)} cm³/s</b>`, '!The curve gets flatter because the reactants are used up. Every curve ends at the same volume, because the same amount of marble reacts each time (the acid is in excess).', '!Rule of thumb used here: about 10 °C warmer doubles the rate.'],
      };
    },
    init(s) { s.b = []; },
    draw(ctx, W, H, p, s, t, dt, C) {
      const k = this.k(p), Vmax = 120, cyc = 120, tau = (t * 8) % (cyc + 20), tt = Math.min(tau, cyc);
      // flask
      const fx = 90, fy = H * 0.62;
      ctx.fillStyle = U.alpha('#a3e635', 0.12 + 0.1 * p.c); ctx.beginPath(); ctx.moveTo(fx - 18, fy - 70); ctx.lineTo(fx - 60, fy + 40); ctx.lineTo(fx + 60, fy + 40); ctx.lineTo(fx + 18, fy - 70); ctx.fill();
      ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(fx - 18, fy - 100); ctx.lineTo(fx - 18, fy - 70); ctx.lineTo(fx - 60, fy + 40); ctx.lineTo(fx + 60, fy + 40); ctx.lineTo(fx + 18, fy - 70); ctx.lineTo(fx + 18, fy - 100); ctx.stroke();
      const left = 1 - (1 - Math.exp(-k * tt));
      const pieces = [0, 4, 9, 30][p.sa], sz = [0, 9, 5, 2][p.sa];
      for (let i = 0; i < pieces; i++) { const rr = U.seeded(i + 3); U.dot(ctx, fx - 40 + rr() * 80, fy + 34 - rr() * 8, Math.max(1, sz * Math.sqrt(left)), C.muted); }
      const rate = Vmax * k * Math.exp(-k * tt);
      if (dt > 0 && Math.random() < Math.min(1, rate * 0.4)) s.b.push({ x: fx - 40 + Math.random() * 80, y: fy + 30 });
      s.b.forEach((b) => (b.y -= 60 * dt));
      s.b = s.b.filter((b) => b.y > fy - 75);
      s.b.forEach((b) => { ctx.strokeStyle = C.ink; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(b.x, b.y, 3, 0, 7); ctx.stroke(); });
      U.text(ctx, (p.T) + ' °C', fx, fy + 58, { color: C.muted, size: 11.5, align: 'center' });
      // graph
      const gx = 210, pl = U.plot(ctx, C, { x: gx, y: 30, w: W - gx - 20, h: H - 80 }, [0, 120], [0, 130], { xlabel: 'time (s)', ylabel: 'CO₂ volume (cm³)', xstep: 20, ystep: 20 });
      const ref = []; for (let x = 0; x <= 120; x += 2) ref.push([pl.X(x), pl.Y(Vmax * (1 - Math.exp(-0.012 * x)))]);
      U.line(ctx, ref, C.muted, 1.5, [5, 4]);
      const cur = []; for (let x = 0; x <= tt; x += 1) cur.push([pl.X(x), pl.Y(Vmax * (1 - Math.exp(-k * x)))]);
      U.line(ctx, cur, C.accent, 3);
      U.dot(ctx, pl.X(tt), pl.Y(Vmax * (1 - Math.exp(-k * tt))), 5, C.accent);
      U.text(ctx, 'dashed: 1 mol/dm³ acid, 25 °C, large chips', W - 24, 44, { color: C.muted, size: 11, align: 'right' });
    },
    real: {
      place: 'Food and farming',
      title: 'Why we refrigerate food and grind fertiliser',
      text: [
        'Food goes bad through chemical reactions. A fridge at 5 °C instead of a room at 25 °C slows these reactions to about a quarter of the speed, so food lasts days longer.',
        'Lime for acidic soil works faster as a fine powder than as lumps, because a powder has much more surface for the acid in the soil to attack.',
        'Firewood catches fire more easily as thin sticks than as a thick log for the same reason.',
      ],
      preset: { c: 1, T: 25, sa: 3 },
    },
    predict: { q: 'You use marble powder instead of large chips, with the same mass. What changes?', options: ['The gas comes off faster, but the final volume is the same', 'More gas is produced in total', 'Nothing changes'], answer: 0, why: 'Powder has more surface area, so collisions happen more often and the reaction is faster. The same mass of marble still makes the same total volume of gas.' },
    practice() {
      const V = U.rand(20, 120, 5), tt = U.pick([10, 20, 30, 40, 50, 60]);
      return { q: `In an experiment, ${V} cm³ of gas is collected in the first ${tt} s. What is the average rate of reaction?`, answer: V / tt, unit: 'cm³/s', solution: ['rate = volume ÷ time', `= ${V} ÷ ${tt}`, `= ${f(V / tt, 4)} cm³/s`] };
    },
  });

  /* S3 · Trigonometry */
  CHP.register({
    id: 'trigonometry', subject: 'computing', topic: 'Mathematics · Trigonometry', year: 'S3', keywords: 'sine cosine tangent soh cah toa angle height triangle trigonometry',
    title: 'Trigonometry: SOH CAH TOA',
    formula: `<span style="font-size:.74em">sin ${v('th', 'θ')} = <span class="frac"><span>${v('o', 'opp')}</span><span>${v('h', 'hyp')}</span></span>, cos ${v('th', 'θ')} = <span class="frac"><span>${v('a', 'adj')}</span><span>${v('h', 'hyp')}</span></span>, tan ${v('th', 'θ')} = <span class="frac"><span>${v('o', 'opp')}</span><span>${v('a', 'adj')}</span></span></span>`,
    summary: 'In a right-angled triangle, the ratios between the sides depend only on the angle. Knowing one angle and one side lets you find every other side.',
    vars: [{ sym: 'θ', v: 'th', name: 'Angle', unit: '°' }, { sym: 'opp', v: 'o', name: 'Side opposite the angle', unit: 'm' }, { sym: 'adj', v: 'a', name: 'Side next to the angle', unit: 'm' }, { sym: 'hyp', v: 'h', name: 'Hypotenuse (longest side)', unit: 'm' }],
    params: [
      { id: 'th', sym: 'θ', label: 'Angle of elevation', min: 5, max: 80, step: 1, value: 35, unit: '°' },
      { id: 'd', sym: 'adj', label: 'Distance from the tree', min: 2, max: 30, step: 0.5, value: 15, unit: 'm' },
    ],
    live(p) {
      const r = rad(p.th), h = p.d * Math.tan(r), hy = p.d / Math.cos(r);
      return {
        results: [['Height (opp)', h, 'm'], ['Line of sight (hyp)', hy, 'm'], ['sin θ · cos θ · tan θ', Math.sin(r).toFixed(3) + ' · ' + Math.cos(r).toFixed(3) + ' · ' + Math.tan(r).toFixed(3), '']],
        steps: [`opp = adj × tan θ = ${f(p.d)} × tan ${p.th}° = ${f(p.d)} × ${Math.tan(r).toFixed(4)} = <b>${f(h)} m</b>`, `hyp = adj ÷ cos θ = ${f(p.d)} ÷ ${Math.cos(r).toFixed(4)} = ${f(hy)} m`, '!Add the height of your eyes above the ground to get the full height of the tree.'],
      };
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const r = rad(p.th), h = p.d * Math.tan(r);
      const sc = Math.min((W * 0.58) / p.d, (H - 80) / Math.max(h, 1));
      const ox = 50, oy = H - 34, tx = ox + p.d * sc, ty = oy - h * sc;
      U.line(ctx, [[20, oy], [W * 0.72, oy]], C.muted, 2);
      // tree
      ctx.fillStyle = '#8b5a2b'; ctx.fillRect(tx - 5, ty, 10, oy - ty);
      ctx.fillStyle = U.alpha('#16a34a', 0.75); ctx.beginPath(); ctx.arc(tx, ty + 10, U.clamp((oy - ty) * 0.22, 16, 50), 0, 7); ctx.fill();
      // triangle
      ctx.strokeStyle = C.accent; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(tx, oy); ctx.lineTo(tx, ty); ctx.closePath(); ctx.stroke();
      ctx.strokeRect(tx - 12, oy - 12, 12, 12);
      ctx.beginPath(); ctx.arc(ox, oy, 36, -r, 0); ctx.stroke();
      U.text(ctx, p.th + '°', ox + 42, oy - 12, { color: C.accent, size: 12, weight: 700 });
      U.text(ctx, 'adj = ' + f(p.d) + ' m', (ox + tx) / 2, oy + 16, { color: C.ink, size: 12, align: 'center' });
      U.text(ctx, 'opp = ' + f(h) + ' m', tx + 22, (oy + ty) / 2, { color: C.ink, size: 12, weight: 700 });
      U.text(ctx, 'hyp', (ox + tx) / 2 - 14, (oy + ty) / 2 - 12, { color: C.ink, size: 12, align: 'right' });
      // unit circle
      const R = Math.min(W * 0.08, 55), ucx = W - R - 24, ucy = R + 30;
      ctx.strokeStyle = C.line; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(ucx, ucy, R, 0, 7); ctx.stroke();
      const px = ucx + R * Math.cos(r), py = ucy - R * Math.sin(r);
      U.line(ctx, [[ucx, ucy], [px, py]], C.ink, 2);
      U.line(ctx, [[px, py], [px, ucy]], C.phys, 3); U.line(ctx, [[ucx, ucy], [px, ucy]], C.chem, 3);
      U.text(ctx, 'sin', px + 6, (py + ucy) / 2, { color: C.phys, size: 11, weight: 700 });
      U.text(ctx, 'cos', (ucx + px) / 2, ucy + 12, { color: C.chem, size: 11, weight: 700, align: 'center' });
      U.text(ctx, 'unit circle (hyp = 1)', ucx, ucy + R + 20, { color: C.muted, size: 11, align: 'center' });
    },
    real: {
      place: 'Forestry and construction',
      title: 'Measuring a tall eucalyptus tree without climbing it',
      text: [
        'Stand 15 m from a tree and measure the angle up to the top with a simple clinometer: say 35°. The height above your eyes is 15 × tan 35° ≈ 10.5 m. Add about 1.5 m for your eye height: the tree is about 12 m tall.',
        'Surveyors use the same method to map hills, and roof builders use it to work out rafter lengths from the roof angle.',
      ],
      preset: { th: 35, d: 15 },
    },
    predict: { q: 'You walk closer to the tree. What happens to the angle you must look up to see the top?', options: ['It gets bigger', 'It gets smaller', 'It stays the same'], answer: 0, why: 'The height stays the same while adj gets shorter, so tan θ = opp ÷ adj grows and the angle gets steeper.' },
    practice() {
      const th = U.pick([20, 25, 30, 40, 45, 50, 60]), d = U.rand(5, 40, 1), h = d * Math.tan(rad(th));
      return { q: `From ${d} m away, the angle of elevation to the top of a mast is ${th}°. How tall is the mast (ignore eye height)?`, answer: h, unit: 'm', solution: ['tan θ = opp ÷ adj', `opp = ${d} × tan ${th}°`, `= ${d} × ${Math.tan(rad(th)).toFixed(4)}`, `= ${f(h, 4)} m`], tip: 'Make sure your calculator is in degrees.' };
    },
  });
})();
