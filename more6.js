/* CHP formula library: Senior 2 and Senior 3. */
(function () {
  'use strict';
  const F = CHP.F, v = F.v, f = CHP.util.fmt;
  const fr = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;
  const rad = (d) => (d * Math.PI) / 180;

  /* =========================== SENIOR 2 =========================== */
  F({ id: 'thermal-expansion', s: 'physics', t: 'Heat · Expansion', y: 'S2', title: 'Thermal expansion of solids', sc: 'road',
    f: `Δ${v('L')} = ${v('al', 'α')} × ${v('L0', 'L₀')} × Δ${v('T')}`, sum: 'Most solids get slightly longer when heated. The increase depends on the material (α), the original length and the temperature rise.',
    v: [['ΔL', 'Increase in length', 'mm', 'L'], ['α', 'Expansion coefficient', '×10⁻⁶ /°C', 'al'], ['L₀', 'Original length', 'm', 'L0'], ['ΔT', 'Temperature rise', '°C', 'T']],
    p: [['al', 'α (steel 12, aluminium 23, copper 17)', 5, 30, 1, 12, '×10⁻⁶/°C'], ['L0', 'Original length', 1, 1000, 1, 100, 'm'], ['T', 'Temperature rise', 1, 80, 1, 30, '°C']],
    o: (p) => [['Increase in length', p.al * 1e-6 * p.L0 * p.T * 1000, 'mm']], st: (p) => [`ΔL = ${p.al}×10⁻⁶ × ${p.L0} × ${p.T}`, `= ${f(p.al * 1e-6 * p.L0 * p.T, 4)} m = <b>${f(p.al * 1e-6 * p.L0 * p.T * 1000)} mm</b>`],
    q: (p) => `A ${p.L0} m metal rail (α = ${p.al}×10⁻⁶ /°C) warms by ${p.T} °C. How much longer does it get, in mm?`, pr: ['Why do bridges have small gaps (expansion joints)?', ['To let the metal expand on hot days', 'To drain rain', 'To save steel'], 0, 'Without gaps, expanding steel would buckle the bridge.'],
    w: 'Expansion = α × length × temperature rise.', an: 'Particles vibrate more when hot and push each other slightly apart.', why: 'Engineers leave gaps in rails, bridges and pipes so they do not crack.',
    u: [['Bridges', 'Expansion joints let bridge decks grow and shrink with temperature.'], ['Power lines', 'Cables sag more on hot days because they expand.'], ['Thermostats', 'Bimetallic strips bend when heated and switch irons and heaters off.']],
    how: ['Multiply α × length × ΔT.', 'Convert metres to mm (× 1 000).'], mi: ['Forgetting the ×10⁻⁶.'],
    ex: [['Railway', 'A steel rail', 'A 25 m steel rail (α = 12×10⁻⁶) warms by 40 °C.', { al: 12, L0: 25, T: 40 }], ['Bridge', 'Steel bridge', 'A 200 m steel bridge warms by 25 °C.', { al: 12, L0: 200, T: 25 }], ['Power line', 'Aluminium cable', 'A 300 m aluminium cable (α = 23) warms by 30 °C.', { al: 23, L0: 300, T: 30 }, 'power']] });

  F({ id: 'charge-current', s: 'physics', t: 'Electricity · Charge', y: 'S2', title: 'Electric charge and current', sc: 'phone',
    f: `${v('Q')} = ${v('I')} × ${v('t')}`, sum: 'Current is the flow of charge. The charge that passes equals the current times the time.',
    v: [['Q', 'Charge', 'C'], ['I', 'Current', 'A'], ['t', 'Time', 's']],
    p: [['I', 'Current', 0.1, 20, 0.1, 2, 'A'], ['t', 'Time', 1, 3600, 1, 60, 's']],
    o: (p) => [['Charge', p.I * p.t, 'C']], st: (p) => [`Q = ${f(p.I)} × ${p.t} = <b>${f(p.I * p.t)} C</b>`],
    q: (p) => `A current of ${f(p.I)} A flows for ${p.t} s. How much charge passes?`, pr: ['2 A for 10 s moves how much charge?', ['20 C', '5 C', '0.2 C'], 0, 'Q = 2 × 10 = 20 C.'],
    w: 'Charge = current × time.', an: 'Current is like the number of people passing a gate each second; charge is the total.', why: 'Battery capacity and electroplating depend on how much charge flows.',
    u: [['Phone charging', 'A phone battery stores thousands of coulombs of charge.'], ['Electroplating', 'The charge passed decides how much metal is deposited.'], ['Lightning', 'A lightning strike moves about 5–20 coulombs in a fraction of a second.']],
    how: ['Use time in seconds.', 'Multiply current by time.'], mi: ['Using minutes instead of seconds.'],
    ex: [['Phone', 'Charging a phone', 'A charger gives 2 A for 1 800 s (30 minutes).', { I: 2, t: 1800 }], ['Home', 'A lamp', 'A lamp draws 0.5 A for 3 600 s.', { I: 0.5, t: 3600 }, 'night'], ['Workshop', 'Plating a spoon', '3 A flows for 600 s while silver-plating.', { I: 3, t: 600 }, 'lab']] });

  F({ id: 'gear-ratio', s: 'physics', t: 'Machines · Gears', y: 'S2', title: 'Gear ratio', sc: 'road',
    f: `gear ratio = ${fr(v('n2', 'driven teeth'), v('n1', 'driver teeth'))} ,&nbsp; output speed = ${fr(v('w', 'input speed'), 'ratio')}`, sum: 'When a small gear drives a big gear, the big one turns more slowly but with more turning force.',
    v: [['driver teeth', 'Teeth on the driving gear', '', 'n1'], ['driven teeth', 'Teeth on the driven gear', '', 'n2'], ['input speed', 'Driver speed', 'rpm', 'w']],
    p: [['n1', 'Driver teeth', 8, 60, 1, 44, ''], ['n2', 'Driven teeth', 8, 60, 1, 16, ''], ['w', 'Pedalling speed', 10, 120, 5, 60, 'rpm']],
    o: (p) => [['Wheel speed', (p.w * p.n1) / p.n2, 'rpm'], ['Gear ratio', p.n2 / p.n1, '']], st: (p) => [`ratio = ${p.n2} ÷ ${p.n1} = ${f(p.n2 / p.n1, 3)}`, `wheel speed = ${p.w} × ${p.n1} ÷ ${p.n2} = <b>${f((p.w * p.n1) / p.n2)} rpm</b>`],
    q: (p) => `A bicycle has ${p.n1} teeth on the front gear and ${p.n2} on the back. If you pedal at ${p.w} rpm, how fast does the back wheel turn?`, pr: ['Front gear 40 teeth, back 20 teeth. One pedal turn turns the wheel…', ['2 times', '½ time', '20 times'], 0, '40 ÷ 20 = 2.'],
    w: 'Output speed = input speed × driver teeth ÷ driven teeth.', an: 'A big gear on the pedals and a small one at the wheel: fast but harder to push.', why: 'Bicycles, cars, clocks and maize mills use gears to trade speed for force.',
    u: [['Bicycles', 'Low gears make climbing hills in Rwanda easier.'], ['Maize mills', 'Gears and belts slow a fast motor to turn grinding stones with force.'], ['Clocks', 'Gear trains make the minute hand turn 12 times faster than the hour hand.']],
    how: ['Count teeth on both gears.', 'Multiply input speed by driver teeth.', 'Divide by driven teeth.'], mi: ['Putting the teeth numbers the wrong way up.'],
    ex: [['Road', 'Bicycle on flat road', 'Front 48 teeth, back 16 teeth, pedalling at 70 rpm.', { n1: 48, n2: 16, w: 70 }], ['Hills', 'Climbing gear', 'Front 32 teeth, back 32 teeth, pedalling at 60 rpm.', { n1: 32, n2: 32, w: 60 }], ['Mill', 'Maize mill', 'A 12-tooth motor gear drives a 48-tooth gear at 120 rpm.', { n1: 12, n2: 48, w: 120 }, 'factory']] });

  F({ id: 'hydraulic', s: 'physics', t: 'Pressure · Hydraulics', y: 'S2', title: 'Hydraulic press', sc: 'road',
    f: `${v('F2', 'F₂')} = ${v('F1', 'F₁')} × ${fr(v('A2', 'A₂'), v('A1', 'A₁'))}`, sum: 'Pressure in a liquid spreads equally. A small force on a small piston makes a big force on a big piston.',
    v: [['F₁', 'Force on small piston', 'N', 'F1'], ['A₁', 'Small piston area', 'cm²', 'A1'], ['A₂', 'Large piston area', 'cm²', 'A2'], ['F₂', 'Force on large piston', 'N', 'F2']],
    p: [['F1', 'Small force', 10, 500, 10, 100, 'N'], ['A1', 'Small area', 1, 50, 1, 5, 'cm²'], ['A2', 'Large area', 50, 2000, 50, 500, 'cm²']],
    o: (p) => [['Large force', (p.F1 * p.A2) / p.A1, 'N']], st: (p) => [`pressure = ${p.F1} ÷ ${p.A1} = ${f(p.F1 / p.A1)} N/cm²`, `F₂ = ${f(p.F1 / p.A1)} × ${p.A2} = <b>${f((p.F1 * p.A2) / p.A1)} N</b>`],
    q: (p) => `A hydraulic jack has pistons of ${p.A1} cm² and ${p.A2} cm². A force of ${p.F1} N is applied to the small piston. What force does the large piston give?`, pr: ['Area ratio 1 : 100, push 50 N. Lift force?', ['50 N', '5 000 N', '0.5 N'], 1, '50 × 100 = 5 000 N.'],
    w: 'Big force = small force × big area ÷ small area.', an: 'Squeezing a toothpaste tube: the push spreads everywhere inside.', why: 'Car jacks, brakes and diggers use hydraulics to multiply force.',
    u: [['Car jacks', 'Mechanics lift cars with a hand-pumped hydraulic jack.'], ['Brakes', 'A light foot press is multiplied to clamp all four brakes.'], ['Excavators', 'Hydraulic arms lift tonnes of soil on building sites.']],
    how: ['Find pressure = F₁ ÷ A₁.', 'Multiply by A₂.'], mi: ['Dividing by the large area.'],
    ex: [['Garage', 'Car jack', 'A 150 N push on a 4 cm² piston lifts with a 400 cm² piston.', { F1: 150, A1: 4, A2: 400 }], ['Road', 'Bus brakes', 'A 300 N foot force on 5 cm² acts on 50 cm² brake pistons.', { F1: 300, A1: 5, A2: 50 }], ['Building site', 'Digger arm', 'A 500 N pump force on 10 cm² drives a 2 000 cm² cylinder.', { F1: 500, A1: 10, A2: 2000 }, 'factory']] });

  F({ id: 'floating', s: 'physics', t: 'Density · Floating', y: 'S2', title: 'How much of a floating object is under water', sc: 'lake',
    f: `fraction under water = ${fr(v('ro', 'ρ<sub>object</sub>'), v('rl', 'ρ<sub>liquid</sub>'))}`, sum: 'A floating object sinks until it pushes aside its own weight of liquid. The fraction below the surface equals the density ratio.',
    v: [['ρ<sub>object</sub>', 'Density of the object', 'kg/m³', 'ro'], ['ρ<sub>liquid</sub>', 'Density of the liquid', 'kg/m³', 'rl']],
    p: [['ro', 'Object density', 100, 1000, 10, 700, 'kg/m³'], ['rl', 'Liquid density', 800, 1300, 10, 1000, 'kg/m³']], ok: (p) => p.ro < p.rl,
    o: (p) => [['Fraction under water', (100 * p.ro) / p.rl, '%']], st: (p) => [`fraction = ${p.ro} ÷ ${p.rl} = ${f(p.ro / p.rl, 3)}`, `= <b>${f((100 * p.ro) / p.rl)} %</b> below the surface`],
    q: (p) => `A block of density ${p.ro} kg/m³ floats in a liquid of density ${p.rl} kg/m³. What percentage of it is below the surface?`, pr: ['Ice (920 kg/m³) floats in water. About how much is under water?', ['92 %', '50 %', '8 %'], 0, '920 ÷ 1 000 = 0.92.'],
    w: 'Fraction submerged = object density ÷ liquid density.', an: 'A lighter canoe rides high; a loaded canoe sinks deeper.', why: 'Boats, icebergs, hydrometers and life jackets all use this rule.',
    u: [['Boats on Lake Kivu', 'Loaded boats sit lower; a load line shows the safe limit.'], ['Icebergs', 'About 90 % of an iceberg is hidden under water.'], ['Milk testing', 'A lactometer floats lower in watered milk because it is less dense.']],
    how: ['Divide object density by liquid density.', '× 100 for a percentage.'], mi: ['Dividing liquid by object density.'],
    ex: [['Lake Kivu', 'Wooden canoe', 'A canoe’s wood has density 600 kg/m³ in fresh water (1 000).', { ro: 600, rl: 1000 }], ['Sea', 'An iceberg', 'Ice (920) floats in sea water (1 030).', { ro: 920, rl: 1030 }], ['Dairy', 'Lactometer', 'A test float of density 950 floats in milk of density 1 030.', { ro: 950, rl: 1030 }, 'lab']] });

  F({ id: 'avogadro', s: 'chemistry', t: 'The mole · Avogadro', y: 'S2', title: 'Number of particles (Avogadro’s number)', sc: 'lab',
    f: `${v('N')} = ${v('n')} × 6.02 × 10²³`, sum: 'One mole of anything contains 6.02 × 10²³ particles. Multiply the number of moles by this to count atoms or molecules.',
    v: [['N', 'Number of particles', ''], ['n', 'Number of moles', 'mol']],
    p: [['n', 'Moles', 0.01, 10, 0.01, 2, 'mol']],
    o: (p) => [['Particles', p.n * 6.02e23, '']], st: (p) => [`N = ${f(p.n)} × 6.02 × 10²³`, `= <b>${(p.n * 6.02e23).toExponential(3).replace('e+', ' × 10^')}</b>`],
    q: (p) => `How many molecules are in ${f(p.n)} mol of water? (L = 6.02 × 10²³)`, tol: 0.01, pr: ['Which has more atoms: 1 mol of gold or 1 mol of carbon?', ['Gold', 'Carbon', 'The same number'], 2, 'One mole always contains 6.02 × 10²³ particles.'],
    w: 'Particles = moles × 6.02 × 10²³.', an: 'A “dozen” means 12; a “mole” means 602 sextillion.', why: 'It connects the mass we weigh to the number of atoms that react.',
    u: [['Avogadro and Perrin', 'Jean Perrin measured this number in 1909 and won the Nobel Prize.'], ['Medicine doses', 'Drug doses relate to numbers of molecules reaching cells.'], ['Chip making', 'Engineers count atoms when making ultra-thin layers.']],
    how: ['Multiply moles by 6.02 × 10²³.'], mi: ['Dividing instead of multiplying.'],
    ex: [['Kitchen', 'A glass of water', 'A 180 g glass of water is 10 mol.', { n: 10 }, 'kitchen'], ['Kitchen', 'A spoon of sugar', 'A spoon of sugar is about 0.012 mol of sucrose.', { n: 0.012 }, 'kitchen'], ['Lab', 'Carbon sample', '12 g of carbon is 1 mol.', { n: 1 }]] });

  F({ id: 'reacting-masses', s: 'chemistry', t: 'Chemical calculations', y: 'S2', title: 'Reacting masses', sc: 'factory',
    f: `mass B = ${fr(v('mA', 'mass A'), v('MA', 'M<sub>A</sub>'))} × ratio × ${v('MB', 'M<sub>B</sub>')}`, sum: 'Turn the mass you have into moles, use the equation ratio, then turn moles back into mass. Example: CaCO₃ → CaO + CO₂ (ratio 1 : 1).',
    v: [['mass A', 'Mass of reactant (CaCO₃, M = 100)', 'g', 'mA'], ['M<sub>A</sub>', 'Molar mass of reactant (100)', 'g/mol', 'MA'], ['M<sub>B</sub>', 'Molar mass of product', 'g/mol', 'MB']],
    p: [['mA', 'Mass of limestone (CaCO₃)', 10, 1000, 10, 200, 'g'], ['MB', 'Product (CaO 56, CO₂ 44)', 44, 56, 12, 56, 'g/mol', (q) => q + ' g/mol' + (q === 56 ? ' (CaO)' : ' (CO₂)')]], gen: () => ({ MA: 100, r: 1 }),
    o: (p) => [['Mass of product', (p.mA / 100) * p.MB, 'g'], ['Moles', p.mA / 100, 'mol']], st: (p) => [`moles CaCO₃ = ${p.mA} ÷ 100 = ${f(p.mA / 100)} mol`, `ratio 1 : 1 → ${f(p.mA / 100)} mol of product`, `mass = ${f(p.mA / 100)} × ${p.MB} = <b>${f((p.mA / 100) * p.MB)} g</b>`],
    q: (p) => `What mass of ${p.MB === 56 ? 'calcium oxide (M = 56)' : 'carbon dioxide (M = 44)'} forms when ${p.mA} g of calcium carbonate (M = 100) is heated? (CaCO₃ → CaO + CO₂)`, pr: ['100 g of CaCO₃ gives how much CaO (M = 56)?', ['100 g', '56 g', '44 g'], 1, '1 mol CaCO₃ → 1 mol CaO = 56 g.'],
    w: 'Mass → moles → ratio → moles → mass.', an: 'Like a recipe: 1 bag of flour makes 20 loaves, so 3 bags make 60.', why: 'Factories calculate how much raw material makes a given amount of product.',
    u: [['Lime kilns', 'Lime makers know 100 kg of limestone gives about 56 kg of lime.'], ['Fertiliser plants', 'Engineers calculate tonnes of ammonia needed for urea.'], ['Cement', 'Cement factories balance limestone and clay by mass.']],
    how: ['Mass of A ÷ molar mass = moles.', 'Use the ratio from the equation.', 'Moles × molar mass of B.'], mi: ['Skipping moles and using masses directly in the ratio.'],
    ex: [['Kiln', 'Making lime', '500 g of limestone is heated (product CaO, 56).', { mA: 500, MB: 56 }], ['Kiln', 'CO₂ released', '1 000 g of limestone releases CO₂ (44).', { mA: 1000, MB: 44 }, 'factory'], ['School lab', 'Small sample', '50 g of marble chips is heated (CaO).', { mA: 50, MB: 56 }, 'lab']] });

  F({ id: 'gl-to-mol', s: 'chemistry', t: 'Solutions · Concentration', y: 'S2', title: 'g/L to mol/L', sc: 'lab',
    f: `c (mol/L) = ${fr(v('g', 'c (g/L)'), v('M'))}`, sum: 'Concentration can be given in grams per litre or moles per litre. Divide by the molar mass to switch.',
    v: [['c (g/L)', 'Concentration in grams per litre', 'g/L', 'g'], ['M', 'Molar mass', 'g/mol']],
    p: [['g', 'Concentration', 1, 300, 1, 58, 'g/L'], ['M', 'Molar mass (NaCl 58.5, NaOH 40, glucose 180)', 18, 300, 0.5, 58.5, 'g/mol']],
    o: (p) => [['Concentration', p.g / p.M, 'mol/L']], st: (p) => [`c = ${p.g} ÷ ${f(p.M)} = <b>${f(p.g / p.M, 4)} mol/L</b>`],
    q: (p) => `A solution contains ${p.g} g/L of a substance with M = ${f(p.M)} g/mol. What is its concentration in mol/L?`, pr: ['40 g/L of NaOH (M = 40) is…', ['1 mol/L', '40 mol/L', '0.025 mol/L'], 0, '40 ÷ 40 = 1 mol/L.'],
    w: 'mol/L = g/L ÷ molar mass.', an: 'Turning “kg of rice per sack” into “cups per sack”.', why: 'Chemists, doctors and water engineers switch between these units all the time.',
    u: [['Drip bags', 'Saline drips are 9 g/L NaCl, about 0.154 mol/L.'], ['Water quality', 'Labs report minerals in mg/L and convert to mol for calculations.'], ['Sports drinks', 'Sugar and salt levels are matched to body fluids.']],
    how: ['Divide grams per litre by the molar mass.'], mi: ['Multiplying by the molar mass.'],
    ex: [['Hospital', 'Saline drip', 'A drip contains 9 g/L of NaCl (M = 58.5).', { g: 9, M: 58.5 }, 'clinic'], ['Lab', 'Caustic soda', 'A solution has 20 g/L NaOH (M = 40).', { g: 20, M: 40 }], ['Hospital', 'Glucose drip', 'A drip has 50 g/L glucose (M = 180).', { g: 50, M: 180 }, 'clinic']] });

  F({ id: 'average-rate', s: 'chemistry', t: 'Rates of reaction', y: 'S2', title: 'Average rate of reaction', sc: 'lab',
    f: `rate = ${fr(v('a', 'amount of product'), v('t', 'time'))}`, sum: 'The average rate is how much product forms (or reactant is used) per second.',
    v: [['amount', 'Gas volume produced', 'cm³', 'a'], ['time', 'Time taken', 's', 't']],
    p: [['a', 'Gas produced', 5, 500, 5, 60, 'cm³'], ['t', 'Time', 5, 600, 5, 30, 's']],
    o: (p) => [['Average rate', p.a / p.t, 'cm³/s']], st: (p) => [`rate = ${p.a} ÷ ${p.t} = <b>${f(p.a / p.t)} cm³/s</b>`],
    q: (p) => `A reaction gives ${p.a} cm³ of gas in ${p.t} s. What is the average rate?`, pr: ['Which reaction is faster: 40 cm³ in 20 s or 60 cm³ in 60 s?', ['First', 'Second', 'Same'], 0, '2 cm³/s vs 1 cm³/s.'],
    w: 'Rate = amount ÷ time.', an: 'Like speed, but for making products.', why: 'Rates matter for cooking, medicines, rusting and factories.',
    u: [['Baking', 'Baking powder must release gas at the right rate as dough heats.'], ['Factories', 'Catalysts raise rates so plants make more product per hour.'], ['Food storage', 'Fridges slow the rate of decay reactions.']],
    how: ['Measure the product formed.', 'Divide by the time.'], mi: ['Dividing time by amount.'],
    ex: [['School lab', 'Magnesium in acid', 'Magnesium gives 90 cm³ of hydrogen in 45 s.', { a: 90, t: 45 }], ['Kitchen', 'Baking soda and vinegar', '120 cm³ of CO₂ forms in 20 s.', { a: 120, t: 20 }, 'kitchen'], ['Lab', 'Catalyst test', 'Hydrogen peroxide gives 200 cm³ of oxygen in 50 s with MnO₂.', { a: 200, t: 50 }]] });

  F({ id: 'purity', s: 'chemistry', t: 'Purity', y: 'S2', title: 'Percentage purity', sc: 'factory',
    f: `% purity = ${fr(v('p', 'mass of pure substance'), v('s', 'mass of sample'))} × 100`, sum: 'Natural materials and products often contain impurities. Purity tells how much of the sample is the substance you want.',
    v: [['pure', 'Mass of pure substance', 'g', 'p'], ['sample', 'Mass of the sample', 'g', 's']],
    p: [['p', 'Pure substance', 1, 1000, 1, 85, 'g'], ['s', 'Sample', 1, 1000, 1, 100, 'g']], ok: (p) => p.p <= p.s,
    o: (p) => [['Purity', (100 * p.p) / p.s, '%']], st: (p) => [`purity = ${p.p} ÷ ${p.s} × 100 = <b>${f((100 * p.p) / p.s)} %</b>`],
    q: (p) => `A ${p.s} g sample contains ${p.p} g of the pure substance. What is its percentage purity?`, pr: ['50 g of ore contains 35 g of tin oxide. Purity?', ['70 %', '35 %', '143 %'], 0, '35 ÷ 50 × 100 = 70 %.'],
    w: 'Purity = pure mass ÷ sample mass × 100.', an: 'A bag of rice with some stones: how much is really rice?', why: 'Medicines, metals, ores and food must meet purity standards.',
    u: [['Mining in Rwanda', 'Tin and tungsten ores are graded by purity before export.'], ['Medicines', 'Tablets must contain the stated purity of active ingredient.'], ['Gold', 'Gold buyers test purity (carats) before paying.']],
    how: ['Divide the pure mass by the sample mass.', '× 100.'], mi: ['Dividing the sample by the pure mass.'],
    ex: [['Mine', 'Tin ore', 'A 200 g cassiterite sample contains 150 g of tin oxide.', { p: 150, s: 200 }], ['Pharmacy', 'A tablet', 'A 500 mg tablet contains 480 mg of active drug (use g ×1 000).', { p: 480, s: 500 }, 'clinic'], ['Salt works', 'Rock salt', '1 000 g of rock salt contains 920 g of NaCl.', { p: 920, s: 1000 }, 'out']] });

  F({ id: 'gas-density', s: 'chemistry', t: 'Gases', y: 'S2', title: 'Is a gas lighter or heavier than air?', sc: 'out',
    f: `relative density = ${fr(v('M', 'M<sub>r</sub> of gas'), '29')}`, sum: 'Air has an average molar mass of about 29 g/mol. Gases with smaller Mr rise; gases with larger Mr sink and collect low down.',
    v: [['M<sub>r</sub>', 'Relative molecular mass of the gas', '', 'M']],
    p: [['M', 'Mr of gas (H₂ 2, He 4, CH₄ 16, CO₂ 44, LPG 44–58)', 2, 120, 1, 44, '']],
    o: (p) => [['Density compared with air', p.M / 29, '× air']], st: (p) => [`${p.M} ÷ 29 = <b>${f(p.M / 29, 3)}</b>`, p.M < 29 ? '!Less than 1: the gas rises in air.' : '!More than 1: the gas sinks and collects near the floor.'],
    q: (p) => `A gas has Mr = ${p.M}. How many times as dense as air is it? (air ≈ 29)`, pr: ['Cooking gas (LPG, Mr ≈ 50) leaks in a kitchen. Where does it collect?', ['Near the ceiling', 'Near the floor', 'Spreads evenly at once'], 1, '50 ÷ 29 ≈ 1.7, heavier than air.'],
    w: 'Relative density = Mr ÷ 29.', an: 'A helium balloon floats; a CO₂-filled balloon drops.', why: 'It tells where leaking gases collect, which matters for safety.',
    u: [['Gas safety', 'LPG leaks sink to the floor, so ventilate low down and never light a flame.'], ['Balloons', 'Helium (Mr 4) lifts weather balloons.'], ['Lake Nyos (1986)', 'Heavy CO₂ released from a lake flowed downhill and suffocated people in valleys.']],
    how: ['Find the Mr of the gas.', 'Divide by 29.'], mi: ['Comparing with oxygen (32) instead of air (29).'],
    ex: [['Kitchen', 'LPG leak', 'Butane in LPG has Mr 58.', { M: 58 }, 'kitchen'], ['Festival', 'Helium balloon', 'Helium has Mr 4.', { M: 4 }], ['Biogas', 'Methane', 'Methane in biogas has Mr 16.', { M: 16 }, 'farm']] });

  F({ id: 'simultaneous', s: 'computing', t: 'Mathematics · Algebra', y: 'S2', title: 'Simultaneous equations', sc: 'market',
    f: `x + y = ${v('s')} ,&nbsp; ${v('a')}x + ${v('b')}y = ${v('T')}`, sum: 'Two equations with two unknowns can be solved together. Example: x pens and y books cost a total, and there are s items altogether.',
    v: [['s', 'Total number of items', ''], ['a', 'Price of item x', 'RWF'], ['b', 'Price of item y', 'RWF'], ['T', 'Total cost', 'RWF']],
    p: [['s', 'Total items', 2, 40, 1, 10, ''], ['a', 'Price of a pen', 100, 1000, 50, 200, 'RWF'], ['b', 'Price of a book', 200, 3000, 50, 800, 'RWF'], ['T', 'Total paid', 200, 60000, 100, 4400, 'RWF']], ok: (p) => p.a !== p.b && Number.isInteger((p.T - p.a * p.s) / (p.b - p.a)) && (p.T - p.a * p.s) / (p.b - p.a) >= 0 && (p.T - p.a * p.s) / (p.b - p.a) <= p.s, gen: (R) => { const s = R(5, 30, 1), a = R(2, 10, 1) * 50, b = a + R(1, 20, 1) * 50, y = R(0, s, 1); return { s, a, b, T: a * (s - y) + b * y }; },
    o: (p) => [['Books (y)', (p.T - p.a * p.s) / (p.b - p.a), ''], ['Pens (x)', p.s - (p.T - p.a * p.s) / (p.b - p.a), '']], st: (p) => [`x = ${p.s} − y`, `${p.a}(${p.s} − y) + ${p.b}y = ${p.T}`, `${p.b - p.a}y = ${p.T - p.a * p.s} → y = <b>${f((p.T - p.a * p.s) / (p.b - p.a))}</b>`, `x = ${f(p.s - (p.T - p.a * p.s) / (p.b - p.a))}`],
    q: (p) => `${p.s} items (pens at ${p.a} RWF and books at ${p.b} RWF) cost ${p.T} RWF altogether. How many books were bought?`, pr: ['x + y = 10 and x − y = 4. x = ?', ['7', '3', '6'], 0, 'Add: 2x = 14, x = 7.'],
    w: 'Solve one equation for x, put it into the other.', an: 'Two clues together pin down two unknowns, like a detective.', why: 'Business, mixing and planning problems often have two unknowns.',
    u: [['Shops', 'Work out how many of two products were sold from totals.'], ['Farming', 'Mix two feeds to reach a target protein and mass.'], ['Ticket sales', 'Find adult and child tickets sold from totals.']],
    how: ['Make x the subject of one equation.', 'Substitute into the other.', 'Solve for y, then x.'], mi: ['Substituting into the same equation you rearranged.'],
    ex: [['School', 'Pens and books', '10 items: pens 200 RWF, books 800 RWF, total 4 400 RWF.', { s: 10, a: 200, b: 800, T: 4400 }, 'school'], ['Stadium', 'Tickets', '50 tickets: child 500 RWF, adult 1 000 RWF, total 40 000 RWF.', { s: 50, a: 500, b: 1000, T: 40000 }, 'sport'], ['Market', 'Fruit', '20 fruits: oranges 100 RWF, mangoes 300 RWF, total 3 600 RWF.', { s: 20, a: 100, b: 300, T: 3600 }]] });

  F({ id: 'cone-volume', s: 'computing', t: 'Mathematics · Volume', y: 'S2', title: 'Volume of a cone and pyramid', sc: 'farm',
    f: `${v('V')} = ⅓ × π${v('r')}² × ${v('h')}`, sum: 'A cone holds exactly one third of a cylinder with the same base and height. Pyramids follow the same ⅓ rule.',
    v: [['V', 'Volume', 'm³'], ['r', 'Base radius', 'm'], ['h', 'Height', 'm']],
    p: [['r', 'Radius', 0.1, 10, 0.1, 2, 'm'], ['h', 'Height', 0.1, 10, 0.1, 1.5, 'm']],
    o: (p) => [['Volume', (Math.PI * p.r * p.r * p.h) / 3, 'm³']], st: (p) => [`V = ⅓ × π × ${f(p.r)}² × ${f(p.h)}`, `= <b>${f((Math.PI * p.r * p.r * p.h) / 3)} m³</b>`],
    q: (p) => `A cone-shaped heap of sand has a radius of ${f(p.r)} m and a height of ${f(p.h)} m. What is its volume? (π = 3.1416)`, pr: ['A cone and a cylinder have the same base and height. The cone holds…', ['the same', 'half', 'one third'], 2, 'V(cone) = ⅓ V(cylinder).'],
    w: 'Cone volume = ⅓ × base area × height.', an: 'Three cones of water fill one matching cylinder.', why: 'Heaps of grain or sand, funnels and roofs are cone-shaped.',
    u: [['Grain heaps', 'Traders estimate how much maize is in a heap.'], ['Sand for building', 'Builders estimate sand heaps in m³ to order lorries.'], ['Round huts', 'Conical thatched roofs are measured to buy grass or iron sheets.']],
    how: ['Square the radius.', 'Multiply by π and the height.', 'Divide by 3.'], mi: ['Forgetting the ⅓.'],
    ex: [['Farm', 'Maize heap', 'A maize heap has radius 1.5 m and height 1.2 m.', { r: 1.5, h: 1.2 }], ['Building site', 'Sand heap', 'A sand heap has radius 2 m and height 1.5 m.', { r: 2, h: 1.5 }, 'out'], ['Kitchen', 'A funnel', 'A funnel has radius 0.1 m and height 0.15 m.', { r: 0.1, h: 0.15 }, 'kitchen']] });

  F({ id: 'surface-area', s: 'computing', t: 'Mathematics · Surface area', y: 'S2', title: 'Surface area of a cuboid', sc: 'room',
    f: `${v('S')} = 2(${v('l')}${v('w')} + ${v('l')}${v('h')} + ${v('w')}${v('h')})`, sum: 'A cuboid has six rectangular faces in three matching pairs. Add their areas.',
    v: [['S', 'Surface area', 'm²'], ['l', 'Length', 'm'], ['w', 'Width', 'm'], ['h', 'Height', 'm']],
    p: [['l', 'Length', 0.5, 20, 0.5, 6, 'm'], ['w', 'Width', 0.5, 20, 0.5, 4, 'm'], ['h', 'Height', 0.5, 10, 0.5, 3, 'm']],
    o: (p) => [['Surface area', 2 * (p.l * p.w + p.l * p.h + p.w * p.h), 'm²']], st: (p) => [`lw = ${f(p.l * p.w)}, lh = ${f(p.l * p.h)}, wh = ${f(p.w * p.h)}`, `S = 2 × ${f(p.l * p.w + p.l * p.h + p.w * p.h)} = <b>${f(2 * (p.l * p.w + p.l * p.h + p.w * p.h))} m²</b>`],
    q: (p) => `A box is ${f(p.l)} m × ${f(p.w)} m × ${f(p.h)} m. What is its total surface area?`, pr: ['A 1 m cube has a surface area of…', ['1 m²', '6 m²', '4 m²'], 1, '6 faces × 1 m² = 6 m².'],
    w: 'Surface area = 2(lw + lh + wh).', an: 'The amount of wrapping paper needed to cover a box.', why: 'Painting rooms, making boxes and insulating tanks need surface area.',
    u: [['Painting', 'Painters work out wall and ceiling areas to buy paint.'], ['Packaging', 'Factories design boxes using as little cardboard as possible.'], ['Water tanks', 'Insulation for tanks is bought by surface area.']],
    how: ['Find the three different face areas.', 'Add them.', 'Double.'], mi: ['Adding only three faces.'],
    ex: [['Home', 'Painting a room', 'A room is 5 m × 4 m × 3 m (all six surfaces).', { l: 5, w: 4, h: 3 }], ['Factory', 'Cardboard box', 'A box is 0.5 m × 0.4 m × 0.3 m.', { l: 0.5, w: 0.4, h: 0.3 }, 'factory'], ['Farm', 'Water tank', 'A tank is 2 m × 1 m × 1.5 m.', { l: 2, w: 1, h: 1.5 }, 'farm']] });

  F({ id: 'speed-units', s: 'computing', t: 'Mathematics · Units', y: 'S2', title: 'Converting km/h and m/s', sc: 'road',
    f: `m/s = ${fr(v('k', 'km/h'), '3.6')}`, sum: '1 km/h = 1 000 m per 3 600 s, so divide km/h by 3.6 to get m/s (and multiply to go back).',
    v: [['km/h', 'Speed in kilometres per hour', 'km/h', 'k']], p: [['k', 'Speed', 1, 300, 1, 72, 'km/h']],
    o: (p) => [['Speed', p.k / 3.6, 'm/s']], st: (p) => [`${p.k} ÷ 3.6 = <b>${f(p.k / 3.6)} m/s</b>`],
    q: (p) => `Convert ${p.k} km/h to m/s.`, pr: ['90 km/h in m/s is…', ['25 m/s', '324 m/s', '9 m/s'], 0, '90 ÷ 3.6 = 25.'],
    w: 'km/h ÷ 3.6 = m/s.', an: 'An hour is 3 600 seconds and a km is 1 000 metres; 3 600 ÷ 1 000 = 3.6.', why: 'Road signs use km/h but physics formulas need m/s.',
    u: [['Speed limits', 'A 40 km/h school zone is about 11 m/s.'], ['Athletics', 'A sprinter at 10 m/s runs 36 km/h.'], ['Wind speed', 'Weather reports give wind in km/h or m/s.']],
    how: ['Divide km/h by 3.6.'], mi: ['Multiplying by 3.6 when going to m/s.'],
    ex: [['Road', 'Town speed limit', 'The speed limit in town is 40 km/h.', { k: 40 }], ['Highway', 'Bus on highway', 'A bus travels at 80 km/h.', { k: 80 }], ['Sky', 'Passenger plane', 'A plane cruises at 900 km/h.', { k: 900 }, 'space']] });

  F({ id: 'two-events', s: 'computing', t: 'Mathematics · Probability', y: 'S2', title: 'Probability of two independent events', sc: 'sport',
    f: `P(A and B) = ${v('a', 'P(A)')} × ${v('b', 'P(B)')}`, sum: 'If two events do not affect each other, the chance of both happening is the product of their chances.',
    v: [['P(A)', 'Chance of A', '', 'a'], ['P(B)', 'Chance of B', '', 'b']],
    p: [['a', 'P(A)', 0.05, 1, 0.05, 0.5, ''], ['b', 'P(B)', 0.05, 1, 0.05, 0.5, '']],
    o: (p) => [['P(A and B)', p.a * p.b, ''], ['As a percentage', p.a * p.b * 100, '%']], st: (p) => [`P = ${f(p.a)} × ${f(p.b)} = <b>${f(p.a * p.b, 4)}</b>`],
    q: (p) => `The chance of A is ${f(p.a)} and of B is ${f(p.b)}, independently. What is the chance of both?`, tol: 0.01, abs: 0.001, pr: ['Two coins: chance of two heads?', ['½', '¼', '1'], 1, '½ × ½ = ¼.'],
    w: 'Both happen: multiply the chances.', an: 'Two separate coin tosses: half of the half.', why: 'It predicts genetics, quality control and risks that combine.',
    u: [['Genetics', 'Each parent passes a gene with probability ½; both = ¼.'], ['Quality checks', 'Two independent checks both missing a fault is very unlikely.'], ['Weather and sport', 'Chance of rain on both match days.']],
    how: ['Check the events are independent.', 'Multiply the probabilities.'], mi: ['Adding instead of multiplying.'],
    ex: [['Game', 'Two coins', 'Toss two coins: P(head) = 0.5 each.', { a: 0.5, b: 0.5 }], ['Football', 'Two penalties', 'A player scores a penalty with chance 0.8. Two in a row?', { a: 0.8, b: 0.8 }], ['Farm', 'Two seeds', 'Each seed sprouts with chance 0.7. Both sprout?', { a: 0.7, b: 0.7 }, 'farm']] });

  F({ id: 'weighted-mean', s: 'computing', t: 'Mathematics · Statistics', y: 'S2', title: 'Weighted average', sc: 'school',
    f: `mean = ${fr(v('a') + v('wa', 'w<sub>a</sub>') + ' + ' + v('b') + v('wb', 'w<sub>b</sub>'), v('wa', 'w<sub>a</sub>') + ' + ' + v('wb', 'w<sub>b</sub>'))}`, sum: 'When some values count more than others, multiply each by its weight, add, and divide by the total weight.',
    v: [['a', 'Mark A', '%'], ['b', 'Mark B', '%'], ['w<sub>a</sub>', 'Weight of A', '%', 'wa'], ['w<sub>b</sub>', 'Weight of B', '%', 'wb']],
    p: [['a', 'Coursework mark', 0, 100, 1, 70, '%'], ['wa', 'Coursework weight', 5, 95, 5, 40, '%'], ['b', 'Exam mark', 0, 100, 1, 55, '%'], ['wb', 'Exam weight', 5, 95, 5, 60, '%']],
    o: (p) => [['Final mark', (p.a * p.wa + p.b * p.wb) / (p.wa + p.wb), '%']], st: (p) => [`(${p.a} × ${p.wa} + ${p.b} × ${p.wb}) ÷ ${p.wa + p.wb}`, `= <b>${f((p.a * p.wa + p.b * p.wb) / (p.wa + p.wb))} %</b>`],
    q: (p) => `Coursework (${p.wa} %) scored ${p.a} % and the exam (${p.wb} %) scored ${p.b} %. What is the weighted final mark?`, pr: ['Exam 80 % (weight 3) and test 50 % (weight 1). Weighted mean?', ['65 %', '72.5 %', '80 %'], 1, '(240 + 50) ÷ 4 = 72.5.'],
    w: 'Multiply by weights, add, divide by total weight.', an: 'A big exam counts more than a small quiz.', why: 'Final grades, price indexes and averages of groups of different sizes use weights.',
    u: [['School reports', 'Final marks combine coursework and exams with weights.'], ['Price index', 'Food prices are weighted by how much families spend on each item.'], ['Survey results', 'Results are weighted so each region counts fairly.']],
    how: ['Multiply each value by its weight.', 'Add.', 'Divide by the sum of weights.'], mi: ['Taking a simple average.'],
    ex: [['School', 'Final grade', 'Coursework 75 % (weight 30) and exam 60 % (weight 70).', { a: 75, wa: 30, b: 60, wb: 70 }], ['Cooperative', 'Average price', 'Coffee sold: 300 kg at 3 000 and 700 kg at 2 500 RWF/kg (prices as marks).', { a: 3000, wa: 300, b: 2500, wb: 700 }, 'farm'], ['University', 'GPA', 'A 3-credit course at 80 % and a 1-credit course at 60 %.', { a: 80, wa: 3, b: 60, wb: 1 }]] });

  F({ id: 'sum-to-n', s: 'computing', t: 'Computing · Algorithms', y: 'S2', title: 'Sum of 1 to n (Gauss’s trick)', sc: 'school',
    f: `1 + 2 + … + ${v('n')} = ${fr(v('n') + '(' + v('n') + ' + 1)', '2')}`, sum: 'Pair the first and last numbers: each pair adds to n + 1, and there are n ÷ 2 pairs. A formula replaces a long loop.',
    v: [['n', 'Last number', '']], p: [['n', 'n', 1, 1000, 1, 100, '']],
    o: (p) => [['Sum', (p.n * (p.n + 1)) / 2, '']], st: (p) => [`${p.n} × ${p.n + 1} ÷ 2 = <b>${(p.n * (p.n + 1)) / 2}</b>`, '!A loop adding one number at a time does n steps; the formula does it in one.'],
    q: (p) => `What is 1 + 2 + 3 + … + ${p.n}?`, pr: ['1 + 2 + … + 10 = ?', ['55', '100', '45'], 0, '10 × 11 ÷ 2 = 55.'],
    w: 'Sum = n(n + 1) ÷ 2.', an: 'Young Gauss paired 1 + 100, 2 + 99… 50 pairs of 101.', why: 'Smart formulas make computer programs much faster than brute force.',
    u: [['Carl Gauss', 'As a schoolboy, Gauss added 1 to 100 in seconds with this trick.'], ['Programming', 'Programmers replace slow loops with formulas to save time.'], ['Seating', 'Triangle seating (1, 2, 3… seats per row) totals with this formula.']],
    how: ['Multiply n by n + 1.', 'Divide by 2.'], mi: ['Forgetting to divide by 2.'],
    ex: [['School', 'Gauss’s puzzle', 'Add the numbers from 1 to 100.', { n: 100 }], ['Stadium', 'Triangle seating', 'A stand has 1 seat in row 1, up to 30 in row 30.', { n: 30 }, 'sport'], ['Savings', 'Saving challenge', 'Save 1 RWF on day 1, 2 RWF on day 2… up to day 365 (RWF).', { n: 365 }, 'market']] });

  F({ id: 'password-combos', s: 'computing', t: 'Computing · Cyber security', y: 'S2', title: 'How many passwords are possible?', sc: 'phone',
    f: `combinations = ${v('c', 'characters')}<sup>${v('L', 'length')}</sup>`, sum: 'Each position in a password can be any of c characters, so the number of possible passwords is c multiplied by itself L times.',
    v: [['characters', 'Different characters allowed', '', 'c'], ['length', 'Password length', '', 'L']],
    p: [['c', 'Characters (digits 10, letters 26, mixed 62)', 10, 94, 1, 10, ''], ['L', 'Length', 1, 16, 1, 4, '']],
    o: (p) => [['Possible passwords', p.c ** p.L, '']], st: (p) => [`${p.c}^${p.L} = <b>${p.c ** p.L > 1e9 ? (p.c ** p.L).toExponential(3) : f(p.c ** p.L)}</b>`, '!Longer passwords grow much faster than adding more characters.'],
    q: (p) => `A code uses ${p.c} possible characters and is ${p.L} characters long. How many codes are possible?`, ok: (p) => p.c ** p.L < 1e12, tol: 0.001, pr: ['A 4-digit PIN (0–9) has how many combinations?', ['40', '10 000', '1 000'], 1, '10⁴ = 10 000.'],
    w: 'Combinations = characters ^ length.', an: 'A combination lock with more wheels takes far longer to guess.', why: 'Strong passwords protect mobile money, email and school accounts.',
    u: [['Mobile money PINs', 'A 4-digit PIN has 10 000 combinations, so lockouts after a few wrong tries matter.'], ['Wi-Fi passwords', 'Long passphrases make guessing practically impossible.'], ['Two-factor codes', '6-digit codes have a million combinations and change every 30 s.']],
    how: ['Count the possible characters.', 'Raise to the power of the length.'], mi: ['Multiplying characters by length.'],
    ex: [['Phone', 'Phone PIN', 'A 6-digit PIN uses digits 0–9.', { c: 10, L: 6 }], ['School', 'Lowercase password', 'A password uses 26 lowercase letters, 8 long.', { c: 26, L: 8 }, 'school'], ['Bank', 'Mixed password', 'A password uses 62 letters and digits, 6 long.', { c: 62, L: 6 }, 'room']] });

  F({ id: 'pie-angle', s: 'computing', t: 'Mathematics · Statistics', y: 'S2', title: 'Angles in a pie chart', sc: 'school',
    f: `angle = ${fr(v('x', 'value'), v('T', 'total'))} × 360°`, sum: 'Each slice of a pie chart has an angle proportional to its share of the total.',
    v: [['value', 'Value for this slice', '', 'x'], ['total', 'Total of all values', '', 'T']],
    p: [['x', 'Value', 1, 500, 1, 45, ''], ['T', 'Total', 10, 1000, 10, 180, '']], ok: (p) => p.x <= p.T,
    o: (p) => [['Angle', (p.x / p.T) * 360, '°']], st: (p) => [`${p.x} ÷ ${p.T} × 360 = <b>${f((p.x / p.T) * 360)}°</b>`],
    q: (p) => `In a survey of ${p.T} people, ${p.x} chose football. What angle should its pie-chart slice have?`, pr: ['25 % of a pie chart is how many degrees?', ['25°', '90°', '180°'], 1, '0.25 × 360 = 90°.'],
    w: 'Angle = value ÷ total × 360°.', an: 'Cutting a round cake fairly between groups of different sizes.', why: 'Pie charts show shares clearly in reports and news.',
    u: [['Budgets', 'Government budgets show spending shares in pie charts.'], ['Elections', 'Vote shares are often shown as pie charts.'], ['School surveys', 'Pupils present survey results this way.']],
    how: ['Divide the value by the total.', 'Multiply by 360.'], mi: ['Multiplying by 100 instead of 360.'],
    ex: [['School', 'Favourite sport', '60 of 240 pupils chose football.', { x: 60, T: 240 }], ['Farm', 'Land use', '3 of 12 hectares are used for beans.', { x: 3, T: 12 }, 'farm'], ['Family', 'Budget', '40 000 of a 160 000 RWF budget is spent on food.', { x: 40000, T: 160000 }, 'market']] });

  /* =========================== SENIOR 3 =========================== */
  F({ id: 'wire-resistance', s: 'physics', t: 'Electricity · Resistivity', y: 'S3', title: 'Resistance of a wire', sc: 'power',
    f: `${v('R')} = ${fr(v('rho', 'ρ') + v('L'), v('A'))}`, sum: 'Longer and thinner wires resist current more. The material’s resistivity ρ sets how good a conductor it is.',
    v: [['R', 'Resistance', 'Ω'], ['ρ', 'Resistivity (copper 1.7, aluminium 2.8)', '×10⁻⁸ Ω m', 'rho'], ['L', 'Length', 'm'], ['A', 'Cross-section area', 'mm²']],
    p: [['rho', 'Resistivity', 1, 120, 0.1, 1.7, '×10⁻⁸ Ω m'], ['L', 'Length', 1, 1000, 1, 100, 'm'], ['A', 'Cross-section', 0.5, 50, 0.5, 2.5, 'mm²']],
    o: (p) => [['Resistance', (p.rho * 1e-8 * p.L) / (p.A * 1e-6), 'Ω']], st: (p) => [`R = ${f(p.rho)}×10⁻⁸ × ${p.L} ÷ (${f(p.A)}×10⁻⁶)`, `= <b>${f((p.rho * 1e-8 * p.L) / (p.A * 1e-6), 4)} Ω</b>`],
    q: (p) => `A ${p.L} m wire has resistivity ${f(p.rho)}×10⁻⁸ Ω m and cross-section ${f(p.A)} mm². What is its resistance?`, pr: ['Doubling the thickness (area) of a wire makes its resistance…', ['double', 'half', 'the same'], 1, 'R ∝ 1/A.'],
    w: 'R = resistivity × length ÷ area.', an: 'A long, narrow corridor is harder to walk through than a short wide one.', why: 'Electricians choose wire thickness so cables do not overheat.',
    u: [['House wiring', 'Thicker cables (e.g. 2.5 mm²) are used for sockets that carry more current.'], ['Power lines', 'Aluminium is used for long lines: light and a good conductor.'], ['Heaters', 'Nichrome (high ρ) wire gets hot in kettles and heaters.']],
    how: ['Convert mm² to m² (× 10⁻⁶).', 'Multiply ρ by L.', 'Divide by A.'], mi: ['Forgetting to convert mm² to m².'],
    ex: [['Home', 'Extension cable', 'A 20 m copper cable (ρ = 1.7) of 1.5 mm².', { rho: 1.7, L: 20, A: 1.5 }, 'room'], ['Power line', 'Aluminium line', 'A 1 000 m aluminium line (ρ = 2.8) of 50 mm².', { rho: 2.8, L: 1000, A: 50 }], ['Kettle', 'Heating element', '2 m of nichrome (ρ = 110) of 0.5 mm².', { rho: 110, L: 2, A: 0.5 }, 'kitchen']] });

  F({ id: 'energy-qv', s: 'physics', t: 'Electricity · Energy', y: 'S3', title: 'Energy transferred by charge (W = QV)', sc: 'night',
    f: `${v('W')} = ${v('Q')} × ${v('V')}`, sum: 'Voltage is the energy given to each coulomb of charge. The energy transferred is charge × voltage.',
    v: [['W', 'Energy', 'J'], ['Q', 'Charge', 'C'], ['V', 'Voltage', 'V']],
    p: [['Q', 'Charge', 1, 5000, 1, 600, 'C'], ['V', 'Voltage', 1, 240, 0.5, 12, 'V']],
    o: (p) => [['Energy', p.Q * p.V, 'J']], st: (p) => [`W = ${p.Q} × ${f(p.V)} = <b>${f(p.Q * p.V)} J</b>`],
    q: (p) => `${p.Q} C of charge passes through a ${f(p.V)} V lamp. How much energy is transferred?`, pr: ['10 C through 12 V transfers…', ['120 J', '1.2 J', '22 J'], 0, 'W = 10 × 12 = 120 J.'],
    w: 'Energy = charge × voltage.', an: 'Each coulomb is a truck carrying V joules of energy.', why: 'It links battery voltage to how much energy devices receive.',
    u: [['Solar batteries', '12 V batteries give 12 J to every coulomb.'], ['Defibrillators', 'They deliver a set energy by charging to a high voltage.'], ['Phones', 'A 3.7 V phone battery gives each coulomb 3.7 J.']],
    how: ['Multiply charge by voltage.'], mi: ['Using current instead of charge.'],
    ex: [['Home', 'Solar lamp', '7 200 C passes through a 12 V lamp in a night.', { Q: 7200, V: 12 }], ['Phone', 'Phone use', '1 000 C flows from a 3.7 V battery.', { Q: 1000, V: 3.7 }, 'phone'], ['Torch', 'Torch bulb', '300 C passes through a 4.5 V torch bulb.', { Q: 300, V: 4.5 }]] });

  F({ id: 'pressure-law', s: 'physics', t: 'Gases · Pressure law', y: 'S3', title: 'Pressure law (pressure and temperature)', sc: 'road',
    f: `${fr(v('P1', 'P₁'), v('T1', 'T₁'))} = ${fr(v('P2', 'P₂'), v('T2', 'T₂'))}`, sum: 'For a fixed volume of gas, pressure rises with temperature (in kelvin). Hot tyres have higher pressure.',
    v: [['P₁', 'Starting pressure', 'kPa', 'P1'], ['T₁', 'Starting temperature', '°C', 'T1'], ['T₂', 'New temperature', '°C', 'T2'], ['P₂', 'New pressure', 'kPa', 'P2']],
    p: [['P1', 'Starting pressure', 100, 400, 10, 220, 'kPa'], ['T1', 'Starting temperature', -10, 50, 1, 20, '°C'], ['T2', 'New temperature', -10, 120, 1, 60, '°C']],
    o: (p) => [['New pressure', (p.P1 * (p.T2 + 273)) / (p.T1 + 273), 'kPa']], st: (p) => [`T₁ = ${p.T1 + 273} K, T₂ = ${p.T2 + 273} K`, `P₂ = ${p.P1} × ${p.T2 + 273} ÷ ${p.T1 + 273} = <b>${f((p.P1 * (p.T2 + 273)) / (p.T1 + 273))} kPa</b>`],
    q: (p) => `A tyre is at ${p.P1} kPa at ${p.T1} °C. What is its pressure at ${p.T2} °C (same volume)?`, pr: ['A gas is heated from 27 °C to 327 °C at fixed volume. Pressure…', ['doubles', 'rises 12 times', 'stays the same'], 0, '300 K → 600 K, so P doubles.'],
    w: 'P ÷ T stays the same (T in kelvin).', an: 'Hot particles hit the walls harder and more often.', why: 'It explains tyre pressure, pressure cookers and why aerosol cans must not be heated.',
    u: [['Tyres', 'Drivers check pressure when tyres are cold, because it rises after driving.'], ['Pressure cookers', 'Higher pressure raises the boiling point so beans cook faster.'], ['Aerosol cans', 'Labels warn not to heat them: the pressure could burst the can.']],
    how: ['Change °C to K (+273).', 'P₂ = P₁ × T₂ ÷ T₁.'], mi: ['Using °C directly.'],
    ex: [['Road', 'Hot tyre', 'A tyre at 220 kPa and 20 °C heats to 50 °C.', { P1: 220, T1: 20, T2: 50 }], ['Kitchen', 'Pressure cooker', 'Air at 100 kPa and 25 °C is heated to 120 °C.', { P1: 100, T1: 25, T2: 120 }, 'kitchen'], ['Mountain', 'Cold morning', 'A tyre at 240 kPa and 25 °C cools to 5 °C.', { P1: 240, T1: 25, T2: 5 }]] });

  F({ id: 'mirror-magnification', s: 'physics', t: 'Light · Curved mirrors', y: 'S3', title: 'Magnification of a mirror or lens', sc: 'room',
    f: `${v('m')} = ${fr(v('vv', 'v'), v('u'))} = ${fr('image height', 'object height')}`, sum: 'Magnification compares the image distance with the object distance. m > 1 means a bigger image.',
    v: [['m', 'Magnification', ''], ['v', 'Image distance', 'cm', 'vv'], ['u', 'Object distance', 'cm']],
    p: [['vv', 'Image distance', 1, 200, 1, 60, 'cm'], ['u', 'Object distance', 1, 200, 1, 20, 'cm']],
    o: (p) => [['Magnification', p.vv / p.u, '×']], st: (p) => [`m = ${p.vv} ÷ ${p.u} = <b>${f(p.vv / p.u)} ×</b>`, p.vv > p.u ? '!Bigger than 1: the image is enlarged.' : '!Less than 1: the image is smaller.'],
    q: (p) => `An image forms ${p.vv} cm from a mirror when the object is ${p.u} cm away. What is the magnification?`, pr: ['Image 30 cm, object 10 cm. Magnification?', ['3', '0.33', '20'], 0, '30 ÷ 10 = 3.'],
    w: 'Magnification = image distance ÷ object distance.', an: 'How many times bigger the picture looks than the real thing.', why: 'Shaving mirrors, projectors and microscopes are designed for a chosen magnification.',
    u: [['Make-up mirrors', 'Concave mirrors give enlarged images when close.'], ['Projectors', 'A small slide is magnified onto a big screen.'], ['Car mirrors', 'Convex mirrors make smaller images but show a wider view.']],
    how: ['Divide image distance by object distance.'], mi: ['Dividing object distance by image distance.'],
    ex: [['Bathroom', 'Shaving mirror', 'Object 15 cm away, image 45 cm behind the mirror.', { vv: 45, u: 15 }], ['School', 'Projector', 'Slide 10 cm from the lens, image 200 cm away.', { vv: 200, u: 10 }, 'school'], ['Road', 'Car mirror', 'Object 100 cm away, image 20 cm behind.', { vv: 20, u: 100 }, 'road']] });

  F({ id: 'critical-angle', s: 'physics', t: 'Light · Total internal reflection', y: 'S3', title: 'Critical angle', sc: 'power',
    f: `sin ${v('c')} = ${fr('1', v('n'))}`, sum: 'Light inside glass or water hitting the surface at more than the critical angle reflects totally. This traps light in optical fibres.',
    v: [['c', 'Critical angle', '°'], ['n', 'Refractive index', '']],
    p: [['n', 'Refractive index', 1.05, 2.5, 0.01, 1.5, '']],
    o: (p) => [['Critical angle', (Math.asin(1 / p.n) * 180) / Math.PI, '°']], st: (p) => [`sin c = 1 ÷ ${f(p.n, 3)} = ${f(1 / p.n, 3)}`, `c = <b>${f((Math.asin(1 / p.n) * 180) / Math.PI)}°</b>`],
    q: (p) => `What is the critical angle for a material of refractive index ${f(p.n, 3)}?`, tol: 0.01, pr: ['Diamond has a high n (2.42). Its critical angle is…', ['small (about 24°)', 'large (about 70°)', '90°'], 0, 'sin c = 1/2.42 → c ≈ 24°, so light is trapped and sparkles.'],
    w: 'sin(critical angle) = 1 ÷ n.', an: 'Skimming a stone: at a shallow angle it bounces off the water.', why: 'Optical fibres carry internet using total internal reflection.',
    u: [['Fibre-optic internet', 'Light bounces along glass fibres with almost no loss.'], ['Endoscopes', 'Doctors see inside the body through fibre bundles.'], ['Diamonds', 'Cut diamonds trap light and sparkle.']],
    how: ['Calculate 1 ÷ n.', 'Take inverse sine.'], mi: ['Calculator in radians.'],
    ex: [['Internet', 'Glass fibre', 'Fibre glass has n = 1.5.', { n: 1.5 }], ['Swimming pool', 'Water', 'Water has n = 1.33.', { n: 1.33 }, 'lake'], ['Jewellery', 'Diamond', 'Diamond has n = 2.42.', { n: 2.42 }, 'room']] });

  F({ id: 'heater-time', s: 'physics', t: 'Heat · Electrical heating', y: 'S3', title: 'How long does a kettle take?', sc: 'kitchen',
    f: `${v('t')} = ${fr(v('m') + ' × ' + v('c') + ' × Δ' + v('T'), v('P'))}`, sum: 'The heater’s energy (P × t) warms the water (m c ΔT). Rearranging gives the heating time, ignoring losses.',
    v: [['t', 'Time', 's'], ['m', 'Mass of water', 'kg'], ['c', 'Specific heat (water 4 200)', 'J/kg°C'], ['ΔT', 'Temperature rise', '°C', 'T'], ['P', 'Power of the heater', 'W']],
    p: [['m', 'Water', 0.2, 5, 0.1, 1, 'kg'], ['T', 'Temperature rise', 5, 90, 1, 75, '°C'], ['P', 'Kettle power', 300, 3000, 100, 2000, 'W']],
    o: (p) => [['Time', (p.m * 4200 * p.T) / p.P, 's'], ['In minutes', (p.m * 4200 * p.T) / p.P / 60, 'min']], st: (p) => [`energy = ${f(p.m)} × 4 200 × ${p.T} = ${f(p.m * 4200 * p.T)} J`, `t = ${f(p.m * 4200 * p.T)} ÷ ${p.P} = <b>${f((p.m * 4200 * p.T) / p.P)} s</b>`],
    q: (p) => `A ${p.P} W kettle heats ${f(p.m)} kg of water by ${p.T} °C. How long does it take (no heat loss)? (c = 4 200 J/kg°C)`, pr: ['A bigger-power kettle boils the same water…', ['faster', 'slower', 'in the same time'], 0, 't = mcΔT ÷ P.'],
    w: 'Time = m × c × ΔT ÷ power.', an: 'A bigger fire boils the pot sooner.', why: 'It helps choose kettles, water heaters and solar heaters, and estimate electricity use.',
    u: [['Kettles', 'A 2 kW kettle boils 1 L in about 3 minutes.'], ['Water heaters', 'Hotels size heaters to warm showers in time.'], ['Solar water heaters', 'Rooftop heaters are compared by how fast they warm a tank.']],
    how: ['Energy = m × c × ΔT.', 'Divide by power.'], mi: ['Forgetting to change minutes to seconds when comparing.'],
    ex: [['Kitchen', 'Boiling 1 L', 'A 2 000 W kettle heats 1 kg of water from 25 °C to 100 °C.', { m: 1, T: 75, P: 2000 }], ['Hotel', 'Water heater', 'A 3 000 W heater warms 5 kg of water by 40 °C.', { m: 5, T: 40, P: 3000 }, 'room'], ['Office', 'Small kettle', 'A 1 200 W kettle heats 0.5 kg of water by 80 °C.', { m: 0.5, T: 80, P: 1200 }]] });

  F({ id: 'impulse', s: 'physics', t: 'Momentum · Impulse', y: 'S3', title: 'Force from change in momentum', sc: 'road',
    f: `${v('F')} = ${fr(v('m') + '(' + v('vv', 'v') + ' − ' + v('u') + ')', v('t'))}`, sum: 'The force needed to change momentum depends on how quickly it happens. Spreading a stop over more time means a smaller force.',
    v: [['F', 'Average force', 'N'], ['m', 'Mass', 'kg'], ['v', 'Final speed', 'm/s', 'vv'], ['u', 'Starting speed', 'm/s'], ['t', 'Time of impact', 's']],
    p: [['m', 'Mass', 1, 2000, 1, 70, 'kg'], ['u', 'Starting speed', 0, 40, 1, 15, 'm/s'], ['vv', 'Final speed', 0, 40, 1, 0, 'm/s'], ['t', 'Stopping time', 0.01, 2, 0.01, 0.1, 's']],
    o: (p) => [['Average force', Math.abs((p.m * (p.vv - p.u)) / p.t), 'N']], st: (p) => [`Δp = ${p.m} × (${p.vv} − ${p.u}) = ${p.m * (p.vv - p.u)} kg m/s`, `F = ${Math.abs(p.m * (p.vv - p.u))} ÷ ${f(p.t)} = <b>${f(Math.abs((p.m * (p.vv - p.u)) / p.t))} N</b>`],
    q: (p) => `A ${p.m} kg body goes from ${p.u} m/s to ${p.vv} m/s in ${f(p.t)} s. What is the size of the average force?`, pr: ['A helmet makes a crash stop take 3 times longer. The force on the head is…', ['3 times bigger', '3 times smaller', 'the same'], 1, 'Same Δp over 3× time → ⅓ force.'],
    w: 'Force = change in momentum ÷ time.', an: 'Catching an egg by moving your hands back gently.', why: 'Helmets, airbags and crumple zones save lives by making stops longer.',
    u: [['Moto helmets', 'Foam in helmets lengthens the stopping time of the head.'], ['Car airbags and seat belts', 'They stretch the stopping time in a crash, lowering the force.'], ['Sports', 'Goalkeepers pull the ball in to soften the catch.']],
    how: ['Find Δp = m(v − u).', 'Divide by the time.'], mi: ['Ignoring the time of impact.'],
    ex: [['Road', 'Moto rider with helmet', 'A 70 kg rider stops from 15 m/s in 0.2 s.', { m: 70, u: 15, vv: 0, t: 0.2 }], ['Road', 'Without helmet', 'The same stop takes only 0.02 s.', { m: 70, u: 15, vv: 0, t: 0.02 }], ['Sport', 'Catching a ball', 'A 0.45 kg ball at 20 m/s is caught in 0.1 s.', { m: 0.45, u: 20, vv: 0, t: 0.1 }, 'sport']] });

  F({ id: 'charles', s: 'chemistry', t: 'Gases · Charles’s law', y: 'S3', title: 'Charles’s law (volume and temperature)', sc: 'out',
    f: `${fr(v('V1', 'V₁'), v('T1', 'T₁'))} = ${fr(v('V2', 'V₂'), v('T2', 'T₂'))}`, sum: 'At constant pressure, a gas expands when heated. Its volume is proportional to its temperature in kelvin.',
    v: [['V₁', 'Starting volume', 'L', 'V1'], ['T₁', 'Starting temperature', '°C', 'T1'], ['T₂', 'New temperature', '°C', 'T2'], ['V₂', 'New volume', 'L', 'V2']],
    p: [['V1', 'Starting volume', 0.5, 20, 0.5, 2, 'L'], ['T1', 'Starting temperature', -20, 60, 1, 20, '°C'], ['T2', 'New temperature', -20, 200, 1, 80, '°C']],
    o: (p) => [['New volume', (p.V1 * (p.T2 + 273)) / (p.T1 + 273), 'L']], st: (p) => [`T₁ = ${p.T1 + 273} K, T₂ = ${p.T2 + 273} K`, `V₂ = ${f(p.V1)} × ${p.T2 + 273} ÷ ${p.T1 + 273} = <b>${f((p.V1 * (p.T2 + 273)) / (p.T1 + 273))} L</b>`],
    q: (p) => `A balloon holds ${f(p.V1)} L of gas at ${p.T1} °C. What is its volume at ${p.T2} °C (same pressure)?`, pr: ['A balloon is taken from a hot car into a cold room. It…', ['shrinks', 'grows', 'stays the same'], 0, 'Lower temperature → smaller volume.'],
    w: 'V ÷ T stays the same (T in kelvin).', an: 'Hot-air balloons rise because heated air expands and becomes less dense.', why: 'It explains hot-air balloons, rising bread and weather.',
    u: [['Hot-air balloons', 'Burners heat the air, which expands and lifts the balloon.'], ['Bread', 'Gas bubbles in dough expand in the oven, making bread rise.'], ['Jacques Charles (1787)', 'Charles studied gas expansion while building early balloons.']],
    how: ['Change °C to K.', 'V₂ = V₁ × T₂ ÷ T₁.'], mi: ['Using °C.'],
    ex: [['Festival', 'Balloon in the sun', 'A 3 L balloon at 20 °C warms to 45 °C.', { V1: 3, T1: 20, T2: 45 }], ['Kitchen', 'Rising dough', '0.5 L of gas in dough at 25 °C is heated to 180 °C.', { V1: 0.5, T1: 25, T2: 180 }, 'kitchen'], ['Hills', 'Cold night', 'A 10 L bag of air at 25 °C cools to 5 °C.', { V1: 10, T1: 25, T2: 5 }]] });

  F({ id: 'crystallisation', s: 'chemistry', t: 'Salts · Water of crystallisation', y: 'S3', title: 'Water of crystallisation', sc: 'lab',
    f: `% water = ${fr(v('a', 'mass before') + ' − ' + v('b', 'mass after'), v('a', 'mass before'))} × 100`, sum: 'Many crystals contain water locked inside them. Heating drives it off; the mass lost is the water.',
    v: [['before', 'Mass of hydrated crystals', 'g', 'a'], ['after', 'Mass after heating', 'g', 'b']],
    p: [['a', 'Hydrated crystals', 1, 100, 0.1, 25, 'g'], ['b', 'After heating', 0.5, 100, 0.1, 16, 'g']], ok: (p) => p.b < p.a,
    o: (p) => [['Water in crystals', (100 * (p.a - p.b)) / p.a, '%'], ['Water lost', p.a - p.b, 'g']], st: (p) => [`water = ${f(p.a)} − ${f(p.b)} = ${f(p.a - p.b)} g`, `% = ${f(p.a - p.b)} ÷ ${f(p.a)} × 100 = <b>${f((100 * (p.a - p.b)) / p.a)} %</b>`],
    q: (p) => `${f(p.a)} g of blue copper sulfate crystals are heated and ${f(p.b)} g of white powder remains. What percentage of the crystals was water?`, pr: ['Blue CuSO₄·5H₂O turns white when heated because…', ['water is driven off', 'copper burns', 'it melts'], 0, 'Losing water of crystallisation changes the colour.'],
    w: '% water = mass lost ÷ starting mass × 100.', an: 'Like a wet sponge drying: same sponge, less water.', why: 'It identifies hydrated salts and tests for water.',
    u: [['Testing for water', 'White anhydrous copper sulfate turns blue when water is added.'], ['Plaster of Paris', 'Plaster sets by taking up water of crystallisation.'], ['Desiccants', 'Silica gel packets in shoe boxes absorb moisture.']],
    how: ['Weigh before and after heating.', 'Find the mass lost.', 'Divide by the starting mass × 100.'], mi: ['Dividing by the final mass.'],
    ex: [['School lab', 'Copper sulfate', '25 g of crystals leaves 16 g of white powder.', { a: 25, b: 16 }], ['Lab', 'Washing soda', '28.6 g of washing soda leaves 10.6 g.', { a: 28.6, b: 10.6 }], ['Building', 'Gypsum', '17.2 g of gypsum leaves 13.6 g.', { a: 17.2, b: 13.6 }, 'factory']] });

  F({ id: 'ppm', s: 'chemistry', t: 'Solutions · Water quality', y: 'S3', title: 'Parts per million (ppm)', sc: 'lab',
    f: `ppm = ${fr(v('s', 'mass of substance'), v('w', 'mass of solution'))} × 1 000 000`, sum: 'Tiny concentrations, like fluoride in water or pollutants in air, are given in parts per million. In water, 1 ppm ≈ 1 mg per litre.',
    v: [['substance', 'Mass of the substance', 'mg', 's'], ['solution', 'Mass of water', 'kg', 'w']],
    p: [['s', 'Substance', 0.1, 500, 0.1, 1.5, 'mg'], ['w', 'Water', 0.1, 100, 0.1, 1, 'kg']],
    o: (p) => [['Concentration', p.s / p.w, 'ppm']], st: (p) => [`${f(p.s)} mg ÷ ${f(p.w)} kg`, `= <b>${f(p.s / p.w)} ppm</b> (mg per kg)`],
    q: (p) => `${f(p.s)} mg of fluoride is found in ${f(p.w)} kg of water. What is the concentration in ppm?`, pr: ['The WHO limit for fluoride in drinking water is 1.5 ppm. 3 mg in 1 L is…', ['safe', 'above the limit', 'exactly the limit'], 1, '3 mg/L = 3 ppm > 1.5 ppm.'],
    w: 'ppm = mg of substance per kg (≈ per litre of water).', an: 'One drop of ink in a big bathtub.', why: 'Water safety, air pollution and food standards use ppm limits.',
    u: [['Drinking water', 'Fluoride above 1.5 ppm can damage teeth and bones; parts of the Rift Valley have high natural fluoride.'], ['Swimming pools', 'Chlorine is kept around 1–3 ppm.'], ['Climate', 'Carbon dioxide in air has passed 420 ppm.']],
    how: ['Convert to mg and kg.', 'Divide mg by kg.'], mi: ['Mixing grams and milligrams.'],
    ex: [['Water lab', 'Fluoride test', '2.4 mg of fluoride in 2 kg of borehole water.', { s: 2.4, w: 2 }], ['Pool', 'Chlorine', '20 mg of chlorine in 10 kg of pool water.', { s: 20, w: 10 }, 'lake'], ['Farm', 'Nitrate in a well', '45 mg of nitrate in 1 kg of well water.', { s: 45, w: 1 }, 'farm']] });

  F({ id: 'gas-from-metal', s: 'chemistry', t: 'Chemical calculations · Gas volumes', y: 'S3', title: 'Hydrogen from a metal and acid', sc: 'lab',
    f: `V(H₂) = ${fr(v('m'), v('M'))} × 24 dm³`, sum: 'Metals like magnesium and zinc react with acid to give hydrogen. One mole of Mg or Zn gives one mole of H₂, which fills 24 dm³ at room conditions.',
    v: [['m', 'Mass of metal', 'g'], ['M', 'Molar mass (Mg 24, Zn 65, Fe 56)', 'g/mol']],
    p: [['m', 'Mass of metal', 0.1, 50, 0.1, 2.4, 'g'], ['M', 'Molar mass', 24, 65, 1, 24, 'g/mol']],
    o: (p) => [['Hydrogen volume', (p.m / p.M) * 24, 'dm³'], ['Moles', p.m / p.M, 'mol']], st: (p) => [`moles = ${f(p.m)} ÷ ${p.M} = ${f(p.m / p.M, 4)} mol`, `V = ${f(p.m / p.M, 4)} × 24 = <b>${f((p.m / p.M) * 24, 4)} dm³</b>`],
    q: (p) => `${f(p.m)} g of a metal (M = ${p.M}) reacts fully with acid (1 mol metal → 1 mol H₂). What volume of hydrogen forms at room conditions?`, pr: ['2.4 g of magnesium gives how much H₂?', ['2.4 dm³', '24 dm³', '0.1 dm³'], 0, '2.4 ÷ 24 = 0.1 mol → 2.4 dm³.'],
    w: 'Volume = moles × 24 dm³.', an: 'Each mole of metal releases one balloon-full (24 L) of hydrogen.', why: 'Chemists predict gas volumes to collect, store or vent safely.',
    u: [['School labs', 'Collecting hydrogen with a gas syringe tests this calculation.'], ['Hydrogen safety', 'Batteries and acids in workshops can release flammable hydrogen.'], ['Weather balloons (past)', 'Hydrogen was once made from iron and acid to fill balloons.']],
    how: ['Mass ÷ molar mass = moles.', 'Multiply by 24 dm³.'], mi: ['Forgetting the 1 : 1 ratio check.'],
    ex: [['School lab', 'Magnesium ribbon', '0.48 g of magnesium (M = 24) reacts with acid.', { m: 0.48, M: 24 }], ['Lab', 'Zinc granules', '6.5 g of zinc (M = 65) reacts.', { m: 6.5, M: 65 }], ['Workshop', 'Iron filings', '5.6 g of iron (M = 56) reacts with acid.', { m: 5.6, M: 56 }, 'factory']] });

  F({ id: 'neutralisation-enthalpy', s: 'chemistry', t: 'Energetics · Neutralisation', y: 'S3', title: 'Enthalpy of neutralisation', sc: 'lab',
    f: `ΔH = −${fr(v('m') + ' × 4.18 × Δ' + v('T'), v('n', 'moles of water'))}`, sum: 'Acid + alkali → salt + water gives out heat. Measure the temperature rise of the mixture and divide the heat by the moles of water formed.',
    v: [['m', 'Total mass of solution', 'g'], ['ΔT', 'Temperature rise', '°C', 'T'], ['n', 'Moles of water formed', 'mol']],
    p: [['m', 'Total solution mass', 20, 200, 5, 100, 'g'], ['T', 'Temperature rise', 1, 15, 0.1, 6.8, '°C'], ['n', 'Moles of water formed', 0.01, 0.2, 0.005, 0.05, 'mol']],
    o: (p) => [['ΔH', -(p.m * 4.18 * p.T) / 1000 / p.n, 'kJ/mol']], st: (p) => [`Q = ${p.m} × 4.18 × ${f(p.T)} = ${f(p.m * 4.18 * p.T)} J`, `ΔH = −${f((p.m * 4.18 * p.T) / 1000, 4)} kJ ÷ ${f(p.n)} = <b>${f(-(p.m * 4.18 * p.T) / 1000 / p.n)} kJ/mol</b>`],
    q: (p) => `Mixing acid and alkali (total ${p.m} g) raises the temperature by ${f(p.T)} °C and forms ${f(p.n)} mol of water. Find ΔH in kJ/mol.`, pr: ['ΔH of neutralisation is negative because…', ['heat is given out', 'heat is taken in', 'no heat changes'], 0, 'The mixture warms up: exothermic.'],
    w: 'ΔH = −heat (kJ) ÷ moles of water.', an: 'Like checking how much heat each unit of fuel gives.', why: 'It shows how much heat acid–base reactions release, important for safety.',
    u: [['Antacids', 'Neutralising stomach acid releases a little heat.'], ['Spill clean-up', 'Neutralising big acid spills can get hot, so it is done slowly.'], ['Soil liming', 'Lime neutralises acidic soils in a gentle reaction.']],
    how: ['Q = m × 4.18 × ΔT.', 'Change to kJ.', 'Divide by moles of water, add a minus sign.'], mi: ['Forgetting the negative sign.'],
    ex: [['School lab', 'HCl + NaOH', '50 g acid + 50 g alkali rise by 6.8 °C, forming 0.05 mol water.', { m: 100, T: 6.8, n: 0.05 }], ['Lab', 'Bigger batch', '200 g of solution rises 6.8 °C forming 0.1 mol water.', { m: 200, T: 6.8, n: 0.1 }], ['Lab', 'Dilute mix', '100 g rises 3.4 °C forming 0.025 mol water.', { m: 100, T: 3.4, n: 0.025 }]] });

  F({ id: 'moles-solution', s: 'chemistry', t: 'Solutions · Moles', y: 'S3', title: 'Moles in a solution (n = cV)', sc: 'lab',
    f: `${v('n')} = ${v('c')} × ${fr(v('V'), '1 000')}`, sum: 'Concentration in mol/L times volume in litres gives the number of moles dissolved.',
    v: [['n', 'Moles', 'mol'], ['c', 'Concentration', 'mol/L'], ['V', 'Volume', 'mL']],
    p: [['c', 'Concentration', 0.01, 5, 0.01, 0.5, 'mol/L'], ['V', 'Volume', 1, 2000, 1, 250, 'mL']],
    o: (p) => [['Moles', (p.c * p.V) / 1000, 'mol']], st: (p) => [`V = ${p.V} ÷ 1 000 = ${f(p.V / 1000)} L`, `n = ${f(p.c)} × ${f(p.V / 1000)} = <b>${f((p.c * p.V) / 1000, 4)} mol</b>`],
    q: (p) => `How many moles are in ${p.V} mL of a ${f(p.c)} mol/L solution?`, pr: ['500 mL of 2 mol/L solution contains…', ['1 mol', '1 000 mol', '4 mol'], 0, '2 × 0.5 = 1 mol.'],
    w: 'Moles = concentration × volume in litres.', an: 'Like counting sweets: sweets per jar × number of jars.', why: 'Every titration and solution recipe uses n = cV.',
    u: [['Hospitals', 'Pharmacists prepare drips with exact moles of salts.'], ['Labs', 'Technicians make standard solutions for testing.'], ['Agriculture', 'Fertiliser solutions are mixed to a target concentration.']],
    how: ['Change mL to L (÷ 1 000).', 'Multiply by concentration.'], mi: ['Using mL directly.'],
    ex: [['School lab', 'Acid in a flask', '25 mL of 0.1 mol/L HCl.', { c: 0.1, V: 25 }], ['Hospital', 'Saline bag', '1 000 mL of 0.154 mol/L NaCl.', { c: 0.154, V: 1000 }, 'clinic'], ['Lab', 'Stock solution', '250 mL of 2 mol/L NaOH.', { c: 2, V: 250 }]] });

  F({ id: 'annulus', s: 'computing', t: 'Mathematics · Circles', y: 'S3', title: 'Area of a ring (annulus)', sc: 'out',
    f: `${v('A')} = π(${v('R')}² − ${v('r')}²)`, sum: 'A ring is a big circle with a smaller circle removed. Subtract the areas.',
    v: [['A', 'Area of the ring', 'm²'], ['R', 'Outer radius', 'm'], ['r', 'Inner radius', 'm']],
    p: [['R', 'Outer radius', 0.5, 50, 0.5, 10, 'm'], ['r', 'Inner radius', 0.1, 49, 0.1, 7, 'm']], ok: (p) => p.r < p.R,
    o: (p) => [['Ring area', Math.PI * (p.R * p.R - p.r * p.r), 'm²']], st: (p) => [`A = π × (${f(p.R)}² − ${f(p.r)}²)`, `= π × ${f(p.R * p.R - p.r * p.r)} = <b>${f(Math.PI * (p.R * p.R - p.r * p.r))} m²</b>`],
    q: (p) => `A circular path has outer radius ${f(p.R)} m and inner radius ${f(p.r)} m. What is its area? (π = 3.1416)`, pr: ['Outer radius 5, inner radius 3. Area?', ['4π', '16π', '2π'], 1, 'π(25 − 9) = 16π.'],
    w: 'Ring area = π(R² − r²).', an: 'A doughnut: big circle minus the hole.', why: 'Paths round fountains, pipes, washers and running tracks are rings.',
    u: [['Roundabouts', 'Paving round a circular island is a ring.'], ['Water pipes', 'The pipe wall’s cross-section is a ring; it sets the pipe’s strength.'], ['Running tracks', 'Track lanes on bends are parts of rings.']],
    how: ['Square both radii.', 'Subtract.', 'Multiply by π.'], mi: ['Subtracting radii before squaring.'],
    ex: [['Town', 'Path round a fountain', 'A fountain of radius 4 m has a 2 m wide path (outer radius 6 m).', { R: 6, r: 4 }], ['Factory', 'Pipe wall', 'A pipe has outer radius 0.05 m and inner radius 0.04 m.', { R: 0.05, r: 0.04 }, 'factory'], ['Farm', 'Ring of crops', 'Crops are planted between radii 10 m and 15 m round a well.', { R: 15, r: 10 }, 'farm']] });

  F({ id: 'cosine-rule', s: 'computing', t: 'Mathematics · Trigonometry', y: 'S3', title: 'Cosine rule', sc: 'farm',
    f: `${v('c')}² = ${v('a')}² + ${v('b')}² − 2${v('a')}${v('b')} cos ${v('C')}`, sum: 'For any triangle, the cosine rule finds the third side from two sides and the angle between them.',
    v: [['c', 'Third side', 'm'], ['a', 'Side a', 'm'], ['b', 'Side b', 'm'], ['C', 'Angle between a and b', '°']],
    p: [['a', 'Side a', 1, 100, 1, 8, 'm'], ['b', 'Side b', 1, 100, 1, 6, 'm'], ['C', 'Angle C', 5, 175, 1, 60, '°']],
    o: (p) => [['Third side', Math.sqrt(p.a * p.a + p.b * p.b - 2 * p.a * p.b * Math.cos(rad(p.C))), 'm']], st: (p) => [`c² = ${p.a}² + ${p.b}² − 2 × ${p.a} × ${p.b} × cos ${p.C}°`, `= ${f(p.a * p.a + p.b * p.b - 2 * p.a * p.b * Math.cos(rad(p.C)))}`, `c = <b>${f(Math.sqrt(p.a * p.a + p.b * p.b - 2 * p.a * p.b * Math.cos(rad(p.C))))} m</b>`],
    q: (p) => `Two sides of a triangle are ${p.a} m and ${p.b} m with an angle of ${p.C}° between them. Find the third side.`, tol: 0.01, pr: ['When C = 90°, the cosine rule becomes…', ['Pythagoras’ theorem', 'the sine rule', 'nothing useful'], 0, 'cos 90° = 0, so c² = a² + b².'],
    w: 'c² = a² + b² − 2ab cos C.', an: 'Pythagoras for triangles that are not right-angled.', why: 'Surveyors, navigators and engineers solve triangles all the time.',
    u: [['Land surveying', 'Find a boundary length across a river from two measured sides and an angle.'], ['Navigation', 'Pilots and ship captains find distances when changing direction.'], ['Engineering', 'Roof and bridge members are sized with the cosine rule.']],
    how: ['Square a and b and add.', 'Subtract 2ab cos C.', 'Square root.'], mi: ['Using an angle that is not between the two sides.'],
    ex: [['Farm', 'Fence across a field', 'Two fence sides are 50 m and 40 m with 70° between them.', { a: 50, b: 40, C: 70 }], ['Lake', 'Boat trip', 'A boat goes 8 km, turns, and goes 6 km; the angle between legs is 120°.', { a: 8, b: 6, C: 120 }, 'lake'], ['Building', 'Roof truss', 'Two rafters of 5 m and 5 m meet at 100°.', { a: 5, b: 5, C: 100 }, 'out']] });

  F({ id: 'sine-rule', s: 'computing', t: 'Mathematics · Trigonometry', y: 'S3', title: 'Sine rule', sc: 'out',
    f: `${fr(v('a'), 'sin ' + v('A'))} = ${fr(v('b'), 'sin ' + v('B'))}`, sum: 'In any triangle, each side divided by the sine of its opposite angle gives the same number.',
    v: [['a', 'Side opposite angle A', 'm'], ['A', 'Angle A', '°'], ['B', 'Angle B', '°'], ['b', 'Side opposite B', 'm']],
    p: [['a', 'Side a', 1, 200, 1, 20, 'm'], ['A', 'Angle A', 10, 120, 1, 40, '°'], ['B', 'Angle B', 10, 120, 1, 65, '°']], ok: (p) => p.A + p.B < 175,
    o: (p) => [['Side b', (p.a * Math.sin(rad(p.B))) / Math.sin(rad(p.A)), 'm']], st: (p) => [`b = ${p.a} × sin ${p.B}° ÷ sin ${p.A}°`, `= <b>${f((p.a * Math.sin(rad(p.B))) / Math.sin(rad(p.A)))} m</b>`],
    q: (p) => `In a triangle, side a = ${p.a} m is opposite angle A = ${p.A}°. Angle B = ${p.B}°. Find side b.`, tol: 0.01, pr: ['The longest side of a triangle is opposite…', ['the largest angle', 'the smallest angle', 'any angle'], 0, 'Bigger sin → bigger side.'],
    w: 'Side ÷ sine of opposite angle is the same for all three pairs.', an: 'A wider angle opens a longer side.', why: 'It finds distances you cannot measure directly, like across rivers or to mountain tops.',
    u: [['Surveying', 'Measure a baseline and two angles to find the distance to a far point.'], ['Mountain heights', 'Early surveyors measured mountain heights by triangulation.'], ['GPS', 'Positioning systems solve triangles from signal measurements.']],
    how: ['Match each side with its opposite angle.', 'b = a × sin B ÷ sin A.'], mi: ['Pairing a side with an angle that is not opposite it.'],
    ex: [['River', 'Across a river', 'A 50 m baseline is opposite a 40° angle; the far side is opposite 75°.', { a: 50, A: 40, B: 75 }, 'lake'], ['Hills', 'To a mast', 'Side 120 m opposite 55°; find the side opposite 80°.', { a: 120, A: 55, B: 80 }, 'power'], ['Farm', 'A plot corner', 'Side 30 m opposite 45°; find the side opposite 60°.', { a: 30, A: 45, B: 60 }, 'farm']] });

  F({ id: 'depreciation', s: 'computing', t: 'Mathematics · Money', y: 'S3', title: 'Depreciation (reducing balance)', sc: 'road',
    f: `${v('V')} = ${v('P')}(1 − ${fr(v('r'), '100')})<sup>${v('n')}</sup>`, sum: 'Machines, vehicles and phones lose value each year by a percentage of their current value.',
    v: [['V', 'Value after n years', 'RWF'], ['P', 'Purchase price', 'RWF'], ['r', 'Depreciation rate', '%'], ['n', 'Years', '']],
    p: [['P', 'Price', 100000, 50000000, 100000, 12000000, 'RWF'], ['r', 'Rate', 1, 50, 1, 15, '%'], ['n', 'Years', 0, 20, 1, 5, '']],
    o: (p) => [['Value', p.P * (1 - p.r / 100) ** p.n, 'RWF']], st: (p) => [`V = ${f(p.P)} × ${f(1 - p.r / 100)}^${p.n}`, `= <b>${f(p.P * (1 - p.r / 100) ** p.n)} RWF</b>`],
    q: (p) => `A vehicle costs ${p.P} RWF and loses ${p.r} % of its value each year. What is it worth after ${p.n} years?`, pr: ['A 1 000 000 RWF phone loses 50 % a year. After 2 years it is worth…', ['0 RWF', '250 000 RWF', '500 000 RWF'], 1, '1 000 000 × 0.5² = 250 000.'],
    w: 'Value = price × (1 − rate)^years.', an: 'A melting block of ice that loses the same fraction each hour.', why: 'Businesses and families plan when to replace machines, motos and computers.',
    u: [['Motorcycle taxis', 'Owners plan savings for a new moto as the old one loses value.'], ['Company accounts', 'Businesses record depreciation of equipment every year.'], ['Second-hand phones', 'Resale prices fall quickly in the first years.']],
    how: ['Turn the rate into a multiplier (1 − r/100).', 'Raise to the power n.', 'Multiply by the price.'], mi: ['Subtracting the same amount each year (that is straight-line).'],
    ex: [['Road', 'Moto taxi', 'A 2 000 000 RWF moto depreciates 20 % a year for 3 years.', { P: 2000000, r: 20, n: 3 }], ['Office', 'Laptop', 'A 900 000 RWF laptop depreciates 30 % a year for 2 years.', { P: 900000, r: 30, n: 2 }, 'room'], ['Farm', 'Maize mill', 'A 5 000 000 RWF mill depreciates 10 % a year for 6 years.', { P: 5000000, r: 10, n: 6 }, 'factory']] });

  F({ id: 'bubble-sort', s: 'computing', t: 'Computing · Algorithms', y: 'S3', title: 'Comparisons in bubble sort', sc: 'room',
    f: `comparisons = ${fr(v('n') + '(' + v('n') + ' − 1)', '2')}`, sum: 'Bubble sort compares neighbouring items and swaps them. In the worst case it compares every pair: n(n − 1) ÷ 2 times.',
    v: [['n', 'Number of items', '']], p: [['n', 'Items to sort', 2, 10000, 1, 100, '']],
    o: (p) => [['Comparisons (worst case)', (p.n * (p.n - 1)) / 2, '']], st: (p) => [`${p.n} × ${p.n - 1} ÷ 2 = <b>${f((p.n * (p.n - 1)) / 2)}</b>`, '!Double the items → about 4 times the work. Faster sorts (merge sort) need about n log₂ n.'],
    q: (p) => `How many comparisons does bubble sort make in the worst case for ${p.n} items?`, pr: ['Bubble-sorting 10 items needs at most…', ['10 comparisons', '45 comparisons', '100 comparisons'], 1, '10 × 9 ÷ 2 = 45.'],
    w: 'Comparisons = n(n − 1) ÷ 2.', an: 'Every pupil shaking hands with every other pupil once.', why: 'Counting steps shows which algorithms stay fast with big data.',
    u: [['Search engines', 'Sorting billions of results needs far faster algorithms than bubble sort.'], ['School records', 'Sorting marks for 1 000 pupils with bubble sort takes about 500 000 comparisons.'], ['Teaching', 'Bubble sort is used to teach how algorithms are analysed.']],
    how: ['Multiply n by n − 1.', 'Divide by 2.'], mi: ['Using n² without halving.'],
    ex: [['School', 'Sorting a class list', 'Sort 40 pupils’ marks.', { n: 40 }, 'school'], ['Shop', 'Sorting prices', 'Sort 200 product prices.', { n: 200 }, 'market'], ['Hospital', 'Sorting records', 'Sort 1 000 patient records.', { n: 1000 }, 'clinic']] });

  F({ id: 'sphere', s: 'computing', t: 'Mathematics · Volume', y: 'S3', title: 'Volume and surface of a sphere', sc: 'sport',
    f: `${v('V')} = ⁴⁄₃π${v('r')}³ ,&nbsp; ${v('S')} = 4π${v('r')}²`, sum: 'A sphere’s volume grows with the cube of its radius and its surface with the square.',
    v: [['V', 'Volume', 'cm³'], ['S', 'Surface area', 'cm²'], ['r', 'Radius', 'cm']],
    p: [['r', 'Radius', 0.5, 100, 0.5, 11, 'cm']],
    o: (p) => [['Volume', (4 / 3) * Math.PI * p.r ** 3, 'cm³'], ['Surface area', 4 * Math.PI * p.r * p.r, 'cm²']], st: (p) => [`V = ⁴⁄₃ × π × ${f(p.r)}³ = <b>${f((4 / 3) * Math.PI * p.r ** 3)} cm³</b>`, `S = 4 × π × ${f(p.r)}² = ${f(4 * Math.PI * p.r * p.r)} cm²`],
    q: (p) => `A ball has a radius of ${f(p.r)} cm. What is its volume? (π = 3.1416)`, pr: ['Doubling a ball’s radius makes its volume…', ['2 times bigger', '4 times bigger', '8 times bigger'], 2, '2³ = 8.'],
    w: 'Volume = ⁴⁄₃πr³; surface = 4πr².', an: 'Blow up a balloon a little more and its volume jumps a lot.', why: 'Balls, tanks, planets and water droplets are spheres.',
    u: [['Footballs', 'A size-5 football has a radius of about 11 cm.'], ['Gas tanks', 'Spherical tanks hold the most gas for the least metal.'], ['Planets', 'Planet volumes are found from their radii.']],
    how: ['Cube the radius.', 'Multiply by π and by 4/3.'], mi: ['Squaring instead of cubing.'],
    ex: [['Sport', 'A football', 'A football has a radius of 11 cm.', { r: 11 }], ['Factory', 'Gas tank', 'A spherical tank has a radius of 100 cm.', { r: 100 }, 'factory'], ['Kitchen', 'An orange', 'An orange has a radius of 4 cm.', { r: 4 }, 'kitchen']] });

  F({ id: 'compression-ratio', s: 'computing', t: 'Computing · Data compression', y: 'S3', title: 'Compression ratio', sc: 'phone',
    f: `ratio = ${fr(v('a', 'original size'), v('b', 'compressed size'))} ,&nbsp; saving = ${fr('a − b', 'a')} × 100 %`, sum: 'Compression shrinks files by removing repetition or detail. The ratio shows how many times smaller the file becomes.',
    v: [['original size', 'Size before compression', 'MB', 'a'], ['compressed size', 'Size after', 'MB', 'b']],
    p: [['a', 'Original size', 1, 5000, 1, 50, 'MB'], ['b', 'Compressed size', 0.1, 5000, 0.1, 5, 'MB']], ok: (p) => p.b < p.a,
    o: (p) => [['Compression ratio', p.a / p.b, ': 1'], ['Space saved', (100 * (p.a - p.b)) / p.a, '%']], st: (p) => [`ratio = ${p.a} ÷ ${f(p.b)} = <b>${f(p.a / p.b)} : 1</b>`, `saved = ${f((100 * (p.a - p.b)) / p.a)} %`],
    q: (p) => `A ${p.a} MB file is compressed to ${f(p.b)} MB. What is the compression ratio (x : 1)?`, pr: ['A 40 MB photo becomes 4 MB. Ratio?', ['10 : 1', '36 : 1', '4 : 1'], 0, '40 ÷ 4 = 10.'],
    w: 'Ratio = original ÷ compressed.', an: 'Folding clothes neatly so more fit in a suitcase.', why: 'Compression saves phone storage and internet data.',
    u: [['Photos (JPEG)', 'Phone photos are compressed about 10 : 1.'], ['WhatsApp videos', 'Videos are compressed before sending to save data.'], ['Zip files', 'Documents are zipped to email them quickly.']],
    how: ['Divide original size by compressed size.'], mi: ['Dividing the small number by the big one.'],
    ex: [['Phone', 'A photo', 'A raw 36 MB photo is saved as a 3.6 MB JPEG.', { a: 36, b: 3.6 }], ['Phone', 'A video', 'A 200 MB video is compressed to 25 MB for sending.', { a: 200, b: 25 }], ['Office', 'Zipped reports', '50 MB of reports zip to 10 MB.', { a: 50, b: 10 }, 'room']] });
})();
