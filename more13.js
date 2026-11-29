/* CHP formula library III, batch 1: Primary 6 everyday maths and science. */
(function () {
  'use strict';
  const F = CHP.F, f = CHP.util.fmt, M = (x) => CHP.util.money ? CHP.util.money(x) : f(x);
  const U = (t, d) => [t, d];

  F({ id: 'regular-perimeter', s: 'computing', t: 'Mathematics · Perimeter', y: 'P6', title: 'Perimeter of a regular shape', sc: 'farm',
    f: 'P = n × s', sum: 'A regular shape has equal sides. Multiply the number of sides by the length of one side.',
    p: [['n', 'Number of sides', 3, 12, 1, 6, ''], ['s', 'Length of one side', 0.5, 100, 0.5, 4, 'm']],
    o: (p) => [['Perimeter', p.n * p.s, 'm']], st: (p) => [`P = ${p.n} × ${f(p.s)} = <b>${f(p.n * p.s)} m</b>`],
    q: (p) => `A regular shape has ${p.n} sides, each ${f(p.s)} m long. What is its perimeter?`, abs: 0.01, pr: ['A square with 5 m sides has perimeter…', ['10 m', '20 m', '25 m'], 1, '4 × 5.'],
    w: 'Sides × length.', why: 'Fencing, borders and frames need the distance around a shape.',
    u: [U('Fencing', 'Farmers buy wire for the distance around a plot.'), U('Football pitch', 'Groundsmen paint lines around the pitch.'), U('Hexagon tiles', 'Paving blocks often have six equal sides.')],
    ex: [['Farm', 'Hexagonal goat pen', '6 sides of 4 m.', { n: 6, s: 4 }], ['School', 'Square garden', '4 sides of 12 m.', { n: 4, s: 12 }, 'school'], ['Market', 'Triangular sign', '3 sides of 1.5 m.', { n: 3, s: 1.5 }, 'market']] });

  F({ id: 'total-cost-delivery', s: 'computing', t: 'Mathematics · Money', y: 'P6', title: 'Total cost with delivery', sc: 'market',
    f: 'total = quantity × price + delivery', sum: 'Multiply how many items by the price of one, then add any delivery or transport cost.',
    p: [['q', 'Quantity', 1, 200, 1, 12, ''], ['p', 'Price of one', 50, 20000, 50, 800, 'RWF'], ['d', 'Delivery fee', 0, 10000, 100, 1000, 'RWF']],
    o: (p) => [['Total cost', p.q * p.p + p.d, 'RWF']], st: (p) => [`${p.q} × ${p.p} = ${p.q * p.p} RWF`, `+ ${p.d} delivery = <b>${p.q * p.p + p.d} RWF</b>`],
    q: (p) => `${p.q} exercise books cost ${p.p} RWF each, with ${p.d} RWF delivery. What is the total?`, abs: 0.5, pr: ['10 items at 500 RWF + 1 000 delivery =', ['5 500', '6 000', '1 500'], 1, '5 000 + 1 000.'],
    w: 'Items × price, plus delivery.', why: 'Planning shopping and comparing shops.',
    u: [U('Online shopping', 'Delivery can make a cheap item expensive.'), U('School supplies', 'Parents budget for books and transport.'), U('Small shops', 'Shopkeepers add transport to their costs.')],
    ex: [['Market', 'Exercise books', '12 books at 800 RWF, 1 000 delivery.', { q: 12, p: 800, d: 1000 }], ['Farm', 'Seed bags', '5 bags at 6 000 RWF, 3 000 transport.', { q: 5, p: 6000, d: 3000 }, 'farm'], ['Phone', 'Online order', '2 items at 9 500 RWF, 2 000 delivery.', { q: 2, p: 9500, d: 2000 }, 'phone']] });

  F({ id: 'change-money', s: 'computing', t: 'Mathematics · Money', y: 'P6', title: 'Change from a payment', sc: 'market',
    f: 'change = amount paid − total cost', sum: 'Subtract what you owe from what you pay to find the change.',
    p: [['pay', 'Amount paid', 500, 50000, 500, 5000, 'RWF'], ['c', 'Total cost', 50, 50000, 50, 3650, 'RWF']], ok: (p) => p.pay >= p.c,
    o: (p) => [['Change', p.pay - p.c, 'RWF']], st: (p) => [`${p.pay} − ${p.c} = <b>${p.pay - p.c} RWF</b>`],
    q: (p) => `You pay ${p.pay} RWF for shopping that costs ${p.c} RWF. How much change do you get?`, abs: 0.5, pr: ['Pay 2 000 for 1 350 → change', ['650', '750', '1 350'], 0, '2 000 − 1 350.'],
    w: 'Paid − cost.', why: 'Checking change protects your money.',
    u: [U('Markets', 'Count change before leaving the stall.'), U('Shopkeepers', 'Give correct change to keep customers.'), U('Mobile money', 'Agents calculate change from cash given.')],
    ex: [['Market', 'Vegetables', 'Pay 5 000 RWF for 3 650 RWF.', { pay: 5000, c: 3650 }], ['Shop', 'Soap and sugar', 'Pay 10 000 for 7 300.', { pay: 10000, c: 7300 }, 'kitchen'], ['Bus', 'Bus fare', 'Pay 1 000 for 350.', { pay: 1000, c: 350 }, 'road']] });

  F({ id: 'cups-from-litres', s: 'computing', t: 'Mathematics · Capacity', y: 'P6', title: 'How many cups from a container?', sc: 'kitchen',
    f: 'cups = litres × 1 000 ÷ cup size (mL)', sum: 'Change litres into millilitres, then divide by the size of one cup.',
    p: [['L', 'Litres in the container', 0.5, 50, 0.5, 5, 'L'], ['c', 'Cup size', 100, 500, 10, 250, 'mL']],
    o: (p) => [['Cups', Math.floor((p.L * 1000) / p.c), ''], ['Left over', (p.L * 1000) % p.c, 'mL']], st: (p) => [`${f(p.L)} L = ${p.L * 1000} mL`, `${p.L * 1000} ÷ ${p.c} = ${f((p.L * 1000) / p.c)} → <b>${Math.floor((p.L * 1000) / p.c)} full cups</b>`],
    q: (p) => `How many full ${p.c} mL cups can you pour from ${f(p.L)} L of juice?`, abs: 0.1, pr: ['2 L fills how many 250 mL cups?', ['4', '8', '10'], 1, '2 000 ÷ 250.'],
    w: 'mL ÷ cup size.', why: 'Planning drinks for parties, schools and clinics.',
    u: [U('School milk', 'Schools plan how many cups each tank serves.'), U('Parties', 'Hosts estimate juice for guests.'), U('ORS', 'Health workers mix and share oral rehydration solution by the cup.')],
    ex: [['Kitchen', 'Juice jug', '5 L into 250 mL cups.', { L: 5, c: 250 }], ['School', 'Milk can', '20 L into 200 mL cups.', { L: 20, c: 200 }, 'school'], ['Clinic', 'Water for patients', '10 L into 300 mL cups.', { L: 10, c: 300 }, 'clinic']] });

  F({ id: 'age-in-days', s: 'computing', t: 'Mathematics · Time', y: 'P6', title: 'Your age in days', sc: 'school',
    f: 'days ≈ years × 365 + months × 30 + days', sum: 'Turn years and months into days to see how many days you have lived.',
    p: [['y', 'Years', 0, 100, 1, 11, ''], ['m', 'Extra months', 0, 11, 1, 4, ''], ['d', 'Extra days', 0, 30, 1, 10, '']],
    o: (p) => [['Days lived (about)', p.y * 365 + p.m * 30 + p.d, 'days'], ['Hours (about)', (p.y * 365 + p.m * 30 + p.d) * 24, 'h']], st: (p) => [`${p.y} × 365 = ${p.y * 365}`, `${p.m} × 30 = ${p.m * 30}`, `total = <b>${p.y * 365 + p.m * 30 + p.d} days</b>`],
    q: (p) => `About how many days old is someone who is ${p.y} years, ${p.m} months and ${p.d} days old?`, abs: 0.5, pr: ['10 years is about…', ['365 days', '3 650 days', '36 500 days'], 1, '10 × 365.'],
    w: 'Years × 365 + months × 30 + days.', why: 'Practises time units and big multiplication.',
    u: [U('Birthdays', 'Some families celebrate a child’s 10 000th day (about 27 years).'), U('Clinics', 'Baby ages are recorded in days and weeks.'), U('Calendars', 'Leap years add an extra day every 4 years.')],
    ex: [['School', 'A P6 pupil', '11 years, 4 months, 10 days.', { y: 11, m: 4, d: 10 }], ['Clinic', 'A baby', '0 years, 6 months, 5 days.', { y: 0, m: 6, d: 5 }, 'clinic'], ['Home', 'Grandmother', '70 years, 2 months, 0 days.', { y: 70, m: 2, d: 0 }, 'room']] });

  F({ id: 'step-distance', s: 'physics', t: 'Measurement · Pacing', y: 'P6', title: 'Distance from steps', sc: 'out',
    f: 'distance = steps × step length', sum: 'Measure your step length once, then count steps to measure any distance — no tape needed.',
    p: [['n', 'Number of steps', 10, 20000, 10, 1200, ''], ['s', 'Step length', 0.3, 1, 0.01, 0.6, 'm']],
    o: (p) => [['Distance', p.n * p.s, 'm'], ['In km', (p.n * p.s) / 1000, 'km']], st: (p) => [`${p.n} × ${f(p.s)} = <b>${f(p.n * p.s)} m</b>`],
    q: (p) => `A pupil with a ${f(p.s)} m step walks ${p.n} steps to school. How far is it?`, tol: 0.01, pr: ['1 000 steps of 0.7 m =', ['70 m', '700 m', '7 000 m'], 1, '1 000 × 0.7.'],
    w: 'Steps × step length.', why: 'Measuring land and distances without equipment.',
    u: [U('Land measuring', 'Farmers pace out plots.'), U('Fitness trackers', 'Phones count steps and estimate distance.'), U('Explorers', 'Roman soldiers measured roads by pacing.')],
    ex: [['Road', 'Walk to school', '1 200 steps of 0.6 m.', { n: 1200, s: 0.6 }, 'road'], ['Farm', 'Length of a field', '150 steps of 0.7 m.', { n: 150, s: 0.7 }, 'farm'], ['Phone', 'Daily walk', '8 000 steps of 0.65 m.', { n: 8000, s: 0.65 }, 'phone']] });

  F({ id: 'price-increase', s: 'computing', t: 'Mathematics · Percentages', y: 'P6', title: 'New price after an increase', sc: 'market',
    f: 'new price = old price × (1 + p ÷ 100)', sum: 'Find the increase as a percentage of the old price, then add it on.',
    p: [['P', 'Old price', 100, 100000, 100, 1500, 'RWF'], ['r', 'Increase', 1, 100, 1, 20, '%']],
    o: (p) => [['New price', p.P * (1 + p.r / 100), 'RWF'], ['Increase', (p.P * p.r) / 100, 'RWF']], st: (p) => [`increase = ${p.r} % of ${p.P} = ${f((p.P * p.r) / 100)} RWF`, `new price = <b>${f(p.P * (1 + p.r / 100))} RWF</b>`],
    q: (p) => `A kilo of beans cost ${p.P} RWF. The price rises by ${p.r} %. What is the new price?`, tol: 0.01, pr: ['1 000 RWF up 10 % =', ['1 010', '1 100', '1 200'], 1, '1 000 + 100.'],
    w: 'Old × (1 + rate).', why: 'Prices change with seasons; families plan budgets.',
    u: [U('Market prices', 'Food prices rise in the dry season.'), U('Transport fares', 'Fuel price changes affect bus fares.'), U('School fees', 'Fees may rise by a percentage each year.')],
    ex: [['Market', 'Beans', '1 500 RWF up 20 %.', { P: 1500, r: 20 }], ['Road', 'Bus fare', '500 RWF up 10 %.', { P: 500, r: 10 }, 'road'], ['School', 'Uniform', '12 000 RWF up 5 %.', { P: 12000, r: 5 }, 'school']] });

  F({ id: 'tank-days', s: 'physics', t: 'Water · Planning', y: 'P6', title: 'How many days a water tank lasts', sc: 'farm',
    f: 'days = tank volume ÷ water used per day', sum: 'Divide the water stored by the water used each day.',
    p: [['V', 'Water in the tank', 100, 20000, 100, 5000, 'L'], ['u', 'Water used per day', 10, 2000, 10, 250, 'L']],
    o: (p) => [['Days it lasts', p.V / p.u, 'days']], st: (p) => [`${p.V} ÷ ${p.u} = <b>${f(p.V / p.u)} days</b>`],
    q: (p) => `A family uses ${p.u} L a day from a ${p.V} L tank. How many days does it last?`, tol: 0.01, pr: ['1 000 L at 100 L a day lasts…', ['10 days', '100 days', '1 day'], 0, '1 000 ÷ 100.'],
    w: 'Volume ÷ daily use.', why: 'Planning water in the dry season.',
    u: [U('Rainwater tanks', 'Homes store rain for dry months.'), U('Schools', 'Schools check how long tanks last for pupils.'), U('Refugee camps', 'Water trucks are scheduled from daily use.')],
    ex: [['Home', 'Family tank', '5 000 L, 250 L a day.', { V: 5000, u: 250 }, 'farm'], ['School', 'School tank', '10 000 L, 1 500 L a day.', { V: 10000, u: 1500 }, 'school'], ['Clinic', 'Health centre', '3 000 L, 400 L a day.', { V: 3000, u: 400 }, 'clinic']] });

  F({ id: 'floor-cost', s: 'computing', t: 'Mathematics · Area', y: 'P6', title: 'Cost of covering a floor', sc: 'room',
    f: 'cost = length × width × price per m²', sum: 'Find the floor area, then multiply by the price of one square metre.',
    p: [['L', 'Length', 1, 30, 0.5, 5, 'm'], ['W', 'Width', 1, 30, 0.5, 4, 'm'], ['p', 'Price per m²', 500, 50000, 500, 8000, 'RWF']],
    o: (p) => [['Cost', p.L * p.W * p.p, 'RWF'], ['Area', p.L * p.W, 'm²']], st: (p) => [`area = ${f(p.L)} × ${f(p.W)} = ${f(p.L * p.W)} m²`, `cost = ${f(p.L * p.W)} × ${p.p} = <b>${f(p.L * p.W * p.p)} RWF</b>`],
    q: (p) => `A room is ${f(p.L)} m by ${f(p.W)} m. Tiles cost ${p.p} RWF per m². What is the cost?`, tol: 0.01, pr: ['A 3 m × 4 m room at 1 000 RWF/m² costs…', ['7 000', '12 000', '14 000'], 1, '12 m² × 1 000.'],
    w: 'Area × price.', why: 'Budgeting for tiles, carpets, paint and roofing.',
    u: [U('Building', 'Builders quote by the square metre.'), U('Mats', 'Mats and carpets are priced per m².'), U('Classrooms', 'Schools plan floor repairs.')],
    ex: [['Home', 'Living room tiles', '5 m × 4 m at 8 000 RWF/m².', { L: 5, W: 4, p: 8000 }], ['School', 'Classroom cement', '8 m × 6 m at 3 500 RWF/m².', { L: 8, W: 6, p: 3500 }, 'school'], ['Shop', 'Shop carpet', '3 m × 2.5 m at 12 000 RWF/m².', { L: 3, W: 2.5, p: 12000 }, 'market']] });

  F({ id: 'fuel-per-trip', s: 'physics', t: 'Energy · Fuel', y: 'P6', title: 'Fuel needed for a trip', sc: 'road',
    f: 'litres = distance ÷ km per litre', sum: 'If you know how far a vehicle goes on one litre, divide the trip distance by it.',
    p: [['d', 'Trip distance', 1, 1000, 1, 120, 'km'], ['e', 'Distance per litre', 5, 60, 1, 35, 'km/L'], ['c', 'Fuel price', 1000, 2500, 10, 1700, 'RWF/L']],
    o: (p) => [['Fuel needed', p.d / p.e, 'L'], ['Fuel cost', (p.d / p.e) * p.c, 'RWF']], st: (p) => [`${p.d} ÷ ${p.e} = <b>${f(p.d / p.e)} L</b>`, `cost = ${f(p.d / p.e)} × ${p.c} = ${f((p.d / p.e) * p.c)} RWF`],
    q: (p) => `A moto travels ${p.e} km on one litre. How many litres for a ${p.d} km trip?`, tol: 0.01, pr: ['100 km at 25 km/L needs…', ['4 L', '25 L', '75 L'], 0, '100 ÷ 25.'],
    w: 'Distance ÷ efficiency.', why: 'Drivers and moto riders plan fuel and costs.',
    u: [U('Moto taxis', 'Riders plan fuel for a day’s work.'), U('Buses', 'Companies budget fuel for each route.'), U('Electric motos', 'Comparing fuel cost with charging cost.')],
    ex: [['Road', 'Moto trip', '120 km at 35 km/L.', { d: 120, e: 35, c: 1700 }], ['Road', 'Car to Huye', '135 km at 12 km/L.', { d: 135, e: 12, c: 1700 }], ['Road', 'Bus to Rubavu', '160 km at 6 km/L.', { d: 160, e: 6, c: 1700 }]] });

  F({ id: 'cooking-time', s: 'physics', t: 'Energy · Cooking', y: 'P6', title: 'Cooking time for a bigger meal', sc: 'kitchen',
    f: 'time = time per kg × mass + resting time', sum: 'Many foods cook in a time that grows with their mass.',
    p: [['r', 'Minutes per kg', 5, 60, 1, 20, 'min/kg'], ['m', 'Mass of food', 0.5, 10, 0.5, 2, 'kg'], ['x', 'Extra minutes', 0, 30, 1, 15, 'min']],
    o: (p) => [['Cooking time', p.r * p.m + p.x, 'min']], st: (p) => [`${p.r} × ${f(p.m)} + ${p.x} = <b>${f(p.r * p.m + p.x)} min</b>`],
    q: (p) => `Meat needs ${p.r} min per kg plus ${p.x} min. How long for ${f(p.m)} kg?`, abs: 0.1, pr: ['20 min/kg for 3 kg plus 10 min =', ['70 min', '60 min', '33 min'], 0, '60 + 10.'],
    w: 'Rate × mass + extra.', why: 'Planning meals and saving fuel.',
    u: [U('Kitchens', 'Cooks plan meal times for families and events.'), U('Fuel saving', 'Not overcooking saves charcoal and gas.'), U('Food safety', 'Meat must be cooked long enough to be safe.')],
    ex: [['Kitchen', 'Roast chicken', '20 min/kg, 2 kg, +15 min.', { r: 20, m: 2, x: 15 }], ['Event', 'Goat meat', '30 min/kg, 5 kg, +20 min.', { r: 30, m: 5, x: 20 }, 'market'], ['Kitchen', 'Fish', '10 min/kg, 1.5 kg, +5 min.', { r: 10, m: 1.5, x: 5 }]] });

  F({ id: 'recipe-scale', s: 'computing', t: 'Mathematics · Proportion', y: 'P6', title: 'Scaling a recipe', sc: 'kitchen',
    f: 'new amount = old amount × new servings ÷ old servings', sum: 'To feed more people, multiply every ingredient by the same factor.',
    p: [['a', 'Amount in recipe', 10, 2000, 10, 300, 'g'], ['o', 'Recipe serves', 1, 20, 1, 4, ''], ['n', 'People to feed', 1, 200, 1, 10, '']],
    o: (p) => [['New amount', (p.a * p.n) / p.o, 'g']], st: (p) => [`factor = ${p.n} ÷ ${p.o} = ${f(p.n / p.o)}`, `${p.a} × ${f(p.n / p.o)} = <b>${f((p.a * p.n) / p.o)} g</b>`],
    q: (p) => `A recipe for ${p.o} people uses ${p.a} g of rice. How much for ${p.n} people?`, tol: 0.01, pr: ['A recipe for 2 uses 100 g. For 6 people?', ['200 g', '300 g', '600 g'], 1, '× 3.'],
    w: 'Multiply by new ÷ old.', why: 'Cooking for families, schools and celebrations.',
    u: [U('School feeding', 'Cooks scale recipes to hundreds of pupils.'), U('Weddings', 'Caterers scale dishes for guests.'), U('Baking', 'Bakers scale bread recipes.')],
    ex: [['Kitchen', 'Rice for a family', '300 g for 4, now 10 people.', { a: 300, o: 4, n: 10 }], ['School', 'Beans for a class', '500 g for 5, now 45 pupils.', { a: 500, o: 5, n: 45 }, 'school'], ['Event', 'Chapati flour', '1 000 g for 8, now 40 guests.', { a: 1000, o: 8, n: 40 }, 'market']] });

  F({ id: 'heartbeats', s: 'physics', t: 'Human body · Heart', y: 'P6', title: 'Counting heartbeats', sc: 'clinic',
    f: 'beats = beats per minute × minutes', sum: 'Your heart beats about 70 times a minute at rest. Multiply to see how many beats in an hour or a day.',
    p: [['b', 'Heart rate', 40, 200, 1, 72, 'beats/min'], ['t', 'Time', 1, 1440, 1, 60, 'min']],
    o: (p) => [['Beats', p.b * p.t, '']], st: (p) => [`${p.b} × ${p.t} = <b>${p.b * p.t} beats</b>`],
    q: (p) => `A heart beats ${p.b} times a minute. How many beats in ${p.t} minutes?`, abs: 0.5, pr: ['At 70 beats/min, beats in one hour ≈', ['700', '4 200', '70 000'], 1, '70 × 60.'],
    w: 'Rate × time.', why: 'Understanding the body and exercise.',
    u: [U('Health checks', 'Nurses count pulse for 1 minute.'), U('Sport', 'Exercise raises heart rate.'), U('Smart watches', 'They count beats all day.')],
    ex: [['Clinic', 'Resting hour', '72 beats/min for 60 min.', { b: 72, t: 60 }], ['Sport', 'Football match', '150 beats/min for 90 min.', { b: 150, t: 90 }, 'sport'], ['Home', 'A whole day', '70 beats/min for 1 440 min.', { b: 70, t: 1440 }, 'room']] });

  F({ id: 'cube-volume', s: 'computing', t: 'Mathematics · Volume', y: 'P6', title: 'Volume of a cube', sc: 'room',
    f: 'V = s × s × s = s³', sum: 'A cube has equal length, width and height, so its volume is the side cubed.',
    p: [['s', 'Side length', 1, 50, 0.5, 10, 'cm']],
    o: (p) => [['Volume', p.s ** 3, 'cm³'], ['In litres', p.s ** 3 / 1000, 'L']], st: (p) => [`${f(p.s)} × ${f(p.s)} × ${f(p.s)} = <b>${f(p.s ** 3)} cm³</b>`, `= ${f(p.s ** 3 / 1000)} L`],
    q: (p) => `What is the volume of a cube with ${f(p.s)} cm sides?`, tol: 0.01, pr: ['A 10 cm cube holds…', ['100 cm³', '1 L', '30 cm³'], 1, '1 000 cm³ = 1 L.'],
    w: 'Side³.', why: 'Boxes, tanks and dice are cubes.',
    u: [U('Litre', 'A 10 cm cube holds exactly 1 litre.'), U('Packaging', 'Cube boxes are easy to stack.'), U('Ice', 'Ice cubes and sugar cubes.')],
    ex: [['Home', 'Litre box', '10 cm sides.', { s: 10 }], ['Game', 'A die', '1.5 cm sides.', { s: 1.5 }, 'school'], ['Farm', 'Water tank', '50 cm sides.', { s: 50 }, 'farm']] });

  F({ id: 'bottles-filled', s: 'computing', t: 'Mathematics · Capacity', y: 'P6', title: 'Bottles filled from a tank', sc: 'factory',
    f: 'bottles = volume ÷ bottle size', sum: 'Divide the total liquid by the size of one bottle.',
    p: [['V', 'Volume of liquid', 1, 10000, 1, 600, 'L'], ['b', 'Bottle size', 0.25, 20, 0.25, 1.5, 'L']],
    o: (p) => [['Full bottles', Math.floor(p.V / p.b), '']], st: (p) => [`${p.V} ÷ ${f(p.b)} = ${f(p.V / p.b)} → <b>${Math.floor(p.V / p.b)} full bottles</b>`],
    q: (p) => `A factory has ${p.V} L of water. How many ${f(p.b)} L bottles can it fill?`, abs: 0.1, pr: ['30 L into 1.5 L bottles =', ['15', '20', '45'], 1, '30 ÷ 1.5.'],
    w: 'Volume ÷ bottle size.', why: 'Factories, farms and shops package liquids.',
    u: [U('Water bottling', 'Factories fill thousands of bottles daily.'), U('Milk cooperatives', 'Milk is packed into bottles or sachets.'), U('Honey', 'Beekeepers sell honey in jars.')],
    ex: [['Factory', 'Drinking water', '600 L into 1.5 L bottles.', { V: 600, b: 1.5 }], ['Farm', 'Milk', '200 L into 0.5 L bottles.', { V: 200, b: 0.5 }, 'farm'], ['Market', 'Honey', '30 L into 0.25 L jars.', { V: 30, b: 0.25 }, 'market']] });

  F({ id: 'temperature-range', s: 'physics', t: 'Weather · Temperature', y: 'P6', title: 'Temperature range of a day', sc: 'out',
    f: 'range = highest − lowest', sum: 'The difference between the warmest and coldest temperature shows how much a day changes.',
    p: [['hi', 'Highest temperature', -10, 45, 1, 28, '°C'], ['lo', 'Lowest temperature', -20, 35, 1, 15, '°C']], ok: (p) => p.hi >= p.lo,
    o: (p) => [['Range', p.hi - p.lo, '°C']], st: (p) => [`${p.hi} − (${p.lo}) = <b>${p.hi - p.lo} °C</b>`],
    q: (p) => `A day’s highest temperature was ${p.hi} °C and the lowest ${p.lo} °C. What was the range?`, abs: 0.1, pr: ['From −2 °C to 8 °C the range is…', ['6 °C', '10 °C', '8 °C'], 1, '8 − (−2).'],
    w: 'Highest − lowest.', why: 'Weather reports, farming and health.',
    u: [U('Weather forecasts', 'Meteo Rwanda reports daily highs and lows.'), U('Farming', 'Big ranges stress crops.'), U('Deserts', 'Deserts can range by 30 °C in a day.')],
    ex: [['Kigali', 'A sunny day', 'High 28 °C, low 15 °C.', { hi: 28, lo: 15 }], ['Mountains', 'Volcano slopes', 'High 18 °C, low 3 °C.', { hi: 18, lo: 3 }, 'farm'], ['Desert', 'Sahara', 'High 42 °C, low 10 °C.', { hi: 42, lo: 10 }]] });

  F({ id: 'data-bundle-cost', s: 'computing', t: 'Computing · Internet', y: 'P6', title: 'Cost of mobile data', sc: 'phone',
    f: 'cost = MB used × price per MB', sum: 'Phones use data for videos, messages and maps. Multiply the data by its price.',
    p: [['mb', 'Data used', 10, 10000, 10, 500, 'MB'], ['p', 'Price per MB', 0.5, 20, 0.5, 2, 'RWF']],
    o: (p) => [['Cost', p.mb * p.p, 'RWF']], st: (p) => [`${p.mb} × ${f(p.p)} = <b>${f(p.mb * p.p)} RWF</b>`],
    q: (p) => `Data costs ${f(p.p)} RWF per MB. What does ${p.mb} MB cost?`, abs: 0.5, pr: ['A short video uses about…', ['1 MB', '50 MB', '5 000 MB'], 1, 'Video uses a lot of data.'],
    w: 'MB × price.', why: 'Choosing bundles and saving airtime.',
    u: [U('Bundles', 'Bundles are cheaper per MB than pay-as-you-go.'), U('Video', 'Watching video uses much more data than messages.'), U('Wi-Fi', 'Downloading at school Wi-Fi saves money.')],
    ex: [['Phone', 'Daily messages', '50 MB at 2 RWF/MB.', { mb: 50, p: 2 }], ['Phone', 'Watching videos', '1 500 MB at 1 RWF/MB.', { mb: 1500, p: 1 }], ['School', 'Online lesson', '300 MB at 1.5 RWF/MB.', { mb: 300, p: 1.5 }, 'school']] });

  F({ id: 'weekly-savings', s: 'computing', t: 'Mathematics · Money', y: 'P6', title: 'Saving every week', sc: 'market',
    f: 'total = amount per week × number of weeks', sum: 'Small regular savings grow into large amounts.',
    p: [['a', 'Saved each week', 100, 20000, 100, 500, 'RWF'], ['w', 'Weeks', 1, 104, 1, 20, '']],
    o: (p) => [['Total saved', p.a * p.w, 'RWF']], st: (p) => [`${p.a} × ${p.w} = <b>${p.a * p.w} RWF</b>`],
    q: (p) => `A pupil saves ${p.a} RWF every week for ${p.w} weeks. How much is saved?`, abs: 0.5, pr: ['500 RWF a week for a year (52 weeks) =', ['26 000', '5 200', '2 600'], 0, '500 × 52.'],
    w: 'Weekly amount × weeks.', why: 'Saving for school, a bicycle or a business.',
    u: [U('Savings groups', 'Ibimina groups save weekly and share out.'), U('School materials', 'Children save for books and uniforms.'), U('Mobile savings', 'Phone wallets help people save.')],
    ex: [['School', 'Saving for a bag', '500 RWF a week, 20 weeks.', { a: 500, w: 20 }, 'school'], ['Market', 'Savings group', '2 000 RWF a week, 52 weeks.', { a: 2000, w: 52 }], ['Home', 'Bicycle fund', '1 000 RWF a week, 60 weeks.', { a: 1000, w: 60 }, 'road']] });

  F({ id: 'bricks-wall', s: 'computing', t: 'Mathematics · Area', y: 'P6', title: 'Bricks needed for a wall', sc: 'out',
    f: 'bricks = wall area ÷ area of one brick face', sum: 'Divide the area of the wall by the area one brick covers, then add a few spare.',
    p: [['L', 'Wall length', 1, 30, 0.5, 6, 'm'], ['H', 'Wall height', 0.5, 5, 0.1, 2.5, 'm'], ['b', 'Brick face', 0.01, 0.06, 0.001, 0.0225, 'm²']],
    o: (p) => [['Bricks', Math.ceil((p.L * p.H) / p.b), ''], ['Wall area', p.L * p.H, 'm²']], st: (p) => [`area = ${f(p.L)} × ${f(p.H)} = ${f(p.L * p.H)} m²`, `bricks = ${f(p.L * p.H)} ÷ ${f(p.b, 4)} = <b>${Math.ceil((p.L * p.H) / p.b)}</b>`],
    q: (p) => `A wall is ${f(p.L)} m long and ${f(p.H)} m high. Each brick face covers ${f(p.b, 4)} m². How many bricks?`, tol: 0.01, abs: 1, pr: ['Why buy some extra bricks?', ['Some break', 'Bricks shrink', 'No reason'], 0, 'Breakage and cutting.'],
    w: 'Wall area ÷ brick area.', why: 'Builders order materials without waste.',
    u: [U('Housing', 'Families estimate bricks for new houses.'), U('Schools', 'Classroom construction projects plan bricks.'), U('Brick makers', 'Producers plan how many bricks to fire.')],
    ex: [['Village', 'House wall', '6 m × 2.5 m, brick face 0.0225 m².', { L: 6, H: 2.5, b: 0.0225 }], ['School', 'Classroom wall', '9 m × 3 m.', { L: 9, H: 3, b: 0.0225 }, 'school'], ['Farm', 'Garden wall', '15 m × 1 m, bigger bricks 0.04 m².', { L: 15, H: 1, b: 0.04 }, 'farm']] });

  F({ id: 'crop-yield', s: 'physics', t: 'Agriculture · Harvest', y: 'P6', title: 'Total harvest from a field', sc: 'farm',
    f: 'harvest = area × yield per hectare', sum: 'Multiply the field size by how much each hectare produces.',
    p: [['A', 'Field area', 0.05, 20, 0.05, 0.5, 'ha'], ['y', 'Yield per hectare', 200, 10000, 100, 2500, 'kg/ha']],
    o: (p) => [['Harvest', p.A * p.y, 'kg']], st: (p) => [`${f(p.A)} × ${p.y} = <b>${f(p.A * p.y)} kg</b>`],
    q: (p) => `A ${f(p.A)} ha field of maize yields ${p.y} kg per hectare. What is the harvest?`, tol: 0.01, pr: ['Half a hectare at 2 000 kg/ha gives…', ['1 000 kg', '2 000 kg', '4 000 kg'], 0, '0.5 × 2 000.'],
    w: 'Area × yield.', why: 'Farmers plan storage, sales and food for the year.',
    u: [U('Maize', 'Good maize fields give 3–5 tonnes per hectare.'), U('Cooperatives', 'Groups estimate harvests to plan selling.'), U('Food security', 'Districts estimate harvests to plan food supply.')],
    ex: [['Farm', 'Maize field', '0.5 ha at 2 500 kg/ha.', { A: 0.5, y: 2500 }], ['Farm', 'Beans', '0.25 ha at 1 200 kg/ha.', { A: 0.25, y: 1200 }], ['Farm', 'Potatoes', '1 ha at 9 000 kg/ha.', { A: 1, y: 9000 }]] });

  F({ id: 'chicken-feed', s: 'physics', t: 'Agriculture · Livestock', y: 'P6', title: 'Feed for chickens', sc: 'farm',
    f: 'feed (kg) = birds × grams per bird per day × days ÷ 1 000', sum: 'Multiply the number of birds by the feed each eats per day and the number of days.',
    p: [['n', 'Number of chickens', 1, 2000, 1, 50, ''], ['g', 'Feed per bird per day', 50, 200, 5, 120, 'g'], ['d', 'Days', 1, 90, 1, 30, '']],
    o: (p) => [['Feed needed', (p.n * p.g * p.d) / 1000, 'kg'], ['50 kg bags', Math.ceil((p.n * p.g * p.d) / 1000 / 50), '']], st: (p) => [`${p.n} × ${p.g} × ${p.d} = ${p.n * p.g * p.d} g`, `= <b>${f((p.n * p.g * p.d) / 1000)} kg</b>`],
    q: (p) => `${p.n} chickens each eat ${p.g} g of feed a day. How many kg are needed for ${p.d} days?`, tol: 0.01, pr: ['10 chickens × 100 g × 10 days =', ['10 kg', '100 kg', '1 kg'], 0, '10 000 g.'],
    w: 'Birds × grams × days ÷ 1 000.', why: 'Poultry farmers budget feed, their biggest cost.',
    u: [U('Poultry farms', 'Feed is about 70 % of the cost of raising chickens.'), U('Youth projects', 'Many youth start small poultry businesses.'), U('Egg production', 'Layers need steady feed to keep laying.')],
    ex: [['Farm', 'Small flock', '50 chickens, 120 g a day, 30 days.', { n: 50, g: 120, d: 30 }], ['Farm', 'Youth poultry project', '500 birds, 110 g, 30 days.', { n: 500, g: 110, d: 30 }], ['School', 'School club', '20 birds, 100 g, 14 days.', { n: 20, g: 100, d: 14 }, 'school']] });

  F({ id: 'dose-by-weight', s: 'physics', t: 'Health · Medicine', y: 'P6', title: 'Medicine dose by body weight', sc: 'clinic',
    f: 'dose = mg per kg × body mass', sum: 'Children’s medicine is often given by weight. Only a health worker should decide the dose.',
    p: [['r', 'Dose per kg', 1, 50, 1, 10, 'mg/kg'], ['m', 'Body mass', 3, 80, 1, 20, 'kg']],
    o: (p) => [['Dose', p.r * p.m, 'mg']], st: (p) => [`${p.r} × ${p.m} = <b>${p.r * p.m} mg</b>`, '!Always follow a doctor, nurse or pharmacist.'],
    q: (p) => `A medicine is given at ${p.r} mg per kg. What dose is that for a ${p.m} kg child?`, abs: 0.5, pr: ['Who should decide a medicine dose?', ['A health worker', 'A friend', 'Guessing'], 0, 'Safety first.'],
    w: 'Rate × mass.', why: 'Shows why weighing children matters in clinics.',
    u: [U('Clinics', 'Children are weighed before medicine is given.'), U('Community health workers', 'They use charts to give correct doses.'), U('Safety', 'Too much medicine can be dangerous.')],
    ex: [['Clinic', 'Child dose', '10 mg/kg for 20 kg.', { r: 10, m: 20 }], ['Clinic', 'Baby dose', '15 mg/kg for 6 kg.', { r: 15, m: 6 }], ['Pharmacy', 'Teen dose', '5 mg/kg for 45 kg.', { r: 5, m: 45 }, 'market']] });

  F({ id: 'sheets-printed', s: 'computing', t: 'Computing · Printing', y: 'P6', title: 'Paper needed for printing', sc: 'school',
    f: 'sheets = pages × copies ÷ sides per sheet', sum: 'Printing on both sides halves the paper used.',
    p: [['p', 'Pages per copy', 1, 200, 1, 8, ''], ['c', 'Copies', 1, 500, 1, 40, ''], ['s', 'Sides per sheet', 1, 2, 1, 2, '']],
    o: (p) => [['Sheets', Math.ceil(p.p / p.s) * p.c, ''], ['Reams (500 sheets)', (Math.ceil(p.p / p.s) * p.c) / 500, '']], st: (p) => [`each copy: ${p.p} ÷ ${p.s} → ${Math.ceil(p.p / p.s)} sheets`, `× ${p.c} copies = <b>${Math.ceil(p.p / p.s) * p.c} sheets</b>`],
    q: (p) => `A test has ${p.p} pages and is printed on ${p.s} side(s). How many sheets for ${p.c} pupils?`, abs: 0.5, pr: ['10 pages double-sided need…', ['5 sheets', '10 sheets', '20 sheets'], 0, '10 ÷ 2.'],
    w: 'Sheets per copy × copies.', why: 'Saving paper and money in schools and offices.',
    u: [U('Schools', 'Exams are printed for every pupil.'), U('Environment', 'Double-sided printing saves trees.'), U('Offices', 'Offices budget paper by the ream.')],
    ex: [['School', 'Class test', '8 pages, 40 copies, double-sided.', { p: 8, c: 40, s: 2 }], ['Office', 'Report', '30 pages, 10 copies, single-sided.', { p: 30, c: 10, s: 1 }, 'room'], ['School', 'Exam for a school', '6 pages, 400 copies, double-sided.', { p: 6, c: 400, s: 2 }]] });

  F({ id: 'school-meals', s: 'computing', t: 'Mathematics · Multiplication', y: 'P6', title: 'Food for school meals', sc: 'school',
    f: 'food (kg) = pupils × portion (g) × days ÷ 1 000', sum: 'Multiply pupils, portion size and school days to plan food stocks.',
    p: [['n', 'Pupils', 10, 3000, 10, 600, ''], ['g', 'Portion per pupil', 50, 300, 10, 150, 'g'], ['d', 'School days', 1, 70, 1, 20, '']],
    o: (p) => [['Food needed', (p.n * p.g * p.d) / 1000, 'kg']], st: (p) => [`${p.n} × ${p.g} × ${p.d} = ${p.n * p.g * p.d} g`, `= <b>${f((p.n * p.g * p.d) / 1000)} kg</b>`],
    q: (p) => `${p.n} pupils each eat ${p.g} g of maize flour a day. How many kg for ${p.d} days?`, tol: 0.01, pr: ['100 pupils × 100 g × 10 days =', ['100 kg', '1 000 kg', '10 kg'], 0, '100 000 g.'],
    w: 'Pupils × grams × days ÷ 1 000.', why: 'School feeding programmes plan food deliveries.',
    u: [U('School feeding', 'Rwanda’s school feeding programme serves millions of meals.'), U('Storage', 'Stores must hold enough for a term.'), U('Budgeting', 'Parents and government share meal costs.')],
    ex: [['School', 'Maize flour', '600 pupils, 150 g, 20 days.', { n: 600, g: 150, d: 20 }], ['School', 'Beans', '600 pupils, 80 g, 20 days.', { n: 600, g: 80, d: 20 }], ['Boarding', 'Rice', '1 200 pupils, 120 g, 60 days.', { n: 1200, g: 120, d: 60 }]] });

  F({ id: 'bus-trips', s: 'computing', t: 'Mathematics · Division', y: 'P6', title: 'Trips needed to carry everyone', sc: 'road',
    f: 'trips = people ÷ seats, rounded up', sum: 'If people don’t fit exactly, you need one more trip for the rest.',
    p: [['n', 'People', 1, 1000, 1, 130, ''], ['c', 'Seats per bus', 4, 70, 1, 30, '']],
    o: (p) => [['Trips', Math.ceil(p.n / p.c), ''], ['Empty seats on last trip', Math.ceil(p.n / p.c) * p.c - p.n, '']], st: (p) => [`${p.n} ÷ ${p.c} = ${f(p.n / p.c)}`, `round up → <b>${Math.ceil(p.n / p.c)} trips</b>`],
    q: (p) => `${p.n} pupils go on a trip in buses with ${p.c} seats. How many bus trips are needed?`, abs: 0.1, pr: ['65 people, 30 seats → trips', ['2', '3', '2.2'], 1, 'Round up.'],
    w: 'Divide and round up.', why: 'Planning transport so nobody is left behind.',
    u: [U('School trips', 'Teachers book enough buses.'), U('Events', 'Organisers plan shuttles.'), U('Deliveries', 'Trucks needed for a load.')],
    ex: [['School', 'Study trip', '130 pupils, 30 seats.', { n: 130, c: 30 }, 'school'], ['Road', 'Wedding guests', '200 guests, 60 seats.', { n: 200, c: 60 }], ['Lake', 'Boat crossing', '45 people, 12 seats.', { n: 45, c: 12 }, 'lake']] });

  F({ id: 'turn-angle', s: 'computing', t: 'Mathematics · Angles', y: 'P6', title: 'Angle of a turn', sc: 'sport',
    f: 'angle = fraction of a full turn × 360°', sum: 'A full turn is 360°, a half turn 180° and a quarter turn 90°.',
    p: [['a', 'Turns (numerator)', 1, 12, 1, 1, ''], ['b', 'Out of (denominator)', 1, 12, 1, 4, '']],
    o: (p) => [['Angle', (p.a / p.b) * 360, '°']], st: (p) => [`${p.a}/${p.b} × 360 = <b>${f((p.a / p.b) * 360)}°</b>`],
    q: (p) => `What angle is ${p.a}/${p.b} of a full turn?`, tol: 0.01, pr: ['Three quarter turns =', ['90°', '180°', '270°'], 2, '¾ × 360.'],
    w: 'Fraction × 360°.', why: 'Directions, clocks, sport and robots use turns.',
    u: [U('Compass', 'North to East is a quarter turn (90°).'), U('Robotics', 'School robots are programmed with turn angles.'), U('Dance and sport', 'Spins are described in degrees (a 360).')],
    ex: [['Sport', 'Quarter turn', '1/4 turn.', { a: 1, b: 4 }], ['Clock', 'Clock hand in 20 min', '1/3 turn.', { a: 1, b: 3 }, 'room'], ['Robot', 'Robot turns', '3/8 turn.', { a: 3, b: 8 }, 'school']] });

  F({ id: 'share-remainder', s: 'computing', t: 'Mathematics · Division', y: 'P6', title: 'Sharing equally with a remainder', sc: 'school',
    f: 'each = items ÷ people (whole part); remainder = items − each × people', sum: 'When items can’t be split, everyone gets the whole-number part and some are left over.',
    p: [['n', 'Items', 1, 1000, 1, 50, ''], ['k', 'People', 1, 100, 1, 7, '']],
    o: (p) => [['Each gets', Math.floor(p.n / p.k), ''], ['Left over', p.n % p.k, '']], st: (p) => [`${p.n} ÷ ${p.k} = ${Math.floor(p.n / p.k)} remainder ${p.n % p.k}`, `<b>${Math.floor(p.n / p.k)} each</b>, ${p.n % p.k} left`],
    q: (p) => `${p.n} mangoes are shared equally among ${p.k} pupils. How many does each get?`, abs: 0.1, pr: ['23 sweets for 5 children: each gets…', ['4, 3 left', '5', '4.6'], 0, '23 = 5 × 4 + 3.'],
    w: 'Whole part and remainder.', why: 'Fair sharing of things that can’t be cut.',
    u: [U('Classrooms', 'Sharing books or pencils fairly.'), U('Packaging', 'Packing eggs in trays of 30.'), U('Teams', 'Splitting players into teams.')],
    ex: [['School', 'Mangoes', '50 mangoes, 7 pupils.', { n: 50, k: 7 }], ['Farm', 'Egg trays', '200 eggs packed into 30 equal trays.', { n: 200, k: 30 }, 'farm'], ['Sport', 'Teams', '23 players into 2 teams.', { n: 23, k: 2 }, 'sport']] });

  F({ id: 'body-water', s: 'physics', t: 'Human body · Water', y: 'P6', title: 'Water in the human body', sc: 'clinic',
    f: 'water ≈ 0.6 × body mass', sum: 'About 60 % of an adult’s body is water. Drinking enough keeps the body working.',
    p: [['m', 'Body mass', 3, 120, 1, 40, 'kg'], ['r', 'Water fraction', 0.5, 0.75, 0.01, 0.6, '']],
    o: (p) => [['Water in the body', p.m * p.r, 'kg (≈ L)']], st: (p) => [`${p.m} × ${f(p.r)} = <b>${f(p.m * p.r)} kg</b> ≈ ${f(p.m * p.r)} L`],
    q: (p) => `About ${f(p.r * 100)} % of the body is water. How much water is in a ${p.m} kg person?`, tol: 0.01, pr: ['Babies have ___ water fraction than adults.', ['a higher', 'a lower', 'the same'], 0, 'About 75 %.'],
    w: 'Mass × fraction.', why: 'Shows why drinking clean water matters.',
    u: [U('Dehydration', 'Losing even 2 % of body water makes you tired.'), U('ORS', 'Oral rehydration replaces water and salts.'), U('Sport', 'Athletes drink water to keep performing.')],
    ex: [['School', 'A pupil', '40 kg, 0.6 water.', { m: 40, r: 0.6 }, 'school'], ['Clinic', 'A baby', '5 kg, 0.75 water.', { m: 5, r: 0.75 }], ['Sport', 'An athlete', '70 kg, 0.62 water.', { m: 70, r: 0.62 }, 'sport']] });

  F({ id: 'water-bill', s: 'computing', t: 'Mathematics · Money', y: 'P6', title: 'Water bill', sc: 'room',
    f: 'bill = m³ used × price per m³ + fixed fee', sum: 'Water is sold by the cubic metre (1 m³ = 1 000 L). Multiply by the price and add any fixed charge.',
    p: [['v', 'Water used', 1, 100, 1, 8, 'm³'], ['p', 'Price per m³', 300, 2000, 10, 720, 'RWF'], ['x', 'Fixed fee', 0, 3000, 100, 500, 'RWF']],
    o: (p) => [['Bill', p.v * p.p + p.x, 'RWF']], st: (p) => [`${p.v} × ${p.p} = ${p.v * p.p}`, `+ ${p.x} = <b>${p.v * p.p + p.x} RWF</b>`],
    q: (p) => `A home uses ${p.v} m³ of water at ${p.p} RWF per m³ plus ${p.x} RWF fixed fee. What is the bill?`, abs: 0.5, pr: ['1 m³ of water is…', ['10 L', '100 L', '1 000 L'], 2, '1 m × 1 m × 1 m.'],
    w: 'Volume × price + fee.', why: 'Understanding bills helps families save water and money.',
    u: [U('Home bills', 'WASAC bills homes by the cubic metre.'), U('Saving water', 'Fixing leaks lowers bills.'), U('Schools', 'Schools track water costs.')],
    ex: [['Home', 'Family bill', '8 m³ at 720 RWF + 500.', { v: 8, p: 720, x: 500 }], ['School', 'School bill', '60 m³ at 900 RWF + 2 000.', { v: 60, p: 900, x: 2000 }, 'school'], ['Shop', 'Small restaurant', '25 m³ at 900 RWF + 1 000.', { v: 25, p: 900, x: 1000 }, 'kitchen']] });

  F({ id: 'harvest-bags', s: 'computing', t: 'Mathematics · Division', y: 'P6', title: 'Bags needed for a harvest', sc: 'farm',
    f: 'bags = harvest ÷ bag size, rounded up', sum: 'Divide the harvest by what one bag holds and round up so nothing is left out.',
    p: [['h', 'Harvest', 10, 10000, 10, 1250, 'kg'], ['b', 'Bag size', 10, 100, 5, 50, 'kg'], ['c', 'Price per bag', 0, 2000, 50, 500, 'RWF']],
    o: (p) => [['Bags', Math.ceil(p.h / p.b), ''], ['Cost of bags', Math.ceil(p.h / p.b) * p.c, 'RWF']], st: (p) => [`${p.h} ÷ ${p.b} = ${f(p.h / p.b)} → <b>${Math.ceil(p.h / p.b)} bags</b>`],
    q: (p) => `A farmer harvests ${p.h} kg of beans. How many ${p.b} kg bags are needed?`, abs: 0.1, pr: ['260 kg into 50 kg bags needs…', ['5', '6', '5.2'], 1, 'Round up.'],
    w: 'Harvest ÷ bag size, round up.', why: 'Planning storage and transport.',
    u: [U('Storage', 'Hermetic bags protect grain from insects.'), U('Transport', 'Trucks are loaded by number of bags.'), U('Markets', 'Prices are often quoted per bag.')],
    ex: [['Farm', 'Beans', '1 250 kg in 50 kg bags.', { h: 1250, b: 50, c: 500 }], ['Cooperative', 'Maize', '8 000 kg in 100 kg bags.', { h: 8000, b: 100, c: 800 }], ['Market', 'Potatoes', '600 kg in 70 kg bags.', { h: 600, b: 70, c: 300 }, 'market']] });

  F({ id: 'fence-cost', s: 'computing', t: 'Mathematics · Perimeter', y: 'P6', title: 'Cost of fencing a rectangle', sc: 'farm',
    f: 'cost = 2 × (length + width) × price per metre', sum: 'Find the perimeter of the plot, then multiply by the price of one metre of fence.',
    p: [['L', 'Length', 1, 200, 1, 30, 'm'], ['W', 'Width', 1, 200, 1, 20, 'm'], ['p', 'Price per metre', 100, 10000, 100, 1200, 'RWF']],
    o: (p) => [['Cost', 2 * (p.L + p.W) * p.p, 'RWF'], ['Perimeter', 2 * (p.L + p.W), 'm']], st: (p) => [`P = 2 × (${p.L} + ${p.W}) = ${2 * (p.L + p.W)} m`, `cost = ${2 * (p.L + p.W)} × ${p.p} = <b>${2 * (p.L + p.W) * p.p} RWF</b>`],
    q: (p) => `A plot is ${p.L} m by ${p.W} m. Fencing costs ${p.p} RWF per metre. What is the total cost?`, abs: 0.5, pr: ['A 10 m × 5 m plot needs ___ m of fence.', ['15', '30', '50'], 1, '2 × 15.'],
    w: 'Perimeter × price.', why: 'Protecting gardens, farms and schools.',
    u: [U('Kitchen gardens', 'Fences keep goats out of vegetables.'), U('Schools', 'School compounds are fenced for safety.'), U('Livestock', 'Farmers fence grazing paddocks.')],
    ex: [['Farm', 'Vegetable garden', '30 m × 20 m at 1 200 RWF/m.', { L: 30, W: 20, p: 1200 }], ['School', 'School compound', '120 m × 80 m at 3 000 RWF/m.', { L: 120, W: 80, p: 3000 }, 'school'], ['Farm', 'Goat paddock', '15 m × 10 m at 800 RWF/m.', { L: 15, W: 10, p: 800 }]] });

  F({ id: 'phone-photos', s: 'computing', t: 'Computing · Storage', y: 'P6', title: 'How many photos fit on a phone?', sc: 'phone',
    f: 'photos = free space (GB) × 1 000 ÷ photo size (MB)', sum: 'Change gigabytes to megabytes, then divide by the size of one photo.',
    p: [['g', 'Free space', 0.5, 256, 0.5, 8, 'GB'], ['s', 'Photo size', 0.5, 10, 0.1, 3, 'MB']],
    o: (p) => [['Photos', Math.floor((p.g * 1000) / p.s), '']], st: (p) => [`${f(p.g)} GB = ${p.g * 1000} MB`, `${p.g * 1000} ÷ ${f(p.s)} → <b>${Math.floor((p.g * 1000) / p.s)} photos</b>`],
    q: (p) => `A phone has ${f(p.g)} GB free. Each photo is ${f(p.s)} MB. How many photos fit?`, abs: 0.1, pr: ['1 GB ≈', ['10 MB', '100 MB', '1 000 MB'], 2, 'Giga = thousand mega.'],
    w: 'MB ÷ photo size.', why: 'Managing phone storage.',
    u: [U('Phones', 'Clearing old videos frees space for photos.'), U('Cloud', 'Backing up to the cloud saves phone space.'), U('Cameras', 'Higher quality photos take more space.')],
    ex: [['Phone', 'Basic phone', '8 GB free, 3 MB photos.', { g: 8, s: 3 }], ['Phone', 'New phone', '64 GB free, 4 MB photos.', { g: 64, s: 4 }], ['School', 'Class camera', '16 GB card, 6 MB photos.', { g: 16, s: 6 }, 'school']] });

  F({ id: 'attendance-rate', s: 'computing', t: 'Mathematics · Percentages', y: 'P6', title: 'Attendance rate', sc: 'school',
    f: 'attendance % = present ÷ total × 100', sum: 'Divide the number present by the total and multiply by 100.',
    p: [['p', 'Pupils present', 0, 200, 1, 42, ''], ['t', 'Pupils in class', 1, 200, 1, 48, '']], ok: (p) => p.p <= p.t,
    o: (p) => [['Attendance', (p.p / p.t) * 100, '%']], st: (p) => [`${p.p} ÷ ${p.t} × 100 = <b>${f((p.p / p.t) * 100)} %</b>`],
    q: (p) => `${p.p} of ${p.t} pupils came to school today. What is the attendance rate?`, tol: 0.01, pr: ['45 of 50 present =', ['45 %', '90 %', '95 %'], 1, '45 ÷ 50.'],
    w: 'Present ÷ total × 100.', why: 'Schools and programmes track attendance.',
    u: [U('Schools', 'Head teachers report attendance every term.'), U('Training programmes', 'Programmes track attendance to see who completes.'), U('Clinics', 'Vaccination coverage uses the same idea.')],
    ex: [['School', 'P6 class', '42 of 48 present.', { p: 42, t: 48 }], ['Training', 'Youth training', '27 of 30 attended.', { p: 27, t: 30 }, 'room'], ['Clinic', 'Vaccination day', '180 of 200 children.', { p: 180, t: 200 }, 'clinic']] });

  F({ id: 'sugar-in-drink', s: 'physics', t: 'Health · Nutrition', y: 'P6', title: 'Sugar in a drink', sc: 'kitchen',
    f: 'sugar (g) = volume (mL) × sugar per 100 mL ÷ 100', sum: 'Labels show sugar per 100 mL. Scale it up to the size of the bottle.',
    p: [['v', 'Drink volume', 100, 2000, 50, 500, 'mL'], ['s', 'Sugar per 100 mL', 0, 15, 0.5, 10.6, 'g']],
    o: (p) => [['Sugar', (p.v * p.s) / 100, 'g'], ['Teaspoons (4 g)', (p.v * p.s) / 400, '']], st: (p) => [`${p.v} × ${f(p.s)} ÷ 100 = <b>${f((p.v * p.s) / 100)} g</b>`, `≈ ${f((p.v * p.s) / 400)} teaspoons`],
    q: (p) => `A ${p.v} mL soda has ${f(p.s)} g of sugar per 100 mL. How much sugar is in the bottle?`, tol: 0.01, pr: ['A 500 mL soda with 10 g/100 mL has…', ['10 g', '50 g', '5 g'], 1, '5 × 10.'],
    w: 'Volume × sugar per 100 mL ÷ 100.', why: 'Too much sugar harms teeth and health.',
    u: [U('Healthy choices', 'Experts advise under about 25 g of added sugar a day for children.'), U('Teeth', 'Sugary drinks cause tooth decay.'), U('Labels', 'Reading labels helps compare drinks.')],
    ex: [['Shop', 'Soda bottle', '500 mL, 10.6 g/100 mL.', { v: 500, s: 10.6 }, 'market'], ['Kitchen', 'Fruit juice', '300 mL, 9 g/100 mL.', { v: 300, s: 9 }], ['Sport', 'Energy drink', '250 mL, 11 g/100 mL.', { v: 250, s: 11 }, 'sport']] });

  F({ id: 'seedling-survival', s: 'physics', t: 'Agriculture · Trees', y: 'P6', title: 'Seedlings that survive', sc: 'farm',
    f: 'surviving = planted × survival rate ÷ 100', sum: 'Not every seedling grows. Multiply the number planted by the survival percentage.',
    p: [['n', 'Seedlings planted', 10, 10000, 10, 500, ''], ['r', 'Survival rate', 10, 100, 1, 80, '%']],
    o: (p) => [['Surviving trees', (p.n * p.r) / 100, ''], ['Lost', p.n - (p.n * p.r) / 100, '']], st: (p) => [`${p.n} × ${p.r} ÷ 100 = <b>${f((p.n * p.r) / 100)}</b>`],
    q: (p) => `${p.n} tree seedlings are planted and ${p.r} % survive. How many trees grow?`, tol: 0.01, abs: 0.5, pr: ['200 planted, 75 % survive →', ['150', '125', '75'], 0, '200 × 0.75.'],
    w: 'Planted × rate.', why: 'Tree planting and farming plans.',
    u: [U('Tree planting season', 'Rwanda plants millions of trees each year.'), U('Agroforestry', 'Farmers plant trees among crops.'), U('Watering', 'Care raises survival rates.')],
    ex: [['Farm', 'Agroforestry', '500 seedlings, 80 % survive.', { n: 500, r: 80 }], ['School', 'School tree club', '120 seedlings, 90 % survive.', { n: 120, r: 90 }, 'school'], ['Hills', 'Hillside planting', '5 000 seedlings, 65 % survive.', { n: 5000, r: 65 }, 'out']] });
})();
