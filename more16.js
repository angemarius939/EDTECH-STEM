/* CHP formula library III, batch 4: Senior 3 (part 1). */
(function () {
  'use strict';
  const F = CHP.F, f = CHP.util.fmt;
  const U = (t, d) => [t, d];

  F({ id: 'recoil-speed', s: 'physics', t: 'Momentum · Recoil', y: 'S3', title: 'Recoil speed (conservation of momentum)', sc: 'lake',
    f: 'm₁v₁ = m₂v₂ → v₂ = m₁v₁ ÷ m₂', sum: 'When something is pushed away, the pusher moves back. Total momentum stays zero.',
    p: [['m1', 'Mass thrown', 0.1, 100, 0.1, 5, 'kg'], ['v1', 'Speed thrown', 0.5, 30, 0.5, 4, 'm/s'], ['m2', 'Mass of the thrower + boat', 10, 500, 5, 120, 'kg']],
    o: (p) => [['Recoil speed', (p.m1 * p.v1) / p.m2, 'm/s']], st: (p) => [`v₂ = ${f(p.m1)} × ${f(p.v1)} ÷ ${p.m2} = <b>${f((p.m1 * p.v1) / p.m2, 4)} m/s</b>`],
    q: (p) => `A person in a ${p.m2} kg boat throws a ${f(p.m1)} kg sack at ${f(p.v1)} m/s. How fast does the boat move back?`, tol: 0.01, pr: ['Jumping off a canoe makes the canoe…', ['move back', 'stay still', 'move forward'], 0, 'Equal and opposite momentum.'],
    w: 'm₁v₁ = m₂v₂.', why: 'Rockets, boats, guns and jumping all follow this rule.',
    u: [U('Rockets', 'Gas pushed backwards drives the rocket forwards.'), U('Boats', 'Throwing cargo off a canoe pushes it backwards.'), U('Football', 'Players recoil when they kick hard.')],
    ex: [['Lake', 'Throwing a sack', '5 kg at 4 m/s from a 120 kg boat.', { m1: 5, v1: 4, m2: 120 }], ['Sport', 'Skater pushing', '30 kg child pushed at 2 m/s by a 70 kg adult.', { m1: 30, v1: 2, m2: 70 }, 'sport'], ['Space', 'Astronaut tool', '1 kg tool thrown at 10 m/s by a 100 kg astronaut.', { m1: 1, v1: 10, m2: 100 }]] });

  F({ id: 'brake-temperature', s: 'physics', t: 'Energy · Braking', y: 'S3', title: 'Temperature rise of brakes', sc: 'road',
    f: 'ΔT = ½ m v² ÷ (m_b × c)', sum: 'Braking turns kinetic energy into heat in the brake discs. Fast, heavy vehicles heat brakes a lot — dangerous on long hills.',
    p: [['m', 'Vehicle mass', 100, 20000, 50, 1200, 'kg'], ['v', 'Speed', 5, 120, 1, 60, 'km/h'], ['mb', 'Mass of brake discs', 1, 100, 0.5, 8, 'kg']],
    o: (p) => [['Temperature rise', (0.5 * p.m * (p.v / 3.6) ** 2) / (p.mb * 450), '°C'], ['Energy to remove', 0.5 * p.m * (p.v / 3.6) ** 2, 'J']], st: (p) => [`KE = ½ × ${p.m} × ${f(p.v / 3.6)}² = ${f(0.5 * p.m * (p.v / 3.6) ** 2)} J`, `ΔT = KE ÷ (${f(p.mb)} × 450) = <b>${f((0.5 * p.m * (p.v / 3.6) ** 2) / (p.mb * 450))} °C</b>`],
    q: (p) => `A ${p.m} kg vehicle stops from ${p.v} km/h. Its ${f(p.mb)} kg steel brakes (c = 450 J/kg°C) absorb the energy. How much do they heat up?`, tol: 0.01, pr: ['On long downhill roads drivers should…', ['use a low gear', 'brake all the time', 'switch off the engine'], 0, 'Brakes can overheat.'],
    w: 'Heat = kinetic energy.', why: 'Brake failure on Rwanda’s steep roads is a real danger.',
    u: [U('Hilly roads', 'Lorries use low gears on long descents to save brakes.'), U('Racing', 'Race car brakes glow red-hot.'), U('Bicycles', 'Rim brakes heat up on long descents.')],
    ex: [['Road', 'Car stopping', '1 200 kg from 60 km/h, 8 kg discs.', { m: 1200, v: 60, mb: 8 }], ['Road', 'Loaded lorry', '15 000 kg from 50 km/h, 40 kg brakes.', { m: 15000, v: 50, mb: 40 }], ['Road', 'Moto', '200 kg from 40 km/h, 1.5 kg disc.', { m: 200, v: 40, mb: 1.5 }]] });

  F({ id: 'fridge-cop', s: 'physics', t: 'Thermal physics · Heat pumps', y: 'S3', title: 'Efficiency of a fridge (COP)', sc: 'kitchen',
    f: 'COP = heat removed ÷ electrical energy used', sum: 'A fridge moves heat out of the food compartment. A good fridge moves several joules of heat for every joule of electricity.',
    p: [['Q', 'Heat removed per day', 100, 20000, 100, 3000, 'kJ'], ['W', 'Electricity used per day', 0.1, 5, 0.05, 0.8, 'kWh']],
    o: (p) => [['COP', p.Q / (p.W * 3600), ''], ['Electricity in kJ', p.W * 3600, 'kJ']], st: (p) => [`W = ${f(p.W)} kWh × 3 600 = ${f(p.W * 3600)} kJ`, `COP = ${p.Q} ÷ ${f(p.W * 3600)} = <b>${f(p.Q / (p.W * 3600))}</b>`],
    q: (p) => `A fridge removes ${p.Q} kJ of heat a day using ${f(p.W)} kWh of electricity. What is its COP?`, tol: 0.01, pr: ['Leaving the fridge door open makes it…', ['use more electricity', 'colder', 'more efficient'], 0, 'More heat to remove.'],
    w: 'COP = Q ÷ W.', why: 'Choosing efficient fridges for homes, shops and clinics.',
    u: [U('Clinics', 'Solar vaccine fridges must be very efficient.'), U('Shops', 'Efficient fridges lower electricity bills.'), U('Labels', 'Energy labels compare fridge efficiency.')],
    ex: [['Kitchen', 'Home fridge', '3 000 kJ removed, 0.8 kWh.', { Q: 3000, W: 0.8 }], ['Clinic', 'Vaccine fridge', '2 000 kJ removed, 0.4 kWh.', { Q: 2000, W: 0.4 }, 'clinic'], ['Shop', 'Old drinks fridge', '6 000 kJ removed, 3 kWh.', { Q: 6000, W: 3 }, 'market']] });

  F({ id: 'shallow-wave', s: 'physics', t: 'Waves · Water waves', y: 'S3', title: 'Speed of waves in shallow water', sc: 'lake',
    f: 'v = √(g × depth)', sum: 'Water waves slow down as the water gets shallower. That is why waves bend towards beaches.',
    p: [['d', 'Water depth', 0.05, 100, 0.05, 2, 'm']],
    o: (p) => [['Wave speed', Math.sqrt(9.8 * p.d), 'm/s'], ['In km/h', Math.sqrt(9.8 * p.d) * 3.6, 'km/h']], st: (p) => [`v = √(9.8 × ${f(p.d)}) = <b>${f(Math.sqrt(9.8 * p.d))} m/s</b>`],
    q: (p) => `How fast do waves travel in water ${f(p.d)} m deep (shallow-water rule)?`, tol: 0.01, pr: ['Waves in deeper water travel…', ['faster', 'slower', 'at the same speed'], 0, 'v ∝ √depth.'],
    w: 'v = √(gh).', why: 'Explains tsunamis, ripple tanks and beach waves.',
    u: [U('Tsunamis', 'In the deep ocean they travel at jet-plane speed.'), U('Ripple tanks', 'Lab ripple tanks show waves slowing in shallow water.'), U('Lake shores', 'Waves bend and break near the shore.')],
    ex: [['Lake', 'Near the shore', '2 m deep.', { d: 2 }], ['Lab', 'Ripple tank', '0.05 m deep.', { d: 0.05 }], ['Lake', 'Open lake', '50 m deep.', { d: 50 }]] });

  F({ id: 'transformer-efficiency', s: 'physics', t: 'Electricity · Transformers', y: 'S3', title: 'Transformer efficiency', sc: 'power',
    f: 'efficiency = (V_s × I_s) ÷ (V_p × I_p) × 100 %', sum: 'Real transformers lose some energy as heat in their coils and core. Efficiency compares power out with power in.',
    p: [['Vp', 'Primary voltage', 100, 33000, 10, 230, 'V'], ['Ip', 'Primary current', 0.01, 100, 0.01, 2, 'A'], ['Vs', 'Secondary voltage', 1, 33000, 1, 12, 'V'], ['Is', 'Secondary current', 0.01, 500, 0.01, 36, 'A']], ok: (p) => p.Vs * p.Is <= p.Vp * p.Ip,
    o: (p) => [['Efficiency', ((p.Vs * p.Is) / (p.Vp * p.Ip)) * 100, '%'], ['Power lost', p.Vp * p.Ip - p.Vs * p.Is, 'W']], st: (p) => [`in = ${p.Vp} × ${f(p.Ip)} = ${f(p.Vp * p.Ip)} W`, `out = ${p.Vs} × ${f(p.Is)} = ${f(p.Vs * p.Is)} W`, `efficiency = <b>${f(((p.Vs * p.Is) / (p.Vp * p.Ip)) * 100)} %</b>`],
    q: (p) => `A transformer takes ${f(p.Ip)} A at ${p.Vp} V and gives ${f(p.Is)} A at ${p.Vs} V. What is its efficiency?`, tol: 0.01, pr: ['Transformer energy losses mostly become…', ['heat', 'light', 'sound only'], 0, 'Coils and core warm up.'],
    w: 'Power out ÷ power in.', why: 'Phone chargers and power stations use transformers.',
    u: [U('Chargers', 'Phone chargers get warm because of losses.'), U('Substations', 'Large transformers are over 99 % efficient.'), U('Cooling', 'Big transformers are cooled with oil.')],
    ex: [['Home', 'Low-voltage supply', '230 V 2 A in, 12 V 36 A out.', { Vp: 230, Ip: 2, Vs: 12, Is: 36 }, 'room'], ['Phone', 'Phone charger', '230 V 0.1 A in, 5 V 2 A out.', { Vp: 230, Ip: 0.1, Vs: 5, Is: 2 }], ['Power', 'Substation', '11 000 V 50 A in, 400 V 1 350 A out.', { Vp: 11000, Ip: 50, Vs: 400, Is: 1350 }]] });

  F({ id: 'radiation-dose', s: 'physics', t: 'Radioactivity · Dose', y: 'S3', title: 'Yearly radiation dose', sc: 'clinic',
    f: 'total dose = natural background + Σ (dose per event × number)', sum: 'Everyone receives a small radiation dose from rocks, air and space. Medical scans add more. Doses are measured in millisieverts (mSv).',
    p: [['b', 'Natural background per year', 0.5, 10, 0.1, 2.4, 'mSv'], ['x', 'Chest X-rays', 0, 20, 1, 2, ''], ['c', 'CT scans', 0, 5, 1, 0, ''], ['fl', 'Long flights', 0, 40, 1, 2, '']],
    o: (p) => [['Total yearly dose', p.b + p.x * 0.02 + p.c * 7 + p.fl * 0.04, 'mSv']], st: (p) => [`${f(p.b)} + ${p.x} × 0.02 + ${p.c} × 7 + ${p.fl} × 0.04`, `= <b>${f(p.b + p.x * 0.02 + p.c * 7 + p.fl * 0.04)} mSv</b>`],
    q: (p) => `Background dose is ${f(p.b)} mSv. A person has ${p.x} chest X-rays (0.02 mSv each), ${p.c} CT scans (7 mSv each) and ${p.fl} long flights (0.04 mSv each). What is the yearly dose?`, tol: 0.01, pr: ['Which gives the biggest dose?', ['a chest X-ray', 'a CT scan', 'a long flight'], 1, 'About 7 mSv.'],
    w: 'Add all the doses.', why: 'Doctors balance the benefit of scans against radiation risk.',
    u: [U('Hospitals', 'Scans are only done when the benefit is worth it.'), U('Radiographers', 'Workers wear badges that measure their dose.'), U('Natural sources', 'Radon gas from rocks gives much of the natural dose.')],
    ex: [['Clinic', 'Typical year', '2.4 mSv background, 2 X-rays, 2 flights.', { b: 2.4, x: 2, c: 0, fl: 2 }], ['Clinic', 'Patient with a CT scan', '2.4 mSv background, 1 CT scan.', { b: 2.4, x: 0, c: 1, fl: 0 }], ['Sky', 'Frequent flyer', '2.4 mSv background, 30 long flights.', { b: 2.4, x: 0, c: 0, fl: 30 }, 'space']] });

  F({ id: 'back-titration', s: 'chemistry', t: 'Chemical calculations · Titration', y: 'S3', title: 'Back titration (purity of chalk or antacid)', sc: 'lab',
    f: 'moles reacted = moles of acid added − moles of acid left over', sum: 'Some solids don’t dissolve, so we add excess acid, then titrate what is left. The difference is what the solid used.',
    p: [['ca', 'Acid concentration', 0.1, 2, 0.05, 1, 'mol/L'], ['va', 'Acid volume added', 10, 100, 1, 50, 'mL'], ['cb', 'Alkali concentration', 0.05, 2, 0.05, 0.5, 'mol/L'], ['vb', 'Alkali volume used', 1, 100, 0.1, 30, 'mL'], ['m', 'Mass of solid', 0.1, 10, 0.01, 1.6, 'g']],
    o: (p) => { const used = (p.ca * p.va) / 1000 - (p.cb * p.vb) / 1000; const caco3 = (used / 2) * 100; return [['Purity of CaCO₃', (caco3 / p.m) * 100, '%'], ['Acid used by the solid', used, 'mol'], ['Mass of CaCO₃', caco3, 'g']]; },
    st: (p) => { const used = (p.ca * p.va) / 1000 - (p.cb * p.vb) / 1000; return [`acid added = ${f((p.ca * p.va) / 1000, 4)} mol; left = ${f((p.cb * p.vb) / 1000, 4)} mol`, `used = ${f(used, 4)} mol → CaCO₃ = ${f(used / 2, 4)} mol = ${f((used / 2) * 100)} g`, `purity = <b>${f(((used / 2) * 100 / p.m) * 100)} %</b>`]; },
    q: (p) => `${f(p.m)} g of chalk reacts with ${p.va} mL of ${f(p.ca)} mol/L HCl. The leftover acid needs ${f(p.vb)} mL of ${f(p.cb)} mol/L NaOH. What is the purity of the CaCO₃ (CaCO₃ + 2HCl)?`, ok: (p) => { const used = (p.ca * p.va) / 1000 - (p.cb * p.vb) / 1000; return used > 0 && (used / 2) * 100 <= p.m; }, gen: (R) => { const m = R(0.5, 2, 0.01), pur = R(60, 98, 1) / 100, ca = 1, va = 50, used = (m * pur) / 100 * 2, left = ca * va / 1000 - used, cb = 0.5; return { m, ca, va, cb, vb: Math.round((left / cb) * 1000 * 10) / 10 }; }, tol: 0.02, pr: ['Back titration is used because the solid…', ['doesn’t dissolve in water', 'is coloured', 'is a gas'], 0, 'React with excess acid first.'],
    w: 'Used = added − left over.', why: 'Testing limestone, antacid tablets and fertilisers.',
    u: [U('Antacids', 'Pharmacies check tablets contain enough base.'), U('Cement', 'Limestone purity affects cement quality.'), U('Agriculture', 'Lime quality decides how much to spread on fields.')],
    ex: [['Lab', 'Chalk sample', '1.6 g, 50 mL 1 M HCl, 30 mL 0.5 M NaOH.', { ca: 1, va: 50, cb: 0.5, vb: 30, m: 1.6 }], ['Pharmacy', 'Antacid tablet', '1.0 g, 50 mL 1 M HCl, 64 mL 0.5 M NaOH.', { ca: 1, va: 50, cb: 0.5, vb: 64, m: 1 }, 'clinic'], ['Factory', 'Limestone', '2.0 g, 50 mL 1 M HCl, 24 mL 0.5 M NaOH.', { ca: 1, va: 50, cb: 0.5, vb: 24, m: 2 }, 'factory']] });

  F({ id: 'gas-volume-from-mass', s: 'chemistry', t: 'Moles · Gas volumes', y: 'S3', title: 'Volume of gas from its mass', sc: 'kitchen',
    f: 'V = (m ÷ M) × 24 dm³ (room conditions)', sum: 'One mole of any gas fills about 24 litres at room temperature. Find the moles, then multiply.',
    p: [['m', 'Mass of gas', 0.1, 1000, 0.1, 44, 'g'], ['M', 'Molar mass', 2, 200, 1, 44, 'g/mol']],
    o: (p) => [['Volume', (p.m / p.M) * 24, 'L'], ['Moles', p.m / p.M, 'mol']], st: (p) => [`n = ${f(p.m)} ÷ ${p.M} = ${f(p.m / p.M, 4)} mol`, `V = n × 24 = <b>${f((p.m / p.M) * 24)} L</b>`],
    q: (p) => `What volume does ${f(p.m)} g of a gas with molar mass ${p.M} g/mol fill at room conditions?`, tol: 0.01, pr: ['2 g of hydrogen (H₂) fills about…', ['2 L', '24 L', '48 L'], 1, 'One mole.'],
    w: 'V = n × 24.', why: 'Sizing gas cylinders, balloons and reactions that release gas.',
    u: [U('Cooking gas', 'A 12 kg butane cylinder releases about 5 000 L of gas.'), U('Baking', 'CO₂ from baking soda makes bread rise.'), U('Climate', 'CO₂ from burning fuels fills enormous volumes.')],
    ex: [['Kitchen', 'Carbon dioxide', '44 g of CO₂ (M = 44).', { m: 44, M: 44 }], ['Kitchen', 'Butane', '58 g of butane (M = 58).', { m: 58, M: 58 }], ['Party', 'Helium balloon', '1 g of helium (M = 4).', { m: 1, M: 4 }, 'room']] });

  F({ id: 'isotope-abundance', s: 'chemistry', t: 'Atomic structure · Isotopes', y: 'S3', title: 'Isotope abundance from relative atomic mass', sc: 'lab',
    f: 'x = (Ar − A₂) ÷ (A₁ − A₂) × 100 %', sum: 'If an element has two isotopes, its relative atomic mass tells you how common each one is.',
    p: [['A1', 'Mass of isotope 1', 1, 250, 1, 35, ''], ['A2', 'Mass of isotope 2', 1, 250, 1, 37, ''], ['Ar', 'Relative atomic mass', 1, 250, 0.01, 35.5, '']], ok: (p) => p.A1 !== p.A2 && (p.Ar - p.A2) / (p.A1 - p.A2) >= 0 && (p.Ar - p.A2) / (p.A1 - p.A2) <= 1,
    o: (p) => [['Abundance of isotope 1', ((p.Ar - p.A2) / (p.A1 - p.A2)) * 100, '%'], ['Abundance of isotope 2', 100 - ((p.Ar - p.A2) / (p.A1 - p.A2)) * 100, '%']], st: (p) => [`x = (${f(p.Ar)} − ${p.A2}) ÷ (${p.A1} − ${p.A2})`, `= <b>${f(((p.Ar - p.A2) / (p.A1 - p.A2)) * 100)} %</b> of isotope ${p.A1}`],
    q: (p) => `An element has isotopes of mass ${p.A1} and ${p.A2} and relative atomic mass ${f(p.Ar)}. What percentage is isotope ${p.A1}?`, gen: (R) => { const A1 = R(10, 120, 1), A2 = A1 + 2, x = R(10, 90, 1) / 100; return { A1, A2, Ar: Math.round((A1 * x + A2 * (1 - x)) * 100) / 100 }; }, tol: 0.02, pr: ['Chlorine’s Ar is 35.5, so most chlorine atoms are…', ['Cl-35', 'Cl-37', 'half and half'], 0, '75 % Cl-35.'],
    w: 'Weighted average, solved for the fraction.', why: 'Mass spectrometers find isotope abundances.',
    u: [U('Chlorine', 'About 75 % Cl-35 and 25 % Cl-37.'), U('Forensics', 'Isotope ratios reveal where food or materials came from.'), U('Medicine', 'Isotopes are used in scans and treatments.')],
    ex: [['Lab', 'Chlorine', '35 and 37, Ar 35.5.', { A1: 35, A2: 37, Ar: 35.5 }], ['Lab', 'Copper', '63 and 65, Ar 63.55.', { A1: 63, A2: 65, Ar: 63.55 }], ['Lab', 'Boron', '10 and 11, Ar 10.8.', { A1: 10, A2: 11, Ar: 10.8 }]] });

  F({ id: 'sector-perimeter', s: 'computing', t: 'Mathematics · Circles', y: 'S3', title: 'Perimeter of a sector', sc: 'farm',
    f: 'P = 2r + (θ ÷ 360) × 2πr', sum: 'A sector (pizza slice) has two straight edges (radii) and one curved arc.',
    p: [['r', 'Radius', 0.5, 100, 0.5, 10, 'm'], ['a', 'Angle', 1, 359, 1, 90, '°']],
    o: (p) => [['Perimeter', 2 * p.r + (p.a / 360) * 2 * Math.PI * p.r, 'm'], ['Arc length', (p.a / 360) * 2 * Math.PI * p.r, 'm']], st: (p) => [`arc = ${p.a}/360 × 2π × ${f(p.r)} = ${f((p.a / 360) * 2 * Math.PI * p.r)} m`, `P = 2 × ${f(p.r)} + arc = <b>${f(2 * p.r + (p.a / 360) * 2 * Math.PI * p.r)} m</b>`],
    q: (p) => `A sector-shaped garden has radius ${f(p.r)} m and angle ${p.a}°. How much fencing goes all the way round it?`, tol: 0.01, pr: ['A sector of 180° is a…', ['semicircle', 'full circle', 'quarter circle'], 0, 'Half a circle.'],
    w: '2r + arc.', why: 'Fencing curved plots, designing fans and slices.',
    u: [U('Gardens', 'Curved flower beds need fencing or edging.'), U('Irrigation', 'Sprinklers water sectors of a circle.'), U('Design', 'Fans and pizza slices are sectors.')],
    ex: [['Farm', 'Quarter-circle garden', 'r = 10 m, 90°.', { r: 10, a: 90 }], ['Farm', 'Sprinkler zone', 'r = 15 m, 120°.', { r: 15, a: 120 }], ['Kitchen', 'Round table corner', 'r = 0.5 m, 45°.', { r: 0.5, a: 45 }]] });

  F({ id: 'population-growth', s: 'computing', t: 'Mathematics · Exponential growth', y: 'S3', title: 'Population growth', sc: 'out',
    f: 'P = P₀ × (1 + r)ⁿ', sum: 'A population growing by a fixed percentage each year grows faster and faster.',
    p: [['P0', 'Starting population (thousands)', 1, 20000, 1, 13000, 'k'], ['r', 'Growth rate', 0.1, 5, 0.1, 2.3, '%'], ['n', 'Years', 0, 50, 1, 10, '']],
    o: (p) => [['Future population', p.P0 * (1 + p.r / 100) ** p.n, 'k'], ['Increase', p.P0 * (1 + p.r / 100) ** p.n - p.P0, 'k']], st: (p) => [`P = ${p.P0} × ${f(1 + p.r / 100, 4)}^${p.n}`, `= <b>${f(p.P0 * (1 + p.r / 100) ** p.n)} thousand</b>`],
    q: (p) => `A population of ${p.P0} thousand grows by ${f(p.r)} % a year. What will it be after ${p.n} years (in thousands)?`, tol: 0.01, pr: ['At 2 % a year a population doubles in about…', ['10 years', '35 years', '100 years'], 1, 'Rule of 70 ÷ 2.'],
    w: 'P = P₀(1 + r)ⁿ.', why: 'Planning schools, clinics, food and jobs.',
    u: [U('National planning', 'Governments plan schools and hospitals from projections.'), U('Cities', 'Kigali’s growth affects housing and transport.'), U('Wildlife', 'Conservationists track animal numbers.')],
    ex: [['Country', 'National population', '13 000 thousand at 2.3 % for 10 years.', { P0: 13000, r: 2.3, n: 10 }], ['City', 'Growing city', '1 700 thousand at 4 % for 15 years.', { P0: 1700, r: 4, n: 15 }], ['Park', 'Gorilla population', '1 thousand at 3 % for 20 years.', { P0: 1, r: 3, n: 20 }, 'farm']] });

  F({ id: 'flat-rate-loan', s: 'computing', t: 'Mathematics · Loans', y: 'S3', title: 'Flat-rate loan repayment', sc: 'market',
    f: 'total = P × (1 + r × t) ; monthly = total ÷ (12 × t)', sum: 'With flat-rate interest, interest is charged on the whole amount for the whole time, even as you repay. It costs more than it looks.',
    p: [['P', 'Amount borrowed', 10000, 10000000, 10000, 500000, 'RWF'], ['r', 'Flat rate per year', 1, 40, 0.5, 18, '%'], ['t', 'Years', 0.5, 5, 0.5, 1, '']],
    o: (p) => [['Monthly payment', (p.P * (1 + (p.r / 100) * p.t)) / (12 * p.t), 'RWF'], ['Total repaid', p.P * (1 + (p.r / 100) * p.t), 'RWF'], ['Interest paid', p.P * (p.r / 100) * p.t, 'RWF']], st: (p) => [`total = ${p.P} × (1 + ${f(p.r / 100)} × ${f(p.t)}) = ${f(p.P * (1 + (p.r / 100) * p.t))}`, `monthly = ÷ ${12 * p.t} = <b>${f((p.P * (1 + (p.r / 100) * p.t)) / (12 * p.t))} RWF</b>`],
    q: (p) => `A business borrows ${p.P} RWF at ${f(p.r)} % flat for ${f(p.t)} years. What is the monthly payment?`, tol: 0.01, pr: ['A flat rate of 18 % is roughly equal to a reducing rate of…', ['9 %', '18 %', 'about 32 %'], 2, 'You pay interest on money already repaid.'],
    w: 'Total ÷ months.', why: 'Comparing loans from banks, SACCOs and microfinance.',
    u: [U('Microfinance', 'Many small loans quote flat rates.'), U('SACCOs', 'Members compare loan offers.'), U('Consumer rights', 'Ask for the effective (reducing) rate before signing.')],
    ex: [['Market', 'Small business loan', '500 000 RWF at 18 % for 1 year.', { P: 500000, r: 18, t: 1 }], ['Farm', 'Farm inputs', '200 000 RWF at 12 % for 0.5 years.', { P: 200000, r: 12, t: 0.5 }, 'farm'], ['Road', 'Moto loan', '1 500 000 RWF at 20 % for 2 years.', { P: 1500000, r: 20, t: 2 }, 'road']] });

  F({ id: 'combined-mean', s: 'computing', t: 'Statistics · Mean', y: 'S3', title: 'Mean of two combined groups', sc: 'school',
    f: 'mean = (n₁x̄₁ + n₂x̄₂) ÷ (n₁ + n₂)', sum: 'To combine two groups you can’t just average their means — bigger groups count more.',
    p: [['n1', 'Group 1 size', 1, 200, 1, 30, ''], ['m1', 'Group 1 mean', 0, 100, 0.5, 62, ''], ['n2', 'Group 2 size', 1, 200, 1, 45, ''], ['m2', 'Group 2 mean', 0, 100, 0.5, 70, '']],
    o: (p) => [['Combined mean', (p.n1 * p.m1 + p.n2 * p.m2) / (p.n1 + p.n2), '']], st: (p) => [`(${p.n1} × ${f(p.m1)} + ${p.n2} × ${f(p.m2)}) ÷ ${p.n1 + p.n2}`, `= <b>${f((p.n1 * p.m1 + p.n2 * p.m2) / (p.n1 + p.n2))}</b>`],
    q: (p) => `Class A (${p.n1} pupils) averaged ${f(p.m1)} and class B (${p.n2} pupils) averaged ${f(p.m2)}. What is the combined mean?`, tol: 0.01, pr: ['If both groups are the same size, the combined mean is…', ['the average of the two means', 'the bigger mean', 'their sum'], 0, 'Equal weights.'],
    w: 'Weighted by group sizes.', why: 'School results, survey reports and averages across districts.',
    u: [U('Schools', 'Combining class averages into a school average.'), U('Surveys', 'Combining results from districts of different sizes.'), U('Business', 'Average sales across branches.')],
    ex: [['School', 'Two classes', '30 pupils at 62, 45 at 70.', { n1: 30, m1: 62, n2: 45, m2: 70 }], ['Country', 'Two districts', '120 farms at 40, 80 at 55.', { n1: 120, m1: 40, n2: 80, m2: 55 }, 'farm'], ['Shop', 'Two branches', '50 sales at 30, 150 at 20 (thousand RWF).', { n1: 50, m1: 30, n2: 150, m2: 20 }, 'market']] });

  F({ id: 'interquartile', s: 'computing', t: 'Statistics · Spread', y: 'S3', title: 'Interquartile range', sc: 'school',
    f: 'IQR = Q₃ − Q₁', sum: 'The IQR is the range of the middle half of the data. Unlike the range, extreme values don’t affect it.',
    p: [['q1', 'Lower quartile Q₁', 0, 100, 0.5, 45, ''], ['q3', 'Upper quartile Q₃', 0, 100, 0.5, 72, '']], ok: (p) => p.q3 >= p.q1,
    o: (p) => [['IQR', p.q3 - p.q1, ''], ['Outlier above', p.q3 + 1.5 * (p.q3 - p.q1), ''], ['Outlier below', p.q1 - 1.5 * (p.q3 - p.q1), '']], st: (p) => [`IQR = ${f(p.q3)} − ${f(p.q1)} = <b>${f(p.q3 - p.q1)}</b>`, `outliers: below ${f(p.q1 - 1.5 * (p.q3 - p.q1))} or above ${f(p.q3 + 1.5 * (p.q3 - p.q1))}`],
    q: (p) => `Test marks have Q₁ = ${f(p.q1)} and Q₃ = ${f(p.q3)}. What is the interquartile range?`, abs: 0.01, pr: ['The IQR covers…', ['the middle 50 % of data', 'all the data', 'the top 25 %'], 0, 'Between the quartiles.'],
    w: 'Q₃ − Q₁.', why: 'Comparing spreads fairly and spotting outliers.',
    u: [U('Exams', 'Comparing how consistent two classes are.'), U('Health data', 'Growth charts use quartile bands.'), U('Data checks', 'Finding typing errors as outliers.')],
    ex: [['School', 'Test marks', 'Q₁ 45, Q₃ 72.', { q1: 45, q3: 72 }], ['Farm', 'Yields (×10 kg)', 'Q₁ 18, Q₃ 30.', { q1: 18, q3: 30 }], ['Market', 'Prices (×100 RWF)', 'Q₁ 12, Q₃ 15.', { q1: 12, q3: 15 }]] });

  F({ id: 'perpendicular-gradient', s: 'computing', t: 'Mathematics · Coordinate geometry', y: 'S3', title: 'Gradient of a perpendicular line', sc: 'school',
    f: 'm₁ × m₂ = −1 → m₂ = −1 ÷ m₁', sum: 'Two lines at right angles have gradients that multiply to −1.',
    p: [['m', 'Gradient of the first line', -10, 10, 0.1, 2, '']], ok: (p) => p.m !== 0,
    o: (p) => [['Perpendicular gradient', -1 / p.m, '']], st: (p) => [`m₂ = −1 ÷ ${f(p.m)} = <b>${f(-1 / p.m, 4)}</b>`],
    q: (p) => `A line has gradient ${f(p.m)}. What is the gradient of a line perpendicular to it?`, tol: 0.01, abs: 0.001, pr: ['A line perpendicular to y = 3x has gradient…', ['3', '−3', '−1/3'], 2, '−1 ÷ 3.'],
    w: 'Negative reciprocal.', why: 'Drawing right angles on maps, buildings and roads.',
    u: [U('Building', 'Walls must be perpendicular to floors.'), U('Road design', 'Side roads often meet main roads at right angles.'), U('Graphics', 'Computer graphics find normals to surfaces.')],
    ex: [['School', 'Line y = 2x', 'Gradient 2.', { m: 2 }], ['Road', 'Road slope', 'Gradient 0.5.', { m: 0.5 }, 'road'], ['Building', 'Roof line', 'Gradient −0.8.', { m: -0.8 }, 'out']] });

  F({ id: 'line-two-points', s: 'computing', t: 'Mathematics · Straight lines', y: 'S3', title: 'Equation of a line through two points', sc: 'school',
    f: 'm = (y₂ − y₁) ÷ (x₂ − x₁) ; c = y₁ − m x₁', sum: 'Two points fix a straight line. Find the gradient, then the y-intercept.',
    p: [['x1', 'x₁', -10, 10, 0.5, 1, ''], ['y1', 'y₁', -20, 20, 0.5, 3, ''], ['x2', 'x₂', -10, 10, 0.5, 4, ''], ['y2', 'y₂', -20, 20, 0.5, 9, '']], ok: (p) => p.x1 !== p.x2,
    o: (p) => { const m = (p.y2 - p.y1) / (p.x2 - p.x1); return [['Gradient m', m, ''], ['Intercept c', p.y1 - m * p.x1, '']]; }, st: (p) => { const m = (p.y2 - p.y1) / (p.x2 - p.x1); return [`m = (${f(p.y2)} − ${f(p.y1)}) ÷ (${f(p.x2)} − ${f(p.x1)}) = <b>${f(m, 4)}</b>`, `c = ${f(p.y1)} − ${f(m, 4)} × ${f(p.x1)} = ${f(p.y1 - m * p.x1, 4)}`, `y = ${f(m, 4)}x + ${f(p.y1 - m * p.x1, 4)}`]; },
    q: (p) => `Find the gradient of the line through (${f(p.x1)}, ${f(p.y1)}) and (${f(p.x2)}, ${f(p.y2)}).`, tol: 0.01, abs: 0.001, pr: ['A line through (0, 1) and (2, 5) has gradient…', ['2', '4', '3'], 0, '4 ÷ 2.'],
    w: 'Gradient then intercept.', why: 'Modelling costs, trends and conversions with straight lines.',
    u: [U('Taxi fares', 'Two trips give the start charge and price per km.'), U('Phone plans', 'Two bills reveal the fixed fee and rate.'), U('Science', 'Lab results are fitted with straight lines.')],
    ex: [['School', 'Two points', '(1, 3) and (4, 9).', { x1: 1, y1: 3, x2: 4, y2: 9 }], ['Road', 'Taxi fares (km, ×100 RWF)', '(2, 9) and (6, 17).', { x1: 2, y1: 9, x2: 6, y2: 17 }], ['Lab', 'Spring readings', '(0, 0) and (5, 2).', { x1: 0, y1: 0, x2: 5, y2: 2 }, 'lab']] });

  F({ id: 'twos-complement', s: 'computing', t: 'Computing · Negative numbers', y: 'S3', title: 'Negative numbers in binary (two’s complement)', sc: 'room',
    f: '−x in n bits = 2ⁿ − x', sum: 'Computers store negative whole numbers by subtracting from 2ⁿ. The first bit then shows the sign.',
    p: [['x', 'Number to make negative', 1, 127, 1, 5, ''], ['n', 'Bits', 4, 16, 4, 8, '']], ok: (p) => p.x < 2 ** (p.n - 1),
    o: (p) => [['Stored value', 2 ** p.n - p.x, ''], ['Binary', (2 ** p.n - p.x).toString(2).padStart(p.n, '0'), '']], st: (p) => [`2^${p.n} − ${p.x} = <b>${2 ** p.n - p.x}</b>`, `binary: ${(2 ** p.n - p.x).toString(2).padStart(p.n, '0')} (first bit 1 = negative)`],
    q: (p) => `In ${p.n}-bit two’s complement, −${p.x} is stored as which unsigned number?`, abs: 0.1, pr: ['In 8-bit two’s complement, 11111111 means…', ['255', '−1', '−127'], 1, '256 − 1.'],
    w: 'Subtract from 2ⁿ.', why: 'All computers store negative integers this way.',
    u: [U('Processors', 'Subtraction is done by adding a two’s complement.'), U('Sensors', 'Temperatures below zero are stored this way.'), U('Overflow bugs', 'Going past the limit flips numbers negative.')],
    ex: [['Computer', '−5 in 8 bits', 'x = 5, 8 bits.', { x: 5, n: 8 }], ['Sensor', '−20 °C reading', 'x = 20, 8 bits.', { x: 20, n: 8 }, 'out'], ['Computer', '−1 in 4 bits', 'x = 1, 4 bits.', { x: 1, n: 4 }]] });

  F({ id: 'packet-overhead', s: 'computing', t: 'Computing · Networks', y: 'S3', title: 'Data sent including packet overhead', sc: 'phone',
    f: 'total = data + packets × header ; packets = ⌈data ÷ payload⌉', sum: 'Data travels in packets. Each packet carries extra header bytes, so more is sent than the file size.',
    p: [['D', 'File size', 1, 100000, 1, 5000, 'KB'], ['P', 'Payload per packet', 0.5, 9, 0.5, 1.5, 'KB'], ['h', 'Header per packet', 20, 100, 2, 40, 'bytes']],
    o: (p) => { const n = Math.ceil(p.D / p.P), tot = p.D + (n * p.h) / 1000; return [['Total sent', tot, 'KB'], ['Packets', n, ''], ['Overhead', ((tot - p.D) / tot) * 100, '%']]; },
    st: (p) => { const n = Math.ceil(p.D / p.P); return [`packets = ⌈${p.D} ÷ ${f(p.P)}⌉ = ${n}`, `headers = ${n} × ${p.h} B = ${f((n * p.h) / 1000)} KB`, `total = <b>${f(p.D + (n * p.h) / 1000)} KB</b>`]; },
    q: (p) => `A ${p.D} KB file is sent in packets carrying ${f(p.P)} KB each, with ${p.h}-byte headers. How many KB are sent in total?`, tol: 0.01, pr: ['Smaller packets mean the overhead is…', ['bigger', 'smaller', 'unchanged'], 0, 'More headers.'],
    w: 'Data + headers.', why: 'Why internet speed tests show less than the plan speed.',
    u: [U('Internet', 'TCP/IP headers add about 40 bytes per packet.'), U('Video calls', 'Many small packets keep delay low but add overhead.'), U('IoT sensors', 'Tiny messages can be mostly overhead.')],
    ex: [['Phone', 'Photo upload', '5 000 KB, 1.5 KB packets, 40 B headers.', { D: 5000, P: 1.5, h: 40 }], ['Office', 'Large file', '100 000 KB, 9 KB packets, 40 B.', { D: 100000, P: 9, h: 40 }, 'room'], ['Farm', 'Soil sensor', '1 KB, 0.5 KB packets, 60 B.', { D: 1, P: 0.5, h: 60 }, 'farm']] });

  F({ id: 'sorting-comparisons', s: 'computing', t: 'Computing · Algorithms', y: 'S3', title: 'How fast do sorting methods grow?', sc: 'room',
    f: 'simple sorts ≈ n² ÷ 2 comparisons ; fast sorts ≈ n log₂ n', sum: 'For big lists, the choice of algorithm matters far more than the speed of the computer.',
    p: [['n', 'Items to sort', 2, 1000000, 1, 1000, '']],
    o: (p) => [['Simple sort comparisons', (p.n * (p.n - 1)) / 2, ''], ['Fast sort comparisons', p.n * Math.log2(p.n), ''], ['Times faster', (p.n * (p.n - 1)) / 2 / (p.n * Math.log2(p.n)), '×']], st: (p) => [`simple: ${p.n} × ${p.n - 1} ÷ 2 = <b>${f((p.n * (p.n - 1)) / 2)}</b>`, `fast: ${p.n} × log₂ ${p.n} = ${f(p.n * Math.log2(p.n))}`],
    q: (p) => `About how many comparisons does a simple sort (like bubble sort) need for ${p.n} items?`, tol: 0.01, pr: ['Doubling the list makes a simple sort take about…', ['2× longer', '4× longer', 'the same'], 1, 'n².'],
    w: 'n²/2 vs n log₂ n.', why: 'Search engines, banks and phones sort huge lists every second.',
    u: [U('Phones', 'Contact lists are sorted with fast algorithms.'), U('Exams', 'Ranking thousands of candidates needs efficient sorting.'), U('Big data', 'Sorting billions of records must use n log n methods.')],
    ex: [['Computer', 'Class list', '40 names.', { n: 40 }], ['School', 'National results', '200 000 candidates.', { n: 200000 }, 'school'], ['Phone', 'Contacts', '1 000 contacts.', { n: 1000 }, 'phone']] });

  F({ id: 'kettle-cost', s: 'physics', t: 'Energy · Heating water', y: 'S3', title: 'Time and cost to boil a kettle', sc: 'kitchen',
    f: 't = m c ΔT ÷ (P × efficiency) ; cost = energy (kWh) × price', sum: 'Heating water needs energy; a kettle’s power decides how fast. Boiling only the water you need saves money.',
    p: [['V', 'Water', 0.2, 2, 0.1, 1, 'L'], ['T0', 'Starting temperature', 10, 40, 1, 20, '°C'], ['P', 'Kettle power', 500, 3000, 100, 2000, 'W'], ['c', 'Price per kWh', 50, 400, 1, 182, 'RWF']],
    o: (p) => { const E = p.V * 4200 * (100 - p.T0) / 0.85; return [['Time to boil', E / p.P / 60, 'min'], ['Cost', (E / 3.6e6) * p.c, 'RWF'], ['Energy', E / 1000, 'kJ']]; },
    st: (p) => { const E = p.V * 4200 * (100 - p.T0) / 0.85; return [`E = ${f(p.V)} × 4 200 × ${100 - p.T0} ÷ 0.85 = ${f(E)} J`, `t = E ÷ ${p.P} = <b>${f(E / p.P / 60)} min</b>`, `cost = ${f(E / 3.6e6, 4)} kWh × ${p.c} = ${f((E / 3.6e6) * p.c)} RWF`]; },
    q: (p) => `How long does a ${p.P} W kettle (85 % efficient) take to boil ${f(p.V)} L of water from ${p.T0} °C (minutes)?`, tol: 0.01, pr: ['Boiling a full kettle for one cup…', ['wastes energy', 'saves energy', 'makes no difference'], 0, 'Extra water heated for nothing.'],
    w: 't = mcΔT ÷ P.', why: 'Saving electricity at home and in offices.',
    u: [U('Homes', 'Boil only the water you need.'), U('Offices', 'Tea breaks add up on the electricity bill.'), U('Solar homes', 'Kettles use too much power for small solar systems.')],
    ex: [['Kitchen', 'One litre', '1 L from 20 °C, 2 000 W.', { V: 1, T0: 20, P: 2000, c: 182 }], ['Kitchen', 'One cup', '0.3 L from 20 °C, 2 000 W.', { V: 0.3, T0: 20, P: 2000, c: 182 }], ['Office', 'Full kettle', '1.7 L from 22 °C, 2 200 W.', { V: 1.7, T0: 22, P: 2200, c: 255 }, 'room']] });
})();
