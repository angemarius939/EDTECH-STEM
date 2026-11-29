/* CHP formula library II: Primary 6 and Senior 1. */
(function () {
  'use strict';
  const F = CHP.F, f = CHP.util.fmt;
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const U = (t, d) => [t, d];

  /* ============================ P6 ============================ */
  F({ id: 'hcf', s: 'computing', t: 'Mathematics · Factors', y: 'P6', title: 'Highest common factor (HCF)', sc: 'school',
    f: 'HCF(a, b) = the biggest number that divides both a and b', sum: 'The HCF is the largest number that goes exactly into two numbers. It helps share things into equal groups with nothing left over.',
    p: [['a', 'First number', 2, 200, 1, 24, ''], ['b', 'Second number', 2, 200, 1, 36, '']],
    o: (p) => [['HCF', gcd(p.a, p.b), ''], ['Groups of a', p.a / gcd(p.a, p.b), ''], ['Groups of b', p.b / gcd(p.a, p.b), '']], st: (p) => [`divide both by common factors until none are left`, `HCF(${p.a}, ${p.b}) = <b>${gcd(p.a, p.b)}</b>`],
    q: (p) => `What is the highest common factor of ${p.a} and ${p.b}?`, pr: ['HCF of 12 and 18?', ['6', '3', '36'], 0, '6 divides both; nothing bigger does.'],
    w: 'HCF = biggest number dividing both.', why: 'Packing, sharing and simplifying fractions use the HCF.',
    u: [U('Packing goods', 'Pack 24 mangoes and 36 oranges into identical bags with none left: 12 bags.'), U('Fractions', '24/36 simplifies to 2/3 by dividing by the HCF 12.'), U('Tiling', 'The largest square tile that fits a 24 × 36 floor exactly is 12 × 12.')],
    ex: [['Market', 'Equal fruit bags', '24 mangoes and 36 oranges are packed into identical bags.', { a: 24, b: 36 }, 'market'], ['School', 'Teams', '30 boys and 45 girls are put into equal mixed teams.', { a: 30, b: 45 }], ['Building', 'Square tiles', 'A floor is 120 cm by 80 cm. What is the largest square tile side?', { a: 120, b: 80 }, 'room']] });

  F({ id: 'lcm', s: 'computing', t: 'Mathematics · Multiples', y: 'P6', title: 'Lowest common multiple (LCM)', sc: 'road',
    f: 'LCM(a, b) = a × b ÷ HCF(a, b)', sum: 'The LCM is the smallest number that is a multiple of both numbers: when two repeating events happen together again.',
    p: [['a', 'First number', 2, 60, 1, 12, ''], ['b', 'Second number', 2, 60, 1, 18, '']],
    o: (p) => [['LCM', (p.a * p.b) / gcd(p.a, p.b), '']], st: (p) => [`HCF = ${gcd(p.a, p.b)}`, `LCM = ${p.a} × ${p.b} ÷ ${gcd(p.a, p.b)} = <b>${(p.a * p.b) / gcd(p.a, p.b)}</b>`],
    q: (p) => `What is the lowest common multiple of ${p.a} and ${p.b}?`, pr: ['Buses leave every 10 and 15 minutes. They next leave together after…', ['25 min', '30 min', '150 min'], 1, 'LCM(10, 15) = 30.'],
    w: 'LCM = a × b ÷ HCF.', why: 'Timetables, gears and fractions with different denominators use the LCM.',
    u: [U('Bus timetables', 'Two routes leaving every 10 and 15 minutes meet every 30 minutes.'), U('Adding fractions', '1/4 + 1/6 needs the common denominator 12.'), U('Medicine', 'Two medicines every 6 h and 8 h are taken together every 24 h.')],
    ex: [['Bus park', 'Two buses', 'Buses leave every 12 and 20 minutes.', { a: 12, b: 20 }], ['Clinic', 'Two medicines', 'Tablets every 6 hours and every 8 hours.', { a: 6, b: 8 }, 'clinic'], ['School', 'Bells', 'One bell rings every 9 minutes, another every 15.', { a: 9, b: 15 }, 'school']] });

  F({ id: 'add-fractions', s: 'computing', t: 'Mathematics · Fractions', y: 'P6', title: 'Adding fractions', sc: 'kitchen',
    f: 'a/b + c/d = (a·d + c·b) ÷ (b·d)', sum: 'To add fractions, give them the same bottom number first, then add the tops.',
    p: [['a', 'a (first top)', 1, 9, 1, 1, ''], ['b', 'b (first bottom)', 2, 12, 1, 2, ''], ['c', 'c (second top)', 1, 9, 1, 1, ''], ['d', 'd (second bottom)', 2, 12, 1, 3, '']],
    o: (p) => [['Sum (decimal)', p.a / p.b + p.c / p.d, ''], ['Sum (fraction)', `${(p.a * p.d + p.c * p.b) / gcd(p.a * p.d + p.c * p.b, p.b * p.d)}/${(p.b * p.d) / gcd(p.a * p.d + p.c * p.b, p.b * p.d)}`, '']],
    st: (p) => [`${p.a}/${p.b} + ${p.c}/${p.d} = ${p.a * p.d}/${p.b * p.d} + ${p.c * p.b}/${p.b * p.d}`, `= ${p.a * p.d + p.c * p.b}/${p.b * p.d} = <b>${f(p.a / p.b + p.c / p.d, 4)}</b>`],
    q: (p) => `Work out ${p.a}/${p.b} + ${p.c}/${p.d} as a decimal.`, tol: 0.01, pr: ['½ + ⅓ = ?', ['2/5', '5/6', '1/6'], 1, '3/6 + 2/6 = 5/6.'],
    w: 'Make the bottoms the same, then add the tops.', why: 'Recipes, land shares and time all combine fractions.',
    u: [U('Cooking', '½ cup of rice + ¼ cup = ¾ cup.'), U('Farming', 'Beans on ⅓ of a field and maize on ½ leaves ⅙ free.'), U('Time', '¼ hour + ½ hour = ¾ hour = 45 minutes.')],
    ex: [['Kitchen', 'Flour for mandazi', '½ kg of flour plus ¼ kg more.', { a: 1, b: 2, c: 1, d: 4 }], ['Farm', 'Planted land', 'Beans on ⅓ and maize on ½ of a field.', { a: 1, b: 3, c: 1, d: 2 }, 'farm'], ['Home', 'Water used', '⅖ of a tank on Monday and ⅓ on Tuesday.', { a: 2, b: 5, c: 1, d: 3 }, 'out']] });

  F({ id: 'decimal-percent', s: 'computing', t: 'Mathematics · Percentages', y: 'P6', title: 'Fractions, decimals and percentages', sc: 'school',
    f: 'percentage = (top ÷ bottom) × 100', sum: 'A fraction, a decimal and a percentage can describe the same amount. Divide, then multiply by 100.',
    p: [['a', 'Top number', 1, 100, 1, 3, ''], ['b', 'Bottom number', 1, 100, 1, 8, '']], ok: (p) => p.a <= p.b,
    o: (p) => [['Percentage', (100 * p.a) / p.b, '%'], ['Decimal', p.a / p.b, '']], st: (p) => [`${p.a} ÷ ${p.b} = ${f(p.a / p.b, 4)}`, `× 100 = <b>${f((100 * p.a) / p.b)} %</b>`],
    q: (p) => `Write ${p.a}/${p.b} as a percentage.`, tol: 0.01, pr: ['3/4 as a percentage is…', ['34 %', '75 %', '0.75 %'], 1, '0.75 × 100 = 75 %.'],
    w: 'Divide top by bottom, × 100.', why: 'Marks, survey results and battery levels are shown as percentages.',
    u: [U('Exam marks', '18 out of 25 = 72 %.'), U('Phone battery', 'The battery icon shows the fraction of charge as a percentage.'), U('Vaccination', 'Health reports give the percentage of children vaccinated.')],
    ex: [['School', 'Test score', 'A pupil scores 18 out of 25.', { a: 18, b: 25 }], ['Clinic', 'Vaccinated children', '45 of 50 children were vaccinated.', { a: 45, b: 50 }, 'clinic'], ['Phone', 'Battery', '3 of 8 bars are full.', { a: 3, b: 8 }, 'phone']] });

  F({ id: 'triangle-perimeter', s: 'computing', t: 'Mathematics · Measurement', y: 'P6', title: 'Perimeter of a triangle', sc: 'farm',
    f: 'P = a + b + c', sum: 'The perimeter of any shape is the total length of its sides.',
    p: [['a', 'Side a', 1, 100, 1, 30, 'm'], ['b', 'Side b', 1, 100, 1, 40, 'm'], ['c', 'Side c', 1, 100, 1, 50, 'm']], ok: (p) => p.a + p.b > p.c && p.a + p.c > p.b && p.b + p.c > p.a,
    o: (p) => [['Perimeter', p.a + p.b + p.c, 'm']], st: (p) => [`P = ${p.a} + ${p.b} + ${p.c} = <b>${p.a + p.b + p.c} m</b>`, '!The two shorter sides must add to more than the longest side, or no triangle can be made.'],
    q: (p) => `A triangular plot has sides ${p.a} m, ${p.b} m and ${p.c} m. How much fencing is needed?`, pr: ['Can sides 2, 3 and 10 make a triangle?', ['Yes', 'No', 'Only right-angled'], 1, '2 + 3 < 10.'],
    w: 'Add all three sides.', why: 'Fencing triangular plots and framing roofs need perimeters.',
    u: [U('Fencing', 'Corner plots are often triangular.'), U('Roof frames', 'Carpenters add rafter lengths for timber orders.'), U('Signs', 'Triangular road signs are edged with reflective tape.')],
    ex: [['Farm', 'Corner plot', 'A plot has sides 30 m, 40 m and 50 m.', { a: 30, b: 40, c: 50 }], ['Road', 'Big warning sign', 'A sign has three sides of 1 m.', { a: 1, b: 1, c: 1 }, 'road'], ['Garden', 'Flower bed', 'A bed has sides 3 m, 4 m and 6 m.', { a: 3, b: 4, c: 6 }, 'out']] });

  F({ id: 'savings-goal', s: 'computing', t: 'Mathematics · Money', y: 'P6', title: 'Saving towards a goal', sc: 'market',
    f: 'months = (goal − already saved) ÷ saving per month', sum: 'Divide the money still needed by what you save each period to see how long it takes.',
    p: [['g', 'Goal', 1000, 500000, 1000, 60000, 'RWF'], ['s', 'Already saved', 0, 200000, 1000, 10000, 'RWF'], ['m', 'Saved per month', 500, 50000, 500, 5000, 'RWF']], ok: (p) => p.s < p.g,
    o: (p) => [['Months needed', Math.ceil((p.g - p.s) / p.m), 'months']], st: (p) => [`still needed = ${p.g} − ${p.s} = ${p.g - p.s} RWF`, `${p.g - p.s} ÷ ${p.m} = ${f((p.g - p.s) / p.m)} → <b>${Math.ceil((p.g - p.s) / p.m)} months</b>`],
    q: (p) => `A pupil wants a ${p.g} RWF bicycle, has ${p.s} RWF and saves ${p.m} RWF a month. How many whole months until she can buy it?`, abs: 0.1, pr: ['Need 20 000 RWF, save 3 000 a month. Months?', ['6', '7', '8'], 1, '20 000 ÷ 3 000 = 6.7 → 7 months.'],
    w: 'Months = amount still needed ÷ monthly saving (round up).', why: 'Planning savings builds good money habits.',
    u: [U('Savings groups', 'Ibimina groups plan regular contributions towards goals.'), U('School fees', 'Families save monthly for the next term.'), U('Business', 'Traders save to buy stock or a stall.')],
    ex: [['School', 'New bicycle', 'Goal 60 000 RWF, saved 10 000, saving 5 000 a month.', { g: 60000, s: 10000, m: 5000 }], ['Home', 'Phone', 'Goal 80 000 RWF, saved 20 000, saving 7 500 a month.', { g: 80000, s: 20000, m: 7500 }, 'phone'], ['Market', 'Sewing machine', 'Goal 150 000 RWF, saved 0, saving 12 000 a month.', { g: 150000, s: 0, m: 12000 }]] });

  F({ id: 'budget', s: 'computing', t: 'Mathematics · Money', y: 'P6', title: 'Making a budget', sc: 'market',
    f: 'money left = income − (food + transport + other)', sum: 'A budget compares what comes in with what goes out. Money left over can be saved.',
    p: [['i', 'Income', 10000, 500000, 1000, 120000, 'RWF'], ['fo', 'Food', 0, 200000, 1000, 50000, 'RWF'], ['tr', 'Transport', 0, 100000, 1000, 15000, 'RWF'], ['ot', 'Other costs', 0, 200000, 1000, 30000, 'RWF']],
    o: (p) => [['Money left', p.i - p.fo - p.tr - p.ot, 'RWF'], ['Share saved', (100 * (p.i - p.fo - p.tr - p.ot)) / p.i, '%']], st: (p) => [`spent = ${p.fo} + ${p.tr} + ${p.ot} = ${p.fo + p.tr + p.ot} RWF`, `left = ${p.i} − ${p.fo + p.tr + p.ot} = <b>${p.i - p.fo - p.tr - p.ot} RWF</b>`],
    q: (p) => `A family earns ${p.i} RWF and spends ${p.fo} on food, ${p.tr} on transport and ${p.ot} on other things. How much is left?`, abs: 1, pr: ['A negative “money left” means…', ['saving', 'spending more than earned', 'nothing'], 1, 'Debt grows if spending exceeds income.'],
    w: 'Left = income − total spending.', why: 'Budgets help families and businesses avoid debt.',
    u: [U('Families', 'Budgets show where money goes each month.'), U('Schools', 'Schools budget for meals, books and repairs.'), U('Government', 'National budgets plan spending on health, roads and education.')],
    ex: [['Home', 'Family budget', 'Income 120 000; food 50 000; transport 15 000; other 30 000 RWF.', { i: 120000, fo: 50000, tr: 15000, ot: 30000 }], ['Market', 'Trader’s week', 'Takes 60 000; stock 35 000; transport 5 000; other 8 000 RWF.', { i: 60000, fo: 35000, tr: 5000, ot: 8000 }], ['School', 'Club budget', 'Gets 40 000; snacks 12 000; travel 20 000; other 3 000 RWF.', { i: 40000, fo: 12000, tr: 20000, ot: 3000 }, 'school']] });

  F({ id: 'time-difference', s: 'computing', t: 'Mathematics · Time', y: 'P6', title: 'How long between two times?', sc: 'road',
    f: 'duration = end time − start time', sum: 'Change both times to minutes after midnight, subtract, then change back to hours and minutes.',
    p: [['h1', 'Start hour (24-h)', 0, 23, 1, 7, 'h'], ['m1', 'Start minutes', 0, 55, 5, 30, 'min'], ['h2', 'End hour (24-h)', 0, 23, 1, 10, 'h'], ['m2', 'End minutes', 0, 55, 5, 15, 'min']], ok: (p) => p.h2 * 60 + p.m2 > p.h1 * 60 + p.m1,
    o: (p) => [['Duration', p.h2 * 60 + p.m2 - (p.h1 * 60 + p.m1), 'min']], st: (p) => [`start = ${p.h1 * 60 + p.m1} min, end = ${p.h2 * 60 + p.m2} min`, `duration = <b>${p.h2 * 60 + p.m2 - (p.h1 * 60 + p.m1)} min</b> (${Math.floor((p.h2 * 60 + p.m2 - (p.h1 * 60 + p.m1)) / 60)} h ${(p.h2 * 60 + p.m2 - (p.h1 * 60 + p.m1)) % 60} min)`],
    q: (p) => `A bus leaves at ${p.h1}:${String(p.m1).padStart(2, '0')} and arrives at ${p.h2}:${String(p.m2).padStart(2, '0')}. How many minutes is the journey?`, pr: ['From 8:45 to 10:15 is…', ['1 h 30 min', '1 h 70 min', '2 h 30 min'], 0, '90 minutes.'],
    w: 'Duration = end − start (in minutes).', why: 'Timetables, cooking and school periods all need durations.',
    u: [U('Bus journeys', 'Passengers plan connections from timetables.'), U('School periods', 'Lessons and breaks are planned in minutes.'), U('Sports', 'Match and race durations are recorded.')],
    ex: [['Bus park', 'Kigali to Musanze', 'Leaves 07:30, arrives 10:15.', { h1: 7, m1: 30, h2: 10, m2: 15 }], ['School', 'School day', 'Starts 07:00, ends 16:30.', { h1: 7, m1: 0, h2: 16, m2: 30 }, 'school'], ['Kitchen', 'Cooking beans', 'Put on at 11:20, ready at 13:05.', { h1: 11, m1: 20, h2: 13, m2: 5 }, 'kitchen']] });

  F({ id: 'mass-convert', s: 'computing', t: 'Mathematics · Measurement', y: 'P6', title: 'Converting units of mass', sc: 'market',
    f: 'grams = kg × 1 000 ; tonnes = kg ÷ 1 000', sum: '1 kg = 1 000 g and 1 tonne = 1 000 kg.',
    p: [['k', 'Mass', 0.1, 5000, 0.1, 2.5, 'kg']],
    o: (p) => [['Grams', p.k * 1000, 'g'], ['Tonnes', p.k / 1000, 't']], st: (p) => [`${f(p.k)} × 1 000 = <b>${f(p.k * 1000)} g</b>`, `${f(p.k)} ÷ 1 000 = ${f(p.k / 1000, 4)} t`],
    q: (p) => `How many grams are in ${f(p.k)} kg?`, pr: ['750 g is how many kg?', ['7.5 kg', '0.75 kg', '75 kg'], 1, '750 ÷ 1 000.'],
    w: 'kg × 1 000 = g; kg ÷ 1 000 = t.', why: 'Markets weigh in kg, recipes in g, lorries carry tonnes.',
    u: [U('Markets', 'Produce is sold per kg.'), U('Medicines', 'Doses are in mg and g.'), U('Lorries', 'Lorry loads are in tonnes.')],
    ex: [['Market', 'Bag of sugar', 'A 2.5 kg bag of sugar.', { k: 2.5 }], ['Farm', 'Coffee harvest', 'A cooperative harvests 3 500 kg of coffee cherries.', { k: 3500 }, 'farm'], ['Kitchen', 'Salt', 'A recipe uses 0.02 kg of salt.', { k: 0.02 }, 'kitchen']] });

  F({ id: 'volume-convert', s: 'computing', t: 'Mathematics · Capacity', y: 'P6', title: 'Litres and millilitres', sc: 'kitchen',
    f: 'mL = L × 1 000 ; cups (250 mL) = mL ÷ 250', sum: '1 litre = 1 000 millilitres. A cup holds about 250 mL.',
    p: [['L', 'Volume', 0.1, 50, 0.1, 1.5, 'L']],
    o: (p) => [['Millilitres', p.L * 1000, 'mL'], ['Cups of 250 mL', (p.L * 1000) / 250, '']], st: (p) => [`${f(p.L)} × 1 000 = <b>${f(p.L * 1000)} mL</b>`, `÷ 250 = ${f((p.L * 1000) / 250)} cups`],
    q: (p) => `How many millilitres are in ${f(p.L)} L?`, pr: ['How many 250 mL cups fill a 2 L jug?', ['4', '8', '20'], 1, '2 000 ÷ 250 = 8.'],
    w: 'L × 1 000 = mL.', why: 'Drinks, medicines and fuel are measured in L and mL.',
    u: [U('Medicine', 'Syrups are dosed in mL (5 mL spoon).'), U('Drinks', 'Bottles are labelled 500 mL or 1.5 L.'), U('Fuel', 'Moto tanks hold about 10–15 L.')],
    ex: [['Shop', 'Bottle of water', 'A 1.5 L bottle of water.', { L: 1.5 }, 'market'], ['Clinic', 'Syrup bottle', 'A 0.1 L bottle of cough syrup.', { L: 0.1 }, 'clinic'], ['Home', 'Jerrycan', 'A 20 L jerrycan.', { L: 20 }, 'out']] });

  F({ id: 'tiles-needed', s: 'computing', t: 'Mathematics · Area', y: 'P6', title: 'How many tiles?', sc: 'room',
    f: 'tiles = floor area ÷ area of one tile', sum: 'Divide the floor area by one tile’s area, and round up because part tiles still need a whole tile.',
    p: [['l', 'Floor length', 1, 20, 0.5, 5, 'm'], ['w', 'Floor width', 1, 20, 0.5, 4, 'm'], ['t', 'Tile side', 10, 100, 5, 40, 'cm']],
    o: (p) => [['Tiles needed', Math.ceil((p.l * p.w) / (p.t / 100) ** 2), ''], ['Floor area', p.l * p.w, 'm²']], st: (p) => [`floor = ${f(p.l)} × ${f(p.w)} = ${f(p.l * p.w)} m²`, `tile = ${f(p.t / 100)}² = ${f((p.t / 100) ** 2, 4)} m²`, `${f(p.l * p.w)} ÷ ${f((p.t / 100) ** 2, 4)} = ${f((p.l * p.w) / (p.t / 100) ** 2)} → <b>${Math.ceil((p.l * p.w) / (p.t / 100) ** 2)} tiles</b>`],
    q: (p) => `A floor is ${f(p.l)} m by ${f(p.w)} m. Square tiles are ${p.t} cm wide. How many tiles are needed?`, abs: 0.5, pr: ['A 2 m × 2 m floor with 50 cm tiles needs…', ['4', '16', '8'], 1, '4 m² ÷ 0.25 m² = 16.'],
    w: 'Tiles = floor area ÷ tile area (round up).', why: 'Builders order tiles, bricks and paving this way.',
    u: [U('Building', 'Tilers add about 10 % extra for cuts and breakages.'), U('Schools', 'Classroom floors are tiled to be easy to clean.'), U('Paving', 'Compound paving blocks are counted from area.')],
    ex: [['Home', 'Living room', 'A 5 m × 4 m room with 40 cm tiles.', { l: 5, w: 4, t: 40 }], ['School', 'Classroom', 'An 8 m × 6 m classroom with 50 cm tiles.', { l: 8, w: 6, t: 50 }, 'school'], ['Clinic', 'Small room', 'A 3 m × 2.5 m room with 30 cm tiles.', { l: 3, w: 2.5, t: 30 }, 'clinic']] });

  F({ id: 'fence-posts', s: 'computing', t: 'Mathematics · Measurement', y: 'P6', title: 'Fence posts around a field', sc: 'farm',
    f: 'posts = perimeter ÷ gap between posts', sum: 'Around a closed shape, the number of posts equals the perimeter divided by the gap between them.',
    p: [['l', 'Length', 5, 200, 5, 40, 'm'], ['w', 'Width', 5, 200, 5, 30, 'm'], ['g', 'Gap between posts', 1, 10, 0.5, 2, 'm']],
    o: (p) => [['Posts', Math.ceil((2 * (p.l + p.w)) / p.g), ''], ['Perimeter', 2 * (p.l + p.w), 'm']], st: (p) => [`perimeter = 2 × (${p.l} + ${p.w}) = ${2 * (p.l + p.w)} m`, `posts = ${2 * (p.l + p.w)} ÷ ${f(p.g)} = <b>${Math.ceil((2 * (p.l + p.w)) / p.g)}</b>`],
    q: (p) => `A field is ${p.l} m by ${p.w} m. Posts are placed every ${f(p.g)} m around it. How many posts are needed?`, abs: 0.5, pr: ['A 10 m × 10 m pen with posts every 2 m needs…', ['20 posts', '21 posts', '40 posts'], 0, '40 m ÷ 2 = 20 (closed loop).'],
    w: 'Posts = perimeter ÷ gap (for a closed loop).', why: 'Farmers and builders estimate posts, poles and pillars.',
    u: [U('Cattle pens', 'Farmers fence paddocks with posts every few metres.'), U('Tree planting', 'Trees along a boundary use the same counting.'), U('Street lights', 'Light poles along a ring road are counted this way.')],
    ex: [['Farm', 'Cattle paddock', 'A 40 m × 30 m paddock with posts every 2 m.', { l: 40, w: 30, g: 2 }], ['School', 'School compound', 'A 100 m × 60 m compound with posts every 2.5 m.', { l: 100, w: 60, g: 2.5 }, 'school'], ['Garden', 'Vegetable garden', 'A 10 m × 6 m garden with posts every 1 m.', { l: 10, w: 6, g: 1 }]] });

  F({ id: 'plant-spacing', s: 'computing', t: 'Mathematics · Area', y: 'P6', title: 'How many plants fit in a field?', sc: 'farm',
    f: 'plants = (length ÷ spacing) × (width ÷ spacing)', sum: 'Crops are planted in a grid. Divide each side by the spacing to find rows and plants per row.',
    p: [['l', 'Field length', 5, 100, 1, 20, 'm'], ['w', 'Field width', 5, 100, 1, 10, 'm'], ['s', 'Spacing', 0.2, 3, 0.05, 0.5, 'm']],
    o: (p) => [['Plants', Math.floor(p.l / p.s) * Math.floor(p.w / p.s), ''], ['Rows', Math.floor(p.w / p.s), '']], st: (p) => [`per row = ${p.l} ÷ ${f(p.s)} = ${Math.floor(p.l / p.s)}`, `rows = ${p.w} ÷ ${f(p.s)} = ${Math.floor(p.w / p.s)}`, `plants = <b>${Math.floor(p.l / p.s) * Math.floor(p.w / p.s)}</b>`],
    q: (p) => `Maize is planted every ${f(p.s)} m in a ${p.l} m × ${p.w} m field. How many plants fit?`, abs: 0.5, pr: ['Halving the spacing makes the number of plants…', ['double', 'four times', 'half'], 1, 'Twice as many in each direction.'],
    w: 'Plants = (length ÷ spacing) × (width ÷ spacing).', why: 'Farmers buy the right amount of seed and avoid overcrowding.',
    u: [U('Maize', 'Maize is often spaced about 75 cm × 25 cm.'), U('Coffee', 'Coffee trees are spaced so each gets enough light.'), U('Tree nurseries', 'Seedling beds are planned in grids.')],
    ex: [['Farm', 'Bean field', 'A 20 m × 10 m field, spacing 0.5 m.', { l: 20, w: 10, s: 0.5 }], ['Farm', 'Cassava', 'A 30 m × 30 m plot, spacing 1 m.', { l: 30, w: 30, s: 1 }], ['School', 'School garden', 'A 6 m × 4 m bed of cabbages, spacing 0.4 m.', { l: 6, w: 4, s: 0.4 }, 'school']] });

  F({ id: 'paint-needed', s: 'computing', t: 'Mathematics · Area', y: 'P6', title: 'How much paint?', sc: 'room',
    f: 'litres = wall area × coats ÷ coverage per litre', sum: 'Paint tins say how many square metres one litre covers. Multiply the area by the number of coats and divide.',
    p: [['a', 'Wall area', 5, 300, 5, 40, 'm²'], ['c', 'Coats', 1, 3, 1, 2, ''], ['k', 'Coverage', 5, 15, 1, 10, 'm²/L']],
    o: (p) => [['Paint needed', (p.a * p.c) / p.k, 'L']], st: (p) => [`area to cover = ${p.a} × ${p.c} = ${p.a * p.c} m²`, `paint = ${p.a * p.c} ÷ ${p.k} = <b>${f((p.a * p.c) / p.k)} L</b>`],
    q: (p) => `Walls of ${p.a} m² get ${p.c} coat(s). One litre covers ${p.k} m². How many litres are needed?`, pr: ['40 m², 2 coats, 10 m²/L →', ['4 L', '8 L', '20 L'], 1, '80 ÷ 10 = 8 L.'],
    w: 'Litres = area × coats ÷ coverage.', why: 'Painters estimate cost before buying paint.',
    u: [U('Homes', 'Families repaint walls before holidays.'), U('Schools', 'Classrooms are painted during school breaks.'), U('Shops', 'Shop fronts are painted with weatherproof paint.')],
    ex: [['Home', 'Bedroom', '35 m² of walls, 2 coats, 10 m²/L.', { a: 35, c: 2, k: 10 }], ['School', 'Classroom', '120 m², 2 coats, 12 m²/L.', { a: 120, c: 2, k: 12 }, 'school'], ['Market', 'Shop front', '20 m², 3 coats, 8 m²/L.', { a: 20, c: 3, k: 8 }]] });

  F({ id: 'travel-time', s: 'computing', t: 'Mathematics · Rates', y: 'P6', title: 'Travel time', sc: 'road',
    f: 'time = distance ÷ speed', sum: 'Rearranging speed = distance ÷ time tells you how long a journey takes.',
    p: [['d', 'Distance', 1, 400, 1, 90, 'km'], ['v', 'Average speed', 3, 100, 1, 45, 'km/h']],
    o: (p) => [['Time', p.d / p.v, 'h'], ['In minutes', (60 * p.d) / p.v, 'min']], st: (p) => [`t = ${p.d} ÷ ${p.v} = <b>${f(p.d / p.v)} h</b>`, `= ${f((60 * p.d) / p.v)} min`],
    q: (p) => `A bus travels ${p.d} km at an average of ${p.v} km/h. How many hours does it take?`, tol: 0.01, pr: ['Walking 6 km at 4 km/h takes…', ['1.5 h', '24 h', '0.67 h'], 0, '6 ÷ 4 = 1.5 h.'],
    w: 'Time = distance ÷ speed.', why: 'Planning trips to school, market or hospital.',
    u: [U('Bus travel', 'Kigali–Huye (about 135 km) takes about 3 hours.'), U('Walking to school', 'Pupils plan when to leave home.'), U('Ambulances', 'Health planners estimate how fast ambulances can reach villages.')],
    ex: [['Bus park', 'Kigali to Huye', '135 km at 45 km/h.', { d: 135, v: 45 }], ['School', 'Walk to school', '3 km at 5 km/h.', { d: 3, v: 5 }, 'school'], ['Road', 'Moto delivery', '24 km at 40 km/h.', { d: 24, v: 40 }]] });

  F({ id: 'thunder-distance', s: 'physics', t: 'Sound · Lightning', y: 'P6', title: 'How far away is the lightning?', sc: 'night',
    f: 'distance = 340 m/s × time between flash and thunder', sum: 'Light arrives almost instantly but sound travels 340 m every second. Count the seconds to the thunder.',
    p: [['t', 'Seconds between flash and thunder', 0.5, 30, 0.5, 6, 's']],
    o: (p) => [['Distance', 340 * p.t, 'm'], ['In km', (340 * p.t) / 1000, 'km']], st: (p) => [`d = 340 × ${f(p.t)} = <b>${f(340 * p.t)} m</b>`, '!Rule of thumb: 3 seconds ≈ 1 km. Under 30 s, go indoors.'],
    q: (p) => `You count ${f(p.t)} s between a lightning flash and the thunder. How far away is the storm (m)?`, pr: ['9 seconds between flash and thunder ≈', ['3 km', '9 km', '300 m'], 0, '9 × 340 ≈ 3 060 m.'],
    w: 'Distance = 340 × seconds.', an: 'Like seeing a friend clap far away before you hear it.', why: 'Rwanda has some of the highest lightning rates in the world; knowing distance keeps people safe.',
    u: [U('Lightning safety', 'If thunder follows in less than 30 s, go into a building and stay off open fields.'), U('Sports matches', 'Games stop when storms approach.'), U('Fireworks and blasting', 'Quarries estimate distance to blasts the same way.')],
    ex: [['Village', 'Approaching storm', 'You count 6 seconds.', { t: 6 }], ['School', 'Playground', 'Thunder comes 3 seconds after the flash.', { t: 3 }, 'school'], ['Hills', 'Distant storm', 'You count 15 seconds.', { t: 15 }, 'out']] });

  F({ id: 'shadow-height', s: 'physics', t: 'Light · Shadows', y: 'P6', title: 'Measuring height with shadows', sc: 'out',
    f: 'height = stick height × tree shadow ÷ stick shadow', sum: 'At the same moment, every object’s shadow is the same multiple of its height (similar triangles).',
    p: [['h', 'Stick height', 0.5, 2, 0.1, 1, 'm'], ['s', 'Stick shadow', 0.2, 4, 0.1, 0.8, 'm'], ['S', 'Tree shadow', 1, 50, 0.5, 12, 'm']],
    o: (p) => [['Tree height', (p.h * p.S) / p.s, 'm']], st: (p) => [`ratio = ${f(p.S)} ÷ ${f(p.s)} = ${f(p.S / p.s)}`, `height = ${f(p.h)} × ${f(p.S / p.s)} = <b>${f((p.h * p.S) / p.s)} m</b>`],
    q: (p) => `A ${f(p.h)} m stick casts a ${f(p.s)} m shadow while a tree casts ${f(p.S)} m. How tall is the tree?`, tol: 0.01, pr: ['A 1 m stick has a 2 m shadow; a pole has a 10 m shadow. Pole height?', ['5 m', '20 m', '10 m'], 0, '1 × 10 ÷ 2 = 5 m.'],
    w: 'Height ÷ shadow is the same for everything at the same time.', why: 'You can measure tall things without climbing.',
    u: [U('Thales of Miletus', 'Thales measured the height of a pyramid using shadows.'), U('Forestry', 'Foresters estimate tree heights for timber.'), U('School projects', 'Pupils measure flagpoles and buildings.')],
    ex: [['School', 'Flagpole', 'A 1 m stick casts 0.8 m; the flagpole casts 8 m.', { h: 1, s: 0.8, S: 8 }, 'school'], ['Forest', 'Eucalyptus tree', 'A 1.5 m stick casts 1.2 m; the tree casts 20 m.', { h: 1.5, s: 1.2, S: 20 }], ['Town', 'Mast', 'A 1 m stick casts 0.5 m; a mast casts 15 m.', { h: 1, s: 0.5, S: 15 }, 'power']] });

  F({ id: 'solar-charge', s: 'physics', t: 'Energy · Solar power', y: 'P6', title: 'Charging a battery with a solar panel', sc: 'out',
    f: 'hours = battery energy (Wh) ÷ panel power (W)', sum: 'A battery stores energy in watt-hours. A panel giving P watts in full sun fills it in about energy ÷ power hours.',
    p: [['E', 'Battery energy', 5, 2000, 5, 120, 'Wh'], ['P', 'Panel power in sun', 5, 500, 5, 30, 'W']],
    o: (p) => [['Charging time', p.E / p.P, 'h']], st: (p) => [`t = ${p.E} ÷ ${p.P} = <b>${f(p.E / p.P)} h</b> of full sunshine`],
    q: (p) => `A ${p.E} Wh battery is charged by a panel giving ${p.P} W. How many hours of full sun are needed?`, tol: 0.01, pr: ['A 60 Wh battery and a 20 W panel need…', ['3 h', '1 200 h', '40 h'], 0, '60 ÷ 20 = 3 h.'],
    w: 'Hours = Wh ÷ W.', why: 'Off-grid homes and schools rely on solar kits.',
    u: [U('Solar home kits', 'Many Rwandan households use small solar kits for lights and phones.'), U('Health centres', 'Solar powers fridges for vaccines.'), U('Schools', 'Solar charges tablets and laptops.')],
    ex: [['Home', 'Solar kit', 'A 120 Wh battery with a 30 W panel.', { E: 120, P: 30 }], ['Clinic', 'Vaccine fridge battery', 'A 1 200 Wh battery with a 300 W panel.', { E: 1200, P: 300 }, 'clinic'], ['Phone', 'Power bank', 'A 40 Wh power bank with a 10 W panel.', { E: 40, P: 10 }, 'phone']] });

  F({ id: 'water-mass', s: 'physics', t: 'Measurement · Mass and volume', y: 'P6', title: 'How heavy is water?', sc: 'out',
    f: 'mass (kg) = volume (L) × 1 kg/L', sum: 'One litre of water has a mass of about 1 kg. A 20 L jerrycan of water weighs about 20 kg.',
    p: [['V', 'Volume of water', 0.5, 1000, 0.5, 20, 'L']],
    o: (p) => [['Mass', p.V, 'kg'], ['Weight', p.V * 10, 'N']], st: (p) => [`mass = ${f(p.V)} L × 1 kg/L = <b>${f(p.V)} kg</b>`, `weight ≈ ${f(p.V * 10)} N`],
    q: (p) => `What is the mass of ${f(p.V)} L of water?`, pr: ['A full 20 L jerrycan of water weighs about…', ['2 kg', '20 kg', '200 kg'], 1, '1 L ≈ 1 kg.'],
    w: '1 L of water ≈ 1 kg.', why: 'Carrying water is heavy work; tanks and roofs must support water weight.',
    u: [U('Fetching water', 'Children often carry 20 kg jerrycans; shorter distances to taps matter.'), U('Water tanks', 'A 5 000 L tank holds 5 tonnes of water and needs a strong base.'), U('Cooking', 'Recipes can measure water by weight or volume.')],
    ex: [['Village', 'Jerrycan', 'A 20 L jerrycan of water.', { V: 20 }], ['School', 'Rainwater tank', 'A 1 000 L tank full of water.', { V: 1000 }, 'school'], ['Kitchen', 'Cooking pot', 'A pot holds 5 L of water.', { V: 5 }, 'kitchen']] });

  F({ id: 'pulse-rate', s: 'computing', t: 'Mathematics · Rates', y: 'P6', title: 'Pulse rate (beats per minute)', sc: 'clinic',
    f: 'beats per minute = beats counted × (60 ÷ seconds counted)', sum: 'Count heartbeats for a short time and scale up to one minute.',
    p: [['b', 'Beats counted', 5, 60, 1, 20, ''], ['s', 'Seconds counted', 10, 60, 5, 15, 's']],
    o: (p) => [['Pulse rate', (p.b * 60) / p.s, 'bpm']], st: (p) => [`${p.b} × (60 ÷ ${p.s}) = <b>${f((p.b * 60) / p.s)} beats per minute</b>`],
    q: (p) => `You count ${p.b} beats in ${p.s} seconds. What is the pulse rate per minute?`, pr: ['18 beats in 15 seconds →', ['72 bpm', '18 bpm', '90 bpm'], 0, '18 × 4 = 72.'],
    w: 'Rate per minute = count × 60 ÷ seconds.', why: 'Health workers check pulse; athletes track fitness.',
    u: [U('Health checks', 'A resting adult pulse is usually 60–100 bpm.'), U('Sport', 'Pulse rises during exercise and falls with fitness.'), U('Community health workers', 'Counting breaths per minute helps detect pneumonia in children.')],
    ex: [['Clinic', 'Resting pulse', '18 beats in 15 s.', { b: 18, s: 15 }], ['Sport', 'After running', '40 beats in 20 s.', { b: 40, s: 20 }, 'sport'], ['Clinic', 'Child breathing', '12 breaths in 15 s.', { b: 12, s: 15 }]] });

  F({ id: 'food-energy', s: 'chemistry', t: 'Food and nutrition', y: 'P6', title: 'Energy in food', sc: 'kitchen',
    f: 'kcal = 4 × carbohydrate + 4 × protein + 9 × fat (grams)', sum: 'Carbohydrates and proteins give about 4 kcal per gram; fats give about 9 kcal per gram.',
    p: [['c', 'Carbohydrate', 0, 150, 1, 45, 'g'], ['pr', 'Protein', 0, 60, 1, 10, 'g'], ['fa', 'Fat', 0, 50, 1, 5, 'g']],
    o: (p) => [['Energy', 4 * p.c + 4 * p.pr + 9 * p.fa, 'kcal'], ['In kJ', 4.184 * (4 * p.c + 4 * p.pr + 9 * p.fa), 'kJ']], st: (p) => [`4 × ${p.c} + 4 × ${p.pr} + 9 × ${p.fa}`, `= <b>${4 * p.c + 4 * p.pr + 9 * p.fa} kcal</b>`],
    q: (p) => `A meal has ${p.c} g of carbohydrate, ${p.pr} g of protein and ${p.fa} g of fat. How many kcal does it give?`, pr: ['Which gives most energy per gram?', ['Carbohydrate', 'Protein', 'Fat'], 2, 'Fat: 9 kcal/g.'],
    w: 'Energy = 4C + 4P + 9F.', why: 'A balanced diet gives enough energy and nutrients for growth.',
    u: [U('School feeding', 'School meals are planned to give children enough energy.'), U('Food labels', 'Labels show kcal per serving.'), U('Nutrition programmes', 'Health workers plan meals for malnourished children.')],
    ex: [['Kitchen', 'Plate of rice and beans', '60 g carbohydrate, 12 g protein, 4 g fat.', { c: 60, pr: 12, fa: 4 }], ['School', 'Porridge', '40 g carbohydrate, 8 g protein, 6 g fat.', { c: 40, pr: 8, fa: 6 }, 'school'], ['Home', 'Glass of milk', '12 g carbohydrate, 8 g protein, 8 g fat.', { c: 12, pr: 8, fa: 8 }]] });

  F({ id: 'ors-recipe', s: 'chemistry', t: 'Solutions · Health', y: 'P6', title: 'Making oral rehydration solution', sc: 'clinic',
    f: 'salt = 2.6 g × litres ; sugar = 13.5 g × litres', sum: 'The WHO ORS recipe uses about 2.6 g of salt and 13.5 g of glucose per litre of clean water. Scaling the recipe keeps the right concentration.',
    p: [['L', 'Clean water', 0.25, 5, 0.25, 1, 'L']],
    o: (p) => [['Salt', 2.6 * p.L, 'g'], ['Sugar (glucose)', 13.5 * p.L, 'g']], st: (p) => [`salt = 2.6 × ${f(p.L)} = <b>${f(2.6 * p.L)} g</b>`, `sugar = 13.5 × ${f(p.L)} = ${f(13.5 * p.L)} g`, '!Packets of ORS from a health centre are the safest way to get the mix right.'],
    q: (p) => `How many grams of salt are needed for ${f(p.L)} L of ORS (2.6 g per litre)?`, pr: ['Doubling the water but not the salt makes the drink…', ['too weak', 'too strong', 'the same'], 0, 'Concentration halves.'],
    w: 'Amount = amount per litre × litres.', why: 'ORS saves children’s lives during diarrhoea.',
    u: [U('Health centres', 'ORS and zinc are the first treatment for diarrhoea.'), U('Community health workers', 'CHWs teach families to prepare ORS correctly.'), U('Sports drinks', 'Sports drinks also replace salts lost in sweat.')],
    ex: [['Clinic', 'One litre', 'Prepare 1 L of ORS.', { L: 1 }], ['Home', 'Half litre', 'Prepare 0.5 L for a small child.', { L: 0.5 }, 'kitchen'], ['School', 'Sports day', 'Prepare 5 L for an athletics team.', { L: 5 }, 'sport']] });

  F({ id: 'air-oxygen', s: 'chemistry', t: 'Air', y: 'P6', title: 'How much oxygen is in a room?', sc: 'room',
    f: 'oxygen = room volume × 21 %', sum: 'Air is about 78 % nitrogen, 21 % oxygen and 1 % other gases.',
    p: [['l', 'Length', 2, 15, 0.5, 6, 'm'], ['w', 'Width', 2, 15, 0.5, 5, 'm'], ['h', 'Height', 2, 5, 0.1, 3, 'm']],
    o: (p) => [['Oxygen', p.l * p.w * p.h * 0.21, 'm³'], ['Nitrogen', p.l * p.w * p.h * 0.78, 'm³']], st: (p) => [`room = ${f(p.l)} × ${f(p.w)} × ${f(p.h)} = ${f(p.l * p.w * p.h)} m³`, `oxygen = × 0.21 = <b>${f(p.l * p.w * p.h * 0.21)} m³</b>`],
    q: (p) => `A room is ${f(p.l)} m × ${f(p.w)} m × ${f(p.h)} m. What volume of oxygen does it contain?`, tol: 0.01, pr: ['Most of the air is…', ['oxygen', 'nitrogen', 'carbon dioxide'], 1, 'About 78 % nitrogen.'],
    w: 'Oxygen = volume × 0.21.', why: 'Fires and charcoal stoves use up oxygen; rooms need ventilation.',
    u: [U('Charcoal safety', 'Burning charcoal in a closed room uses oxygen and makes deadly carbon monoxide.'), U('Hospitals', 'Patients may need extra oxygen.'), U('Classrooms', 'Crowded rooms need windows open for fresh air.')],
    ex: [['Home', 'Bedroom', 'A 4 m × 3 m × 2.8 m bedroom.', { l: 4, w: 3, h: 2.8 }], ['School', 'Classroom', 'A 9 m × 7 m × 3.2 m classroom.', { l: 9, w: 7, h: 3.2 }, 'school'], ['Kitchen', 'Small kitchen', 'A 3 m × 2.5 m × 2.5 m kitchen.', { l: 3, w: 2.5, h: 2.5 }, 'kitchen']] });

  F({ id: 'candle-burn', s: 'chemistry', t: 'Burning', y: 'P6', title: 'How long does a candle burn?', sc: 'night',
    f: 'time = mass of wax ÷ wax burned per hour', sum: 'Wax is a fuel. It burns at a steady rate, so the burning time is mass ÷ rate.',
    p: [['m', 'Wax mass', 10, 500, 5, 80, 'g'], ['r', 'Burn rate', 2, 20, 0.5, 8, 'g/h']],
    o: (p) => [['Burning time', p.m / p.r, 'h']], st: (p) => [`t = ${p.m} ÷ ${f(p.r)} = <b>${f(p.m / p.r)} h</b>`],
    q: (p) => `A candle has ${p.m} g of wax and burns ${f(p.r)} g per hour. How long will it last?`, tol: 0.01, pr: ['When a candle burns, the wax…', ['disappears completely', 'becomes carbon dioxide and water vapour', 'turns into light only'], 1, 'Wax reacts with oxygen.'],
    w: 'Time = mass ÷ rate.', why: 'It shows that burning uses fuel at a rate, like charcoal or petrol.',
    u: [U('Power cuts', 'Families plan candle use during outages.'), U('Fuel planning', 'Charcoal and kerosene are used at similar steady rates.'), U('Safety', 'Never leave candles burning unattended.')],
    ex: [['Home', 'Evening candle', '80 g of wax, burning 8 g/h.', { m: 80, r: 8 }], ['Church', 'Big candle', '400 g of wax, burning 10 g/h.', { m: 400, r: 10 }, 'room'], ['Party', 'Small candle', '20 g of wax, burning 5 g/h.', { m: 20, r: 5 }, 'room']] });

  F({ id: 'fertiliser-amount', s: 'chemistry', t: 'Soil and fertilisers', y: 'P6', title: 'Fertiliser for a field', sc: 'farm',
    f: 'fertiliser = rate (kg per hectare) × area (hectares)', sum: 'Fertiliser bags give a rate in kg per hectare. 1 hectare = 10 000 m².',
    p: [['r', 'Recommended rate', 25, 300, 5, 100, 'kg/ha'], ['a', 'Field area', 100, 20000, 100, 2500, 'm²']],
    o: (p) => [['Fertiliser', (p.r * p.a) / 10000, 'kg']], st: (p) => [`area = ${p.a} ÷ 10 000 = ${f(p.a / 10000, 4)} ha`, `fertiliser = ${p.r} × ${f(p.a / 10000, 4)} = <b>${f((p.r * p.a) / 10000)} kg</b>`],
    q: (p) => `The recommended rate is ${p.r} kg/ha. How much fertiliser is needed for ${p.a} m²?`, pr: ['100 kg/ha on 5 000 m² →', ['50 kg', '500 kg', '5 kg'], 0, '0.5 ha × 100 = 50 kg.'],
    w: 'Amount = rate × hectares.', why: 'Too little fertiliser wastes the season; too much harms soil and rivers.',
    u: [U('Crop intensification', 'Farmers get subsidised fertiliser and advice on the right rates.'), U('Rivers and lakes', 'Excess fertiliser washes into lakes and feeds algae.'), U('Cooperatives', 'Cooperatives order fertiliser for all members by area.')],
    ex: [['Farm', 'Maize field', '100 kg/ha of DAP on 2 500 m².', { r: 100, a: 2500 }], ['Farm', 'Potato plot', '300 kg/ha of NPK on 1 000 m².', { r: 300, a: 1000 }], ['School', 'School garden', '50 kg/ha of urea on 200 m².', { r: 50, a: 200 }, 'school']] });

  F({ id: 'planet-weight', s: 'physics', t: 'Forces · Gravity', y: 'P6', title: 'Your weight on other planets', sc: 'space',
    f: 'weight = mass × g (g depends on the planet)', sum: 'Your mass stays the same everywhere, but your weight depends on the gravity of the planet.',
    p: [['m', 'Your mass', 10, 120, 1, 40, 'kg'], ['g', 'Gravity (Earth 9.8, Moon 1.6, Mars 3.7, Jupiter 24.8)', 1.6, 24.8, 0.1, 9.8, 'N/kg']],
    o: (p) => [['Weight', p.m * p.g, 'N']], st: (p) => [`W = ${p.m} × ${f(p.g)} = <b>${f(p.m * p.g)} N</b>`],
    q: (p) => `A ${p.m} kg pupil stands on a world with g = ${f(p.g)} N/kg. What is her weight?`, tol: 0.01, pr: ['On the Moon your mass is…', ['smaller', 'the same', 'bigger'], 1, 'Mass does not change; weight does.'],
    w: 'Weight = mass × gravity.', why: 'Astronauts train for different gravity; engineers design landers.',
    u: [U('Moon landings', 'Astronauts bounced on the Moon because their weight was ⅙ of Earth’s.'), U('Mars rovers', 'Rovers are designed for Mars gravity.'), U('Scales', 'Bathroom scales measure weight and convert to mass.')],
    ex: [['Earth', 'At school', 'A 40 kg pupil on Earth (9.8).', { m: 40, g: 9.8 }, 'school'], ['Moon', 'On the Moon', 'The same pupil on the Moon (1.6).', { m: 40, g: 1.6 }], ['Jupiter', 'On Jupiter', 'The pupil on Jupiter (24.8).', { m: 40, g: 24.8 }]] });

  F({ id: 'mixing-temperature', s: 'physics', t: 'Heat · Mixing', y: 'P6', title: 'Mixing hot and cold water', sc: 'kitchen',
    f: 'T = (m₁T₁ + m₂T₂) ÷ (m₁ + m₂)', sum: 'When hot and cold water mix, the hot water loses heat and the cold gains it. The result is a weighted average.',
    p: [['m1', 'Hot water', 0.1, 10, 0.1, 2, 'kg'], ['T1', 'Hot temperature', 30, 100, 1, 90, '°C'], ['m2', 'Cold water', 0.1, 10, 0.1, 3, 'kg'], ['T2', 'Cold temperature', 0, 40, 1, 20, '°C']],
    o: (p) => [['Final temperature', (p.m1 * p.T1 + p.m2 * p.T2) / (p.m1 + p.m2), '°C']], st: (p) => [`(${f(p.m1)} × ${p.T1} + ${f(p.m2)} × ${p.T2}) ÷ ${f(p.m1 + p.m2)}`, `= <b>${f((p.m1 * p.T1 + p.m2 * p.T2) / (p.m1 + p.m2))} °C</b>`],
    q: (p) => `${f(p.m1)} kg of water at ${p.T1} °C is mixed with ${f(p.m2)} kg at ${p.T2} °C. What is the final temperature?`, tol: 0.01, pr: ['Equal amounts at 80 °C and 20 °C give…', ['50 °C', '100 °C', '60 °C'], 0, 'Average of 80 and 20.'],
    w: 'Final temperature = weighted average.', why: 'Bathing water, baby milk and cooking all mix temperatures.',
    u: [U('Bathing babies', 'Parents mix hot and cold water to about 37 °C.'), U('Cooking', 'Cooks add cold water to cool food quickly.'), U('Factories', 'Industry mixes streams to reach a target temperature.')],
    ex: [['Home', 'Bath water', '2 kg at 90 °C with 3 kg at 20 °C.', { m1: 2, T1: 90, m2: 3, T2: 20 }], ['Kitchen', 'Tea', '0.2 kg at 95 °C with 0.05 kg milk at 10 °C.', { m1: 0.2, T1: 95, m2: 0.05, T2: 10 }], ['Clinic', 'Baby bath', '1 kg at 60 °C with 2 kg at 25 °C.', { m1: 1, T1: 60, m2: 2, T2: 25 }, 'clinic']] });

  F({ id: 'raft-load', s: 'physics', t: 'Floating', y: 'P6', title: 'How much can a raft carry?', sc: 'lake',
    f: 'load = volume of raft × 1 000 kg/m³ − raft mass', sum: 'A raft can push aside at most its own volume of water. That much water’s mass, minus the raft’s own mass, is the load it can carry.',
    p: [['V', 'Raft volume', 0.1, 5, 0.05, 0.6, 'm³'], ['m', 'Raft mass', 10, 1000, 10, 200, 'kg']], ok: (p) => p.V * 1000 > p.m,
    o: (p) => [['Maximum load', p.V * 1000 - p.m, 'kg']], st: (p) => [`water pushed aside when fully under = ${f(p.V)} × 1 000 = ${f(p.V * 1000)} kg`, `load = ${f(p.V * 1000)} − ${p.m} = <b>${f(p.V * 1000 - p.m)} kg</b>`],
    q: (p) => `A raft of volume ${f(p.V)} m³ has a mass of ${p.m} kg. What is the greatest load before it sinks?`, abs: 1, pr: ['Floating boats push aside water equal to…', ['their volume always', 'their own weight', 'nothing'], 1, 'Floating: upthrust = weight.'],
    w: 'Load = volume × 1 000 − own mass.', why: 'Boats on lakes must not be overloaded.',
    u: [U('Lake Kivu boats', 'Boats have a maximum passenger load for safety.'), U('Bamboo rafts', 'Rafts are built from light materials to carry more.'), U('Life jackets', 'Foam gives extra volume so the body floats.')],
    ex: [['Lake', 'Bamboo raft', 'A 0.6 m³ raft with mass 200 kg.', { V: 0.6, m: 200 }], ['Lake', 'Small boat', 'A boat of 2 m³ volume and 500 kg mass.', { V: 2, m: 500 }], ['River', 'Plastic drum raft', 'Drums giving 1.2 m³ with mass 80 kg.', { V: 1.2, m: 80 }]] });

  F({ id: 'needed-score', s: 'computing', t: 'Mathematics · Averages', y: 'P6', title: 'What mark do I need?', sc: 'school',
    f: 'needed = target mean × (tests + 1) − total so far', sum: 'To reach a target average, find the total the target requires and subtract what you already have.',
    p: [['n', 'Tests done', 1, 10, 1, 3, ''], ['s', 'Total so far', 0, 1000, 1, 195, ''], ['t', 'Target average', 10, 100, 1, 70, '']],
    o: (p) => [['Mark needed on next test', p.t * (p.n + 1) - p.s, '']], st: (p) => [`needed total = ${p.t} × ${p.n + 1} = ${p.t * (p.n + 1)}`, `needed = ${p.t * (p.n + 1)} − ${p.s} = <b>${p.t * (p.n + 1) - p.s}</b>`],
    q: (p) => `After ${p.n} tests your marks total ${p.s}. What mark do you need on the next test to average ${p.t}?`, ok: (p) => p.s <= 100 * p.n, abs: 0.5, pr: ['Marks 60 and 70. To average 70 after 3 tests you need…', ['70', '80', '75'], 1, '210 − 130 = 80.'],
    w: 'Needed = target × new count − current total.', why: 'It helps pupils plan study and athletes set targets.',
    u: [U('School results', 'Pupils check what they need in the final exam.'), U('Sports', 'Athletes plan scores to qualify.'), U('Business', 'Shops plan sales to reach a monthly average.')],
    ex: [['School', 'End of term', 'Three tests total 195; target average 70.', { n: 3, s: 195, t: 70 }], ['Sport', 'Basketball points', 'Four games total 48 points; target average 14.', { n: 4, s: 48, t: 14 }, 'sport'], ['Market', 'Weekly sales', '5 days total 250 sales; target average 55.', { n: 5, s: 250, t: 55 }, 'market']] });

  F({ id: 'taxi-fare', s: 'computing', t: 'Mathematics · Linear rules', y: 'P6', title: 'Moto taxi fare', sc: 'road',
    f: 'fare = starting charge + price per km × km', sum: 'Many fares are a fixed starting charge plus an amount for every kilometre.',
    p: [['b', 'Starting charge', 0, 1000, 50, 300, 'RWF'], ['r', 'Price per km', 50, 500, 10, 150, 'RWF/km'], ['d', 'Distance', 0.5, 40, 0.5, 6, 'km']],
    o: (p) => [['Fare', p.b + p.r * p.d, 'RWF']], st: (p) => [`fare = ${p.b} + ${p.r} × ${f(p.d)} = <b>${f(p.b + p.r * p.d)} RWF</b>`],
    q: (p) => `A moto charges ${p.b} RWF to start plus ${p.r} RWF per km. What is the fare for ${f(p.d)} km?`, pr: ['300 + 150 per km, for 4 km →', ['900 RWF', '600 RWF', '1 200 RWF'], 0, '300 + 600 = 900.'],
    w: 'Fare = fixed charge + rate × distance.', why: 'Comparing fares saves money; it is also a straight-line graph.',
    u: [U('Metered motos', 'Meters calculate fares from distance travelled.'), U('Delivery apps', 'Delivery costs often use a base fee plus distance.'), U('Water bills', 'Bills have a fixed charge plus a price per cubic metre.')],
    ex: [['Road', 'To the market', '300 RWF start, 150 RWF/km, 6 km.', { b: 300, r: 150, d: 6 }], ['Road', 'To the hospital', '500 RWF start, 200 RWF/km, 12 km.', { b: 500, r: 200, d: 12 }, 'clinic'], ['Town', 'Short ride', '300 RWF start, 120 RWF/km, 2.5 km.', { b: 300, r: 120, d: 2.5 }]] });

  F({ id: 'path-area', s: 'computing', t: 'Mathematics · Area', y: 'P6', title: 'Area of a path around a garden', sc: 'out',
    f: 'path area = (L + 2w)(W + 2w) − L × W', sum: 'A path around a rectangle: subtract the inner area from the outer area.',
    p: [['L', 'Garden length', 2, 50, 1, 10, 'm'], ['W', 'Garden width', 2, 50, 1, 6, 'm'], ['w', 'Path width', 0.5, 5, 0.5, 1, 'm']],
    o: (p) => [['Path area', (p.L + 2 * p.w) * (p.W + 2 * p.w) - p.L * p.W, 'm²']], st: (p) => [`outer = ${f(p.L + 2 * p.w)} × ${f(p.W + 2 * p.w)} = ${f((p.L + 2 * p.w) * (p.W + 2 * p.w))} m²`, `inner = ${p.L * p.W} m²`, `path = <b>${f((p.L + 2 * p.w) * (p.W + 2 * p.w) - p.L * p.W)} m²</b>`],
    q: (p) => `A ${p.L} m × ${p.W} m garden has a ${f(p.w)} m wide path all around it. What is the area of the path?`, pr: ['A 4 × 4 garden with a 1 m path: path area?', ['16 m²', '20 m²', '36 m²'], 1, '6 × 6 − 16 = 20.'],
    w: 'Path = outer area − inner area.', why: 'Builders order paving for paths, verandas and borders.',
    u: [U('Compound paving', 'Paths around houses keep mud away.'), U('Swimming pools', 'Tiles around pools are paths.'), U('Picture frames', 'A frame is a “path” around the picture.')],
    ex: [['Home', 'Garden path', 'A 10 m × 6 m garden with a 1 m path.', { L: 10, W: 6, w: 1 }], ['School', 'Veranda', 'A 20 m × 8 m block with a 2 m veranda.', { L: 20, W: 8, w: 2 }, 'school'], ['Town', 'Fountain square', 'A 12 m × 12 m square with a 1.5 m border.', { L: 12, W: 12, w: 1.5 }]] });

  F({ id: 'bill-share', s: 'computing', t: 'Mathematics · Money', y: 'P6', title: 'Sharing a bill', sc: 'market',
    f: 'each pays = (bill + tip) ÷ people', sum: 'Add any tip or extra to the bill, then divide equally.',
    p: [['B', 'Bill', 1000, 100000, 500, 18000, 'RWF'], ['t', 'Tip', 0, 20, 1, 10, '%'], ['n', 'People', 2, 20, 1, 4, '']],
    o: (p) => [['Each pays', (p.B * (1 + p.t / 100)) / p.n, 'RWF']], st: (p) => [`total = ${p.B} × ${f(1 + p.t / 100)} = ${f(p.B * (1 + p.t / 100))} RWF`, `each = ÷ ${p.n} = <b>${f((p.B * (1 + p.t / 100)) / p.n)} RWF</b>`],
    q: (p) => `${p.n} friends share a ${p.B} RWF meal bill and add a ${p.t} % tip. How much does each pay?`, tol: 0.01, pr: ['12 000 RWF bill, no tip, 4 people →', ['3 000', '4 000', '48 000'], 0, '12 000 ÷ 4.'],
    w: 'Each = total ÷ people.', why: 'Fair sharing among friends, families and groups.',
    u: [U('Restaurants', 'Friends split bills equally.'), U('Groups', 'Clubs share transport costs.'), U('Families', 'Relatives share costs of ceremonies.')],
    ex: [['Restaurant', 'Lunch with friends', '18 000 RWF, 10 % tip, 4 people.', { B: 18000, t: 10, n: 4 }], ['School', 'Class trip bus', '60 000 RWF, no tip, 20 pupils.', { B: 60000, t: 0, n: 20 }, 'school'], ['Home', 'Party food', '45 000 RWF, 0 %, 6 families.', { B: 45000, t: 0, n: 6 }]] });

  F({ id: 'clock-angle', s: 'computing', t: 'Mathematics · Angles', y: 'P6', title: 'Angle between clock hands', sc: 'school',
    f: 'angle = |30 × hours − 5.5 × minutes|', sum: 'The hour hand moves 30° per hour (plus 0.5° per minute) and the minute hand 6° per minute.',
    p: [['h', 'Hour', 1, 12, 1, 3, 'h'], ['m', 'Minutes', 0, 55, 5, 0, 'min']],
    o: (p) => { let a = Math.abs(30 * (p.h % 12) - 5.5 * p.m); if (a > 180) a = 360 - a; return [['Angle between hands', a, '°']]; },
    st: (p) => { let a = Math.abs(30 * (p.h % 12) - 5.5 * p.m); const big = a > 180; if (big) a = 360 - a; return [`|30 × ${p.h % 12} − 5.5 × ${p.m}| = ${f(Math.abs(30 * (p.h % 12) - 5.5 * p.m))}°`, big ? `use the smaller angle: 360 − that = <b>${f(a)}°</b>` : `<b>${f(a)}°</b>`]; },
    q: (p) => `What is the smaller angle between the hands of a clock at ${p.h}:${String(p.m).padStart(2, '0')}?`, pr: ['At 3:00 the hands make…', ['90°', '180°', '30°'], 0, '3 × 30 = 90°.'],
    w: 'Angle = |30h − 5.5m| (use the smaller angle).', why: 'A fun way to practise angles and rates.',
    u: [U('Clocks', 'Clock hands are a classic angle puzzle.'), U('Engineering', 'Gears in clocks turn at fixed angle rates.'), U('Puzzles', 'Clock angle problems appear in maths competitions.')],
    ex: [['School', 'Three o’clock', 'The time is 3:00.', { h: 3, m: 0 }], ['Home', 'Half past six', 'The time is 6:30.', { h: 6, m: 30 }, 'room'], ['Office', 'Twenty past four', 'The time is 4:20.', { h: 4, m: 20 }, 'room']] });

  F({ id: 'reading-days', s: 'computing', t: 'Mathematics · Rates', y: 'P6', title: 'Finishing a book', sc: 'school',
    f: 'days = pages ÷ pages per day', sum: 'Divide the total by the amount done each day, and round up.',
    p: [['P', 'Pages in the book', 20, 800, 10, 240, ''], ['r', 'Pages per day', 2, 100, 1, 15, '']],
    o: (p) => [['Days', Math.ceil(p.P / p.r), 'days']], st: (p) => [`${p.P} ÷ ${p.r} = ${f(p.P / p.r)} → <b>${Math.ceil(p.P / p.r)} days</b>`],
    q: (p) => `A ${p.P}-page book is read at ${p.r} pages a day. How many days to finish it?`, abs: 0.1, pr: ['100 pages at 15 a day →', ['6 days', '7 days', '8 days'], 1, '6.7 → 7.'],
    w: 'Days = total ÷ rate (round up).', why: 'Planning reading, revision and projects.',
    u: [U('Reading clubs', 'Clubs set reading goals for members.'), U('Revision', 'Pupils plan how many topics per day before exams.'), U('Work', 'Workers plan tasks per day to meet deadlines.')],
    ex: [['School', 'Class novel', '240 pages at 15 pages a day.', { P: 240, r: 15 }], ['Library', 'Science book', '360 pages at 20 pages a day.', { P: 360, r: 20 }, 'room'], ['Home', 'Story book', '90 pages at 8 pages a day.', { P: 90, r: 8 }, 'room']] });

  F({ id: 'boiling-altitude', s: 'physics', t: 'Heat · Boiling', y: 'P6', title: 'Boiling point on high hills', sc: 'out',
    f: 'boiling point ≈ 100 °C − height (m) ÷ 300', sum: 'Air pressure is lower on high ground, so water boils at a lower temperature. Food takes longer to cook.',
    p: [['h', 'Height above sea level', 0, 4500, 50, 1550, 'm']],
    o: (p) => [['Boiling point', 100 - p.h / 300, '°C']], st: (p) => [`100 − ${p.h} ÷ 300 = <b>${f(100 - p.h / 300)} °C</b>`],
    q: (p) => `About what temperature does water boil at ${p.h} m above sea level?`, tol: 0.01, pr: ['In Kigali (about 1 550 m) water boils at about…', ['100 °C', '95 °C', '80 °C'], 1, '100 − 5 ≈ 95 °C.'],
    w: 'Boiling point falls about 1 °C for every 300 m up.', why: 'Cooking times, sterilising and pressure cookers depend on it.',
    u: [U('Cooking in Rwanda', 'At 1 500–2 500 m, beans take longer to cook; pressure cookers help.'), U('Mountain climbers', 'Water boils near 70 °C on Everest.'), U('Sterilising', 'Health workers boil equipment longer at altitude.')],
    ex: [['Kigali', 'Kigali', 'Kigali is about 1 550 m high.', { h: 1550 }], ['Musanze', 'Near the volcanoes', 'Musanze is about 1 850 m high.', { h: 1850 }, 'farm'], ['Mountain', 'Mount Karisimbi', 'The summit is about 4 500 m high.', { h: 4500 }]] });

  /* ============================ S1 ============================ */
  F({ id: 'relative-speed', s: 'physics', t: 'Motion · Relative speed', y: 'S1', title: 'Relative speed', sc: 'road',
    f: 'towards each other: v = v₁ + v₂ ; same direction: v = v₁ − v₂', sum: 'How fast two objects approach depends on both speeds. Moving towards each other, the speeds add.',
    p: [['v1', 'Speed of vehicle 1', 5, 100, 5, 60, 'km/h'], ['v2', 'Speed of vehicle 2', 5, 100, 5, 40, 'km/h'], ['d', 'Distance apart', 1, 200, 1, 50, 'km']],
    o: (p) => [['Time to meet (towards)', p.d / (p.v1 + p.v2), 'h'], ['Closing speed', p.v1 + p.v2, 'km/h']], st: (p) => [`closing speed = ${p.v1} + ${p.v2} = ${p.v1 + p.v2} km/h`, `time = ${p.d} ÷ ${p.v1 + p.v2} = <b>${f(p.d / (p.v1 + p.v2))} h</b>`],
    q: (p) => `Two buses ${p.d} km apart drive towards each other at ${p.v1} km/h and ${p.v2} km/h. After how many hours do they meet?`, tol: 0.01, pr: ['Two motos approach at 40 and 60 km/h. Closing speed?', ['20 km/h', '100 km/h', '50 km/h'], 1, 'Speeds add.'],
    w: 'Approaching: add speeds. Same direction: subtract.', why: 'Overtaking and head-on crashes depend on relative speed.',
    u: [U('Road safety', 'Head-on collisions are deadly because closing speeds add.'), U('Overtaking', 'Overtaking takes long when speeds are similar.'), U('Air traffic', 'Controllers keep planes apart using closing speeds.')],
    ex: [['Road', 'Two buses', '50 km apart, 60 and 40 km/h towards each other.', { v1: 60, v2: 40, d: 50 }], ['Road', 'Motos', '12 km apart, 45 and 35 km/h.', { v1: 45, v2: 35, d: 12 }], ['Sport', 'Runners', '2 km apart, 10 and 15 km/h.', { v1: 10, v2: 15, d: 2 }, 'sport']] });

  F({ id: 'two-leg-speed', s: 'physics', t: 'Motion · Average speed', y: 'S1', title: 'Average speed over two parts', sc: 'road',
    f: 'average speed = total distance ÷ total time', sum: 'The average speed is NOT the average of the two speeds. Use total distance over total time.',
    p: [['d1', 'Distance 1', 1, 100, 1, 30, 'km'], ['v1', 'Speed 1', 5, 100, 5, 60, 'km/h'], ['d2', 'Distance 2', 1, 100, 1, 30, 'km'], ['v2', 'Speed 2', 5, 100, 5, 30, 'km/h']],
    o: (p) => [['Average speed', (p.d1 + p.d2) / (p.d1 / p.v1 + p.d2 / p.v2), 'km/h']], st: (p) => [`times: ${f(p.d1 / p.v1, 4)} h + ${f(p.d2 / p.v2, 4)} h = ${f(p.d1 / p.v1 + p.d2 / p.v2, 4)} h`, `average = ${p.d1 + p.d2} ÷ ${f(p.d1 / p.v1 + p.d2 / p.v2, 4)} = <b>${f((p.d1 + p.d2) / (p.d1 / p.v1 + p.d2 / p.v2))} km/h</b>`],
    q: (p) => `A bus drives ${p.d1} km at ${p.v1} km/h, then ${p.d2} km at ${p.v2} km/h. What is its average speed?`, tol: 0.01, pr: ['30 km at 60 km/h then 30 km at 30 km/h: average?', ['45 km/h', '40 km/h', '50 km/h'], 1, '60 km ÷ 1.5 h = 40.'],
    w: 'Average speed = total distance ÷ total time.', why: 'Journey planning across flat and hilly roads.',
    u: [U('Hilly roads', 'Buses slow on hills, lowering average speed more than you expect.'), U('Athletics', 'Average pace over a race uses total time.'), U('Deliveries', 'Couriers estimate arrival from average speed.')],
    ex: [['Road', 'Flat then hills', '30 km at 60 km/h then 30 km at 30 km/h.', { d1: 30, v1: 60, d2: 30, v2: 30 }], ['Road', 'Town and highway', '10 km at 20 km/h then 80 km at 80 km/h.', { d1: 10, v1: 20, d2: 80, v2: 80 }], ['Sport', 'Cyclist', '20 km at 25 km/h then 20 km at 15 km/h.', { d1: 20, v1: 25, d2: 20, v2: 15 }, 'sport']] });

  F({ id: 'mass-from-density', s: 'physics', t: 'Density', y: 'S1', title: 'Mass from density and volume', sc: 'factory',
    f: 'm = ρ × V', sum: 'If you know what something is made of (its density) and its volume, you can find its mass without weighing it.',
    p: [['r', 'Density (water 1 000, concrete 2 400, steel 7 850)', 100, 20000, 50, 2400, 'kg/m³'], ['V', 'Volume', 0.01, 10, 0.01, 0.5, 'm³']],
    o: (p) => [['Mass', p.r * p.V, 'kg']], st: (p) => [`m = ${p.r} × ${f(p.V)} = <b>${f(p.r * p.V)} kg</b>`],
    q: (p) => `A block has density ${p.r} kg/m³ and volume ${f(p.V)} m³. What is its mass?`, pr: ['1 m³ of water has a mass of…', ['1 kg', '100 kg', '1 000 kg'], 2, 'ρ = 1 000 kg/m³.'],
    w: 'Mass = density × volume.', why: 'Engineers check loads on lorries, bridges and floors.',
    u: [U('Building', 'Concrete slabs are weighed by volume × 2 400 kg/m³.'), U('Lorry loads', 'Sand loads are estimated from volume.'), U('Water tanks', 'Tank bases are designed for the water’s mass.')],
    ex: [['Building site', 'Concrete slab', '0.5 m³ of concrete (2 400 kg/m³).', { r: 2400, V: 0.5 }], ['Factory', 'Steel beam', '0.02 m³ of steel (7 850 kg/m³).', { r: 7850, V: 0.02 }], ['School', 'Water tank', '5 m³ of water (1 000 kg/m³).', { r: 1000, V: 5 }, 'school']] });

  F({ id: 'light-year', s: 'physics', t: 'Space · Distances', y: 'S1', title: 'The light-year', sc: 'space',
    f: 'distance (km) = light-years × 9.46 × 10¹²', sum: 'A light-year is the distance light travels in one year: about 9.46 million million km.',
    p: [['n', 'Distance in light-years', 0.1, 1000, 0.1, 4.2, 'ly']],
    o: (p) => [['Distance', p.n * 9.46e12, 'km']], st: (p) => [`${f(p.n)} × 9.46 × 10¹² = <b>${(p.n * 9.46e12).toExponential(3)} km</b>`],
    q: (p) => `A star is ${f(p.n)} light-years away. How many km is that?`, tol: 0.01, pr: ['A light-year measures…', ['time', 'distance', 'brightness'], 1, 'It is a distance.'],
    w: 'Kilometres = light-years × 9.46 × 10¹².', why: 'Space distances are too big for kilometres alone.',
    u: [U('Nearest star', 'Proxima Centauri is 4.2 light-years away.'), U('Looking back in time', 'Light from far galaxies shows them as they were long ago.'), U('Space probes', 'Voyager 1 is less than one light-day from Earth.')],
    ex: [['Space', 'Nearest star', 'Proxima Centauri: 4.2 ly.', { n: 4.2 }], ['Space', 'Sirius', 'Sirius: 8.6 ly.', { n: 8.6 }], ['Space', 'A bright star', 'Betelgeuse: about 550 ly.', { n: 550 }]] });

  F({ id: 'mirror-images', s: 'physics', t: 'Light · Mirrors', y: 'S1', title: 'Images in two mirrors', sc: 'room',
    f: 'number of images = 360° ÷ angle − 1', sum: 'Two mirrors at an angle make many images. The smaller the angle, the more images.',
    p: [['a', 'Angle between mirrors', 10, 180, 5, 60, '°']], ok: (p) => 360 % p.a === 0,
    o: (p) => [['Images', 360 / p.a - 1, '']], st: (p) => [`360 ÷ ${p.a} − 1 = <b>${f(360 / p.a - 1)}</b>`],
    q: (p) => `Two mirrors are at ${p.a}°. How many images of an object between them are seen?`, abs: 0.1, pr: ['Mirrors at 90° form…', ['2 images', '3 images', '4 images'], 1, '360 ÷ 90 − 1 = 3.'],
    w: 'Images = 360 ÷ angle − 1.', why: 'Kaleidoscopes, barber shops and periscopes use mirror angles.',
    u: [U('Kaleidoscopes', 'Mirrors at 60° make beautiful repeating patterns.'), U('Shops', 'Clothes shops use angled mirrors so you see your back.'), U('Safety mirrors', 'Corner mirrors widen views.')],
    ex: [['Toy', 'Kaleidoscope', 'Mirrors at 60°.', { a: 60 }], ['Shop', 'Changing room', 'Mirrors at 90°.', { a: 90 }, 'market'], ['Lab', 'Narrow angle', 'Mirrors at 30°.', { a: 30 }, 'lab']] });

  F({ id: 'apparent-weight', s: 'physics', t: 'Forces · Upthrust', y: 'S1', title: 'Weight in water (upthrust)', sc: 'lake',
    f: 'upthrust = weight in air − weight in water', sum: 'Objects seem lighter in water because water pushes up on them. The loss of weight equals the upthrust.',
    p: [['a', 'Weight in air', 1, 500, 1, 50, 'N'], ['w', 'Weight in water', 0, 500, 1, 30, 'N']], ok: (p) => p.w < p.a,
    o: (p) => [['Upthrust', p.a - p.w, 'N'], ['Volume of object', ((p.a - p.w) / (1000 * 9.8)) * 1e6, 'cm³']], st: (p) => [`upthrust = ${p.a} − ${p.w} = <b>${p.a - p.w} N</b>`, `volume = ${p.a - p.w} ÷ (1 000 × 9.8) = ${f(((p.a - p.w) / 9800) * 1e6)} cm³`],
    q: (p) => `A stone weighs ${p.a} N in air and ${p.w} N in water. What is the upthrust?`, abs: 0.5, pr: ['Why is lifting a friend in a pool easier?', ['Water pushes up (upthrust)', 'They lose mass', 'Gravity stops'], 0, 'Upthrust reduces the apparent weight.'],
    w: 'Upthrust = weight lost in water.', why: 'Divers, boat builders and gem testers use upthrust.',
    u: [U('Archimedes', 'Loss of weight in water tells the volume and purity of metals.'), U('Divers', 'Divers carry weights to balance upthrust.'), U('Fishing', 'Floats and sinkers balance upthrust and weight.')],
    ex: [['Lake', 'Lifting a stone', 'A stone weighs 50 N in air and 30 N in water.', { a: 50, w: 30 }], ['Lab', 'Metal block', 'A block weighs 27 N in air and 17 N in water.', { a: 27, w: 17 }, 'lab'], ['Workshop', 'Metal ornament', 'An ornament weighs 193 N in air and 183 N in water.', { a: 193, w: 183 }, 'room']] });

  F({ id: 'sound-time', s: 'physics', t: 'Sound · Speed in materials', y: 'S1', title: 'Sound in air, water and steel', sc: 'road',
    f: 't = d ÷ v (air 340, water 1 500, steel 5 000 m/s)', sum: 'Sound travels faster in liquids and solids than in air, because the particles are closer together.',
    p: [['d', 'Distance', 10, 5000, 10, 1000, 'm'], ['v', 'Speed of sound', 340, 5000, 10, 340, 'm/s', (q) => q + ' m/s' + (q === 340 ? ' (air)' : q === 1500 ? ' (water)' : q === 5000 ? ' (steel)' : '')]],
    o: (p) => [['Time', p.d / p.v, 's']], st: (p) => [`t = ${p.d} ÷ ${p.v} = <b>${f(p.d / p.v, 4)} s</b>`],
    q: (p) => `How long does sound take to travel ${p.d} m at ${p.v} m/s?`, tol: 0.01, pr: ['Putting your ear to a rail, you hear a train…', ['earlier than through the air', 'later', 'at the same time'], 0, 'Sound is faster in steel.'],
    w: 'Time = distance ÷ speed of sound in that material.', why: 'Sonar, rail safety and medical ultrasound depend on sound speed.',
    u: [U('Sonar', 'Ships time echoes in water (1 500 m/s).'), U('Railways', 'Sound travels through rails well ahead of the train.'), U('Ultrasound', 'Scanners use sound speed in tissue to build images.')],
    ex: [['Village', 'Through air', 'Sound travels 1 000 m through air.', { d: 1000, v: 340 }], ['Lake', 'Through water', 'Sound travels 1 000 m through lake water.', { d: 1000, v: 1500 }, 'lake'], ['Railway', 'Through steel', 'Sound travels 1 000 m along a steel rail.', { d: 1000, v: 5000 }]] });

  F({ id: 'rpm', s: 'physics', t: 'Motion · Rotation', y: 'S1', title: 'Revolutions per minute and speed at the rim', sc: 'factory',
    f: 'speed at rim = π × diameter × rpm ÷ 60', sum: 'A spinning wheel turns a number of times per minute. Each turn moves the rim one circumference.',
    p: [['n', 'Revolutions per minute', 10, 3000, 10, 600, 'rpm'], ['d', 'Diameter', 0.05, 2, 0.05, 0.3, 'm']],
    o: (p) => [['Rim speed', (Math.PI * p.d * p.n) / 60, 'm/s'], ['Turns per second', p.n / 60, 'Hz']], st: (p) => [`circumference = π × ${f(p.d)} = ${f(Math.PI * p.d, 4)} m`, `speed = ${f(Math.PI * p.d, 4)} × ${p.n} ÷ 60 = <b>${f((Math.PI * p.d * p.n) / 60)} m/s</b>`],
    q: (p) => `A ${f(p.d)} m wheel spins at ${p.n} rpm. How fast does its rim move (m/s)?`, tol: 0.01, pr: ['A bigger wheel at the same rpm has a rim speed that is…', ['bigger', 'smaller', 'the same'], 0, 'Speed ∝ diameter.'],
    w: 'Rim speed = π × diameter × rpm ÷ 60.', why: 'Grinding mills, fans and washing machines are rated in rpm.',
    u: [U('Maize mills', 'Mill stones spin at set rpm to grind evenly.'), U('Fans', 'Fan speed settings change rpm.'), U('Motos', 'Engine rpm shows how hard the engine works.')],
    ex: [['Mill', 'Grinding disc', 'A 0.3 m disc at 600 rpm.', { n: 600, d: 0.3 }], ['Home', 'Ceiling fan', 'A 1.2 m fan at 200 rpm.', { n: 200, d: 1.2 }, 'room'], ['Road', 'Bicycle wheel', 'A 0.7 m wheel at 150 rpm.', { n: 150, d: 0.7 }, 'road']] });

  F({ id: 'free-fall-speed', s: 'physics', t: 'Motion · Falling', y: 'S1', title: 'Speed of a falling object', sc: 'out',
    f: 'v = g × t (g ≈ 9.8 m/s²)', sum: 'Without air resistance, a falling object gains about 9.8 m/s of speed every second.',
    p: [['t', 'Time falling', 0.1, 10, 0.1, 2, 's']],
    o: (p) => [['Speed', 9.8 * p.t, 'm/s'], ['In km/h', 9.8 * p.t * 3.6, 'km/h']], st: (p) => [`v = 9.8 × ${f(p.t)} = <b>${f(9.8 * p.t)} m/s</b>`],
    q: (p) => `An object falls for ${f(p.t)} s from rest. How fast is it moving (no air resistance)?`, tol: 0.01, pr: ['A stone and a ball dropped together (no air) land…', ['stone first', 'together', 'ball first'], 1, 'Gravity accelerates all masses equally.'],
    w: 'Speed = 9.8 × time.', why: 'It explains why falling objects are dangerous and why helmets matter on building sites.',
    u: [U('Building sites', 'A tool dropped from a few storeys hits very fast; helmets save lives.'), U('Galileo', 'Galileo showed that objects fall with the same acceleration.'), U('Parachutes', 'Parachutes add air resistance to stop the speed rising.')],
    ex: [['Building site', 'Dropped hammer', 'A hammer falls for 2 s.', { t: 2 }], ['Village', 'Mango falling', 'A mango falls for 1 s.', { t: 1 }, 'farm'], ['Waterfall', 'Water drop', 'Water falls for 3 s.', { t: 3 }]] });

  F({ id: 'atom-count', s: 'chemistry', t: 'Formulae', y: 'S1', title: 'Counting atoms in a formula', sc: 'lab',
    f: 'atoms = molecules × atoms per molecule', sum: 'A formula like H₂O shows 3 atoms per molecule. Multiply by the number of molecules.',
    p: [['n', 'Molecules', 1, 100, 1, 4, ''], ['a', 'Atoms per molecule (H₂O 3, CO₂ 3, CH₄ 5, C₆H₁₂O₆ 24)', 2, 30, 1, 3, '']],
    o: (p) => [['Total atoms', p.n * p.a, '']], st: (p) => [`${p.n} × ${p.a} = <b>${p.n * p.a} atoms</b>`],
    q: (p) => `How many atoms are in ${p.n} molecules that each contain ${p.a} atoms?`, pr: ['How many atoms in 2H₂O?', ['3', '6', '4'], 1, '2 × 3 = 6.'],
    w: 'Atoms = molecules × atoms in one molecule.', why: 'Balancing equations depends on counting atoms correctly.',
    u: [U('Balancing equations', 'Atoms must be equal on both sides.'), U('Medicines', 'Drug formulas tell chemists how many of each atom is needed.'), U('Fuel', 'Methane (CH₄) has 5 atoms; burning rearranges them.')],
    ex: [['Kitchen', 'Water molecules', '4 molecules of H₂O.', { n: 4, a: 3 }, 'kitchen'], ['Farm', 'Methane', '10 molecules of CH₄.', { n: 10, a: 5 }, 'farm'], ['Clinic', 'Glucose', '2 molecules of C₆H₁₂O₆.', { n: 2, a: 24 }, 'clinic']] });

  F({ id: 'element-mass', s: 'chemistry', t: 'Composition', y: 'S1', title: 'Mass of an element in a compound', sc: 'factory',
    f: 'mass of element = mass of compound × % of element ÷ 100', sum: 'If you know the percentage of an element in a compound, you can find how much of it a sample contains.',
    p: [['m', 'Mass of compound', 1, 1000, 1, 100, 'kg'], ['pc', 'Percentage of element (N in urea 46.7, Fe in Fe₂O₃ 70)', 1, 100, 0.1, 46.7, '%']],
    o: (p) => [['Mass of element', (p.m * p.pc) / 100, 'kg']], st: (p) => [`${p.m} × ${f(p.pc)} ÷ 100 = <b>${f((p.m * p.pc) / 100)} kg</b>`],
    q: (p) => `A ${p.m} kg sample of a compound contains ${f(p.pc)} % of an element. What mass of the element does it contain?`, pr: ['A 50 kg bag of urea (46 % N) contains about…', ['23 kg of nitrogen', '46 kg', '4.6 kg'], 0, '50 × 0.46 = 23.'],
    w: 'Element mass = compound mass × % ÷ 100.', why: 'Farmers compare fertilisers; miners value ores.',
    u: [U('Fertilisers', 'A 50 kg bag of urea gives about 23 kg of nitrogen.'), U('Iron ore', 'Haematite is about 70 % iron.'), U('Salt', 'Table salt is about 39 % sodium by mass, which matters for health.')],
    ex: [['Farm', 'Urea bag', '50 kg of urea, 46.7 % nitrogen.', { m: 50, pc: 46.7 }, 'farm'], ['Mine', 'Iron ore', '200 kg of haematite, 70 % iron.', { m: 200, pc: 70 }], ['Kitchen', 'Salt', '1 kg of salt, 39.3 % sodium.', { m: 1, pc: 39.3 }, 'kitchen']] });

  F({ id: 'water-content', s: 'chemistry', t: 'Composition', y: 'S1', title: 'Water content of food', sc: 'farm',
    f: '% water = (fresh mass − dry mass) ÷ fresh mass × 100', sum: 'Drying food removes water. The mass lost shows how much water the food contained.',
    p: [['a', 'Fresh mass', 10, 2000, 10, 500, 'g'], ['b', 'Dry mass', 1, 2000, 1, 60, 'g']], ok: (p) => p.b < p.a,
    o: (p) => [['Water content', (100 * (p.a - p.b)) / p.a, '%']], st: (p) => [`water = ${p.a} − ${p.b} = ${p.a - p.b} g`, `% = ${p.a - p.b} ÷ ${p.a} × 100 = <b>${f((100 * (p.a - p.b)) / p.a)} %</b>`],
    q: (p) => `${p.a} g of fresh food dries to ${p.b} g. What percentage was water?`, tol: 0.01, pr: ['Tomatoes are mostly…', ['water', 'sugar', 'fibre'], 0, 'About 95 % water.'],
    w: '% water = mass lost ÷ fresh mass × 100.', why: 'Drying preserves food and reduces transport weight.',
    u: [U('Drying maize', 'Maize must be dried to about 13 % moisture to store safely.'), U('Dried fruit', 'Drying mango and pineapple preserves them.'), U('Coffee', 'Coffee beans are dried before export.')],
    ex: [['Farm', 'Tomatoes', '500 g of tomatoes dry to 25 g.', { a: 500, b: 25 }], ['Farm', 'Maize', '1 000 g of fresh maize dries to 750 g.', { a: 1000, b: 750 }], ['Market', 'Mango slices', '400 g of mango dries to 60 g.', { a: 400, b: 60 }, 'market']] });

  F({ id: 'solute-mass', s: 'chemistry', t: 'Solutions', y: 'S1', title: 'Mass of solute in a solution', sc: 'lab',
    f: 'mass = concentration (g/L) × volume (L)', sum: 'Concentration tells how many grams are dissolved in each litre.',
    p: [['c', 'Concentration', 1, 400, 1, 35, 'g/L'], ['V', 'Volume', 0.05, 100, 0.05, 2, 'L']],
    o: (p) => [['Mass dissolved', p.c * p.V, 'g']], st: (p) => [`m = ${p.c} × ${f(p.V)} = <b>${f(p.c * p.V)} g</b>`],
    q: (p) => `How many grams are dissolved in ${f(p.V)} L of a ${p.c} g/L solution?`, pr: ['Sea water has 35 g/L of salt. 10 L contains…', ['3.5 g', '35 g', '350 g'], 2, '35 × 10.'],
    w: 'Mass = g/L × litres.', why: 'Preparing solutions in clinics, kitchens and farms.',
    u: [U('Saline drip', '1 L of 9 g/L saline contains 9 g of salt.'), U('Sea salt', 'Evaporating sea water (35 g/L) gives salt.'), U('Sugar syrup', 'Juice makers know the grams of sugar per litre.')],
    ex: [['Sea', 'Sea water', '10 L of sea water at 35 g/L.', { c: 35, V: 10 }, 'lake'], ['Clinic', 'Saline', '0.5 L of 9 g/L saline.', { c: 9, V: 0.5 }, 'clinic'], ['Factory', 'Syrup', '20 L of syrup at 300 g/L.', { c: 300, V: 20 }, 'factory']] });

  F({ id: 'filtration-recovery', s: 'chemistry', t: 'Separation', y: 'S1', title: 'Percentage recovered after separation', sc: 'lab',
    f: '% recovered = mass recovered ÷ mass at the start × 100', sum: 'Some material is always lost when separating mixtures. The percentage recovered shows how careful you were.',
    p: [['s', 'Mass at start', 1, 1000, 1, 50, 'g'], ['r', 'Mass recovered', 0.1, 1000, 0.1, 42, 'g']], ok: (p) => p.r <= p.s,
    o: (p) => [['Recovered', (100 * p.r) / p.s, '%'], ['Lost', p.s - p.r, 'g']], st: (p) => [`${f(p.r)} ÷ ${p.s} × 100 = <b>${f((100 * p.r) / p.s)} %</b>`],
    q: (p) => `A pupil starts with ${p.s} g of salt in sand and recovers ${f(p.r)} g of salt. What percentage was recovered?`, tol: 0.01, pr: ['Why is recovery usually below 100 %?', ['Some is lost on paper and glass', 'Salt disappears', 'Mass increases'], 0, 'Losses happen in transfers.'],
    w: '% recovered = recovered ÷ start × 100.', why: 'Factories and mines measure how efficient their separation is.',
    u: [U('Mining', 'Tin and tungsten processing aims for high recovery of ore.'), U('Salt making', 'Salt works try to recover as much salt as possible.'), U('School labs', 'Pupils separate salt from sand and compare results.')],
    ex: [['School lab', 'Salt from sand', '50 g of salt mixed with sand; 42 g recovered.', { s: 50, r: 42 }], ['Mine', 'Ore processing', '1 000 g of tin oxide in ore; 850 g recovered.', { s: 1000, r: 850 }, 'factory'], ['Kitchen', 'Sugar crystals', '200 g of sugar dissolved; 180 g recrystallised.', { s: 200, r: 180 }, 'kitchen']] });

  F({ id: 'valency-formula', s: 'chemistry', t: 'Formulae · Valency', y: 'S1', title: 'Writing a formula from valencies', sc: 'lab',
    f: 'A_bB_a : swap the valencies and simplify', sum: 'Each element has a combining power (valency). Swap them to get the number of each atom, then simplify.',
    p: [['a', 'Valency of metal (Na 1, Mg 2, Al 3)', 1, 4, 1, 3, ''], ['b', 'Valency of non-metal (Cl 1, O 2, N 3)', 1, 3, 1, 2, '']],
    o: (p) => { const g = gcd(p.a, p.b); return [['Atoms of metal', p.b / g, ''], ['Atoms of non-metal', p.a / g, '']]; },
    st: (p) => { const g = gcd(p.a, p.b); return [`swap: metal gets ${p.b}, non-metal gets ${p.a}`, g > 1 ? `simplify ÷ ${g}` : 'already simplest', `formula M<sub>${p.b / g}</sub>X<sub>${p.a / g}</sub>: <b>${p.b / g}</b> metal atoms`]; },
    q: (p) => `A metal has valency ${p.a} and a non-metal has valency ${p.b}. How many metal atoms are in the formula?`, pr: ['Aluminium (3) and oxygen (2) make…', ['AlO', 'Al₂O₃', 'Al₃O₂'], 1, 'Swap: Al₂O₃.'],
    w: 'Swap the valencies, then simplify.', why: 'Chemists write formulas for salts, ores and medicines.',
    u: [U('Aluminium oxide', 'Al₂O₃ protects aluminium pots.'), U('Magnesium chloride', 'MgCl₂ is extracted from sea water.'), U('Calcium nitride', 'Ca₃N₂ forms when calcium burns in nitrogen.')],
    ex: [['Kitchen', 'Aluminium oxide', 'Al (3) and O (2).', { a: 3, b: 2 }, 'kitchen'], ['Sea', 'Magnesium chloride', 'Mg (2) and Cl (1).', { a: 2, b: 1 }, 'lake'], ['Lab', 'Sodium oxide', 'Na (1) and O (2).', { a: 1, b: 2 }]] });

  F({ id: 'co2-fuel', s: 'chemistry', t: 'Fuels and the environment', y: 'S1', title: 'Carbon dioxide from burning petrol', sc: 'road',
    f: 'CO₂ (kg) = litres of petrol × 2.3', sum: 'Burning one litre of petrol releases about 2.3 kg of carbon dioxide, which warms the climate.',
    p: [['d', 'Distance', 1, 1000, 1, 100, 'km'], ['e', 'Fuel use', 1, 20, 0.5, 3, 'L per 100 km']],
    o: (p) => [['CO₂ released', ((p.d * p.e) / 100) * 2.3, 'kg'], ['Petrol used', (p.d * p.e) / 100, 'L']], st: (p) => [`fuel = ${p.d} × ${f(p.e)} ÷ 100 = ${f((p.d * p.e) / 100)} L`, `CO₂ = ${f((p.d * p.e) / 100)} × 2.3 = <b>${f(((p.d * p.e) / 100) * 2.3)} kg</b>`],
    q: (p) => `A moto uses ${f(p.e)} L of petrol per 100 km and travels ${p.d} km. How much CO₂ is released (2.3 kg per litre)?`, tol: 0.01, pr: ['How can CO₂ from transport be reduced?', ['Electric motos and buses', 'Bigger engines', 'Driving faster'], 0, 'Electric vehicles produce no exhaust.'],
    w: 'CO₂ = litres × 2.3 kg.', why: 'Understanding emissions helps choose cleaner transport.',
    u: [U('Electric motos', 'Kigali is introducing electric motos to cut fuel use and pollution.'), U('Carbon footprints', 'People estimate emissions from travel.'), U('Climate policy', 'Countries count transport CO₂ to meet climate targets.')],
    ex: [['Road', 'Moto taxi day', 'A moto (3 L/100 km) drives 100 km.', { d: 100, e: 3 }], ['Road', 'Car trip', 'A car (8 L/100 km) drives 200 km.', { d: 200, e: 8 }], ['Road', 'Bus route', 'A bus (20 L/100 km) drives 300 km.', { d: 300, e: 20 }]] });

  F({ id: 'mix-concentration', s: 'chemistry', t: 'Solutions · Mixing', y: 'S1', title: 'Mixing two solutions', sc: 'lab',
    f: 'c = (c₁V₁ + c₂V₂) ÷ (V₁ + V₂)', sum: 'When two solutions of the same substance are mixed, the new concentration is a weighted average.',
    p: [['c1', 'Concentration 1', 0, 300, 1, 100, 'g/L'], ['V1', 'Volume 1', 0.1, 10, 0.1, 1, 'L'], ['c2', 'Concentration 2', 0, 300, 1, 20, 'g/L'], ['V2', 'Volume 2', 0.1, 10, 0.1, 3, 'L']],
    o: (p) => [['New concentration', (p.c1 * p.V1 + p.c2 * p.V2) / (p.V1 + p.V2), 'g/L']], st: (p) => [`solute = ${p.c1} × ${f(p.V1)} + ${p.c2} × ${f(p.V2)} = ${f(p.c1 * p.V1 + p.c2 * p.V2)} g`, `c = ÷ ${f(p.V1 + p.V2)} L = <b>${f((p.c1 * p.V1 + p.c2 * p.V2) / (p.V1 + p.V2))} g/L</b>`],
    q: (p) => `${f(p.V1)} L of ${p.c1} g/L sugar solution is mixed with ${f(p.V2)} L of ${p.c2} g/L solution. What is the new concentration?`, tol: 0.01, pr: ['Mixing 1 L at 100 g/L with 1 L of water gives…', ['100 g/L', '50 g/L', '200 g/L'], 1, '100 g in 2 L.'],
    w: 'New concentration = total solute ÷ total volume.', why: 'Mixing drinks, medicines and sprays to the right strength.',
    u: [U('Juice factories', 'Batches are blended to keep sweetness constant.'), U('Hospitals', 'Pharmacists mix solutions to exact concentrations.'), U('Farming', 'Spray tanks are refilled and mixed carefully.')],
    ex: [['Factory', 'Blending juice', '1 L at 100 g/L with 3 L at 20 g/L.', { c1: 100, V1: 1, c2: 20, V2: 3 }, 'factory'], ['Kitchen', 'Adding water', '0.5 L of syrup at 300 g/L with 1.5 L of water (0 g/L).', { c1: 300, V1: 0.5, c2: 0, V2: 1.5 }, 'kitchen'], ['Clinic', 'Saline mix', '2 L at 9 g/L with 1 L at 18 g/L.', { c1: 9, V1: 2, c2: 18, V2: 1 }, 'clinic']] });

  F({ id: 'seawater-salt', s: 'chemistry', t: 'Solutions · Evaporation', y: 'S1', title: 'Salt from sea or lake water', sc: 'out',
    f: 'salt = volume × salinity', sum: 'Salty water contains a fixed mass of salt per litre. Evaporating it leaves that salt behind.',
    p: [['V', 'Volume of water', 1, 10000, 1, 100, 'L'], ['s', 'Salinity (sea 35, salt lake 100+)', 1, 300, 1, 35, 'g/L']],
    o: (p) => [['Salt obtained', (p.V * p.s) / 1000, 'kg']], st: (p) => [`${p.V} × ${p.s} = ${p.V * p.s} g = <b>${f((p.V * p.s) / 1000)} kg</b>`],
    q: (p) => `How many kg of salt can be obtained from ${p.V} L of water containing ${p.s} g/L?`, pr: ['1 000 L of sea water (35 g/L) gives about…', ['3.5 kg', '35 kg', '350 kg'], 1, '35 000 g = 35 kg.'],
    w: 'Salt = volume × grams per litre.', why: 'Salt is harvested by evaporation around the world.',
    u: [U('Salt pans', 'Coastal salt works evaporate sea water in the sun.'), U('Salt lakes', 'Some East African lakes are very salty and produce salt and soda.'), U('Desalination', 'Removing salt makes sea water drinkable.')],
    ex: [['Coast', 'Salt pan', '1 000 L of sea water at 35 g/L.', { V: 1000, s: 35 }], ['Salt lake', 'Very salty lake', '500 L at 120 g/L.', { V: 500, s: 120 }, 'lake'], ['School lab', 'Small sample', '2 L at 35 g/L.', { V: 2, s: 35 }, 'lab']] });

  F({ id: 'direct-proportion', s: 'computing', t: 'Mathematics · Proportion', y: 'S1', title: 'Direct proportion', sc: 'market',
    f: 'y = k × x ; new y = old y × (new x ÷ old x)', sum: 'Two quantities are directly proportional when doubling one doubles the other: price and quantity, distance and fuel.',
    p: [['x1', 'Known amount', 1, 100, 1, 5, 'kg'], ['y1', 'Its cost', 100, 100000, 100, 4000, 'RWF'], ['x2', 'New amount', 1, 100, 1, 12, 'kg']],
    o: (p) => [['New cost', (p.y1 * p.x2) / p.x1, 'RWF'], ['Constant k', p.y1 / p.x1, 'RWF/kg']], st: (p) => [`k = ${p.y1} ÷ ${p.x1} = ${f(p.y1 / p.x1)} RWF per kg`, `new cost = ${f(p.y1 / p.x1)} × ${p.x2} = <b>${f((p.y1 * p.x2) / p.x1)} RWF</b>`],
    q: (p) => `${p.x1} kg of beans cost ${p.y1} RWF. How much do ${p.x2} kg cost?`, pr: ['3 pens cost 600 RWF. 5 pens cost…', ['1 000 RWF', '800 RWF', '1 800 RWF'], 0, '200 each.'],
    w: 'Find the unit amount, then multiply.', why: 'Scaling recipes, prices and medicine doses.',
    u: [U('Shopping', 'Prices scale with quantity.'), U('Medicine', 'Some doses scale with body mass.'), U('Fuel', 'Fuel needed scales with distance.')],
    ex: [['Market', 'Beans', '5 kg cost 4 000 RWF; how much for 12 kg?', { x1: 5, y1: 4000, x2: 12 }], ['Road', 'Fuel cost', '3 L cost 4 500 RWF; how much for 10 L?', { x1: 3, y1: 4500, x2: 10 }], ['Kitchen', 'Recipe', '4 people need 600 g rice (as RWF); how much for 10 people?', { x1: 4, y1: 600, x2: 10 }, 'kitchen']] });

  F({ id: 'inverse-proportion', s: 'computing', t: 'Mathematics · Proportion', y: 'S1', title: 'Inverse proportion', sc: 'farm',
    f: 'x × y = constant ; new y = old y × old x ÷ new x', sum: 'When one quantity doubles and the other halves, they are inversely proportional: more workers, less time.',
    p: [['x1', 'Workers', 1, 50, 1, 4, ''], ['y1', 'Days taken', 1, 100, 1, 12, 'days'], ['x2', 'New number of workers', 1, 50, 1, 6, '']],
    o: (p) => [['New time', (p.x1 * p.y1) / p.x2, 'days']], st: (p) => [`work = ${p.x1} × ${p.y1} = ${p.x1 * p.y1} worker-days`, `time = ${p.x1 * p.y1} ÷ ${p.x2} = <b>${f((p.x1 * p.y1) / p.x2)} days</b>`],
    q: (p) => `${p.x1} workers harvest a field in ${p.y1} days. How long would ${p.x2} workers take?`, tol: 0.01, pr: ['2 workers take 6 days. 3 workers take…', ['9 days', '4 days', '5 days'], 1, '12 ÷ 3.'],
    w: 'x × y stays the same.', why: 'Planning workers, speed and travel time.',
    u: [U('Umuganda', 'More volunteers finish community work faster.'), U('Travel', 'Doubling speed halves journey time.'), U('Food supply', 'More people make supplies last fewer days.')],
    ex: [['Farm', 'Harvest', '4 workers take 12 days; with 6 workers?', { x1: 4, y1: 12, x2: 6 }], ['Village', 'Community work', '10 people take 8 hours; with 16 people?', { x1: 10, y1: 8, x2: 16 }, 'out'], ['Camp', 'Food store', 'Food lasts 30 days for 20 people; for 25 people?', { x1: 20, y1: 30, x2: 25 }]] });

  F({ id: 'ratio-three', s: 'computing', t: 'Mathematics · Ratio', y: 'S1', title: 'Sharing in a three-part ratio', sc: 'factory',
    f: 'share = total × part ÷ (a + b + c)', sum: 'Concrete is often mixed 1 : 2 : 4 (cement : sand : gravel). Add the parts, find one part, multiply.',
    p: [['T', 'Total amount', 10, 5000, 10, 700, 'kg'], ['a', 'Cement parts', 1, 5, 1, 1, ''], ['b', 'Sand parts', 1, 6, 1, 2, ''], ['c', 'Gravel parts', 1, 8, 1, 4, '']],
    o: (p) => [['Cement', (p.T * p.a) / (p.a + p.b + p.c), 'kg'], ['Sand', (p.T * p.b) / (p.a + p.b + p.c), 'kg'], ['Gravel', (p.T * p.c) / (p.a + p.b + p.c), 'kg']], st: (p) => [`parts = ${p.a + p.b + p.c}; one part = ${f(p.T / (p.a + p.b + p.c))} kg`, `cement = <b>${f((p.T * p.a) / (p.a + p.b + p.c))} kg</b>, sand ${f((p.T * p.b) / (p.a + p.b + p.c))} kg, gravel ${f((p.T * p.c) / (p.a + p.b + p.c))} kg`],
    q: (p) => `${p.T} kg of concrete is mixed in the ratio ${p.a} : ${p.b} : ${p.c}. How much cement is needed?`, tol: 0.01, pr: ['700 kg mixed 1 : 2 : 4. Cement?', ['100 kg', '200 kg', '400 kg'], 0, '700 ÷ 7 = 100.'],
    w: 'One part = total ÷ sum of parts.', why: 'Concrete, fertiliser blends and feed mixes use three-part ratios.',
    u: [U('Concrete', '1 : 2 : 4 is a common mix for slabs.'), U('Animal feed', 'Farmers mix maize, soya and minerals in ratios.'), U('Business partners', 'Profits are shared by investment ratio.')],
    ex: [['Building', 'Concrete slab', '700 kg mixed 1 : 2 : 4.', { T: 700, a: 1, b: 2, c: 4 }], ['Farm', 'Chicken feed', '100 kg mixed 5 : 3 : 2 (maize : soya : minerals).', { T: 100, a: 5, b: 3, c: 2 }, 'farm'], ['Farm', 'Cattle feed', '4 500 kg of feed mixed 2 : 3 : 4.', { T: 4500, a: 2, b: 3, c: 4 }, 'farm']] });

  F({ id: 'prism-volume', s: 'computing', t: 'Mathematics · Volume', y: 'S1', title: 'Volume of a prism', sc: 'room',
    f: 'V = area of cross-section × length', sum: 'Any shape with the same cross-section all along its length (prism) has volume = cross-section area × length.',
    p: [['A', 'Cross-section area', 0.1, 50, 0.1, 6, 'm²'], ['L', 'Length', 0.5, 50, 0.5, 10, 'm']],
    o: (p) => [['Volume', p.A * p.L, 'm³']], st: (p) => [`V = ${f(p.A)} × ${f(p.L)} = <b>${f(p.A * p.L)} m³</b>`],
    q: (p) => `A prism has a cross-section of ${f(p.A)} m² and a length of ${f(p.L)} m. What is its volume?`, pr: ['A triangular tent has cross-section 2 m² and length 3 m. Volume?', ['5 m³', '6 m³', '1.5 m³'], 1, '2 × 3.'],
    w: 'Volume = cross-section × length.', why: 'Tents, roofs, ditches and beams are prisms.',
    u: [U('Drainage ditches', 'Engineers find soil to dig from ditch cross-section × length.'), U('Roof spaces', 'Attic volume is a triangular prism.'), U('Timber', 'Beam volumes decide timber prices.')],
    ex: [['Camp', 'Tent', 'A tent with a 3 m² triangular end, 4 m long.', { A: 3, L: 4 }, 'out'], ['Road', 'Ditch', 'A ditch with 0.8 m² cross-section, 50 m long.', { A: 0.8, L: 50 }, 'road'], ['Building', 'Roof space', 'A roof with 6 m² gable, 10 m long.', { A: 6, L: 10 }, 'out']] });

  F({ id: 'exchange-rate', s: 'computing', t: 'Mathematics · Money', y: 'S1', title: 'Exchange rates', sc: 'market',
    f: 'RWF = foreign amount × rate (RWF per unit)', sum: 'An exchange rate tells how many Rwandan francs one unit of another currency is worth (rates here are illustrative).',
    p: [['a', 'Foreign amount', 1, 10000, 1, 100, 'units'], ['r', 'Rate (illustrative)', 1, 2000, 1, 1300, 'RWF per unit']],
    o: (p) => [['Value in RWF', p.a * p.r, 'RWF']], st: (p) => [`${p.a} × ${p.r} = <b>${f(p.a * p.r)} RWF</b>`],
    q: (p) => `At an illustrative rate of ${p.r} RWF per dollar, how many RWF is ${p.a} dollars?`, pr: ['To change RWF into dollars you…', ['multiply by the rate', 'divide by the rate', 'add the rate'], 1, 'Dollars = RWF ÷ rate.'],
    w: 'Local = foreign × rate; foreign = local ÷ rate.', why: 'Trade, tourism and imports depend on exchange rates.',
    u: [U('Cross-border trade', 'Traders at borders convert between currencies daily.'), U('Tourism', 'Tourists change money for park fees and hotels.'), U('Imports', 'Fuel and phone prices change with exchange rates.')],
    ex: [['Border', 'Trader', '100 dollars at 1 300 RWF per dollar (illustrative).', { a: 100, r: 1300 }], ['Hotel', 'Tourist', '250 euros at 1 450 RWF per euro (illustrative).', { a: 250, r: 1450 }, 'room'], ['Market', 'Shilling', '5 000 shillings at 10 RWF each (illustrative).', { a: 5000, r: 10 }]] });

  F({ id: 'text-size', s: 'computing', t: 'Computing · Data', y: 'S1', title: 'Size of a text file', sc: 'phone',
    f: 'size (bytes) = characters × bytes per character', sum: 'Simple text uses 1 byte (8 bits) per character; Unicode text with emoji can use more.',
    p: [['c', 'Characters', 10, 1000000, 10, 2000, ''], ['b', 'Bytes per character', 1, 4, 1, 1, 'B']],
    o: (p) => [['Size', p.c * p.b, 'bytes'], ['Kilobytes', (p.c * p.b) / 1000, 'KB']], st: (p) => [`${p.c} × ${p.b} = <b>${f(p.c * p.b)} bytes</b> = ${f((p.c * p.b) / 1000)} KB`],
    q: (p) => `A message has ${p.c} characters at ${p.b} byte(s) each. How many bytes is it?`, pr: ['A 160-character SMS at 1 byte each is…', ['160 bytes', '1 280 bytes', '20 bytes'], 0, '160 × 1.'],
    w: 'Size = characters × bytes each.', why: 'Shows why text is cheap to send compared with photos and videos.',
    u: [U('SMS', 'An SMS holds 160 basic characters.'), U('Books', 'A whole novel is only about 1 MB of text.'), U('Data bundles', 'Text messages use very little data.')],
    ex: [['Phone', 'SMS', '160 characters, 1 byte each.', { c: 160, b: 1 }], ['School', 'Essay', 'A 12 000-character essay.', { c: 12000, b: 1 }, 'school'], ['Phone', 'Emoji chat', '500 characters at 4 bytes each.', { c: 500, b: 4 }]] });

  F({ id: 'linear-search', s: 'computing', t: 'Computing · Algorithms', y: 'S1', title: 'Linear search', sc: 'room',
    f: 'worst case = n checks ; average ≈ n ÷ 2', sum: 'Linear search checks items one by one. For n items it may need n checks; on average about half.',
    p: [['n', 'Items in the list', 1, 1000000, 1, 1000, ''], ['t', 'Time per check', 0.001, 10, 0.001, 0.5, 'ms']],
    o: (p) => [['Worst-case time', p.n * p.t, 'ms'], ['Average checks', (p.n + 1) / 2, '']], st: (p) => [`worst checks = ${p.n}`, `worst time = ${p.n} × ${f(p.t, 4)} = <b>${f(p.n * p.t)} ms</b>`],
    q: (p) => `A list has ${p.n} items and each check takes ${f(p.t, 4)} ms. What is the worst-case search time (ms)?`, tol: 0.01, pr: ['Binary search on a sorted list of 1 000 needs about…', ['1 000 checks', '10 checks', '500 checks'], 1, 'log₂ 1 000 ≈ 10.'],
    w: 'Worst case = n checks.', why: 'Choosing fast algorithms matters for big data.',
    u: [U('Contacts', 'Phones search contacts; sorted lists allow faster methods.'), U('Registers', 'Finding a name in an unsorted register is linear search.'), U('Databases', 'Indexes avoid slow linear scans.')],
    ex: [['School', 'Class register', '45 names, 2 ms per check.', { n: 45, t: 2 }, 'school'], ['Office', 'Records', '10 000 records, 0.1 ms per check.', { n: 10000, t: 0.1 }], ['Phone', 'Messages', '5 000 messages, 0.01 ms each.', { n: 5000, t: 0.01 }, 'phone']] });

  F({ id: 'ppi', s: 'computing', t: 'Computing · Screens', y: 'S1', title: 'Pixel density (PPI)', sc: 'phone',
    f: 'PPI = √(width² + height²) ÷ diagonal (inches)', sum: 'Pixels per inch tells how sharp a screen is: more pixels squeezed into each inch.',
    p: [['w', 'Width', 320, 4000, 10, 1080, 'px'], ['h', 'Height', 240, 4000, 10, 2400, 'px'], ['d', 'Diagonal', 3, 80, 0.1, 6.5, 'inches']],
    o: (p) => [['Pixel density', Math.hypot(p.w, p.h) / p.d, 'PPI']], st: (p) => [`diagonal pixels = √(${p.w}² + ${p.h}²) = ${f(Math.hypot(p.w, p.h))}`, `PPI = ${f(Math.hypot(p.w, p.h))} ÷ ${f(p.d)} = <b>${f(Math.hypot(p.w, p.h) / p.d)}</b>`],
    q: (p) => `A ${f(p.d)}-inch screen is ${p.w} × ${p.h} pixels. What is its pixel density?`, tol: 0.01, pr: ['The same resolution on a bigger TV gives…', ['higher PPI', 'lower PPI', 'the same PPI'], 1, 'Pixels spread over more inches.'],
    w: 'PPI = diagonal pixels ÷ diagonal inches.', why: 'Sharper screens are easier to read.',
    u: [U('Phones', 'Most phones have 300–500 PPI.'), U('TVs', 'TVs have low PPI but are viewed from far away.'), U('Printing', 'Photos print well at about 300 PPI.')],
    ex: [['Phone', 'Smartphone', '1 080 × 2 400 on a 6.5-inch screen.', { w: 1080, h: 2400, d: 6.5 }], ['Home', 'TV', '1 920 × 1 080 on a 43-inch TV.', { w: 1920, h: 1080, d: 43 }, 'room'], ['School', 'Tablet', '1 280 × 800 on a 10.1-inch tablet.', { w: 1280, h: 800, d: 10.1 }, 'school']] });

  F({ id: 'time-zone', s: 'computing', t: 'Mathematics · Time zones', y: 'S1', title: 'Time zones', sc: 'phone',
    f: 'local time = Kigali time + (zone offset − 2)', sum: 'Rwanda is at UTC+2. Each 15° of longitude is about one hour of time difference.',
    p: [['k', 'Kigali time (hour)', 0, 23, 1, 14, 'h'], ['z', 'Other zone (UTC offset)', -10, 12, 1, -5, 'h']],
    o: (p) => [['Local time there', (((p.k + p.z - 2) % 24) + 24) % 24, 'h']], st: (p) => [`difference = ${p.z} − 2 = ${p.z - 2} h`, `${p.k} + (${p.z - 2}) = <b>${(((p.k + p.z - 2) % 24) + 24) % 24}:00</b>`],
    q: (p) => `It is ${p.k}:00 in Kigali (UTC+2). What hour is it in a city at UTC${p.z >= 0 ? '+' : ''}${p.z}?`, abs: 0.1, pr: ['When it is 14:00 in Kigali, in London (UTC+0) it is…', ['12:00', '16:00', '14:00'], 0, '2 hours behind.'],
    w: 'Add the difference in UTC offsets.', why: 'Online classes, calls and flights cross time zones.',
    u: [U('Video calls', 'Teams across continents schedule meetings using offsets.'), U('Flights', 'Arrival times are in local time.'), U('Sport', 'World Cup matches are shown at different local times.')],
    ex: [['Phone', 'Call to London', '14:00 in Kigali; London is UTC+0.', { k: 14, z: 0 }], ['Office', 'Meeting with New York', '16:00 in Kigali; New York is UTC−5.', { k: 16, z: -5 }, 'room'], ['Flight', 'To Dubai', '20:00 in Kigali; Dubai is UTC+4.', { k: 20, z: 4 }, 'space']] });

  F({ id: 'tank-fill', s: 'computing', t: 'Mathematics · Rates', y: 'S1', title: 'Time to fill a tank', sc: 'farm',
    f: 'time = volume ÷ flow rate', sum: 'A pipe delivers a certain number of litres per minute. Divide the tank volume by it.',
    p: [['V', 'Tank volume', 50, 20000, 50, 2000, 'L'], ['q', 'Flow rate', 1, 200, 1, 12, 'L/min']],
    o: (p) => [['Time', p.V / p.q, 'min'], ['In hours', p.V / p.q / 60, 'h']], st: (p) => [`t = ${p.V} ÷ ${p.q} = <b>${f(p.V / p.q)} min</b> (${f(p.V / p.q / 60)} h)`],
    q: (p) => `A ${p.V} L tank is filled by a tap giving ${p.q} L/min. How many minutes does it take?`, tol: 0.01, pr: ['Two identical taps fill a tank in…', ['half the time', 'double the time', 'the same time'], 0, 'Flow doubles.'],
    w: 'Time = volume ÷ flow rate.', why: 'Water supply planning for homes, schools and farms.',
    u: [U('Water tanks', 'Families estimate how long a tap fills a tank.'), U('Irrigation', 'Farmers plan pumping time for fields.'), U('Fuel stations', 'Pumps deliver litres per minute.')],
    ex: [['Farm', 'Irrigation tank', '2 000 L tank, 12 L/min.', { V: 2000, q: 12 }], ['School', 'School tank', '10 000 L tank, 50 L/min.', { V: 10000, q: 50 }, 'school'], ['Home', 'Jerrycans', '100 L (5 jerrycans) from a 5 L/min tap.', { V: 100, q: 5 }, 'out']] });

  F({ id: 'fuel-cost-km', s: 'computing', t: 'Mathematics · Rates', y: 'S1', title: 'Fuel cost per kilometre', sc: 'road',
    f: 'cost per km = fuel price ÷ km per litre', sum: 'Divide the price of a litre by how far one litre takes you.',
    p: [['pr', 'Fuel price (illustrative)', 1000, 2500, 10, 1600, 'RWF/L'], ['k', 'Distance per litre', 5, 60, 1, 35, 'km/L'], ['d', 'Trip distance', 1, 500, 1, 70, 'km']],
    o: (p) => [['Trip cost', (p.pr / p.k) * p.d, 'RWF'], ['Cost per km', p.pr / p.k, 'RWF/km']], st: (p) => [`per km = ${p.pr} ÷ ${p.k} = ${f(p.pr / p.k)} RWF`, `trip = ${f(p.pr / p.k)} × ${p.d} = <b>${f((p.pr / p.k) * p.d)} RWF</b>`],
    q: (p) => `Fuel costs ${p.pr} RWF/L and a moto does ${p.k} km per litre. What does a ${p.d} km trip cost?`, tol: 0.01, pr: ['A more fuel-efficient moto has…', ['lower cost per km', 'higher cost per km', 'the same'], 0, 'More km per litre.'],
    w: 'Cost per km = price ÷ km per litre.', why: 'Moto drivers set fares to cover fuel and earn a profit.',
    u: [U('Moto taxis', 'Riders calculate fuel cost per trip.'), U('Choosing vehicles', 'Buyers compare fuel efficiency.'), U('Electric motos', 'Charging cost per km is much lower than petrol.')],
    ex: [['Road', 'Moto trip', '1 600 RWF/L, 35 km/L, 70 km.', { pr: 1600, k: 35, d: 70 }], ['Road', 'Car trip', '1 600 RWF/L, 12 km/L, 135 km.', { pr: 1600, k: 12, d: 135 }], ['Road', 'Delivery van', '1 700 RWF/L, 8 km/L, 200 km.', { pr: 1700, k: 8, d: 200 }]] });

  F({ id: 'bmi', s: 'computing', t: 'Mathematics · Health data', y: 'S1', title: 'Body mass index (BMI)', sc: 'clinic',
    f: 'BMI = mass (kg) ÷ height² (m²)', sum: 'BMI is a quick screening number for adults comparing mass with height. It is only a rough guide.',
    p: [['m', 'Mass', 30, 150, 1, 65, 'kg'], ['h', 'Height', 1.3, 2.1, 0.01, 1.7, 'm']],
    o: (p) => [['BMI', p.m / (p.h * p.h), 'kg/m²']], st: (p) => [`${p.m} ÷ ${f(p.h)}² = <b>${f(p.m / (p.h * p.h))} kg/m²</b>`, '!For adults: 18.5–25 is the usual healthy range. Children use growth charts instead.'],
    q: (p) => `An adult has a mass of ${p.m} kg and a height of ${f(p.h)} m. What is the BMI?`, tol: 0.01, pr: ['BMI divides mass by…', ['height', 'height squared', 'age'], 1, 'm ÷ h².'],
    w: 'BMI = mass ÷ height².', why: 'Health workers screen for under- and over-nutrition.',
    u: [U('Health checks', 'Clinics use BMI as a first screening tool.'), U('Nutrition surveys', 'Surveys track nutrition across populations.'), U('Limits', 'BMI ignores muscle; athletes may score high but be healthy.')],
    ex: [['Clinic', 'Adult check-up', '65 kg, 1.70 m.', { m: 65, h: 1.7 }], ['Sport', 'Athlete', '80 kg, 1.85 m.', { m: 80, h: 1.85 }, 'sport'], ['Clinic', 'Low weight', '45 kg, 1.65 m.', { m: 45, h: 1.65 }]] });

  F({ id: 'linear-sequence', s: 'computing', t: 'Mathematics · Sequences', y: 'S1', title: 'nth term of a linear sequence', sc: 'school',
    f: 'term n = first term + (n − 1) × difference', sum: 'When a pattern goes up by the same amount each time, any term can be found directly.',
    p: [['a', 'First term', -20, 100, 1, 5, ''], ['d', 'Difference', -10, 20, 1, 3, ''], ['n', 'Term number', 1, 200, 1, 20, '']],
    o: (p) => [['Term n', p.a + (p.n - 1) * p.d, '']], st: (p) => [`${p.a} + (${p.n} − 1) × ${p.d} = <b>${p.a + (p.n - 1) * p.d}</b>`],
    q: (p) => `A sequence starts at ${p.a} and goes up by ${p.d} each time. What is term ${p.n}?`, abs: 0.1, pr: ['5, 8, 11, 14, … the 10th term is', ['32', '35', '30'],0, '5 + 9 × 3 = 32.'],
    w: 'Term n = a + (n − 1)d.', why: 'Seating rows, savings plans and patterns grow this way.',
    u: [U('Stadium rows', 'Each row has a few more seats than the one in front.'), U('Savings', 'Adding the same amount each week.'), U('Building blocks', 'Brick courses in a stepped wall.')],
    ex: [['Stadium', 'Seats per row', 'Row 1 has 20 seats; each row adds 2. Row 15?', { a: 20, d: 2, n: 15 }, 'sport'], ['Hall', 'Rows of chairs', 'Row 1 has 12 chairs and each row has 4 more. Row 12?', { a: 12, d: 4, n: 12 }, 'room'], ['School', 'Pattern', '5, 8, 11, … term 20.', { a: 5, d: 3, n: 20 }]] });

  F({ id: 'hectares', s: 'computing', t: 'Mathematics · Area units', y: 'S1', title: 'Square metres, ares and hectares', sc: 'farm',
    f: '1 hectare = 10 000 m² ; 1 are = 100 m²', sum: 'Land is measured in hectares. A hectare is a square 100 m by 100 m.',
    p: [['a', 'Area', 10, 500000, 10, 7500, 'm²']],
    o: (p) => [['Hectares', p.a / 10000, 'ha'], ['Ares', p.a / 100, 'a']], st: (p) => [`${p.a} ÷ 10 000 = <b>${f(p.a / 10000, 4)} ha</b>`, `${p.a} ÷ 100 = ${f(p.a / 100)} ares`],
    q: (p) => `How many hectares is ${p.a} m²?`, tol: 0.001, pr: ['A football pitch (about 105 m × 68 m) is roughly…', ['0.7 ha', '7 ha', '70 ha'], 0, '7 140 m² ≈ 0.71 ha.'],
    w: 'm² ÷ 10 000 = ha.', why: 'Land titles, farm advice and fertiliser rates use hectares.',
    u: [U('Land registration', 'Plots are recorded in m² and hectares.'), U('Farm advice', 'Seed and fertiliser rates are per hectare.'), U('Forests and parks', 'Nyungwe and Akagera are measured in hectares.')],
    ex: [['Farm', 'Family farm', 'A farm of 7 500 m².', { a: 7500 }], ['Sport', 'Football pitch', 'A pitch of about 7 140 m².', { a: 7140 }, 'sport'], ['Cooperative', 'Tea estate', 'An estate of 250 000 m².', { a: 250000 }]] });

  F({ id: 'successive-discount', s: 'computing', t: 'Mathematics · Percentages', y: 'S1', title: 'Two discounts in a row', sc: 'market',
    f: 'final = price × (1 − d₁) × (1 − d₂)', sum: 'Two discounts one after the other are NOT the same as adding them. The second applies to the already reduced price.',
    p: [['P', 'Price', 1000, 200000, 500, 50000, 'RWF'], ['d1', 'First discount', 0, 60, 5, 20, '%'], ['d2', 'Second discount', 0, 60, 5, 10, '%']],
    o: (p) => [['Final price', p.P * (1 - p.d1 / 100) * (1 - p.d2 / 100), 'RWF'], ['Total discount', 100 * (1 - (1 - p.d1 / 100) * (1 - p.d2 / 100)), '%']], st: (p) => [`after first: ${p.P} × ${f(1 - p.d1 / 100)} = ${f(p.P * (1 - p.d1 / 100))}`, `after second: × ${f(1 - p.d2 / 100)} = <b>${f(p.P * (1 - p.d1 / 100) * (1 - p.d2 / 100))} RWF</b>`, `total discount = ${f(100 * (1 - (1 - p.d1 / 100) * (1 - p.d2 / 100)))} % (not ${p.d1 + p.d2} %)`],
    q: (p) => `A ${p.P} RWF item gets ${p.d1} % off, then a further ${p.d2} % off. What is the final price?`, tol: 0.01, pr: ['20 % off then 10 % off is a total of…', ['30 %', '28 %', '32 %'], 1, '0.8 × 0.9 = 0.72 → 28 %.'],
    w: 'Multiply the multipliers.', why: 'Avoid being misled by sales and understand price changes.',
    u: [U('Sales', '“Extra 10 % off sale prices” is a successive discount.'), U('Inflation', 'Prices rising 10 % two years running rise 21 %, not 20 %.'), U('Depreciation', 'Values falling by a percentage each year compound.')],
    ex: [['Shop', 'Holiday sale', '50 000 RWF, 20 % then 10 % off.', { P: 50000, d1: 20, d2: 10 }], ['Market', 'Bulk buy', '20 000 RWF, 10 % then 5 % off.', { P: 20000, d1: 10, d2: 5 }], ['Phone shop', 'Phone deal', '150 000 RWF, 15 % then 15 % off.', { P: 150000, d1: 15, d2: 15 }, 'phone']] });

  F({ id: 'midpoint', s: 'computing', t: 'Mathematics · Coordinates', y: 'S1', title: 'Midpoint of a line', sc: 'road',
    f: 'midpoint = ((x₁ + x₂) ÷ 2, (y₁ + y₂) ÷ 2)', sum: 'The midpoint is halfway between two points: average the x values and the y values.',
    p: [['x1', 'x₁', -20, 20, 1, 2, ''], ['y1', 'y₁', -20, 20, 1, 3, ''], ['x2', 'x₂', -20, 20, 1, 10, ''], ['y2', 'y₂', -20, 20, 1, 9, '']],
    o: (p) => [['Midpoint x', (p.x1 + p.x2) / 2, ''], ['Midpoint y', (p.y1 + p.y2) / 2, '']], st: (p) => [`x = (${p.x1} + ${p.x2}) ÷ 2 = <b>${f((p.x1 + p.x2) / 2)}</b>`, `y = (${p.y1} + ${p.y2}) ÷ 2 = ${f((p.y1 + p.y2) / 2)}`],
    q: (p) => `Find the x-coordinate of the midpoint between (${p.x1}, ${p.y1}) and (${p.x2}, ${p.y2}).`, abs: 0.01, pr: ['Midpoint of (0, 0) and (6, 4)?', ['(3, 2)', '(6, 4)', '(12, 8)'], 0, 'Average each coordinate.'],
    w: 'Average the x’s and the y’s.', why: 'Placing a well or bus stop halfway between two villages.',
    u: [U('Planning', 'A health post halfway between two villages serves both fairly.'), U('Maps', 'Map apps find meeting points.'), U('Bridges', 'Engineers place supports at midpoints.')],
    ex: [['Village', 'Halfway well', 'Villages at (2, 3) and (10, 9) km on a map grid.', { x1: 2, y1: 3, x2: 10, y2: 9 }, 'out'], ['Town', 'Bus stop', 'Stops at (−4, 1) and (6, 5).', { x1: -4, y1: 1, x2: 6, y2: 5 }], ['School', 'Graph', 'Points (1, 1) and (5, 7).', { x1: 1, y1: 1, x2: 5, y2: 7 }, 'school']] });

  F({ id: 'kite-area', s: 'computing', t: 'Mathematics · Geometry', y: 'S1', title: 'Area of a kite or rhombus', sc: 'sport',
    f: 'A = d₁ × d₂ ÷ 2', sum: 'A kite or rhombus has diagonals that cross at right angles. Its area is half their product.',
    p: [['d1', 'Diagonal 1', 0.1, 50, 0.1, 0.8, 'm'], ['d2', 'Diagonal 2', 0.1, 50, 0.1, 0.6, 'm']],
    o: (p) => [['Area', (p.d1 * p.d2) / 2, 'm²']], st: (p) => [`A = ${f(p.d1)} × ${f(p.d2)} ÷ 2 = <b>${f((p.d1 * p.d2) / 2, 4)} m²</b>`],
    q: (p) => `A kite has diagonals of ${f(p.d1)} m and ${f(p.d2)} m. What is its area?`, tol: 0.01, pr: ['Diagonals 6 and 4 →', ['24', '12', '10'], 1, '24 ÷ 2.'],
    w: 'Area = half the product of the diagonals.', why: 'Kites, tiles and diamond shapes in design.',
    u: [U('Kite making', 'Paper needed for a kite.'), U('Floor tiles', 'Diamond tiles are rhombuses.'), U('Signs', 'Diamond road signs.')],
    ex: [['Sport', 'Paper kite', 'Diagonals 0.8 m and 0.6 m.', { d1: 0.8, d2: 0.6 }], ['Building', 'Diamond tile', 'Diagonals 0.3 m and 0.3 m.', { d1: 0.3, d2: 0.3 }, 'room'], ['Road', 'Warning sign', 'Diagonals 0.9 m and 0.9 m.', { d1: 0.9, d2: 0.9 }, 'road']] });
})();
