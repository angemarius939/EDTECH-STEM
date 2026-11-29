/* CHP "Understand" content and extra real-life examples.
   LEARN[id] = { words, analogy, why, used: [[title, text]], steps: [], mistakes: [], ex: [example2, example3] }
   example = { place, title, text, scene, given, formula, label, answer, unit, steps } */
(function () {
  'use strict';
  const f = CHP.util.fmt, money = CHP.util.money;
  const L = (CHP.LEARN = {});
  const deg = (d) => (d * Math.PI) / 180;

  /* ---------- scene composer for the illustrated examples ---------- */
  const K = CHP.toon;
  K.compose = function (ctx, W, H, sc, t) {
    const s = H / 250, X = (x) => x * W, Y = (y) => y * H;
    let gy = H * 0.74;
    if (sc.bg === 'room' || sc.bg === 'lab') gy = K.room(ctx, W, H, sc.bg === 'lab' ? { wall: '#f0fdf4' } : {});
    else if (sc.bg === 'night') gy = K.bg(ctx, W, H, { sky: '#1e293b', sky2: '#475569', ground: '#374151', hill: '#334155' });
    else if (sc.bg === 'lake') { gy = K.bg(ctx, W, H, { gy: 0.5, ground: '#2563eb', hill: '#5aa865' }); ctx.fillStyle = 'rgba(30,64,175,.35)'; ctx.fillRect(0, H * 0.5, W, H * 0.5); }
    else if (sc.bg === 'field') gy = K.bg(ctx, W, H, { ground: '#a16207', hill: '#7cbf5c' });
    else if (sc.bg === 'space') { ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 50; i++) { const r = CHP.util.seeded(i + 3); CHP.util.dot(ctx, r() * W, r() * H, 1, 'rgba(255,255,255,.6)'); } }
    else if (sc.bg === 'plain') { ctx.fillStyle = sc.color || '#f1f5f9'; ctx.fillRect(0, 0, W, H); }
    else gy = K.bg(ctx, W, H, sc.ground ? { ground: sc.ground } : {});
    (sc.items || []).forEach((it) => {
      const [type, a, b] = it, o = it[it.length - 1] && typeof it[it.length - 1] === 'object' ? it[it.length - 1] : {};
      const mv = o.move ? Math.sin(t * 0.9) * W * o.move : 0;
      switch (type) {
        case 'sun': K.sun(ctx, X(a), Y(b), 13 * s, t); break;
        case 'cloud': K.cloud(ctx, X(a) + Math.sin(t * 0.3) * 6, Y(b), (it[3] || 1) * s); break;
        case 'tree': { ctx.save(); ctx.translate(X(a), Y(b)); ctx.rotate(Math.sin(t * 1.3 + a * 9) * 0.035); K.tree(ctx, 0, 0, (it[3] || 1) * s); ctx.restore(); break; }
        case 'house': { const hs = (it[3] || 1) * s; K.house(ctx, X(a), Y(b), hs, o.wall, o.roof); for (let k = 0; k < 3; k++) { const ph = (t * 0.35 + k / 3) % 1; ctx.fillStyle = `rgba(203,213,225,${0.55 * (1 - ph)})`; ctx.beginPath(); ctx.arc(X(a) + 12 * hs + Math.sin(ph * 6 + k) * 4 * hs, Y(b) - 50 * hs - ph * 40 * hs, (4 + ph * 7) * hs, 0, 7); ctx.fill(); } break; }
        case 'person': K.person(ctx, X(a) + mv, Y(b) - Math.abs(Math.sin(t * 2 + a * 7)) * 2 * s, (it[3] || 1) * s, Object.assign({}, o, o.wave ? { arm: 2.4 + Math.sin(t * 4) * 0.4 } : (o.arm == null ? { arm: 0.3 + Math.sin(t * 1.6 + a * 5) * 0.18, arm2: o.arm2 == null ? -0.3 + Math.sin(t * 1.6 + a * 5 + 1) * 0.18 : o.arm2 } : {}))); break;
        case 'moto': K.moto(ctx, X(a) + mv, Y(b), (it[3] || 1) * s, o.color || '#dc2626', t, o.rider !== false); break;
        case 'bus': K.bus(ctx, X(a) + mv, Y(b), (it[3] || 1) * s, o.color || '#f59e0b', t); break;
        case 'pill': K.pill(ctx, it[3], X(a), Y(b) + Math.sin(t * 1.8 + a * 6) * 2.5 * s, { size: 11, bg: o.bg, align: o.align }); break;
        case 'coins': { for (let i = 0; i < it[3]; i++) K.coin(ctx, X(a), Y(b) - i * 5 * s, 8 * s); const sp = (t * 1.2) % 1; CHP.util.dot(ctx, X(a) - 5 * s + sp * 10 * s, Y(b) - (it[3] - 1) * 5 * s - 2 * s, 2.2 * s * Math.sin(sp * Math.PI), 'rgba(255,255,255,.95)'); break; }
        case 'bulb': K.bulb(ctx, X(a), Y(b), (it[3] || 8) * s, o.glow == null ? 0.8 + Math.sin(t * 3) * 0.1 : o.glow); break;
        case 'phone': { K.phone(ctx, X(a), Y(b), (it[3] || 1) * s, o.screen); const ps = (it[3] || 1) * s; for (let k = 0; k < 3; k++) { const r = ((t * 30 + k * 12) % 36) + 4; ctx.strokeStyle = `rgba(37,99,235,${0.7 * (1 - r / 40)})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(X(a), Y(b) - 30 * ps, r * ps, -2.4, -0.7); ctx.stroke(); } break; }
        case 'ball': { const hop = o.hop ? Math.abs(Math.sin(t * 2)) * o.hop * H : 0; K.ball(ctx, X(a) + mv, Y(b) - hop, 7 * s); break; }
        case 'box': if (mv) { ctx.save(); ctx.translate(mv, Math.sin(t * 2) * 1.5 * s); } K.rr(ctx, X(a), Y(b), X(it[3]), Y(it[4]), 6, it[5] || '#e5e7eb'); if (it[6]) K.text(ctx, it[6], X(a) + X(it[3]) / 2, Y(b) + Y(it[4]) / 2, { size: 11, align: 'center', color: o.fg || '#1f2937' }); if (mv) ctx.restore(); break;
        case 'line': K.line(ctx, [[X(a), Y(b)], [X(it[3]), Y(it[4])]], it[5] || '#1f2937', it[6] || 2, o.dash); break;
        case 'arrow': CHP.util.arrow(ctx, X(a), Y(b), X(it[3]), Y(it[4]), it[5] || '#dc2626', 3); break;
        case 'circle': K.circle(ctx, X(a), Y(b), (it[3] || 10) * s * (1 + Math.sin(t * 2.2 + a * 4) * 0.04), it[4] || '#9ca3af'); break;
        case 'text': K.text(ctx, it[3], X(a), Y(b), { size: (o.size || 12), align: 'center', color: o.color || '#1f2937' }); break;
        case 'flame': for (let i = -1; i <= 1; i++) K.flame(ctx, X(a) + i * 10 * s, Y(b), s, t + i); break;
        case 'rain': for (let i = 0; i < 14; i++) { const ph = (t * 0.9 + i / 14) % 1; K.drop(ctx, X(a) + (i % 7) * 10 * s, Y(b) + ph * (gy - Y(b)), 2.5 * s); } break;
        case 'water': { ctx.fillStyle = 'rgba(59,130,246,.45)'; ctx.fillRect(X(a), Y(b), X(it[3]), Y(it[4])); const pts = []; for (let x = 0; x <= X(it[3]); x += 4) pts.push([X(a) + x, Y(b) + Math.sin(x / 9 + t * 3) * 1.8 * s]); K.line(ctx, pts, 'rgba(255,255,255,.75)', 1.5); break; }
        case 'tower': K.line(ctx, [[X(a) - 14 * s, gy], [X(a), Y(b)], [X(a) + 14 * s, gy]], it[3] || '#dc2626', 3); for (let k = 0; k < 4; k++) { const r = ((t * 50 + k * 40) % 160) + 10; ctx.strokeStyle = `rgba(37,99,235,${1 - r / 170})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(X(a), Y(b), r * s, -0.7, 0.7); ctx.stroke(); } break;
        case 'road': ctx.fillStyle = '#4b5563'; ctx.fillRect(0, Y(a), W, 20 * s); for (let x = (t * 30) % 30; x < W; x += 30) K.line(ctx, [[x, Y(a) + 10 * s], [x + 14, Y(a) + 10 * s]], '#f9fafb', 2); break;
        case 'atom': { const cx = X(a), cy = Y(b); K.circle(ctx, cx, cy, 8 * s, '#ef4444'); for (let k = 0; k < 3; k++) { ctx.strokeStyle = 'rgba(148,163,184,.8)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(cx, cy, 30 * s, 12 * s, k, 0, 7); ctx.stroke(); const an = t * 2 + k * 2; CHP.util.dot(ctx, cx + Math.cos(an) * 30 * s * Math.cos(k) - Math.sin(an) * 12 * s * Math.sin(k), cy + Math.cos(an) * 30 * s * Math.sin(k) + Math.sin(an) * 12 * s * Math.cos(k), 3 * s, '#60a5fa'); } break; }
        default: break;
      }
    });
    K.ambient(ctx, W, H, sc.bg, t, gy, s);
  };
  /* gentle background life so every example scene moves */
  K.ambient = function (ctx, W, H, bg, t, gy, s) {
    const R = CHP.util.seeded;
    if (bg === 'space' || bg === 'night') {
      for (let i = 0; i < 24; i++) { const r = R(i + 41); const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * (1 + r() * 2) + i)); CHP.util.dot(ctx, r() * W, r() * (bg === 'night' ? gy * 0.7 : H), 1.3 * s, `rgba(255,255,255,${tw})`); }
      if (bg === 'space') { const ph = (t * 0.08) % 1; ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(W * (1.1 - ph * 1.4), H * (0.1 + ph * 0.3)); ctx.lineTo(W * (1.1 - ph * 1.4) + 22 * s, H * (0.1 + ph * 0.3) - 7 * s); ctx.stroke(); }
    } else if (bg === 'room' || bg === 'lab' || bg === 'plain') {
      for (let i = 0; i < 9; i++) { const r = R(i + 7); const ph = (t * (0.05 + r() * 0.06) + r()) % 1; const x = r() * W + Math.sin(t + i) * 6 * s, y = gy - ph * gy * 0.9; CHP.util.dot(ctx, x, y, (1.2 + r() * 1.8) * s, bg === 'lab' ? `rgba(16,185,129,${0.35 * (1 - ph)})` : `rgba(148,163,184,${0.4 * (1 - ph)})`); }
    } else {
      for (let i = 0; i < 2; i++) { const ph = (t * 0.045 + i * 0.5) % 1, x = -30 * s + ph * (W + 60 * s), y = H * (0.12 + i * 0.08) + Math.sin(t * 1.5 + i) * 5 * s, f = Math.sin(t * 8 + i * 2) * 4 * s; ctx.strokeStyle = 'rgba(30,41,59,.55)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x - 7 * s, y - f); ctx.quadraticCurveTo(x - 3 * s, y - 3 * s, x, y); ctx.quadraticCurveTo(x + 3 * s, y - 3 * s, x + 7 * s, y - f); ctx.stroke(); }
      if (bg === 'lake') for (let k = 0; k < 4; k++) { const y = H * (0.58 + k * 0.1), off = (t * 18 * (k % 2 ? 1 : -1)) % 40; const pts = []; for (let x = -40; x < W + 40; x += 6) pts.push([x + off, y + Math.sin((x + t * 40) / 14) * 1.5 * s]); K.line(ctx, pts, 'rgba(255,255,255,.35)', 1.2); }
    }
  };

  /* helper to build an example with computed answer */
  const E = (o) => o;

  /* ================= P6 ================= */
  L.speed = {
    words: 'How fast = how far ÷ how long.',
    analogy: 'If you walk 6 km to market in 2 hours, every hour you cover 3 km. That “3 km each hour” is your speed.',
    why: 'Speed lets us plan journeys, set safe limits on roads and compare how fast things move, even when they travel different distances.',
    used: [['Section speed cameras', 'Some roads measure the time a vehicle takes between two cameras a known distance apart. Distance ÷ time gives the average speed, so drivers cannot just slow down at one camera.'], ['A marathon under two hours', 'In 2019 Eliud Kipchoge ran 42.195 km in 1 h 59 min 40 s. His average speed was about 21 km/h, a pace planned in advance with this formula.'], ['Arrival times on phone maps', 'Navigation apps divide the remaining distance by the expected speed on each road to predict when you will arrive.']],
    steps: ['Write down the distance and the time, with units.', 'Make the units match (km with hours, or m with seconds).', 'Divide distance by time.', 'Check that the answer makes sense (a bus around 30–80 km/h, a walker about 5 km/h).'],
    mistakes: ['Dividing time by distance instead of distance by time.', 'Mixing minutes with hours: 30 minutes is 0.5 h, not 30 h.'],
    ex: [
      E({ place: 'Athletics track', title: 'Timing a 400 m race', text: 'A runner finishes one 400 m lap in 80 seconds at the school sports day.', scene: { bg: 'out', ground: '#c2410c', items: [['sun', 0.9, 0.15], ['person', 0.3, 0.8, 1, { shirt: '#16a34a', move: 0.2 }], ['pill', 0.3, 0.15, '400 m in 80 s'], ['line', 0.05, 0.86, 0.95, 0.86, '#ffffff', 2]] }, given: [['Distance', '400 m'], ['Time', '80 s']], formula: 'speed = 400 ÷ 80', label: 'Average speed', answer: 5, unit: 'm/s', steps: ['speed = distance ÷ time', '= 400 ÷ 80', '= 5 m/s (18 km/h)'] }),
      E({ place: 'Lake Kivu', title: 'A boat crossing', text: 'A passenger boat crosses 36 km of the lake in 1.5 hours.', scene: { bg: 'lake', items: [['sun', 0.85, 0.15], ['box', 0.25, 0.43, 0.25, 0.08, '#f8fafc', 'boat', { move: 0.1 }], ['tree', 0.08, 0.5, 0.8], ['house', 0.9, 0.5, 0.7], ['pill', 0.5, 0.75, '36 km in 1.5 h', { bg: '#dbeafe' }]] }, given: [['Distance', '36 km'], ['Time', '1.5 h']], formula: 'speed = 36 ÷ 1.5', label: 'Average speed', answer: 24, unit: 'km/h', steps: ['speed = distance ÷ time', '= 36 ÷ 1.5', '= 24 km/h'] }),
    ],
  };
  L.circle = {
    words: 'Distance around = 2 × π × radius. Space inside = π × radius × radius.',
    analogy: 'Wrap a string around a round tin and then lay it flat: it is always a little more than three times as long as the tin is wide. That “little more than three” is π (about 3.14).',
    why: 'Wheels, pipes, tanks, round huts and gardens are everywhere. These formulas tell us how much fence, metal, paint or land a round shape needs.',
    used: [['Archimedes pins down π', 'Around 250 BC Archimedes squeezed a circle between two many-sided shapes and proved π lies between 3 10/71 and 3 1/7.'], ['Measuring the Earth', 'Around 240 BC Eratosthenes used shadows in two Egyptian cities and circle geometry to estimate the Earth’s circumference remarkably well.'], ['Bicycle and moto odometers', 'Each wheel turn moves the vehicle one circumference (2πr). Counting turns gives the distance travelled.']],
    steps: ['Find the radius. If you are given the diameter, halve it.', 'For the distance around, use C = 2πr.', 'For the space inside, use A = πr².', 'Give C in m (or cm) and A in m² (or cm²).'],
    mistakes: ['Using the diameter in A = πr² without halving it first.', 'Forgetting that area units are squared (m², not m).'],
    ex: [
      E({ place: 'Transport', title: 'How far does one wheel turn go?', text: 'A bicycle wheel has a radius of 0.35 m. How far does the bike move in one full turn of the wheel?', scene: { bg: 'out', items: [['road', 0.76], ['circle', 0.45, 0.62, 30, '#374151'], ['circle', 0.45, 0.62, 12, '#d1d5db'], ['person', 0.45, 0.6, 0.8, { shirt: '#db2777' }], ['pill', 0.45, 0.15, 'r = 0.35 m'], ['sun', 0.9, 0.15]] }, given: [['Radius', '0.35 m'], ['π', '3.14']], formula: 'C = 2 × 3.14 × 0.35', label: 'Distance per turn', answer: 2 * 3.14 * 0.35, unit: 'm', steps: ['C = 2πr', '= 2 × 3.14 × 0.35', '= 2.198 m'] }),
      E({ place: 'Home building', title: 'Floor of a round hut', text: 'A round hut has a radius of 3 m. How much floor area must be covered with cement?', scene: { bg: 'out', items: [['sun', 0.12, 0.15], ['circle', 0.5, 0.62, 48, '#d6b98c'], ['line', 0.5, 0.62, 0.69, 0.62, '#ffffff', 2], ['pill', 0.6, 0.53, 'r = 3 m'], ['person', 0.85, 0.85, 0.9, { shirt: '#0ea5e9', arm: 2.2 }], ['tree', 0.1, 0.8]] }, given: [['Radius', '3 m'], ['π', '3.14']], formula: 'A = 3.14 × 3 × 3', label: 'Floor area', answer: 3.14 * 9, unit: 'm²', steps: ['A = πr²', '= 3.14 × 3 × 3', '= 28.26 m²'] }),
    ],
  };
  L['simple-interest'] = {
    words: 'Interest = starting money × rate × years ÷ 100.',
    analogy: 'If a friend pays you 10 RWF every year for each 100 RWF you lend, then lending 1 000 RWF earns 100 RWF a year, every year, the same amount.',
    why: 'Simple interest shows the cost of borrowing and the reward for saving. Understanding it helps families compare loans and avoid debts they cannot repay.',
    used: [['The oldest written laws', 'The Laws of Hammurabi in ancient Babylon (about 1750 BC) set maximum interest rates on loans of grain and silver.'], ['Savings groups and SACCOs', 'Community savings groups across Rwanda calculate members’ loan repayments with simple percentages like this.'], ['Short-term business loans', 'Traders often take small loans for a few months to buy stock, and the interest is worked out the same way.']],
    steps: ['Write P (starting money), R (rate per year) and T (years).', 'Multiply P × R × T.', 'Divide by 100 to get the interest.', 'Add the interest to P if you need the total amount.'],
    mistakes: ['Forgetting to divide by 100.', 'Using months for T when the rate is per year (6 months = 0.5 years).'],
    ex: [
      E({ place: 'Market', title: 'A trader’s stock loan', text: 'A trader borrows 80 000 RWF for 2 years at 12 % simple interest per year to buy stock for her shop.', scene: { bg: 'out', items: [['house', 0.25, 0.78, 1.2, { wall: '#fde68a', roof: '#16a34a' }], ['person', 0.5, 0.8, 1, { shirt: '#be185d', arm: 1.2 }], ['coins', 0.68, 0.78, 8], ['coins', 0.75, 0.78, 6], ['pill', 0.7, 0.15, '80 000 RWF · 12 % · 2 years']] }, given: [['Loan', '80 000 RWF'], ['Rate', '12 % per year'], ['Time', '2 years']], formula: 'I = 80 000 × 12 × 2 ÷ 100', label: 'Interest', answer: 19200, unit: 'RWF', steps: ['I = P × R × T ÷ 100', '= 80 000 × 12 × 2 ÷ 100', '= 19 200 RWF (repay 99 200 RWF)'] }),
      E({ place: 'Bank', title: 'A savings account', text: 'A student saves 30 000 RWF at 5 % simple interest per year for 4 years.', scene: { bg: 'out', items: [['house', 0.75, 0.78, 1.3, { wall: '#e0e7ff', roof: '#1e40af' }], ['text', 0.75, 0.55, 'BANK', { size: 11, color: '#ffffff' }], ['person', 0.35, 0.8, 1, { shirt: '#f97316', wave: true }], ['coins', 0.5, 0.78, 5], ['pill', 0.3, 0.15, '30 000 RWF · 5 % · 4 years']] }, given: [['Savings', '30 000 RWF'], ['Rate', '5 % per year'], ['Time', '4 years']], formula: 'I = 30 000 × 5 × 4 ÷ 100', label: 'Interest earned', answer: 6000, unit: 'RWF', steps: ['I = P × R × T ÷ 100', '= 30 000 × 5 × 4 ÷ 100', '= 6 000 RWF (total 36 000 RWF)'] }),
    ],
  };
  L.lever = {
    words: 'Weight × its distance from the pivot = push × its distance from the pivot.',
    analogy: 'On a seesaw, a light child sitting far from the middle can balance a heavy adult sitting close to the middle.',
    why: 'Levers let a small force move a big load. They are behind tools we use every day, from hoes and wheelbarrows to scissors and bottle openers.',
    used: [['Archimedes’ famous boast', 'Archimedes understood levers so well that he is said to have claimed: “Give me a place to stand and I will move the Earth.”'], ['The shaduf for irrigation', 'For thousands of years farmers along the Nile have lifted water with a shaduf, a long pole with a weight on one end, using this balance rule.'], ['Wheelbarrows on building sites', 'A wheelbarrow puts the load close to the wheel (the pivot) and your hands far away, so you can lift much more than you could carry.']],
    steps: ['Find the pivot (fulcrum).', 'Measure each distance from the pivot.', 'Turn masses into weights (× 10 N/kg).', 'Set load × d₁ = effort × d₂ and solve for the unknown.'],
    mistakes: ['Measuring distances from the end of the bar instead of from the pivot.', 'Using kilograms instead of newtons for force.'],
    ex: [
      E({ place: 'School playground', title: 'Balancing a seesaw', text: 'A 30 kg child sits 2 m from the middle of a seesaw. Where must a 40 kg child sit to balance it?', scene: { bg: 'out', items: [['sun', 0.9, 0.15], ['line', 0.15, 0.7, 0.85, 0.7, '#8b5a2b', 6], ['box', 0.47, 0.7, 0.06, 0.06, '#9ca3af'], ['person', 0.18, 0.7, 0.8, { shirt: '#f59e0b' }], ['person', 0.75, 0.7, 0.95, { shirt: '#2563eb' }], ['pill', 0.25, 0.25, '30 kg at 2 m'], ['pill', 0.75, 0.25, '40 kg at ? m']] }, given: [['Child A', '30 kg at 2 m'], ['Child B', '40 kg']], formula: '30 × 2 = 40 × d', label: 'Distance for child B', answer: 1.5, unit: 'm', steps: ['30 × 10 × 2 = 40 × 10 × d', '600 = 400 d', 'd = 1.5 m'] }),
      E({ place: 'Building site', title: 'Lifting with a wheelbarrow', text: 'A wheelbarrow holds 80 kg of sand, 0.4 m from the wheel. The handles are 1.6 m from the wheel. What upward force must the worker apply?', scene: { bg: 'out', ground: '#d6b98c', items: [['circle', 0.25, 0.78, 12, '#374151'], ['line', 0.25, 0.74, 0.7, 0.6, '#ef4444', 6], ['box', 0.3, 0.58, 0.16, 0.12, '#d6a35b', 'sand'], ['person', 0.77, 0.8, 1, { shirt: '#0f766e', arm: -2.5 }], ['arrow', 0.7, 0.75, 0.7, 0.55, '#16a34a'], ['pill', 0.5, 0.15, '800 N at 0.4 m · push at 1.6 m']] }, given: [['Load', '80 kg = 800 N'], ['Load distance', '0.4 m'], ['Handle distance', '1.6 m']], formula: 'F = 800 × 0.4 ÷ 1.6', label: 'Lifting force', answer: 200, unit: 'N', steps: ['load × d₁ = effort × d₂', '800 × 0.4 = F × 1.6', 'F = 200 N'] }),
    ],
  };

  /* ================= S1 ================= */
  L.density = {
    words: 'Density = mass ÷ volume: how much stuff is packed into each cubic centimetre.',
    analogy: 'A bag of feathers and a bag of stones can be the same size, but the stones weigh far more. The stones are denser.',
    why: 'Density tells us whether something floats or sinks, helps identify materials and lets inspectors spot fake or watered-down products.',
    used: [['Archimedes and the king’s crown', 'According to the old story, Archimedes found that a crown was not pure gold by measuring the water it pushed aside and comparing densities.'], ['Testing milk at collection centres', 'A lactometer floats in milk. Pure milk has a density of about 1.03 g/cm³; watered-down milk is less dense, so the lactometer sinks lower.'], ['Oil spills and ships', 'Crude oil is less dense than sea water, so it floats. That lets clean-up teams collect spills from the surface with floating barriers.']],
    steps: ['Measure the mass (balance) in g.', 'Measure the volume in cm³ (ruler for blocks, water displacement for odd shapes).', 'Divide mass by volume.', 'Compare with water (1 g/cm³): less floats, more sinks.'],
    mistakes: ['Dividing volume by mass.', 'Thinking big things must be dense: a huge log floats, a small nail sinks.'],
    ex: [
      E({ place: 'Dairy collection centre', title: 'Is this milk watered down?', text: 'A 500 cm³ sample of milk has a mass of 515 g. Pure milk is about 1.03 g/cm³.', scene: { bg: 'room', items: [['box', 0.3, 0.35, 0.18, 0.43, '#e5e7eb', 'milk'], ['line', 0.39, 0.25, 0.39, 0.55, '#1f2937', 3], ['circle', 0.39, 0.57, 7, '#f59e0b'], ['person', 0.75, 0.78, 1, { shirt: '#f8fafc', arm: 1.6 }], ['pill', 0.6, 0.15, '515 g in 500 cm³', { bg: '#fef3c7' }]] }, given: [['Mass', '515 g'], ['Volume', '500 cm³']], formula: 'ρ = 515 ÷ 500', label: 'Density of the sample', answer: 1.03, unit: 'g/cm³', steps: ['ρ = m ÷ V', '= 515 ÷ 500', '= 1.03 g/cm³ → matches pure milk'] }),
      E({ place: 'Workshop', title: 'Identifying a metal bar', text: 'A metal bar has a mass of 1 080 g and a volume of 400 cm³. Aluminium is 2.7 g/cm³ and iron is 7.9 g/cm³.', scene: { bg: 'room', items: [['box', 0.2, 0.62, 0.35, 0.1, '#cbd5e1', 'metal bar'], ['box', 0.2, 0.72, 0.35, 0.06, '#1f2937', '1 080 g', { fg: '#4ade80' }], ['person', 0.78, 0.78, 1, { shirt: '#475569', arm: 2.1 }], ['pill', 0.5, 0.15, 'volume 400 cm³']] }, given: [['Mass', '1 080 g'], ['Volume', '400 cm³']], formula: 'ρ = 1 080 ÷ 400', label: 'Density', answer: 2.7, unit: 'g/cm³', steps: ['ρ = m ÷ V', '= 1 080 ÷ 400', '= 2.7 g/cm³ → aluminium'] }),
    ],
  };
  L.atom = {
    words: 'Mass number = protons + neutrons.',
    analogy: 'Think of the nucleus as a basket of red balls (protons) and grey balls (neutrons). The number of red balls gives the element its name; the total number of balls is the mass number.',
    why: 'Counting particles in the atom explains the periodic table, why elements react the way they do, and why some atoms are radioactive.',
    used: [['Discovering the nucleus', 'In 1911 Ernest Rutherford fired particles at thin gold foil. A few bounced back, showing that atoms have a tiny, heavy nucleus.'], ['Finding the neutron', 'In 1932 James Chadwick discovered the neutron, which explained why atoms of the same element can have different masses.'], ['Medical isotopes', 'Hospitals use isotopes, atoms with extra neutrons, such as iodine-131 to diagnose and treat thyroid disease.']],
    steps: ['Find the atomic number Z (protons).', 'Find the mass number A.', 'Neutrons N = A − Z.', 'In a neutral atom, electrons = protons.'],
    mistakes: ['Adding instead of subtracting to find neutrons.', 'Thinking extra neutrons change the element: they make an isotope of the same element.'],
    ex: [
      E({ place: 'Hospital', title: 'Iodine-131 for thyroid treatment', text: 'Iodine has atomic number 53. Doctors use the isotope iodine-131.', scene: { bg: 'room', items: [['atom', 0.3, 0.42], ['house', 0.75, 0.78, 1.2, { wall: '#ffffff', roof: '#0f766e' }], ['pill', 0.3, 0.12, 'I-131 · Z = 53']] }, given: [['Mass number A', '131'], ['Atomic number Z', '53']], formula: 'N = 131 − 53', label: 'Neutrons', answer: 78, unit: '', steps: ['N = A − Z', '= 131 − 53', '= 78 neutrons'] }),
      E({ place: 'Kitchen', title: 'Sodium in table salt', text: 'Sodium (Z = 11) in table salt has a mass number of 23.', scene: { bg: 'room', items: [['atom', 0.35, 0.4], ['box', 0.65, 0.5, 0.14, 0.28, '#f8fafc', 'salt'], ['pill', 0.35, 0.12, 'Na-23 · Z = 11']] }, given: [['Mass number A', '23'], ['Atomic number Z', '11']], formula: 'N = 23 − 11', label: 'Neutrons', answer: 12, unit: '', steps: ['N = A − Z', '= 23 − 11', '= 12 neutrons (and 11 electrons)'] }),
    ],
  };
  L['straight-line'] = {
    words: 'Output = (change per step × number of steps) + starting value.',
    analogy: 'A water tank starts with 50 L and a tap adds 10 L every minute. After x minutes it holds 10x + 50 litres: a straight-line pattern.',
    why: 'Many real prices, bills and growth patterns go up by the same amount each step. The straight line lets us predict, compare offers and find where two lines cross.',
    used: [['Coordinate geometry', 'In 1637 René Descartes showed how to describe lines with equations, joining algebra and geometry.'], ['Spring scales at the market', 'A spring stretches the same extra amount for each extra kilogram (Hooke’s law), so the scale reading is a straight line.'], ['Choosing a phone or data plan', 'Plans with a fixed fee plus a price per unit are straight lines. Where two lines cross is the point at which one plan becomes cheaper.']],
    steps: ['Identify the starting value c (when x = 0).', 'Identify the change per step m.', 'Write y = mx + c.', 'Put in the x you need.'],
    mistakes: ['Swapping m and c.', 'Forgetting the sign when the line goes down (negative gradient).'],
    ex: [
      E({ place: 'Water tank', title: 'Filling a rainwater tank', text: 'A tank holds 200 L. A pipe adds 25 L every hour. How much is in the tank after 6 hours?', scene: { bg: 'out', items: [['cloud', 0.15, 0.15, 1.2], ['rain', 0.1, 0.2], ['box', 0.55, 0.3, 0.2, 0.44, '#93c5fd', 'tank'], ['line', 0.4, 0.3, 0.55, 0.4, '#475569', 4], ['pill', 0.65, 0.15, 'start 200 L · +25 L/h']] }, given: [['Start c', '200 L'], ['Per hour m', '25 L'], ['Time x', '6 h']], formula: 'y = 25 × 6 + 200', label: 'Water in the tank', answer: 350, unit: 'L', steps: ['y = mx + c', '= 25 × 6 + 200', '= 350 L'] }),
      E({ place: 'Mobile money', title: 'Airtime left on a phone', text: 'A phone has 2 000 RWF of airtime and calls cost 40 RWF per minute. How much is left after 15 minutes?', scene: { bg: 'plain', color: '#eef2ff', items: [['phone', 0.3, 0.5, 1.6, { screen: '#22c55e' }], ['person', 0.65, 0.88, 1.1, { shirt: '#9333ea', arm: 2.6 }], ['pill', 0.7, 0.15, 'start 2 000 · −40 per minute']] }, given: [['Start c', '2 000 RWF'], ['Per minute m', '−40 RWF'], ['Minutes x', '15']], formula: 'y = −40 × 15 + 2 000', label: 'Airtime left', answer: 1400, unit: 'RWF', steps: ['y = mx + c (m is negative)', '= −40 × 15 + 2 000', '= 1 400 RWF'] }),
    ],
  };
  L.binary = {
    words: 'Each bit is worth double the bit to its right. Add the values of the bits that are on.',
    analogy: 'Imagine a row of light switches labelled 128, 64, 32, 16, 8, 4, 2, 1. Switch some on and add their labels: you can make any number from 0 to 255.',
    why: 'Every phone, computer and bank card works with only two states, on and off. Binary is how text, photos, music and money are stored and sent.',
    used: [['Leibniz’s binary system', 'In 1703 Gottfried Leibniz published a full description of counting with only 0 and 1.'], ['Claude Shannon’s switches', 'In 1937 Claude Shannon showed that electrical switches can do logic with 0 and 1. Every digital circuit since is built on this idea.'], ['QR codes and mobile payments', 'A QR code is a grid of black and white squares: binary data that phones read to make payments or open websites.']],
    steps: ['Write the place values 128, 64, 32, 16, 8, 4, 2, 1 above the bits.', 'Keep only the places where the bit is 1.', 'Add those place values.', 'To go the other way, take the biggest place value that fits and repeat with what is left.'],
    mistakes: ['Reading the place values from the wrong end (the rightmost bit is worth 1).', 'Forgetting that 8 bits make one byte.'],
    ex: [
      E({ place: 'Digital photos', title: 'The brightness of one pixel', text: 'In a black-and-white photo, one pixel is stored as 11001000.', scene: { bg: 'plain', color: '#f8fafc', items: [['box', 0.1, 0.25, 0.35, 0.5, '#c8c8c8', ''], ['box', 0.55, 0.4, 0.38, 0.18, '#111827', '11001000', { fg: '#4ade80' }], ['pill', 0.28, 0.15, 'one pixel']] }, given: [['Bits', '11001000'], ['Place values', '128 64 32 16 8 4 2 1']], formula: '128 + 64 + 8', label: 'Brightness (0–255)', answer: 200, unit: '', steps: ['1×128 + 1×64 + 0 + 0 + 1×8 + 0 + 0 + 0', '= 128 + 64 + 8', '= 200 (a light grey)'] }),
      E({ place: 'School computer lab', title: 'A storage question', text: 'A short text message has 160 characters and each character uses 1 byte. How many bits is that?', scene: { bg: 'room', items: [['box', 0.2, 0.42, 0.32, 0.24, '#111827', '160 characters', { fg: '#f8fafc' }], ['box', 0.32, 0.66, 0.08, 0.06, '#6b7280'], ['person', 0.75, 0.78, 1, { shirt: '#0ea5e9', arm: 1.5 }], ['pill', 0.5, 0.15, '1 byte = 8 bits']] }, given: [['Characters', '160'], ['Bits per byte', '8']], formula: 'bits = 160 × 8', label: 'Total bits', answer: 1280, unit: 'bits', steps: ['1 character = 1 byte = 8 bits', 'bits = 160 × 8', '= 1 280 bits'] }),
    ],
  };

  /* ================= S2 ================= */
  L.suvat = {
    words: 'Final speed = start speed + (speed change per second × seconds). Distance = start speed × time + half × acceleration × time².',
    analogy: 'When a bus pulls away, the driver adds the same amount of speed every second. The equations add up those steady changes for you.',
    why: 'These equations predict where moving things will be and how fast they will go. Engineers use them for road safety, runways, lifts and rockets.',
    used: [['Galileo’s rolling balls', 'In the early 1600s Galileo rolled balls down ramps and found that distance grows with the square of time, the pattern in s = ut + ½at².'], ['Stopping distances in driving tests', 'Road safety tables of stopping distances come from these equations and are taught to every new driver.'], ['Runway lengths at airports', 'Airports use v² = u² + 2as to make sure runways are long enough for planes to reach take-off speed or stop safely.']],
    steps: ['List what you know: u, v, a, t, s.', 'Choose the equation that has your unknown and only known values.', 'Use a negative a for slowing down.', 'Check the units: m, s, m/s, m/s².'],
    mistakes: ['Forgetting the minus sign for braking.', 'Using km/h without converting to m/s (divide by 3.6).'],
    ex: [
      E({ place: 'Airport', title: 'A plane speeding up on the runway', text: 'A plane starts from rest and accelerates at 3 m/s² for 25 s.', scene: { bg: 'out', items: [['road', 0.76], ['box', 0.2, 0.62, 0.28, 0.1, '#e5e7eb', 'plane', { move: 0.15 }], ['sun', 0.9, 0.15], ['pill', 0.5, 0.15, 'u = 0 · a = 3 m/s² · t = 25 s']] }, given: [['Start speed u', '0 m/s'], ['Acceleration a', '3 m/s²'], ['Time t', '25 s']], formula: 'v = 0 + 3 × 25', label: 'Take-off speed', answer: 75, unit: 'm/s', steps: ['v = u + at', '= 0 + 3 × 25', '= 75 m/s (270 km/h)'] }),
      E({ place: 'Construction', title: 'A stone dropped down a well', text: 'A stone is dropped from rest into a dry well and hits the bottom after 2 s (a = 10 m/s²).', scene: { bg: 'out', items: [['box', 0.4, 0.55, 0.2, 0.45, '#78716c'], ['person', 0.68, 0.74, 1, { shirt: '#eab308', arm: 2.6 }], ['circle', 0.5, 0.6, 5, '#374151'], ['pill', 0.5, 0.15, 'u = 0 · t = 2 s · a = 10 m/s²']] }, given: [['Start speed u', '0 m/s'], ['Acceleration a', '10 m/s²'], ['Time t', '2 s']], formula: 's = 0 × 2 + ½ × 10 × 2²', label: 'Depth of the well', answer: 20, unit: 'm', steps: ['s = ut + ½at²', '= 0 + ½ × 10 × 4', '= 20 m'] }),
    ],
  };
  L['liquid-pressure'] = {
    words: 'Pressure = density × gravity × depth.',
    analogy: 'Diving to the bottom of a swimming pool, your ears hurt more the deeper you go, because more water is pressing down from above.',
    why: 'Water pressure decides how strong dams, tanks and pipes must be, and how high a water tank must stand to push water to every home.',
    used: [['Dam design', 'Dams, including hydropower dams on rivers such as the Nyabarongo, are built thicker at the base because the water pushes hardest at the bottom.'], ['Measuring blood pressure', 'Blood pressure is still quoted in millimetres of mercury: the height of a mercury column whose pressure (ρgh) balances the blood.'], ['Submarines and deep-sea robots', 'Engineers calculate ρgh at the deepest point a submarine will reach to make sure its hull will not be crushed.']],
    steps: ['Find the depth h below the surface in metres.', 'Use the liquid’s density ρ (water 1 000 kg/m³).', 'Multiply ρ × g × h (g = 10 N/kg).', 'Divide by 1 000 to give kPa.'],
    mistakes: ['Measuring h from the bottom instead of down from the surface.', 'Thinking a wider tank gives more pressure: only depth matters.'],
    ex: [
      E({ place: 'Swimming', title: 'Pressure at the bottom of a pool', text: 'A swimming pool is 2.5 m deep at its deep end.', scene: { bg: 'out', items: [['water', 0.1, 0.45, 0.8, 0.45], ['person', 0.6, 0.86, 0.8, { shirt: '#f97316', arm: 3 }], ['line', 0.15, 0.45, 0.15, 0.9, '#1f2937', 1.5], ['pill', 0.15, 0.68, '2.5 m'], ['sun', 0.9, 0.15]] }, given: [['Depth', '2.5 m'], ['Water density', '1 000 kg/m³'], ['g', '10 N/kg']], formula: 'P = 1 000 × 10 × 2.5', label: 'Water pressure', answer: 25, unit: 'kPa', steps: ['P = ρgh', '= 1 000 × 10 × 2.5 = 25 000 Pa', '= 25 kPa'] }),
      E({ place: 'Hydropower', title: 'At the foot of a dam', text: 'The water behind a small hydropower dam is 30 m deep.', scene: { bg: 'out', items: [['water', 0, 0.3, 0.55, 0.44], ['box', 0.55, 0.28, 0.08, 0.46, '#9ca3af'], ['house', 0.85, 0.78, 0.9], ['pill', 0.27, 0.2, '30 m deep', { bg: '#dbeafe' }]] }, given: [['Depth', '30 m'], ['Water density', '1 000 kg/m³'], ['g', '10 N/kg']], formula: 'P = 1 000 × 10 × 30', label: 'Pressure on the dam base', answer: 300, unit: 'kPa', steps: ['P = ρgh', '= 1 000 × 10 × 30 = 300 000 Pa', '= 300 kPa, three times air pressure'] }),
    ],
  };
  L.archimedes = {
    words: 'The upward push from a liquid = the weight of the liquid pushed aside.',
    analogy: 'Step into a full bucket and water spills out. The water pushes back up on you with a force equal to the weight of what spilled.',
    why: 'Upthrust explains why ships float, how much cargo they can safely carry and why things feel lighter in water.',
    used: [['Archimedes’ discovery', 'The principle is named after Archimedes of Syracuse, who described it over 2 200 years ago.'], ['The Plimsoll line on ships', 'Since a British law of 1876, cargo ships carry a painted load line. If the water rises above it, the ship is overloaded.'], ['Hot-air balloons and life jackets', 'A life jacket adds a lot of volume for little weight, so the water’s upthrust keeps a swimmer’s head above water. Hot-air balloons use upthrust from air.']],
    steps: ['Find the volume under the liquid, in m³ (cm³ ÷ 1 000 000).', 'Upthrust = ρ_liquid × V × g.', 'Apparent weight = real weight − upthrust.', 'If upthrust is larger than the weight, the object floats.'],
    mistakes: ['Using the density of the object instead of the liquid.', 'Forgetting to convert cm³ to m³.'],
    ex: [
      E({ place: 'Lake Kivu ferries', title: 'How much water does a boat push aside?', text: 'A small boat with its load weighs 12 000 N. While floating, how much water (in m³) does it push aside?', scene: { bg: 'lake', items: [['box', 0.3, 0.43, 0.3, 0.09, '#a16207', 'boat'], ['person', 0.42, 0.43, 0.6, { shirt: '#0ea5e9' }], ['arrow', 0.45, 0.65, 0.45, 0.53, '#16a34a'], ['pill', 0.75, 0.2, 'weight 12 000 N']] }, given: [['Weight of boat + load', '12 000 N'], ['Water density', '1 000 kg/m³'], ['g', '10 N/kg']], formula: 'V = 12 000 ÷ (1 000 × 10)', label: 'Water pushed aside', answer: 1.2, unit: 'm³', steps: ['Floating: upthrust = weight = 12 000 N', 'V = upthrust ÷ (ρg) = 12 000 ÷ 10 000', '= 1.2 m³'] }),
      E({ place: 'Swimming lesson', title: 'Upthrust on a life jacket', text: 'A life jacket has a volume of 15 000 cm³. What upthrust does it give when fully under water?', scene: { bg: 'lake', items: [['person', 0.45, 0.6, 1, { shirt: '#f97316', wave: true }], ['box', 0.4, 0.36, 0.1, 0.12, '#facc15'], ['pill', 0.75, 0.2, '15 000 cm³ jacket']] }, given: [['Volume', '15 000 cm³ = 0.015 m³'], ['Water density', '1 000 kg/m³'], ['g', '10 N/kg']], formula: 'U = 1 000 × 0.015 × 10', label: 'Upthrust', answer: 150, unit: 'N', steps: ['U = ρVg', '= 1 000 × 0.015 × 10', '= 150 N, about the weight of 15 kg'] }),
    ],
  };
  L.pythagoras = {
    words: 'In a right-angled triangle, the longest side squared = the two shorter sides squared, added.',
    analogy: 'Walk 3 steps east and 4 steps north. A straight line back to the start is exactly 5 steps, because 3² + 4² = 5².',
    why: 'It turns two easy measurements into a third, harder one: diagonals, slopes, ladder lengths and straight-line distances.',
    used: [['The Babylonian tablet Plimpton 322', 'A clay tablet from about 1800 BC lists whole-number right-triangle sides, showing this relationship was used long before Pythagoras.'], ['Setting out square buildings', 'Builders use the 3-4-5 rule with a tape measure to check that foundation corners are exactly 90°.'], ['Screen sizes', 'A “55-inch” TV is measured along its diagonal, worked out from its width and height with Pythagoras.']],
    steps: ['Check there is a right angle.', 'Label the two short sides a and b, and the longest side c.', 'Find c with c = √(a² + b²).', 'To find a short side: a = √(c² − b²).'],
    mistakes: ['Adding the sides instead of their squares.', 'Using it on a triangle without a right angle.'],
    ex: [
      E({ place: 'Football pitch', title: 'Running across the diagonal', text: 'A school pitch is 90 m long and 60 m wide. How far is it from one corner to the opposite corner?', scene: { bg: 'out', ground: '#4c9a3c', items: [['box', 0.1, 0.35, 0.8, 0.5, 'rgba(255,255,255,.12)'], ['line', 0.1, 0.85, 0.9, 0.35, '#ffffff', 3, { dash: [6, 4] }], ['person', 0.5, 0.65, 0.7, { shirt: '#facc15', move: 0.15 }], ['pill', 0.5, 0.94, '90 m'], ['pill', 0.92, 0.6, '60 m']] }, given: [['Length', '90 m'], ['Width', '60 m']], formula: 'c = √(90² + 60²)', label: 'Diagonal', answer: Math.hypot(90, 60), unit: 'm', steps: ['c² = 8 100 + 3 600 = 11 700', 'c = √11 700', '= 108.2 m'] }),
      E({ place: 'Electricity', title: 'A guy wire for a pole', text: 'A wire runs from the top of a 8 m electricity pole to a peg 6 m from its base.', scene: { bg: 'out', items: [['line', 0.3, 0.74, 0.3, 0.15, '#6b7280', 6], ['line', 0.3, 0.17, 0.75, 0.74, '#1f2937', 2], ['pill', 0.22, 0.45, '8 m'], ['pill', 0.52, 0.84, '6 m'], ['sun', 0.9, 0.15]] }, given: [['Pole height', '8 m'], ['Distance to peg', '6 m']], formula: 'c = √(8² + 6²)', label: 'Wire length', answer: 10, unit: 'm', steps: ['c² = 64 + 36 = 100', 'c = √100', '= 10 m'] }),
    ],
  };
  L.mole = {
    words: 'Number of moles = mass ÷ mass of one mole.',
    analogy: 'Shopkeepers count rice by weighing it: if one cup weighs 200 g, then 1 kg must be 5 cups. Chemists count atoms the same way, by weighing.',
    why: 'Reactions happen particle by particle, but we can only weigh things. The mole connects grams to particle numbers so recipes for medicines, fertiliser and food come out right.',
    used: [['Avogadro’s idea', 'In 1811 Amedeo Avogadro proposed that equal volumes of gases hold equal numbers of particles, the idea behind the mole.'], ['Measuring Avogadro’s number', 'Jean Perrin’s experiments on tiny moving particles helped confirm the size of Avogadro’s number and earned him the 1926 Nobel Prize in Physics.'], ['Oral rehydration solution', 'The World Health Organization formula for oral rehydration salts is designed around the right number of moles of salt and glucose per litre.']],
    steps: ['Find the formula and add up the molar mass M from the periodic table.', 'Measure or read the mass m in grams.', 'n = m ÷ M.', 'For particles, multiply n by 6.02 × 10²³.'],
    mistakes: ['Dividing M by m.', 'Using the atomic number instead of the relative atomic mass.'],
    ex: [
      E({ place: 'Farming', title: 'Calcium carbonate lime', text: 'A farmer spreads 500 g of agricultural lime (CaCO₃, M = 100 g/mol) on a test plot.', scene: { bg: 'field', items: [['person', 0.35, 0.78, 1, { shirt: '#16a34a', arm: 1.4 }], ['box', 0.55, 0.62, 0.12, 0.14, '#f8fafc', 'lime'], ['sun', 0.88, 0.15], ['pill', 0.5, 0.15, 'CaCO₃ · 500 g']] }, given: [['Mass', '500 g'], ['Molar mass', '100 g/mol']], formula: 'n = 500 ÷ 100', label: 'Moles of lime', answer: 5, unit: 'mol', steps: ['n = m ÷ M', '= 500 ÷ 100', '= 5 mol'] }),
      E({ place: 'Bakery', title: 'Glucose in a recipe', text: 'A recipe uses 90 g of glucose (C₆H₁₂O₆, M = 180 g/mol).', scene: { bg: 'room', items: [['box', 0.25, 0.55, 0.2, 0.2, '#fde68a', 'glucose'], ['person', 0.72, 0.78, 1, { shirt: '#f8fafc', arm: 1.6 }], ['pill', 0.5, 0.15, '90 g · M = 180 g/mol']] }, given: [['Mass', '90 g'], ['Molar mass', '180 g/mol']], formula: 'n = 90 ÷ 180', label: 'Moles of glucose', answer: 0.5, unit: 'mol', steps: ['n = m ÷ M', '= 90 ÷ 180', '= 0.5 mol (3.01 × 10²³ molecules)'] }),
    ],
  };

  /* ================= S3 ================= */
  L.ohm = {
    words: 'Current = voltage ÷ resistance. Power = voltage × current.',
    analogy: 'Think of water in a pipe: voltage is the push from the tank, resistance is how narrow the pipe is, and current is how much water flows.',
    why: 'These two rules let us choose batteries, wires, fuses and bulbs safely, and work out how much energy appliances use.',
    used: [['Georg Ohm’s law', 'In 1827 Georg Ohm published experiments showing that current is proportional to voltage for a given wire.'], ['Fuses and circuit breakers', 'Electricians pick a fuse rating from I = P ÷ V so it cuts the power before wires overheat.'], ['Solar home systems', 'Off-grid solar kits are sized with P = VI so the battery can run lights and phone charging through the night.']],
    steps: ['Identify V, I, R or P in the question.', 'Use I = V ÷ R, or V = IR, or R = V ÷ I.', 'For power use P = VI (or P = I²R, P = V²/R).', 'Check the units: volts, amps, ohms, watts.'],
    mistakes: ['Multiplying V × R to get current.', 'Mixing milliamps and amps (500 mA = 0.5 A).'],
    ex: [
      E({ place: 'Home', title: 'Choosing a fuse for a kettle', text: 'A 2 300 W electric kettle runs on 230 V mains. What current does it draw?', scene: { bg: 'room', items: [['box', 0.25, 0.48, 0.18, 0.3, '#93c5fd', 'kettle'], ['box', 0.65, 0.35, 0.12, 0.18, '#ffffff', '230 V'], ['line', 0.43, 0.6, 0.65, 0.45, '#1f2937', 2], ['pill', 0.5, 0.15, '2 300 W kettle']] }, given: [['Power', '2 300 W'], ['Voltage', '230 V']], formula: 'I = 2 300 ÷ 230', label: 'Current', answer: 10, unit: 'A', steps: ['P = VI, so I = P ÷ V', '= 2 300 ÷ 230', '= 10 A → use a 13 A fuse'] }),
      E({ place: 'Electronics club', title: 'Resistor for an LED', text: 'A 9 V battery must push 0.03 A through a resistor. What resistance is needed?', scene: { bg: 'lab', items: [['box', 0.2, 0.5, 0.14, 0.2, '#111827', '9 V', { fg: '#facc15' }], ['line', 0.34, 0.55, 0.7, 0.55, '#1f2937', 2], ['bulb', 0.72, 0.48, 9], ['pill', 0.5, 0.15, '9 V · 0.03 A']] }, given: [['Voltage', '9 V'], ['Current', '0.03 A']], formula: 'R = 9 ÷ 0.03', label: 'Resistance', answer: 300, unit: 'Ω', steps: ['R = V ÷ I', '= 9 ÷ 0.03', '= 300 Ω'] }),
    ],
  };
  L.momentum = {
    words: 'Total (mass × velocity) before a collision = total (mass × velocity) after.',
    analogy: 'Push off from a friend while both standing on skates: you both glide apart. Your momenta are equal and opposite, so the total stays zero.',
    why: 'Momentum predicts what happens in crashes, explosions and launches, and explains how seatbelts, helmets and rockets work.',
    used: [['Newton’s laws of motion', 'Isaac Newton set out the laws behind momentum in his Principia in 1687.'], ['Rockets in space', 'Rockets push hot gas backwards, and the gas pushes the rocket forwards with equal momentum. This works even in empty space.'], ['Crash testing and airbags', 'Car makers use momentum to design crumple zones and airbags that make collisions last longer and reduce the force on passengers.']],
    steps: ['Choose a positive direction.', 'Work out m × v for each object before, using negative velocities for the other direction.', 'Add them for the total before.', 'Set equal to the total after and solve.'],
    mistakes: ['Forgetting negative signs for objects moving the other way.', 'Thinking kinetic energy is always conserved: in sticking collisions some turns into heat and sound.'],
    ex: [
      E({ place: 'Football', title: 'A goalkeeper catches a ball', text: 'A 70 kg goalkeeper standing still catches a 0.5 kg ball moving at 20 m/s and slides backwards.', scene: { bg: 'out', ground: '#4c9a3c', items: [['person', 0.65, 0.8, 1, { shirt: '#facc15', arm: -2.2, arm2: -2 }], ['ball', 0.35, 0.55, { move: 0.08 }], ['arrow', 0.2, 0.5, 0.32, 0.5, '#dc2626'], ['pill', 0.5, 0.15, '0.5 kg at 20 m/s → 70 kg keeper']] }, given: [['Ball', '0.5 kg at 20 m/s'], ['Goalkeeper', '70 kg at rest']], formula: 'v = 0.5 × 20 ÷ (70 + 0.5)', label: 'Sliding speed', answer: 10 / 70.5, unit: 'm/s', steps: ['0.5 × 20 + 70 × 0 = 70.5 v', 'v = 10 ÷ 70.5', '= 0.142 m/s'] }),
      E({ place: 'Hunting and sport', title: 'Recoil of a toy cannon', text: 'A 2 kg toy cannon at rest fires a 0.05 kg ball forwards at 40 m/s. How fast does the cannon recoil?', scene: { bg: 'out', items: [['box', 0.3, 0.62, 0.18, 0.1, '#374151', 'cannon'], ['ball', 0.6, 0.58, { move: 0.1 }], ['arrow', 0.3, 0.8, 0.18, 0.8, '#2563eb'], ['pill', 0.5, 0.15, 'total momentum stays 0']] }, given: [['Cannon', '2 kg'], ['Ball', '0.05 kg at 40 m/s'], ['Before', 'both at rest']], formula: '0 = 0.05 × 40 + 2 × v', label: 'Recoil speed', answer: 1, unit: 'm/s', steps: ['0 = 0.05 × 40 + 2v', '2v = −2', 'v = −1 m/s (1 m/s backwards)'] }),
    ],
  };
  L.heat = {
    words: 'Heat needed = mass × how hard it is to warm (specific heat capacity) × temperature rise.',
    analogy: 'A sand beach gets hot in the sun quickly, but the lake next to it stays cool. Water needs much more heat to warm up by each degree.',
    why: 'This formula tells us how much fuel or electricity is needed to heat food and water, and how engines and buildings keep cool.',
    used: [['Joseph Black’s experiments', 'In the 1760s Joseph Black showed that different materials need different amounts of heat for the same temperature rise.'], ['Solar water heaters', 'Installers size solar water heaters with Q = mcΔT so a family gets enough hot water each day.'], ['Engine cooling', 'Car and moto engines use water-based coolant because water’s large specific heat capacity soaks up lots of heat.']],
    steps: ['Find the mass m in kg.', 'Look up c for the material (water 4 200 J/(kg·°C)).', 'Find the temperature rise ΔT = final − start.', 'Multiply m × c × ΔT to get joules.'],
    mistakes: ['Using the final temperature instead of the rise.', 'Using grams instead of kilograms.'],
    ex: [
      E({ place: 'School kitchen', title: 'Cooking porridge for a class', text: 'Cooks heat 10 kg of water from 20 °C to 100 °C to make porridge.', scene: { bg: 'room', items: [['box', 0.3, 0.42, 0.3, 0.3, '#9ca3af', 'pot'], ['flame', 0.45, 0.78], ['person', 0.78, 0.78, 1, { shirt: '#f8fafc', arm: 1.8 }], ['pill', 0.45, 0.15, '10 kg water · 20 → 100 °C']] }, given: [['Mass', '10 kg'], ['c of water', '4 200 J/(kg·°C)'], ['Temperature rise', '80 °C']], formula: 'Q = 10 × 4 200 × 80', label: 'Heat needed', answer: 3360, unit: 'kJ', steps: ['Q = mcΔT', '= 10 × 4 200 × 80 = 3 360 000 J', '= 3 360 kJ'] }),
      E({ place: 'Sunny rooftops', title: 'A solar water heater', text: 'A rooftop solar heater warms 100 kg of water from 18 °C to 58 °C in a day.', scene: { bg: 'out', items: [['sun', 0.12, 0.15], ['house', 0.6, 0.78, 1.6], ['box', 0.48, 0.32, 0.22, 0.08, '#1e3a8a', 'panel', { fg: '#ffffff' }], ['pill', 0.65, 0.12, '100 kg · 18 → 58 °C']] }, given: [['Mass', '100 kg'], ['c of water', '4 200 J/(kg·°C)'], ['Temperature rise', '40 °C']], formula: 'Q = 100 × 4 200 × 40', label: 'Heat from the sun', answer: 16800, unit: 'kJ', steps: ['Q = mcΔT', '= 100 × 4 200 × 40 = 16 800 000 J', '= 16 800 kJ (about 4.7 kWh)'] }),
    ],
  };
  L.transformer = {
    words: 'Output voltage ÷ input voltage = output turns ÷ input turns.',
    analogy: 'A transformer is like the gears on a bicycle: changing the number of teeth changes your pedalling speed; changing the number of coil turns changes the voltage.',
    why: 'Transformers make it possible to send electricity over long distances with little waste, then make it safe for homes and phone chargers.',
    used: [['Faraday’s induction', 'In 1831 Michael Faraday showed that a changing magnetic field makes electricity flow in a coil, the effect transformers use.'], ['The first AC power systems', 'From the 1890s, alternating current with transformers, championed by George Westinghouse and Nikola Tesla, carried power from Niagara Falls to distant cities.'], ['The national grid', 'Power stations step voltage up to very high values for transmission lines, and substations near towns step it back down.']],
    steps: ['Write Vp, Np and Ns.', 'Vs = Vp × Ns ÷ Np.', 'More secondary turns → step-up; fewer → step-down.', 'Remember that it only works with a.c.'],
    mistakes: ['Flipping the ratio (Np over Ns).', 'Thinking a step-up transformer creates energy: the current goes down.'],
    ex: [
      E({ place: 'Power station', title: 'Stepping up for transmission', text: 'A generator gives 11 000 V. A transformer has 500 primary turns and 10 000 secondary turns.', scene: { bg: 'out', items: [['box', 0.08, 0.5, 0.22, 0.24, '#9ca3af', 'station'], ['line', 0.4, 0.74, 0.4, 0.2, '#94a3b8', 4], ['line', 0.75, 0.74, 0.75, 0.2, '#94a3b8', 4], ['line', 0.3, 0.22, 0.95, 0.22, '#1f2937', 2], ['pill', 0.6, 0.1, '11 000 V · 500 → 10 000 turns']] }, given: [['Input voltage', '11 000 V'], ['Primary turns', '500'], ['Secondary turns', '10 000']], formula: 'Vs = 11 000 × 10 000 ÷ 500', label: 'Transmission voltage', answer: 220000, unit: 'V', steps: ['Vs = Vp × Ns ÷ Np', '= 11 000 × 20', '= 220 000 V (220 kV)'] }),
      E({ place: 'Doorbell', title: 'A doorbell transformer', text: 'A doorbell runs on 12 V. Its transformer takes 240 V mains and has 1 200 primary turns.', scene: { bg: 'out', items: [['house', 0.5, 0.82, 2], ['box', 0.58, 0.48, 0.05, 0.08, '#facc15'], ['person', 0.82, 0.82, 1, { shirt: '#7c3aed', arm: 2 }], ['pill', 0.5, 0.12, '240 V → 12 V · Np = 1 200']] }, given: [['Input', '240 V'], ['Output', '12 V'], ['Primary turns', '1 200']], formula: 'Ns = 1 200 × 12 ÷ 240', label: 'Secondary turns', answer: 60, unit: 'turns', steps: ['Ns ÷ Np = Vs ÷ Vp', 'Ns = 1 200 × 12 ÷ 240', '= 60 turns'] }),
    ],
  };
  L['reaction-rate'] = {
    words: 'Rate = how much product forms ÷ how long it takes.',
    analogy: 'At a busy market gate, people pass through faster when more of them arrive, when they move quickly and when more gates are open. Reacting particles behave the same way.',
    why: 'Controlling reaction speed keeps food fresh, makes medicines and fertiliser efficiently, and keeps factories safe.',
    used: [['The Haber process', 'Fritz Haber found how to make ammonia for fertiliser fast enough to be useful, using pressure, heat and a catalyst. He won the 1918 Nobel Prize in Chemistry.'], ['Catalytic converters', 'Cars carry catalytic converters that speed up the reactions turning poisonous exhaust gases into less harmful ones.'], ['Cold chains for food', 'Refrigerated trucks and coolers slow spoiling reactions so fish, milk and vegetables reach markets fresh.']],
    steps: ['Measure product made (gas volume, mass lost) or reactant used.', 'Record the time taken.', 'Divide amount by time.', 'Compare rates at different temperatures, concentrations or particle sizes.'],
    mistakes: ['Dividing time by amount.', 'Thinking a faster reaction makes more product: it only makes it sooner.'],
    ex: [
      E({ place: 'Kitchen', title: 'Antacid tablet fizzing', text: 'An antacid tablet in water gives off 45 cm³ of gas in 15 s.', scene: { bg: 'room', items: [['box', 0.3, 0.42, 0.16, 0.34, 'rgba(191,219,254,.8)', 'glass'], ['circle', 0.38, 0.72, 6, '#f8fafc'], ['person', 0.75, 0.78, 1, { shirt: '#dc2626', arm: 1.5 }], ['pill', 0.5, 0.15, '45 cm³ in 15 s']] }, given: [['Gas made', '45 cm³'], ['Time', '15 s']], formula: 'rate = 45 ÷ 15', label: 'Average rate', answer: 3, unit: 'cm³/s', steps: ['rate = amount ÷ time', '= 45 ÷ 15', '= 3 cm³/s'] }),
      E({ place: 'Bakery', title: 'Dough rising', text: 'Yeast makes bread dough grow by 600 cm³ in 40 minutes.', scene: { bg: 'room', items: [['box', 0.25, 0.48, 0.3, 0.24, '#fde68a', 'dough'], ['person', 0.75, 0.78, 1, { shirt: '#f8fafc', arm: 1.7 }], ['pill', 0.45, 0.15, '+600 cm³ in 40 min']] }, given: [['Volume increase', '600 cm³'], ['Time', '40 min']], formula: 'rate = 600 ÷ 40', label: 'Average rate', answer: 15, unit: 'cm³/min', steps: ['rate = amount ÷ time', '= 600 ÷ 40', '= 15 cm³ per minute'] }),
    ],
  };
  L.trigonometry = {
    words: 'In a right-angled triangle, each side ratio depends only on the angle: sin = opposite ÷ hypotenuse, cos = adjacent ÷ hypotenuse, tan = opposite ÷ adjacent.',
    analogy: 'A ramp at the same angle always rises the same height for each metre you walk along the ground, whether the ramp is short or long. That fixed ratio is tan of the angle.',
    why: 'Trigonometry measures heights and distances you cannot reach directly: mountains, buildings, roofs, satellites and the paths of planes.',
    used: [['Measuring Mount Everest', 'The Great Trigonometrical Survey of India used angle measurements from far away to calculate the height of Everest in the 1850s.'], ['Surveying and maps', 'Surveyors measure angles between hills and landmarks and use trigonometry to draw accurate maps and plan roads.'], ['Roof building', 'Carpenters use the roof angle and half the building width to cut rafters to the right length.']],
    steps: ['Label the sides opposite, adjacent (next to the angle) and hypotenuse.', 'Pick SOH, CAH or TOA based on what you know and need.', 'Rearrange to find the unknown side.', 'Use a calculator in degree mode.'],
    mistakes: ['Labelling the sides from the wrong angle.', 'Calculator in radians instead of degrees.'],
    ex: [
      E({ place: 'Construction', title: 'A wheelchair ramp', text: 'A ramp rises at 5° and must reach a doorway 0.5 m high. How long is the sloping ramp?', scene: { bg: 'out', items: [['house', 0.8, 0.74, 1.4], ['line', 0.15, 0.74, 0.68, 0.64, '#6b7280', 5], ['person', 0.4, 0.7, 0.8, { shirt: '#2563eb', move: 0.05 }], ['pill', 0.4, 0.15, 'angle 5° · height 0.5 m']] }, given: [['Angle', '5°'], ['Height (opp)', '0.5 m']], formula: 'hyp = 0.5 ÷ sin 5°', label: 'Ramp length', answer: 0.5 / Math.sin(deg(5)), unit: 'm', steps: ['sin θ = opp ÷ hyp', 'hyp = 0.5 ÷ sin 5° = 0.5 ÷ 0.0872', '= 5.74 m'] }),
      E({ place: 'Hills of Rwanda', title: 'Height of a hill', text: 'From 400 m away along flat ground, the top of a hill is seen at an angle of elevation of 20°.', scene: { bg: 'out', items: [['circle', 0.75, 0.9, 80, '#5aa865'], ['person', 0.12, 0.8, 0.9, { shirt: '#ea580c', arm: 1.9 }], ['line', 0.14, 0.58, 0.75, 0.35, '#dc2626', 1.5, { dash: [5, 4] }], ['pill', 0.45, 0.86, '400 m'], ['pill', 0.25, 0.4, '20°']] }, given: [['Distance (adj)', '400 m'], ['Angle', '20°']], formula: 'h = 400 × tan 20°', label: 'Height of the hill', answer: 400 * Math.tan(deg(20)), unit: 'm', steps: ['tan θ = opp ÷ adj', 'opp = 400 × tan 20° = 400 × 0.364', '= 145.6 m'] }),
    ],
  };

  /* ================= S4 ================= */
  L.projectile = {
    words: 'Range = speed² × sin(2 × angle) ÷ gravity.',
    analogy: 'Throw a ball nearly straight up and it lands near you. Throw it nearly flat and it hits the ground quickly. Somewhere in between, at 45°, it goes furthest.',
    why: 'Anything thrown, kicked, launched or sprayed follows this curve. It helps athletes, engineers, farmers and firefighters aim.',
    used: [['Galileo’s parabola', 'In 1638 Galileo showed that a thrown object follows a parabola, combining steady sideways motion with falling.'], ['Irrigation sprinklers', 'Sprinkler designers choose nozzle speed and angle so the water lands evenly over the whole field.'], ['Sports science', 'Coaches study launch speed and angle in javelin, long jump and football kicks to improve performance.']],
    steps: ['Write the launch speed v and angle θ.', 'Find sin 2θ (double the angle first).', 'Range = v² × sin 2θ ÷ g.', 'Remember that this ignores air resistance.'],
    mistakes: ['Using sin θ instead of sin 2θ.', 'Forgetting to square the speed.'],
    ex: [
      E({ place: 'Farm irrigation', title: 'How far does a sprinkler reach?', text: 'A sprinkler sprays water at 10 m/s at an angle of 30°.', scene: { bg: 'field', items: [['line', 0.2, 0.74, 0.2, 0.62, '#475569', 4], ['rain', 0.55, 0.3], ['tree', 0.9, 0.78, 0.8], ['pill', 0.5, 0.12, '10 m/s at 30°']] }, given: [['Speed', '10 m/s'], ['Angle', '30°'], ['g', '9.81 m/s²']], formula: 'R = 10² × sin 60° ÷ 9.81', label: 'Spray distance', answer: (100 * Math.sin(deg(60))) / 9.81, unit: 'm', steps: ['R = v² sin 2θ ÷ g', '= 100 × 0.866 ÷ 9.81', '= 8.83 m'] }),
      E({ place: 'Fire safety', title: 'Aiming a fire hose', text: 'A fire hose shoots water at 20 m/s at 45°. How far can it reach?', scene: { bg: 'out', items: [['house', 0.8, 0.78, 1.3], ['flame', 0.8, 0.5], ['person', 0.15, 0.8, 1, { shirt: '#dc2626', arm: 1 }], ['pill', 0.45, 0.12, '20 m/s at 45°']] }, given: [['Speed', '20 m/s'], ['Angle', '45°'], ['g', '9.81 m/s²']], formula: 'R = 20² × sin 90° ÷ 9.81', label: 'Reach', answer: 400 / 9.81, unit: 'm', steps: ['R = v² sin 2θ ÷ g', '= 400 × 1 ÷ 9.81', '= 40.8 m'] }),
    ],
  };
  L.waves = {
    words: 'Wave speed = how many waves pass each second × the length of one wave.',
    analogy: 'Watch waves reach the shore: if two arrive every second and each is 3 m long, the wave pattern moves 6 m every second.',
    why: 'Radio, phone signals, Wi-Fi, sound, light and earthquake waves all follow this one rule, so it is key to communication and medicine.',
    used: [['Hertz makes radio waves', 'In 1887 Heinrich Hertz produced and detected radio waves in his laboratory, confirming they travel at the speed of light.'], ['Marconi across the Atlantic', 'In 1901 Guglielmo Marconi sent a radio signal across the Atlantic Ocean, starting long-distance wireless communication.'], ['Ultrasound scans', 'Hospitals use very high-frequency sound (millions of Hz) with tiny wavelengths to see babies and organs safely inside the body.']],
    steps: ['Write the wave speed v and frequency f.', 'Convert MHz or kHz to Hz.', 'λ = v ÷ f (or v = fλ, f = v ÷ λ).', 'Check: higher frequency means shorter wavelength.'],
    mistakes: ['Forgetting that 1 MHz = 1 000 000 Hz.', 'Thinking a louder or brighter wave is faster: speed depends on the medium.'],
    ex: [
      E({ place: 'Music', title: 'An umuduri string note', text: 'A sound of 440 Hz travels through air at 343 m/s.', scene: { bg: 'room', items: [['person', 0.25, 0.78, 1.1, { shirt: '#b45309', arm: 1.2 }], ['line', 0.32, 0.5, 0.42, 0.5, '#8b5a2b', 3], ['tower', 0.4, 0.5, '#ffffff00'], ['person', 0.85, 0.78, 1, { shirt: '#2563eb' }], ['pill', 0.6, 0.15, '440 Hz · 343 m/s']] }, given: [['Frequency', '440 Hz'], ['Speed of sound', '343 m/s']], formula: 'λ = 343 ÷ 440', label: 'Wavelength', answer: 343 / 440, unit: 'm', steps: ['λ = v ÷ f', '= 343 ÷ 440', '= 0.78 m'] }),
      E({ place: 'Wi-Fi at school', title: 'Wi-Fi signal wavelength', text: 'A Wi-Fi router sends signals at 2.4 GHz (2.4 × 10⁹ Hz). They travel at 3 × 10⁸ m/s.', scene: { bg: 'room', items: [['box', 0.2, 0.55, 0.14, 0.1, '#111827', 'router', { fg: '#f8fafc' }], ['tower', 0.27, 0.5, '#ffffff00'], ['phone', 0.75, 0.55, 1.2], ['pill', 0.5, 0.15, '2.4 GHz']] }, given: [['Frequency', '2.4 × 10⁹ Hz'], ['Speed', '3 × 10⁸ m/s']], formula: 'λ = 3 × 10⁸ ÷ 2.4 × 10⁹', label: 'Wavelength', answer: 0.125, unit: 'm', steps: ['λ = v ÷ f', '= 3 × 10⁸ ÷ 2.4 × 10⁹', '= 0.125 m (12.5 cm)'] }),
    ],
  };
  L['ideal-gas'] = {
    words: 'Pressure × volume = amount of gas × gas constant × temperature (in kelvin).',
    analogy: 'Pump up a football: more air (n) means harder walls (P). Leave it in the hot sun (T) and it gets harder still. Squeeze it (smaller V) and the pressure rises.',
    why: 'This one law predicts how gases behave in tyres, gas cylinders, weather balloons, lungs and engines, so they can be used safely.',
    used: [['Boyle and Charles', 'Robert Boyle (1662) found pressure and volume are inversely linked; Jacques Charles (1780s) linked volume and temperature. Émile Clapeyron combined them in 1834.'], ['Car airbags', 'An airbag fills in a fraction of a second as a chemical reaction makes a measured number of moles of gas, calculated with PV = nRT.'], ['Weather balloons', 'Weather balloons expand as they rise into lower pressure, and meteorologists use the gas law to predict how big they get before bursting.']],
    steps: ['Convert temperature to kelvin (add 273).', 'Make units match: with V in litres, P comes out in kPa.', 'Rearrange PV = nRT for the unknown.', 'If n and V stay the same: P₁/T₁ = P₂/T₂.'],
    mistakes: ['Using °C instead of kelvin.', 'Mixing litres and m³.'],
    ex: [
      E({ place: 'Kitchen safety', title: 'A gas cylinder in a hot room', text: 'A sealed gas cylinder is at 600 kPa at 27 °C. The room heats up to 47 °C.', scene: { bg: 'room', items: [['box', 0.25, 0.4, 0.14, 0.38, '#2563eb', 'gas'], ['sun', 0.85, 0.2], ['person', 0.65, 0.78, 1, { shirt: '#be123c', arm: 1.2 }], ['pill', 0.5, 0.12, '600 kPa · 27 → 47 °C']] }, given: [['Start pressure', '600 kPa'], ['Start temperature', '300 K'], ['New temperature', '320 K']], formula: 'P₂ = 600 × 320 ÷ 300', label: 'New pressure', answer: 640, unit: 'kPa', steps: ['P₁/T₁ = P₂/T₂ (kelvin)', 'P₂ = 600 × 320 ÷ 300', '= 640 kPa'] }),
      E({ place: 'Football', title: 'Air in a football', text: 'A football holds 0.25 mol of air in 5 L at 300 K. What is the absolute pressure inside?', scene: { bg: 'out', ground: '#4c9a3c', items: [['ball', 0.45, 0.7, { hop: 0.2 }], ['person', 0.25, 0.8, 1, { shirt: '#facc15', arm: 1 }], ['pill', 0.5, 0.12, '0.25 mol · 5 L · 300 K']] }, given: [['n', '0.25 mol'], ['V', '5 L'], ['T', '300 K']], formula: 'P = 0.25 × 8.314 × 300 ÷ 5', label: 'Pressure', answer: (0.25 * 8.314 * 300) / 5, unit: 'kPa', steps: ['P = nRT ÷ V', '= 0.25 × 8.314 × 300 ÷ 5', '= 124.7 kPa'] }),
    ],
  };
  L.quadratic = {
    words: 'For ax² + bx + c = 0, the answers are x = (−b ± √(b² − 4ac)) ÷ 2a.',
    analogy: 'A thrown ball goes up and comes down along a curve. The quadratic formula finds the exact moments the curve crosses ground level.',
    why: 'Curves like this appear in falling objects, bridges, satellite dishes and profit calculations. The formula solves any of them in one step.',
    used: [['Ancient Babylon', 'Clay tablets show Babylonian scribes solving quadratic problems about land areas nearly 4 000 years ago.'], ['The birth of “algebra”', 'Around 820 the Baghdad scholar al-Khwarizmi wrote a book explaining how to solve quadratics. Its title gave us the word “algebra”.'], ['Satellite dishes', 'TV and internet satellite dishes have a parabolic shape, which focuses incoming signals onto the receiver at the focus.']],
    steps: ['Write the equation as ax² + bx + c = 0.', 'Find a, b and c (watch the signs).', 'Work out b² − 4ac first.', 'Put everything into the formula and find both roots.'],
    mistakes: ['Forgetting that −b changes the sign of b.', 'Dividing only part of the top by 2a.'],
    ex: [
      E({ place: 'Garden', title: 'Designing a garden bed', text: 'A rectangular garden bed is 3 m longer than it is wide and has an area of 40 m². So x² + 3x − 40 = 0.', scene: { bg: 'field', items: [['box', 0.2, 0.5, 0.5, 0.25, '#22c55e', 'area 40 m²'], ['person', 0.85, 0.8, 1, { shirt: '#0f766e', arm: 1.4 }], ['pill', 0.45, 0.12, 'width x · length x + 3']] }, given: [['a', '1'], ['b', '3'], ['c', '−40']], formula: 'x = (−3 ± √(9 + 160)) ÷ 2', label: 'Width of the bed', answer: 5, unit: 'm', steps: ['b² − 4ac = 9 + 160 = 169', 'x = (−3 ± 13) ÷ 2', 'x = 5 m (the negative root makes no sense)'] }),
      E({ place: 'Business', title: 'Break-even for a juice stand', text: 'A juice stand’s profit is P = −x² + 12x − 20 (thousand RWF) for x hundred cups. When is profit zero?', scene: { bg: 'out', items: [['box', 0.2, 0.5, 0.28, 0.24, '#fb923c', 'JUICE'], ['person', 0.6, 0.8, 1, { shirt: '#16a34a', wave: true }], ['pill', 0.5, 0.12, 'P = −x² + 12x − 20']] }, given: [['a', '−1'], ['b', '12'], ['c', '−20']], formula: 'x = (−12 ± √(144 − 80)) ÷ (−2)', label: 'Smaller break-even point', answer: 2, unit: 'hundred cups', steps: ['b² − 4ac = 144 − 80 = 64', 'x = (−12 ± 8) ÷ (−2)', 'x = 2 or 10 → profit between 200 and 1 000 cups'] }),
    ],
  };
  L['compound-interest'] = {
    words: 'Final amount = start × (1 + rate per period) raised to the number of periods.',
    analogy: 'A snowball rolling downhill picks up snow, and the bigger it gets, the more snow it picks up each turn. Interest on interest grows the same way.',
    why: 'Compound interest decides how savings, pensions and loans grow over years. Understanding it helps people save early and borrow carefully.',
    used: [['The rule of 72', 'In 1494 the Italian mathematician Luca Pacioli described the “rule of 72” for estimating how long money takes to double.'], ['Pensions and long-term savings', 'Long-term savings schemes, such as Rwanda’s Ejo Heza, rely on compound growth over many years.'], ['Population and inflation', 'Population growth and rising prices (inflation) are also compound processes, calculated with the same formula.']],
    steps: ['Write P, the yearly rate r (as a decimal), n per year and t years.', 'Work out 1 + r/n.', 'Raise it to the power n × t.', 'Multiply by P.'],
    mistakes: ['Using r = 8 instead of 0.08.', 'Multiplying by t instead of using it as a power.'],
    ex: [
      E({ place: 'Long-term savings', title: 'Saving from birth', text: 'Parents save 100 000 RWF at 10 % per year, compounded yearly, for 18 years.', scene: { bg: 'out', items: [['house', 0.75, 0.78, 1.3, { wall: '#e0e7ff', roof: '#1e40af' }], ['person', 0.3, 0.8, 1.1, { shirt: '#be185d' }], ['person', 0.4, 0.8, 0.6, { shirt: '#22c55e' }], ['coins', 0.55, 0.78, 10], ['pill', 0.4, 0.12, '100 000 RWF · 10 % · 18 years']] }, given: [['Deposit', '100 000 RWF'], ['Rate', '10 % per year'], ['Time', '18 years']], formula: 'A = 100 000 × 1.1¹⁸', label: 'Amount at 18', answer: 100000 * Math.pow(1.1, 18), unit: 'RWF', steps: ['A = P(1 + r)^t', '= 100 000 × 5.5599', '= 555 992 RWF'] }),
      E({ place: 'Borrowing', title: 'A loan left unpaid', text: 'A 50 000 RWF debt grows at 3 % per month, compounded monthly, for 12 months.', scene: { bg: 'room', items: [['person', 0.3, 0.78, 1, { shirt: '#6b7280', arm: 1.8 }], ['box', 0.55, 0.4, 0.28, 0.2, '#fee2e2', 'debt grows'], ['pill', 0.5, 0.12, '50 000 RWF · 3 % a month']] }, given: [['Debt', '50 000 RWF'], ['Rate', '3 % per month'], ['Time', '12 months']], formula: 'A = 50 000 × 1.03¹²', label: 'Debt after a year', answer: 50000 * Math.pow(1.03, 12), unit: 'RWF', steps: ['A = P(1 + r)^n', '= 50 000 × 1.4258', '= 71 288 RWF'] }),
    ],
  };

  /* ================= S5 ================= */
  L.pendulum = {
    words: 'Time for one swing = 2π × √(length ÷ gravity).',
    analogy: 'Long swings move slowly and short swings move quickly, however heavy the child sitting on them.',
    why: 'A pendulum keeps very regular time, so it was the heart of accurate clocks for centuries, and it can even measure gravity.',
    used: [['Galileo and the swinging lamp', 'The story goes that around 1583 Galileo timed a swinging lamp in Pisa cathedral with his pulse and found each swing took the same time.'], ['Huygens’ pendulum clock', 'In 1656 Christiaan Huygens built the first pendulum clock, accurate to about a minute a day instead of fifteen.'], ['Foucault’s pendulum', 'In 1851 Léon Foucault hung a long pendulum in Paris. Its swing slowly turned during the day, showing that the Earth rotates.']],
    steps: ['Measure the length L from the pivot to the centre of the bob.', 'Divide L by g.', 'Take the square root.', 'Multiply by 2π (about 6.28).'],
    mistakes: ['Thinking a heavier bob swings faster.', 'Timing half a swing instead of a full there-and-back swing.'],
    ex: [
      E({ place: 'Clock maker', title: 'A seconds pendulum', text: 'A clock pendulum is 0.994 m long. How long is one full swing?', scene: { bg: 'room', items: [['box', 0.4, 0.08, 0.2, 0.7, '#a16207'], ['circle', 0.5, 0.2, 18, '#fef3c7'], ['line', 0.5, 0.32, 0.5, 0.62, '#1f2937', 2], ['circle', 0.5, 0.64, 9, '#facc15'], ['pill', 0.8, 0.15, 'L = 0.994 m']] }, given: [['Length', '0.994 m'], ['g', '9.81 m/s²']], formula: 'T = 2π √(0.994 ÷ 9.81)', label: 'Period', answer: 2 * Math.PI * Math.sqrt(0.994 / 9.81), unit: 's', steps: ['T = 2π √(L ÷ g)', '= 6.2832 × √0.1013', '= 2.00 s (1 s each way)'] }),
      E({ place: 'School lab', title: 'Measuring gravity', text: 'A 1.2 m pendulum takes 2.2 s for one swing. Use g = 4π²L ÷ T² to find gravity.', scene: { bg: 'lab', items: [['line', 0.5, 0.1, 0.62, 0.6, '#1f2937', 2], ['circle', 0.62, 0.62, 10, '#2563eb'], ['person', 0.2, 0.78, 1, { shirt: '#f8fafc', arm: 1.4 }], ['pill', 0.8, 0.15, 'L = 1.2 m · T = 2.2 s']] }, given: [['Length', '1.2 m'], ['Period', '2.2 s']], formula: 'g = 4π² × 1.2 ÷ 2.2²', label: 'Gravity', answer: (4 * Math.PI * Math.PI * 1.2) / (2.2 * 2.2), unit: 'm/s²', steps: ['g = 4π²L ÷ T²', '= 39.48 × 1.2 ÷ 4.84', '= 9.79 m/s²'] }),
    ],
  };
  L.ph = {
    words: 'pH = minus the power of ten of the hydrogen-ion concentration. Each pH step is ten times more or less acidic.',
    analogy: 'The pH scale is like the Richter scale for earthquakes: going down one step means ten times more hydrogen ions.',
    why: 'pH matters for healthy soil and crops, safe drinking water, food preservation and the chemistry of our own blood.',
    used: [['A brewery invents pH', 'In 1909 Søren Sørensen, working at the Carlsberg Laboratory in Copenhagen, introduced the pH scale to control brewing reactions.'], ['Water treatment', 'Water treatment plants check and adjust pH so tap water does not corrode pipes and disinfection works well.'], ['Soil testing for farmers', 'Agronomists test soil pH to decide how much lime acidic soils need for crops such as beans and maize.']],
    steps: ['Find [H⁺] in mol/L.', 'pH = −log₁₀[H⁺].', 'To compare two solutions: ratio = 10^(difference in pH).', 'Below 7 is acidic, 7 neutral, above 7 basic.'],
    mistakes: ['Thinking pH 4 is only a little more acidic than pH 5: it is ten times.', 'Forgetting the minus sign.'],
    ex: [
      E({ place: 'Health', title: 'Stomach acid', text: 'Stomach acid has [H⁺] = 0.01 mol/L.', scene: { bg: 'plain', color: '#fef2f2', items: [['person', 0.3, 0.88, 1.6, { shirt: '#2563eb' }], ['circle', 0.3, 0.66, 9, '#fca5a5'], ['pill', 0.7, 0.3, '[H⁺] = 0.01 mol/L']] }, given: [['[H⁺]', '0.01 = 10⁻² mol/L']], formula: 'pH = −log₁₀(10⁻²)', label: 'pH of stomach acid', answer: 2, unit: '', steps: ['pH = −log₁₀[H⁺]', '= −log₁₀(10⁻²)', '= 2 (strongly acidic)'] }),
      E({ place: 'Coffee farms', title: 'Coffee versus pure water', text: 'Black coffee has pH 5 and pure water has pH 7. How many times more H⁺ is in the coffee?', scene: { bg: 'room', items: [['box', 0.25, 0.5, 0.14, 0.22, '#7c2d12', 'coffee', { fg: '#ffffff' }], ['box', 0.55, 0.5, 0.14, 0.22, '#bfdbfe', 'water'], ['pill', 0.32, 0.38, 'pH 5'], ['pill', 0.62, 0.38, 'pH 7']] }, given: [['Coffee', 'pH 5'], ['Water', 'pH 7']], formula: '10^(7 − 5)', label: 'Times more H⁺', answer: 100, unit: '×', steps: ['difference = 7 − 5 = 2', 'ratio = 10²', '= 100 times'] }),
    ],
  };
  L.bayes = {
    words: 'Chance of the cause given the evidence = (chance of the evidence if the cause is true × how common the cause is) ÷ how common the evidence is overall.',
    analogy: 'A smoke alarm beeps. Is there a fire? It depends on how often alarms beep for burnt toast versus real fires, and how rare real fires are.',
    why: 'Bayes’ theorem shows how to update beliefs with new evidence. It keeps doctors, judges, engineers and AI systems from over-trusting one test result.',
    used: [['Thomas Bayes’ essay', 'Thomas Bayes’ idea was published in 1763, two years after his death, and developed further by Pierre-Simon Laplace.'], ['Breaking the Enigma code', 'During the Second World War, Alan Turing and colleagues used Bayesian reasoning at Bletchley Park to decide which code settings were most likely.'], ['Finding a lost plane', 'Searchers looking for Air France flight 447 in the Atlantic used Bayesian search maps and found the wreckage in 2011.']],
    steps: ['Write the prior: how common the cause is.', 'Write P(evidence | cause) and P(evidence | no cause).', 'Find P(evidence) = both ways of getting the evidence added together.', 'Divide the “true” part by the total.'],
    mistakes: ['Confusing P(positive | sick) with P(sick | positive).', 'Ignoring how rare the condition is (the base rate).'],
    ex: [
      E({ place: 'Email', title: 'Is this message spam?', text: '40 % of messages are spam. The word “prize” appears in 30 % of spam and 2 % of normal messages. A message contains “prize”.', scene: { bg: 'plain', color: '#eef2ff', items: [['phone', 0.3, 0.5, 1.6, { screen: '#fef3c7' }], ['text', 0.3, 0.48, 'PRIZE!', { size: 13, color: '#b91c1c' }], ['pill', 0.7, 0.3, 'spam 40 %'], ['pill', 0.7, 0.55, '“prize”: 30 % vs 2 %']] }, given: [['Spam rate', '40 %'], ['“prize” in spam', '30 %'], ['“prize” in normal mail', '2 %']], formula: '0.12 ÷ (0.12 + 0.012)', label: 'Chance it is spam', answer: (100 * 0.12) / 0.132, unit: '%', steps: ['spam and “prize” = 0.4 × 0.3 = 0.12', 'normal and “prize” = 0.6 × 0.02 = 0.012', 'P = 0.12 ÷ 0.132 = 90.9 %'] }),
      E({ place: 'Factory quality check', title: 'A faulty phone charger', text: '5 % of chargers from a factory are faulty. A test catches 90 % of faulty ones but also rejects 10 % of good ones. A charger is rejected.', scene: { bg: 'room', items: [['box', 0.15, 0.6, 0.6, 0.06, '#475569'], ['box', 0.25, 0.5, 0.06, 0.1, '#111827'], ['box', 0.4, 0.5, 0.06, 0.1, '#111827'], ['box', 0.55, 0.5, 0.06, 0.1, '#dc2626'], ['person', 0.85, 0.78, 1, { shirt: '#f8fafc', arm: 1.6 }], ['pill', 0.45, 0.15, 'faulty 5 % · test 90 % / 10 %']] }, given: [['Faulty rate', '5 %'], ['Catches faulty', '90 %'], ['Rejects good', '10 %']], formula: '0.045 ÷ (0.045 + 0.095)', label: 'Chance it is really faulty', answer: (100 * 0.045) / 0.14, unit: '%', steps: ['faulty and rejected = 0.05 × 0.9 = 0.045', 'good and rejected = 0.95 × 0.1 = 0.095', 'P = 0.045 ÷ 0.14 = 32.1 %'] }),
    ],
  };
  L.regression = {
    words: 'The best straight line through data is the one that makes the squared gaps between the points and the line as small as possible.',
    analogy: 'Stretch a rubber band so it lies as close as possible to a row of scattered pins. The best-fit line is that rubber band, found with arithmetic.',
    why: 'Best-fit lines turn messy real data into a simple rule for predicting: harvests from rainfall, sales from advertising, growth from age.',
    used: [['Finding the lost asteroid Ceres', 'In 1801 the asteroid Ceres vanished behind the Sun. Carl Friedrich Gauss used least squares on a few observations to predict where it would reappear, and astronomers found it.'], ['Legendre publishes the method', 'Adrien-Marie Legendre published the method of least squares in 1805. It soon became the standard way to fit data.'], ['Forecasting and planning', 'Governments, farmers and businesses use regression to forecast crop yields, electricity demand and sales.']],
    steps: ['Plot the data points.', 'Find the slope m and intercept b of the best-fit line.', 'Write ŷ = mx + b.', 'Use it to predict, but only within the range of the data.'],
    mistakes: ['Predicting far outside the data range.', 'Assuming that a good fit proves one thing causes the other.'],
    ex: [
      E({ place: 'School results', title: 'Study time and test scores', text: 'From class data, a best-fit line is score = 6 × hours + 40. Predict the score for 7 hours of study.', scene: { bg: 'room', items: [['person', 0.2, 0.78, 1, { shirt: '#2563eb', arm: 1.3 }], ['box', 0.4, 0.2, 0.5, 0.5, '#ffffff'], ['line', 0.42, 0.66, 0.88, 0.25, '#2563eb', 3], ['circle', 0.5, 0.58, 4, '#1f2937'], ['circle', 0.62, 0.5, 4, '#1f2937'], ['circle', 0.75, 0.38, 4, '#1f2937'], ['pill', 0.65, 0.12, 'ŷ = 6x + 40']] }, given: [['Line', 'ŷ = 6x + 40'], ['Study hours x', '7']], formula: 'ŷ = 6 × 7 + 40', label: 'Predicted score', answer: 82, unit: '%', steps: ['ŷ = mx + b', '= 6 × 7 + 40', '= 82 %'] }),
      E({ place: 'Electricity company', title: 'Forecasting demand', text: 'Monthly electricity use in a town follows ŷ = 120x + 2 400 (MWh), where x is the month number. Predict month 10.', scene: { bg: 'out', items: [['house', 0.2, 0.78], ['house', 0.35, 0.78, 0.9], ['house', 0.5, 0.78, 1.1], ['line', 0.7, 0.74, 0.7, 0.2, '#94a3b8', 4], ['bulb', 0.2, 0.45, 6], ['pill', 0.65, 0.12, 'ŷ = 120x + 2 400']] }, given: [['Line', 'ŷ = 120x + 2 400'], ['Month x', '10']], formula: 'ŷ = 120 × 10 + 2 400', label: 'Predicted use', answer: 3600, unit: 'MWh', steps: ['ŷ = mx + b', '= 1 200 + 2 400', '= 3 600 MWh'] }),
    ],
  };
  L.derivative = {
    words: 'The derivative is the exact slope of a curve at one point: how fast the output changes as the input changes.',
    analogy: 'Average speed for a whole trip is one number, but your speedometer shows your speed right now. The derivative is the speedometer of any changing quantity.',
    why: 'Derivatives describe rates of change: speed, growth, cooling, spread of disease, and they find the best (highest or lowest) values in design and business.',
    used: [['Newton and Leibniz', 'In the late 1600s Isaac Newton and Gottfried Leibniz independently invented calculus, the mathematics of change.'], ['Planetary motion', 'Newton used derivatives to explain how planets move under gravity, matching Kepler’s observations.'], ['Engineering and economics', 'Engineers find the strongest, lightest designs and businesses find the price with the most profit by setting a derivative equal to zero.']],
    steps: ['Write the function f(x).', 'Use the power rule: the derivative of axⁿ is n·a·xⁿ⁻¹.', 'Put in the x-value you need.', 'The answer is the slope (rate of change) at that point.'],
    mistakes: ['Forgetting to reduce the power by one.', 'Confusing the value f(x) with the slope f′(x).'],
    ex: [
      E({ place: 'Football', title: 'Speed of a falling ball', text: 'A ball dropped from a building has fallen s = 5t² metres after t seconds. How fast is it falling at t = 3 s?', scene: { bg: 'out', items: [['box', 0.2, 0.1, 0.18, 0.64, '#e5e7eb'], ['ball', 0.45, 0.4, { hop: 0.15 }], ['pill', 0.7, 0.15, 's = 5t²']] }, given: [['Distance', 's = 5t²'], ['Time', 't = 3 s']], formula: 's′(t) = 10t = 10 × 3', label: 'Falling speed', answer: 30, unit: 'm/s', steps: ['s′(t) = 2 × 5 × t = 10t', 's′(3) = 10 × 3', '= 30 m/s'] }),
      E({ place: 'Business', title: 'Best price for a product', text: 'Profit is P = −2x² + 40x (thousand RWF) at price x hundred RWF. Profit is greatest where P′ = 0.', scene: { bg: 'out', items: [['house', 0.25, 0.78, 1.2, { wall: '#fde68a' }], ['person', 0.5, 0.8, 1, { shirt: '#7c3aed', wave: true }], ['pill', 0.65, 0.15, 'P = −2x² + 40x']] }, given: [['Profit', 'P = −2x² + 40x'], ['Best when', 'P′(x) = 0']], formula: 'P′ = −4x + 40 = 0', label: 'Best price x', answer: 10, unit: 'hundred RWF', steps: ['P′(x) = −4x + 40', '−4x + 40 = 0', 'x = 10 → price 1 000 RWF'] }),
    ],
  };

  /* ================= S6 ================= */
  L.photoelectric = {
    words: 'Energy of the fastest electron = energy of one photon − energy needed to escape the metal.',
    analogy: 'To get over a wall you need one big jump, not many small hops. Electrons need one photon with enough energy; many weak photons do not help.',
    why: 'This effect proved that light comes in packets (photons). It opened the door to quantum physics, light sensors and digital cameras.',
    used: [['Einstein’s Nobel Prize', 'Albert Einstein explained the effect in 1905 using light quanta, and won the 1921 Nobel Prize in Physics for it.'], ['Millikan’s test', 'Robert Millikan set out to disprove Einstein but in 1916 his careful measurements confirmed the equation instead.'], ['Light sensors and cameras', 'Automatic street lights, light meters and camera sensors turn light into electrical signals using closely related effects.']],
    steps: ['Find the photon energy: E (eV) = 1240 ÷ λ (nm).', 'Look up the metal’s work function φ.', 'KE_max = E − φ.', 'If E is less than φ, no electrons are released.'],
    mistakes: ['Thinking brighter light gives faster electrons: it gives more electrons.', 'Mixing joules and electronvolts.'],
    ex: [
      E({ place: 'Solar and sensors', title: 'Ultraviolet on zinc', text: 'Ultraviolet light of 200 nm shines on zinc (work function 4.3 eV).', scene: { bg: 'lab', items: [['box', 0.6, 0.35, 0.05, 0.4, '#9ca3af'], ['circle', 0.15, 0.25, 12, '#8b5cf6'], ['line', 0.2, 0.28, 0.58, 0.45, '#8b5cf6', 2, { dash: [4, 3] }], ['pill', 0.4, 0.88, '200 nm · φ = 4.3 eV']] }, given: [['Wavelength', '200 nm'], ['Photon energy', '1240 ÷ 200 = 6.2 eV'], ['Work function', '4.3 eV']], formula: 'KE = 6.2 − 4.3', label: 'Electron energy', answer: 1.9, unit: 'eV', steps: ['E = 1240 ÷ 200 = 6.2 eV', 'KE = 6.2 − 4.3', '= 1.9 eV'] }),
      E({ place: 'Physics lab', title: 'The cut-off wavelength for sodium', text: 'Sodium has a work function of 2.28 eV. What is the longest wavelength that can free electrons?', scene: { bg: 'lab', items: [['box', 0.6, 0.35, 0.05, 0.4, '#d1d5db'], ['circle', 0.15, 0.25, 12, '#22c55e'], ['line', 0.2, 0.28, 0.58, 0.45, '#22c55e', 2, { dash: [4, 3] }], ['pill', 0.4, 0.88, 'φ = 2.28 eV']] }, given: [['Work function', '2.28 eV'], ['Rule', 'E = 1240 ÷ λ']], formula: 'λ = 1240 ÷ 2.28', label: 'Cut-off wavelength', answer: 1240 / 2.28, unit: 'nm', steps: ['At cut-off, E = φ', 'λ = 1240 ÷ 2.28', '= 544 nm (green light)'] }),
    ],
  };
  L['half-life'] = {
    words: 'Amount left = starting amount × ½ for every half-life that has passed.',
    analogy: 'Share a cake by giving away half of what is left every hour. After 1 hour you have half, after 2 hours a quarter, after 3 hours an eighth.',
    why: 'Half-life lets scientists date ancient objects, plan safe medical doses and decide how long nuclear waste must be stored.',
    used: [['Radiocarbon dating', 'Willard Libby developed radiocarbon dating in the late 1940s and received the 1960 Nobel Prize in Chemistry.'], ['Dating the Dead Sea Scrolls', 'Radiocarbon tests helped date the Dead Sea Scrolls to roughly 2 000 years ago.'], ['Nuclear medicine', 'Doctors choose isotopes with short half-lives, such as technetium-99m (about 6 hours), so scans work quickly and the radioactivity soon fades.']],
    steps: ['Find how many half-lives have passed: time ÷ half-life.', 'Multiply the starting amount by ½ that many times.', 'Or work backwards: count halvings to find the age.', 'Keep the time units the same.'],
    mistakes: ['Subtracting half of the original each time instead of half of what is left.', 'Thinking it ever reaches exactly zero.'],
    ex: [
      E({ place: 'Hospital', title: 'A medical scan isotope', text: 'A patient receives 80 mg of an isotope with a 6-hour half-life. How much remains after 24 hours?', scene: { bg: 'room', items: [['house', 0.25, 0.78, 1.3, { wall: '#ffffff', roof: '#0f766e' }], ['person', 0.6, 0.78, 1, { shirt: '#93c5fd' }], ['pill', 0.65, 0.12, '80 mg · half-life 6 h']] }, given: [['Start', '80 mg'], ['Half-life', '6 h'], ['Time', '24 h = 4 half-lives']], formula: '80 × (½)⁴', label: 'Amount left', answer: 5, unit: 'mg', steps: ['24 ÷ 6 = 4 half-lives', '80 → 40 → 20 → 10 → 5', '= 5 mg'] }),
      E({ place: 'Archaeology', title: 'Dating an ancient bone', text: 'A bone has 12.5 % of its original carbon-14 (half-life 5 730 years).', scene: { bg: 'field', items: [['person', 0.3, 0.78, 1, { shirt: '#a16207', arm: 1.6 }], ['box', 0.5, 0.7, 0.18, 0.05, '#f5f5f4'], ['pill', 0.6, 0.12, '12.5 % left']] }, given: [['Remaining', '12.5 %'], ['Half-life', '5 730 years']], formula: '3 × 5 730', label: 'Age of the bone', answer: 17190, unit: 'years', steps: ['100 % → 50 % → 25 % → 12.5 % = 3 half-lives', 'age = 3 × 5 730', '= 17 190 years'] }),
    ],
  };
  L.arrhenius = {
    words: 'Reaction speed = collision factor × e^(−energy barrier ÷ (gas constant × temperature)).',
    analogy: 'Imagine balls rolling over a hill. On a warm day more balls roll fast enough to get over. A small rise in temperature means many more make it.',
    why: 'This equation explains why heat speeds up spoiling, cooking and chemical production, and why catalysts and fridges matter.',
    used: [['Svante Arrhenius', 'In 1889 the Swedish chemist Svante Arrhenius proposed this equation to explain how temperature changes reaction rates.'], ['Vaccine cold chains', 'Vaccines break down faster when warm. Health services keep them cold from factory to clinic so they stay effective.'], ['Shelf-life testing', 'Food and medicine makers store products at higher temperatures for a short time and use the Arrhenius equation to predict how long they will last on a shop shelf.']],
    steps: ['Convert temperatures to kelvin.', 'Convert Eₐ from kJ/mol to J/mol.', 'For two temperatures: ratio = e^[(Eₐ/R)(1/T₁ − 1/T₂)].', 'Interpret: a ratio of 3 means three times faster.'],
    mistakes: ['Using °C in the exponent.', 'Forgetting to change kJ to J.'],
    ex: [
      E({ place: 'Health centre', title: 'A vaccine left out of the fridge', text: 'A vaccine breakdown reaction has Eₐ = 80 kJ/mol (illustrative). How much faster does it run at 25 °C than at 5 °C?', scene: { bg: 'room', items: [['box', 0.15, 0.35, 0.2, 0.43, '#e0f2fe', 'fridge'], ['box', 0.55, 0.6, 0.08, 0.12, '#bfdbfe', 'vial'], ['sun', 0.85, 0.2], ['pill', 0.5, 0.12, '5 °C → 25 °C · Eₐ 80 kJ/mol']] }, given: [['Eₐ', '80 kJ/mol'], ['Cold', '278 K'], ['Warm', '298 K']], formula: 'e^[(80 000/8.314)(1/278 − 1/298)]', label: 'Times faster', answer: Math.exp((80000 / 8.314) * (1 / 278 - 1 / 298)), unit: '×', steps: ['exponent = 9 622 × (0.003597 − 0.003356)', '= 2.32', 'ratio = e^2.32 ≈ 10.2 times faster'] }),
      E({ place: 'Cooking', title: 'Cooking beans faster', text: 'Softening beans has Eₐ = 60 kJ/mol (illustrative). How much faster at 120 °C in a pressure cooker than at 100 °C?', scene: { bg: 'room', items: [['box', 0.3, 0.42, 0.26, 0.3, '#6b7280', 'pressure cooker', { fg: '#ffffff' }], ['flame', 0.43, 0.78], ['pill', 0.5, 0.12, '100 °C → 120 °C']] }, given: [['Eₐ', '60 kJ/mol'], ['Open pot', '373 K'], ['Pressure cooker', '393 K']], formula: 'e^[(60 000/8.314)(1/373 − 1/393)]', label: 'Times faster', answer: Math.exp((60000 / 8.314) * (1 / 373 - 1 / 393)), unit: '×', steps: ['exponent = 7 217 × (0.002681 − 0.002545)', '= 0.985', 'ratio = e^0.985 ≈ 2.7 times faster'] }),
    ],
  };
  L['gradient-descent'] = {
    words: 'New guess = old guess − step size × slope of the error.',
    analogy: 'Lost on a foggy hill at night, you feel the ground with your foot and always step downhill. Step by step, you reach the bottom of the valley.',
    why: 'Gradient descent is how almost every modern AI model learns, adjusting millions of numbers a little at a time to make fewer mistakes.',
    used: [['Cauchy’s method', 'The French mathematician Augustin-Louis Cauchy described the method of steepest descent in 1847.'], ['Training neural networks', 'In 1986 Rumelhart, Hinton and Williams showed how to compute the slopes in many-layer networks (backpropagation), making large-scale learning practical.'], ['AI in agriculture and health', 'Apps that spot crop disease from leaf photos, translate languages or read medical scans are trained with gradient descent.']],
    steps: ['Start with a guess θ.', 'Measure the slope of the error at θ.', 'Move against the slope: θ_new = θ − α × slope.', 'Repeat until the error stops falling.'],
    mistakes: ['Choosing a step size α that is too large, so the guesses jump around or blow up.', 'Moving with the slope instead of against it.'],
    ex: [
      E({ place: 'Phone keyboards', title: 'Learning to predict your next word', text: 'A keyboard model has one weight θ = 8. The slope of its error is 2(θ − 3). With α = 0.25, what is the next θ?', scene: { bg: 'plain', color: '#eef2ff', items: [['phone', 0.25, 0.5, 1.6, { screen: '#f8fafc' }], ['text', 0.25, 0.45, 'hello wor…', { size: 11 }], ['pill', 0.68, 0.35, 'θ = 8 · α = 0.25'], ['pill', 0.68, 0.6, 'slope = 2(θ − 3)']] }, given: [['θ', '8'], ['α', '0.25'], ['Slope', '2(8 − 3) = 10']], formula: 'θ = 8 − 0.25 × 10', label: 'Next θ', answer: 5.5, unit: '', steps: ['slope = 2(8 − 3) = 10', 'θ_new = 8 − 0.25 × 10', '= 5.5'] }),
      E({ place: 'Crop disease app', title: 'One step closer', text: 'A model at θ = 0 has error slope 2(θ − 3). With α = 0.1, where is it after one step?', scene: { bg: 'field', items: [['person', 0.25, 0.78, 1, { shirt: '#16a34a', arm: 1.8 }], ['phone', 0.42, 0.45, 1, { screen: '#bbf7d0' }], ['pill', 0.7, 0.15, 'θ = 0 · α = 0.1']] }, given: [['θ', '0'], ['α', '0.1'], ['Slope', '2(0 − 3) = −6']], formula: 'θ = 0 − 0.1 × (−6)', label: 'Next θ', answer: 0.6, unit: '', steps: ['slope = 2(0 − 3) = −6', 'θ_new = 0 − 0.1 × (−6)', '= 0.6 (it moved towards 3)'] }),
    ],
  };
  L.neuron = {
    words: 'Output = squash(weight₁ × input₁ + weight₂ × input₂ + bias), where squash turns any number into a probability between 0 and 1.',
    analogy: 'A judge listens to several witnesses, trusts some more than others (weights), starts with a leaning (bias), and gives a verdict as a confidence level.',
    why: 'Artificial neurons are the building blocks of neural networks, which recognise faces, voices, handwriting and crop diseases.',
    used: [['The first model neuron', 'In 1943 Warren McCulloch and Walter Pitts described a simple mathematical model of a brain cell.'], ['The perceptron', 'In 1958 Frank Rosenblatt built the perceptron, a machine that learned to recognise simple patterns by adjusting its weights.'], ['Everyday predictions', 'The same sigmoid formula (logistic regression) is used for spam filters, credit scoring and medical risk scores.']],
    steps: ['Multiply each input by its weight.', 'Add them up and add the bias: z.', 'Apply σ(z) = 1 ÷ (1 + e^(−z)).', 'If σ(z) is 0.5 or more, predict “yes”.'],
    mistakes: ['Forgetting the bias.', 'Thinking the output is certain: it is a probability.'],
    ex: [
      E({ place: 'Email', title: 'A spam-filter neuron', text: 'A filter uses w₁ = 2 for the number of links, w₂ = 1.5 for “free” appearing (1 or 0), and bias −5. A message has 2 links and contains “free”.', scene: { bg: 'plain', color: '#f5f3ff', items: [['phone', 0.2, 0.5, 1.4, { screen: '#fef3c7' }], ['circle', 0.6, 0.45, 24, '#c4b5fd'], ['text', 0.6, 0.45, 'σ', { size: 18 }], ['line', 0.3, 0.45, 0.55, 0.45, '#7c3aed', 2], ['pill', 0.85, 0.45, 'spam?']] }, given: [['Inputs', '2 links, “free” = 1'], ['Weights', '2 and 1.5'], ['Bias', '−5']], formula: 'σ(2×2 + 1.5×1 − 5)', label: 'Spam probability', answer: 1 / (1 + Math.exp(-0.5)), unit: '', steps: ['z = 4 + 1.5 − 5 = 0.5', 'σ(0.5) = 1 ÷ (1 + e^−0.5)', '= 0.622 → likely spam'] }),
      E({ place: 'Farming advice', title: 'Will it rain tomorrow?', text: 'A neuron uses humidity (0.9) with weight 4 and cloud cover (0.7) with weight 3, bias −5.', scene: { bg: 'out', items: [['cloud', 0.2, 0.2, 1.3], ['cloud', 0.45, 0.25], ['person', 0.75, 0.8, 1, { shirt: '#16a34a', arm: 2.6 }], ['pill', 0.5, 0.6, 'humidity 0.9 · clouds 0.7']] }, given: [['Inputs', '0.9 and 0.7'], ['Weights', '4 and 3'], ['Bias', '−5']], formula: 'σ(4×0.9 + 3×0.7 − 5)', label: 'Chance of rain', answer: 1 / (1 + Math.exp(-0.7)), unit: '', steps: ['z = 3.6 + 2.1 − 5 = 0.7', 'σ(0.7) = 1 ÷ (1 + e^−0.7)', '= 0.668'] }),
    ],
  };
  L.integration = {
    words: 'The integral adds up a quantity that keeps changing: the area under its graph.',
    analogy: 'To find how much water fell in a storm when the rain rate kept changing, add up “rate × a short time” over the whole storm. That sum is an integral.',
    why: 'Integration turns rates into totals: speed into distance, power into energy, flow into volume, and it finds areas and volumes of curved shapes.',
    used: [['Archimedes’ curved areas', 'Over 2 200 years ago Archimedes found the area under a parabola by filling it with ever-smaller triangles, an early form of integration.'], ['The fundamental theorem', 'Newton and Leibniz discovered that integration undoes differentiation, turning hard area problems into simple calculations.'], ['Electricity meters', 'Prepaid electricity meters add up power used over time to count kilowatt-hours, which is an integral of power.']],
    steps: ['Write the rate or curve f(x) and the limits a to b.', 'Find the antiderivative (for axⁿ it is a·xⁿ⁺¹ ÷ (n + 1)).', 'Put in b, then a, and subtract.', 'Give the units of rate × time (or length × length).'],
    mistakes: ['Forgetting to subtract the value at the lower limit.', 'Raising the power without dividing by the new power.'],
    ex: [
      E({ place: 'Transport', title: 'Distance from a changing speed', text: 'A moto speeds up so its speed is v = 2t m/s. How far does it travel in the first 8 s?', scene: { bg: 'out', items: [['road', 0.76], ['moto', 0.4, 0.86, 1, { move: 0.2 }], ['pill', 0.5, 0.15, 'v = 2t m/s · 0 to 8 s']] }, given: [['Speed', 'v = 2t m/s'], ['Time', '0 to 8 s']], formula: '∫₀⁸ 2t dt = 8²', label: 'Distance', answer: 64, unit: 'm', steps: ['∫ 2t dt = t²', '= 8² − 0²', '= 64 m'] }),
      E({ place: 'Solar energy', title: 'Energy from a solar panel', text: 'On a sunny morning a panel’s power rises as P = 30t watts for t hours after sunrise. How much energy in the first 4 hours?', scene: { bg: 'out', items: [['sun', 0.15, 0.25], ['house', 0.65, 0.78, 1.6], ['box', 0.55, 0.32, 0.2, 0.07, '#1e3a8a', 'panel', { fg: '#ffffff' }], ['pill', 0.65, 0.12, 'P = 30t W · 0 to 4 h']] }, given: [['Power', 'P = 30t W'], ['Time', '0 to 4 h']], formula: '∫₀⁴ 30t dt = 15 × 4²', label: 'Energy', answer: 240, unit: 'Wh', steps: ['∫ 30t dt = 15t²', '= 15 × 16 − 0', '= 240 Wh'] }),
    ],
  };
})();
