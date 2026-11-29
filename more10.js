/* CHP formula library II: Senior 2 and Senior 3. */
(function () {
  'use strict';
  const F = CHP.F, f = CHP.util.fmt;
  const rad = (d) => (d * Math.PI) / 180;
  const U = (t, d) => [t, d];

  /* ============================ S2 ============================ */
  F({ id: 'free-fall-distance', s: 'physics', t: 'Motion · Free fall', y: 'S2', title: 'Distance fallen', sc: 'out',
    f: 's = ½ g t²', sum: 'A dropped object covers more distance each second because it keeps speeding up.',
    p: [['t', 'Time falling', 0.1, 6, 0.1, 2, 's']],
    o: (p) => [['Distance fallen', 0.5 * 9.8 * p.t * p.t, 'm']], st: (p) => [`s = ½ × 9.8 × ${f(p.t)}² = <b>${f(0.5 * 9.8 * p.t * p.t)} m</b>`],
    q: (p) => `A stone is dropped down a well and hits the water after ${f(p.t)} s. How deep is the well (ignore air resistance and sound delay)?`, tol: 0.01, pr: ['Falling for twice as long covers…', ['2× the distance', '4× the distance', 'the same'], 1, 's ∝ t².'],
    w: 'Distance = ½ × 9.8 × time².', why: 'Estimating depths of wells and cliffs, and the danger of falls.',
    u: [U('Wells', 'Drop a stone and time the splash to estimate depth.'), U('Building safety', 'Even short falls reach dangerous speeds.'), U('Galileo', 'He studied falling balls on ramps to discover this law.')],
    ex: [['Village', 'Depth of a well', 'A stone takes 2 s to reach the water.', { t: 2 }], ['Hills', 'Cliff', 'A stone takes 3.5 s to land.', { t: 3.5 }], ['Building site', 'Dropped brick', 'A brick falls for 1.5 s.', { t: 1.5 }, 'factory']] });

  F({ id: 'falling-time', s: 'physics', t: 'Motion · Free fall', y: 'S2', title: 'Time to fall a height', sc: 'out',
    f: 't = √(2h ÷ g)', sum: 'Rearranging s = ½gt² gives the time an object takes to fall from a height.',
    p: [['h', 'Height', 0.5, 200, 0.5, 20, 'm']],
    o: (p) => [['Fall time', Math.sqrt((2 * p.h) / 9.8), 's'], ['Speed at bottom', Math.sqrt(2 * 9.8 * p.h), 'm/s']], st: (p) => [`t = √(2 × ${f(p.h)} ÷ 9.8) = <b>${f(Math.sqrt((2 * p.h) / 9.8))} s</b>`, `speed = √(2 × 9.8 × ${f(p.h)}) = ${f(Math.sqrt(2 * 9.8 * p.h))} m/s`],
    q: (p) => `How long does it take an object to fall ${f(p.h)} m from rest?`, tol: 0.01, pr: ['Falling 4 times higher takes…', ['4× as long', '2× as long', '16× as long'], 1, 't ∝ √h.'],
    w: 'Time = √(2 × height ÷ 9.8).', why: 'Used for safety, sports and designing water features.',
    u: [U('Waterfalls', 'Water falling 20 m takes about 2 s.'), U('Diving', 'Divers time their tricks to the fall time.'), U('Safety nets', 'Engineers design nets for fall heights.')],
    ex: [['Hills', 'Waterfall', 'Water falls 20 m.', { h: 20 }], ['Sport', 'Diving board', 'A diver drops 10 m.', { h: 10 }, 'lake'], ['School', 'Ball from window', 'A ball drops 5 m.', { h: 5 }, 'school']] });

  F({ id: 'height-from-speed', s: 'physics', t: 'Energy · Conservation', y: 'S2', title: 'How high does it go?', sc: 'sport',
    f: 'h = v² ÷ 2g', sum: 'Thrown straight up, an object’s kinetic energy turns into potential energy. Its starting speed sets the top height.',
    p: [['v', 'Launch speed', 1, 50, 0.5, 10, 'm/s']],
    o: (p) => [['Maximum height', (p.v * p.v) / (2 * 9.8), 'm']], st: (p) => [`½mv² = mgh → h = ${f(p.v)}² ÷ 19.6 = <b>${f((p.v * p.v) / 19.6)} m</b>`],
    q: (p) => `A ball is thrown straight up at ${f(p.v)} m/s. How high does it rise (no air resistance)?`, tol: 0.01, pr: ['Throwing twice as fast makes the height…', ['2×', '4×', 'the same'], 1, 'h ∝ v².'],
    w: 'Height = speed² ÷ 19.6.', why: 'Sport, fountains and safety all depend on energy changes.',
    u: [U('Basketball', 'Players judge how hard to throw for a high arc.'), U('Fountains', 'Engineers set nozzle speed for jet height.'), U('Pole vault', 'Run-up speed limits jump height.')],
    ex: [['Sport', 'Ball thrown up', 'A ball thrown up at 10 m/s.', { v: 10 }], ['Town', 'Fountain jet', 'Water leaves a nozzle at 14 m/s.', { v: 14 }], ['Sport', 'High jump', 'A jumper takes off upward at 4.5 m/s.', { v: 4.5 }]] });

  F({ id: 'pump-power', s: 'physics', t: 'Energy · Power', y: 'S2', title: 'Power to pump water uphill', sc: 'farm',
    f: 'P = ρ g h Q (Q in m³/s)', sum: 'Lifting water needs power proportional to how high and how fast you lift it.',
    p: [['h', 'Height lifted', 1, 200, 1, 30, 'm'], ['Q', 'Flow', 0.1, 50, 0.1, 2, 'L/s'], ['e', 'Pump efficiency', 20, 100, 5, 60, '%']],
    o: (p) => [['Electrical power needed', (1000 * 9.8 * p.h * (p.Q / 1000)) / (p.e / 100), 'W'], ['Useful power', 1000 * 9.8 * p.h * (p.Q / 1000), 'W']], st: (p) => [`useful = 1 000 × 9.8 × ${p.h} × ${f(p.Q / 1000, 4)} = ${f(1000 * 9.8 * p.h * (p.Q / 1000))} W`, `input = ÷ ${p.e / 100} = <b>${f((1000 * 9.8 * p.h * (p.Q / 1000)) / (p.e / 100))} W</b>`],
    q: (p) => `A pump lifts ${f(p.Q)} L/s of water up ${p.h} m and is ${p.e} % efficient. What input power does it need?`, tol: 0.01, pr: ['Lifting water twice as high needs…', ['twice the power', 'half', 'four times'], 0, 'P ∝ h.'],
    w: 'Power = ρgQh ÷ efficiency.', why: 'Hillside irrigation and water supply depend on pumping power.',
    u: [U('Hillside irrigation', 'Solar pumps lift water from valleys to terraced fields.'), U('Water utilities', 'Pumping water to hilltop reservoirs uses lots of electricity.'), U('Boreholes', 'Pump size depends on depth and flow.')],
    ex: [['Farm', 'Valley to terrace', '2 L/s up 30 m, 60 % efficient.', { h: 30, Q: 2, e: 60 }], ['Town', 'Reservoir', '20 L/s up 100 m, 75 % efficient.', { h: 100, Q: 20, e: 75 }, 'out'], ['Village', 'Borehole', '0.5 L/s up 50 m, 50 % efficient.', { h: 50, Q: 0.5, e: 50 }, 'out']] });

  F({ id: 'altitude-pressure', s: 'physics', t: 'Pressure · Atmosphere', y: 'S2', title: 'Air pressure and altitude', sc: 'out',
    f: 'P ≈ 101 kPa × e^(−h ÷ 8 400 m)', sum: 'Air gets thinner as you go up. Pressure falls by about 12 % for every kilometre near the ground.',
    p: [['h', 'Altitude', 0, 9000, 50, 1550, 'm']],
    o: (p) => [['Pressure', 101 * Math.exp(-p.h / 8400), 'kPa'], ['Compared with sea level', 100 * Math.exp(-p.h / 8400), '%']], st: (p) => [`P = 101 × e^(−${p.h} ÷ 8 400)`, `= <b>${f(101 * Math.exp(-p.h / 8400))} kPa</b>`],
    q: (p) => `What is the approximate air pressure at ${p.h} m above sea level?`, tol: 0.01, pr: ['On high mountains climbers feel short of breath because…', ['there is less air pressure and oxygen', 'it is colder', 'gravity is stronger'], 0, 'Lower pressure → fewer oxygen molecules per breath.'],
    w: 'Pressure falls exponentially with height.', why: 'Breathing, cooking, aircraft and weather depend on air pressure.',
    u: [U('Kigali', 'At about 1 550 m, pressure is about 84 % of sea level.'), U('Aircraft', 'Cabins are pressurised at high altitude.'), U('Weather', 'Barometers detect pressure changes before storms.')],
    ex: [['Kigali', 'Capital city', 'Kigali is about 1 550 m high.', { h: 1550 }], ['Volcanoes', 'Mount Karisimbi', 'The summit is about 4 500 m high.', { h: 4500 }], ['Sky', 'Passenger jet', 'A plane flies at 9 000 m.', { h: 9000 }, 'space']] });

  F({ id: 'barometer', s: 'physics', t: 'Pressure · Barometers', y: 'S2', title: 'Height of a liquid barometer', sc: 'lab',
    f: 'h = P ÷ (ρ g)', sum: 'Air pressure can hold up a column of liquid. Mercury (13 600 kg/m³) gives about 76 cm; water about 10 m.',
    p: [['P', 'Air pressure', 50, 105, 0.5, 101, 'kPa'], ['r', 'Liquid density (mercury 13 600, water 1 000)', 1000, 13600, 100, 13600, 'kg/m³']],
    o: (p) => [['Column height', (p.P * 1000) / (p.r * 9.8), 'm']], st: (p) => [`h = ${p.P * 1000} ÷ (${p.r} × 9.8) = <b>${f((p.P * 1000) / (p.r * 9.8), 4)} m</b>`],
    q: (p) => `Air pressure is ${f(p.P)} kPa. How tall a column of liquid of density ${p.r} kg/m³ can it support?`, tol: 0.01, pr: ['A water barometer at sea level is about…', ['76 cm', '10 m', '1 m'], 1, '101 000 ÷ 9 800 ≈ 10.3 m.'],
    w: 'Height = pressure ÷ (density × g).', why: 'It explains why suction pumps cannot lift water more than about 10 m.',
    u: [U('Suction pumps', 'Hand pumps cannot suck water up more than about 10 m; deeper wells need submersible pumps.'), U('Torricelli (1643)', 'He invented the mercury barometer.'), U('Weather forecasting', 'Falling barometers warn of storms.')],
    ex: [['Coast', 'Mercury at sea level', '101 kPa with mercury.', { P: 101, r: 13600 }], ['Kigali', 'Mercury in Kigali', '85 kPa with mercury.', { P: 85, r: 13600 }, 'out'], ['Village', 'Water pump limit', '85 kPa with water.', { P: 85, r: 1000 }, 'farm']] });

  F({ id: 'friction-work', s: 'physics', t: 'Forces · Friction', y: 'S2', title: 'Work done against friction', sc: 'road',
    f: 'W = μ m g d', sum: 'Dragging something along the ground needs a force μmg; over a distance d the work is μmgd.',
    p: [['mu', 'Friction coefficient μ', 0.05, 1, 0.05, 0.4, ''], ['m', 'Mass', 1, 500, 1, 50, 'kg'], ['d', 'Distance', 1, 200, 1, 20, 'm']],
    o: (p) => [['Work done', p.mu * p.m * 9.8 * p.d, 'J'], ['Friction force', p.mu * p.m * 9.8, 'N']], st: (p) => [`F = ${f(p.mu)} × ${p.m} × 9.8 = ${f(p.mu * p.m * 9.8)} N`, `W = ${f(p.mu * p.m * 9.8)} × ${p.d} = <b>${f(p.mu * p.m * 9.8 * p.d)} J</b>`],
    q: (p) => `A ${p.m} kg sack is dragged ${p.d} m across ground with μ = ${f(p.mu)}. How much work is done against friction?`, tol: 0.01, pr: ['Using wheels instead of dragging…', ['reduces friction a lot', 'increases friction', 'changes nothing'], 0, 'Rolling friction is much smaller.'],
    w: 'Work = friction force × distance.', why: 'Wheels, lubricants and smooth surfaces save energy.',
    u: [U('Wheelbarrows', 'Rolling a load needs far less work than dragging it.'), U('Engines', 'Oil reduces friction and wear.'), U('Brakes', 'Friction turns kinetic energy into heat to stop vehicles.')],
    ex: [['Farm', 'Dragging a sack', '50 kg sack, μ = 0.4, 20 m.', { mu: 0.4, m: 50, d: 20 }, 'farm'], ['Market', 'Pushing a crate', '30 kg crate, μ = 0.3, 10 m.', { mu: 0.3, m: 30, d: 10 }, 'market'], ['Road', 'Rolling cart', '200 kg cart, μ = 0.05, 100 m.', { mu: 0.05, m: 200, d: 100 }]] });

  F({ id: 'sound-speed-temp', s: 'physics', t: 'Sound · Temperature', y: 'S2', title: 'Speed of sound and temperature', sc: 'out',
    f: 'v ≈ 331 + 0.6 × T (°C)', sum: 'Sound travels faster in warm air because the molecules move faster.',
    p: [['T', 'Air temperature', -20, 50, 1, 25, '°C']],
    o: (p) => [['Speed of sound', 331 + 0.6 * p.T, 'm/s']], st: (p) => [`v = 331 + 0.6 × ${p.T} = <b>${f(331 + 0.6 * p.T)} m/s</b>`],
    q: (p) => `What is the speed of sound in air at ${p.T} °C?`, tol: 0.005, pr: ['Sound in hot air travels…', ['faster', 'slower', 'at the same speed'], 0, '+0.6 m/s per °C.'],
    w: 'v = 331 + 0.6T.', why: 'Echo-timing and sonar must correct for temperature.',
    u: [U('Echo measurement', 'Distance meters adjust for air temperature.'), U('Concerts', 'Sound engineers time speakers for the hall temperature.'), U('Aircraft', 'The speed of sound sets Mach numbers.')],
    ex: [['Kigali', 'Warm afternoon', 'Air at 28 °C.', { T: 28 }], ['Hills', 'Cold night', 'Air at 8 °C.', { T: 8 }, 'night'], ['Sky', 'High altitude', 'Air at −20 °C.', { T: -20 }, 'space']] });

  F({ id: 'hydro-power', s: 'physics', t: 'Energy · Hydropower', y: 'S2', title: 'Power from falling water', sc: 'lake',
    f: 'P = η ρ g Q h', sum: 'A hydropower station turns the energy of falling water into electricity. More water and a bigger drop give more power.',
    p: [['Q', 'Water flow', 0.1, 100, 0.1, 10, 'm³/s'], ['h', 'Height of fall', 1, 300, 1, 40, 'm'], ['e', 'Efficiency', 50, 95, 1, 85, '%']],
    o: (p) => [['Electrical power', (p.e / 100) * 1000 * 9.8 * p.Q * p.h / 1e6, 'MW']], st: (p) => [`P = ${p.e / 100} × 1 000 × 9.8 × ${f(p.Q)} × ${p.h}`, `= ${f((p.e / 100) * 9800 * p.Q * p.h)} W = <b>${f((p.e / 100) * 9800 * p.Q * p.h / 1e6, 4)} MW</b>`],
    q: (p) => `A hydro plant uses ${f(p.Q)} m³/s of water falling ${p.h} m at ${p.e} % efficiency. What power does it produce (MW)?`, tol: 0.01, pr: ['Doubling the height of the dam…', ['doubles the power', 'halves it', 'no change'], 0, 'P ∝ h.'],
    w: 'Power = efficiency × ρ × g × flow × height.', why: 'Hydropower supplies a large share of Rwanda’s electricity.',
    u: [U('Rwandan hydro plants', 'Rivers in hilly regions power stations of a few to tens of MW.'), U('Micro-hydro', 'Small streams can power a village grid.'), U('Rusumo Falls', 'A regional project shares hydropower between countries.')],
    ex: [['River', 'Small plant', '10 m³/s falling 40 m at 85 %.', { Q: 10, h: 40, e: 85 }], ['Village', 'Micro-hydro', '0.5 m³/s falling 20 m at 70 %.', { Q: 0.5, h: 20, e: 70 }, 'farm'], ['Dam', 'Large plant', '80 m³/s falling 100 m at 90 %.', { Q: 80, h: 100, e: 90 }]] });

  F({ id: 'wind-power', s: 'physics', t: 'Energy · Wind', y: 'S2', title: 'Power from the wind', sc: 'out',
    f: 'P = ½ ρ A v³ × efficiency', sum: 'Wind power grows with the cube of wind speed: twice the wind gives eight times the power.',
    p: [['r', 'Blade length (radius)', 0.5, 60, 0.5, 2, 'm'], ['v', 'Wind speed', 1, 20, 0.5, 6, 'm/s'], ['e', 'Efficiency', 10, 59, 1, 35, '%']],
    o: (p) => [['Power', 0.5 * 1.2 * Math.PI * p.r * p.r * p.v ** 3 * (p.e / 100), 'W']], st: (p) => [`A = π × ${f(p.r)}² = ${f(Math.PI * p.r * p.r)} m²`, `P = ½ × 1.2 × ${f(Math.PI * p.r * p.r)} × ${f(p.v)}³ × ${p.e / 100} = <b>${f(0.5 * 1.2 * Math.PI * p.r * p.r * p.v ** 3 * (p.e / 100))} W</b>`],
    q: (p) => `A wind turbine with ${f(p.r)} m blades works in a ${f(p.v)} m/s wind at ${p.e} % efficiency. What power does it produce? (air density 1.2 kg/m³)`, tol: 0.01, pr: ['Wind speed doubles. Power becomes…', ['2×', '4×', '8×'], 2, 'P ∝ v³.'],
    w: 'Power = ½ρAv³ × efficiency.', why: 'Choosing windy sites matters hugely for turbines.',
    u: [U('Wind farms', 'Kenya’s Lake Turkana wind farm is one of Africa’s largest.'), U('Small turbines', 'Small turbines charge batteries in windy rural areas.'), U('Betz limit', 'No turbine can capture more than 59 % of the wind’s energy.')],
    ex: [['Hill', 'Small turbine', '2 m blades, 6 m/s wind, 35 %.', { r: 2, v: 6, e: 35 }], ['Coast', 'Large turbine', '50 m blades, 10 m/s, 45 %.', { r: 50, v: 10, e: 45 }], ['Hill', 'Light wind', '2 m blades, 3 m/s, 35 %.', { r: 2, v: 3, e: 35 }]] });

  F({ id: 'wv-percent', s: 'chemistry', t: 'Solutions · Concentration', y: 'S2', title: 'Percentage concentration (w/v)', sc: 'clinic',
    f: '% w/v = grams of solute ÷ mL of solution × 100', sum: 'Medical solutions are often labelled “% w/v”: grams of solute in every 100 mL.',
    p: [['g', 'Solute', 0.1, 200, 0.1, 9, 'g'], ['V', 'Solution volume', 10, 2000, 10, 1000, 'mL']],
    o: (p) => [['Concentration', (100 * p.g) / p.V, '% w/v']], st: (p) => [`${f(p.g)} ÷ ${p.V} × 100 = <b>${f((100 * p.g) / p.V, 4)} % w/v</b>`],
    q: (p) => `${f(p.g)} g of a solid is dissolved to make ${p.V} mL of solution. What is the % w/v?`, tol: 0.01, pr: ['Normal saline is 0.9 % w/v. 1 L contains…', ['0.9 g of salt', '9 g', '90 g'], 1, '0.9 g per 100 mL × 10.'],
    w: '% w/v = g ÷ mL × 100.', why: 'Doctors and pharmacists read and prepare these solutions.',
    u: [U('Saline drips', 'Normal saline is 0.9 % w/v NaCl.'), U('Glucose drips', '5 % glucose = 5 g per 100 mL.'), U('Disinfectants', 'Chlorine solutions for cleaning are given in %.')],
    ex: [['Hospital', 'Saline', '9 g of salt in 1 000 mL.', { g: 9, V: 1000 }, 'clinic'], ['Hospital', 'Glucose drip', '25 g of glucose in 500 mL.', { g: 25, V: 500 }, 'clinic'], ['Lab', 'Copper sulfate', '10 g in 200 mL.', { g: 10, V: 200 }, 'lab']] });

  F({ id: 'mass-percent-solution', s: 'chemistry', t: 'Solutions · Concentration', y: 'S2', title: 'Mass percentage of a solution', sc: 'kitchen',
    f: '% by mass = mass of solute ÷ (solute + solvent) × 100', sum: 'Mass percentage compares the dissolved substance with the total mass of the solution.',
    p: [['s', 'Solute', 1, 500, 1, 25, 'g'], ['w', 'Water', 10, 2000, 10, 225, 'g']],
    o: (p) => [['Mass percentage', (100 * p.s) / (p.s + p.w), '%']], st: (p) => [`total = ${p.s} + ${p.w} = ${p.s + p.w} g`, `% = ${p.s} ÷ ${p.s + p.w} × 100 = <b>${f((100 * p.s) / (p.s + p.w))} %</b>`],
    q: (p) => `${p.s} g of sugar is dissolved in ${p.w} g of water. What is the mass percentage of sugar?`, tol: 0.01, pr: ['20 g salt in 80 g water is…', ['25 %', '20 %', '80 %'], 1, '20 ÷ 100.'],
    w: '% = solute ÷ total × 100.', why: 'Food labels, syrups and brines use mass percentages.',
    u: [U('Food labels', 'Sugar content of drinks is given in percent.'), U('Pickling', 'Brines are made to a set salt percentage.'), U('Honey', 'Honey is about 80 % sugar by mass.')],
    ex: [['Kitchen', 'Sugar syrup', '25 g sugar in 225 g water.', { s: 25, w: 225 }], ['Factory', 'Brine', '50 g salt in 450 g water.', { s: 50, w: 450 }, 'factory'], ['Shop', 'Soft drink', '27 g sugar in 303 g water.', { s: 27, w: 303 }, 'market']] });

  F({ id: 'empirical-ratio', s: 'chemistry', t: 'Formulae · Empirical formula', y: 'S2', title: 'Empirical formula from masses', sc: 'lab',
    f: 'ratio = (mass X ÷ Ar X) : (mass Y ÷ Ar Y)', sum: 'Turn the mass of each element into moles; the simplest whole-number ratio gives the empirical formula.',
    p: [['a', 'Mass of carbon', 0.1, 100, 0.1, 12, 'g'], ['b', 'Mass of hydrogen', 0.1, 50, 0.1, 4, 'g']],
    o: (p) => [['H atoms per C atom', p.b / 1 / (p.a / 12), '']], st: (p) => [`moles C = ${f(p.a)} ÷ 12 = ${f(p.a / 12, 4)}`, `moles H = ${f(p.b)} ÷ 1 = ${f(p.b, 4)}`, `H : C = <b>${f(p.b / (p.a / 12), 3)}</b> : 1`],
    q: (p) => `A hydrocarbon contains ${f(p.a)} g of carbon and ${f(p.b)} g of hydrogen. How many H atoms are there per C atom?`, tol: 0.01, pr: ['12 g C and 4 g H gives…', ['CH₄', 'CH₂', 'C₂H'], 0, '1 mol C : 4 mol H.'],
    w: 'Divide each mass by its atomic mass; compare.', why: 'Chemists identify new substances from analysis.',
    u: [U('Fuel analysis', 'Labs analyse fuels to find their formulas.'), U('Food science', 'Sugars have empirical formula CH₂O.'), U('Forensics', 'Unknown powders are analysed this way.')],
    ex: [['Biogas', 'Methane', '12 g C and 4 g H.', { a: 12, b: 4 }, 'farm'], ['Lab', 'Ethene', '24 g C and 4 g H.', { a: 24, b: 4 }], ['Kitchen', 'Cooking gas', '36 g C and 8 g H.', { a: 36, b: 8 }, 'kitchen']] });

  F({ id: 'ions-in-salt', s: 'chemistry', t: 'The mole · Ions', y: 'S2', title: 'Moles of ions in a salt', sc: 'lab',
    f: 'moles of ions = moles of salt × ions per formula', sum: 'NaCl splits into 2 ions, CaCl₂ into 3, Al₂(SO₄)₃ into 5. The number of particles in solution depends on this.',
    p: [['n', 'Moles of salt', 0.01, 10, 0.01, 0.5, 'mol'], ['i', 'Ions per formula (NaCl 2, CaCl₂ 3, Al₂(SO₄)₃ 5)', 2, 5, 1, 3, '']],
    o: (p) => [['Moles of ions', p.n * p.i, 'mol']], st: (p) => [`${f(p.n)} × ${p.i} = <b>${f(p.n * p.i)} mol of ions</b>`],
    q: (p) => `${f(p.n)} mol of a salt that releases ${p.i} ions per formula dissolves in water. How many moles of ions are formed?`, tol: 0.01, pr: ['1 mol of CaCl₂ gives how many moles of ions?', ['1', '2', '3'], 2, 'Ca²⁺ + 2Cl⁻.'],
    w: 'Ions = moles of salt × ions per formula.', why: 'It explains why some salts lower freezing points more than others.',
    u: [U('Road salt', 'CaCl₂ melts ice better than NaCl because it gives more ions.'), U('ORS', 'Rehydration salts are balanced by ion content.'), U('Water treatment', 'Aluminium sulfate releases ions that clump dirt.')],
    ex: [['Kitchen', 'Table salt', '0.5 mol of NaCl.', { n: 0.5, i: 2 }, 'kitchen'], ['Road', 'De-icing salt', '2 mol of CaCl₂.', { n: 2, i: 3 }], ['Water plant', 'Alum', '0.1 mol of Al₂(SO₄)₃.', { n: 0.1, i: 5 }, 'factory']] });

  F({ id: 'gas-density-rtp', s: 'chemistry', t: 'Gases · Density', y: 'S2', title: 'Density of a gas at room conditions', sc: 'out',
    f: 'density (g/L) = molar mass ÷ 24', sum: 'One mole of any gas fills about 24 L at room conditions, so a gas’s density is its molar mass divided by 24.',
    p: [['M', 'Molar mass (H₂ 2, He 4, CH₄ 16, air 29, CO₂ 44, C₄H₁₀ 58)', 2, 150, 1, 44, 'g/mol']],
    o: (p) => [['Density', p.M / 24, 'g/L']], st: (p) => [`${p.M} ÷ 24 = <b>${f(p.M / 24, 4)} g/L</b>`],
    q: (p) => `What is the density of a gas with molar mass ${p.M} g/mol at room conditions?`, tol: 0.01, pr: ['Air (about 29 g/mol) has a density of about…', ['1.2 g/L', '29 g/L', '0.12 g/L'], 0, '29 ÷ 24 ≈ 1.2.'],
    w: 'Density = M ÷ 24 g/L.', why: 'It tells which gases rise and which collect near the floor.',
    u: [U('Gas leaks', 'Butane (2.4 g/L) sinks and collects on the floor.'), U('Balloons', 'Helium (0.17 g/L) lifts balloons.'), U('Fire safety', 'CO₂ (1.8 g/L) smothers fires by sinking over them.')],
    ex: [['Kitchen', 'Butane', 'Butane, M = 58.', { M: 58 }, 'kitchen'], ['Festival', 'Helium', 'Helium, M = 4.', { M: 4 }], ['Lab', 'Carbon dioxide', 'CO₂, M = 44.', { M: 44 }, 'lab']] });

  F({ id: 'oxygen-in-air', s: 'chemistry', t: 'Air · Composition', y: 'S2', title: 'Measuring the oxygen in air', sc: 'lab',
    f: '% oxygen = volume used up ÷ starting volume × 100', sum: 'When iron rusts or copper is heated in a closed tube of air, oxygen is used up and the gas volume shrinks by about one fifth.',
    p: [['V1', 'Starting volume', 10, 500, 1, 100, 'cm³'], ['V2', 'Final volume', 5, 500, 1, 79, 'cm³']], ok: (p) => p.V2 < p.V1,
    o: (p) => [['Oxygen in air', (100 * (p.V1 - p.V2)) / p.V1, '%']], st: (p) => [`used = ${p.V1} − ${p.V2} = ${p.V1 - p.V2} cm³`, `% = ${p.V1 - p.V2} ÷ ${p.V1} × 100 = <b>${f((100 * (p.V1 - p.V2)) / p.V1)} %</b>`],
    q: (p) => `Air in a syringe shrinks from ${p.V1} cm³ to ${p.V2} cm³ as copper uses up its oxygen. What percentage of the air was oxygen?`, tol: 0.01, pr: ['A 100 cm³ sample shrinks to about…', ['79 cm³', '50 cm³', '99 cm³'], 0, 'About 21 % is oxygen.'],
    w: '% oxygen = volume lost ÷ starting volume × 100.', why: 'It shows experimentally what air is made of.',
    u: [U('School practicals', 'The iron-wool experiment shows the volume drops by about 21 %.'), U('Lavoisier', 'He showed burning uses up part of the air (oxygen).'), U('Medical oxygen', 'Oxygen concentrators separate oxygen from air.')],
    ex: [['School lab', 'Copper and air', '100 cm³ shrinks to 79 cm³.', { V1: 100, V2: 79 }], ['Lab', 'Iron wool', '50 cm³ shrinks to 40 cm³.', { V1: 50, V2: 40 }], ['Lab', 'Phosphorus', '200 cm³ shrinks to 158 cm³.', { V1: 200, V2: 158 }]] });

  F({ id: 'npk-nutrient', s: 'chemistry', t: 'Fertilisers', y: 'S2', title: 'Nutrients in a fertiliser bag', sc: 'farm',
    f: 'nutrient (kg) = bag mass × % on label ÷ 100', sum: 'An NPK label like 17-17-17 means 17 % nitrogen, 17 % phosphate and 17 % potash by mass.',
    p: [['m', 'Bag mass', 1, 100, 1, 50, 'kg'], ['n', 'N %', 0, 46, 1, 17, '%'], ['ph', 'P %', 0, 46, 1, 17, '%'], ['k', 'K %', 0, 60, 1, 17, '%']],
    o: (p) => [['Nitrogen', (p.m * p.n) / 100, 'kg'], ['Phosphate', (p.m * p.ph) / 100, 'kg'], ['Potash', (p.m * p.k) / 100, 'kg']], st: (p) => [`N = ${p.m} × ${p.n} % = <b>${f((p.m * p.n) / 100)} kg</b>`, `P = ${f((p.m * p.ph) / 100)} kg, K = ${f((p.m * p.k) / 100)} kg`],
    q: (p) => `A ${p.m} kg bag of ${p.n}-${p.ph}-${p.k} fertiliser contains how many kg of nitrogen?`, tol: 0.01, pr: ['A 50 kg bag of 17-17-17 has how much nitrogen?', ['17 kg', '8.5 kg', '50 kg'], 1, '50 × 0.17.'],
    w: 'Nutrient mass = bag × percentage.', why: 'Farmers choose fertilisers by nutrient content, not just price.',
    u: [U('NPK 17-17-17', 'A common balanced fertiliser used for maize and vegetables.'), U('DAP 18-46-0', 'Rich in phosphate for planting.'), U('Urea 46-0-0', 'High nitrogen for top-dressing.')],
    ex: [['Farm', 'NPK bag', '50 kg of 17-17-17.', { m: 50, n: 17, ph: 17, k: 17 }], ['Farm', 'DAP', '50 kg of 18-46-0.', { m: 50, n: 18, ph: 46, k: 0 }], ['Farm', 'Urea', '25 kg of 46-0-0.', { m: 25, n: 46, ph: 0, k: 0 }]] });

  F({ id: 'co2-from-carbonate', s: 'chemistry', t: 'Reactions · Gas volumes', y: 'S2', title: 'CO₂ from a carbonate and acid', sc: 'lab',
    f: 'V(CO₂) = (mass ÷ 100) × 24 dm³ for CaCO₃', sum: 'Calcium carbonate reacts with acid: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂. 100 g gives 1 mol (24 dm³) of CO₂.',
    p: [['m', 'Mass of CaCO₃', 0.1, 200, 0.1, 5, 'g']],
    o: (p) => [['CO₂ volume', (p.m / 100) * 24, 'dm³'], ['CO₂ mass', (p.m / 100) * 44, 'g']], st: (p) => [`moles = ${f(p.m)} ÷ 100 = ${f(p.m / 100, 4)} mol`, `V = ${f(p.m / 100, 4)} × 24 = <b>${f((p.m / 100) * 24, 4)} dm³</b>`],
    q: (p) => `${f(p.m)} g of marble chips (CaCO₃, M = 100) react completely with acid. What volume of CO₂ is produced at room conditions?`, tol: 0.01, pr: ['Acid rain slowly dissolves limestone buildings because…', ['carbonates react with acid', 'limestone melts', 'rain is heavy'], 0, 'CO₂ is released as the stone dissolves.'],
    w: 'Volume = moles × 24 dm³.', why: 'It predicts gas from antacids, baking and acid rain on buildings.',
    u: [U('Antacids', 'Calcium carbonate tablets neutralise stomach acid and release CO₂.'), U('Acid rain', 'Limestone and marble buildings are damaged by acid rain.'), U('Caves', 'Slightly acidic water dissolves limestone to form caves.')],
    ex: [['School lab', 'Marble chips', '5 g of marble with excess acid.', { m: 5 }], ['Pharmacy', 'Antacid tablet', 'A 1 g CaCO₃ tablet in stomach acid.', { m: 1 }, 'clinic'], ['Factory', 'Big sample', '100 g of limestone with acid.', { m: 100 }, 'factory']] });

  F({ id: 'salt-from-neutralisation', s: 'chemistry', t: 'Acids and bases · Salts', y: 'S2', title: 'Mass of salt from neutralisation', sc: 'lab',
    f: 'mass of NaCl = moles of acid × 58.5', sum: 'HCl + NaOH → NaCl + H₂O. Each mole of acid neutralised makes one mole (58.5 g) of salt.',
    p: [['c', 'Acid concentration', 0.1, 2, 0.1, 1, 'mol/L'], ['V', 'Acid volume', 10, 1000, 10, 250, 'mL']],
    o: (p) => [['Salt formed', ((p.c * p.V) / 1000) * 58.5, 'g']], st: (p) => [`moles HCl = ${f(p.c)} × ${f(p.V / 1000)} = ${f((p.c * p.V) / 1000, 4)} mol`, `mass NaCl = × 58.5 = <b>${f(((p.c * p.V) / 1000) * 58.5)} g</b>`],
    q: (p) => `${p.V} mL of ${f(p.c)} mol/L HCl is exactly neutralised by NaOH. What mass of salt forms? (NaCl = 58.5)`, tol: 0.01, pr: ['Acid + alkali gives…', ['salt + water', 'gas only', 'metal'], 0, 'Neutralisation.'],
    w: 'Salt mass = moles of acid × molar mass of salt.', why: 'Salts for fertilisers, food and medicine are made this way.',
    u: [U('Fertiliser making', 'Ammonia + nitric acid makes ammonium nitrate.'), U('School practicals', 'Pupils make salt crystals by neutralisation.'), U('Waste treatment', 'Acid waste is neutralised before disposal.')],
    ex: [['School lab', 'Making salt', '250 mL of 1 mol/L HCl.', { c: 1, V: 250 }], ['Lab', 'Small batch', '50 mL of 0.5 mol/L HCl.', { c: 0.5, V: 50 }], ['Factory', 'Waste acid', '1 000 mL of 2 mol/L HCl.', { c: 2, V: 1000 }, 'factory']] });

  F({ id: 'pythagoras-3d', s: 'computing', t: 'Mathematics · 3D geometry', y: 'S2', title: 'Longest diagonal of a box', sc: 'room',
    f: 'd = √(l² + w² + h²)', sum: 'Pythagoras in 3D: the longest straight line inside a box goes from one corner to the opposite corner.',
    p: [['l', 'Length', 0.1, 20, 0.1, 3, 'm'], ['w', 'Width', 0.1, 20, 0.1, 2, 'm'], ['h', 'Height', 0.1, 10, 0.1, 2, 'm']],
    o: (p) => [['Diagonal', Math.sqrt(p.l * p.l + p.w * p.w + p.h * p.h), 'm']], st: (p) => [`d = √(${f(p.l)}² + ${f(p.w)}² + ${f(p.h)}²)`, `= <b>${f(Math.sqrt(p.l * p.l + p.w * p.w + p.h * p.h))} m</b>`],
    q: (p) => `What is the longest pole that fits in a room ${f(p.l)} m × ${f(p.w)} m × ${f(p.h)} m?`, tol: 0.01, pr: ['A 1 × 1 × 1 cube has a space diagonal of…', ['1', '√2', '√3'], 2, '√(1+1+1).'],
    w: 'Diagonal = √(l² + w² + h²).', why: 'Moving long objects, cable runs and packing.',
    u: [U('Moving furniture', 'Will a long pipe or ladder fit in a room or truck?'), U('Packaging', 'Long items need boxes with enough diagonal.'), U('Construction', 'Diagonal braces in frames.')],
    ex: [['Home', 'Room', 'A 3 m × 2 m × 2 m room.', { l: 3, w: 2, h: 2 }], ['Truck', 'Lorry box', 'A 6 m × 2.4 m × 2.4 m lorry box.', { l: 6, w: 2.4, h: 2.4 }, 'road'], ['School', 'Cupboard', 'A 1 m × 0.5 m × 2 m cupboard.', { l: 1, w: 0.5, h: 2 }, 'school']] });

  F({ id: 'chord-length', s: 'computing', t: 'Mathematics · Circles', y: 'S2', title: 'Length of a chord', sc: 'out',
    f: 'chord = 2√(r² − d²)', sum: 'A chord at distance d from the centre of a circle has half-length √(r² − d²) by Pythagoras.',
    p: [['r', 'Radius', 1, 50, 0.5, 10, 'm'], ['d', 'Distance from centre', 0, 49, 0.5, 6, 'm']], ok: (p) => p.d < p.r,
    o: (p) => [['Chord length', 2 * Math.sqrt(Math.max(0, p.r * p.r - p.d * p.d)), 'm']], st: (p) => [`half chord = √(${f(p.r)}² − ${f(p.d)}²) = ${f(Math.sqrt(Math.max(0, p.r * p.r - p.d * p.d)))}`, `chord = <b>${f(2 * Math.sqrt(Math.max(0, p.r * p.r - p.d * p.d)))} m</b>`],
    q: (p) => `A circle of radius ${f(p.r)} m has a chord ${f(p.d)} m from the centre. How long is the chord?`, tol: 0.01, pr: ['A chord through the centre is…', ['the diameter', 'the radius', 'zero'], 0, 'd = 0 → 2r.'],
    w: 'Chord = 2√(r² − d²).', why: 'Round tanks, arches and wells use chord lengths.',
    u: [U('Water in pipes', 'The water surface width in a part-full pipe is a chord.'), U('Arches', 'Builders find the span of arched doorways.'), U('Round huts', 'Beams across round roofs are chords.')],
    ex: [['Village', 'Beam across a hut', 'A hut of radius 4 m; beam 2 m from the centre.', { r: 4, d: 2 }], ['Factory', 'Part-full pipe', 'A pipe of radius 0.5 m; water surface 0.3 m from centre.', { r: 0.5, d: 0.3 }, 'factory'], ['Town', 'Roundabout path', 'Radius 10 m; path 6 m from centre.', { r: 10, d: 6 }]] });

  F({ id: 'markup-margin', s: 'computing', t: 'Mathematics · Business', y: 'S2', title: 'Markup and profit margin', sc: 'market',
    f: 'markup = profit ÷ cost × 100 ; margin = profit ÷ price × 100', sum: 'Markup compares profit with cost; margin compares profit with selling price. They are not the same.',
    p: [['c', 'Cost price', 100, 100000, 100, 8000, 'RWF'], ['s', 'Selling price', 100, 150000, 100, 10000, 'RWF']], ok: (p) => p.s > p.c,
    o: (p) => [['Markup', (100 * (p.s - p.c)) / p.c, '%'], ['Margin', (100 * (p.s - p.c)) / p.s, '%']], st: (p) => [`profit = ${p.s - p.c} RWF`, `markup = ${p.s - p.c} ÷ ${p.c} × 100 = <b>${f((100 * (p.s - p.c)) / p.c)} %</b>`, `margin = ${p.s - p.c} ÷ ${p.s} × 100 = ${f((100 * (p.s - p.c)) / p.s)} %`],
    q: (p) => `A trader buys at ${p.c} RWF and sells at ${p.s} RWF. What is the percentage markup?`, tol: 0.01, pr: ['Cost 80, price 100. Margin?', ['25 %', '20 %', '80 %'], 1, '20 ÷ 100.'],
    w: 'Markup uses cost; margin uses price.', why: 'Businesses must not confuse them when setting prices.',
    u: [U('Shops', 'Shops add a markup to cover rent and wages.'), U('Accounting', 'Margins appear in company reports.'), U('Cooperatives', 'Cooperatives compare margins on different crops.')],
    ex: [['Shop', 'Soap bars', 'Bought at 8 000, sold at 10 000 RWF per box.', { c: 8000, s: 10000 }], ['Market', 'Avocados', 'Bought at 100, sold at 200 RWF each.', { c: 100, s: 200 }], ['Phone shop', 'Phone', 'Bought at 90 000, sold at 105 000 RWF.', { c: 90000, s: 105000 }, 'phone']] });

  F({ id: 'median-position', s: 'computing', t: 'Mathematics · Statistics', y: 'S2', title: 'Position of the median', sc: 'school',
    f: 'median position = (n + 1) ÷ 2', sum: 'Put data in order. The median is the middle value; for n values it is at position (n + 1) ÷ 2.',
    p: [['n', 'Number of values', 1, 501, 1, 25, '']],
    o: (p) => [['Median position', (p.n + 1) / 2, '']], st: (p) => [`(${p.n} + 1) ÷ 2 = <b>${f((p.n + 1) / 2)}</b>`, p.n % 2 ? '!Odd: the median is that single value.' : '!Even: the median is halfway between the two middle values.'],
    q: (p) => `${p.n} pupils’ heights are put in order. Which position is the median?`, abs: 0.01, pr: ['7 values in order: median position?', ['3', '3.5', '4'], 2, '(7 + 1) ÷ 2 = 4.'],
    w: 'Median position = (n + 1) ÷ 2.', why: 'The median is not affected by extreme values, unlike the mean.',
    u: [U('Incomes', 'Median income is used because a few very rich people distort the mean.'), U('House prices', 'Reports use median prices.'), U('Exam results', 'Schools compare medians of classes.')],
    ex: [['School', 'Class heights', '25 pupils.', { n: 25 }], ['Market', 'Price survey', '40 stalls.', { n: 40 }, 'market'], ['Sport', 'Race times', '9 runners.', { n: 9 }, 'sport']] });

  F({ id: 'complement-probability', s: 'computing', t: 'Mathematics · Probability', y: 'S2', title: 'Probability that something does NOT happen', sc: 'out',
    f: 'P(not A) = 1 − P(A)', sum: 'Either an event happens or it does not, so the two probabilities add to 1.',
    p: [['p', 'P(A)', 0, 1, 0.01, 0.3, '']],
    o: (p) => [['P(not A)', 1 - p.p, '']], st: (p) => [`1 − ${f(p.p)} = <b>${f(1 - p.p)}</b>`],
    q: (p) => `The chance of rain tomorrow is ${f(p.p)}. What is the chance of no rain?`, abs: 0.005, pr: ['P(rain) = 0.7. P(no rain)?', ['0.3', '0.7', '1.7'], 0, '1 − 0.7.'],
    w: 'P(not A) = 1 − P(A).', why: 'Often it is easier to find the chance that something does not happen.',
    u: [U('Weather', 'A 30 % chance of rain means 70 % chance of a dry day.'), U('Quality', 'If 2 % are faulty, 98 % are good.'), U('Games', 'Chance of not rolling a six = 5/6.')],
    ex: [['Weather', 'Rain forecast', 'P(rain) = 0.3.', { p: 0.3 }], ['Factory', 'Faulty bulbs', 'P(faulty) = 0.02.', { p: 0.02 }, 'factory'], ['Game', 'Rolling a six', 'P(six) = 1/6 ≈ 0.17.', { p: 0.17 }]] });

  F({ id: 'expected-frequency', s: 'computing', t: 'Mathematics · Probability', y: 'S2', title: 'Expected frequency', sc: 'farm',
    f: 'expected number = probability × number of trials', sum: 'If something happens with probability p, in n tries you expect it about p × n times.',
    p: [['p', 'Probability', 0.01, 1, 0.01, 0.8, ''], ['n', 'Number of trials', 1, 10000, 1, 500, '']],
    o: (p) => [['Expected number', p.p * p.n, '']], st: (p) => [`${f(p.p)} × ${p.n} = <b>${f(p.p * p.n)}</b>`],
    q: (p) => `Seeds germinate with probability ${f(p.p)}. If ${p.n} seeds are planted, how many are expected to germinate?`, tol: 0.01, pr: ['A fair coin tossed 200 times: expected heads?', ['100', '50', '200'], 0, '0.5 × 200.'],
    w: 'Expected = p × n.', why: 'Planning seed, stock, staff and medicines.',
    u: [U('Seeds', 'Farmers plant extra to allow for seeds that do not germinate.'), U('Vaccines', 'Health planners estimate how many people will come.'), U('Insurance', 'Insurers expect a number of claims each year.')],
    ex: [['Farm', 'Bean seeds', '500 seeds, germination 0.8.', { p: 0.8, n: 500 }], ['Clinic', 'Appointments', '200 bookings; 0.9 show up.', { p: 0.9, n: 200 }, 'clinic'], ['Factory', 'Faults', '10 000 items; 0.01 faulty.', { p: 0.01, n: 10000 }, 'factory']] });

  F({ id: 'elevation-height', s: 'computing', t: 'Mathematics · Trigonometry', y: 'S2', title: 'Height using the angle of elevation', sc: 'power',
    f: 'height = distance × tan(angle) + eye height', sum: 'Stand a known distance away, measure the angle up to the top, and use tan.',
    p: [['d', 'Distance from base', 1, 500, 1, 30, 'm'], ['a', 'Angle of elevation', 1, 85, 1, 40, '°'], ['e', 'Eye height', 0, 2, 0.1, 1.5, 'm']],
    o: (p) => [['Height', p.d * Math.tan(rad(p.a)) + p.e, 'm']], st: (p) => [`${p.d} × tan ${p.a}° = ${f(p.d * Math.tan(rad(p.a)))} m`, `+ ${f(p.e)} m = <b>${f(p.d * Math.tan(rad(p.a)) + p.e)} m</b>`],
    q: (p) => `Standing ${p.d} m from a mast, the angle to the top is ${p.a}° and your eyes are ${f(p.e)} m above the ground. How tall is the mast?`, tol: 0.01, pr: ['At 45°, height (ignoring eye height) equals…', ['the distance', 'half the distance', 'twice the distance'], 0, 'tan 45° = 1.'],
    w: 'Height = distance × tan(angle) + eye level.', why: 'Measuring towers, trees and buildings safely from the ground.',
    u: [U('Surveying', 'Surveyors measure heights with clinometers.'), U('Phone masts', 'Engineers check mast heights for coverage.'), U('Forestry', 'Tree heights are estimated for timber volume.')],
    ex: [['Town', 'Phone mast', '30 m away, angle 40°, eyes at 1.5 m.', { d: 30, a: 40, e: 1.5 }], ['Forest', 'Tall tree', '20 m away, angle 55°, eyes at 1.6 m.', { d: 20, a: 55, e: 1.6 }, 'farm'], ['School', 'Flagpole', '15 m away, angle 30°, eyes at 1.4 m.', { d: 15, a: 30, e: 1.4 }, 'school']] });

  F({ id: 'area-scale', s: 'computing', t: 'Mathematics · Similarity', y: 'S2', title: 'Area and volume scale factors', sc: 'farm',
    f: 'area × k² ; volume × k³', sum: 'If lengths are multiplied by k, areas are multiplied by k² and volumes by k³.',
    p: [['k', 'Length scale factor', 0.1, 10, 0.1, 2, ''], ['A', 'Original area', 1, 1000, 1, 50, 'm²']],
    o: (p) => [['New area', p.A * p.k * p.k, 'm²'], ['Volume factor', p.k ** 3, '×']], st: (p) => [`area factor = ${f(p.k)}² = ${f(p.k * p.k)}`, `new area = ${p.A} × ${f(p.k * p.k)} = <b>${f(p.A * p.k * p.k)} m²</b>`, `volume factor = ${f(p.k ** 3)}`],
    q: (p) => `A plot of ${p.A} m² is enlarged so every length is ${f(p.k)} times longer. What is the new area?`, tol: 0.01, pr: ['A model car is 1/10 the length of the real car. Its volume is…', ['1/10', '1/100', '1/1 000'], 2, '(1/10)³.'],
    w: 'Areas scale by k², volumes by k³.', why: 'Maps, models and recipes depend on scale factors.',
    u: [U('Maps', 'A 1 : 10 000 map shrinks areas by 100 000 000.'), U('Models', 'Architects build scale models of buildings.'), U('Cooking', 'A pot twice as wide and tall holds 8 times as much.')],
    ex: [['Farm', 'Bigger plot', '50 m² plot, lengths doubled.', { k: 2, A: 50 }], ['Kitchen', 'Bigger pot', 'Base 0.1 m², lengths ×1.5.', { k: 1.5, A: 1 }, 'kitchen'], ['Map', 'Map area', '1 m² on paper; scale factor 0.5.', { k: 0.5, A: 1 }, 'school']] });

  F({ id: 'road-gradient', s: 'computing', t: 'Mathematics · Gradient', y: 'S2', title: 'Road gradient in per cent', sc: 'road',
    f: 'gradient % = rise ÷ horizontal distance × 100 ; angle = tan⁻¹(rise ÷ run)', sum: 'A 10 % hill rises 10 m for every 100 m along. Steep roads are slow and dangerous for lorries.',
    p: [['r', 'Rise', 1, 200, 1, 12, 'm'], ['d', 'Horizontal distance', 10, 2000, 10, 100, 'm']],
    o: (p) => [['Gradient', (100 * p.r) / p.d, '%'], ['Angle', (Math.atan(p.r / p.d) * 180) / Math.PI, '°']], st: (p) => [`${p.r} ÷ ${p.d} × 100 = <b>${f((100 * p.r) / p.d)} %</b>`, `angle = tan⁻¹(${f(p.r / p.d, 4)}) = ${f((Math.atan(p.r / p.d) * 180) / Math.PI)}°`],
    q: (p) => `A road rises ${p.r} m over a horizontal distance of ${p.d} m. What is its gradient in per cent?`, tol: 0.01, pr: ['A 100 % gradient means an angle of…', ['90°', '45°', '100°'], 1, 'rise = run.'],
    w: 'Gradient % = rise ÷ run × 100.', why: 'Engineers design roads in hilly Rwanda with safe gradients.',
    u: [U('Road design', 'Main roads are kept below about 8–10 % where possible.'), U('Truck safety', 'Steep descents need low gears to avoid brake failure.'), U('Ramps', 'Wheelchair ramps should be about 8 % (1 in 12).')],
    ex: [['Hills', 'Hill road', 'Rises 12 m in 100 m.', { r: 12, d: 100 }], ['School', 'Ramp', 'A long ramp rises 10 m over 120 m.', { r: 10, d: 120 }, 'school'], ['Mountain', 'Steep track', 'Rises 50 m in 200 m.', { r: 50, d: 200 }]] });

  F({ id: 'venn-union', s: 'computing', t: 'Mathematics · Sets', y: 'S2', title: 'Counting with Venn diagrams', sc: 'school',
    f: 'n(A or B) = n(A) + n(B) − n(both)', sum: 'When two groups overlap, adding them counts the overlap twice, so subtract it once.',
    p: [['a', 'In group A', 0, 200, 1, 30, ''], ['b', 'In group B', 0, 200, 1, 25, ''], ['c', 'In both', 0, 200, 1, 10, '']], ok: (p) => p.c <= Math.min(p.a, p.b),
    o: (p) => [['In A or B', p.a + p.b - p.c, '']], st: (p) => [`${p.a} + ${p.b} − ${p.c} = <b>${p.a + p.b - p.c}</b>`],
    q: (p) => `${p.a} pupils play football, ${p.b} play basketball and ${p.c} play both. How many play at least one?`, abs: 0.1, pr: ['20 like tea, 15 like coffee, 5 like both. How many like at least one?', ['35', '30', '40'], 1, '20 + 15 − 5.'],
    w: 'Union = A + B − both.', why: 'Surveys and databases count overlapping groups.',
    u: [U('School clubs', 'Counting pupils in at least one club.'), U('Health surveys', 'People with either of two conditions.'), U('Databases', 'Search results matching either keyword.')],
    ex: [['School', 'Sports', '30 football, 25 basketball, 10 both.', { a: 30, b: 25, c: 10 }], ['Survey', 'Phones', '60 have a smartphone, 40 a radio, 25 both.', { a: 60, b: 40, c: 25 }, 'phone'], ['Market', 'Customers', '80 bought rice, 50 beans, 30 both.', { a: 80, b: 50, c: 30 }, 'market']] });

  F({ id: 'password-entropy', s: 'computing', t: 'Computing · Cyber security', y: 'S2', title: 'Password strength in bits', sc: 'phone',
    f: 'strength = length × log₂(characters)', sum: 'Security experts measure password strength in bits. Each extra bit doubles the guesses needed.',
    p: [['L', 'Length', 4, 24, 1, 10, ''], ['c', 'Character set size', 10, 94, 1, 62, '']],
    o: (p) => [['Strength', p.L * Math.log2(p.c), 'bits']], st: (p) => [`${p.L} × log₂ ${p.c} = ${p.L} × ${f(Math.log2(p.c), 4)}`, `= <b>${f(p.L * Math.log2(p.c))} bits</b>`, p.L * Math.log2(p.c) >= 60 ? '!60+ bits: strong for most uses.' : '!Under 60 bits: make it longer.'],
    q: (p) => `A password of length ${p.L} uses ${p.c} possible characters. What is its strength in bits?`, tol: 0.01, pr: ['Which is stronger: 8 mixed characters (62) or 16 lowercase letters (26)?', ['8 mixed', '16 lowercase', 'Same'], 1, '47.6 vs 75.2 bits.'],
    w: 'Bits = length × log₂(character set).', why: 'Strong passwords protect mobile money, email and school systems.',
    u: [U('Passphrases', 'Four random words beat short complex passwords.'), U('Bank apps', 'Banks require minimum password strength.'), U('Wi-Fi', 'Long Wi-Fi keys are hard to crack.')],
    ex: [['Phone', 'Short mixed', '8 characters from 62.', { L: 8, c: 62 }], ['Office', 'Passphrase', '20 lowercase letters (26).', { L: 20, c: 26 }, 'room'], ['Bank', 'PIN', '4 digits (10).', { L: 4, c: 10 }, 'market']] });

  F({ id: 'data-per-month', s: 'computing', t: 'Computing · Data use', y: 'S2', title: 'Monthly data use', sc: 'phone',
    f: 'data per month = (minutes per day × MB per minute) × 30', sum: 'Different apps use different amounts of data per minute. Multiply by your daily use and the days.',
    p: [['m', 'Minutes per day', 5, 600, 5, 60, 'min'], ['r', 'Data per minute (chat 0.1, music 1, SD video 7, HD video 25)', 0.1, 30, 0.1, 7, 'MB/min']],
    o: (p) => [['Data per month', (p.m * p.r * 30) / 1000, 'GB']], st: (p) => [`per day = ${p.m} × ${f(p.r)} = ${f(p.m * p.r)} MB`, `per month = × 30 = <b>${f((p.m * p.r * 30) / 1000)} GB</b>`],
    q: (p) => `You use an app for ${p.m} minutes a day at ${f(p.r)} MB per minute. How many GB do you use in 30 days?`, tol: 0.01, pr: ['Watching HD video uses data ___ than chatting.', ['far faster', 'slower', 'the same'], 0, 'About 250× more per minute.'],
    w: 'Monthly data = minutes × rate × 30.', why: 'Choosing the right bundle saves money.',
    u: [U('Bundles', 'Families choose bundles based on usage.'), U('Schools', 'Schools plan data for online lessons.'), U('Settings', 'Lower video quality saves data.')],
    ex: [['Phone', 'Video watcher', '60 min/day of SD video (7 MB/min).', { m: 60, r: 7 }], ['Phone', 'Music', '120 min/day of music (1 MB/min).', { m: 120, r: 1 }], ['Phone', 'Chat', '90 min/day of messaging (0.1 MB/min).', { m: 90, r: 0.1 }]] });

  F({ id: 'time-scaling', s: 'computing', t: 'Computing · Algorithms', y: 'S2', title: 'How running time grows', sc: 'room',
    f: 'new time = old time × (new n ÷ old n)ᵏ', sum: 'A linear algorithm (k = 1) takes twice as long for twice the data; a quadratic one (k = 2) takes four times as long.',
    p: [['t', 'Time for old size', 0.1, 100, 0.1, 2, 's'], ['r', 'Data grows by factor', 1, 100, 1, 10, '×'], ['k', 'Power k (1 linear, 2 quadratic, 3 cubic)', 1, 3, 1, 2, '']],
    o: (p) => [['New time', p.t * p.r ** p.k, 's']], st: (p) => [`${f(p.t)} × ${p.r}^${p.k} = <b>${f(p.t * p.r ** p.k)} s</b>`],
    q: (p) => `An algorithm with growth n^${p.k} takes ${f(p.t)} s. How long for ${p.r} times as much data?`, tol: 0.01, pr: ['A quadratic algorithm with 10× more data takes…', ['10× longer', '100× longer', 'the same'], 1, '10².'],
    w: 'Time scales with (growth factor)^k.', why: 'Choosing efficient algorithms matters as data grows.',
    u: [U('Sorting', 'Bubble sort (n²) becomes very slow for large lists.'), U('Search engines', 'They need near-linear algorithms for billions of pages.'), U('School systems', 'Results software must handle every pupil quickly.')],
    ex: [['Office', 'Sorting records', '2 s for 1 000 records with n²; now 10× more.', { t: 2, r: 10, k: 2 }], ['School', 'Linear scan', '0.5 s; data grows 20×.', { t: 0.5, r: 20, k: 1 }, 'school'], ['Lab', 'Cubic method', '1 s; data grows 5×.', { t: 1, r: 5, k: 3 }, 'lab']] });

  F({ id: 'mean-change', s: 'computing', t: 'Mathematics · Statistics', y: 'S2', title: 'New mean after adding a value', sc: 'school',
    f: 'new mean = (old mean × n + new value) ÷ (n + 1)', sum: 'Rebuild the total from the old mean, add the new value, and divide by the new count.',
    p: [['m', 'Old mean', 0, 100, 0.5, 60, ''], ['n', 'Number of values', 1, 100, 1, 9, ''], ['x', 'New value', 0, 100, 1, 90, '']],
    o: (p) => [['New mean', (p.m * p.n + p.x) / (p.n + 1), '']], st: (p) => [`old total = ${f(p.m)} × ${p.n} = ${f(p.m * p.n)}`, `new mean = (${f(p.m * p.n)} + ${p.x}) ÷ ${p.n + 1} = <b>${f((p.m * p.n + p.x) / (p.n + 1))}</b>`],
    q: (p) => `The mean of ${p.n} marks is ${f(p.m)}. A new pupil scores ${p.x}. What is the new mean?`, tol: 0.01, pr: ['Mean of 4 values is 10. Add 20. New mean?', ['12', '15', '11'], 0, '(40 + 20) ÷ 5.'],
    w: 'New mean = (old total + new) ÷ new count.', why: 'Updating averages without re-adding everything.',
    u: [U('Class averages', 'Update when a new pupil joins.'), U('Sports', 'Batting and scoring averages update after each game.'), U('Ratings', 'App ratings update with each new review.')],
    ex: [['School', 'New pupil', 'Mean 60 for 9 pupils; new score 90.', { m: 60, n: 9, x: 90 }], ['Sport', 'Goals per game', 'Mean 1.5 for 10 games; new game 4 goals.', { m: 1.5, n: 10, x: 4 }, 'sport'], ['Phone', 'App rating', 'Mean 4 from 50 ratings; new rating 1.', { m: 4, n: 50, x: 1 }, 'phone']] });

  F({ id: 'net-pay', s: 'computing', t: 'Mathematics · Money', y: 'S2', title: 'Net pay after deductions', sc: 'market',
    f: 'net pay = gross − tax − pension − other', sum: 'Workers receive their gross pay minus deductions such as income tax and pension contributions (rates here are illustrative).',
    p: [['g', 'Gross pay', 50000, 2000000, 10000, 400000, 'RWF'], ['t', 'Tax rate (illustrative)', 0, 30, 1, 20, '%'], ['pe', 'Pension rate (illustrative)', 0, 10, 0.5, 3, '%']],
    o: (p) => [['Net pay', p.g * (1 - p.t / 100 - p.pe / 100), 'RWF']], st: (p) => [`tax = ${f((p.g * p.t) / 100)} RWF, pension = ${f((p.g * p.pe) / 100)} RWF`, `net = ${p.g} − ${f((p.g * (p.t + p.pe)) / 100)} = <b>${f(p.g * (1 - p.t / 100 - p.pe / 100))} RWF</b>`],
    q: (p) => `A worker earns ${p.g} RWF gross. Tax is ${p.t} % and pension ${p.pe} % (illustrative). What is the net pay?`, tol: 0.01, pr: ['Gross pay is…', ['before deductions', 'after deductions', 'the tax only'], 0, 'Net is after deductions.'],
    w: 'Net = gross − deductions.', why: 'Understanding payslips helps workers plan budgets.',
    u: [U('Payslips', 'Every payslip shows gross, deductions and net pay.'), U('Pensions', 'Pension contributions save for retirement.'), U('Public services', 'Taxes fund schools, roads and hospitals.')],
    ex: [['Office', 'Monthly salary', '400 000 RWF, 20 % tax, 3 % pension.', { g: 400000, t: 20, pe: 3 }], ['School', 'Teacher', '250 000 RWF, 10 % tax, 3 % pension.', { g: 250000, t: 10, pe: 3 }, 'school'], ['Factory', 'Technician', '600 000 RWF, 25 % tax, 5 % pension.', { g: 600000, t: 25, pe: 5 }, 'factory']] });

  /* ============================ S3 ============================ */
  F({ id: 'horizontal-launch', s: 'physics', t: 'Motion · Projectiles', y: 'S3', title: 'Horizontal launch', sc: 'out',
    f: 'range = v × √(2h ÷ g)', sum: 'Something thrown sideways falls as if dropped while moving forward at constant speed. The fall time sets how far it goes.',
    p: [['v', 'Horizontal speed', 0.5, 50, 0.5, 8, 'm/s'], ['h', 'Height', 0.5, 100, 0.5, 5, 'm']],
    o: (p) => [['Range', p.v * Math.sqrt((2 * p.h) / 9.8), 'm'], ['Time in air', Math.sqrt((2 * p.h) / 9.8), 's']], st: (p) => [`t = √(2 × ${f(p.h)} ÷ 9.8) = ${f(Math.sqrt((2 * p.h) / 9.8))} s`, `range = ${f(p.v)} × ${f(Math.sqrt((2 * p.h) / 9.8))} = <b>${f(p.v * Math.sqrt((2 * p.h) / 9.8))} m</b>`],
    q: (p) => `Water leaves a horizontal pipe ${f(p.h)} m above the ground at ${f(p.v)} m/s. How far from the pipe does it land?`, tol: 0.01, pr: ['A ball rolled off a table and one dropped from the same height land…', ['together', 'the rolled one later', 'the dropped one later'], 0, 'Same fall time.'],
    w: 'Range = speed × fall time.', why: 'Irrigation jets, delivery drops and sports throws follow this rule.',
    u: [U('Irrigation', 'Water jets from raised pipes land at predictable distances.'), U('Aid drops', 'Planes release supplies before the target.'), U('Waterfalls', 'Water shoots out from the edge of falls.')],
    ex: [['Farm', 'Irrigation pipe', 'Water at 8 m/s from 5 m up.', { v: 8, h: 5 }, 'farm'], ['School', 'Ball off a table', 'A ball rolls off a 1 m table at 2 m/s.', { v: 2, h: 1 }, 'school'], ['Hills', 'Waterfall', 'Water leaves the edge at 3 m/s and falls 40 m.', { v: 3, h: 40 }]] });

  F({ id: 'joule-heating', s: 'physics', t: 'Electricity · Heating effect', y: 'S3', title: 'Heating in a wire (P = I²R)', sc: 'power',
    f: 'P = I² R', sum: 'Current flowing through resistance produces heat. Doubling the current makes four times the heat.',
    p: [['I', 'Current', 0.1, 50, 0.1, 10, 'A'], ['R', 'Resistance', 0.01, 100, 0.01, 0.5, 'Ω']],
    o: (p) => [['Heat produced', p.I * p.I * p.R, 'W']], st: (p) => [`P = ${f(p.I)}² × ${f(p.R)} = <b>${f(p.I * p.I * p.R)} W</b>`],
    q: (p) => `A current of ${f(p.I)} A flows through a ${f(p.R)} Ω cable. How much heat is produced per second?`, tol: 0.01, pr: ['Why do overloaded extension cables get hot?', ['Large current → I²R heating', 'Low voltage', 'They are new'], 0, 'Heat rises with I².'],
    w: 'Heat = current² × resistance.', why: 'Fuses, heaters and safe cable sizes depend on it.',
    u: [U('Fire safety', 'Overloaded sockets can overheat and start fires.'), U('Fuses', 'Thin fuse wire melts when current is too high.'), U('Heaters and kettles', 'Elements are designed to heat on purpose.')],
    ex: [['Home', 'Extension cable', '10 A through 0.5 Ω.', { I: 10, R: 0.5 }, 'room'], ['Kitchen', 'Kettle element', '9 A through 25 Ω.', { I: 9, R: 25 }, 'kitchen'], ['Power line', 'Village line', '40 A through 0.2 Ω.', { I: 40, R: 0.2 }]] });

  F({ id: 'heater-resistance', s: 'physics', t: 'Electricity · Power', y: 'S3', title: 'Resistance of a heater', sc: 'kitchen',
    f: 'R = V² ÷ P', sum: 'From P = V²/R, a heater’s resistance can be found from its rated power and voltage.',
    p: [['V', 'Voltage', 12, 240, 1, 230, 'V'], ['P', 'Power rating', 10, 3000, 10, 2000, 'W']],
    o: (p) => [['Resistance', (p.V * p.V) / p.P, 'Ω'], ['Current', p.P / p.V, 'A']], st: (p) => [`R = ${p.V}² ÷ ${p.P} = <b>${f((p.V * p.V) / p.P)} Ω</b>`, `I = ${p.P} ÷ ${p.V} = ${f(p.P / p.V)} A`],
    q: (p) => `A ${p.P} W heater is designed for ${p.V} V. What is its resistance?`, tol: 0.01, pr: ['A higher-power heater on the same voltage has…', ['lower resistance', 'higher resistance', 'the same'], 0, 'R = V²/P.'],
    w: 'Resistance = voltage² ÷ power.', why: 'Designers choose element wires to give the right power.',
    u: [U('Kettles', 'A 2 kW kettle on 230 V has about 26 Ω.'), U('Irons', 'Irons have elements of about 50–60 Ω.'), U('Solar systems', '12 V appliances have much lower resistance for the same power.')],
    ex: [['Kitchen', 'Kettle', '2 000 W on 230 V.', { V: 230, P: 2000 }], ['Home', 'Iron', '1 000 W on 230 V.', { V: 230, P: 1000 }, 'room'], ['Solar home', '12 V lamp', '10 W on 12 V.', { V: 12, P: 10 }, 'night']] });

  F({ id: 'mah-to-coulomb', s: 'physics', t: 'Electricity · Charge', y: 'S3', title: 'Battery capacity: mAh to coulombs and energy', sc: 'phone',
    f: 'Q = mAh × 3.6 C ; energy = Q × V', sum: 'One milliamp-hour is 3.6 coulombs. Multiply by the battery voltage to get its energy in joules.',
    p: [['c', 'Capacity', 100, 30000, 100, 4000, 'mAh'], ['V', 'Voltage', 1.2, 48, 0.1, 3.7, 'V']],
    o: (p) => [['Energy', p.c * 3.6 * p.V, 'J'], ['Charge', p.c * 3.6, 'C'], ['Watt-hours', (p.c * p.V) / 1000, 'Wh']], st: (p) => [`Q = ${p.c} × 3.6 = ${f(p.c * 3.6)} C`, `E = ${f(p.c * 3.6)} × ${f(p.V)} = <b>${f(p.c * 3.6 * p.V)} J</b> (${f((p.c * p.V) / 1000)} Wh)`],
    q: (p) => `A ${p.c} mAh battery at ${f(p.V)} V stores how many joules?`, tol: 0.01, pr: ['Airlines limit power banks to about 100 Wh. A 20 000 mAh, 3.7 V bank is…', ['74 Wh, allowed', '740 Wh', '7.4 Wh'], 0, '20 × 3.7 = 74 Wh.'],
    w: 'Energy = mAh × 3.6 × V.', why: 'Comparing batteries fairly needs energy, not just mAh.',
    u: [U('Phones', 'A 4 000 mAh, 3.7 V battery stores about 15 Wh.'), U('Air travel', 'Power bank limits are in Wh.'), U('Electric motos', 'E-moto packs store a few kWh.')],
    ex: [['Phone', 'Phone battery', '4 000 mAh at 3.7 V.', { c: 4000, V: 3.7 }], ['Travel', 'Power bank', '20 000 mAh at 3.7 V.', { c: 20000, V: 3.7 }], ['Road', 'E-moto module', '30 000 mAh at 48 V.', { c: 30000, V: 48 }, 'road']] });

  F({ id: 'conduction-heat', s: 'physics', t: 'Heat · Conduction', y: 'S3', title: 'Heat flow through a wall', sc: 'room',
    f: 'P = k A ΔT ÷ d', sum: 'Heat flows faster through thin walls, big areas and good conductors, and when the temperature difference is large.',
    p: [['k', 'Conductivity (brick 0.7, glass 1, wood 0.15, steel 50)', 0.03, 50, 0.01, 0.7, 'W/m°C'], ['A', 'Area', 0.1, 100, 0.1, 10, 'm²'], ['T', 'Temperature difference', 1, 50, 1, 15, '°C'], ['d', 'Thickness', 0.001, 0.5, 0.001, 0.2, 'm']],
    o: (p) => [['Heat flow', (p.k * p.A * p.T) / p.d, 'W']], st: (p) => [`P = ${f(p.k)} × ${f(p.A)} × ${p.T} ÷ ${f(p.d, 4)}`, `= <b>${f((p.k * p.A * p.T) / p.d)} W</b>`],
    q: (p) => `A wall of area ${f(p.A)} m² and thickness ${f(p.d, 4)} m (k = ${f(p.k)}) has a ${p.T} °C temperature difference. What is the heat flow?`, tol: 0.01, pr: ['Doubling wall thickness makes heat loss…', ['double', 'half', 'the same'], 1, 'P ∝ 1/d.'],
    w: 'Heat flow = kAΔT ÷ d.', why: 'Insulation keeps homes, fridges and milk coolers efficient.',
    u: [U('Milk coolers', 'Insulated tanks keep milk cold with less energy.'), U('Cool houses', 'Thick mud and brick walls keep houses cool in the day.'), U('Cooking', 'Wooden handles do not conduct heat to your hand.')],
    ex: [['Home', 'Brick wall', 'k = 0.7, A = 10 m², ΔT = 15 °C, d = 0.2 m.', { k: 0.7, A: 10, T: 15, d: 0.2 }], ['Dairy', 'Cooler wall', 'Foam k = 0.03, A = 4 m², ΔT = 25 °C, d = 0.05 m.', { k: 0.03, A: 4, T: 25, d: 0.05 }, 'farm'], ['Home', 'Window', 'Glass k = 1, A = 2 m², ΔT = 10 °C, d = 0.004 m.', { k: 1, A: 2, T: 10, d: 0.004 }]] });

  F({ id: 'microscope', s: 'physics', t: 'Light · Microscopes', y: 'S3', title: 'Magnification of a microscope', sc: 'lab',
    f: 'total magnification = objective × eyepiece', sum: 'A microscope magnifies twice: first by the objective lens, then by the eyepiece.',
    p: [['o', 'Objective magnification', 4, 100, 1, 40, '×'], ['e', 'Eyepiece magnification', 5, 20, 1, 10, '×'], ['s', 'Real size', 0.1, 100, 0.1, 8, 'μm']],
    o: (p) => [['Total magnification', p.o * p.e, '×'], ['Image size', (p.o * p.e * p.s) / 1000, 'mm']], st: (p) => [`${p.o} × ${p.e} = <b>${p.o * p.e} ×</b>`, `image = ${f(p.s)} μm × ${p.o * p.e} = ${f((p.o * p.e * p.s) / 1000)} mm`],
    q: (p) => `A microscope has a ${p.o}× objective and a ${p.e}× eyepiece. What is the total magnification?`, pr: ['40× objective and 10× eyepiece give…', ['50×', '400×', '4×'], 1, '40 × 10.'],
    w: 'Total = objective × eyepiece.', why: 'Health workers see malaria parasites and bacteria under microscopes.',
    u: [U('Malaria diagnosis', 'Lab technicians use 100× oil objectives with 10× eyepieces (1 000×).'), U('Biology', 'Cells are studied at 40×–400×.'), U('Industry', 'Microscopes check computer chips.')],
    ex: [['Clinic', 'Malaria slide', '100× objective, 10× eyepiece, parasite 2 μm.', { o: 100, e: 10, s: 2 }, 'clinic'], ['School lab', 'Onion cells', '10× objective, 10× eyepiece, cell 80 μm.', { o: 10, e: 10, s: 80 }], ['Lab', 'Bacteria', '40× objective, 15× eyepiece, 1 μm.', { o: 40, e: 15, s: 1 }]] });

  F({ id: 'collision-ke-loss', s: 'physics', t: 'Momentum · Collisions', y: 'S3', title: 'Energy lost when objects stick together', sc: 'road',
    f: 'v = m₁u₁ ÷ (m₁ + m₂) ; KE lost = ½m₁u₁² − ½(m₁ + m₂)v²', sum: 'When a moving object hits a still one and they stick, momentum is kept but kinetic energy is lost as heat, sound and damage.',
    p: [['m1', 'Moving mass', 1, 3000, 1, 1000, 'kg'], ['u', 'Its speed', 1, 40, 1, 15, 'm/s'], ['m2', 'Stationary mass', 1, 3000, 1, 1500, 'kg']],
    o: (p) => { const v = (p.m1 * p.u) / (p.m1 + p.m2); return [['Kinetic energy lost', 0.5 * p.m1 * p.u * p.u - 0.5 * (p.m1 + p.m2) * v * v, 'J'], ['Speed after', v, 'm/s']]; },
    st: (p) => { const v = (p.m1 * p.u) / (p.m1 + p.m2); return [`v = ${p.m1} × ${p.u} ÷ ${p.m1 + p.m2} = ${f(v)} m/s`, `KE before = ${f(0.5 * p.m1 * p.u * p.u)} J, after = ${f(0.5 * (p.m1 + p.m2) * v * v)} J`, `lost = <b>${f(0.5 * p.m1 * p.u * p.u - 0.5 * (p.m1 + p.m2) * v * v)} J</b>`]; },
    q: (p) => `A ${p.m1} kg car at ${p.u} m/s hits a stationary ${p.m2} kg car and they move off together. How much kinetic energy is lost?`, tol: 0.01, pr: ['In a sticking collision, momentum is…', ['conserved', 'lost', 'doubled'], 0, 'Momentum is always conserved; KE is not.'],
    w: 'Momentum kept; energy lost = before − after.', why: 'Crash safety design and accident investigation.',
    u: [U('Crumple zones', 'Car fronts absorb the lost energy to protect people.'), U('Accident investigation', 'Police use momentum to estimate speeds before crashes.'), U('Sports', 'A tackle in rugby is a sticking collision.')],
    ex: [['Road', 'Car crash', '1 000 kg at 15 m/s hits 1 500 kg at rest.', { m1: 1000, u: 15, m2: 1500 }], ['Road', 'Moto and car', '200 kg moto at 12 m/s hits a 1 200 kg car.', { m1: 200, u: 12, m2: 1200 }], ['Sport', 'Rugby tackle', '90 kg at 8 m/s hits 100 kg at rest.', { m1: 90, u: 8, m2: 100 }, 'sport']] });

  F({ id: 'braking-force', s: 'physics', t: 'Forces · Braking', y: 'S3', title: 'Braking force to stop in a distance', sc: 'road',
    f: 'F = ½ m v² ÷ d', sum: 'The work done by the brakes (F × d) must remove all the kinetic energy.',
    p: [['m', 'Mass', 50, 20000, 10, 1200, 'kg'], ['k', 'Speed', 10, 120, 5, 60, 'km/h'], ['d', 'Braking distance', 5, 200, 1, 30, 'm']],
    o: (p) => [['Braking force', (0.5 * p.m * (p.k / 3.6) ** 2) / p.d, 'N']], st: (p) => [`v = ${p.k} ÷ 3.6 = ${f(p.k / 3.6)} m/s`, `KE = ½ × ${p.m} × ${f(p.k / 3.6)}² = ${f(0.5 * p.m * (p.k / 3.6) ** 2)} J`, `F = KE ÷ ${p.d} = <b>${f((0.5 * p.m * (p.k / 3.6) ** 2) / p.d)} N</b>`],
    q: (p) => `A ${p.m} kg vehicle at ${p.k} km/h must stop in ${p.d} m. What average braking force is needed?`, tol: 0.01, pr: ['A loaded lorry needs ___ braking force than an empty one at the same speed and distance.', ['more', 'less', 'the same'], 0, 'F ∝ m.'],
    w: 'Force = kinetic energy ÷ distance.', why: 'Shows why heavy, fast vehicles need long stopping distances.',
    u: [U('Lorry safety', 'Overloaded lorries cannot stop in time on hills.'), U('Brake design', 'Engineers size brakes for maximum loads.'), U('Speed limits', 'Lower speeds need far less braking force.')],
    ex: [['Road', 'Car', '1 200 kg at 60 km/h stopping in 30 m.', { m: 1200, k: 60, d: 30 }], ['Road', 'Loaded lorry', '15 000 kg at 50 km/h stopping in 50 m.', { m: 15000, k: 50, d: 50 }], ['Road', 'Moto', '200 kg at 40 km/h stopping in 10 m.', { m: 200, k: 40, d: 10 }]] });

  F({ id: 'solar-panel-output', s: 'physics', t: 'Energy · Solar panels', y: 'S3', title: 'Solar panel output', sc: 'out',
    f: 'P = sunlight intensity × area × efficiency', sum: 'Bright tropical sun gives about 1 000 W on each square metre. A panel turns part of this into electricity.',
    p: [['G', 'Sunlight intensity', 100, 1100, 50, 1000, 'W/m²'], ['A', 'Panel area', 0.1, 20, 0.1, 1.6, 'm²'], ['e', 'Efficiency', 5, 25, 1, 20, '%'], ['h', 'Full-sun hours per day', 1, 8, 0.5, 5, 'h']],
    o: (p) => [['Power', p.G * p.A * (p.e / 100), 'W'], ['Energy per day', (p.G * p.A * (p.e / 100) * p.h) / 1000, 'kWh']], st: (p) => [`P = ${p.G} × ${f(p.A)} × ${p.e / 100} = <b>${f(p.G * p.A * (p.e / 100))} W</b>`, `daily = × ${f(p.h)} h = ${f((p.G * p.A * (p.e / 100) * p.h) / 1000)} kWh`],
    q: (p) => `A ${f(p.A)} m² panel at ${p.e} % efficiency is in sunlight of ${p.G} W/m². What power does it produce?`, tol: 0.01, pr: ['A cloudy day halves the sunlight. The panel output…', ['halves', 'stays the same', 'doubles'], 0, 'P ∝ G.'],
    w: 'Power = intensity × area × efficiency.', why: 'Sizing solar systems for homes, schools and clinics.',
    u: [U('Rural electrification', 'Solar home systems bring light to off-grid villages.'), U('Solar plants', 'Rwanda’s solar farm in Rwamagana feeds the grid.'), U('Water pumping', 'Solar pumps irrigate fields.')],
    ex: [['Home', 'Rooftop panel', '1.6 m², 20 %, 1 000 W/m², 5 h.', { G: 1000, A: 1.6, e: 20, h: 5 }], ['School', 'School array', '20 m², 18 %, 900 W/m², 5 h.', { G: 900, A: 20, e: 18, h: 5 }, 'school'], ['Farm', 'Pump panel', '3 m², 15 %, 800 W/m², 6 h.', { G: 800, A: 3, e: 15, h: 6 }, 'farm']] });

  F({ id: 'electric-energy-vit', s: 'physics', t: 'Electricity · Energy', y: 'S3', title: 'Electrical energy (E = VIt)', sc: 'night',
    f: 'E = V × I × t', sum: 'Electrical energy used equals voltage times current times time.',
    p: [['V', 'Voltage', 1, 240, 0.5, 12, 'V'], ['I', 'Current', 0.01, 20, 0.01, 0.5, 'A'], ['t', 'Time', 1, 86400, 1, 3600, 's']],
    o: (p) => [['Energy', p.V * p.I * p.t, 'J'], ['In Wh', (p.V * p.I * p.t) / 3600, 'Wh']], st: (p) => [`E = ${f(p.V)} × ${f(p.I)} × ${p.t} = <b>${f(p.V * p.I * p.t)} J</b>`, `= ${f((p.V * p.I * p.t) / 3600)} Wh`],
    q: (p) => `A ${f(p.V)} V device draws ${f(p.I)} A for ${p.t} s. How much energy does it use?`, tol: 0.01, pr: ['12 V, 1 A for 1 hour is…', ['12 J', '43 200 J', '3 600 J'], 1, '12 × 1 × 3 600.'],
    w: 'Energy = V × I × t.', why: 'Battery sizing and electricity costs.',
    u: [U('Solar lamps', 'A 12 V, 0.5 A lamp for 4 hours uses 24 Wh.'), U('Phone charging', 'Chargers transfer energy V × I × t.'), U('Bills', 'Electricity meters integrate V × I over time.')],
    ex: [['Home', 'Solar lamp evening', '12 V, 0.5 A for 4 h (14 400 s).', { V: 12, I: 0.5, t: 14400 }], ['Phone', 'Charging', '5 V, 2 A for 1 h.', { V: 5, I: 2, t: 3600 }, 'phone'], ['Kitchen', 'Kettle', '230 V, 8.7 A for 180 s.', { V: 230, I: 8.7, t: 180 }, 'kitchen']] });

  F({ id: 'diprotic-titration', s: 'chemistry', t: 'Titration · Mole ratios', y: 'S3', title: 'Titration with sulfuric acid (1 : 2)', sc: 'lab',
    f: 'c(acid) = c(base) × V(base) ÷ (2 × V(acid))', sum: 'H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O. Each mole of sulfuric acid needs two moles of sodium hydroxide.',
    p: [['cb', 'NaOH concentration', 0.05, 1, 0.05, 0.1, 'mol/L'], ['vb', 'NaOH volume', 5, 50, 0.5, 24, 'mL'], ['va', 'Acid volume', 5, 50, 5, 25, 'mL']],
    o: (p) => [['Acid concentration', (p.cb * p.vb) / (2 * p.va), 'mol/L']], st: (p) => [`moles NaOH = ${f(p.cb)} × ${f(p.vb / 1000, 4)} = ${f((p.cb * p.vb) / 1000, 5)}`, `moles H₂SO₄ = ÷ 2 = ${f((p.cb * p.vb) / 2000, 5)}`, `c = ÷ ${f(p.va / 1000)} L = <b>${f((p.cb * p.vb) / (2 * p.va), 4)} mol/L</b>`],
    q: (p) => `${p.va} mL of sulfuric acid needs ${f(p.vb)} mL of ${f(p.cb)} mol/L NaOH. What is the acid concentration?`, tol: 0.01, pr: ['For H₂SO₄ and NaOH the mole ratio is…', ['1 : 1', '1 : 2', '2 : 1'], 1, 'Two H⁺ per acid molecule.'],
    w: 'Use the mole ratio from the balanced equation.', why: 'Car battery acid and industrial acids are checked this way.',
    u: [U('Car batteries', 'Battery acid strength shows the state of charge.'), U('Fertiliser plants', 'Sulfuric acid is the most used industrial chemical.'), U('Water treatment', 'Acids are dosed to control pH.')],
    ex: [['Garage', 'Battery acid (diluted)', '25 mL needs 24 mL of 0.1 mol/L NaOH.', { cb: 0.1, vb: 24, va: 25 }, 'road'], ['School lab', 'Standard acid', '20 mL needs 30 mL of 0.2 mol/L NaOH.', { cb: 0.2, vb: 30, va: 20 }], ['Factory', 'Process acid', '10 mL needs 40 mL of 0.5 mol/L NaOH.', { cb: 0.5, vb: 40, va: 10 }, 'factory']] });

  F({ id: 'mass-to-molarity', s: 'chemistry', t: 'Solutions · Preparing solutions', y: 'S3', title: 'Mass needed to make a solution', sc: 'lab',
    f: 'mass = concentration × volume (L) × molar mass', sum: 'To make a solution of known concentration, weigh out moles × molar mass and make up to the volume.',
    p: [['c', 'Concentration wanted', 0.01, 3, 0.01, 0.1, 'mol/L'], ['V', 'Volume', 50, 2000, 50, 250, 'mL'], ['M', 'Molar mass (NaCl 58.5, NaOH 40, CuSO₄·5H₂O 249.7)', 10, 400, 0.1, 58.5, 'g/mol']],
    o: (p) => [['Mass to weigh', p.c * (p.V / 1000) * p.M, 'g']], st: (p) => [`moles = ${f(p.c)} × ${f(p.V / 1000)} = ${f(p.c * (p.V / 1000), 4)} mol`, `mass = × ${f(p.M)} = <b>${f(p.c * (p.V / 1000) * p.M, 4)} g</b>`],
    q: (p) => `What mass of a substance (M = ${f(p.M)} g/mol) is needed to make ${p.V} mL of ${f(p.c)} mol/L solution?`, tol: 0.01, pr: ['250 mL of 0.1 mol/L NaCl (58.5) needs…', ['1.46 g', '14.6 g', '0.146 g'], 0, '0.025 × 58.5.'],
    w: 'Mass = c × V × M.', why: 'Labs, hospitals and factories make standard solutions daily.',
    u: [U('Hospital pharmacies', 'Saline and drug solutions are prepared accurately.'), U('Water testing', 'Labs make reagents of known strength.'), U('School practicals', 'Teachers prepare solutions for experiments.')],
    ex: [['School lab', 'Salt solution', '250 mL of 0.1 mol/L NaCl.', { c: 0.1, V: 250, M: 58.5 }], ['Lab', 'Caustic soda', '500 mL of 1 mol/L NaOH.', { c: 1, V: 500, M: 40 }], ['Lab', 'Copper sulfate', '100 mL of 0.5 mol/L CuSO₄·5H₂O.', { c: 0.5, V: 100, M: 249.7 }]] });

  F({ id: 'acid-volume-needed', s: 'chemistry', t: 'Neutralisation', y: 'S3', title: 'Volume of acid needed to neutralise', sc: 'factory',
    f: 'V(acid) = moles of base ÷ c(acid) (1 : 1)', sum: 'To neutralise a base completely, you need an equal number of moles of a 1 : 1 acid.',
    p: [['nb', 'Moles of base', 0.001, 5, 0.001, 0.05, 'mol'], ['ca', 'Acid concentration', 0.05, 5, 0.05, 0.5, 'mol/L']],
    o: (p) => [['Acid volume', (p.nb / p.ca) * 1000, 'mL']], st: (p) => [`V = ${f(p.nb, 4)} ÷ ${f(p.ca)} = ${f(p.nb / p.ca, 4)} L = <b>${f((p.nb / p.ca) * 1000)} mL</b>`],
    q: (p) => `How many mL of ${f(p.ca)} mol/L HCl neutralise ${f(p.nb, 4)} mol of NaOH?`, tol: 0.01, pr: ['A stronger acid concentration needs ___ volume.', ['less', 'more', 'the same'], 0, 'V = n ÷ c.'],
    w: 'Volume = moles ÷ concentration.', why: 'Treating spills and industrial waste safely.',
    u: [U('Spill clean-up', 'Workers calculate how much neutraliser to use.'), U('Soap factories', 'Excess alkali is neutralised in waste water.'), U('Stomach acid', 'Antacid doses neutralise a set amount of acid.')],
    ex: [['Factory', 'Alkaline waste', '0.05 mol of NaOH with 0.5 mol/L HCl.', { nb: 0.05, ca: 0.5 }], ['Lab', 'Spill', '0.2 mol of base with 2 mol/L acid.', { nb: 0.2, ca: 2 }, 'lab'], ['Pharmacy', 'Antacid test', '0.01 mol of base with 0.1 mol/L HCl.', { nb: 0.01, ca: 0.1 }, 'clinic']] });

  F({ id: 'precipitate-mass', s: 'chemistry', t: 'Reactions · Precipitates', y: 'S3', title: 'Mass of a precipitate', sc: 'lab',
    f: 'mass of AgCl = moles of Cl⁻ × 143.5', sum: 'Adding silver nitrate to a chloride solution forms white silver chloride. Its mass tells how much chloride was present.',
    p: [['c', 'Chloride concentration', 0.01, 1, 0.01, 0.1, 'mol/L'], ['V', 'Sample volume', 10, 500, 10, 50, 'mL']],
    o: (p) => [['AgCl formed', p.c * (p.V / 1000) * 143.5, 'g']], st: (p) => [`moles Cl⁻ = ${f(p.c)} × ${f(p.V / 1000)} = ${f(p.c * (p.V / 1000), 5)}`, `mass AgCl = × 143.5 = <b>${f(p.c * (p.V / 1000) * 143.5, 4)} g</b>`],
    q: (p) => `Excess silver nitrate is added to ${p.V} mL of ${f(p.c)} mol/L sodium chloride. What mass of AgCl (M = 143.5) forms?`, tol: 0.01, pr: ['Silver chloride precipitate is…', ['white', 'blue', 'green'], 0, 'White, darkening in light.'],
    w: 'Mass = moles of ion × molar mass of precipitate.', why: 'Water labs test chloride levels this way.',
    u: [U('Water quality', 'Chloride tests check for salty or polluted water.'), U('Food industry', 'Salt content of foods is measured.'), U('Photography', 'Silver salts were the basis of film.')],
    ex: [['Water lab', 'Borehole water', '50 mL of 0.1 mol/L chloride.', { c: 0.1, V: 50 }], ['Lab', 'Sea water sample', '20 mL of 0.55 mol/L chloride.', { c: 0.55, V: 20 }], ['Factory', 'Brine check', '100 mL of 0.2 mol/L chloride.', { c: 0.2, V: 100 }, 'factory']] });

  F({ id: 'gas-volume-ratio', s: 'chemistry', t: 'Gases · Volume ratios', y: 'S3', title: 'Reacting gas volumes', sc: 'kitchen',
    f: 'V(O₂) = V(fuel gas) × moles of O₂ per mole of fuel', sum: 'Gases react in simple volume ratios (Avogadro). CH₄ + 2O₂ → CO₂ + 2H₂O, so 1 L of methane needs 2 L of oxygen.',
    p: [['V', 'Volume of fuel gas', 0.1, 1000, 0.1, 10, 'L'], ['r', 'O₂ per fuel (CH₄ 2, C₃H₈ 5, C₄H₁₀ 6.5, H₂ 0.5)', 0.5, 6.5, 0.5, 2, '']],
    o: (p) => [['Oxygen needed', p.V * p.r, 'L'], ['Air needed', (p.V * p.r) / 0.21, 'L']], st: (p) => [`O₂ = ${f(p.V)} × ${f(p.r)} = <b>${f(p.V * p.r)} L</b>`, `air (21 % O₂) = ${f((p.V * p.r) / 0.21)} L`],
    q: (p) => `${f(p.V)} L of a fuel gas needs ${f(p.r)} volumes of oxygen per volume. What volume of oxygen is needed?`, tol: 0.01, pr: ['1 L of methane needs how much air?', ['2 L', 'about 9.5 L', '1 L'], 1, '2 L O₂ ÷ 0.21.'],
    w: 'Gas volumes react in the same ratio as moles.', why: 'Burners need enough air to burn cleanly without carbon monoxide.',
    u: [U('Biogas stoves', 'Air holes are sized so methane burns with a clean blue flame.'), U('LPG safety', 'Too little air makes deadly carbon monoxide.'), U('Engines', 'Fuel injection keeps the right air–fuel ratio.')],
    ex: [['Home', 'Biogas burner', '10 L of methane (2 O₂ each).', { V: 10, r: 2 }], ['Kitchen', 'LPG (propane)', '5 L of propane (5 O₂ each).', { V: 5, r: 5 }], ['Lab', 'Hydrogen', '20 L of hydrogen (0.5 O₂ each).', { V: 20, r: 0.5 }, 'lab']] });

  F({ id: 'molar-mass-from-density', s: 'chemistry', t: 'Gases · Identifying gases', y: 'S3', title: 'Molar mass from gas density', sc: 'lab',
    f: 'M = density (g/L) × 24 L/mol', sum: 'Weigh a known volume of an unknown gas; its density × 24 gives its molar mass and helps identify it.',
    p: [['d', 'Gas density', 0.05, 6, 0.01, 1.83, 'g/L']],
    o: (p) => [['Molar mass', p.d * 24, 'g/mol']], st: (p) => [`M = ${f(p.d)} × 24 = <b>${f(p.d * 24)} g/mol</b>`],
    q: (p) => `An unknown gas has a density of ${f(p.d)} g/L at room conditions. What is its molar mass?`, tol: 0.01, pr: ['A gas with density 1.83 g/L is probably…', ['CO₂ (44)', 'O₂ (32)', 'H₂ (2)'], 0, '1.83 × 24 ≈ 44.'],
    w: 'Molar mass = density × 24.', why: 'Identifying gases in labs and industry.',
    u: [U('Gas identification', 'Chemists confirm gases by molar mass.'), U('Leak detection', 'Detectors are calibrated for specific gases.'), U('Brewing', 'CO₂ from fermentation is identified this way.')],
    ex: [['Lab', 'Unknown gas', 'Density 1.83 g/L.', { d: 1.83 }], ['Lab', 'Light gas', 'Density 0.083 g/L.', { d: 0.083 }], ['Lab', 'Oxygen?', 'Density 1.33 g/L.', { d: 1.33 }]] });

  F({ id: 'fuel-kj-per-mol', s: 'chemistry', t: 'Energetics · Fuels', y: 'S3', title: 'Energy of a fuel per mole', sc: 'lab',
    f: 'ΔH = −(m c ΔT) ÷ (mass of fuel ÷ M)', sum: 'Burn a fuel under water, find the heat the water gained, and divide by the moles of fuel burned.',
    p: [['mw', 'Water', 50, 500, 10, 200, 'g'], ['T', 'Temperature rise', 1, 60, 0.5, 30, '°C'], ['mf', 'Fuel burned', 0.1, 5, 0.01, 1.2, 'g'], ['M', 'Fuel molar mass (ethanol 46, methanol 32)', 16, 120, 1, 46, 'g/mol']],
    o: (p) => [['ΔH (experimental)', -((p.mw * 4.18 * p.T) / 1000) / (p.mf / p.M), 'kJ/mol']], st: (p) => [`Q = ${p.mw} × 4.18 × ${f(p.T)} = ${f(p.mw * 4.18 * p.T)} J`, `moles fuel = ${f(p.mf)} ÷ ${p.M} = ${f(p.mf / p.M, 5)}`, `ΔH = −${f((p.mw * 4.18 * p.T) / 1000, 4)} ÷ ${f(p.mf / p.M, 5)} = <b>${f(-((p.mw * 4.18 * p.T) / 1000) / (p.mf / p.M))} kJ/mol</b>`],
    q: (p) => `Burning ${f(p.mf)} g of a fuel (M = ${p.M}) heats ${p.mw} g of water by ${f(p.T)} °C. What is ΔH in kJ/mol?`, tol: 0.01, pr: ['Experimental values are usually ___ than data-table values.', ['less negative', 'more negative', 'equal'], 0, 'Heat is lost to the air.'],
    w: 'ΔH = −heat ÷ moles of fuel.', why: 'Comparing fuels fairly by energy per mole.',
    u: [U('Ethanol fuel', 'Ethanol releases about 1 370 kJ/mol.'), U('Cookstove tests', 'Labs compare fuels and stoves.'), U('Spirit lamps', 'School labs use spirit burners for this experiment.')],
    ex: [['School lab', 'Ethanol burner', '1.2 g of ethanol heats 200 g water by 30 °C.', { mw: 200, T: 30, mf: 1.2, M: 46 }], ['Lab', 'Methanol', '1.0 g methanol heats 150 g water by 25 °C.', { mw: 150, T: 25, mf: 1, M: 32 }], ['Lab', 'Better insulation', '1.2 g ethanol heats 200 g water by 40 °C.', { mw: 200, T: 40, mf: 1.2, M: 46 }]] });

  F({ id: 'mass-loss-rate', s: 'chemistry', t: 'Rates · Measuring rate', y: 'S3', title: 'Rate from mass loss', sc: 'lab',
    f: 'rate = mass lost ÷ time', sum: 'When a gas escapes from a flask on a balance, the mass falls. The rate is the mass lost per second.',
    p: [['m1', 'Starting mass', 50, 500, 0.1, 200, 'g'], ['m2', 'Mass later', 49, 500, 0.1, 198.8, 'g'], ['t', 'Time', 5, 600, 5, 60, 's']], ok: (p) => p.m2 < p.m1,
    o: (p) => [['Average rate', (p.m1 - p.m2) / p.t, 'g/s']], st: (p) => [`lost = ${f(p.m1)} − ${f(p.m2)} = ${f(p.m1 - p.m2)} g`, `rate = ${f(p.m1 - p.m2)} ÷ ${p.t} = <b>${f((p.m1 - p.m2) / p.t, 4)} g/s</b>`],
    q: (p) => `A flask of marble and acid loses mass from ${f(p.m1)} g to ${f(p.m2)} g in ${p.t} s. What is the average rate (g/s)?`, tol: 0.01, pr: ['The mass falls because…', ['CO₂ gas escapes', 'water evaporates only', 'marble disappears'], 0, 'Gas leaves the open flask.'],
    w: 'Rate = mass lost ÷ time.', why: 'A simple way to follow reactions that give off gas.',
    u: [U('School labs', 'Marble chips and acid on a balance.'), U('Baking', 'Dough loses mass as CO₂ and water escape.'), U('Industry', 'Reaction rates are monitored to control quality.')],
    ex: [['School lab', 'Marble and acid', '200 g → 198.8 g in 60 s.', { m1: 200, m2: 198.8, t: 60 }], ['Lab', 'Faster with powder', '200 g → 198.0 g in 30 s.', { m1: 200, m2: 198, t: 30 }], ['Kitchen', 'Baking soda', '150 g → 149.5 g in 20 s.', { m1: 150, m2: 149.5, t: 20 }, 'kitchen']] });

  F({ id: 'empirical-from-percent', s: 'chemistry', t: 'Formulae · Empirical formula', y: 'S3', title: 'Empirical formula from percentages', sc: 'lab',
    f: 'ratio = (%X ÷ Ar X) : (%O ÷ 16)', sum: 'Assume 100 g of compound, so percentages become grams. Convert to moles and find the simplest ratio.',
    p: [['p', 'Percentage of metal', 10, 95, 0.1, 70, '%'], ['A', 'Metal atomic mass (Fe 56, Cu 63.5, Al 27, Mg 24)', 20, 210, 0.5, 56, '']],
    o: (p) => [['O atoms per metal atom', ((100 - p.p) / 16) / (p.p / p.A), '']], st: (p) => [`metal: ${f(p.p)} ÷ ${f(p.A)} = ${f(p.p / p.A, 4)} mol`, `oxygen: ${f(100 - p.p)} ÷ 16 = ${f((100 - p.p) / 16, 4)} mol`, `O : metal = <b>${f(((100 - p.p) / 16) / (p.p / p.A), 3)}</b> : 1`],
    q: (p) => `An oxide is ${f(p.p)} % metal (Ar = ${f(p.A)}) and the rest oxygen. How many O atoms per metal atom?`, tol: 0.01, pr: ['70 % iron, 30 % oxygen gives…', ['FeO', 'Fe₂O₃', 'Fe₃O₄'], 1, '1.25 : 1.875 = 2 : 3.'],
    w: 'Percent → grams → moles → ratio.', why: 'Identifying ores and new compounds.',
    u: [U('Mining', 'Ore samples are analysed for composition.'), U('Rust', 'Rust is mainly Fe₂O₃.'), U('Materials science', 'New materials are confirmed by analysis.')],
    ex: [['Mine', 'Iron ore', '70 % iron.', { p: 70, A: 56 }], ['Lab', 'Copper oxide', '79.9 % copper.', { p: 79.9, A: 63.5 }], ['Factory', 'Aluminium oxide', '52.9 % aluminium.', { p: 52.9, A: 27 }, 'factory']] });

  F({ id: 'serial-dilution', s: 'chemistry', t: 'Solutions · Serial dilution', y: 'S3', title: 'Serial dilution', sc: 'clinic',
    f: 'final concentration = start ÷ (dilution factor)ⁿ', sum: 'Diluting 1 in 10 several times makes very weak solutions accurately. After n steps the concentration is divided by 10ⁿ.',
    p: [['c', 'Starting concentration', 0.001, 10, 0.001, 1, 'mol/L'], ['k', 'Dilution factor per step', 2, 100, 1, 10, ''], ['n', 'Number of steps', 1, 8, 1, 3, '']],
    o: (p) => [['Final concentration', p.c / p.k ** p.n, 'mol/L']], st: (p) => [`${f(p.c, 4)} ÷ ${p.k}^${p.n} = <b>${(p.c / p.k ** p.n).toExponential(3)} mol/L</b>`],
    q: (p) => `A ${f(p.c, 4)} mol/L solution is diluted 1 in ${p.k} a total of ${p.n} times. What is the final concentration?`, tol: 0.01, pr: ['Three 1-in-10 dilutions make a solution…', ['30× weaker', '1 000× weaker', '3× weaker'], 1, '10³.'],
    w: 'Final = start ÷ factorⁿ.', why: 'Counting bacteria, testing medicines and making standards.',
    u: [U('Microbiology', 'Labs dilute samples to count bacteria in water or milk.'), U('Medicine testing', 'Drugs are tested at many dilutions.'), U('Homeopathy debate', 'Extreme dilutions leave no molecules at all.')],
    ex: [['Water lab', 'Bacteria count', '1 mol/L marker, 1 in 10, 3 steps.', { c: 1, k: 10, n: 3 }, 'lab'], ['Clinic', 'Standard series', '0.5 mol/L, 1 in 2, 4 steps.', { c: 0.5, k: 2, n: 4 }], ['Dairy', 'Milk test', '1 mol/L, 1 in 10, 6 steps.', { c: 1, k: 10, n: 6 }, 'farm']] });

  F({ id: 'rule-of-72', s: 'computing', t: 'Mathematics · Finance', y: 'S3', title: 'Rule of 72 (doubling time)', sc: 'market',
    f: 'doubling time ≈ 72 ÷ growth rate (%)', sum: 'A quick mental estimate: anything growing at r % a year doubles in about 72 ÷ r years.',
    p: [['r', 'Growth rate', 1, 36, 0.5, 8, '%']],
    o: (p) => [['Doubling time (rule of 72)', 72 / p.r, 'years'], ['Exact doubling time', Math.log(2) / Math.log(1 + p.r / 100), 'years']], st: (p) => [`72 ÷ ${f(p.r)} = <b>${f(72 / p.r)} years</b>`, `exact: ln 2 ÷ ln ${f(1 + p.r / 100, 4)} = ${f(Math.log(2) / Math.log(1 + p.r / 100))} years`],
    q: (p) => `Using the rule of 72, about how many years does money take to double at ${f(p.r)} % a year?`, tol: 0.01, pr: ['At 6 % a year, money doubles in about…', ['6 years', '12 years', '72 years'], 1, '72 ÷ 6.'],
    w: 'Doubling time ≈ 72 ÷ rate.', why: 'Quick estimates for savings, loans, inflation and population growth.',
    u: [U('Savings', 'At 9 % interest, savings double in about 8 years.'), U('Inflation', 'At 6 % inflation, prices double in about 12 years.'), U('Population', 'A 3 % growth rate doubles population in about 24 years.')],
    ex: [['Bank', 'Savings account', 'Interest of 8 % a year.', { r: 8 }], ['Market', 'Inflation', 'Prices rising 6 % a year.', { r: 6 }], ['Country', 'Population', 'Growth of 2.4 % a year.', { r: 2.4 }, 'out']] });

  F({ id: 'segment-area', s: 'computing', t: 'Mathematics · Circles', y: 'S3', title: 'Area of a circle segment', sc: 'factory',
    f: 'A = ½ r² (θ − sin θ), θ in radians', sum: 'A segment is the part of a circle cut off by a chord: sector minus triangle.',
    p: [['r', 'Radius', 0.1, 20, 0.1, 1, 'm'], ['th', 'Angle at centre', 1, 359, 1, 90, '°']],
    o: (p) => [['Segment area', 0.5 * p.r * p.r * (rad(p.th) - Math.sin(rad(p.th))), 'm²']], st: (p) => [`θ = ${p.th}° = ${f(rad(p.th), 4)} rad`, `A = ½ × ${f(p.r)}² × (${f(rad(p.th), 4)} − sin θ) = <b>${f(0.5 * p.r * p.r * (rad(p.th) - Math.sin(rad(p.th))), 4)} m²</b>`],
    q: (p) => `Find the area of a segment of a circle with radius ${f(p.r)} m and centre angle ${p.th}°.`, tol: 0.01, pr: ['A 180° segment is…', ['a semicircle', 'a quarter circle', 'zero'], 0, 'Half the circle.'],
    w: 'Segment = sector − triangle.', why: 'Water in part-full pipes and tanks, arches and windows.',
    u: [U('Part-full pipes', 'Flow in drains depends on the water segment area.'), U('Arched windows', 'Glass cut for arches.'), U('Tanks', 'Liquid in horizontal tanks.')],
    ex: [['Factory', 'Pipe flow', 'Radius 0.5 m, angle 120°.', { r: 0.5, th: 120 }], ['Building', 'Arched window', 'Radius 1 m, angle 90°.', { r: 1, th: 90 }, 'room'], ['Farm', 'Horizontal tank', 'Radius 0.8 m, angle 200°.', { r: 0.8, th: 200 }, 'farm']] });

  F({ id: 'similar-triangles', s: 'computing', t: 'Mathematics · Similarity', y: 'S3', title: 'Similar triangles', sc: 'lake',
    f: 'unknown = known side × (big side ÷ small side)', sum: 'Similar shapes have sides in the same ratio. One matching pair gives the scale factor.',
    p: [['a', 'Side on small triangle', 0.1, 50, 0.1, 3, 'm'], ['A', 'Matching side on big triangle', 0.1, 500, 0.1, 12, 'm'], ['b', 'Other side on small triangle', 0.1, 50, 0.1, 4, 'm']],
    o: (p) => [['Matching side on big triangle', (p.b * p.A) / p.a, 'm']], st: (p) => [`scale = ${f(p.A)} ÷ ${f(p.a)} = ${f(p.A / p.a)}`, `side = ${f(p.b)} × ${f(p.A / p.a)} = <b>${f((p.b * p.A) / p.a)} m</b>`],
    q: (p) => `Two triangles are similar. A ${f(p.a)} m side matches a ${f(p.A)} m side. Find the side matching ${f(p.b)} m.`, tol: 0.01, pr: ['Similar triangles have…', ['equal angles', 'equal sides', 'equal areas'], 0, 'Angles equal, sides in proportion.'],
    w: 'Multiply by the scale factor.', why: 'Measuring rivers, heights and distances indirectly.',
    u: [U('River width', 'Surveyors use similar triangles to measure across rivers.'), U('Maps', 'Map shapes are similar to the land.'), U('Shadows', 'Shadows of objects form similar triangles.')],
    ex: [['River', 'Width of a river', 'Small triangle 3 m by 4 m; big triangle base 12 m.', { a: 3, A: 12, b: 4 }], ['Building', 'Model house', 'Model wall 0.5 m matches real 10 m; model roof 0.3 m.', { a: 0.5, A: 10, b: 0.3 }, 'out'], ['School', 'Photo enlargement', 'Photo 6 cm wide becomes 15 cm; 4 cm height becomes?', { a: 6, A: 15, b: 4 }, 'school']] });

  F({ id: 'triangle-area-sine', s: 'computing', t: 'Mathematics · Trigonometry', y: 'S3', title: 'Area of a triangle (½ab sin C)', sc: 'farm',
    f: 'A = ½ a b sin C', sum: 'If you know two sides and the angle between them, you can find a triangle’s area without its height.',
    p: [['a', 'Side a', 1, 200, 1, 40, 'm'], ['b', 'Side b', 1, 200, 1, 30, 'm'], ['C', 'Angle between them', 1, 179, 1, 60, '°']],
    o: (p) => [['Area', 0.5 * p.a * p.b * Math.sin(rad(p.C)), 'm²']], st: (p) => [`A = ½ × ${p.a} × ${p.b} × sin ${p.C}°`, `= <b>${f(0.5 * p.a * p.b * Math.sin(rad(p.C)))} m²</b>`],
    q: (p) => `A triangular plot has sides ${p.a} m and ${p.b} m with an angle of ${p.C}° between them. What is its area?`, tol: 0.01, pr: ['The area is biggest when C is…', ['90°', '45°', '180°'], 0, 'sin 90° = 1.'],
    w: 'Area = ½ab sin C.', why: 'Surveyors measure irregular plots without finding heights.',
    u: [U('Land surveying', 'Plots are split into triangles and measured with tapes and angles.'), U('Sails and roofs', 'Triangular panels are sized this way.'), U('GPS mapping', 'Apps compute areas of mapped fields.')],
    ex: [['Farm', 'Triangular plot', 'Sides 40 m and 30 m, angle 60°.', { a: 40, b: 30, C: 60 }], ['Building', 'Roof panel', 'Sides 5 m and 5 m, angle 100°.', { a: 5, b: 5, C: 100 }, 'out'], ['Hills', 'Terrace corner', 'Sides 12 m and 20 m, angle 35°.', { a: 12, b: 20, C: 35 }]] });

  F({ id: 'inverse-trig', s: 'computing', t: 'Mathematics · Trigonometry', y: 'S3', title: 'Finding an angle from two sides', sc: 'road',
    f: 'angle = tan⁻¹(opposite ÷ adjacent)', sum: 'If you know the rise and the run, inverse tan gives the angle.',
    p: [['o', 'Opposite (rise)', 0.1, 100, 0.1, 3, 'm'], ['a', 'Adjacent (run)', 0.1, 100, 0.1, 4, 'm']],
    o: (p) => [['Angle', (Math.atan(p.o / p.a) * 180) / Math.PI, '°'], ['Hypotenuse', Math.hypot(p.o, p.a), 'm']], st: (p) => [`tan θ = ${f(p.o)} ÷ ${f(p.a)} = ${f(p.o / p.a, 4)}`, `θ = <b>${f((Math.atan(p.o / p.a) * 180) / Math.PI)}°</b>`],
    q: (p) => `A ladder reaches ${f(p.o)} m up a wall with its foot ${f(p.a)} m from the wall. What angle does it make with the ground?`, tol: 0.01, pr: ['Rise = run gives an angle of…', ['30°', '45°', '60°'], 1, 'tan⁻¹ 1 = 45°.'],
    w: 'Angle = tan⁻¹(opposite ÷ adjacent).', why: 'Ladder safety, ramps, roofs and slopes.',
    u: [U('Ladder safety', 'Ladders are safest at about 75°.'), U('Roofs', 'Roof pitch angles affect rain run-off.'), U('Solar panels', 'Panels are tilted at an angle to face the sun.')],
    ex: [['Building', 'Ladder', 'Reaches 4 m up, foot 1 m out.', { o: 4, a: 1 }, 'out'], ['Road', 'Hill road', 'Rises 8 m over 100 m.', { o: 8, a: 100 }], ['Roof', 'Roof pitch', 'Rises 2 m over 4 m.', { o: 2, a: 4 }, 'out']] });

  F({ id: 'cpu-speed', s: 'computing', t: 'Computing · Hardware', y: 'S3', title: 'Instructions a processor can run', sc: 'room',
    f: 'instructions = clock speed × instructions per cycle × cores × time', sum: 'A processor ticks billions of times a second; each tick it may complete several instructions on each core.',
    p: [['g', 'Clock speed', 0.5, 5, 0.1, 2.5, 'GHz'], ['i', 'Instructions per cycle', 1, 8, 1, 4, ''], ['c', 'Cores', 1, 32, 1, 4, ''], ['t', 'Time', 0.001, 10, 0.001, 1, 's']],
    o: (p) => [['Instructions', p.g * 1e9 * p.i * p.c * p.t, '']], st: (p) => [`${f(p.g)}×10⁹ × ${p.i} × ${p.c} × ${f(p.t, 4)}`, `= <b>${(p.g * 1e9 * p.i * p.c * p.t).toExponential(3)} instructions</b>`],
    q: (p) => `A ${f(p.g)} GHz processor with ${p.c} cores does ${p.i} instructions per cycle. How many instructions in ${f(p.t, 4)} s?`, tol: 0.01, pr: ['A 2 GHz clock ticks…', ['2 000 times a second', '2 billion times a second', '2 million times'], 1, 'Giga = 10⁹.'],
    w: 'Instructions = GHz × 10⁹ × IPC × cores × seconds.', why: 'Understanding why computers and phones are so fast.',
    u: [U('Phones', 'Phone chips have 8 cores at about 2–3 GHz.'), U('School computers', 'Faster processors run software smoothly.'), U('Supercomputers', 'Weather forecasts need trillions of operations per second.')],
    ex: [['Office', 'Laptop', '2.5 GHz, 4 per cycle, 4 cores, 1 s.', { g: 2.5, i: 4, c: 4, t: 1 }], ['Phone', 'Smartphone', '2 GHz, 3 per cycle, 8 cores, 1 s.', { g: 2, i: 3, c: 8, t: 1 }], ['School', 'Old PC', '1 GHz, 1 per cycle, 1 core, 1 s.', { g: 1, i: 1, c: 1, t: 1 }, 'school']] });

  F({ id: 'bandwidth-share', s: 'computing', t: 'Computing · Networks', y: 'S3', title: 'Sharing bandwidth', sc: 'school',
    f: 'speed per user = total bandwidth ÷ active users', sum: 'An internet connection is shared. The more people using it at once, the slower it is for each.',
    p: [['B', 'Total bandwidth', 1, 1000, 1, 50, 'Mbps'], ['u', 'Active users', 1, 500, 1, 40, '']],
    o: (p) => [['Speed per user', p.B / p.u, 'Mbps'], ['Video streams possible (3 Mbps each)', Math.floor(p.B / 3), '']], st: (p) => [`${p.B} ÷ ${p.u} = <b>${f(p.B / p.u)} Mbps each</b>`],
    q: (p) => `A school has a ${p.B} Mbps connection shared by ${p.u} pupils at once. What speed does each get?`, tol: 0.01, pr: ['Doubling users on the same link gives each…', ['half the speed', 'double', 'same'], 0, 'Shared equally.'],
    w: 'Per-user speed = total ÷ users.', why: 'Schools plan connections for online lessons.',
    u: [U('Smart classrooms', 'Schools need enough bandwidth for many devices.'), U('Public Wi-Fi', 'Speeds drop when many people connect.'), U('Homes', 'Several family members streaming slows everyone.')],
    ex: [['School', 'Computer lab', '50 Mbps shared by 40 pupils.', { B: 50, u: 40 }], ['Town', 'Bus Wi-Fi', '10 Mbps shared by 25 passengers.', { B: 10, u: 25 }, 'road'], ['Office', 'Office', '100 Mbps shared by 20 staff.', { B: 100, u: 20 }, 'room']] });

  F({ id: 'audio-storage', s: 'computing', t: 'Computing · Media', y: 'S3', title: 'Hours of audio on a device', sc: 'phone',
    f: 'hours = storage (bits) ÷ bitrate (bits/s) ÷ 3 600', sum: 'Audio uses a fixed number of kilobits per second. Divide the storage by the bitrate.',
    p: [['s', 'Free storage', 0.1, 256, 0.1, 4, 'GB'], ['b', 'Bitrate (radio 64, music 128, high 320)', 32, 320, 8, 128, 'kbps']],
    o: (p) => [['Hours of audio', (p.s * 8e9) / (p.b * 1000) / 3600, 'h']], st: (p) => [`${f(p.s)} GB = ${f(p.s * 8e9)} bits`, `÷ ${p.b} 000 ÷ 3 600 = <b>${f((p.s * 8e9) / (p.b * 1000) / 3600)} h</b>`],
    q: (p) => `How many hours of ${p.b} kbps audio fit in ${f(p.s)} GB?`, tol: 0.01, pr: ['Halving the bitrate gives…', ['twice as many hours', 'half the hours', 'same'], 0, 'Fewer bits per second.'],
    w: 'Hours = bits ÷ bitrate ÷ 3 600.', why: 'Choosing quality vs storage for lessons, music and podcasts.',
    u: [U('Radio lessons', 'Recorded lessons at low bitrate save space.'), U('Music', 'Streaming apps let you choose quality.'), U('Voice notes', 'Voice notes use low bitrates.')],
    ex: [['Phone', 'Music library', '4 GB at 128 kbps.', { s: 4, b: 128 }], ['School', 'Radio lessons', '2 GB at 64 kbps.', { s: 2, b: 64 }, 'school'], ['Phone', 'High quality', '16 GB at 320 kbps.', { s: 16, b: 320 }]] });

  F({ id: 'without-replacement', s: 'computing', t: 'Mathematics · Probability', y: 'S3', title: 'Two picks without replacement', sc: 'school',
    f: 'P(both) = (r ÷ n) × ((r − 1) ÷ (n − 1))', sum: 'When you don’t put the first item back, the second pick has one fewer item to choose from.',
    p: [['r', 'Red items', 1, 50, 1, 5, ''], ['n', 'Total items', 2, 100, 1, 12, '']], ok: (p) => p.r <= p.n && p.r >= 2,
    o: (p) => [['P(both red)', (p.r / p.n) * ((p.r - 1) / (p.n - 1)), '']], st: (p) => [`${p.r}/${p.n} × ${p.r - 1}/${p.n - 1}`, `= <b>${f((p.r / p.n) * ((p.r - 1) / (p.n - 1)), 4)}</b>`],
    q: (p) => `A bag has ${p.r} red and ${p.n - p.r} blue sweets. Two are taken without replacement. What is P(both red)?`, tol: 0.01, abs: 0.001, pr: ['3 red of 5. P(two red, no replacement)?', ['9/25', '3/10', '6/20'], 1, '3/5 × 2/4 = 6/20 = 3/10.'],
    w: 'Multiply, reducing the counts after each pick.', why: 'Lotteries, quality checks and card games.',
    u: [U('Quality control', 'Inspectors pick items from a batch without replacing them.'), U('Raffles', 'Each ticket can only win once.'), U('Card games', 'Probabilities change as cards are dealt.')],
    ex: [['School', 'Sweets bag', '5 red out of 12.', { r: 5, n: 12 }], ['Factory', 'Faulty items', '3 faulty out of 20; both picked faulty?', { r: 3, n: 20 }, 'factory'], ['Party', 'Raffle', '10 winning tickets out of 100.', { r: 10, n: 100 }, 'market']] });

  F({ id: 'frequency-density', s: 'computing', t: 'Mathematics · Statistics', y: 'S3', title: 'Frequency density (histograms)', sc: 'school',
    f: 'frequency density = frequency ÷ class width', sum: 'In histograms with unequal class widths, bar height is frequency density so that area shows frequency.',
    p: [['fq', 'Frequency', 1, 500, 1, 30, ''], ['w', 'Class width', 1, 100, 1, 10, '']],
    o: (p) => [['Frequency density', p.fq / p.w, 'per unit']], st: (p) => [`${p.fq} ÷ ${p.w} = <b>${f(p.fq / p.w)}</b>`],
    q: (p) => `A class of width ${p.w} has a frequency of ${p.fq}. What is the frequency density?`, tol: 0.01, pr: ['In a histogram, frequency is shown by the bar’s…', ['height', 'area', 'colour'], 1, 'Area = density × width.'],
    w: 'Density = frequency ÷ width.', why: 'Fair charts of ages, incomes and times with uneven groups.',
    u: [U('Census data', 'Age groups of different widths are shown fairly.'), U('Health', 'Birth weights are grouped in histograms.'), U('Traffic', 'Speed surveys use histograms.')],
    ex: [['Census', 'Age group 20–30', '30 people in a class of width 10.', { fq: 30, w: 10 }, 'out'], ['Clinic', 'Birth weights', '45 babies in a class 5 units wide.', { fq: 45, w: 5 }, 'clinic'], ['Road', 'Speeds', '120 cars in a 20 km/h class.', { fq: 120, w: 20 }]] });

  F({ id: 'interpolation', s: 'computing', t: 'Mathematics · Estimation', y: 'S3', title: 'Linear interpolation', sc: 'lab',
    f: 'y = y₁ + (x − x₁) × (y₂ − y₁) ÷ (x₂ − x₁)', sum: 'Estimate a value between two known data points by assuming a straight line between them.',
    p: [['x1', 'x₁', 0, 100, 1, 10, ''], ['y1', 'y₁', 0, 1000, 1, 50, ''], ['x2', 'x₂', 1, 200, 1, 20, ''], ['y2', 'y₂', 0, 1000, 1, 80, ''], ['x', 'x to estimate', 0, 200, 0.5, 14, '']], ok: (p) => p.x2 > p.x1 && p.x >= p.x1 && p.x <= p.x2,
    o: (p) => [['Estimated y', p.y1 + ((p.x - p.x1) * (p.y2 - p.y1)) / (p.x2 - p.x1), '']], st: (p) => [`slope = (${p.y2} − ${p.y1}) ÷ (${p.x2} − ${p.x1}) = ${f((p.y2 - p.y1) / (p.x2 - p.x1), 4)}`, `y = ${p.y1} + (${f(p.x)} − ${p.x1}) × slope = <b>${f(p.y1 + ((p.x - p.x1) * (p.y2 - p.y1)) / (p.x2 - p.x1))}</b>`],
    q: (p) => `At x = ${p.x1}, y = ${p.y1}; at x = ${p.x2}, y = ${p.y2}. Estimate y at x = ${f(p.x)}.`, tol: 0.01, pr: ['Halfway between (0, 10) and (10, 30) the estimate is…', ['15', '20', '25'], 1, 'Halfway → 20.'],
    w: 'Assume a straight line between the two points.', why: 'Reading tables, filling data gaps and estimating values.',
    u: [U('Weather data', 'Missing temperatures are estimated between readings.'), U('Tables', 'Steam and tax tables are read by interpolation.'), U('Growth charts', 'Child growth between check-ups.')],
    ex: [['Lab', 'Temperature reading', '10 min: 50 °C, 20 min: 80 °C; estimate at 14 min.', { x1: 10, y1: 50, x2: 20, y2: 80, x: 14 }], ['Clinic', 'Child weight', 'A growth score is 90 at 12 months and 120 at 24 months; estimate at 18 months.', { x1: 12, y1: 90, x2: 24, y2: 120, x: 18 }, 'clinic'], ['Market', 'Price trend', 'Day 0: 500, day 30: 650; estimate day 10.', { x1: 0, y1: 500, x2: 30, y2: 650, x: 10 }, 'market']] });

  F({ id: 'bearing-components', s: 'computing', t: 'Mathematics · Bearings', y: 'S3', title: 'Bearings: how far east and north?', sc: 'lake',
    f: 'east = d × sin(bearing) ; north = d × cos(bearing)', sum: 'A bearing is measured clockwise from north. Split a journey into its east and north parts with sin and cos.',
    p: [['d', 'Distance', 0.1, 100, 0.1, 10, 'km'], ['b', 'Bearing', 0, 359, 1, 60, '°']],
    o: (p) => [['East', p.d * Math.sin(rad(p.b)), 'km'], ['North', p.d * Math.cos(rad(p.b)), 'km']], st: (p) => [`east = ${f(p.d)} × sin ${p.b}° = <b>${f(p.d * Math.sin(rad(p.b)))} km</b>`, `north = ${f(p.d)} × cos ${p.b}° = ${f(p.d * Math.cos(rad(p.b)))} km`],
    q: (p) => `A boat travels ${f(p.d)} km on a bearing of ${p.b}°. How far east of its start is it? (negative = west)`, tol: 0.01, abs: 0.01, pr: ['A bearing of 090° is…', ['due north', 'due east', 'due south'], 1, '90° clockwise from north.'],
    w: 'East = d sin θ, north = d cos θ.', why: 'Navigation on lakes, in the air and with maps.',
    u: [U('Lake navigation', 'Boats on Lake Kivu plot courses with bearings.'), U('Aviation', 'Pilots use bearings and wind components.'), U('Search and rescue', 'Teams search on bearings from a base.')],
    ex: [['Lake Kivu', 'Boat trip', '10 km on bearing 060°.', { d: 10, b: 60 }], ['Hills', 'Hike', '6 km on bearing 135°.', { d: 6, b: 135 }, 'out'], ['Sky', 'Flight leg', '80 km on bearing 300°.', { d: 80, b: 300 }, 'space']] });

  F({ id: 'pyramid-volume', s: 'computing', t: 'Mathematics · Volume', y: 'S3', title: 'Volume of a pyramid', sc: 'out',
    f: 'V = ⅓ × length × width × height', sum: 'A pyramid holds one third of the box with the same base and height.',
    p: [['l', 'Base length', 0.1, 250, 0.1, 6, 'm'], ['w', 'Base width', 0.1, 250, 0.1, 6, 'm'], ['h', 'Height', 0.1, 150, 0.1, 4, 'm']],
    o: (p) => [['Volume', (p.l * p.w * p.h) / 3, 'm³']], st: (p) => [`V = ⅓ × ${f(p.l)} × ${f(p.w)} × ${f(p.h)}`, `= <b>${f((p.l * p.w * p.h) / 3)} m³</b>`],
    q: (p) => `A pyramid has a ${f(p.l)} m × ${f(p.w)} m base and is ${f(p.h)} m high. What is its volume?`, tol: 0.01, pr: ['Compared with a box of the same base and height, a pyramid holds…', ['the same', 'half', 'one third'], 2, '⅓.'],
    w: 'Volume = ⅓ × base area × height.', why: 'Roofs, heaps, monuments and packaging.',
    u: [U('Roofs', 'Hipped roofs enclose pyramid-shaped spaces.'), U('Great Pyramid', 'Its volume is about 2.6 million m³.'), U('Tea bags', 'Pyramid tea bags are tetrahedral.')],
    ex: [['Building', 'Roof space', 'A 6 m × 6 m roof, 4 m high.', { l: 6, w: 6, h: 4 }], ['Egypt', 'Great Pyramid', 'Base 230 m × 230 m, height 146 m.', { l: 230, w: 230, h: 146 }], ['Farm', 'Gravel heap', 'Base 3 m × 2 m, height 1.5 m.', { l: 3, w: 2, h: 1.5 }, 'farm']] });

  F({ id: 'vat-extract', s: 'computing', t: 'Mathematics · Tax', y: 'S3', title: 'Finding VAT inside a price', sc: 'market',
    f: 'VAT = price incl. VAT × rate ÷ (100 + rate)', sum: 'Shop prices often include VAT. To find the tax part, use rate ÷ (100 + rate), not just the rate.',
    p: [['P', 'Price including VAT', 100, 1000000, 100, 11800, 'RWF'], ['r', 'VAT rate', 1, 30, 1, 18, '%']],
    o: (p) => [['VAT included', (p.P * p.r) / (100 + p.r), 'RWF'], ['Price before VAT', (p.P * 100) / (100 + p.r), 'RWF']], st: (p) => [`VAT = ${p.P} × ${p.r} ÷ ${100 + p.r} = <b>${f((p.P * p.r) / (100 + p.r))} RWF</b>`, `before VAT = ${f((p.P * 100) / (100 + p.r))} RWF`],
    q: (p) => `An item costs ${p.P} RWF including ${p.r} % VAT. How much of the price is VAT?`, tol: 0.01, pr: ['11 800 RWF including 18 % VAT. VAT part?', ['2 124 RWF', '1 800 RWF', '2 000 RWF'], 1, '11 800 × 18/118 = 1 800.'],
    w: 'VAT = gross × rate ÷ (100 + rate).', why: 'Businesses must account for VAT correctly; customers can check receipts.',
    u: [U('EBM receipts', 'Electronic billing machine receipts show the VAT part.'), U('Business accounts', 'Firms reclaim VAT on inputs.'), U('Price comparisons', 'Compare prices before and after tax.')],
    ex: [['Shop', 'Electronics', '11 800 RWF including 18 % VAT.', { P: 11800, r: 18 }], ['Market', 'Restaurant bill', '23 600 RWF including 18 % VAT.', { P: 23600, r: 18 }], ['Phone shop', 'Phone', '177 000 RWF including 18 % VAT.', { P: 177000, r: 18 }, 'phone']] });

  F({ id: 'merge-sort', s: 'computing', t: 'Computing · Algorithms', y: 'S3', title: 'Merge sort vs bubble sort', sc: 'room',
    f: 'merge sort ≈ n log₂ n comparisons ; bubble sort ≈ n²/2', sum: 'Merge sort splits the list in halves and merges them back in order. For big lists it is enormously faster.',
    p: [['n', 'Items', 2, 1000000, 1, 1000, '']],
    o: (p) => [['Merge sort comparisons', p.n * Math.log2(p.n), ''], ['Bubble sort comparisons', (p.n * (p.n - 1)) / 2, ''], ['Times faster', ((p.n * (p.n - 1)) / 2) / (p.n * Math.log2(p.n)), '×']], st: (p) => [`merge ≈ ${p.n} × log₂ ${p.n} = <b>${f(p.n * Math.log2(p.n))}</b>`, `bubble ≈ ${f((p.n * (p.n - 1)) / 2)}`, `about ${f(((p.n * (p.n - 1)) / 2) / (p.n * Math.log2(p.n)))} times fewer`],
    q: (p) => `About how many comparisons does merge sort need for ${p.n} items (n log₂ n)?`, tol: 0.01, pr: ['For a million items, merge sort compared with bubble sort is…', ['about the same', 'tens of thousands of times faster', 'slower'], 1, '2×10⁷ vs 5×10¹¹.'],
    w: 'Merge sort ≈ n log₂ n.', why: 'Efficient sorting powers search, databases and spreadsheets.',
    u: [U('Spreadsheets', 'Sorting columns uses fast algorithms like merge sort.'), U('Databases', 'Results are sorted quickly for display.'), U('John von Neumann', 'He invented merge sort in 1945.')],
    ex: [['Office', 'Records', '1 000 records.', { n: 1000 }], ['School', 'National exam results', '100 000 candidates.', { n: 100000 }, 'school'], ['Phone', 'Photos', '5 000 photos by date.', { n: 5000 }, 'phone']] });

  F({ id: 'capture-recapture', s: 'computing', t: 'Mathematics · Estimation', y: 'S3', title: 'Estimating a population (capture–recapture)', sc: 'lake',
    f: 'N ≈ (marked first × caught second) ÷ marked in second catch', sum: 'Mark some animals, release them, then catch again. The fraction marked in the second catch estimates the whole population.',
    p: [['M', 'Marked in first catch', 5, 1000, 1, 50, ''], ['C', 'Caught in second catch', 5, 1000, 1, 60, ''], ['R', 'Marked in second catch', 1, 500, 1, 12, '']], ok: (p) => p.R <= p.C && p.R <= p.M,
    o: (p) => [['Estimated population', (p.M * p.C) / p.R, '']], st: (p) => [`N ≈ ${p.M} × ${p.C} ÷ ${p.R}`, `= <b>${f((p.M * p.C) / p.R)}</b>`],
    q: (p) => `${p.M} fish are tagged and released. Later ${p.C} are caught, of which ${p.R} are tagged. Estimate the fish population.`, tol: 0.02, pr: ['If half of the second catch is marked, the population is about…', ['twice the number marked', 'the number marked', 'half'], 0, 'N = M ÷ 0.5.'],
    w: 'N ≈ M × C ÷ R.', why: 'Wildlife managers count animals without catching them all.',
    u: [U('Fisheries', 'Lake fish stocks are estimated to set sustainable catches.'), U('National parks', 'Animal populations in parks like Akagera are monitored.'), U('Software testing', 'Similar methods estimate hidden bugs.')],
    ex: [['Lake', 'Tilapia', '50 tagged; 60 caught later, 12 tagged.', { M: 50, C: 60, R: 12 }], ['Park', 'Antelopes', '40 marked; 50 seen later, 8 marked.', { M: 40, C: 50, R: 8 }, 'farm'], ['Pond', 'Frogs', '20 marked; 30 caught, 5 marked.', { M: 20, C: 30, R: 5 }]] });

  F({ id: 'reverse-percentage', s: 'computing', t: 'Mathematics · Percentages', y: 'S3', title: 'Reverse percentages (finding the original)', sc: 'market',
    f: 'original = new value ÷ (1 ± rate)', sum: 'If a price after a 20 % increase is known, divide by 1.2 (not subtract 20 %) to find the original.',
    p: [['n', 'New value', 100, 1000000, 100, 12000, 'RWF'], ['r', 'Percentage change (+ increase, − decrease)', -50, 100, 1, 20, '%']], ok: (p) => p.r !== -100,
    o: (p) => [['Original value', p.n / (1 + p.r / 100), 'RWF']], st: (p) => [`original = ${p.n} ÷ ${f(1 + p.r / 100)}`, `= <b>${f(p.n / (1 + p.r / 100))} RWF</b>`],
    q: (p) => `After a change of ${p.r} %, a price is ${p.n} RWF. What was the original price?`, tol: 0.01, pr: ['After 25 % off, a shirt costs 6 000 RWF. Original?', ['7 500', '7 200', '8 000'], 2, '6 000 ÷ 0.75 = 8 000.'],
    w: 'Original = new ÷ multiplier.', why: 'Finding prices before tax, discounts or raises.',
    u: [U('Sales', 'Check what the price was before a discount.'), U('Salaries', 'Find last year’s salary from this year’s after a raise.'), U('Statistics', 'Find earlier populations from growth rates.')],
    ex: [['Shop', 'After a raise in price', 'Now 12 000 RWF after a 20 % increase.', { n: 12000, r: 20 }], ['Shop', 'Sale price', 'Now 6 000 RWF after 25 % off.', { n: 6000, r: -25 }], ['Office', 'Salary', 'Now 330 000 RWF after a 10 % raise.', { n: 330000, r: 10 }, 'room']] });
})();
