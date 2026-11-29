/* CHP formula library III, batch 2: Senior 1. */
(function () {
  'use strict';
  const F = CHP.F, f = CHP.util.fmt;
  const U = (t, d) => [t, d];
  const rad = (d) => (d * Math.PI) / 180;

  F({ id: 'gpe-climb', s: 'physics', t: 'Energy · Potential energy', y: 'S1', title: 'Energy and power to climb', sc: 'out',
    f: 'E = m g h ; P = E ÷ t', sum: 'Lifting your body up stairs or a hill stores gravitational potential energy. Doing it faster needs more power.',
    p: [['m', 'Mass', 10, 120, 1, 50, 'kg'], ['h', 'Height climbed', 1, 500, 1, 12, 'm'], ['t', 'Time taken', 2, 3600, 1, 30, 's']],
    o: (p) => [['Energy gained', p.m * 9.8 * p.h, 'J'], ['Power', (p.m * 9.8 * p.h) / p.t, 'W']], st: (p) => [`E = ${p.m} × 9.8 × ${p.h} = <b>${f(p.m * 9.8 * p.h)} J</b>`, `P = E ÷ ${p.t} = ${f((p.m * 9.8 * p.h) / p.t)} W`],
    q: (p) => `A ${p.m} kg pupil climbs ${p.h} m of stairs. How much potential energy is gained? (g = 9.8)`, tol: 0.01, pr: ['Running up stairs instead of walking uses…', ['more power, same energy', 'more energy', 'less energy'], 0, 'Same height, less time.'],
    w: 'E = mgh; P = E/t.', why: 'Explains effort in climbing, lifting water and pumping.',
    u: [U('Hills of Rwanda', 'Walking up hills stores energy you use on the way down.'), U('Water carrying', 'Carrying jerrycans uphill needs energy and power.'), U('Lifts', 'Lift motors are rated by power.')],
    ex: [['School', 'Stairs to class', '50 kg, 12 m, 30 s.', { m: 50, h: 12, t: 30 }, 'school'], ['Hills', 'Hill walk', '60 kg, 150 m, 1 200 s.', { m: 60, h: 150, t: 1200 }], ['Home', 'Carrying water', '20 kg jerrycan, 30 m, 600 s.', { m: 20, h: 30, t: 600 }, 'farm']] });

  F({ id: 'ke-vehicle', s: 'physics', t: 'Energy · Kinetic energy', y: 'S1', title: 'Kinetic energy of a vehicle', sc: 'road',
    f: 'KE = ½ m v²', sum: 'Moving things have kinetic energy. Doubling speed gives four times the energy — that is why speed makes crashes worse.',
    p: [['m', 'Mass', 50, 20000, 10, 200, 'kg'], ['v', 'Speed', 1, 120, 1, 40, 'km/h']],
    o: (p) => [['Kinetic energy', 0.5 * p.m * (p.v / 3.6) ** 2, 'J'], ['Speed', p.v / 3.6, 'm/s']], st: (p) => [`v = ${p.v} ÷ 3.6 = ${f(p.v / 3.6)} m/s`, `KE = ½ × ${p.m} × ${f(p.v / 3.6)}² = <b>${f(0.5 * p.m * (p.v / 3.6) ** 2)} J</b>`],
    q: (p) => `A ${p.m} kg moto with rider travels at ${p.v} km/h. What is its kinetic energy?`, tol: 0.01, pr: ['Doubling speed makes KE…', ['2×', '4×', '8×'], 1, 'v².'],
    w: 'KE = ½mv².', why: 'Speed limits and road safety.',
    u: [U('Speed limits', 'Lower speeds near schools greatly reduce crash energy.'), U('Brakes', 'Brakes must remove all the kinetic energy as heat.'), U('Helmets', 'Helmets spread crash energy over time.')],
    ex: [['Road', 'Moto with rider', '200 kg at 40 km/h.', { m: 200, v: 40 }], ['Road', 'Car', '1 200 kg at 60 km/h.', { m: 1200, v: 60 }], ['School zone', 'Car near a school', '1 200 kg at 30 km/h.', { m: 1200, v: 30 }, 'school']] });

  F({ id: 'ma-vr', s: 'physics', t: 'Machines · Simple machines', y: 'S1', title: 'Mechanical advantage and velocity ratio', sc: 'factory',
    f: 'MA = load ÷ effort ; VR = effort distance ÷ load distance ; efficiency = MA ÷ VR × 100 %', sum: 'Machines let a small effort lift a big load, but the effort must move further.',
    p: [['L', 'Load', 10, 5000, 10, 600, 'N'], ['E', 'Effort', 5, 2000, 5, 200, 'N'], ['de', 'Effort distance', 0.1, 20, 0.1, 4, 'm'], ['dl', 'Load distance', 0.05, 10, 0.05, 1, 'm']],
    o: (p) => [['Efficiency', (p.L / p.E / (p.de / p.dl)) * 100, '%'], ['MA', p.L / p.E, ''], ['VR', p.de / p.dl, '']], st: (p) => [`MA = ${p.L} ÷ ${p.E} = ${f(p.L / p.E)}`, `VR = ${f(p.de)} ÷ ${f(p.dl)} = ${f(p.de / p.dl)}`, `efficiency = <b>${f((p.L / p.E / (p.de / p.dl)) * 100)} %</b>`],
    q: (p) => `A machine lifts ${p.L} N with ${p.E} N effort. The effort moves ${f(p.de)} m while the load moves ${f(p.dl)} m. What is its efficiency?`, tol: 0.01, ok: (p) => p.L / p.E <= p.de / p.dl, pr: ['Efficiency is below 100 % because of…', ['friction', 'gravity', 'magnetism'], 0, 'Energy lost as heat.'],
    w: 'MA = L/E, VR = dE/dL.', why: 'Choosing pulleys, levers and jacks.',
    u: [U('Car jacks', 'A small push lifts a car.'), U('Wells', 'Pulleys help lift buckets of water.'), U('Building sites', 'Block-and-tackle pulleys lift heavy loads.')],
    ex: [['Factory', 'Pulley system', '600 N load, 200 N effort, 4 m vs 1 m.', { L: 600, E: 200, de: 4, dl: 1 }], ['Road', 'Car jack', '4 000 N, 150 N, 10 m vs 0.3 m.', { L: 4000, E: 150, de: 10, dl: 0.3 }], ['Farm', 'Well pulley', '200 N, 120 N, 2 m vs 1 m.', { L: 200, E: 120, de: 2, dl: 1 }, 'farm']] });

  F({ id: 'fuse-rating', s: 'physics', t: 'Electricity · Safety', y: 'S1', title: 'Choosing a fuse', sc: 'room',
    f: 'I = P ÷ V ; choose the next fuse above I', sum: 'A fuse melts if too much current flows. Find the normal current and pick a fuse a little above it.',
    p: [['P', 'Appliance power', 5, 3000, 5, 2000, 'W'], ['V', 'Voltage', 110, 240, 10, 230, 'V']],
    o: (p) => { const I = p.P / p.V; const fu = [1, 3, 5, 13].find((x) => x > I) || 13; return [['Current', I, 'A'], ['Fuse to use', fu, 'A']]; },
    st: (p) => { const I = p.P / p.V; return [`I = ${p.P} ÷ ${p.V} = <b>${f(I)} A</b>`, `use the next fuse above: ${[1, 3, 5, 13].find((x) => x > I) || 13} A`]; },
    q: (p) => `What current does a ${p.P} W appliance draw from ${p.V} V?`, tol: 0.01, pr: ['A fuse that is too large…', ['may not protect the cable', 'saves energy', 'makes it safer'], 0, 'Cables can overheat.'],
    w: 'I = P/V, then choose a fuse just above.', why: 'Prevents fires from overheating cables.',
    u: [U('Plugs', 'Kettles need 13 A fuses; lamps need 3 A.'), U('Fire safety', 'Correct fuses stop wires overheating.'), U('Circuit breakers', 'Homes now use breakers that work the same way.')],
    ex: [['Kitchen', 'Kettle', '2 000 W at 230 V.', { P: 2000, V: 230 }, 'kitchen'], ['Home', 'TV', '100 W at 230 V.', { P: 100, V: 230 }], ['Home', 'Phone charger', '10 W at 230 V.', { P: 10, V: 230 }, 'phone']] });

  F({ id: 'junction-current', s: 'physics', t: 'Electricity · Circuits', y: 'S1', title: 'Current at a junction', sc: 'room',
    f: 'I_total = I₁ + I₂ + I₃', sum: 'In a parallel circuit the current splits at a junction, and the branch currents add up to the total.',
    p: [['a', 'Branch 1', 0, 10, 0.05, 0.5, 'A'], ['b', 'Branch 2', 0, 10, 0.05, 1.2, 'A'], ['c', 'Branch 3', 0, 10, 0.05, 0.3, 'A']],
    o: (p) => [['Total current', p.a + p.b + p.c, 'A']], st: (p) => [`${f(p.a)} + ${f(p.b)} + ${f(p.c)} = <b>${f(p.a + p.b + p.c)} A</b>`],
    q: (p) => `Three lamps in parallel draw ${f(p.a)} A, ${f(p.b)} A and ${f(p.c)} A. What current leaves the battery?`, abs: 0.01, pr: ['Adding another lamp in parallel makes total current…', ['increase', 'decrease', 'stay the same'], 0, 'One more branch.'],
    w: 'Currents add at a junction.', why: 'Why too many appliances on one socket is dangerous.',
    u: [U('Extension cables', 'Many appliances on one cable add up current.'), U('House wiring', 'Each room is a branch of the circuit.'), U('Solar systems', 'Total current sets the cable size.')],
    ex: [['Home', 'Three lamps', '0.5 A, 1.2 A, 0.3 A.', { a: 0.5, b: 1.2, c: 0.3 }], ['Kitchen', 'Extension board', 'Kettle 8.7 A, toaster 3.5 A, radio 0.2 A.', { a: 8.7, b: 3.5, c: 0.2 }, 'kitchen'], ['Lab', 'Lab circuit', '0.2 A, 0.2 A, 0.4 A.', { a: 0.2, b: 0.2, c: 0.4 }, 'lab']] });

  F({ id: 'fahrenheit', s: 'physics', t: 'Heat · Temperature scales', y: 'S1', title: 'Celsius to Fahrenheit', sc: 'out',
    f: '°F = °C × 9 ÷ 5 + 32', sum: 'Some countries use Fahrenheit. Water freezes at 32 °F and boils at 212 °F.',
    p: [['C', 'Temperature', -40, 120, 1, 25, '°C']],
    o: (p) => [['Fahrenheit', (p.C * 9) / 5 + 32, '°F'], ['Kelvin', p.C + 273, 'K']], st: (p) => [`${p.C} × 9 ÷ 5 = ${f((p.C * 9) / 5)}`, `+ 32 = <b>${f((p.C * 9) / 5 + 32)} °F</b>`],
    q: (p) => `Convert ${p.C} °C to Fahrenheit.`, abs: 0.05, pr: ['Normal body temperature (37 °C) is about…', ['37 °F', '98.6 °F', '212 °F'], 1, '37 × 1.8 + 32.'],
    w: '°F = 1.8 °C + 32.', why: 'Reading weather, recipes and medical equipment from other countries.',
    u: [U('Weather apps', 'Some apps show °F by default.'), U('Thermometers', 'Older thermometers may show °F.'), U('−40', 'At −40 both scales agree.')],
    ex: [['Kigali', 'Warm day', '25 °C.', { C: 25 }], ['Clinic', 'Body temperature', '37 °C.', { C: 37 }, 'clinic'], ['Kitchen', 'Boiling water', '100 °C.', { C: 100 }, 'kitchen']] });

  F({ id: 'neutron-count', s: 'chemistry', t: 'Atomic structure', y: 'S1', title: 'Protons, neutrons and electrons', sc: 'lab',
    f: 'neutrons = mass number − atomic number', sum: 'The atomic number gives the protons (and electrons in a neutral atom). The mass number counts protons + neutrons.',
    p: [['Z', 'Atomic number', 1, 92, 1, 6, ''], ['A', 'Mass number', 1, 238, 1, 12, '']], ok: (p) => p.A >= p.Z,
    o: (p) => [['Neutrons', p.A - p.Z, ''], ['Protons', p.Z, ''], ['Electrons (neutral)', p.Z, '']], st: (p) => [`neutrons = ${p.A} − ${p.Z} = <b>${p.A - p.Z}</b>`, `protons = electrons = ${p.Z}`],
    q: (p) => `An atom has atomic number ${p.Z} and mass number ${p.A}. How many neutrons does it have?`, gen: (R) => { const Z = R(1, 40, 1); return { Z, A: Z * 2 + R(0, 10, 1) }; }, abs: 0.1, pr: ['Sodium-23 (Z = 11) has…', ['11 neutrons', '12 neutrons', '23 neutrons'], 1, '23 − 11.'],
    w: 'N = A − Z.', why: 'Identifies isotopes used in medicine and dating.',
    u: [U('Carbon-14', 'Extra neutrons make carbon-14 radioactive, used in dating.'), U('Medicine', 'Iodine-131 treats thyroid problems.'), U('Nuclear power', 'Uranium-235 splits to release energy.')],
    ex: [['Lab', 'Carbon-12', 'Z = 6, A = 12.', { Z: 6, A: 12 }], ['Kitchen', 'Sodium in salt', 'Z = 11, A = 23.', { Z: 11, A: 23 }, 'kitchen'], ['Power', 'Uranium-235', 'Z = 92, A = 235.', { Z: 92, A: 235 }, 'power']] });

  F({ id: 'exterior-angle', s: 'computing', t: 'Mathematics · Polygons', y: 'S1', title: 'Exterior angle of a regular polygon', sc: 'school',
    f: 'exterior = 360° ÷ n ; interior = 180° − exterior', sum: 'Walking around any polygon you turn through 360° in total, shared equally in a regular one.',
    p: [['n', 'Number of sides', 3, 24, 1, 6, '']],
    o: (p) => [['Exterior angle', 360 / p.n, '°'], ['Interior angle', 180 - 360 / p.n, '°']], st: (p) => [`exterior = 360 ÷ ${p.n} = <b>${f(360 / p.n)}°</b>`, `interior = 180 − ${f(360 / p.n)} = ${f(180 - 360 / p.n)}°`],
    q: (p) => `What is each exterior angle of a regular polygon with ${p.n} sides?`, tol: 0.01, pr: ['A regular hexagon’s interior angle is…', ['60°', '120°', '108°'], 1, '180 − 60.'],
    w: '360 ÷ n.', why: 'Designing tiles, nuts, signs and robot paths.',
    u: [U('Road signs', 'Stop signs are regular octagons (45° exterior).'), U('Nuts and bolts', 'Hexagonal nuts fit spanners.'), U('Robotics', 'A robot drawing a polygon turns the exterior angle at each corner.')],
    ex: [['School', 'Hexagon', '6 sides.', { n: 6 }], ['Road', 'Stop sign', '8 sides.', { n: 8 }, 'road'], ['Robot', 'Pentagon path', '5 sides.', { n: 5 }]] });

  F({ id: 'index-multiply', s: 'computing', t: 'Mathematics · Indices', y: 'S1', title: 'Laws of indices', sc: 'school',
    f: 'aᵐ × aⁿ = aᵐ⁺ⁿ ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ', sum: 'When you multiply powers of the same number, add the indices. When you divide, subtract.',
    p: [['a', 'Base a', 2, 10, 1, 2, ''], ['m', 'Index m', 0, 12, 1, 5, ''], ['n', 'Index n', 0, 12, 1, 3, '']],
    o: (p) => [['aᵐ × aⁿ', p.a ** (p.m + p.n), ''], ['Index of product', p.m + p.n, ''], ['aᵐ ÷ aⁿ', p.a ** (p.m - p.n), '']], st: (p) => [`${p.a}^${p.m} × ${p.a}^${p.n} = ${p.a}^${p.m + p.n} = <b>${f(p.a ** (p.m + p.n))}</b>`, `${p.a}^${p.m} ÷ ${p.a}^${p.n} = ${p.a}^${p.m - p.n}`],
    q: (p) => `Work out ${p.a}^${p.m} × ${p.a}^${p.n}.`, tol: 0.0001, pr: ['10³ × 10² =', ['10⁵', '10⁶', '100⁵'], 0, 'Add indices.'],
    w: 'Add indices when multiplying.', why: 'Scientific notation and computer memory use powers.',
    u: [U('Computer memory', '2¹⁰ × 2¹⁰ = 2²⁰ bytes ≈ 1 MB.'), U('Science', 'Multiplying 10⁶ × 10³ = 10⁹ in scientific notation.'), U('Growth', 'Doubling repeatedly is powers of 2.')],
    ex: [['School', 'Powers of 2', '2⁵ × 2³.', { a: 2, m: 5, n: 3 }], ['Computer', 'Memory', '2¹⁰ × 2¹⁰.', { a: 2, m: 10, n: 10 }, 'phone'], ['Science', 'Powers of 10', '10⁶ × 10³.', { a: 10, m: 6, n: 3 }, 'lab']] });

  F({ id: 'frequency-mean', s: 'computing', t: 'Statistics · Mean', y: 'S1', title: 'Mean from a frequency table', sc: 'school',
    f: 'mean = Σ(f × x) ÷ Σf', sum: 'When values repeat, multiply each by how often it appears, add up, and divide by the total count.',
    p: [['x1', 'Value 1', 0, 20, 1, 1, ''], ['f1', 'Frequency 1', 0, 50, 1, 4, ''], ['x2', 'Value 2', 0, 20, 1, 2, ''], ['f2', 'Frequency 2', 0, 50, 1, 10, ''], ['x3', 'Value 3', 0, 20, 1, 3, ''], ['f3', 'Frequency 3', 0, 50, 1, 6, '']], ok: (p) => p.f1 + p.f2 + p.f3 > 0,
    o: (p) => [['Mean', (p.x1 * p.f1 + p.x2 * p.f2 + p.x3 * p.f3) / (p.f1 + p.f2 + p.f3 || 1), '']], st: (p) => [`Σfx = ${p.x1}×${p.f1} + ${p.x2}×${p.f2} + ${p.x3}×${p.f3} = ${p.x1 * p.f1 + p.x2 * p.f2 + p.x3 * p.f3}`, `Σf = ${p.f1 + p.f2 + p.f3}`, `mean = <b>${f((p.x1 * p.f1 + p.x2 * p.f2 + p.x3 * p.f3) / (p.f1 + p.f2 + p.f3 || 1))}</b>`],
    q: (p) => `${p.f1} families have ${p.x1} child, ${p.f2} have ${p.x2} and ${p.f3} have ${p.x3}. What is the mean number of children?`, tol: 0.01, pr: ['Σf means…', ['the total frequency', 'the biggest value', 'the mean'], 0, 'Count of all data.'],
    w: 'Σfx ÷ Σf.', why: 'Surveys summarise repeated answers this way.',
    u: [U('Household surveys', 'Average household size from survey tables.'), U('Exams', 'Average marks from a mark distribution.'), U('Shops', 'Average items per customer.')],
    ex: [['Village', 'Children per family', '4×1, 10×2, 6×3.', { x1: 1, f1: 4, x2: 2, f2: 10, x3: 3, f3: 6 }, 'farm'], ['School', 'Siblings', '8×0, 15×1, 7×2.', { x1: 0, f1: 8, x2: 1, f2: 15, x3: 2, f3: 7 }], ['Market', 'Items bought', '12×1, 9×2, 4×5.', { x1: 1, f1: 12, x2: 2, f2: 9, x3: 5, f3: 4 }, 'market']] });

  F({ id: 'parallelogram-area', s: 'computing', t: 'Mathematics · Area', y: 'S1', title: 'Area of a parallelogram', sc: 'farm',
    f: 'A = base × perpendicular height', sum: 'A parallelogram can be cut and rearranged into a rectangle with the same base and height.',
    p: [['b', 'Base', 0.5, 100, 0.5, 12, 'm'], ['h', 'Perpendicular height', 0.5, 100, 0.5, 7, 'm']],
    o: (p) => [['Area', p.b * p.h, 'm²']], st: (p) => [`${f(p.b)} × ${f(p.h)} = <b>${f(p.b * p.h)} m²</b>`],
    q: (p) => `A parallelogram-shaped plot has base ${f(p.b)} m and perpendicular height ${f(p.h)} m. What is its area?`, tol: 0.01, pr: ['Using the slanted side instead of the height gives…', ['too big an area', 'the right area', 'too small'], 0, 'Slant > height.'],
    w: 'Base × height.', why: 'Plots and fields are often slanted shapes.',
    u: [U('Land plots', 'Many plots along roads are parallelograms.'), U('Tiles', 'Some floor tiles are parallelograms.'), U('Solar panel rows', 'Shadows of panels form parallelograms.')],
    ex: [['Farm', 'Sloped plot', 'Base 12 m, height 7 m.', { b: 12, h: 7 }], ['Road', 'Roadside plot', 'Base 30 m, height 18 m.', { b: 30, h: 18 }, 'road'], ['Home', 'Floor tile', 'Base 0.5 m, height 0.5 m.', { b: 0.5, h: 0.5 }, 'room']] });

  F({ id: 'radius-from-area', s: 'computing', t: 'Mathematics · Circles', y: 'S1', title: 'Radius from area', sc: 'farm',
    f: 'r = √(A ÷ π)', sum: 'Rearrange A = πr² to find the radius when the area is known.',
    p: [['A', 'Area', 1, 10000, 1, 314, 'm²']],
    o: (p) => [['Radius', Math.sqrt(p.A / Math.PI), 'm'], ['Circumference', 2 * Math.PI * Math.sqrt(p.A / Math.PI), 'm']], st: (p) => [`r = √(${p.A} ÷ π) = √${f(p.A / Math.PI)} = <b>${f(Math.sqrt(p.A / Math.PI))} m</b>`],
    q: (p) => `A circular garden has an area of ${p.A} m². What is its radius?`, tol: 0.01, pr: ['A circle of area 100π m² has radius…', ['10 m', '100 m', '50 m'], 0, '√100.'],
    w: 'r = √(A/π).', why: 'Planning round plots, tanks and irrigation circles.',
    u: [U('Irrigation', 'Centre-pivot sprinklers water circles.'), U('Round huts', 'Builders work out the radius for a floor area.'), U('Ponds', 'Fish ponds of a set area.')],
    ex: [['Farm', 'Round garden', '314 m².', { A: 314 }], ['Farm', 'Irrigation circle', '7 850 m².', { A: 7850 }], ['Village', 'Round hut floor', '28 m².', { A: 28 }, 'out']] });

  F({ id: 'distance-two-points', s: 'computing', t: 'Mathematics · Coordinates', y: 'S1', title: 'Distance between two points', sc: 'out',
    f: 'd = √((x₂ − x₁)² + (y₂ − y₁)²)', sum: 'Pythagoras on a grid: the horizontal and vertical gaps form a right triangle.',
    p: [['x1', 'x₁', -20, 20, 0.5, 1, 'km'], ['y1', 'y₁', -20, 20, 0.5, 2, 'km'], ['x2', 'x₂', -20, 20, 0.5, 7, 'km'], ['y2', 'y₂', -20, 20, 0.5, 10, 'km']],
    o: (p) => [['Distance', Math.hypot(p.x2 - p.x1, p.y2 - p.y1), 'km']], st: (p) => [`Δx = ${f(p.x2 - p.x1)}, Δy = ${f(p.y2 - p.y1)}`, `d = √(${f((p.x2 - p.x1) ** 2)} + ${f((p.y2 - p.y1) ** 2)}) = <b>${f(Math.hypot(p.x2 - p.x1, p.y2 - p.y1))} km</b>`],
    q: (p) => `On a map grid, a school is at (${f(p.x1)}, ${f(p.y1)}) and a clinic at (${f(p.x2)}, ${f(p.y2)}) km. How far apart are they in a straight line?`, tol: 0.01, pr: ['From (0, 0) to (3, 4) is…', ['5', '7', '12'], 0, '3-4-5 triangle.'],
    w: '√(Δx² + Δy²).', why: 'Maps, GPS and planning use straight-line distance.',
    u: [U('GPS', 'Phones compute distances between coordinates.'), U('Planning', 'How far each village is from a clinic.'), U('Drones', 'Delivery drones fly straight lines to clinics.')],
    ex: [['Map', 'School to clinic', '(1, 2) to (7, 10).', { x1: 1, y1: 2, x2: 7, y2: 10 }, 'clinic'], ['Drone', 'Drone delivery', '(0, 0) to (12, 5).', { x1: 0, y1: 0, x2: 12, y2: 5 }, 'space'], ['Farm', 'Across a field', '(−3, 1) to (5, −5).', { x1: -3, y1: 1, x2: 5, y2: -5 }, 'farm']] });

  F({ id: 'back-bearing', s: 'computing', t: 'Mathematics · Bearings', y: 'S1', title: 'Back bearing', sc: 'out',
    f: 'back bearing = bearing ± 180°', sum: 'To return the way you came, turn around: add 180° (or subtract if over 180°).',
    p: [['b', 'Bearing out', 0, 359, 1, 65, '°']],
    o: (p) => [['Back bearing', (p.b + 180) % 360, '°']], st: (p) => [`${p.b} ${p.b < 180 ? '+' : '−'} 180 = <b>${(p.b + 180) % 360}°</b>`],
    q: (p) => `You walk on a bearing of ${p.b}°. What bearing takes you straight back?`, abs: 0.5, pr: ['The back bearing of 250° is…', ['70°', '430°', '110°'], 0, '250 − 180.'],
    w: 'Add or subtract 180°.', why: 'Navigation for hiking, boats and planes.',
    u: [U('Hiking', 'Hikers in Nyungwe use bearings to return to camp.'), U('Boats', 'Lake Kivu boats navigate by compass.'), U('Aviation', 'Runways are named by bearing (e.g. 10 and 28).')],
    ex: [['Forest', 'Hike', 'Out on 065°.', { b: 65 }, 'out'], ['Lake', 'Boat return', 'Out on 290°.', { b: 290 }, 'lake'], ['Airport', 'Runway', 'Runway heading 100°.', { b: 100 }, 'space']] });

  F({ id: 'commission', s: 'computing', t: 'Mathematics · Money', y: 'S1', title: 'Commission on sales', sc: 'market',
    f: 'earnings = basic pay + commission % × sales', sum: 'Sales agents often earn a fixed pay plus a percentage of what they sell.',
    p: [['b', 'Basic pay', 0, 500000, 5000, 50000, 'RWF'], ['r', 'Commission rate', 0.5, 30, 0.5, 5, '%'], ['s', 'Sales', 0, 10000000, 10000, 1200000, 'RWF']],
    o: (p) => [['Total earnings', p.b + (p.r / 100) * p.s, 'RWF'], ['Commission', (p.r / 100) * p.s, 'RWF']], st: (p) => [`commission = ${f(p.r)} % × ${p.s} = ${f((p.r / 100) * p.s)} RWF`, `total = ${p.b} + that = <b>${f(p.b + (p.r / 100) * p.s)} RWF</b>`],
    q: (p) => `An agent earns ${p.b} RWF basic pay plus ${f(p.r)} % commission. Sales were ${p.s} RWF. What are total earnings?`, tol: 0.01, pr: ['5 % of 200 000 =', ['1 000', '10 000', '100 000'], 1, '0.05 × 200 000.'],
    w: 'Basic + rate × sales.', why: 'Mobile money agents and sales staff earn this way.',
    u: [U('Mobile money agents', 'Agents earn commission on transactions.'), U('Insurance', 'Sales agents earn a share of premiums.'), U('Real estate', 'Brokers earn a percentage of the sale.')],
    ex: [['Shop', 'Sales agent', '50 000 basic, 5 %, 1 200 000 sales.', { b: 50000, r: 5, s: 1200000 }], ['Phone', 'Mobile money agent', '0 basic, 1 %, 5 000 000 transactions.', { b: 0, r: 1, s: 5000000 }, 'phone'], ['Town', 'House broker', '0 basic, 3 %, 9 000 000 sale.', { b: 0, r: 3, s: 9000000 }, 'out']] });

  F({ id: 'area-units', s: 'computing', t: 'Mathematics · Units', y: 'S1', title: 'Converting area units', sc: 'farm',
    f: '1 m² = 10 000 cm² ; 1 ha = 10 000 m² ; 1 km² = 100 ha', sum: 'Area units convert by the square of the length factor.',
    p: [['m', 'Area', 0.01, 1000000, 0.01, 2500, 'm²']],
    o: (p) => [['Hectares', p.m / 10000, 'ha'], ['Square centimetres', p.m * 10000, 'cm²'], ['Square kilometres', p.m / 1e6, 'km²']], st: (p) => [`${f(p.m)} m² ÷ 10 000 = <b>${f(p.m / 10000, 4)} ha</b>`, `${f(p.m)} m² × 10 000 = ${f(p.m * 10000)} cm²`],
    q: (p) => `Convert ${f(p.m)} m² to hectares.`, tol: 0.01, pr: ['1 m² = ___ cm²', ['100', '1 000', '10 000'], 2, '100 × 100.'],
    w: 'Square the length factor.', why: 'Land is measured in m², ares and hectares.',
    u: [U('Land titles', 'Plots are registered in m² and hectares.'), U('Farming', 'Yields are given per hectare.'), U('Maps', 'District areas are in km².')],
    ex: [['Farm', 'Small farm', '2 500 m².', { m: 2500 }], ['Town', 'House plot', '600 m².', { m: 600 }, 'out'], ['District', 'Forest', '1 000 000 m².', { m: 1000000 }, 'out']] });

  F({ id: 'image-file-size', s: 'computing', t: 'Computing · Images', y: 'S1', title: 'Size of an image file', sc: 'phone',
    f: 'size (bytes) = width × height × bits per pixel ÷ 8', sum: 'Every pixel stores colour bits. More pixels or more colours make bigger files (before compression).',
    p: [['w', 'Width', 10, 8000, 10, 1920, 'px'], ['h', 'Height', 10, 6000, 10, 1080, 'px'], ['b', 'Bits per pixel', 1, 32, 1, 24, '']],
    o: (p) => [['File size', (p.w * p.h * p.b) / 8 / 1e6, 'MB'], ['Pixels', p.w * p.h, '']], st: (p) => [`${p.w} × ${p.h} × ${p.b} ÷ 8 = ${f((p.w * p.h * p.b) / 8)} bytes`, `= <b>${f((p.w * p.h * p.b) / 8 / 1e6)} MB</b>`],
    q: (p) => `An uncompressed image is ${p.w} × ${p.h} pixels with ${p.b} bits per pixel. What is its size in MB?`, tol: 0.01, pr: ['24-bit colour gives how many colours?', ['24', '16.7 million', '256'], 1, '2²⁴.'],
    w: 'w × h × bits ÷ 8.', why: 'Shows why photos are compressed (JPEG).',
    u: [U('JPEG', 'Compression shrinks photos about 10 times.'), U('Screens', 'HD screens show 1920 × 1080 pixels.'), U('Satellites', 'Satellite images are huge and must be compressed.')],
    ex: [['Phone', 'HD photo', '1 920 × 1 080, 24-bit.', { w: 1920, h: 1080, b: 24 }], ['School', 'Black and white scan', '2 480 × 3 508, 1-bit.', { w: 2480, h: 3508, b: 1 }], ['Space', 'Camera photo', '4 000 × 3 000, 24-bit.', { w: 4000, h: 3000, b: 24 }]] });

  F({ id: 'bit-colours', s: 'computing', t: 'Computing · Data', y: 'S1', title: 'Colours from bits', sc: 'phone',
    f: 'number of colours = 2ⁿ', sum: 'Each extra bit doubles the number of values. 8 bits give 256 shades.',
    p: [['n', 'Bits per pixel', 1, 32, 1, 8, '']],
    o: (p) => [['Colours', 2 ** p.n, '']], st: (p) => [`2^${p.n} = <b>${f(2 ** p.n)}</b>`],
    q: (p) => `How many different colours can ${p.n} bits store?`, tol: 0.0001, pr: ['1 bit can store…', ['1 colour', '2 colours', '10 colours'], 1, 'Black or white.'],
    w: 'Colours = 2ⁿ.', why: 'Screens and cameras store colour as bits.',
    u: [U('Phone screens', '24-bit colour shows 16.7 million colours.'), U('GIF images', 'GIFs use 8 bits (256 colours).'), U('Medical scans', 'X-rays use 12–16 bits for fine shades.')],
    ex: [['School', 'Black and white', '1 bit.', { n: 1 }], ['Phone', 'GIF', '8 bits.', { n: 8 }], ['Phone', 'True colour', '24 bits.', { n: 24 }]] });

  F({ id: 'loop-count', s: 'computing', t: 'Computing · Programming', y: 'S1', title: 'How many times does a loop run?', sc: 'room',
    f: 'iterations = (end − start) ÷ step + 1', sum: 'A counting loop from start to end in fixed steps runs this many times.',
    p: [['a', 'Start', 0, 100, 1, 0, ''], ['b', 'End', 0, 1000, 1, 100, ''], ['s', 'Step', 1, 50, 1, 5, '']], ok: (p) => p.b >= p.a,
    o: (p) => [['Iterations', Math.floor((p.b - p.a) / p.s) + 1, '']], st: (p) => [`(${p.b} − ${p.a}) ÷ ${p.s} = ${f((p.b - p.a) / p.s)}`, `whole part + 1 = <b>${Math.floor((p.b - p.a) / p.s) + 1}</b>`],
    q: (p) => `A loop counts from ${p.a} to ${p.b} in steps of ${p.s}. How many times does it run?`, abs: 0.1, pr: ['for i = 1 to 10 runs…', ['9 times', '10 times', '11 times'], 1, '(10 − 1) + 1.'],
    w: '(end − start) ÷ step + 1.', why: 'Avoiding off-by-one errors in programs.',
    u: [U('Scratch', 'Repeat blocks run a loop a set number of times.'), U('Python', 'range(0, 100, 5) runs 20 times (end excluded).'), U('Bugs', 'Off-by-one errors are among the most common bugs.')],
    ex: [['Computer', 'Counting by 5', '0 to 100 step 5.', { a: 0, b: 100, s: 5 }], ['School', 'Times table', '1 to 12 step 1.', { a: 1, b: 12, s: 1 }, 'school'], ['Robot', 'Robot steps', '0 to 90 step 10.', { a: 0, b: 90, s: 10 }]] });

  F({ id: 'resultant-force', s: 'physics', t: 'Forces · Resultant', y: 'S1', title: 'Resultant force in a straight line', sc: 'sport',
    f: 'resultant = forward forces − backward forces', sum: 'Forces in the same line add; opposite forces subtract. Only the resultant changes motion.',
    p: [['a', 'Force to the right', 0, 2000, 5, 600, 'N'], ['b', 'Force to the left', 0, 2000, 5, 450, 'N']],
    o: (p) => [['Resultant', p.a - p.b, 'N']], st: (p) => [`${p.a} − ${p.b} = <b>${p.a - p.b} N</b>`, p.a > p.b ? '!It accelerates to the right.' : p.a < p.b ? '!It accelerates to the left.' : '!Balanced: no change in motion.'],
    q: (p) => `In a tug of war, one team pulls with ${p.a} N and the other with ${p.b} N. What is the resultant force (right is positive)?`, abs: 0.5, pr: ['Balanced forces mean the object…', ['keeps the same motion', 'must stop', 'speeds up'], 0, 'Newton’s first law.'],
    w: 'Add same-direction forces, subtract opposite.', why: 'Predicts which way things move.',
    u: [U('Tug of war', 'The team with the bigger force wins.'), U('Vehicles', 'Engine force minus drag and friction gives the resultant.'), U('Parachutes', 'Weight balanced by drag gives steady speed.')],
    ex: [['Sport', 'Tug of war', '600 N vs 450 N.', { a: 600, b: 450 }], ['Road', 'Car', 'Engine 2 000 N vs drag 800 N.', { a: 2000, b: 800 }], ['Sky', 'Parachutist', 'Drag 700 N vs weight 700 N.', { a: 700, b: 700 }, 'space']] });

  F({ id: 'power-from-energy', s: 'physics', t: 'Energy · Power', y: 'S1', title: 'Power from energy and time', sc: 'kitchen',
    f: 'P = E ÷ t', sum: 'Power is how fast energy is transferred. 1 watt = 1 joule per second.',
    p: [['E', 'Energy transferred', 10, 1000000, 10, 60000, 'J'], ['t', 'Time', 1, 3600, 1, 60, 's']],
    o: (p) => [['Power', p.E / p.t, 'W']], st: (p) => [`${p.E} ÷ ${p.t} = <b>${f(p.E / p.t)} W</b>`],
    q: (p) => `An appliance transfers ${p.E} J in ${p.t} s. What is its power?`, tol: 0.01, pr: ['A 1 000 W heater transfers in 10 s…', ['100 J', '10 000 J', '1 000 J'], 1, 'E = Pt.'],
    w: 'Power = energy ÷ time.', why: 'Comparing appliances and engines.',
    u: [U('Appliances', 'Labels show power in watts.'), U('Solar panels', 'Rated by the power they deliver in sunlight.'), U('Athletes', 'Cyclists produce 200–400 W.')],
    ex: [['Kitchen', 'Kettle', '120 000 J in 60 s.', { E: 120000, t: 60 }], ['Home', 'LED bulb', '600 J in 60 s.', { E: 600, t: 60 }, 'room'], ['Sport', 'Cyclist', '18 000 J in 60 s.', { E: 18000, t: 60 }, 'sport']] });

  F({ id: 'atoms-in-formula', s: 'chemistry', t: 'Formulae · Counting atoms', y: 'S1', title: 'Counting atoms in a formula', sc: 'lab',
    f: 'atoms = coefficient × atoms in one molecule', sum: 'A number in front multiplies the whole molecule. Small numbers after an element count that element.',
    p: [['c', 'Coefficient (molecules)', 1, 10, 1, 3, ''], ['a', 'Atoms in one molecule', 2, 30, 1, 3, '']],
    o: (p) => [['Total atoms', p.c * p.a, '']], st: (p) => [`${p.c} × ${p.a} = <b>${p.c * p.a} atoms</b>`],
    q: (p) => `How many atoms are in ${p.c} molecules that each have ${p.a} atoms?`, abs: 0.1, pr: ['2H₂O contains how many atoms?', ['3', '5', '6'], 2, '2 × 3.'],
    w: 'Coefficient × atoms per molecule.', why: 'Balancing equations needs atom counts.',
    u: [U('Water', 'H₂O has 3 atoms: 2 H and 1 O.'), U('Sugar', 'C₁₂H₂₂O₁₁ has 45 atoms.'), U('Balancing', 'Atoms on both sides of an equation must match.')],
    ex: [['Lab', 'Three water molecules', '3H₂O: 3 × 3.', { c: 3, a: 3 }], ['Kitchen', 'Glucose', '2C₆H₁₂O₆: 2 × 24.', { c: 2, a: 24 }, 'kitchen'], ['Lab', 'Carbon dioxide', '5CO₂: 5 × 3.', { c: 5, a: 3 }]] });

  F({ id: 'ticker-tape', s: 'physics', t: 'Motion · Measuring speed', y: 'S1', title: 'Speed from a ticker tape', sc: 'lab',
    f: 'speed = distance between dots ÷ time between dots', sum: 'A ticker timer marks dots at fixed time intervals. Wider gaps mean faster motion.',
    p: [['d', 'Gap between dots', 0.1, 10, 0.1, 2, 'cm'], ['fq', 'Dots per second', 10, 100, 10, 50, 'Hz']],
    o: (p) => [['Speed', (p.d / 100) * p.fq, 'm/s']], st: (p) => [`time between dots = 1 ÷ ${p.fq} = ${f(1 / p.fq, 4)} s`, `speed = ${f(p.d / 100, 4)} ÷ ${f(1 / p.fq, 4)} = <b>${f((p.d / 100) * p.fq)} m/s</b>`],
    q: (p) => `A ticker timer makes ${p.fq} dots per second. The dots are ${f(p.d)} cm apart. What is the speed?`, tol: 0.01, pr: ['Dots getting further apart show…', ['acceleration', 'slowing down', 'constant speed'], 0, 'More distance each interval.'],
    w: 'Gap ÷ interval.', why: 'A classic way to measure motion in the lab.',
    u: [U('School labs', 'Trolleys pull tape through a ticker timer.'), U('Light gates', 'Modern labs use light gates the same way.'), U('Phone video', 'Video frames act like dots at 30 per second.')],
    ex: [['Lab', 'Trolley', '2 cm gaps at 50 Hz.', { d: 2, fq: 50 }], ['Lab', 'Slow trolley', '0.5 cm gaps at 50 Hz.', { d: 0.5, fq: 50 }], ['Phone', 'Video frames', 'Ball moves 5 cm per frame at 30 frames/s.', { d: 5, fq: 30 }, 'phone']] });

  F({ id: 'flow-rate', s: 'physics', t: 'Fluids · Flow rate', y: 'S1', title: 'Flow rate', sc: 'farm',
    f: 'flow rate = volume ÷ time', sum: 'Flow rate tells how many litres pass each second or minute — from taps, pumps and rivers.',
    p: [['V', 'Volume collected', 0.5, 1000, 0.5, 20, 'L'], ['t', 'Time', 1, 3600, 1, 80, 's']],
    o: (p) => [['Flow rate', p.V / p.t, 'L/s'], ['Per minute', (p.V / p.t) * 60, 'L/min']], st: (p) => [`${f(p.V)} ÷ ${p.t} = <b>${f(p.V / p.t, 4)} L/s</b>`, `= ${f((p.V / p.t) * 60)} L/min`],
    q: (p) => `A tap fills a ${f(p.V)} L jerrycan in ${p.t} s. What is the flow rate in L/s?`, tol: 0.01, pr: ['20 L in 40 s =', ['0.5 L/s', '2 L/s', '800 L/s'], 0, '20 ÷ 40.'],
    w: 'Volume ÷ time.', why: 'Sizing pumps, taps and irrigation.',
    u: [U('Water points', 'Engineers check how fast public taps fill jerrycans.'), U('Irrigation', 'Pumps are chosen by flow rate.'), U('Rivers', 'River flow is measured in m³/s.')],
    ex: [['Village', 'Public tap', '20 L in 80 s.', { V: 20, t: 80 }, 'farm'], ['Farm', 'Irrigation pump', '600 L in 300 s.', { V: 600, t: 300 }], ['Home', 'Dripping tap', '1 L in 3 600 s.', { V: 1, t: 3600 }, 'kitchen']] });

  F({ id: 'binary-shift', s: 'computing', t: 'Computing · Binary', y: 'S1', title: 'Binary shift', sc: 'room',
    f: 'shift left by n: × 2ⁿ ; shift right by n: ÷ 2ⁿ', sum: 'Moving binary digits left doubles the number for each place, just like adding a zero in decimal multiplies by 10.',
    p: [['x', 'Number', 1, 255, 1, 13, ''], ['n', 'Places shifted left', 0, 8, 1, 2, '']],
    o: (p) => [['Result', p.x * 2 ** p.n, ''], ['Binary result', (p.x * 2 ** p.n).toString(2), '']], st: (p) => [`${p.x} = ${p.x.toString(2)}₂`, `shift left ${p.n} → ${(p.x * 2 ** p.n).toString(2)}₂ = <b>${p.x * 2 ** p.n}</b>`],
    q: (p) => `What is ${p.x} after a binary shift left by ${p.n} places?`, abs: 0.1, pr: ['Shifting 0101 left by 1 gives…', ['1010 (10)', '0010', '0110'], 0, '5 × 2.'],
    w: 'Left shift × 2ⁿ.', why: 'Computers multiply and divide fast this way.',
    u: [U('Processors', 'Shifting is faster than multiplying.'), U('Graphics', 'Colour values are packed using shifts.'), U('Networking', 'IP addresses are manipulated with shifts.')],
    ex: [['Computer', 'Double twice', '13 shifted 2.', { x: 13, n: 2 }], ['Computer', 'Shift by 1', '5 shifted 1.', { x: 5, n: 1 }], ['Computer', 'Shift by 4', '9 shifted 4.', { x: 9, n: 4 }]] });

  F({ id: 'print-size', s: 'computing', t: 'Computing · Images', y: 'S1', title: 'Print size from resolution', sc: 'school',
    f: 'print width (inches) = pixels ÷ dpi ; cm = inches × 2.54', sum: 'Printers place dots per inch (dpi). A photo prints sharp at about 300 dpi.',
    p: [['px', 'Image width', 100, 8000, 10, 3000, 'px'], ['dpi', 'Print resolution', 72, 600, 1, 300, 'dpi']],
    o: (p) => [['Print width', (p.px / p.dpi) * 2.54, 'cm'], ['In inches', p.px / p.dpi, 'in']], st: (p) => [`${p.px} ÷ ${p.dpi} = ${f(p.px / p.dpi)} in`, `× 2.54 = <b>${f((p.px / p.dpi) * 2.54)} cm</b>`],
    q: (p) => `A photo ${p.px} pixels wide is printed at ${p.dpi} dpi. How wide is the print in cm?`, tol: 0.01, pr: ['Printing at lower dpi makes the photo…', ['bigger but less sharp', 'smaller and sharper', 'unchanged'], 0, 'Fewer dots per inch.'],
    w: 'Pixels ÷ dpi.', why: 'Printing posters, certificates and ID photos.',
    u: [U('ID photos', 'Passport photos need enough pixels at 300 dpi.'), U('Posters', 'Large posters can use lower dpi (seen from far).'), U('Screens vs print', 'Screens need fewer dots than paper.')],
    ex: [['School', 'Class photo', '3 000 px at 300 dpi.', { px: 3000, dpi: 300 }], ['Office', 'Poster', '6 000 px at 150 dpi.', { px: 6000, dpi: 150 }, 'room'], ['Phone', 'Small photo', '1 200 px at 300 dpi.', { px: 1200, dpi: 300 }, 'phone']] });

  F({ id: 'boat-current', s: 'physics', t: 'Motion · Relative velocity', y: 'S1', title: 'Boat speed with a current', sc: 'lake',
    f: 'downstream = boat + current ; upstream = boat − current', sum: 'A river current helps a boat going downstream and slows it going upstream.',
    p: [['b', 'Boat speed in still water', 1, 50, 0.5, 12, 'km/h'], ['c', 'Current speed', 0, 10, 0.5, 3, 'km/h'], ['d', 'Distance', 1, 100, 1, 18, 'km']], ok: (p) => p.b > p.c,
    o: (p) => [['Round-trip time', p.d / (p.b + p.c) + p.d / (p.b - p.c), 'h'], ['Downstream speed', p.b + p.c, 'km/h'], ['Upstream speed', p.b - p.c, 'km/h']], st: (p) => [`down: ${p.d} ÷ ${f(p.b + p.c)} = ${f(p.d / (p.b + p.c))} h`, `up: ${p.d} ÷ ${f(p.b - p.c)} = ${f(p.d / (p.b - p.c))} h`, `total = <b>${f(p.d / (p.b + p.c) + p.d / (p.b - p.c))} h</b>`],
    q: (p) => `A boat moves at ${f(p.b)} km/h in still water. The current is ${f(p.c)} km/h. How long is a ${p.d} km trip down and back?`, tol: 0.01, pr: ['A current makes a round trip…', ['longer', 'shorter', 'the same'], 0, 'Time lost upstream > time gained.'],
    w: 'Add or subtract the current.', why: 'River transport, swimming and flights in wind.',
    u: [U('River boats', 'Boats on the Akagera and Nyabarongo face currents.'), U('Planes', 'Headwinds and tailwinds change flight times.'), U('Swimming', 'Swimmers struggle against river currents.')],
    ex: [['River', 'Ferry trip', '12 km/h boat, 3 km/h current, 18 km.', { b: 12, c: 3, d: 18 }, 'lake'], ['River', 'Canoe', '6 km/h, 2 km/h, 8 km.', { b: 6, c: 2, d: 8 }, 'lake'], ['Sky', 'Plane in wind (as boat)', '50 units, 10 units, 100 km.', { b: 50, c: 10, d: 100 }, 'space']] });

  F({ id: 'average-velocity', s: 'physics', t: 'Motion · Velocity', y: 'S1', title: 'Average speed vs average velocity', sc: 'sport',
    f: 'average speed = total distance ÷ time ; average velocity = displacement ÷ time', sum: 'Running round a track and back to the start gives a speed but zero velocity, because displacement is zero.',
    p: [['d', 'Total distance travelled', 1, 10000, 1, 400, 'm'], ['s', 'Displacement (start to end)', 0, 10000, 1, 0, 'm'], ['t', 'Time', 1, 3600, 1, 80, 's']], ok: (p) => p.s <= p.d,
    o: (p) => [['Average speed', p.d / p.t, 'm/s'], ['Average velocity', p.s / p.t, 'm/s']], st: (p) => [`speed = ${p.d} ÷ ${p.t} = <b>${f(p.d / p.t)} m/s</b>`, `velocity = ${p.s} ÷ ${p.t} = ${f(p.s / p.t)} m/s`],
    q: (p) => `A runner covers ${p.d} m in ${p.t} s, ending ${p.s} m from the start. What is the average speed?`, tol: 0.01, pr: ['One full lap of a track gives average velocity…', ['zero', '400 m/s', 'the same as speed'], 0, 'Back at the start.'],
    w: 'Speed uses distance; velocity uses displacement.', why: 'Velocity includes direction — important for navigation.',
    u: [U('Athletics', 'A lap ends where it began: zero displacement.'), U('Navigation', 'Planes care about displacement to the destination.'), U('Commuting', 'Winding roads make distance longer than displacement.')],
    ex: [['Sport', 'One lap', '400 m, ends at start, 80 s.', { d: 400, s: 0, t: 80 }], ['Road', 'Winding road', '15 000 m, 9 000 m displacement, 1 800 s.', { d: 15000, s: 9000, t: 1800 }, 'road'], ['School', 'Straight walk', '600 m, 600 m, 480 s.', { d: 600, s: 600, t: 480 }, 'school']] });

  F({ id: 'friction-coefficient', s: 'physics', t: 'Forces · Friction', y: 'S1', title: 'Friction force', sc: 'road',
    f: 'F = μ × N (N = m g on a flat surface)', sum: 'Friction depends on how rough the surfaces are (μ) and how hard they press together.',
    p: [['mu', 'Coefficient of friction μ', 0.01, 1.2, 0.01, 0.7, ''], ['m', 'Mass', 1, 2000, 1, 80, 'kg']],
    o: (p) => [['Friction force', p.mu * p.m * 9.8, 'N']], st: (p) => [`N = ${p.m} × 9.8 = ${f(p.m * 9.8)} N`, `F = ${f(p.mu)} × ${f(p.m * 9.8)} = <b>${f(p.mu * p.m * 9.8)} N</b>`],
    q: (p) => `A ${p.m} kg box rests on a floor with μ = ${f(p.mu)}. What friction force must be overcome to slide it?`, tol: 0.01, pr: ['Wet roads have ___ μ than dry roads.', ['a lower', 'a higher', 'the same'], 0, 'Less grip.'],
    w: 'F = μN.', why: 'Tyres, shoes, brakes and road safety.',
    u: [U('Wet roads', 'μ drops from about 0.7 to 0.4, so stopping takes longer.'), U('Shoes', 'Sports shoes have high μ soles.'), U('Moving furniture', 'Heavier loads need more force to slide.')],
    ex: [['Road', 'Pushing a loaded cart', 'μ = 0.7 on rough ground, 80 kg.', { mu: 0.7, m: 80 }], ['Road', 'Wet road', 'μ = 0.4, 80 kg.', { mu: 0.4, m: 80 }], ['Home', 'Sliding a cupboard', 'μ = 0.3, 60 kg.', { mu: 0.3, m: 60 }, 'room']] });

  F({ id: 'sound-wavelength', s: 'physics', t: 'Waves · Sound', y: 'S1', title: 'Wavelength of a sound', sc: 'room',
    f: 'λ = v ÷ f', sum: 'Low notes have long wavelengths and high notes short ones. Sound moves at about 340 m/s in air.',
    p: [['fq', 'Frequency', 20, 20000, 10, 440, 'Hz'], ['v', 'Speed of sound', 300, 1500, 10, 340, 'm/s']],
    o: (p) => [['Wavelength', p.v / p.fq, 'm']], st: (p) => [`λ = ${p.v} ÷ ${p.fq} = <b>${f(p.v / p.fq, 4)} m</b>`],
    q: (p) => `What is the wavelength of a ${p.fq} Hz sound travelling at ${p.v} m/s?`, tol: 0.01, pr: ['The lowest sounds we hear (20 Hz) have wavelength about…', ['17 m', '1.7 cm', '17 cm'], 0, '340 ÷ 20.'],
    w: 'λ = v/f.', why: 'Designing speakers, halls and instruments.',
    u: [U('Speakers', 'Big woofers make long-wavelength bass.'), U('Bats', 'Bats use short wavelengths to find small insects.'), U('Halls', 'Concert halls are shaped for sound wavelengths.')],
    ex: [['Music', 'Note A', '440 Hz in air.', { fq: 440, v: 340 }], ['Night', 'Highest note we hear', '20 000 Hz in air.', { fq: 20000, v: 340 }, 'night'], ['Lake', 'Sound in water', '1 000 Hz at 1 500 m/s.', { fq: 1000, v: 1500 }, 'lake']] });

  F({ id: 'vat-add', s: 'computing', t: 'Mathematics · Tax', y: 'S1', title: 'Adding VAT to a price', sc: 'market',
    f: 'price with VAT = price × (1 + VAT ÷ 100)', sum: 'Value Added Tax is added on top of the price. Rwanda’s standard VAT rate is 18 %.',
    p: [['p', 'Price before VAT', 100, 1000000, 100, 50000, 'RWF'], ['r', 'VAT rate', 0, 30, 1, 18, '%']],
    o: (p) => [['Price with VAT', p.p * (1 + p.r / 100), 'RWF'], ['VAT', (p.p * p.r) / 100, 'RWF']], st: (p) => [`VAT = ${p.r} % × ${p.p} = ${f((p.p * p.r) / 100)}`, `total = <b>${f(p.p * (1 + p.r / 100))} RWF</b>`],
    q: (p) => `An item costs ${p.p} RWF before ${p.r} % VAT. What is the price with VAT?`, tol: 0.01, pr: ['10 000 RWF + 18 % VAT =', ['10 018', '11 800', '18 000'], 1, '× 1.18.'],
    w: 'Price × (1 + rate).', why: 'Invoices, receipts and business accounts.',
    u: [U('EBM receipts', 'Electronic receipts show VAT separately.'), U('Businesses', 'Firms collect VAT for the government.'), U('Public services', 'VAT funds roads, schools and health.')],
    ex: [['Shop', 'Phone', '50 000 RWF + 18 %.', { p: 50000, r: 18 }, 'phone'], ['Market', 'Furniture', '200 000 RWF + 18 %.', { p: 200000, r: 18 }], ['Office', 'Printing service', '12 000 RWF + 18 %.', { p: 12000, r: 18 }, 'room']] });

  F({ id: 'songs-on-phone', s: 'computing', t: 'Computing · Storage', y: 'S1', title: 'Songs on a memory card', sc: 'phone',
    f: 'songs = storage (MB) ÷ (minutes × MB per minute)', sum: 'Compressed music uses about 1 MB per minute. Divide storage by the size of one song.',
    p: [['g', 'Storage', 0.5, 128, 0.5, 4, 'GB'], ['m', 'Song length', 1, 10, 0.5, 4, 'min'], ['r', 'MB per minute', 0.5, 10, 0.1, 1, 'MB/min']],
    o: (p) => [['Songs', Math.floor((p.g * 1000) / (p.m * p.r)), '']], st: (p) => [`song size = ${f(p.m)} × ${f(p.r)} = ${f(p.m * p.r)} MB`, `${p.g * 1000} ÷ ${f(p.m * p.r)} → <b>${Math.floor((p.g * 1000) / (p.m * p.r))} songs</b>`],
    q: (p) => `A ${f(p.g)} GB card stores ${f(p.m)}-minute songs at ${f(p.r)} MB per minute. How many songs fit?`, abs: 0.1, pr: ['Higher audio quality means songs take…', ['more space', 'less space', 'the same'], 0, 'More data per minute.'],
    w: 'Storage ÷ song size.', why: 'Choosing storage and audio quality.',
    u: [U('MP3', 'MP3 compression made music portable.'), U('Streaming', 'Streaming uses data instead of storage.'), U('Radio', 'Community radio stores music libraries.')],
    ex: [['Phone', 'Memory card', '4 GB, 4-minute songs, 1 MB/min.', { g: 4, m: 4, r: 1 }], ['Phone', 'High quality', '16 GB, 4 min, 2.4 MB/min.', { g: 16, m: 4, r: 2.4 }], ['Radio', 'Station library', '64 GB, 5 min, 1.5 MB/min.', { g: 64, m: 5, r: 1.5 }, 'room']] });

  F({ id: 'mbps-to-mbs', s: 'computing', t: 'Computing · Internet', y: 'S1', title: 'Megabits vs megabytes', sc: 'phone',
    f: 'MB/s = Mbps ÷ 8', sum: 'Internet speed is sold in megabits per second (Mbps). Files are measured in megabytes. 8 bits = 1 byte.',
    p: [['s', 'Internet speed', 0.5, 1000, 0.5, 20, 'Mbps'], ['F', 'File size', 1, 10000, 1, 500, 'MB']],
    o: (p) => [['Download time', p.F / (p.s / 8), 's'], ['Speed in MB/s', p.s / 8, 'MB/s']], st: (p) => [`${f(p.s)} Mbps ÷ 8 = ${f(p.s / 8)} MB/s`, `time = ${p.F} ÷ ${f(p.s / 8)} = <b>${f(p.F / (p.s / 8))} s</b>`],
    q: (p) => `How long to download a ${p.F} MB file at ${f(p.s)} Mbps?`, tol: 0.01, pr: ['A 16 Mbps connection downloads…', ['16 MB/s', '2 MB/s', '128 MB/s'], 1, '16 ÷ 8.'],
    w: 'Divide megabits by 8.', why: 'Understanding internet plans and download times.',
    u: [U('Internet plans', 'Providers advertise Mbps, not MB/s.'), U('4G', '4G phones often get 10–50 Mbps.'), U('Fibre', 'Fibre to homes and schools can reach 100+ Mbps.')],
    ex: [['Phone', 'App update', '500 MB at 20 Mbps.', { s: 20, F: 500 }], ['School', 'Lesson video', '1 200 MB at 8 Mbps.', { s: 8, F: 1200 }, 'school'], ['Office', 'Fibre', '4 000 MB at 100 Mbps.', { s: 100, F: 4000 }, 'room']] });

  F({ id: 'air-in-room', s: 'physics', t: 'Matter · Density of air', y: 'S1', title: 'Mass of air in a room', sc: 'room',
    f: 'mass = density × volume (air ≈ 1.2 kg/m³)', sum: 'Air seems weightless, but a classroom holds hundreds of kilograms of it.',
    p: [['L', 'Length', 1, 30, 0.5, 8, 'm'], ['W', 'Width', 1, 30, 0.5, 6, 'm'], ['H', 'Height', 2, 10, 0.1, 3, 'm'], ['rho', 'Air density', 0.9, 1.3, 0.01, 1.0, 'kg/m³']],
    o: (p) => [['Mass of air', p.L * p.W * p.H * p.rho, 'kg'], ['Volume', p.L * p.W * p.H, 'm³']], st: (p) => [`V = ${f(p.L)} × ${f(p.W)} × ${f(p.H)} = ${f(p.L * p.W * p.H)} m³`, `m = ${f(p.rho)} × V = <b>${f(p.L * p.W * p.H * p.rho)} kg</b>`],
    q: (p) => `A classroom is ${f(p.L)} m × ${f(p.W)} m × ${f(p.H)} m. Air density is ${f(p.rho)} kg/m³. What mass of air is inside?`, tol: 0.01, pr: ['Air in Kigali is ___ dense than at sea level.', ['less', 'more', 'equally'], 0, 'High altitude.'],
    w: 'm = ρV.', why: 'Ventilation, weather and flight depend on air mass.',
    u: [U('Ventilation', 'Classrooms need fresh air to replace this mass regularly.'), U('Altitude', 'Kigali’s air (about 1.0 kg/m³) is thinner than at the coast.'), U('Aircraft', 'Planes need longer runways in thin air.')],
    ex: [['School', 'Classroom in Kigali', '8 × 6 × 3 m, 1.0 kg/m³.', { L: 8, W: 6, H: 3, rho: 1.0 }, 'school'], ['Coast', 'Room at sea level', '5 × 4 × 2.5 m, 1.2 kg/m³.', { L: 5, W: 4, H: 2.5, rho: 1.2 }], ['Hall', 'Church hall', '25 × 12 × 6 m, 1.0 kg/m³.', { L: 25, W: 12, H: 6, rho: 1.0 }, 'out']] });

  F({ id: 'balloon-lift', s: 'physics', t: 'Matter · Upthrust in air', y: 'S1', title: 'Lift of a balloon', sc: 'out',
    f: 'lift = (ρ_air − ρ_gas) × V × g', sum: 'A balloon rises if the air it pushes aside weighs more than the gas inside it.',
    p: [['V', 'Balloon volume', 0.005, 3000, 0.005, 0.01, 'm³'], ['g2', 'Gas inside (0 helium, 1 hydrogen, 2 hot air)', 0, 2, 1, 0, '', (q) => ['Helium', 'Hydrogen', 'Hot air'][q]], ['ra', 'Air density', 0.9, 1.3, 0.01, 1.2, 'kg/m³']],
    G: [0.17, 0.09, 0.95],
    o: (p) => { const rg = [0.17, 0.09, 0.95][p.g2]; return [['Lift force', (p.ra - rg) * p.V * 9.8, 'N'], ['Mass it can carry', (p.ra - rg) * p.V, 'kg']]; },
    st: (p) => { const rg = [0.17, 0.09, 0.95][p.g2]; return [`(${f(p.ra)} − ${rg}) × ${f(p.V, 4)} × 9.8`, `= <b>${f((p.ra - rg) * p.V * 9.8, 4)} N</b>`, `can lift ${f((p.ra - rg) * p.V * 1000)} g`]; },
    q: (p) => `A balloon of ${f(p.V, 4)} m³ is filled with gas of density ${[0.17, 0.09, 0.95][p.g2]} kg/m³ in air of ${f(p.ra)} kg/m³. What is the lift force?`, tol: 0.01, abs: 0.0001, pr: ['Hot-air balloons need to be huge because…', ['hot air is only a little lighter than cold air', 'hot air is heavy', 'they carry fuel'], 0, 'Small density difference.'],
    w: 'Lift = Δρ V g.', why: 'Weather balloons, airships and hot-air balloons.',
    u: [U('Weather balloons', 'Meteorologists send instruments up on helium balloons.'), U('Hot-air balloons', 'Tourists fly over the Serengeti in hot-air balloons.'), U('Party balloons', 'A 10 L helium balloon lifts about 10 g.')],
    ex: [['Party', 'Helium balloon', '0.01 m³ helium.', { V: 0.01, g2: 0, ra: 1.2 }], ['Weather', 'Weather balloon', '2 m³ hydrogen.', { V: 2, g2: 1, ra: 1.2 }, 'space'], ['Tourism', 'Hot-air balloon', '2 500 m³ hot air.', { V: 2500, g2: 2, ra: 1.2 }]] });
})();
