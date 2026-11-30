/* CHP formula library III, batch 3: Senior 2. */
(function () {
  'use strict';
  const F = CHP.F, f = CHP.util.fmt;
  const U = (t, d) => [t, d];
  const rad = (d) => (d * Math.PI) / 180, deg = (r) => (r * 180) / Math.PI;

  F({ id: 'vt-area', s: 'physics', t: 'Motion · Velocity–time graphs', y: 'S2', title: 'Distance from a velocity–time graph', sc: 'road',
    f: 'distance = area under the graph = ½ (u + v) t', sum: 'On a velocity–time graph, the area under the line is the distance travelled. For steady acceleration the shape is a trapezium.',
    p: [['u', 'Starting velocity', 0, 40, 0.5, 5, 'm/s'], ['v', 'Final velocity', 0, 40, 0.5, 15, 'm/s'], ['t', 'Time', 1, 120, 1, 10, 's']],
    o: (p) => [['Distance', 0.5 * (p.u + p.v) * p.t, 'm'], ['Acceleration', (p.v - p.u) / p.t, 'm/s²']], st: (p) => [`area = ½ × (${f(p.u)} + ${f(p.v)}) × ${p.t}`, `= <b>${f(0.5 * (p.u + p.v) * p.t)} m</b>`],
    q: (p) => `A bus speeds up steadily from ${f(p.u)} m/s to ${f(p.v)} m/s in ${p.t} s. How far does it travel?`, tol: 0.01, pr: ['The gradient of a velocity–time graph gives…', ['distance', 'acceleration', 'speed'], 1, 'Rise ÷ run = Δv/Δt.'],
    w: 'Distance = area = ½(u + v)t.', why: 'Reading motion from graphs, as in crash investigations and sport analysis.',
    u: [U('Road safety', 'Investigators estimate braking distances from speed records.'), U('Athletics', 'Coaches analyse sprint speed–time graphs.'), U('Trains', 'Drivers plan acceleration between stations.')],
    ex: [['Road', 'Bus leaving a stop', '5 → 15 m/s in 10 s.', { u: 5, v: 15, t: 10 }], ['Sport', 'Sprinter start', '0 → 10 m/s in 4 s.', { u: 0, v: 10, t: 4 }, 'sport'], ['Road', 'Car braking', '20 → 0 m/s in 5 s.', { u: 20, v: 0, t: 5 }]] });

  F({ id: 'magnifying-glass', s: 'physics', t: 'Light · Lenses', y: 'S2', title: 'Magnifying power of a hand lens', sc: 'farm',
    f: 'M = 25 cm ÷ f + 1', sum: 'A convex lens with a short focal length magnifies more. 25 cm is the closest distance a normal eye sees clearly.',
    p: [['fl', 'Focal length', 2, 25, 0.5, 5, 'cm']],
    o: (p) => [['Magnification', 25 / p.fl + 1, '×'], ['Lens power', 100 / p.fl, 'D']], st: (p) => [`M = 25 ÷ ${f(p.fl)} + 1 = <b>${f(25 / p.fl + 1)}×</b>`],
    q: (p) => `A hand lens has a focal length of ${f(p.fl)} cm. What is its magnifying power?`, tol: 0.01, pr: ['A thicker, more curved lens has a ___ focal length.', ['shorter', 'longer', 'same'], 0, 'It bends light more.'],
    w: 'M = 25/f + 1.', why: 'Farmers, jewellers and biologists inspect small things.',
    u: [U('Pest checks', 'Farmers check leaves for tiny insects with a hand lens.'), U('Watch repair', 'Jewellers use 10× loupes.'), U('Biology', 'Students study flowers and insects.')],
    ex: [['Farm', 'Pest inspection', 'f = 5 cm.', { fl: 5 }], ['Market', 'Jeweller’s loupe', 'f = 2.5 cm.', { fl: 2.5 }], ['School', 'Reading lens', 'f = 12.5 cm.', { fl: 12.5 }, 'school']] });

  F({ id: 'light-speed-medium', s: 'physics', t: 'Light · Refraction', y: 'S2', title: 'Speed of light in a material', sc: 'lab',
    f: 'v = c ÷ n', sum: 'Light slows down in water, glass and diamond. The refractive index n tells how many times slower.',
    p: [['n', 'Refractive index', 1, 2.5, 0.01, 1.5, '']],
    o: (p) => [['Speed of light', 3e8 / p.n, 'm/s'], ['As % of speed in vacuum', 100 / p.n, '%']], st: (p) => [`v = 3×10⁸ ÷ ${f(p.n)} = <b>${f(3e8 / p.n)} m/s</b>`],
    q: (p) => `How fast does light travel in a material with refractive index ${f(p.n)}?`, tol: 0.01, pr: ['Light travels slowest in…', ['air', 'water', 'diamond'], 2, 'n = 2.42.'],
    w: 'v = c/n.', why: 'Explains bending of light, fibre optics and lenses.',
    u: [U('Fibre internet', 'Light in glass fibre moves at about 200 000 km/s.'), U('Diamonds', 'Slow light in diamond makes it sparkle.'), U('Lenses', 'All lenses work because light slows in glass.')],
    ex: [['Lab', 'Glass', 'n = 1.5.', { n: 1.5 }], ['Lake', 'Water', 'n = 1.33.', { n: 1.33 }, 'lake'], ['Market', 'Diamond', 'n = 2.42.', { n: 2.42 }]] });

  F({ id: 'mirror-focal', s: 'physics', t: 'Light · Curved mirrors', y: 'S2', title: 'Focal length of a curved mirror', sc: 'road',
    f: 'f = R ÷ 2', sum: 'A curved mirror focuses light at half its radius of curvature.',
    p: [['R', 'Radius of curvature', 2, 400, 1, 40, 'cm']],
    o: (p) => [['Focal length', p.R / 2, 'cm']], st: (p) => [`f = ${p.R} ÷ 2 = <b>${f(p.R / 2)} cm</b>`],
    q: (p) => `A concave mirror has a radius of curvature of ${p.R} cm. What is its focal length?`, tol: 0.01, pr: ['Car side mirrors are convex because they…', ['give a wider view', 'magnify', 'focus sunlight'], 0, 'Wide field of view.'],
    w: 'f = R/2.', why: 'Torches, shaving mirrors, solar cookers and road mirrors.',
    u: [U('Solar cookers', 'Concave reflectors focus sunlight onto a pot.'), U('Road safety mirrors', 'Convex mirrors at bends show a wide view.'), U('Torches', 'A bulb at the focus makes a parallel beam.')],
    ex: [['Kitchen', 'Solar cooker', 'R = 200 cm.', { R: 200 }, 'kitchen'], ['Home', 'Shaving mirror', 'R = 40 cm.', { R: 40 }, 'room'], ['Road', 'Car headlamp', 'R = 10 cm.', { R: 10 }]] });

  F({ id: 'centre-of-mass-2', s: 'physics', t: 'Forces · Centre of mass', y: 'S2', title: 'Balance point of two masses', sc: 'sport',
    f: 'x = (m₂ × d) ÷ (m₁ + m₂)', sum: 'Two masses joined by a light rod balance at a point closer to the heavier one.',
    p: [['m1', 'Mass 1', 1, 100, 1, 40, 'kg'], ['m2', 'Mass 2', 1, 100, 1, 20, 'kg'], ['d', 'Distance between them', 0.5, 10, 0.1, 3, 'm']],
    o: (p) => [['Distance from mass 1', (p.m2 * p.d) / (p.m1 + p.m2), 'm']], st: (p) => [`x = ${p.m2} × ${f(p.d)} ÷ (${p.m1} + ${p.m2})`, `= <b>${f((p.m2 * p.d) / (p.m1 + p.m2))} m</b> from mass 1`],
    q: (p) => `Children of ${p.m1} kg and ${p.m2} kg sit ${f(p.d)} m apart on a plank. How far from the ${p.m1} kg child should the pivot be?`, tol: 0.01, pr: ['The balance point is nearer to…', ['the heavier mass', 'the lighter mass', 'the middle always'], 0, 'Moments balance.'],
    w: 'x = m₂d ÷ (m₁ + m₂).', why: 'Seesaws, loading lorries and balancing loads on bicycles.',
    u: [U('Seesaws', 'A heavier child sits closer to the pivot.'), U('Bicycle loads', 'Balanced loads make bicycles easier to ride.'), U('Cranes', 'Counterweights balance the load.')],
    ex: [['Sport', 'Seesaw', '40 kg and 20 kg, 3 m apart.', { m1: 40, m2: 20, d: 3 }], ['Road', 'Bicycle with sacks', '30 kg and 50 kg, 1.2 m apart.', { m1: 30, m2: 50, d: 1.2 }], ['Factory', 'Crane counterweight', '100 kg and 25 kg, 10 m apart.', { m1: 100, m2: 25, d: 10 }]] });

  F({ id: 'tipping-angle', s: 'physics', t: 'Forces · Stability', y: 'S2', title: 'Angle before an object tips over', sc: 'road',
    f: 'tan θ = (half the base width) ÷ (height of centre of mass)', sum: 'Wide, low objects are stable. An object tips when its centre of mass moves past the edge of its base.',
    p: [['b', 'Base width', 0.2, 3, 0.05, 1.8, 'm'], ['h', 'Height of centre of mass', 0.2, 4, 0.05, 1.2, 'm']],
    o: (p) => [['Tipping angle', deg(Math.atan(p.b / 2 / p.h)), '°']], st: (p) => [`tan θ = ${f(p.b / 2)} ÷ ${f(p.h)} = ${f(p.b / 2 / p.h, 4)}`, `θ = <b>${f(deg(Math.atan(p.b / 2 / p.h)))}°</b>`],
    q: (p) => `A vehicle is ${f(p.b)} m wide with its centre of mass ${f(p.h)} m high. At what tilt angle does it tip over?`, tol: 0.01, pr: ['Loading heavy goods on a lorry roof makes it…', ['less stable', 'more stable', 'no different'], 0, 'Higher centre of mass.'],
    w: 'θ = tan⁻¹(b/2 ÷ h).', why: 'Vehicle safety, furniture design and stacking loads.',
    u: [U('Buses', 'Overloaded roofs make buses tip on bends.'), U('Racing cars', 'They are built low and wide.'), U('Furniture', 'Tall shelves are fixed to walls to stop tipping.')],
    ex: [['Road', 'Minibus', '1.8 m wide, centre 1.2 m high.', { b: 1.8, h: 1.2 }], ['Road', 'Overloaded lorry', '2.4 m wide, centre 2.5 m high.', { b: 2.4, h: 2.5 }], ['Sport', 'Racing car', '1.9 m wide, centre 0.3 m high.', { b: 1.9, h: 0.3 }, 'sport']] });

  F({ id: 'alloy-density', s: 'physics', t: 'Matter · Density of mixtures', y: 'S2', title: 'Density of an alloy', sc: 'factory',
    f: 'ρ = (m₁ + m₂) ÷ (m₁/ρ₁ + m₂/ρ₂)', sum: 'Mixing two metals gives a density between theirs, weighted by how much of each is used.',
    p: [['m1', 'Mass of metal 1', 1, 1000, 1, 600, 'g'], ['r1', 'Density of metal 1', 2, 22, 0.1, 8.9, 'g/cm³'], ['m2', 'Mass of metal 2', 1, 1000, 1, 400, 'g'], ['r2', 'Density of metal 2', 2, 22, 0.1, 7.1, 'g/cm³']],
    o: (p) => [['Alloy density', (p.m1 + p.m2) / (p.m1 / p.r1 + p.m2 / p.r2), 'g/cm³']], st: (p) => [`volume = ${f(p.m1 / p.r1)} + ${f(p.m2 / p.r2)} = ${f(p.m1 / p.r1 + p.m2 / p.r2)} cm³`, `ρ = ${p.m1 + p.m2} ÷ that = <b>${f((p.m1 + p.m2) / (p.m1 / p.r1 + p.m2 / p.r2))} g/cm³</b>`],
    q: (p) => `${p.m1} g of a metal (ρ = ${f(p.r1)}) is melted with ${p.m2} g of another (ρ = ${f(p.r2)}). What is the alloy’s density?`, tol: 0.01, pr: ['Archimedes tested a crown by checking its…', ['density', 'colour', 'temperature'], 0, 'Gold is very dense.'],
    w: 'Total mass ÷ total volume.', why: 'Checking gold purity and designing alloys like brass.',
    u: [U('Brass', 'Copper + zinc makes brass for taps and instruments.'), U('Gold testing', 'Buyers check jewellery density for fake metal.'), U('Archimedes', 'He found a fake crown using density.')],
    ex: [['Factory', 'Brass', '600 g copper (8.9) + 400 g zinc (7.1).', { m1: 600, r1: 8.9, m2: 400, r2: 7.1 }], ['Market', 'Gold ring', '18 g gold (19.3) + 6 g copper (8.9).', { m1: 18, r1: 19.3, m2: 6, r2: 8.9 }], ['Factory', 'Solder', '600 g tin (7.3) + 400 g lead (11.3).', { m1: 600, r1: 7.3, m2: 400, r2: 11.3 }]] });

  F({ id: 'water-of-crystallisation', s: 'chemistry', t: 'Chemical calculations · Hydrates', y: 'S2', title: 'Water of crystallisation', sc: 'lab',
    f: 'x = (mass of water ÷ 18) ÷ (mass of anhydrous salt ÷ M)', sum: 'Heating blue copper sulfate crystals drives off water. Comparing moles of water and salt gives x in CuSO₄·xH₂O.',
    p: [['h', 'Mass of hydrated crystals', 1, 50, 0.01, 5, 'g'], ['a', 'Mass after heating', 0.5, 50, 0.01, 3.2, 'g'], ['M', 'Molar mass of anhydrous salt', 50, 300, 0.5, 159.5, 'g/mol']], ok: (p) => p.a < p.h,
    o: (p) => [['x (moles of water per mole of salt)', (p.h - p.a) / 18 / (p.a / p.M), ''], ['Water lost', p.h - p.a, 'g']], st: (p) => [`water = ${f(p.h)} − ${f(p.a)} = ${f(p.h - p.a)} g → ${f((p.h - p.a) / 18, 4)} mol`, `salt = ${f(p.a)} ÷ ${f(p.M)} = ${f(p.a / p.M, 4)} mol`, `x = <b>${f((p.h - p.a) / 18 / (p.a / p.M))}</b>`],
    q: (p) => `${f(p.h)} g of hydrated crystals leave ${f(p.a)} g of anhydrous salt (M = ${f(p.M)}) after heating. Find x.`, tol: 0.02, pr: ['Blue copper sulfate turns ___ when heated.', ['white', 'red', 'green'], 0, 'Water is removed.'],
    w: 'x = moles of water ÷ moles of salt.', why: 'Identifying salts and checking drying in industry.',
    u: [U('Water test', 'White anhydrous copper sulfate turns blue with water.'), U('Plaster', 'Gypsum loses water to become plaster of Paris.'), U('Drying agents', 'Silica gel sachets absorb water.')],
    ex: [['Lab', 'Copper sulfate', '5.00 g → 3.20 g, M = 159.5.', { h: 5, a: 3.2, M: 159.5 }], ['Lab', 'Magnesium sulfate', '4.93 g → 2.41 g, M = 120.4.', { h: 4.93, a: 2.41, M: 120.4 }], ['Factory', 'Gypsum', '17.2 g → 13.6 g, M = 136.', { h: 17.2, a: 13.6, M: 136 }]] });

  F({ id: 'cooling-crystallisation', s: 'chemistry', t: 'Solutions · Solubility curves', y: 'S2', title: 'Crystals formed on cooling', sc: 'factory',
    f: 'crystals = (S_hot − S_cold) × mass of water ÷ 100', sum: 'Most solids dissolve better when hot. Cooling a saturated solution makes the extra solid come out as crystals.',
    p: [['sh', 'Solubility when hot', 10, 250, 1, 110, 'g/100 g'], ['sc', 'Solubility when cold', 1, 200, 1, 32, 'g/100 g'], ['w', 'Mass of water', 10, 1000, 10, 200, 'g']], ok: (p) => p.sh > p.sc,
    o: (p) => [['Crystals formed', ((p.sh - p.sc) * p.w) / 100, 'g']], st: (p) => [`(${p.sh} − ${p.sc}) × ${p.w} ÷ 100`, `= <b>${f(((p.sh - p.sc) * p.w) / 100)} g</b>`],
    q: (p) => `A saturated solution in ${p.w} g of water cools from solubility ${p.sh} to ${p.sc} g per 100 g. What mass of crystals forms?`, tol: 0.01, pr: ['Cooling a saturated solution makes crystals because…', ['less solid can stay dissolved', 'water freezes', 'salt reacts'], 0, 'Solubility falls.'],
    w: 'Difference in solubility × water ÷ 100.', why: 'Purifying salts, sugar and fertilisers in factories.',
    u: [U('Sugar refining', 'Sugar crystallises from cooled syrup.'), U('Fertilisers', 'Potassium nitrate is purified by crystallisation.'), U('Medicines', 'Drugs are crystallised to make them pure.')],
    ex: [['Factory', 'Potassium nitrate', '110 → 32 g/100 g, 200 g water.', { sh: 110, sc: 32, w: 200 }], ['Factory', 'Sugar syrup', '230 → 180 g/100 g, 500 g water.', { sh: 230, sc: 180, w: 500 }], ['Lab', 'Copper sulfate', '75 → 20 g/100 g, 100 g water.', { sh: 75, sc: 20, w: 100 }]] });

  F({ id: 'angle-at-centre', s: 'computing', t: 'Mathematics · Circle theorems', y: 'S2', title: 'Angle at the centre of a circle', sc: 'school',
    f: 'angle at centre = 2 × angle at circumference', sum: 'An arc makes an angle at the centre that is twice the angle it makes anywhere on the circle.',
    p: [['a', 'Angle at the circumference', 1, 89, 1, 35, '°']],
    o: (p) => [['Angle at the centre', 2 * p.a, '°']], st: (p) => [`2 × ${p.a}° = <b>${2 * p.a}°</b>`],
    q: (p) => `An arc makes an angle of ${p.a}° at the circumference. What angle does it make at the centre?`, abs: 0.1, pr: ['The angle in a semicircle is…', ['45°', '90°', '180°'], 1, 'Centre angle 180° ÷ 2.'],
    w: 'Centre angle = 2 × circumference angle.', why: 'Design of round structures, wheels and stadium seating views.',
    u: [U('Stadium views', 'Seats on the same arc see the goal under the same angle.'), U('Engineering', 'Gear and wheel design use circle geometry.'), U('Surveying', 'Finding positions from angles to landmarks.')],
    ex: [['School', 'Textbook diagram', '35° at the circumference.', { a: 35 }], ['Sport', 'View of a goal', '20° from the stands.', { a: 20 }, 'sport'], ['Maths', 'Nearly a semicircle', '89° at the circumference.', { a: 89 }]] });

  F({ id: 'cylinder-surface', s: 'computing', t: 'Mathematics · Surface area', y: 'S2', title: 'Surface area of a cylinder', sc: 'factory',
    f: 'A = 2πr² + 2πrh', sum: 'A cylinder unrolls into two circles and one rectangle.',
    p: [['r', 'Radius', 0.5, 200, 0.5, 5, 'cm'], ['h', 'Height', 0.5, 400, 0.5, 12, 'cm']],
    o: (p) => [['Total surface area', 2 * Math.PI * p.r * p.r + 2 * Math.PI * p.r * p.h, 'cm²'], ['Curved part only', 2 * Math.PI * p.r * p.h, 'cm²']], st: (p) => [`2π × ${f(p.r)}² = ${f(2 * Math.PI * p.r * p.r)}`, `2π × ${f(p.r)} × ${f(p.h)} = ${f(2 * Math.PI * p.r * p.h)}`, `total = <b>${f(2 * Math.PI * p.r * p.r + 2 * Math.PI * p.r * p.h)} cm²</b>`],
    q: (p) => `How much metal sheet makes a closed can of radius ${f(p.r)} cm and height ${f(p.h)} cm?`, tol: 0.01, pr: ['The label on a can covers…', ['the curved surface', 'the top', 'everything'], 0, '2πrh.'],
    w: '2πr² + 2πrh.', why: 'Making cans, tanks and pipes with the least material.',
    u: [U('Food cans', 'Factories minimise metal per can.'), U('Water tanks', 'Painting and insulating tanks.'), U('Labels', 'Label size is the curved area.')],
    ex: [['Factory', 'Tomato can', 'r = 5 cm, h = 12 cm.', { r: 5, h: 12 }], ['Farm', 'Water tank', 'r = 75 cm, h = 150 cm.', { r: 75, h: 150 }, 'farm'], ['Kitchen', 'Cooking pot', 'r = 15 cm, h = 20 cm.', { r: 15, h: 20 }, 'kitchen']] });

  F({ id: 'cone-surface', s: 'computing', t: 'Mathematics · Surface area', y: 'S2', title: 'Surface area of a cone', sc: 'farm',
    f: 'A = πr² + πr l, where l = √(r² + h²)', sum: 'A cone has a circular base and a curved side; l is the slant height.',
    p: [['r', 'Radius', 0.5, 100, 0.5, 3, 'm'], ['h', 'Height', 0.5, 100, 0.5, 4, 'm']],
    o: (p) => { const l = Math.hypot(p.r, p.h); return [['Curved surface', Math.PI * p.r * l, 'm²'], ['Slant height', l, 'm'], ['Total with base', Math.PI * p.r * p.r + Math.PI * p.r * l, 'm²']]; },
    st: (p) => { const l = Math.hypot(p.r, p.h); return [`l = √(${f(p.r)}² + ${f(p.h)}²) = ${f(l)} m`, `curved = π × ${f(p.r)} × ${f(l)} = <b>${f(Math.PI * p.r * l)} m²</b>`]; },
    q: (p) => `A conical roof has radius ${f(p.r)} m and height ${f(p.h)} m. What area of roofing covers its curved surface?`, tol: 0.01, pr: ['A cone with r = 3 and h = 4 has slant height…', ['5', '7', '12'], 0, '3-4-5.'],
    w: 'πr² + πrl.', why: 'Roofing round huts, making funnels and party hats.',
    u: [U('Round huts', 'Thatch and iron sheets for conical roofs.'), U('Funnels', 'Metal funnels are cones.'), U('Grain heaps', 'Covering a cone-shaped pile with a tarpaulin.')],
    ex: [['Village', 'Hut roof', 'r = 3 m, h = 4 m.', { r: 3, h: 4 }, 'out'], ['Farm', 'Grain heap cover', 'r = 2 m, h = 1.5 m.', { r: 2, h: 1.5 }], ['Party', 'Water tower roof', 'r = 0.5 m, h = 1 m.', { r: 0.5, h: 1 }, 'room']] });

  F({ id: 'volume-scale', s: 'computing', t: 'Mathematics · Similar shapes', y: 'S2', title: 'Volume scale factor', sc: 'factory',
    f: 'volume ratio = (length ratio)³', sum: 'Doubling every length of a shape multiplies its volume by 8.',
    p: [['k', 'Length scale factor', 0.1, 10, 0.1, 2, '×'], ['V', 'Original volume', 1, 10000, 1, 500, 'cm³']],
    o: (p) => [['New volume', p.V * p.k ** 3, 'cm³'], ['Area factor', p.k ** 2, '×']], st: (p) => [`volume factor = ${f(p.k)}³ = ${f(p.k ** 3)}`, `new volume = ${p.V} × ${f(p.k ** 3)} = <b>${f(p.V * p.k ** 3)} cm³</b>`],
    q: (p) => `A bottle holding ${p.V} cm³ is scaled by ${f(p.k)} in every length. How much does the new bottle hold?`, tol: 0.01, pr: ['A model 1/10 the size has volume…', ['1/10', '1/100', '1/1000'], 2, '(1/10)³.'],
    w: 'Volume factor = k³.', why: 'Packaging, models and why big animals have thick legs.',
    u: [U('Packaging', 'A slightly bigger bottle holds a lot more.'), U('Models', 'Model buildings use much less material.'), U('Biology', 'Weight grows as k³ but bone strength as k².')],
    ex: [['Factory', 'Bigger bottle', '500 cm³, scale 2.', { k: 2, V: 500 }], ['School', 'Model house', '10 000 cm³, scale 0.1.', { k: 0.1, V: 10000 }, 'school'], ['Market', 'Jerrycan sizes', '5 000 cm³, scale 1.6.', { k: 1.6, V: 5000 }]] });

  F({ id: 'dice-sum', s: 'computing', t: 'Mathematics · Probability', y: 'S2', title: 'Probability of a total with two dice', sc: 'school',
    f: 'P(total) = number of ways ÷ 36', sum: 'Two dice give 36 equally likely outcomes. A total of 7 can be made in the most ways.',
    p: [['s', 'Target total', 2, 12, 1, 7, '']],
    o: (p) => { const w = 6 - Math.abs(p.s - 7); return [['Probability', w / 36, ''], ['Ways', w, '']]; }, st: (p) => { const w = 6 - Math.abs(p.s - 7); return [`ways to make ${p.s} = ${w}`, `P = ${w} ÷ 36 = <b>${f(w / 36, 4)}</b>`]; },
    q: (p) => `Two fair dice are thrown. What is the probability that the total is ${p.s}?`, tol: 0.01, pr: ['The most likely total with two dice is…', ['6', '7', '12'], 1, '6 ways.'],
    w: 'Ways ÷ 36.', why: 'Games, risk and understanding chance.',
    u: [U('Board games', 'Players expect 7 most often.'), U('Statistics', 'Sums of random values pile up in the middle.'), U('Simulations', 'Computers roll virtual dice to model chance.')],
    ex: [['School', 'Total 7', 'Target 7.', { s: 7 }], ['Game', 'Double six', 'Target 12.', { s: 12 }, 'room'], ['Game', 'Total 9', 'Target 9.', { s: 9 }, 'room']] });

  F({ id: 'hire-purchase', s: 'computing', t: 'Mathematics · Money', y: 'S2', title: 'Hire purchase', sc: 'market',
    f: 'total = deposit + number of payments × instalment ; extra = total − cash price', sum: 'Paying in instalments lets you have something now, but usually costs more than paying cash.',
    p: [['c', 'Cash price', 10000, 2000000, 5000, 300000, 'RWF'], ['d', 'Deposit', 0, 1000000, 5000, 50000, 'RWF'], ['n', 'Monthly payments', 1, 36, 1, 12, ''], ['i', 'Each instalment', 1000, 200000, 1000, 25000, 'RWF']],
    o: (p) => [['Extra cost', p.d + p.n * p.i - p.c, 'RWF'], ['Total paid', p.d + p.n * p.i, 'RWF']], st: (p) => [`total = ${p.d} + ${p.n} × ${p.i} = ${p.d + p.n * p.i} RWF`, `extra = total − ${p.c} = <b>${p.d + p.n * p.i - p.c} RWF</b>`],
    q: (p) => `A phone costs ${p.c} RWF cash, or ${p.d} RWF deposit plus ${p.n} payments of ${p.i} RWF. How much extra does hire purchase cost?`, abs: 0.5, pr: ['Hire purchase usually costs…', ['more than cash', 'less than cash', 'the same'], 0, 'You pay for credit.'],
    w: 'Deposit + instalments − cash price.', why: 'Smart decisions when buying phones, motos or furniture.',
    u: [U('Phones', 'Many phones are sold on instalment plans.'), U('Motos', 'Riders buy motos on credit and pay daily.'), U('Solar kits', 'Pay-as-you-go solar is a form of hire purchase.')],
    ex: [['Shop', 'Smartphone', '300 000 cash; 50 000 + 12 × 25 000.', { c: 300000, d: 50000, n: 12, i: 25000 }, 'phone'], ['Road', 'Moto', '1 500 000 cash; 300 000 + 24 × 60 000.', { c: 1500000, d: 300000, n: 24, i: 60000 }, 'road'], ['Home', 'Solar kit', '250 000 cash; 30 000 + 18 × 15 000.', { c: 250000, d: 30000, n: 18, i: 15000 }, 'night']] });

  F({ id: 'paye-tax', s: 'computing', t: 'Mathematics · Tax', y: 'S2', title: 'Income tax with bands (example)', sc: 'room',
    f: 'tax = Σ (income in each band × band rate)', sum: 'Income tax is often charged in bands: the first part of pay is tax-free and higher parts are taxed at higher rates. These example bands are 0 % to 60 000, 10 % to 100 000, 20 % to 200 000 and 30 % above.',
    p: [['g', 'Monthly gross pay', 0, 2000000, 5000, 250000, 'RWF']],
    o: (p) => { const b = [[60000, 0], [100000, 0.1], [200000, 0.2], [Infinity, 0.3]]; let prev = 0, t = 0; b.forEach(([lim, r]) => { if (p.g > prev) t += (Math.min(p.g, lim) - prev) * r; prev = lim; }); return [['Tax', t, 'RWF'], ['Take-home after tax', p.g - t, 'RWF'], ['Average tax rate', p.g ? (t / p.g) * 100 : 0, '%']]; },
    st: (p) => { const b = [[60000, 0], [100000, 0.1], [200000, 0.2], [Infinity, 0.3]]; let prev = 0, t = 0; const out = []; b.forEach(([lim, r]) => { if (p.g > prev) { const part = Math.min(p.g, lim) - prev; out.push(`${f(part)} × ${r * 100} % = ${f(part * r)}`); t += part * r; } prev = lim; }); out.push(`total tax = <b>${f(t)} RWF</b>`); return out; },
    q: (p) => `Using the example bands, how much tax is due on a monthly pay of ${p.g} RWF?`, tol: 0.01, abs: 1, pr: ['In a band system, a pay rise means…', ['only the extra is taxed at the higher rate', 'all pay is taxed more', 'tax falls'], 0, 'Each band is separate.'],
    w: 'Add the tax from each band.', why: 'Understanding payslips and public finance.',
    u: [U('Payslips', 'Employers deduct income tax before paying salaries.'), U('Public services', 'Taxes pay for schools, clinics and roads.'), U('Fairness', 'Bands mean people with more income pay a larger share.')],
    ex: [['Office', 'Teacher', '250 000 RWF a month.', { g: 250000 }], ['Shop', 'Shop assistant', '90 000 RWF a month.', { g: 90000 }, 'market'], ['Office', 'Engineer', '800 000 RWF a month.', { g: 800000 }]] });

  F({ id: 'depression-angle', s: 'computing', t: 'Mathematics · Trigonometry', y: 'S2', title: 'Angle of depression', sc: 'lake',
    f: 'distance = height ÷ tan(angle of depression)', sum: 'Looking down from a height at something below, the angle of depression and the height give the horizontal distance.',
    p: [['h', 'Height of observer', 1, 500, 1, 40, 'm'], ['a', 'Angle of depression', 1, 89, 1, 25, '°']],
    o: (p) => [['Horizontal distance', p.h / Math.tan(rad(p.a)), 'm'], ['Line-of-sight distance', p.h / Math.sin(rad(p.a)), 'm']], st: (p) => [`d = ${p.h} ÷ tan ${p.a}° = ${p.h} ÷ ${f(Math.tan(rad(p.a)), 4)}`, `= <b>${f(p.h / Math.tan(rad(p.a)))} m</b>`],
    q: (p) => `From a cliff ${p.h} m high, a boat is seen at an angle of depression of ${p.a}°. How far is the boat from the foot of the cliff?`, tol: 0.01, pr: ['The angle of depression equals the angle of…', ['elevation from the other point', 'incidence', 'refraction'], 0, 'Alternate angles.'],
    w: 'd = h ÷ tan θ.', why: 'Lighthouses, rescue, surveying and pilots landing.',
    u: [U('Lake rescue', 'Lookouts estimate how far a boat is.'), U('Pilots', 'Landing approaches use a fixed angle (about 3°).'), U('Surveying', 'Measuring valleys and roads from hilltops.')],
    ex: [['Lake', 'Boat from a cliff', 'Height 40 m, angle 25°.', { h: 40, a: 25 }], ['Town', 'Car from a tower', 'Height 60 m, angle 40°.', { h: 60, a: 40 }, 'out'], ['Sky', 'Plane landing', 'Height 300 m, angle 3°.', { h: 300, a: 3 }, 'space']] });

  F({ id: 'hex-colour', s: 'computing', t: 'Computing · Colour codes', y: 'S2', title: 'Hex colour codes', sc: 'phone',
    f: '#RRGGBB : each pair is a number 0–255 (16 × first digit + second digit)', sum: 'Web colours are written as three hexadecimal pairs for red, green and blue.',
    p: [['r', 'Red', 0, 255, 1, 0, '', (q) => q.toString(16).padStart(2, '0').toUpperCase()], ['g', 'Green', 0, 255, 1, 161, '', (q) => q.toString(16).padStart(2, '0').toUpperCase()], ['b', 'Blue', 0, 255, 1, 222, '', (q) => q.toString(16).padStart(2, '0').toUpperCase()]],
    o: (p) => [['Hex code', '#' + [p.r, p.g, p.b].map((x) => x.toString(16).padStart(2, '0').toUpperCase()).join(''), ''], ['Brightness', (0.299 * p.r + 0.587 * p.g + 0.114 * p.b) / 2.55, '%']], st: (p) => [`red ${p.r} → ${p.r.toString(16).padStart(2, '0').toUpperCase()}, green ${p.g} → ${p.g.toString(16).padStart(2, '0').toUpperCase()}, blue ${p.b} → ${p.b.toString(16).padStart(2, '0').toUpperCase()}`, `<b>#${[p.r, p.g, p.b].map((x) => x.toString(16).padStart(2, '0').toUpperCase()).join('')}</b>`],
    q: (p) => `Red ${p.r}, green ${p.g}, blue ${p.b}. How bright is this colour (perceived brightness, %)?`, qi: 1, tol: 0.01, abs: 0.5, pr: ['#FFFFFF is…', ['black', 'white', 'red'], 1, 'All channels at 255.'],
    w: 'Each pair = 16a + b.', why: 'Designing websites, apps and flags on screens.',
    u: [U('Websites', 'Every web colour is a hex code.'), U('Flags', 'Rwanda’s flag blue is about #00A1DE.'), U('Accessibility', 'Brightness contrast makes text readable.')],
    ex: [['Phone', 'Flag blue', '0, 161, 222.', { r: 0, g: 161, b: 222 }], ['School', 'Pure red', '255, 0, 0.', { r: 255, g: 0, b: 0 }, 'school'], ['Office', 'Grey text', '102, 102, 102.', { r: 102, g: 102, b: 102 }, 'room']] });

  F({ id: 'parity-bit', s: 'computing', t: 'Computing · Error detection', y: 'S2', title: 'Parity bit', sc: 'phone',
    f: 'even parity bit = (number of 1s) mod 2', sum: 'An extra bit makes the count of 1s even. If one bit flips during sending, the receiver notices.',
    p: [['x', 'Data byte (decimal)', 0, 255, 1, 77, '', (q) => q.toString(2).padStart(8, '0')]],
    o: (p) => { const ones = p.x.toString(2).split('').filter((c) => c === '1').length; return [['Parity bit', ones % 2, ''], ['Number of 1s', ones, '']]; },
    st: (p) => { const ones = p.x.toString(2).split('').filter((c) => c === '1').length; return [`${p.x} = ${p.x.toString(2).padStart(8, '0')}₂ has ${ones} ones`, `even parity bit = <b>${ones % 2}</b>`]; },
    q: (p) => `What even-parity bit is added to the byte ${p.x.toString(2).padStart(8, '0')}?`, abs: 0.1, pr: ['A parity bit can detect…', ['one flipped bit', 'any number of errors', 'which bit flipped'], 0, 'Two flips cancel out.'],
    w: 'Count the 1s; make it even.', why: 'Simple error checking in memory and communication.',
    u: [U('Memory chips', 'Some RAM uses parity to detect errors.'), U('Serial links', 'Old modems used parity bits.'), U('Barcodes', 'Check digits work on a similar idea.')],
    ex: [['Computer', 'Letter M', '77 = 01001101.', { x: 77 }], ['Phone', 'Data byte', '200.', { x: 200 }], ['Computer', 'All ones', '255.', { x: 255 }]] });

  F({ id: 'check-digit', s: 'computing', t: 'Computing · Error detection', y: 'S2', title: 'Check digit (weighted sum)', sc: 'market',
    f: 'check = (10 − (Σ digit × weight) mod 10) mod 10, weights 1, 3, 1, 3…', sum: 'Barcodes end with a check digit computed from the other digits, so scanners catch typing or reading mistakes.',
    p: [['n', 'First digits (4-digit code)', 0, 9999, 1, 4720, '', (q) => String(q).padStart(4, '0')]],
    o: (p) => { const d = String(p.n).padStart(4, '0').split('').map(Number), s = d.reduce((a, x, i) => a + x * (i % 2 ? 3 : 1), 0); return [['Check digit', (10 - (s % 10)) % 10, ''], ['Weighted sum', s, '']]; },
    st: (p) => { const d = String(p.n).padStart(4, '0').split('').map(Number), s = d.reduce((a, x, i) => a + x * (i % 2 ? 3 : 1), 0); return [`${d.map((x, i) => x + '×' + (i % 2 ? 3 : 1)).join(' + ')} = ${s}`, `check = (10 − ${s % 10}) mod 10 = <b>${(10 - (s % 10)) % 10}</b>`]; },
    q: (p) => `Using weights 1, 3, 1, 3, find the check digit for the code ${String(p.n).padStart(4, '0')}.`, abs: 0.1, pr: ['A check digit helps to…', ['catch errors', 'encrypt data', 'compress data'], 0, 'Detects mistakes.'],
    w: 'Weighted sum, then up to the next 10.', why: 'Barcodes, ID numbers and bank accounts use check digits.',
    u: [U('Barcodes', 'Every supermarket barcode has a check digit.'), U('Books', 'ISBNs use check digits.'), U('Phones', 'IMEI numbers use the Luhn check digit.')],
    ex: [['Shop', 'Product code', '4720.', { n: 4720 }], ['Library', 'Book code', '9781.', { n: 9781 }, 'school'], ['Phone', 'Device code', '3519.', { n: 3519 }, 'phone']] });

  F({ id: 'aspect-ratio', s: 'computing', t: 'Computing · Screens', y: 'S2', title: 'Screen size from aspect ratio', sc: 'room',
    f: 'width = diagonal × a ÷ √(a² + b²) ; height = diagonal × b ÷ √(a² + b²)', sum: 'Screens are sold by their diagonal. The aspect ratio (like 16 : 9) tells the shape.',
    p: [['d', 'Diagonal', 4, 100, 0.5, 32, 'in'], ['a', 'Ratio width', 1, 21, 1, 16, ''], ['b', 'Ratio height', 1, 12, 1, 9, '']],
    o: (p) => { const k = p.d / Math.hypot(p.a, p.b); return [['Width', k * p.a * 2.54, 'cm'], ['Height', k * p.b * 2.54, 'cm'], ['Area', k * p.a * k * p.b * 6.4516, 'cm²']]; },
    st: (p) => { const k = p.d / Math.hypot(p.a, p.b); return [`√(${p.a}² + ${p.b}²) = ${f(Math.hypot(p.a, p.b))}`, `width = ${f(k * p.a)} in = <b>${f(k * p.a * 2.54)} cm</b>`, `height = ${f(k * p.b * 2.54)} cm`]; },
    q: (p) => `A ${f(p.d)}-inch ${p.a}:${p.b} screen is how wide in cm?`, tol: 0.01, pr: ['A 16:9 TV is ___ than a 4:3 TV with the same diagonal.', ['wider and shorter', 'taller', 'the same'], 0, 'Different shape.'],
    w: 'Use Pythagoras on the ratio.', why: 'Choosing TVs, projectors and phone screens.',
    u: [U('TVs', 'Most TVs are 16:9.'), U('Phones', 'Phones are often 19.5:9 or 20:9.'), U('Projectors', 'Classrooms plan screen size for the room.')],
    ex: [['Home', 'TV', '32 in, 16:9.', { d: 32, a: 16, b: 9 }], ['Phone', 'Phone', '6.5 in, 20:9.', { d: 6.5, a: 20, b: 9 }, 'phone'], ['School', 'Old monitor', '17 in, 4:3.', { d: 17, a: 4, b: 3 }, 'school']] });

  F({ id: 'ascii-code', s: 'computing', t: 'Computing · Text encoding', y: 'S2', title: 'Letters as numbers (ASCII)', sc: 'phone',
    f: 'code = 65 + position in alphabet (A = 0); lowercase = uppercase + 32', sum: 'Computers store letters as numbers. Capital A is 65, B is 66, and lowercase letters are 32 more.',
    p: [['k', 'Letter position (A = 0)', 0, 25, 1, 7, '', (q) => String.fromCharCode(65 + q)], ['lc', 'Lowercase? (0 no, 1 yes)', 0, 1, 1, 0, '']],
    o: (p) => [['Code', 65 + p.k + 32 * p.lc, ''], ['Binary', (65 + p.k + 32 * p.lc).toString(2).padStart(8, '0'), '']], st: (p) => [`${String.fromCharCode(65 + p.k + 32 * p.lc)} = 65 + ${p.k}${p.lc ? ' + 32' : ''} = <b>${65 + p.k + 32 * p.lc}</b>`, `binary ${(65 + p.k + 32 * p.lc).toString(2).padStart(8, '0')}`],
    q: (p) => `What is the ASCII code of the letter ${String.fromCharCode(65 + p.k + 32 * p.lc)}?`, abs: 0.1, pr: ['The ASCII code of a is…', ['65', '97', '1'], 1, '65 + 32.'],
    w: 'A = 65; lowercase adds 32.', why: 'Every message and document is stored as numbers.',
    u: [U('SMS', 'Text messages send letters as codes.'), U('Passwords', 'Passwords are compared as numbers.'), U('Unicode', 'Unicode extends ASCII to every language, including Kinyarwanda accents and emoji.')],
    ex: [['Phone', 'Letter H', 'Position 7, capital.', { k: 7, lc: 0 }], ['Computer', 'Letter r', 'Position 17, lowercase.', { k: 17, lc: 1 }], ['School', 'Letter Z', 'Position 25, capital.', { k: 25, lc: 0 }, 'school']] });

  F({ id: 'spanner-torque', s: 'physics', t: 'Forces · Turning effect', y: 'S2', title: 'Turning a nut with a spanner', sc: 'road',
    f: 'torque = force × length of spanner', sum: 'A longer spanner gives more turning effect for the same push — that is why stuck nuts need long handles.',
    p: [['F', 'Force applied', 10, 800, 5, 200, 'N'], ['L', 'Spanner length', 0.05, 1, 0.01, 0.25, 'm'], ['T', 'Torque needed', 5, 300, 5, 100, 'N m']],
    o: (p) => [['Torque produced', p.F * p.L, 'N m'], ['Force needed', p.T / p.L, 'N']], st: (p) => [`torque = ${p.F} × ${f(p.L)} = <b>${f(p.F * p.L)} N m</b>`, `to reach ${p.T} N m you need ${f(p.T / p.L)} N`],
    q: (p) => `A mechanic pushes with ${p.F} N on a spanner ${f(p.L)} m long. What torque is produced?`, tol: 0.01, pr: ['To loosen a tight wheel nut, use a…', ['longer spanner', 'shorter spanner', 'thinner spanner'], 0, 'More torque.'],
    w: 'Torque = F × d.', why: 'Mechanics, door handles and taps all rely on turning effects.',
    u: [U('Wheel nuts', 'Car wheel nuts need about 100 N m.'), U('Door handles', 'Handles are placed far from hinges.'), U('Bicycles', 'Long pedal cranks give more turning force.')],
    ex: [['Road', 'Moto wheel nut', '200 N on 0.25 m.', { F: 200, L: 0.25, T: 60 }], ['Road', 'Car wheel nut', '250 N on 0.4 m.', { F: 250, L: 0.4, T: 110 }], ['Home', 'Water tap', '20 N on 0.05 m.', { F: 20, L: 0.05, T: 1 }, 'kitchen']] });

  F({ id: 'rail-sound', s: 'physics', t: 'Waves · Speed of sound', y: 'S2', title: 'Sound through steel and air', sc: 'out',
    f: 'time gap = d ÷ v_air − d ÷ v_steel', sum: 'Sound travels about 15 times faster in steel than in air, so a hammer blow on a rail is heard twice.',
    p: [['d', 'Distance', 50, 5000, 10, 1000, 'm'], ['va', 'Speed in air', 330, 350, 1, 340, 'm/s'], ['vs', 'Speed in steel', 4000, 6000, 50, 5100, 'm/s']],
    o: (p) => [['Time gap', p.d / p.va - p.d / p.vs, 's'], ['Time through steel', p.d / p.vs, 's']], st: (p) => [`air: ${p.d} ÷ ${p.va} = ${f(p.d / p.va)} s`, `steel: ${p.d} ÷ ${p.vs} = ${f(p.d / p.vs)} s`, `gap = <b>${f(p.d / p.va - p.d / p.vs)} s</b>`],
    q: (p) => `A rail is struck ${p.d} m away. Sound travels at ${p.va} m/s in air and ${p.vs} m/s in steel. What is the time gap between the two sounds?`, tol: 0.01, pr: ['Sound travels fastest in…', ['air', 'water', 'steel'], 2, 'Solids carry sound fastest.'],
    w: 'Gap = d/v_air − d/v_steel.', why: 'Shows sound needs a medium and travels differently in each.',
    u: [U('Railways', 'People once listened to rails for approaching trains (dangerous!).'), U('Pipe leaks', 'Engineers detect leaks by listening through pipes.'), U('Earthquakes', 'Different waves arrive at different times.')],
    ex: [['Out', 'Long rail', '1 000 m.', { d: 1000, va: 340, vs: 5100 }], ['Factory', 'Metal pipe', '200 m.', { d: 200, va: 340, vs: 5000 }, 'factory'], ['Out', 'Fence wire', '100 m.', { d: 100, va: 340, vs: 5100 }]] });

  F({ id: 'apparent-depth', s: 'physics', t: 'Light · Refraction', y: 'S2', title: 'Apparent depth', sc: 'lake',
    f: 'apparent depth = real depth ÷ n', sum: 'Water bends light, so pools and rivers look shallower than they really are — a danger for swimmers.',
    p: [['d', 'Real depth', 0.1, 10, 0.05, 2, 'm'], ['n', 'Refractive index', 1.1, 2.5, 0.01, 1.33, '']],
    o: (p) => [['Apparent depth', p.d / p.n, 'm'], ['Looks shallower by', p.d - p.d / p.n, 'm']], st: (p) => [`${f(p.d)} ÷ ${f(p.n)} = <b>${f(p.d / p.n)} m</b>`],
    q: (p) => `A river is ${f(p.d)} m deep (n = ${f(p.n)}). How deep does it appear when looking straight down?`, tol: 0.01, pr: ['A pool 2 m deep looks about…', ['1.5 m deep', '2.7 m deep', '2 m deep'], 0, '2 ÷ 1.33.'],
    w: 'Apparent = real ÷ n.', why: 'Water safety and fishing.',
    u: [U('Swimming safety', 'Water is deeper than it looks — never jump in without checking.'), U('Fishing', 'Fish are deeper than they appear; spear fishers aim below.'), U('Glass blocks', 'Letters under glass look raised.')],
    ex: [['Lake', 'Lake shore', '2 m deep water.', { d: 2, n: 1.33 }], ['Pool', 'Swimming pool', '3 m deep.', { d: 3, n: 1.33 }, 'sport'], ['Lab', 'Glass block', '0.1 m of glass, n = 1.5.', { d: 0.1, n: 1.5 }]] });

  F({ id: 'electron-count', s: 'physics', t: 'Electricity · Charge', y: 'S2', title: 'Number of electrons in a charge', sc: 'lab',
    f: 'n = Q ÷ e (e = 1.6 × 10⁻¹⁹ C)', sum: 'Electric charge comes in tiny packets: each electron carries 1.6 × 10⁻¹⁹ coulombs.',
    p: [['I', 'Current', 0.001, 20, 0.001, 0.5, 'A'], ['t', 'Time', 1, 3600, 1, 60, 's']],
    o: (p) => [['Electrons', (p.I * p.t) / 1.6e-19, ''], ['Charge', p.I * p.t, 'C']], st: (p) => [`Q = ${f(p.I, 4)} × ${p.t} = ${f(p.I * p.t)} C`, `n = Q ÷ 1.6×10⁻¹⁹ = <b>${((p.I * p.t) / 1.6e-19).toExponential(3)}</b>`],
    q: (p) => `A current of ${f(p.I, 4)} A flows for ${p.t} s. How many electrons pass?`, tol: 0.01, pr: ['1 coulomb is about…', ['6 electrons', '6 × 10¹⁸ electrons', '1 electron'], 1, '1 ÷ 1.6×10⁻¹⁹.'],
    w: 'n = It ÷ e.', why: 'Shows how enormous numbers of electrons make a current.',
    u: [U('Phone charging', 'Charging moves about 10²² electrons.'), U('Lightning', 'A strike moves around 30 C of charge.'), U('Electron beams', 'Old TVs fired controlled numbers of electrons.')],
    ex: [['Lab', 'Small bulb', '0.5 A for 60 s.', { I: 0.5, t: 60 }], ['Phone', 'Phone charging', '2 A for 3 600 s.', { I: 2, t: 3600 }, 'phone'], ['Lab', 'LED', '0.02 A for 10 s.', { I: 0.02, t: 10 }]] });

  F({ id: 'meter-reading', s: 'physics', t: 'Electricity · Energy bills', y: 'S2', title: 'Electricity used from meter readings', sc: 'room',
    f: 'units used = new reading − old reading ; cost = units × price per kWh', sum: 'Electricity meters count kilowatt-hours. Subtract readings to find how much was used.',
    p: [['o', 'Old reading', 0, 99999, 1, 4521, 'kWh'], ['n', 'New reading', 0, 99999, 1, 4613, 'kWh'], ['c', 'Price per kWh', 50, 400, 1, 182, 'RWF']], ok: (p) => p.n >= p.o,
    o: (p) => [['Units used', p.n - p.o, 'kWh'], ['Cost', (p.n - p.o) * p.c, 'RWF']], st: (p) => [`${p.n} − ${p.o} = <b>${p.n - p.o} kWh</b>`, `cost = ${p.n - p.o} × ${p.c} = ${(p.n - p.o) * p.c} RWF`],
    q: (p) => `A meter read ${p.o} kWh last month and ${p.n} kWh now. How many units were used?`, abs: 0.5, pr: ['1 kWh is the energy used by…', ['a 1 000 W heater for 1 hour', 'a 1 W bulb for 1 hour', 'a phone charge'], 0, '1 kW × 1 h.'],
    w: 'New − old.', why: 'Checking bills and saving energy.',
    u: [U('Cash power', 'Prepaid meters count down kWh bought as tokens.'), U('Saving energy', 'Comparing monthly use shows if savings work.'), U('Businesses', 'Shops track electricity costs.')],
    ex: [['Home', 'Family home', '4 521 → 4 613 kWh at 182 RWF.', { o: 4521, n: 4613, c: 182 }], ['Shop', 'Hair salon', '12 300 → 12 650 kWh at 255 RWF.', { o: 12300, n: 12650, c: 255 }, 'market'], ['School', 'School office', '800 → 1 050 kWh at 220 RWF.', { o: 800, n: 1050, c: 220 }, 'school']] });

  F({ id: 'atom-scale', s: 'chemistry', t: 'Atomic structure · Size', y: 'S2', title: 'How many atoms fit across?', sc: 'lab',
    f: 'number of atoms = length ÷ atom diameter', sum: 'Atoms are about 0.1–0.3 nanometres across. Millions fit across the width of a hair.',
    p: [['L', 'Length', 0.001, 10, 0.001, 1, 'mm'], ['d', 'Atom diameter', 0.05, 0.6, 0.01, 0.25, 'nm']],
    o: (p) => [['Atoms across', (p.L * 1e6) / p.d, '']], st: (p) => [`${f(p.L, 4)} mm = ${f(p.L * 1e6)} nm`, `÷ ${f(p.d)} nm = <b>${f((p.L * 1e6) / p.d)}</b> atoms`],
    q: (p) => `How many atoms of diameter ${f(p.d)} nm fit across ${f(p.L, 4)} mm?`, tol: 0.01, pr: ['A human hair is about ___ atoms wide.', ['a few hundred', 'about 300 000', 'about 10'], 1, '0.08 mm ÷ 0.25 nm.'],
    w: 'Length ÷ diameter.', why: 'Shows how tiny atoms are — key to nanotechnology.',
    u: [U('Nanotechnology', 'Chips have features only a few dozen atoms wide.'), U('Microscopes', 'Special microscopes can see single atoms.'), U('Gold leaf', 'Gold can be beaten to a few hundred atoms thick.')],
    ex: [['Lab', 'One millimetre', '1 mm, 0.25 nm atoms.', { L: 1, d: 0.25 }], ['School', 'Width of a hair', '0.08 mm, 0.25 nm.', { L: 0.08, d: 0.25 }, 'school'], ['Phone', 'Tiny chip track', '0.001 mm wide, 0.2 nm atoms.', { L: 0.001, d: 0.2 }, 'phone']] });

  F({ id: 'rate-doubling', s: 'chemistry', t: 'Kinetics · Temperature', y: 'S2', title: 'Rate doubles every 10 °C', sc: 'kitchen',
    f: 'new rate = old rate × 2^(ΔT ÷ 10)', sum: 'A rough rule: many reactions go about twice as fast for every 10 °C rise. That is why food spoils faster when warm.',
    p: [['r', 'Rate at start', 0.1, 100, 0.1, 1, 'units/min'], ['dT', 'Temperature rise', -30, 60, 1, 20, '°C']],
    o: (p) => [['New rate', p.r * 2 ** (p.dT / 10), 'units/min'], ['Times faster', 2 ** (p.dT / 10), '×']], st: (p) => [`factor = 2^(${p.dT} ÷ 10) = ${f(2 ** (p.dT / 10))}`, `new rate = <b>${f(p.r * 2 ** (p.dT / 10))}</b>`],
    q: (p) => `A reaction runs at ${f(p.r)} units/min. Using the doubling rule, what is the rate after a ${p.dT} °C change?`, tol: 0.01, pr: ['Fridges keep food fresh because cooling…', ['slows reactions', 'kills all germs', 'adds oxygen'], 0, 'Lower rate of spoilage.'],
    w: 'Rate × 2^(ΔT/10).', why: 'Food storage, cooking and medicine storage.',
    u: [U('Fridges', 'At 4 °C milk spoils about 4–8 times slower than at room temperature.'), U('Cooking', 'Hotter oil cooks food faster.'), U('Medicines', 'Vaccines are kept cold to slow breakdown.')],
    ex: [['Kitchen', 'Milk left out', 'Warmer by 20 °C.', { r: 1, dT: 20 }], ['Clinic', 'Vaccine fridge', 'Cooler by 20 °C.', { r: 1, dT: -20 }, 'clinic'], ['Kitchen', 'Frying', 'Hotter by 40 °C.', { r: 2, dT: 40 }]] });

  F({ id: 'section-speed', s: 'physics', t: 'Motion · Average speed', y: 'S2', title: 'Average speed between two cameras', sc: 'road',
    f: 'average speed = distance between cameras ÷ time taken', sum: 'Two cameras record when a vehicle passes. Distance ÷ time shows its average speed — slowing at one camera does not help.',
    p: [['d', 'Distance between cameras', 0.5, 50, 0.1, 5, 'km'], ['t', 'Time between cameras', 30, 3600, 5, 300, 's'], ['lim', 'Speed limit', 20, 120, 5, 60, 'km/h']],
    o: (p) => [['Average speed', p.d / (p.t / 3600), 'km/h'], ['Over the limit by', Math.max(0, p.d / (p.t / 3600) - p.lim), 'km/h']], st: (p) => [`${f(p.d)} km ÷ ${f(p.t / 3600, 4)} h = <b>${f(p.d / (p.t / 3600))} km/h</b>`, p.d / (p.t / 3600) > p.lim ? '!Above the limit.' : '!Within the limit.'],
    q: (p) => `Two cameras ${f(p.d)} km apart record a car taking ${p.t} s. What is its average speed in km/h?`, tol: 0.01, pr: ['5 km in 5 minutes is…', ['60 km/h', '25 km/h', '100 km/h'], 0, '5 ÷ (1/12).'],
    w: 'd ÷ t (in hours).', why: 'Road safety enforcement.',
    u: [U('Speed cameras', 'Cameras on highways enforce limits.'), U('Speed governors', 'Buses in Rwanda have devices limiting speed.'), U('School zones', 'Lower limits protect children.')],
    ex: [['Road', 'Highway section', '5 km in 300 s, limit 60.', { d: 5, t: 300, lim: 60 }], ['School zone', 'Near a school', '0.5 km in 45 s, limit 40.', { d: 0.5, t: 45, lim: 40 }, 'school'], ['Road', 'Long section', '20 km in 900 s, limit 80.', { d: 20, t: 900, lim: 80 }]] });

  F({ id: 'skid-speed', s: 'physics', t: 'Motion · Road safety', y: 'S2', title: 'Speed from skid marks', sc: 'road',
    f: 'v = √(2 μ g d)', sum: 'Police estimate how fast a car was going from the length of its skid marks and the road’s grip.',
    p: [['d', 'Skid length', 1, 100, 0.5, 20, 'm'], ['mu', 'Road grip μ', 0.2, 1, 0.05, 0.7, '']],
    o: (p) => [['Speed before skidding', Math.sqrt(2 * p.mu * 9.8 * p.d) * 3.6, 'km/h'], ['In m/s', Math.sqrt(2 * p.mu * 9.8 * p.d), 'm/s']], st: (p) => [`v = √(2 × ${f(p.mu)} × 9.8 × ${f(p.d)}) = ${f(Math.sqrt(2 * p.mu * 9.8 * p.d))} m/s`, `= <b>${f(Math.sqrt(2 * p.mu * 9.8 * p.d) * 3.6)} km/h</b>`],
    q: (p) => `A car leaves skid marks ${f(p.d)} m long on a road with μ = ${f(p.mu)}. How fast was it going (km/h)?`, tol: 0.01, pr: ['Skid marks four times longer mean the speed was…', ['4×', '2×', '16×'], 1, 'v ∝ √d.'],
    w: 'v = √(2μgd).', why: 'Accident investigation and road safety education.',
    u: [U('Accident investigation', 'Police reconstruct crashes from skid marks.'), U('Wet roads', 'Lower grip means longer skids for the same speed.'), U('ABS brakes', 'Anti-lock brakes prevent skidding to keep steering.')],
    ex: [['Road', 'Dry tarmac', '20 m skid, μ = 0.7.', { d: 20, mu: 0.7 }], ['Road', 'Wet road', '20 m skid, μ = 0.4.', { d: 20, mu: 0.4 }], ['Road', 'Long skid', '45 m skid, μ = 0.7.', { d: 45, mu: 0.7 }]] });

  F({ id: 'polygon-diagonals', s: 'computing', t: 'Mathematics · Polygons', y: 'S2', title: 'Diagonals of a polygon', sc: 'school',
    f: 'diagonals = n(n − 3) ÷ 2', sum: 'From each corner you can draw a diagonal to every corner except itself and its two neighbours.',
    p: [['n', 'Number of sides', 3, 30, 1, 6, '']],
    o: (p) => [['Diagonals', (p.n * (p.n - 3)) / 2, '']], st: (p) => [`${p.n} × (${p.n} − 3) ÷ 2 = <b>${(p.n * (p.n - 3)) / 2}</b>`],
    q: (p) => `How many diagonals does a polygon with ${p.n} sides have?`, abs: 0.1, pr: ['A pentagon has ___ diagonals.', ['5', '10', '2'], 0, '5 × 2 ÷ 2.'],
    w: 'n(n − 3)/2.', why: 'Counting connections in networks and structures.',
    u: [U('Roof trusses', 'Diagonal braces make frames rigid.'), U('Networks', 'Counting links between points.'), U('Art', 'Star patterns are drawn from diagonals.')],
    ex: [['School', 'Hexagon', '6 sides.', { n: 6 }], ['Building', 'Octagon frame', '8 sides.', { n: 8 }, 'out'], ['Art', 'Decagon star', '10 sides.', { n: 10 }]] });

  F({ id: 'handshakes', s: 'computing', t: 'Mathematics · Counting', y: 'S2', title: 'The handshake problem', sc: 'school',
    f: 'handshakes = n(n − 1) ÷ 2', sum: 'If everyone shakes hands with everyone else once, each pair is counted once.',
    p: [['n', 'Number of people', 2, 200, 1, 10, '']],
    o: (p) => [['Handshakes', (p.n * (p.n - 1)) / 2, '']], st: (p) => [`${p.n} × ${p.n - 1} ÷ 2 = <b>${(p.n * (p.n - 1)) / 2}</b>`],
    q: (p) => `At a meeting of ${p.n} people, everyone shakes hands once with everyone else. How many handshakes?`, abs: 0.1, pr: ['4 people shake hands: total…', ['4', '6', '12'], 1, '4 × 3 ÷ 2.'],
    w: 'n(n − 1)/2.', why: 'Counting pairs in tournaments, networks and phone lines.',
    u: [U('Football leagues', 'Each pair of teams plays: n(n − 1)/2 matches per round.'), U('Networks', 'Linking every computer to every other needs n(n − 1)/2 cables.'), U('Social networks', 'Possible friendships in a group.')],
    ex: [['School', 'Class meeting', '10 people.', { n: 10 }], ['Sport', 'League matches', '16 teams.', { n: 16 }, 'sport'], ['Office', 'Network links', '25 computers.', { n: 25 }, 'room']] });

  F({ id: 'carbon-footprint', s: 'physics', t: 'Environment · Emissions', y: 'S2', title: 'Carbon dioxide from travel', sc: 'road',
    f: 'CO₂ (kg) = distance × grams per km ÷ 1 000 ÷ passengers', sum: 'Vehicles release CO₂ for each kilometre. Sharing a ride divides the emissions between passengers.',
    p: [['d', 'Distance', 1, 2000, 1, 50, 'km'], ['g', 'CO₂ per km', 0, 300, 5, 180, 'g/km'], ['n', 'Passengers', 1, 60, 1, 1, '']],
    o: (p) => [['CO₂ per person', (p.d * p.g) / 1000 / p.n, 'kg'], ['Total CO₂', (p.d * p.g) / 1000, 'kg']], st: (p) => [`total = ${p.d} × ${p.g} ÷ 1 000 = ${f((p.d * p.g) / 1000)} kg`, `per person = ÷ ${p.n} = <b>${f((p.d * p.g) / 1000 / p.n)} kg</b>`],
    q: (p) => `A ${p.d} km trip in a vehicle emitting ${p.g} g/km is shared by ${p.n} passengers. How much CO₂ per person?`, tol: 0.01, pr: ['Which trip has the lowest CO₂ per person?', ['full bus', 'car alone', 'plane'], 0, 'Shared by many.'],
    w: 'd × g ÷ 1 000 ÷ passengers.', why: 'Understanding climate change and choosing greener transport.',
    u: [U('Public transport', 'A full bus emits far less per person than cars.'), U('E-motos', 'Electric motos in Kigali cut fuel use and emissions.'), U('Car-free days', 'Kigali’s car-free days promote walking and cycling.')],
    ex: [['Road', 'Car alone', '50 km, 180 g/km, 1 person.', { d: 50, g: 180, n: 1 }], ['Road', 'Full minibus', '50 km, 300 g/km, 30 people.', { d: 50, g: 300, n: 30 }], ['Road', 'Moto', '50 km, 60 g/km, 1 person.', { d: 50, g: 60, n: 1 }]] });

  F({ id: 'water-hardness', s: 'chemistry', t: 'Water · Hardness', y: 'S2', title: 'Water hardness', sc: 'kitchen',
    f: 'hardness (mg/L as CaCO₃) = moles of Ca²⁺ per litre × 100 000', sum: 'Hard water contains dissolved calcium and magnesium. It wastes soap and leaves scale in kettles.',
    p: [['c', 'Calcium ions', 0.0001, 0.01, 0.0001, 0.002, 'mol/L']],
    o: (p) => { const h = p.c * 100000; return [['Hardness', h, 'mg/L CaCO₃'], ['Class', h < 60 ? 'soft' : h < 120 ? 'moderately hard' : h < 180 ? 'hard' : 'very hard', '']]; },
    st: (p) => [`${f(p.c, 4)} mol/L × 100 g/mol × 1 000 = <b>${f(p.c * 100000)} mg/L</b>`],
    q: (p) => `Water contains ${f(p.c, 4)} mol/L of calcium ions. What is its hardness in mg/L as CaCO₃?`, tol: 0.01, pr: ['Hard water makes soap…', ['lather poorly', 'lather more', 'dissolve faster'], 0, 'Scum forms.'],
    w: 'Moles × 100 × 1 000.', why: 'Kettle scale, soap use and water treatment.',
    u: [U('Kettles', 'Scale builds up and wastes energy.'), U('Laundry', 'More soap is needed in hard water.'), U('Water treatment', 'Water companies test hardness.')],
    ex: [['Kitchen', 'Tap water', '0.002 mol/L.', { c: 0.002 }], ['Hills', 'Spring water', '0.0005 mol/L.', { c: 0.0005 }, 'out'], ['Factory', 'Borehole water', '0.004 mol/L.', { c: 0.004 }, 'factory']] });
})();
