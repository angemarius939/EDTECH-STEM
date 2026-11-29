/* CHP Physics modules */
(function () {
  'use strict';
  const U = CHP.util, f = U.fmt, rad = (d) => (d * Math.PI) / 180;
  const v = (k, s) => `<span class="v" data-v="${k}">${s || k}</span>`;

  /* 1. Projectile motion */
  CHP.register({
    id: 'projectile', subject: 'physics', topic: 'Mechanics · Kinematics', level: 'S4–S6', keywords: 'ball football kick range trajectory gravity',
    title: 'Projectile motion',
    formula: `${v('R')} = <span class="frac"><span>${v('v')}<sup>2</sup> sin 2${v('th', 'θ')}</span><span>${v('g')}</span></span>`,
    summary: 'How far does something travel when it is launched at speed v and angle θ? Range grows with the square of speed, so doubling the speed makes it land four times further away.',
    vars: [
      { sym: 'R', name: 'Horizontal range', unit: 'm' }, { sym: 'v', name: 'Launch speed', unit: 'm/s' },
      { sym: 'θ', v: 'th', name: 'Launch angle', unit: '°' }, { sym: 'g', name: 'Gravitational acceleration', unit: 'm/s²' },
    ],
    params: [
      { id: 'v', sym: 'v', label: 'Launch speed', min: 5, max: 40, step: 0.5, value: 20, unit: 'm/s' },
      { id: 'th', sym: 'θ', label: 'Launch angle', min: 5, max: 85, step: 1, value: 35, unit: '°' },
      { id: 'g', sym: 'g', label: 'Gravity', min: 1.6, max: 24.8, step: 0.01, value: 9.81, unit: 'm/s²' },
    ],
    calc(p) {
      const r = rad(p.th);
      return { R: (p.v * p.v * Math.sin(2 * r)) / p.g, Hm: (p.v * Math.sin(r)) ** 2 / (2 * p.g), T: (2 * p.v * Math.sin(r)) / p.g };
    },
    live(p) {
      const c = this.calc(p);
      return {
        results: [['Range R', c.R, 'm'], ['Highest point', c.Hm, 'm'], ['Time in the air', c.T, 's']],
        steps: [
          `R = (${f(p.v)}² × sin(2 × ${p.th}°)) ÷ ${f(p.g)}`,
          `R = (${f(p.v * p.v)} × ${Math.sin(2 * rad(p.th)).toFixed(3)}) ÷ ${f(p.g)} = <b>${f(c.R)} m</b>`,
          `!The dashed curve is a 45° launch at the same speed. On flat ground, 45° gives the longest range, and angles that add up to 90° (such as 30° and 60°) land in the same place.`,
        ],
      };
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const c = this.calc(p);
      const R45 = (p.v * p.v) / p.g, H45 = R45 / 4;
      const needX = Math.max(R45, c.R) * 1.12 + 2, needY = Math.max(c.Hm, H45 * 0.6) * 1.35 + 1;
      const target = Math.min((W - 70) / needX, (H - 60) / needY);
      s.sc = s.sc ? U.lerp(s.sc, target, Math.min(1, dt * 5 || 1)) : target;
      const sc = s.sc, ox = 50, oy = H - 34;
      // grid in metres
      const step = U.niceStep(70 / sc);
      ctx.strokeStyle = C.line; ctx.lineWidth = 1;
      for (let x = 0; ox + x * sc < W; x += step) {
        ctx.beginPath(); ctx.moveTo(ox + x * sc, 10); ctx.lineTo(ox + x * sc, oy); ctx.stroke();
        U.text(ctx, f(x) + ' m', ox + x * sc, oy + 14, { color: C.muted, size: 10.5, align: 'center' });
      }
      for (let y = step; oy - y * sc > 10; y += step) {
        ctx.beginPath(); ctx.moveTo(ox, oy - y * sc); ctx.lineTo(W - 10, oy - y * sc); ctx.stroke();
        U.text(ctx, f(y) + ' m', ox - 6, oy - y * sc, { color: C.muted, size: 10.5, align: 'right' });
      }
      U.line(ctx, [[0, oy], [W, oy]], C.ink, 2);
      const path = (vv, ang, n = 80) => {
        const r = rad(ang), T = (2 * vv * Math.sin(r)) / p.g, pts = [];
        for (let i = 0; i <= n; i++) { const tt = (T * i) / n; pts.push([ox + vv * Math.cos(r) * tt * sc, oy - (vv * Math.sin(r) * tt - 0.5 * p.g * tt * tt) * sc]); }
        return pts;
      };
      U.line(ctx, path(p.v, 45), C.muted, 1.5, [5, 5]);
      U.line(ctx, path(p.v, p.th), C.accent, 3);
      // angle arc
      ctx.strokeStyle = C.accent; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(ox, oy, 34, -rad(p.th), 0); ctx.stroke();
      U.text(ctx, p.th + '°', ox + 40, oy - 12, { color: C.accent, size: 12, weight: 700 });
      // range bracket & apex
      const xR = ox + c.R * sc;
      U.line(ctx, [[ox, oy + 24], [xR, oy + 24]], C.accent, 1.5);
      U.text(ctx, 'R = ' + f(c.R) + ' m', (ox + xR) / 2, oy + 25, { color: C.accent, size: 12, weight: 700, align: 'center', base: 'top' });
      const xa = ox + (c.R / 2) * sc, ya = oy - c.Hm * sc;
      U.line(ctx, [[xa, oy], [xa, ya]], C.muted, 1, [3, 4]);
      U.text(ctx, 'h = ' + f(c.Hm) + ' m', xa + 6, ya - 10, { color: C.muted, size: 11 });
      // moving ball with velocity components
      const cycle = c.T + 0.8, tau = Math.min(t % cycle, c.T);
      const r = rad(p.th), vx = p.v * Math.cos(r), vy = p.v * Math.sin(r) - p.g * tau;
      const bx = ox + vx * tau * sc, by = oy - (p.v * Math.sin(r) * tau - 0.5 * p.g * tau * tau) * sc;
      const k = 2.2;
      U.arrow(ctx, bx, by, bx + vx * k, by, C.chem, 2);
      U.arrow(ctx, bx, by, bx, by - vy * k, C.comp, 2);
      U.dot(ctx, bx, by, 7, C.ink);
      U.text(ctx, 'vx stays ' + f(vx) + ' m/s · vy changes: ' + f(vy) + ' m/s', 12, 16, { color: C.muted, size: 11.5 });
    },
    real: {
      place: 'Amahoro Stadium, Kigali',
      title: 'A goalkeeper’s long kick',
      text: [
        'A goal kick leaves the boot at about 25 m/s. At 45° the formula gives R = 25² × sin 90° ÷ 9.81 ≈ 64 m, which is more than half of a 105 m pitch.',
        'Real balls travel less far because air resistance slows them, and spin can curve them. The formula is the ideal case that engineers and coaches start from.',
        'The same formula is used to plan irrigation sprinklers on farms and to aim water jets when fighting fires.',
      ],
      preset: { v: 25, th: 45, g: 9.81 },
    },
    predict: {
      q: 'You double the launch speed and keep the angle the same. What happens to the range?',
      options: ['It doubles', 'It becomes four times larger', 'It stays the same', 'It halves'],
      answer: 1,
      why: 'Range depends on v². Doubling v multiplies v² by 2 × 2 = 4.',
    },
    practice() {
      const vv = U.rand(10, 30, 1), th = U.pick([15, 20, 30, 40, 45, 50, 60, 70]), g = 9.81;
      const R = (vv * vv * Math.sin(2 * rad(th))) / g;
      return {
        q: `A ball is kicked at ${vv} m/s at an angle of ${th}° to flat ground. Ignoring air resistance (g = 9.81 m/s²), how far away does it land?`,
        answer: R, unit: 'm',
        solution: [`R = v² sin 2θ ÷ g`, `= ${vv}² × sin(${2 * th}°) ÷ 9.81`, `= ${vv * vv} × ${Math.sin(2 * rad(th)).toFixed(4)} ÷ 9.81`, `= ${f(R, 4)} m`],
        tip: 'Use sin of 2θ, not sin θ, and check your calculator is in degrees.',
      };
    },
  });

  /* 2. Ohm's law and power */
  CHP.register({
    id: 'ohm', subject: 'physics', topic: 'Electricity · Circuits', level: 'S2–S6', keywords: 'current voltage resistance power bulb solar battery',
    title: 'Ohm’s law and electrical power',
    formula: `${v('I')} = <span class="frac"><span>${v('V')}</span><span>${v('R')}</span></span> ,&nbsp;&nbsp; ${v('P')} = ${v('V')}${v('I')}`,
    summary: 'Voltage pushes charge around a circuit and resistance holds it back. Current is the push divided by the resistance, and power tells you how much energy is used every second.',
    vars: [
      { sym: 'I', name: 'Current', unit: 'A' }, { sym: 'V', name: 'Voltage (potential difference)', unit: 'V' },
      { sym: 'R', name: 'Resistance', unit: 'Ω' }, { sym: 'P', name: 'Power', unit: 'W' },
    ],
    params: [
      { id: 'V', sym: 'V', label: 'Battery voltage', min: 1.5, max: 24, step: 0.5, value: 12, unit: 'V' },
      { id: 'R', sym: 'R', label: 'Resistance', min: 2, max: 100, step: 1, value: 24, unit: 'Ω' },
    ],
    live(p) {
      const I = p.V / p.R, P = p.V * I;
      return {
        results: [['Current I', I, 'A'], ['Power P', P, 'W'], ['Energy in 1 hour', P / 1000, 'kWh']],
        steps: [`I = V ÷ R = ${f(p.V)} ÷ ${f(p.R)} = <b>${f(I)} A</b>`, `P = V × I = ${f(p.V)} × ${f(I)} = <b>${f(P)} W</b>`, `!Also useful: P = I²R = V²/R. Halving the resistance doubles the current and doubles the power.`],
      };
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const I = p.V / p.R, P = p.V * I;
      const x0 = W * 0.08, x1 = W * 0.56, y0 = H * 0.2, y1 = H * 0.8;
      // wires
      ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
      // battery on left
      const by = (y0 + y1) / 2;
      ctx.fillStyle = C.paper; ctx.fillRect(x0 - 14, by - 22, 28, 44);
      U.line(ctx, [[x0 - 16, by - 8], [x0 + 16, by - 8]], C.ink, 3);
      U.line(ctx, [[x0 - 9, by + 8], [x0 + 9, by + 8]], C.ink, 6);
      U.text(ctx, f(p.V) + ' V', x0 - 22, by, { color: C.ink, size: 13, weight: 700, align: 'right' });
      // resistor on top
      const rx = (x0 + x1) / 2;
      ctx.fillStyle = C.paper; ctx.fillRect(rx - 40, y0 - 10, 80, 20);
      const zz = []; for (let i = 0; i <= 8; i++) zz.push([rx - 36 + i * 9, y0 + (i === 0 || i === 8 ? 0 : i % 2 ? -9 : 9)]);
      U.line(ctx, [[rx - 40, y0], ...zz, [rx + 40, y0]], C.ink, 2.5);
      U.text(ctx, f(p.R) + ' Ω', rx, y0 - 22, { color: C.ink, size: 13, weight: 700, align: 'center' });
      // bulb on right
      const glow = U.clamp(P / 40, 0, 1);
      const g = ctx.createRadialGradient(x1, by, 4, x1, by, 30 + 70 * glow);
      g.addColorStop(0, U.alpha('#ffd54a', 0.25 + 0.7 * glow)); g.addColorStop(1, U.alpha('#ffd54a', 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x1, by, 30 + 70 * glow, 0, 7); ctx.fill();
      ctx.fillStyle = U.mix(C.card, '#ffd54a', 0.15 + 0.85 * glow); ctx.strokeStyle = C.ink; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x1, by, 16, 0, 7); ctx.fill(); ctx.stroke();
      U.text(ctx, f(P) + ' W', x1 + 24, by, { color: C.ink, size: 13, weight: 700 });
      // charges moving along the loop (speed exaggerated)
      const per = 2 * (x1 - x0) + 2 * (y1 - y0);
      s.ph = ((s.ph || 0) + dt * (25 + 60 * Math.log10(1 + I * 8))) % per;
      const at = (d) => {
        d = ((d % per) + per) % per; const w = x1 - x0, h = y1 - y0;
        if (d < w) return [x0 + d, y0]; d -= w; if (d < h) return [x1, y0 + d]; d -= h; if (d < w) return [x1 - d, y1]; d -= w; return [x0, y1 - d];
      };
      for (let i = 0; i < 28; i++) { const [cx, cy] = at(s.ph + (i * per) / 28); U.dot(ctx, cx, cy, 3.5, C.accent); }
      U.text(ctx, 'Current flows clockwise · dot speed exaggerated', x0, y1 + 22, { color: C.muted, size: 11 });
      // I-V graph
      const gx = W * 0.68, gw = W - gx - 16, gy = 30, gh = H - 80;
      const pl = U.plot(ctx, C, { x: gx, y: gy, w: gw, h: gh }, [0, 24], [0, 12], { xlabel: 'V (volts)', ylabel: 'I (amps)', xstep: 6, ystep: 3 });
      U.line(ctx, [[pl.X(0), pl.Y(0)], [pl.X(Math.min(24, 12 * p.R)), pl.Y(Math.min(12, 24 / p.R))]], C.accent, 2.5);
      U.dot(ctx, pl.X(p.V), pl.Y(I), 6, C.accent);
      U.text(ctx, 'slope = 1/R', pl.X(Math.min(20, 10 * p.R)), pl.Y(Math.min(10, 20 / p.R)) - 14, { color: C.accent, size: 11, align: 'center' });
    },
    real: {
      place: 'Off-grid homes in rural Rwanda',
      title: 'Sizing a solar home system',
      text: [
        'Many off-grid homes use a 12 V solar battery. A 6 W LED bulb on 12 V draws I = P ÷ V = 0.5 A, so its resistance is R = V ÷ I = 24 Ω.',
        'Running that bulb for 5 hours uses 6 W × 5 h = 30 Wh. Knowing V, I and P lets a technician choose the battery size and the right wire thickness.',
      ],
      preset: { V: 12, R: 24 },
    },
    predict: {
      q: 'You keep the battery the same and halve the resistance. What happens to the bulb’s power?',
      options: ['It halves', 'It stays the same', 'It doubles', 'It becomes four times larger'],
      answer: 2,
      why: 'Current doubles (I = V/R), and P = V × I, so with V unchanged the power also doubles.',
    },
    practice() {
      const V = U.pick([3, 6, 9, 12, 24]), R = U.rand(3, 60, 1);
      const ask = U.pick(['I', 'P']);
      const I = V / R, P = V * I;
      return ask === 'I'
        ? { q: `A ${R} Ω resistor is connected to a ${V} V battery. What current flows?`, answer: I, unit: 'A', solution: ['I = V ÷ R', `= ${V} ÷ ${R}`, `= ${f(I, 4)} A`] }
        : { q: `A ${R} Ω heater is connected to a ${V} V supply. What power does it use?`, answer: P, unit: 'W', solution: ['I = V ÷ R = ' + V + ' ÷ ' + R + ' = ' + f(I, 4) + ' A', 'P = V × I = ' + V + ' × ' + f(I, 4), `= ${f(P, 4)} W  (or P = V²/R)`] };
    },
  });

  /* 3. Simple pendulum */
  CHP.register({
    id: 'pendulum', subject: 'physics', topic: 'Oscillations', level: 'S5–S6', keywords: 'swing period clock gravity length harmonic',
    title: 'Period of a pendulum',
    formula: `${v('T')} = 2π√<span class="sqrt"><span class="frac"><span>${v('L')}</span><span>${v('g')}</span></span></span>`,
    summary: 'The time for one full swing depends only on the length of the string and the strength of gravity, not on the mass of the bob, as long as the swing is small.',
    vars: [{ sym: 'T', name: 'Period (one full swing there and back)', unit: 's' }, { sym: 'L', name: 'Length of the string', unit: 'm' }, { sym: 'g', name: 'Gravitational acceleration', unit: 'm/s²' }],
    params: [
      { id: 'L', sym: 'L', label: 'String length', min: 0.1, max: 3, step: 0.05, value: 1, unit: 'm' },
      { id: 'g', sym: 'g', label: 'Gravity', min: 1.6, max: 24.8, step: 0.01, value: 9.81, unit: 'm/s²' },
      { id: 'a', label: 'Starting angle', min: 5, max: 30, step: 1, value: 15, unit: '°' },
    ],
    live(p) {
      const T = 2 * Math.PI * Math.sqrt(p.L / p.g);
      return {
        results: [['Period T', T, 's'], ['Swings per minute', 60 / T, ''], ['Frequency', 1 / T, 'Hz']],
        steps: [`T = 2π × √(${f(p.L)} ÷ ${f(p.g)})`, `T = 6.283 × √${f(p.L / p.g, 4)} = 6.283 × ${f(Math.sqrt(p.L / p.g), 4)} = <b>${f(T)} s</b>`, '!To double the period you need four times the length, because T depends on √L. The starting angle barely matters for small swings.'],
      };
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const T = 2 * Math.PI * Math.sqrt(p.L / p.g);
      const px = W * 0.27, py = 26, Lpx = (p.L / 3) * (H - 70);
      s.ph = (s.ph || 0) + (dt * 2 * Math.PI) / T; // advance phase so changing L or g never makes the swing jump
      const th = rad(p.a) * Math.cos(s.ph);
      U.line(ctx, [[px - 50, py], [px + 50, py]], C.ink, 4);
      // ghost arc of the swing
      ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.arc(px, py, Lpx, Math.PI / 2 - rad(p.a), Math.PI / 2 + rad(p.a)); ctx.stroke(); ctx.setLineDash([]);
      const bx = px + Lpx * Math.sin(th), by = py + Lpx * Math.cos(th);
      U.line(ctx, [[px, py], [bx, by]], C.ink, 2);
      U.dot(ctx, bx, by, 13, C.accent);
      U.text(ctx, 'L = ' + f(p.L) + ' m', px + 8, py + Lpx / 2, { color: C.muted, size: 12 });
      // trace of angle vs time
      s.tr = s.tr || [];
      if (dt > 0) s.tr.push([t, th]);
      while (s.tr.length && t - s.tr[0][0] > 6) s.tr.shift();
      const gx = W * 0.52, gw = W - gx - 18, gy = 40, gh = H - 100;
      const pl = U.plot(ctx, C, { x: gx, y: gy, w: gw, h: gh }, [0, 6], [-32, 32], { xlabel: 'time (last 6 s)', ylabel: 'angle (°)', xstep: 1, ystep: 15, xfmt: (x) => x + 's' });
      U.line(ctx, s.tr.map(([tt, a]) => [pl.X(6 - (t - tt)), pl.Y((a * 180) / Math.PI)]), C.accent, 2.5);
      if (T < 6) {
        const xa = pl.X(6 - T), xb = pl.X(6);
        U.line(ctx, [[xa, gy + gh + 30], [xb, gy + gh + 30]], C.ink, 1.5);
        U.line(ctx, [[xa, gy + gh + 25], [xa, gy + gh + 35]], C.ink, 1.5); U.line(ctx, [[xb, gy + gh + 25], [xb, gy + gh + 35]], C.ink, 1.5);
        U.text(ctx, 'one period T = ' + f(T) + ' s', (xa + xb) / 2, gy + gh + 44, { color: C.ink, size: 11.5, align: 'center', weight: 600 });
      }
    },
    onParam(s) { s.tr = []; },
    real: {
      place: 'Clocks and playgrounds',
      title: 'Why a swing has its own rhythm',
      text: [
        'A playground swing with 2.5 m chains has T = 2π√(2.5 ÷ 9.81) ≈ 3.2 s. Pushing once every 3.2 seconds, in time with that rhythm, makes it go higher with little effort.',
        'Pendulum clocks use a length of about 0.99 m so that each half swing takes exactly one second.',
        'On the Moon (g = 1.62 m/s²) the same swing would take about 7.8 s.',
      ],
      preset: { L: 2.5, g: 9.81, a: 20 },
    },
    predict: {
      q: 'You replace the bob with one twice as heavy. What happens to the period?',
      options: ['It gets longer', 'It gets shorter', 'It stays the same'],
      answer: 2,
      why: 'Mass does not appear in T = 2π√(L/g). Gravity pulls harder on a heavier bob, but the bob is also harder to accelerate, and the two effects cancel.',
    },
    practice() {
      const L = U.rand(0.2, 2.5, 0.1), T = 2 * Math.PI * Math.sqrt(L / 9.81);
      return { q: `A pendulum is ${L} m long. What is its period on Earth (g = 9.81 m/s²)?`, answer: T, unit: 's', solution: ['T = 2π √(L ÷ g)', `= 2π × √(${L} ÷ 9.81)`, `= 6.2832 × ${Math.sqrt(L / 9.81).toFixed(4)}`, `= ${f(T, 4)} s`] };
    },
  });

  /* 4. Waves */
  CHP.register({
    id: 'waves', subject: 'physics', topic: 'Waves', level: 'S3–S6', keywords: 'frequency wavelength radio sound speed',
    title: 'The wave equation',
    formula: `${v('v')} = ${v('f')}${v('lam', 'λ')}`,
    summary: 'Every wave, from ripples on Lake Kivu to radio signals, obeys one rule: its speed equals how many waves pass each second times the length of each wave.',
    vars: [{ sym: 'v', name: 'Wave speed', unit: 'm/s' }, { sym: 'f', name: 'Frequency (waves per second)', unit: 'Hz' }, { sym: 'λ', v: 'lam', name: 'Wavelength', unit: 'm' }],
    params: [
      { id: 'f', sym: 'f', label: 'Frequency', min: 0.2, max: 3, step: 0.05, value: 0.8, unit: 'Hz' },
      { id: 'v', sym: 'v', label: 'Wave speed', min: 0.5, max: 6, step: 0.1, value: 2.4, unit: 'm/s' },
      { id: 'A', label: 'Amplitude', min: 0.2, max: 1, step: 0.05, value: 0.6, unit: 'm' },
    ],
    live(p) {
      const lam = p.v / p.f;
      return {
        results: [['Wavelength λ', lam, 'm'], ['Period', 1 / p.f, 's'], ['Waves on screen', 10 / lam, '']],
        steps: [`λ = v ÷ f = ${f(p.v)} ÷ ${f(p.f)} = <b>${f(lam)} m</b>`, '!Each point on the rope only moves up and down. It is the shape of the wave that travels along.'],
      };
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const lam = p.v / p.f, x0 = 30, xs = (W - 60) / 10, mid = H * 0.5, ys = (H * 0.32) / 1;
      ctx.strokeStyle = C.line; ctx.lineWidth = 1;
      for (let m = 0; m <= 10; m++) { ctx.beginPath(); ctx.moveTo(x0 + m * xs, 20); ctx.lineTo(x0 + m * xs, H - 30); ctx.stroke(); U.text(ctx, m + ' m', x0 + m * xs, H - 18, { color: C.muted, size: 10.5, align: 'center' }); }
      U.line(ctx, [[x0, mid], [W - 30, mid]], C.muted, 1, [4, 4]);
      const y = (x) => p.A * Math.sin(2 * Math.PI * (x / lam - p.f * t));
      const pts = []; for (let i = 0; i <= 300; i++) { const x = (10 * i) / 300; pts.push([x0 + x * xs, mid - y(x) * ys]); }
      U.line(ctx, pts, C.accent, 3);
      // tracked particle
      U.dot(ctx, x0 + 1.5 * xs, mid - y(1.5) * ys, 7, C.ink);
      U.text(ctx, 'this point only moves up and down', x0 + 1.5 * xs + 12, 30, { color: C.muted, size: 11 });
      // wavelength bracket between crests
      const xc = ((lam * (0.25 + p.f * t)) % lam + lam) % lam; // first crest on screen
      if (xc + lam <= 10) {
        const yb = mid - p.A * ys - 18;
        U.line(ctx, [[x0 + xc * xs, yb], [x0 + (xc + lam) * xs, yb]], C.ink, 1.5);
        U.line(ctx, [[x0 + xc * xs, yb - 5], [x0 + xc * xs, yb + 5]], C.ink, 1.5);
        U.line(ctx, [[x0 + (xc + lam) * xs, yb - 5], [x0 + (xc + lam) * xs, yb + 5]], C.ink, 1.5);
        U.text(ctx, 'λ = ' + f(lam) + ' m', x0 + (xc + lam / 2) * xs, yb - 10, { color: C.ink, size: 12, weight: 700, align: 'center' });
      }
      U.arrow(ctx, W - 130, H - 44, W - 40, H - 44, C.accent, 2);
      U.text(ctx, 'v = ' + f(p.v) + ' m/s', W - 135, H - 44, { color: C.accent, size: 12, weight: 600, align: 'right' });
    },
    real: {
      place: 'FM radio across Rwanda',
      title: 'How long is a radio wave?',
      text: [
        'Radio waves travel at the speed of light, 3 × 10⁸ m/s. An FM station broadcasting at 100 MHz (10⁸ Hz) has a wavelength of λ = 3 × 10⁸ ÷ 10⁸ = 3 m.',
        'That is why FM car aerials are often about 0.75 m long, a quarter of the wavelength. Mobile phone signals near 900 MHz have λ ≈ 33 cm, so the antenna fits inside the phone.',
        'Sound in air travels about 343 m/s. A drum beat at 343 Hz therefore has a wavelength of about 1 m.',
      ],
    },
    predict: {
      q: 'The wave speed stays the same and you double the frequency. What happens to the wavelength?',
      options: ['It doubles', 'It halves', 'It stays the same', 'It becomes four times longer'],
      answer: 1,
      why: 'λ = v ÷ f. With v fixed, doubling f halves λ: more waves squeeze into the same distance.',
    },
    practice() {
      const kind = U.pick(['radio', 'sound']);
      if (kind === 'radio') {
        const MHz = U.rand(88, 108, 0.5), lam = 3e8 / (MHz * 1e6);
        return { q: `An FM station broadcasts at ${MHz} MHz. Radio waves travel at 3 × 10⁸ m/s. What is the wavelength?`, answer: lam, unit: 'm', solution: ['λ = v ÷ f', `= 3 × 10⁸ ÷ (${MHz} × 10⁶)`, `= ${f(lam, 4)} m`], tip: '1 MHz = 1 000 000 Hz.' };
      }
      const fq = U.rand(100, 1000, 10), lam = 343 / fq;
      return { q: `A note of ${fq} Hz travels through air at 343 m/s. What is its wavelength?`, answer: lam, unit: 'm', solution: ['λ = v ÷ f', `= 343 ÷ ${fq}`, `= ${f(lam, 4)} m`] };
    },
  });
})();
