/* CHP formulas for Primary 6 and Senior 1 */
(function () {
  'use strict';
  const U = CHP.util, f = U.fmt;
  const v = (k, s) => `<span class="v" data-v="${k}">${s || k}</span>`;
  const G = 10; // N/kg, the value used in primary and lower secondary

  /* ============ PRIMARY 6 ============ */

  /* P6 · Speed, distance and time */
  CHP.register({
    id: 'speed', subject: 'physics', topic: 'Motion', year: 'P6', keywords: 'speed distance time journey bus moto km/h',
    title: 'Speed, distance and time',
    formula: `${v('s', 'speed')} = <span class="frac"><span>${v('d', 'distance')}</span><span>${v('t', 'time')}</span></span>`,
    summary: 'Speed tells you how much distance is covered in each unit of time. If you know any two of speed, distance and time, you can find the third.',
    vars: [{ sym: 'speed', v: 's', name: 'How fast', unit: 'km/h' }, { sym: 'distance', v: 'd', name: 'How far', unit: 'km' }, { sym: 'time', v: 't', name: 'How long', unit: 'h' }],
    params: [
      { id: 'd', sym: 'd', label: 'Distance', min: 5, max: 150, step: 5, value: 60, unit: 'km' },
      { id: 't', sym: 't', label: 'Time taken', min: 0.25, max: 4, step: 0.25, value: 1.5, display: (x) => x + ' h (' + Math.round(x * 60) + ' min)' },
    ],
    live(p) {
      const s = p.d / p.t;
      return {
        results: [['Speed', s, 'km/h'], ['In metres per second', s / 3.6, 'm/s'], ['Distance in 1 minute', (s * 1000) / 60, 'm']],
        steps: [`speed = ${f(p.d)} km ÷ ${f(p.t)} h = <b>${f(s)} km/h</b>`, `distance = speed × time, and time = distance ÷ speed`, '!To change km/h into m/s, divide by 3.6 (because 1 km = 1000 m and 1 h = 3600 s).'],
      };
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const sp = p.d / p.t;
      // road
      const y = H * 0.3, x0 = 40, x1 = W - 40;
      ctx.fillStyle = C.soft; ctx.fillRect(x0 - 10, y - 18, x1 - x0 + 20, 36);
      U.line(ctx, [[x0, y], [x1, y]], C.muted, 2, [12, 10]);
      U.text(ctx, 'Start', x0, y + 32, { color: C.muted, size: 11, align: 'center' });
      U.text(ctx, f(p.d) + ' km', x1, y + 32, { color: C.muted, size: 11, align: 'center' });
      // animation: 1 hour of travel = 2 seconds of screen time
      const dur = p.t * 2, k = (t % (dur + 1)) / dur, prog = Math.min(1, k);
      const bx = x0 + prog * (x1 - x0);
      ctx.fillStyle = C.accent; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(bx - 22, y - 12, 44, 22, 5) : ctx.rect(bx - 22, y - 12, 44, 22); ctx.fill();
      U.dot(ctx, bx - 12, y + 11, 5, C.ink); U.dot(ctx, bx + 12, y + 11, 5, C.ink);
      U.text(ctx, (prog * p.t).toFixed(2) + ' h · ' + f(prog * p.d) + ' km', bx, y - 26, { color: C.ink, size: 12, weight: 600, align: 'center' });
      // distance-time graph
      const pl = U.plot(ctx, C, { x: 60, y: H * 0.5, w: W - 90, h: H * 0.38 }, [0, 4], [0, 150], { xlabel: 'time (h)', ylabel: 'distance (km)', xstep: 0.5, ystep: 50 });
      U.line(ctx, [[pl.X(0), pl.Y(0)], [pl.X(p.t), pl.Y(p.d)]], C.accent, 3);
      U.dot(ctx, pl.X(prog * p.t), pl.Y(prog * p.d), 5, C.ink);
      U.text(ctx, 'steeper line = faster (' + f(sp) + ' km/h)', pl.X(p.t) + 8, pl.Y(p.d), { color: C.accent, size: 11.5, weight: 600, align: p.t > 2.6 ? 'right' : 'left' });
    },
    real: {
      place: 'Travelling between towns',
      title: 'How long will the bus take?',
      text: [
        'A bus travels 90 km between two towns in 2 hours. Its average speed is 90 ÷ 2 = 45 km/h.',
        'The speed limit for buses in towns is lower than on open roads. Drivers and passengers can use time = distance ÷ speed to plan a journey and arrive on time.',
        'Average speed is different from the speed at one moment. The bus goes slower uphill and faster downhill, but the average still follows this formula.',
      ],
      preset: { d: 90, t: 2 },
    },
    predict: { q: 'Two buses travel the same distance. Bus A takes 2 hours and bus B takes 3 hours. Which is faster?', options: ['Bus A', 'Bus B', 'They have the same speed'], answer: 0, why: 'Speed = distance ÷ time. Dividing by a smaller time gives a bigger speed, so bus A is faster. Its graph line is steeper.' },
    practice() {
      const kind = U.pick(['s', 'd', 't']);
      if (kind === 's') { const d = U.rand(20, 200, 10), t = U.pick([0.5, 1, 1.5, 2, 2.5, 4]); return { q: `A moto covers ${d} km in ${t} hours. What is its average speed?`, answer: d / t, unit: 'km/h', solution: ['speed = distance ÷ time', `= ${d} ÷ ${t}`, `= ${f(d / t, 4)} km/h`] }; }
      if (kind === 'd') { const s = U.rand(20, 80, 5), t = U.pick([0.5, 1.5, 2, 3]); return { q: `A truck moves at ${s} km/h for ${t} hours. How far does it travel?`, answer: s * t, unit: 'km', solution: ['distance = speed × time', `= ${s} × ${t}`, `= ${s * t} km`] }; }
      const s = U.pick([20, 30, 40, 50, 60]), d = s * U.pick([0.5, 1, 1.5, 2, 3]);
      return { q: `A cyclist rides ${d} km at ${s} km/h. How many hours does it take?`, answer: d / s, unit: 'h', solution: ['time = distance ÷ speed', `= ${d} ÷ ${s}`, `= ${d / s} h`] };
    },
  });

  /* P6 · Circle: circumference and area */
  CHP.register({
    id: 'circle', subject: 'computing', topic: 'Mathematics · Geometry', year: 'P6', keywords: 'circle area circumference pi radius diameter perimeter',
    title: 'Circumference and area of a circle',
    formula: `${v('C')} = 2π${v('r')} ,&nbsp;&nbsp; ${v('A')} = π${v('r')}<sup>2</sup>`,
    summary: 'Unroll a circle and its edge is a little more than three diameters long. Cut it into thin slices and they rearrange into a rectangle of size πr by r, which explains why the area is πr².',
    vars: [{ sym: 'C', name: 'Circumference (distance around)', unit: 'm' }, { sym: 'A', name: 'Area (space inside)', unit: 'm²' }, { sym: 'r', name: 'Radius (centre to edge)', unit: 'm' }, { sym: 'π', v: 'pi', name: 'Pi ≈ 3.14', unit: '' }],
    params: [
      { id: 'r', sym: 'r', label: 'Radius', min: 0.5, max: 5, step: 0.1, value: 2, unit: 'm' },
      { id: 'n', label: 'Number of slices', min: 4, max: 32, step: 2, value: 12 },
    ],
    live(p) {
      const C2 = 2 * Math.PI * p.r, A = Math.PI * p.r * p.r;
      return {
        results: [['Circumference C', C2, 'm'], ['Area A', A, 'm²'], ['Diameter', 2 * p.r, 'm']],
        steps: [`C = 2 × 3.14 × ${f(p.r)} = <b>${f(C2)} m</b>`, `A = 3.14 × ${f(p.r)} × ${f(p.r)} = <b>${f(A)} m²</b>`, '!Watch the slices: they rearrange into a shape that is half the circumference long (πr) and one radius high (r). More slices make it closer to a real rectangle.'],
      };
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const Rmax = Math.min((W - 60) / Math.PI, (H - 110) / 2), R = (p.r / 5) * Rmax;
      const cx = W / 2, cy = 20 + Rmax;
      const mix = (1 - Math.cos(t * 0.9)) / 2; // starts as a circle (0), then rearranges (1)
      const n = p.n, ang = (2 * Math.PI) / n;
      const rx0 = W / 2 - (Math.PI * R) / 2 + (Math.PI * R) / n, ry = cy + R / 2;
      for (let i = 0; i < n; i++) {
        // circle position
        const a0 = i * ang - Math.PI / 2;
        // rectangle position: alternate up/down slices
        const up = i % 2 === 0, tx = rx0 + Math.floor(i / 2) * (2 * Math.PI * R / n) + (up ? 0 : Math.PI * R / n);
        const ccx = U.lerp(cx, tx, mix), ccy = U.lerp(cy, up ? ry : ry - R, mix);
        const rot = U.lerp(a0 + ang / 2, up ? -Math.PI / 2 : Math.PI / 2, mix);
        ctx.save(); ctx.translate(ccx, ccy); ctx.rotate(rot);
        ctx.fillStyle = i % 2 ? U.alpha(C.accent, 0.75) : U.alpha(C.accent, 0.45);
        ctx.strokeStyle = C.card; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, R, -ang / 2, ang / 2); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      if (mix < 0.3) { U.line(ctx, [[cx, cy], [cx + R, cy]], C.ink, 2); U.text(ctx, 'r = ' + f(p.r) + ' m', cx + R / 2, cy - 10, { color: C.ink, size: 12, weight: 600, align: 'center' }); }
      if (mix > 0.7) {
        const w = Math.PI * R;
        U.text(ctx, 'πr = ' + f(Math.PI * p.r) + ' m', rx0 + w / 2, ry + 18, { color: C.ink, size: 12, weight: 600, align: 'center' });
        U.text(ctx, 'r', rx0 - 12, ry - R / 2, { color: C.ink, size: 12, weight: 600, align: 'center' });
      }
      // unrolled circumference
      const ly = H - 26, k0 = Math.min(1, (W - 60) / (2 * Math.PI * R)), Lc = 2 * Math.PI * R * k0;
      U.line(ctx, [[30, ly], [30 + Lc, ly]], C.accent, 4);
      for (let k = 1; k <= 3; k++) U.line(ctx, [[30 + k * 2 * R * k0, ly - 7], [30 + k * 2 * R * k0, ly + 7]], C.ink, 2);
      U.text(ctx, 'Circumference unrolled = ' + f(2 * Math.PI * p.r) + ' m · ticks every diameter: a bit more than 3 fit', 30, ly - 16, { color: C.muted, size: 11.5 });
    },
    real: {
      place: 'Home gardens',
      title: 'Fencing a round kitchen garden',
      text: [
        'A family builds a round kitchen garden with a radius of 2 m. To fence it they need C = 2 × 3.14 × 2 ≈ 12.6 m of fencing.',
        'To know how much soil or manure to spread, they need the area: A = 3.14 × 2 × 2 ≈ 12.6 m². Doubling the radius would need twice the fence but four times the manure.',
        'The same formulas help a carpenter cut a round table top or measure the lid of a water tank.',
      ],
      preset: { r: 2, n: 16 },
    },
    predict: { q: 'You double the radius of a circle. What happens to the area?', options: ['It doubles', 'It becomes four times bigger', 'It stays the same'], answer: 1, why: 'Area uses r × r. Doubling r gives 2 × 2 = 4 times the area, while the circumference only doubles.' },
    practice() {
      const r = U.rand(1, 14, 1), kind = U.pick(['C', 'A']);
      return kind === 'C'
        ? { q: `A round mat has a radius of ${r} cm. Find its circumference. (use π = 3.14)`, answer: 2 * 3.14 * r, unit: 'cm', tol: 0.01, solution: ['C = 2πr', `= 2 × 3.14 × ${r}`, `= ${f(2 * 3.14 * r, 5)} cm`] }
        : { q: `A round table top has a radius of ${r} dm. Find its area. (use π = 3.14)`, answer: 3.14 * r * r, unit: 'dm²', tol: 0.01, solution: ['A = πr²', `= 3.14 × ${r} × ${r}`, `= ${f(3.14 * r * r, 5)} dm²`] };
    },
  });

  /* P6 · Simple interest */
  CHP.register({
    id: 'simple-interest', subject: 'computing', topic: 'Mathematics · Percentages', year: 'P6', keywords: 'percentage interest savings loan money rwf',
    title: 'Percentages and simple interest',
    formula: `${v('I')} = <span class="frac"><span>${v('P')} × ${v('R')} × ${v('T')}</span><span>100</span></span>`,
    summary: 'Simple interest is a fixed percentage of the money you start with, paid every year. The interest is the same each year, so the total grows in equal steps.',
    vars: [{ sym: 'I', name: 'Interest earned', unit: 'RWF' }, { sym: 'P', name: 'Principal (starting money)', unit: 'RWF' }, { sym: 'R', name: 'Rate per year', unit: '%' }, { sym: 'T', name: 'Time', unit: 'years' }],
    params: [
      { id: 'P', sym: 'P', label: 'Starting money', min: 5000, max: 200000, step: 5000, value: 50000, display: (x) => U.money(x) + ' RWF' },
      { id: 'R', sym: 'R', label: 'Rate', min: 1, max: 20, step: 1, value: 10, unit: '% per year' },
      { id: 'T', sym: 'T', label: 'Time', min: 1, max: 10, step: 1, value: 3, unit: 'years' },
    ],
    live(p) {
      const I = (p.P * p.R * p.T) / 100;
      return {
        results: [['Interest I', U.money(I), 'RWF'], ['Total amount', U.money(p.P + I), 'RWF'], ['Interest each year', U.money((p.P * p.R) / 100), 'RWF']],
        steps: [`I = ${U.money(p.P)} × ${p.R} × ${p.T} ÷ 100`, `I = <b>${U.money(I)} RWF</b>`, `Total = ${U.money(p.P)} + ${U.money(I)} = <b>${U.money(p.P + I)} RWF</b>`, `!${p.R}% means ${p.R} out of every 100. So each year you get ${p.R} RWF for every 100 RWF saved.`],
      };
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const yearI = (p.P * p.R) / 100, max = p.P + yearI * 10;
      const pl = U.plot(ctx, C, { x: 76, y: 30, w: W - 100, h: H - 80 }, [0, 10.8], [0, max * 1.05], { xlabel: 'years', ylabel: 'RWF', xstep: 1, yfmt: (x) => (x >= 1e6 ? +(x / 1e6).toFixed(1) + 'M' : Math.round(x / 1000) + 'k') });
      const bw = ((W - 100) / 10.8) * 0.6;
      for (let y = 0; y <= 10; y++) {
        const x = pl.X(y) - bw / 2, on = y <= p.T;
        ctx.fillStyle = on ? C.line : U.alpha(C.line, 0.4); ctx.fillRect(x, pl.Y(p.P), bw, pl.Y(0) - pl.Y(p.P));
        for (let k = 1; k <= y; k++) { ctx.fillStyle = on ? (k % 2 ? C.accent : U.alpha(C.accent, 0.7)) : U.alpha(C.accent, 0.15); ctx.fillRect(x, pl.Y(p.P + k * yearI), bw, pl.Y(p.P + (k - 1) * yearI) - pl.Y(p.P + k * yearI)); }
      }
      U.text(ctx, 'grey = starting money · each coloured block = one year of interest (' + U.money(yearI) + ' RWF)', W - 20, 14, { color: C.muted, size: 11, align: 'right' });
      U.text(ctx, U.money(p.P + yearI * p.T) + ' RWF', pl.X(p.T), pl.Y(p.P + yearI * p.T) - 10, { color: C.accent, size: 12, weight: 700, align: 'center' });
    },
    real: {
      place: 'Savings groups',
      title: 'A loan from a savings group',
      text: [
        'A member borrows 50 000 RWF from a savings group that charges an illustrative 10 % simple interest per year. After 3 years the interest is 50 000 × 10 × 3 ÷ 100 = 15 000 RWF, so she repays 65 000 RWF.',
        'Shops use the same percentage idea for discounts: 20 % off a 15 000 RWF pair of shoes saves 3 000 RWF.',
        'In Senior 4 you will meet compound interest, where interest is also earned on earlier interest.',
      ],
      preset: { P: 50000, R: 10, T: 3 },
    },
    predict: { q: 'You keep the money and rate the same but save for twice as many years. What happens to the simple interest?', options: ['It doubles', 'It stays the same', 'It becomes four times bigger'], answer: 0, why: 'I = P × R × T ÷ 100. Doubling T doubles I, because the same amount of interest is added every year.' },
    practice() {
      const P = U.rand(10000, 200000, 5000), R = U.rand(2, 15, 1), T = U.rand(1, 6, 1), I = (P * R * T) / 100;
      return { q: `${U.money(P)} RWF is saved at ${R} % simple interest per year for ${T} years. How much interest is earned?`, answer: I, unit: 'RWF', tol: 0.001, solution: ['I = P × R × T ÷ 100', `= ${U.money(P)} × ${R} × ${T} ÷ 100`, `= ${U.money(I)} RWF`] };
    },
  });

  /* P6 · Law of the lever */
  CHP.register({
    id: 'lever', subject: 'physics', topic: 'Simple machines', year: 'P6', keywords: 'lever fulcrum seesaw crowbar moment effort load balance',
    title: 'The law of the lever',
    formula: `${v('F1', 'Load')} × ${v('d1', 'd<sub>1</sub>')} = ${v('F2', 'Effort')} × ${v('d2', 'd<sub>2</sub>')}`,
    summary: 'A lever balances when the turning effect on one side equals the turning effect on the other. A long handle lets a small push lift a heavy load.',
    vars: [{ sym: 'Load', v: 'F1', name: 'Weight to be lifted', unit: 'N' }, { sym: 'd₁', v: 'd1', name: 'Distance from load to fulcrum', unit: 'm' }, { sym: 'Effort', v: 'F2', name: 'Push or pull you apply', unit: 'N' }, { sym: 'd₂', v: 'd2', name: 'Distance from effort to fulcrum', unit: 'm' }],
    params: [
      { id: 'm', label: 'Mass of the load', min: 10, max: 150, step: 5, value: 60, unit: 'kg' },
      { id: 'd1', sym: 'd₁', label: 'Load distance', min: 0.2, max: 1.5, step: 0.1, value: 0.4, unit: 'm' },
      { id: 'd2', sym: 'd₂', label: 'Effort distance', min: 0.2, max: 2.5, step: 0.1, value: 1.6, unit: 'm' },
    ],
    live(p) {
      const L = p.m * G, E = (L * p.d1) / p.d2;
      return {
        results: [['Load (weight)', L, 'N'], ['Effort needed', E, 'N'], ['Mechanical advantage', L / E, '×']],
        steps: [`Load = ${p.m} kg × 10 N/kg = ${f(L)} N`, `Effort = Load × d₁ ÷ d₂ = ${f(L)} × ${f(p.d1)} ÷ ${f(p.d2)} = <b>${f(E)} N</b>`, `!That is like lifting only ${f(E / G)} kg instead of ${p.m} kg. The longer the effort arm, the easier it gets.`],
      };
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const L = p.m * G, E = (L * p.d1) / p.d2;
      const sc = (W - 120) / 4.2, fx = 60 + 1.6 * sc, fy = H * 0.62;
      const tilt = Math.sin(t * 1.4) * 0.04;
      // fulcrum
      ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx - 22, fy + 40); ctx.lineTo(fx + 22, fy + 40); ctx.closePath(); ctx.fill();
      U.line(ctx, [[30, fy + 40], [W - 30, fy + 40]], C.muted, 2);
      ctx.save(); ctx.translate(fx, fy); ctx.rotate(tilt);
      ctx.fillStyle = C.muted; ctx.fillRect(-1.6 * sc - 10, -6, (1.6 + 2.5) * sc + 20, 10);
      // load
      const lx = -p.d1 * sc, box = 22 + Math.sqrt(p.m) * 3;
      ctx.fillStyle = U.alpha(C.ink, 0.85); ctx.fillRect(lx - box / 2, -6 - box, box, box);
      U.text(ctx, p.m + ' kg', lx, -6 - box / 2, { color: C.card, size: 11, weight: 700, align: 'center' });
      U.arrow(ctx, lx, -4, lx, 40 + L / 30, C.bad, 2.5);
      // effort
      const ex = p.d2 * sc;
      U.arrow(ctx, ex, -80 - E / 15, ex, -10, C.accent, 3);
      U.text(ctx, 'Effort ' + f(E) + ' N', ex, -92 - E / 15, { color: C.accent, size: 12.5, weight: 700, align: 'center' });
      ctx.restore();
      // distance labels
      U.line(ctx, [[fx - p.d1 * sc, fy + 56], [fx, fy + 56]], C.ink, 1.5);
      U.text(ctx, 'd₁ = ' + f(p.d1) + ' m', fx - (p.d1 * sc) / 2, fy + 70, { color: C.ink, size: 11.5, align: 'center' });
      U.line(ctx, [[fx, fy + 56], [fx + p.d2 * sc, fy + 56]], C.accent, 1.5);
      U.text(ctx, 'd₂ = ' + f(p.d2) + ' m', fx + (p.d2 * sc) / 2, fy + 70, { color: C.accent, size: 11.5, align: 'center' });
      U.text(ctx, 'Load ' + f(L) + ' N', fx - p.d1 * sc, fy + 90 > H - 8 ? H - 8 : fy + 90, { color: C.bad, size: 11.5, align: 'center' });
      U.text(ctx, 'fulcrum', fx, fy + 50, { color: C.muted, size: 10.5, align: 'center' });
    },
    real: {
      place: 'Building sites and farms',
      title: 'Moving a heavy stone with a long bar',
      text: [
        'A builder needs to lift a 60 kg stone (600 N). He places a strong bar on a small rock as the fulcrum, 0.4 m from the stone, and pushes 1.6 m from the fulcrum.',
        'Effort = 600 × 0.4 ÷ 1.6 = 150 N, only a quarter of the weight. Wheelbarrows, bottle openers, hoes and the seesaw at school all use the same rule.',
      ],
      preset: { m: 60, d1: 0.4, d2: 1.6 },
    },
    predict: { q: 'You move your hands further from the fulcrum. What happens to the effort you need?', options: ['It increases', 'It decreases', 'It stays the same'], answer: 1, why: 'Effort = Load × d₁ ÷ d₂. A bigger d₂ means dividing by a bigger number, so you need less effort.' },
    practice() {
      const m = U.rand(10, 100, 5), d1 = U.pick([0.2, 0.3, 0.5, 0.8, 1]), d2 = U.pick([1, 1.2, 1.5, 2, 2.5]), E = (m * G * d1) / d2;
      return { q: `A load of ${m} kg is ${d1} m from the fulcrum of a lever. The effort is applied ${d2} m from the fulcrum. What effort balances it? (g = 10 N/kg)`, answer: E, unit: 'N', solution: [`Load = ${m} × 10 = ${m * G} N`, 'Effort = Load × d₁ ÷ d₂', `= ${m * G} × ${d1} ÷ ${d2}`, `= ${f(E, 4)} N`] };
    },
  });

  /* ============ SENIOR 1 ============ */

  /* S1 · Density */
  const MATS = [['Cork', 0.24], ['Dry wood', 0.6], ['Ice', 0.92], ['Water', 1.0], ['Plastic (PVC)', 1.4], ['Aluminium', 2.7], ['Iron', 7.9]];
  CHP.register({
    id: 'density', subject: 'physics', topic: 'Properties of matter', year: 'S1', keywords: 'density mass volume float sink',
    title: 'Density: will it float?',
    formula: `${v('rho', 'ρ')} = <span class="frac"><span>${v('m')}</span><span>${v('V')}</span></span>`,
    summary: 'Density is how much mass is packed into each cubic centimetre. Objects less dense than water float; denser ones sink.',
    vars: [{ sym: 'ρ', v: 'rho', name: 'Density', unit: 'g/cm³' }, { sym: 'm', name: 'Mass', unit: 'g' }, { sym: 'V', name: 'Volume', unit: 'cm³' }],
    params: [
      { id: 'm', sym: 'm', label: 'Mass of the block', min: 20, max: 4000, step: 10, value: 300, unit: 'g' },
      { id: 'V', sym: 'V', label: 'Volume of the block', min: 50, max: 1000, step: 10, value: 500, unit: 'cm³' },
    ],
    live(p) {
      const rho = p.m / p.V;
      const near = MATS.reduce((a, b) => (Math.abs(b[1] - rho) < Math.abs(a[1] - rho) ? b : a));
      return {
        results: [['Density ρ', rho, 'g/cm³'], ['In kg/m³', rho * 1000, 'kg/m³'], ['In water it will', rho < 1 ? 'Float' : rho > 1 ? 'Sink' : 'Hover', '']],
        steps: [`ρ = ${f(p.m)} g ÷ ${f(p.V)} cm³ = <b>${f(rho)} g/cm³</b>`, `!Closest everyday material: ${near[0]} (${near[1]} g/cm³). A floating block sinks until it pushes aside its own mass of water, so ${f(Math.min(1, rho) * 100)} % of it is under water.`],
      };
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const rho = p.m / p.V;
      const tx = 40, tw = W * 0.5, ty = 40, th = H - 80, wl = ty + th * 0.35;
      ctx.fillStyle = U.alpha('#3b82f6', 0.22); ctx.fillRect(tx, wl, tw, ty + th - wl);
      U.line(ctx, [[tx, wl], [tx + tw, wl]], U.alpha('#3b82f6', 0.8), 2);
      ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx, ty + th); ctx.lineTo(tx + tw, ty + th); ctx.lineTo(tx + tw, ty); ctx.stroke();
      const side = 30 + Math.cbrt(p.V) * 6.5, bx = tx + tw / 2 - side / 2;
      const sub = Math.min(1, rho);
      let target = rho < 1 ? wl - side * (1 - sub) : ty + th - side - 2;
      s.by = s.by == null ? ty : U.lerp(s.by, target + (rho < 1 ? Math.sin(t * 2) * 2 : 0), Math.min(1, dt * 3 || 1));
      ctx.fillStyle = U.mix('#d9b38c', '#475569', U.clamp((rho - 0.2) / 3, 0, 1)); ctx.fillRect(bx, s.by, side, side);
      ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5; ctx.strokeRect(bx, s.by, side, side);
      U.text(ctx, f(rho) + ' g/cm³', bx + side / 2, s.by + side / 2, { color: '#fff', size: 12, weight: 700, align: 'center' });
      // scale of materials
      const sx = tx + tw + 50, sh = H - 70, top = 35;
      const Ymap = (d) => top + sh - (Math.log10(d / 0.15) / Math.log10(12 / 0.15)) * sh;
      U.line(ctx, [[sx, top], [sx, top + sh]], C.muted, 2);
      U.text(ctx, 'Density (log scale)', sx - 10, 16, { color: C.muted, size: 11 });
      MATS.forEach(([n, d]) => { const y = Ymap(d); U.line(ctx, [[sx - 5, y], [sx + 5, y]], C.muted, 1.5); U.text(ctx, n + ' ' + d, sx + 10, y, { color: d === 1 ? '#3b82f6' : C.muted, size: 11, weight: d === 1 ? 700 : 500 }); });
      const yy = Ymap(U.clamp(rho, 0.15, 12));
      ctx.fillStyle = C.accent; ctx.beginPath(); ctx.moveTo(sx - 6, yy); ctx.lineTo(sx - 18, yy - 7); ctx.lineTo(sx - 18, yy + 7); ctx.fill();
      U.text(ctx, 'your block', sx - 22, yy, { color: C.accent, size: 11, weight: 700, align: 'right' });
    },
    real: {
      place: 'Lake Kivu and the kitchen',
      title: 'Why wooden canoes float and stones sink',
      text: [
        'Dry wood has a density of about 0.6 g/cm³, less than water (1 g/cm³), so a wooden canoe floats with about 60 % of its wood under water.',
        'A steel boat floats even though steel is 7.9 g/cm³, because its hollow shape holds lots of air. The average density of the whole boat is less than water.',
        'At home, oil floats on water in a pan because cooking oil is less dense (about 0.9 g/cm³).',
      ],
      preset: { m: 300, V: 500 },
    },
    predict: { q: 'You cut a floating wooden block in half. What happens to the density of each half?', options: ['It halves', 'It doubles', 'It stays the same, and both halves still float'], answer: 2, why: 'Mass and volume both halve, so mass ÷ volume does not change. Density belongs to the material, not to the size.' },
    practice() {
      const V = U.rand(20, 500, 10), rho = U.pick([0.5, 0.8, 1.2, 2.7, 7.9, 11.3]), m = +(V * rho).toFixed(1);
      return { q: `A stone of mass ${m} g has a volume of ${V} cm³. What is its density?`, answer: rho, unit: 'g/cm³', solution: ['ρ = m ÷ V', `= ${m} ÷ ${V}`, `= ${rho} g/cm³`] };
    },
  });

  /* S1 · Atomic structure */
  const EL = ['H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca'];
  const ELN = ['Hydrogen', 'Helium', 'Lithium', 'Beryllium', 'Boron', 'Carbon', 'Nitrogen', 'Oxygen', 'Fluorine', 'Neon', 'Sodium', 'Magnesium', 'Aluminium', 'Silicon', 'Phosphorus', 'Sulfur', 'Chlorine', 'Argon', 'Potassium', 'Calcium'];
  const COMMON_A = [1, 4, 7, 9, 11, 12, 14, 16, 19, 20, 23, 24, 27, 28, 31, 32, 35, 40, 39, 40];
  const shells = (z) => { const out = []; const cap = [2, 8, 8, 2]; for (const c of cap) { if (z <= 0) break; out.push(Math.min(c, z)); z -= c; } return out; };
  CHP.register({
    id: 'atom', subject: 'chemistry', topic: 'Atomic structure', year: 'S1', keywords: 'atom proton neutron electron mass number atomic number isotope shell configuration',
    title: 'Inside the atom',
    formula: `${v('A')} = ${v('Z')} + ${v('N')}`,
    summary: 'An atom has protons and neutrons packed in a tiny nucleus, with electrons arranged in shells around it. The number of protons decides which element it is.',
    vars: [{ sym: 'A', name: 'Mass number (protons + neutrons)', unit: '' }, { sym: 'Z', name: 'Atomic number (protons = electrons in a neutral atom)', unit: '' }, { sym: 'N', name: 'Number of neutrons', unit: '' }],
    params: [
      { id: 'Z', sym: 'Z', label: 'Protons', min: 1, max: 20, step: 1, value: 6 },
      { id: 'N', sym: 'N', label: 'Neutrons', min: 0, max: 24, step: 1, value: 6 },
    ],
    actions: [{ label: 'Use the most common isotope', run: (s, p) => CHP.setParams({ N: COMMON_A[p.Z - 1] - p.Z }) }],
    live(p) {
      const A = p.Z + p.N, sh = shells(p.Z);
      const common = COMMON_A[p.Z - 1];
      return {
        results: [['Element', ELN[p.Z - 1] + ' (' + EL[p.Z - 1] + ')', ''], ['Mass number A', A, ''], ['Electron shells', sh.join(', '), '']],
        steps: [`A = Z + N = ${p.Z} + ${p.N} = <b>${A}</b>`, `Symbol: <b>${A}</b> over <b>${p.Z}</b> ${EL[p.Z - 1]}, written ${EL[p.Z - 1]}-${A}`, `!${A === common ? 'This is the most common form of ' + ELN[p.Z - 1] + '.' : 'This is an isotope of ' + ELN[p.Z - 1] + ': same protons, different neutrons. The most common form has A = ' + common + '.'} The ${sh[sh.length - 1]} outer electron${sh[sh.length - 1] > 1 ? 's' : ''} decide how it reacts.`],
      };
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const cx = W * 0.38, cy = H / 2, sh = shells(p.Z), maxR = Math.min(W * 0.34, H / 2 - 14);
      // nucleus
      const nuc = p.Z + p.N, rn = 6 + Math.sqrt(nuc) * 3.2;
      const rnd = U.seeded(nuc * 31 + p.Z);
      for (let i = 0; i < nuc; i++) {
        const a = rnd() * 6.283, r = Math.sqrt(rnd()) * rn;
        const isP = i < p.Z;
        U.dot(ctx, cx + Math.cos(a) * r, cy + Math.sin(a) * r, 4.2, isP ? C.bad : C.muted);
      }
      sh.forEach((n, k) => {
        const R = rn + 26 + (k * (maxR - rn - 26)) / 3.2;
        ctx.strokeStyle = C.line; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke();
        for (let e = 0; e < n; e++) {
          const a = (e / n) * 6.283 + t * (0.9 - k * 0.18);
          U.dot(ctx, cx + Math.cos(a) * R, cy + Math.sin(a) * R, 5, C.accent);
        }
      });
      const lx = W * 0.76;
      U.text(ctx, EL[p.Z - 1], lx, H * 0.3, { color: C.ink, size: 54, weight: 700, align: 'center', font: 'Space Grotesk, sans-serif' });
      U.text(ctx, String(p.Z + p.N), lx - 40, H * 0.3 - 30, { color: C.muted, size: 16, weight: 600, align: 'right' });
      U.text(ctx, String(p.Z), lx - 40, H * 0.3 + 24, { color: C.muted, size: 16, weight: 600, align: 'right' });
      U.text(ctx, ELN[p.Z - 1], lx, H * 0.3 + 46, { color: C.ink, size: 14, align: 'center' });
      const ly = H * 0.62;
      [[C.bad, 'Proton (+)  ' + p.Z], [C.muted, 'Neutron (0)  ' + p.N], [C.accent, 'Electron (−)  ' + p.Z]].forEach(([c, txt], i) => { U.dot(ctx, lx - 60, ly + i * 22, 5, c); U.text(ctx, txt, lx - 48, ly + i * 22, { color: C.ink, size: 12 }); });
      U.text(ctx, 'Not to scale: a real nucleus is about 100 000 times smaller than the atom', 12, H - 12, { color: C.muted, size: 10.5 });
    },
    real: {
      place: 'Science labs and hospitals',
      title: 'Carbon-12 and carbon-14',
      text: [
        'All carbon atoms have 6 protons. Most have 6 neutrons (carbon-12), but a few have 8 neutrons (carbon-14). They are isotopes of the same element.',
        'Carbon-14 is slightly unstable and slowly decays. In Senior 6 you will use this to work out the age of old wood and bones.',
        'The 2, 8, 8 shell pattern explains the periodic table: sodium (2, 8, 1) easily loses its single outer electron, which is why it reacts so strongly with water.',
      ],
      preset: { Z: 6, N: 8 },
    },
    predict: { q: 'You add one more neutron to an atom. What happens?', options: ['It becomes a different element', 'It becomes an isotope of the same element', 'It gains a negative charge'], answer: 1, why: 'The element is decided by the number of protons. Neutrons have no charge, so the atom stays the same element with a mass number one higher.' },
    practice() {
      const z = U.rand(1, 20, 1), A = COMMON_A[z - 1] + U.pick([0, 0, 1, 2]);
      return { q: `An atom of ${ELN[z - 1]} has atomic number ${z} and mass number ${A}. How many neutrons does it have?`, answer: A - z, unit: 'neutrons', tol: 0, abs: 0, solution: ['N = A − Z', `= ${A} − ${z}`, `= ${A - z}`] };
    },
  });

  /* S1 · Straight line y = mx + c */
  CHP.register({
    id: 'straight-line', subject: 'computing', topic: 'Mathematics · Algebra', year: 'S1', keywords: 'linear equation gradient slope intercept graph straight line function',
    title: 'The straight line y = mx + c',
    formula: `${v('y')} = ${v('m')}${v('x')} + ${v('c')}`,
    summary: 'Every straight-line graph has two numbers: the gradient m (how steep it is) and the intercept c (where it crosses the y-axis). Many real costs follow this pattern.',
    vars: [{ sym: 'y', name: 'Output', unit: '' }, { sym: 'x', name: 'Input', unit: '' }, { sym: 'm', name: 'Gradient: change in y for each step of x', unit: '' }, { sym: 'c', name: 'Intercept: value of y when x = 0', unit: '' }],
    params: [
      { id: 'm', sym: 'm', label: 'Gradient', min: -4, max: 4, step: 0.25, value: 1.5 },
      { id: 'c', sym: 'c', label: 'Intercept', min: -8, max: 8, step: 0.5, value: 2 },
      { id: 'x', sym: 'x', label: 'Point to check', min: -8, max: 8, step: 0.5, value: 3 },
    ],
    live(p) {
      const y = p.m * p.x + p.c;
      return {
        results: [['y at chosen x', y, ''], ['Crosses y-axis at', p.c, ''], ['Crosses x-axis at', p.m ? -p.c / p.m : 'never', '']],
        steps: [`y = ${f(p.m)} × ${f(p.x)} + ${f(p.c)} = <b>${f(y)}</b>`, `!Gradient = rise ÷ run. Moving 1 to the right always changes y by ${f(p.m)}. ${p.m > 0 ? 'The line goes up.' : p.m < 0 ? 'The line goes down.' : 'The line is flat.'}`],
      };
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const pl = U.plot(ctx, C, { x: 40, y: 20, w: W - 60, h: H - 56 }, [-10, 10], [-12, 12], { xstep: 2, ystep: 4 });
      U.line(ctx, [[pl.X(0), pl.Y(-12)], [pl.X(0), pl.Y(12)]], C.muted, 1.5);
      U.line(ctx, [[pl.X(-10), pl.Y(0)], [pl.X(10), pl.Y(0)]], C.muted, 1.5);
      ctx.save(); ctx.beginPath(); ctx.rect(40, 20, W - 60, H - 56); ctx.clip();
      U.line(ctx, [[pl.X(-10), pl.Y(-10 * p.m + p.c)], [pl.X(10), pl.Y(10 * p.m + p.c)]], C.accent, 3);
      // rise/run triangle from x to x+1
      const y0 = p.m * p.x + p.c;
      U.line(ctx, [[pl.X(p.x), pl.Y(y0)], [pl.X(p.x + 1), pl.Y(y0)], [pl.X(p.x + 1), pl.Y(y0 + p.m)]], C.ink, 2);
      ctx.restore();
      U.text(ctx, 'run 1', pl.X(p.x + 0.5), pl.Y(y0) + (p.m >= 0 ? 12 : -12), { color: C.ink, size: 11, align: 'center' });
      U.text(ctx, 'rise ' + f(p.m), pl.X(p.x + 1) + 6, pl.Y(y0 + p.m / 2), { color: C.ink, size: 11 });
      U.dot(ctx, pl.X(0), pl.Y(p.c), 6, C.comp);
      U.text(ctx, 'c = ' + f(p.c), pl.X(0) + 8, pl.Y(p.c) - 10, { color: C.ink, size: 11.5, weight: 600 });
      U.dot(ctx, pl.X(p.x), pl.Y(y0), 6, C.ink);
      U.text(ctx, '(' + f(p.x) + ', ' + f(y0) + ')', pl.X(p.x) - 8, pl.Y(y0) - 12, { color: C.ink, size: 11.5, weight: 600, align: 'right' });
    },
    real: {
      place: 'Moto taxi fares',
      title: 'A fixed charge plus a price per kilometre',
      text: [
        'Imagine a moto fare made of a starting charge plus a cost per kilometre (illustrative prices). With a starting charge of 300 RWF and 150 RWF per km, the fare is y = 150x + 300.',
        'Here m = 150 is the gradient (cost of each extra km) and c = 300 is the intercept (what you pay before moving). A 6 km trip costs 150 × 6 + 300 = 1 200 RWF.',
        'Mobile data bundles, water bills and taxi meters often follow the same pattern.',
      ],
    },
    predict: { q: 'Two lines have the same gradient but different intercepts. How do they look?', options: ['They cross at one point', 'They are parallel', 'One is curved'], answer: 1, why: 'The same gradient means the same steepness, so the lines never meet. They are parallel, one shifted up from the other.' },
    practice() {
      const m = U.rand(-5, 5, 1) || 2, c = U.rand(-10, 10, 1), x = U.rand(-6, 6, 1);
      return { q: `For the line y = ${m}x ${c < 0 ? '− ' + -c : '+ ' + c}, what is y when x = ${x}?`, answer: m * x + c, unit: '', tol: 0, abs: 0.001, solution: [`y = ${m} × (${x}) + (${c})`, `= ${m * x} + (${c})`, `= ${m * x + c}`] };
    },
  });

  /* S1 · Binary numbers */
  CHP.register({
    id: 'binary', subject: 'computing', topic: 'Computer science · Number systems', year: 'S1', keywords: 'binary bits bytes decimal base 2 computer hexadecimal ascii',
    title: 'Binary: how computers count',
    formula: `${v('n', 'value')} = ${v('b', 'b<sub>7</sub>')}·2<sup>7</sup> + … + ${v('b', 'b<sub>1</sub>')}·2<sup>1</sup> + ${v('b', 'b<sub>0</sub>')}·2<sup>0</sup>`,
    summary: 'Computers store everything with switches that are either off (0) or on (1). Each switch, or bit, is worth twice the one to its right, so eight bits can count from 0 to 255.',
    vars: [{ sym: 'value', v: 'n', name: 'Decimal value', unit: '' }, { sym: 'bᵢ', v: 'b', name: 'Bit i: 0 (off) or 1 (on)', unit: '' }, { sym: '2ⁱ', v: 'pw', name: 'Place value of bit i', unit: '' }],
    params: [{ id: 'n', sym: 'n', label: 'Decimal number', min: 0, max: 255, step: 1, value: 77 }],
    canvasHint: 'Tap a bulb to switch it on or off',
    live(p) {
      const bits = p.n.toString(2).padStart(8, '0');
      const on = [...bits].map((b, i) => (b === '1' ? 2 ** (7 - i) : 0)).filter(Boolean);
      return {
        results: [['Binary', bits, ''], ['Hexadecimal', p.n.toString(16).toUpperCase().padStart(2, '0'), ''], ['Text character', p.n >= 32 && p.n < 127 ? '“' + String.fromCharCode(p.n) + '”' : '—', '']],
        steps: [`${bits} = ${on.length ? on.join(' + ') : '0'}`, `= <b>${p.n}</b>`, '!8 bits make 1 byte. The text code shown is the standard ASCII letter stored with this number.'],
      };
    },
    pointer(type, x, y, s, p, W, H) {
      if (type !== 'down') return false;
      const bw = (W - 40) / 8;
      const i = Math.floor((x - 20) / bw);
      if (i < 0 || i > 7 || y > H * 0.62) return false;
      CHP.setParams({ n: p.n ^ (1 << (7 - i)) });
      return true;
    },
    draw(ctx, W, H, p, s, t, dt, C) {
      const bw = (W - 40) / 8, cy = H * 0.34;
      for (let i = 0; i < 8; i++) {
        const on = (p.n >> (7 - i)) & 1, cx = 20 + bw * i + bw / 2, r = Math.min(bw * 0.36, 34);
        if (on) { const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, r * 2); g.addColorStop(0, U.alpha('#ffd54a', 0.7)); g.addColorStop(1, U.alpha('#ffd54a', 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r * 2, 0, 7); ctx.fill(); }
        ctx.fillStyle = on ? '#ffd54a' : C.soft; ctx.strokeStyle = C.ink; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill(); ctx.stroke();
        U.text(ctx, String(on), cx, cy, { color: on ? '#222' : C.muted, size: 20, weight: 700, align: 'center', font: 'JetBrains Mono, monospace' });
        U.text(ctx, String(2 ** (7 - i)), cx, cy + r + 18, { color: C.ink, size: 13, weight: 600, align: 'center' });
        U.text(ctx, '2' + '⁷⁶⁵⁴³²¹⁰'[i], cx, cy - r - 14, { color: C.muted, size: 12, align: 'center' });
      }
      const on = [];
      for (let i = 0; i < 8; i++) if ((p.n >> (7 - i)) & 1) on.push(2 ** (7 - i));
      U.text(ctx, (on.length ? on.join(' + ') : '0') + ' = ' + p.n, W / 2, H * 0.72, { color: C.accent, size: 22, weight: 700, align: 'center', font: 'JetBrains Mono, monospace' });
      // grey pixel preview
      ctx.fillStyle = `rgb(${p.n},${p.n},${p.n})`; ctx.fillRect(W / 2 - 60, H * 0.82, 120, 26);
      ctx.strokeStyle = C.line; ctx.strokeRect(W / 2 - 60, H * 0.82, 120, 26);
      U.text(ctx, 'the same byte as a pixel brightness', W / 2 + 70, H * 0.82 + 13, { color: C.muted, size: 11 });
    },
    real: {
      place: 'Phones and computers',
      title: 'Letters, photos and music are all numbers',
      text: [
        'When you type the letter “A” on a phone, it is stored as the number 65, which is 01000001 in binary.',
        'A black-and-white photo stores each dot (pixel) as one byte: 0 is black, 255 is white and numbers in between are greys. A colour pixel uses three bytes: red, green and blue.',
        'A 1 GB data bundle holds about one billion bytes, or eight billion bits.',
      ],
      preset: { n: 65 },
    },
    predict: { q: 'What is the largest number you can store with 8 bits?', options: ['8', '128', '255', '256'], answer: 2, why: 'With all eight bits on: 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255. Counting zero, that is 256 different values.' },
    practice() {
      const n = U.rand(5, 255, 1), b = n.toString(2);
      return U.pick([true, false])
        ? { q: `Convert the binary number ${b} to decimal.`, answer: n, unit: '', tol: 0, abs: 0, solution: [...b].map((d, i) => `${d} × ${2 ** (b.length - 1 - i)}`).concat([`Total = ${n}`]) }
        : { q: `Convert ${n} to binary. (type only the 0s and 1s)`, answer: +b, unit: '', tol: 0, abs: 0, solution: [`Largest place values that fit: ${[...b].map((d, i) => (d === '1' ? 2 ** (b.length - 1 - i) : null)).filter(Boolean).join(' + ')} = ${n}`, `Binary = ${b}`] };
    },
  });
})();
