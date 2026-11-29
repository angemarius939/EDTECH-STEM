/* CHP formula library: Primary 6 and Senior 1. */
(function () {
  'use strict';
  const F = CHP.F, v = F.v, f = CHP.util.fmt;
  const fr = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;
  const rad = (d) => (d * Math.PI) / 180;

  /* =========================== PRIMARY 6 =========================== */
  F({ id: 'fraction-of', s: 'computing', t: 'Mathematics · Fractions', y: 'P6', title: 'Fraction of an amount', sc: 'market',
    f: `${fr(v('a'), v('b'))} of ${v('N')} = ${v('N')} ÷ ${v('b')} × ${v('a')}`, sum: 'To find a fraction of an amount, divide by the bottom number (to get one part) and multiply by the top number.',
    v: [['a', 'Top number (parts you take)', ''], ['b', 'Bottom number (equal parts)', ''], ['N', 'The whole amount', '']],
    p: [['a', 'Top number', 1, 9, 1, 3, ''], ['b', 'Bottom number', 2, 12, 1, 4, ''], ['N', 'Whole amount', 12, 1200, 12, 240, '']], ok: (p) => p.a < p.b,
    o: (p) => [['Answer', (p.N / p.b) * p.a, ''], ['One part', p.N / p.b, '']], st: (p) => [`one part = ${p.N} ÷ ${p.b} = ${f(p.N / p.b)}`, `${p.a} parts = ${f(p.N / p.b)} × ${p.a} = <b>${f((p.N / p.b) * p.a)}</b>`],
    q: (p) => `What is ${p.a}/${p.b} of ${p.N}?`, pr: ['What is ¾ of 200?', ['150', '75', '50'], 0, '200 ÷ 4 = 50 per quarter; 3 quarters = 150.'],
    w: 'Divide by the bottom, multiply by the top.', an: 'Cut a cake into b equal slices and take a slices.', why: 'Fractions are used to share food, money, land and time fairly.',
    u: [['Sharing harvests', 'Families share a harvest so each person gets a fair fraction.'], ['Recipes', 'Cooks use ½ or ¼ of a recipe when cooking for fewer people.'], ['Discounts', 'A “⅓ off” sale means you pay ⅔ of the price.']],
    how: ['Divide the amount by the bottom number.', 'Multiply by the top number.'], mi: ['Dividing by the top number.'],
    ex: [['Farm', 'Sharing maize', 'A farmer gives ⅖ of 150 kg of maize to the school feeding programme.', { a: 2, b: 5, N: 150 }, 'farm'], ['Home', 'Pocket money', 'Eric saves ¾ of his 2 000 RWF pocket money.', { a: 3, b: 4, N: 2000 }], ['School', 'Girls in a class', '⅗ of the 45 pupils in a class are girls.', { a: 3, b: 5, N: 45 }, 'school']] });

  F({ id: 'percent-of', s: 'computing', t: 'Mathematics · Percentages', y: 'P6', title: 'Percentage of an amount', sc: 'market',
    f: `${v('r')} % of ${v('N')} = ${fr(v('r'), '100')} × ${v('N')}`, sum: 'Per cent means “out of 100”. 25 % of something is 25 out of every 100 parts.',
    v: [['r', 'Percentage', '%'], ['N', 'Whole amount', '']],
    p: [['r', 'Percentage', 1, 100, 1, 15, '%'], ['N', 'Amount', 100, 100000, 100, 8000, 'RWF']],
    o: (p) => [['Answer', (p.r / 100) * p.N, 'RWF']], st: (p) => [`${p.r} ÷ 100 = ${f(p.r / 100)}`, `${f(p.r / 100)} × ${p.N} = <b>${f((p.r / 100) * p.N)} RWF</b>`],
    q: (p) => `Find ${p.r} % of ${p.N} RWF.`, pr: ['What is 10 % of 5 000 RWF?', ['50 RWF', '500 RWF', '5 000 RWF'], 1, '10 % is one tenth: 5 000 ÷ 10 = 500.'],
    w: 'Percentage of an amount = rate ÷ 100 × amount.', an: '10 % is like taking 10 sweets from every 100.', why: 'Percentages describe discounts, taxes, interest, exam marks and survey results.',
    u: [['VAT', 'Value added tax is charged as a percentage of a price.'], ['Exam marks', 'Marks are turned into percentages so different tests can be compared.'], ['Mobile money fees', 'Some transfer fees are a percentage of the amount sent.']],
    how: ['Divide the percentage by 100.', 'Multiply by the amount.'], mi: ['Multiplying by the percentage without dividing by 100.'],
    ex: [['Shop', 'Tax on a radio', 'A radio costs 20 000 RWF. VAT is 18 %. How much is the VAT?', { r: 18, N: 20000 }, 'market'], ['Cooperative', 'Cooperative fee', 'A cooperative keeps 5 % of a 60 000 RWF sale as a fee.', { r: 5, N: 60000 }, 'farm'], ['Savings', 'Saving part of a salary', 'A worker saves 20 % of 150 000 RWF.', { r: 20, N: 150000 }]] });

  F({ id: 'discount', s: 'computing', t: 'Mathematics · Money', y: 'P6', title: 'Discounts and sale prices', sc: 'market',
    f: `sale price = ${v('P')} × (1 − ${fr(v('d'), '100')})`, sum: 'A discount takes a percentage off the price. The sale price is what is left.',
    v: [['P', 'Original price', 'RWF'], ['d', 'Discount', '%']],
    p: [['P', 'Original price', 500, 100000, 500, 12000, 'RWF'], ['d', 'Discount', 5, 70, 5, 25, '%']],
    o: (p) => [['Sale price', p.P * (1 - p.d / 100), 'RWF'], ['Money saved', (p.P * p.d) / 100, 'RWF']], st: (p) => [`saved = ${p.d} % of ${p.P} = ${f((p.P * p.d) / 100)} RWF`, `sale price = ${p.P} − ${f((p.P * p.d) / 100)} = <b>${f(p.P * (1 - p.d / 100))} RWF</b>`],
    q: (p) => `A pair of shoes costs ${p.P} RWF. There is a ${p.d} % discount. What is the sale price?`, pr: ['A 10 000 RWF bag has 20 % off. The sale price is…', ['8 000 RWF', '2 000 RWF', '9 800 RWF'], 0, '20 % of 10 000 = 2 000; 10 000 − 2 000 = 8 000.'],
    w: 'Sale price = price − discount.', an: 'A 25 % discount means you pay for 3 of every 4 parts.', why: 'Shoppers compare offers; shops plan sales without losing money.',
    u: [['Market bargaining', 'Traders reduce prices by a percentage for loyal customers.'], ['School fees', 'Some schools give sibling discounts as a percentage.'], ['Online shopping', 'Websites show “−30 %” labels; the sale price is calculated this way.']],
    how: ['Find the discount: d % of the price.', 'Subtract it from the price.'], mi: ['Subtracting the percentage number itself from the price.'],
    ex: [['Market', 'Shirt on sale', 'A shirt costs 8 000 RWF with 15 % off.', { P: 8000, d: 15 }], ['Shop', 'Phone discount', 'A phone costs 90 000 RWF with 10 % off.', { P: 90000, d: 10 }, 'phone'], ['Bookshop', 'Books for school', 'Books worth 25 000 RWF get a 20 % school discount.', { P: 25000, d: 20 }, 'school']] });

  F({ id: 'shopping', s: 'computing', t: 'Mathematics · Money', y: 'P6', title: 'Shopping: total cost and change', sc: 'market',
    f: `total = ${v('pr', 'price')} × ${v('n', 'quantity')} ,&nbsp; change = ${v('pd', 'paid')} − total`, sum: 'Multiply the price of one item by how many you buy, then subtract the total from what you paid to get your change.',
    v: [['price', 'Price of one item', 'RWF', 'pr'], ['quantity', 'Number of items', '', 'n'], ['paid', 'Money given', 'RWF', 'pd']],
    p: [['pr', 'Price of one item', 50, 2000, 50, 350, 'RWF'], ['n', 'Quantity', 1, 20, 1, 4, ''], ['pd', 'Money paid', 1000, 50000, 1000, 5000, 'RWF']], ok: (p) => p.pd >= p.pr * p.n,
    o: (p) => [['Change', p.pd - p.pr * p.n, 'RWF'], ['Total cost', p.pr * p.n, 'RWF']], st: (p) => [`total = ${p.pr} × ${p.n} = ${p.pr * p.n} RWF`, `change = ${p.pd} − ${p.pr * p.n} = <b>${p.pd - p.pr * p.n} RWF</b>`],
    q: (p) => `You buy ${p.n} items at ${p.pr} RWF each and pay with ${p.pd} RWF. How much change do you get?`, pr: ['3 notebooks at 400 RWF, paid with 2 000 RWF. Change?', ['800 RWF', '1 200 RWF', '1 600 RWF'], 0, '3 × 400 = 1 200; 2 000 − 1 200 = 800.'],
    w: 'Total = price × quantity; change = paid − total.', an: 'Like counting coins back at a shop counter.', why: 'Everyone shops; checking change protects your money.',
    u: [['Market stalls', 'Traders add up items quickly and give change.'], ['Mobile money', 'Paying exact amounts by phone still needs a correct total.'], ['Shop tills', 'Electronic tills multiply price by quantity for every item.']],
    how: ['Multiply price by quantity.', 'Subtract from the money paid.'], mi: ['Forgetting to multiply by the quantity.'],
    ex: [['Market', 'Buying avocados', '6 avocados at 200 RWF each, paid with 2 000 RWF.', { pr: 200, n: 6, pd: 2000 }], ['Shop', 'School pens', '5 pens at 150 RWF each, paid with 1 000 RWF.', { pr: 150, n: 5, pd: 1000 }, 'school'], ['Bus park', 'Bus tickets', '3 tickets at 600 RWF, paid with 5 000 RWF.', { pr: 600, n: 3, pd: 5000 }, 'road']] });

  F({ id: 'unit-price', s: 'computing', t: 'Mathematics · Rates', y: 'P6', title: 'Unit price: which is the better buy?', sc: 'market',
    f: `unit price = ${fr(v('c', 'cost'), v('m', 'amount'))}`, sum: 'Divide the cost by the amount (kg, litres, items) to compare packs of different sizes fairly.',
    v: [['cost', 'Price of the pack', 'RWF', 'c'], ['amount', 'Size of the pack', 'kg', 'm']],
    p: [['c', 'Price of the pack', 100, 20000, 100, 4500, 'RWF'], ['m', 'Size', 0.5, 25, 0.5, 5, 'kg']],
    o: (p) => [['Price per kg', p.c / p.m, 'RWF']], st: (p) => [`unit price = ${p.c} ÷ ${f(p.m)} = <b>${f(p.c / p.m)} RWF per kg</b>`],
    q: (p) => `A ${f(p.m)} kg bag of rice costs ${p.c} RWF. What is the price per kg?`, pr: ['2 kg for 2 400 RWF or 5 kg for 5 500 RWF. Which is cheaper per kg?', ['2 kg bag', '5 kg bag', 'Same'], 1, '1 200 vs 1 100 RWF per kg.'],
    w: 'Price per unit = cost ÷ amount.', an: 'Like asking “how much for just one?”', why: 'It helps families spend less by finding the better buy.',
    u: [['Supermarkets', 'Shelf labels show price per kg or litre so shoppers can compare.'], ['Fuel', 'Fuel is sold by price per litre.'], ['Data bundles', 'Comparing RWF per GB shows the best internet bundle.']],
    how: ['Divide the price by the size.', 'Compare the answers; smaller is cheaper.'], mi: ['Comparing total prices of different-sized packs.'],
    ex: [['Market', 'A bag of rice', 'A 10 kg bag of rice costs 12 000 RWF.', { c: 12000, m: 10 }], ['Shop', 'Cooking oil', '3 litres of cooking oil cost 7 500 RWF (per litre).', { c: 7500, m: 3 }, 'kitchen'], ['Market', 'Beans', '2.5 kg of beans cost 2 500 RWF.', { c: 2500, m: 2.5 }]] });

  F({ id: 'square', s: 'computing', t: 'Mathematics · Measurement', y: 'P6', title: 'Area and perimeter of a square', sc: 'farm',
    f: `${v('A')} = ${v('s')}² ,&nbsp; ${v('Pm', 'P')} = 4${v('s')}`, sum: 'All four sides of a square are equal, so the area is side × side and the perimeter is 4 × side.',
    v: [['A', 'Area', 'm²'], ['P', 'Perimeter', 'm', 'Pm'], ['s', 'Side length', 'm']],
    p: [['s', 'Side', 1, 50, 1, 12, 'm']],
    o: (p) => [['Area', p.s * p.s, 'm²'], ['Perimeter', 4 * p.s, 'm']], st: (p) => [`A = ${p.s} × ${p.s} = <b>${p.s * p.s} m²</b>`, `P = 4 × ${p.s} = <b>${4 * p.s} m</b>`],
    q: (p) => `A square garden has sides of ${p.s} m. What is its area?`, pr: ['If you double the side of a square, its area becomes…', ['2 times bigger', '4 times bigger', 'the same'], 1, '(2s)² = 4s².'],
    w: 'Area = side²; perimeter = 4 × side.', an: 'Tiles on a square floor: a row of s tiles, and s rows.', why: 'Square plots, tiles, boards and fields are measured this way.',
    u: [['Floor tiles', 'Tilers count square tiles to cover floors.'], ['Chessboards', '8 × 8 = 64 squares.'], ['Square fields', 'Farmers measure square plots to plan seed and fencing.']],
    how: ['Area: multiply the side by itself.', 'Perimeter: multiply the side by 4.'], mi: ['Calculating 2 × side instead of side × side.'],
    ex: [['Farm', 'A square vegetable bed', 'A square bed has sides of 6 m.', { s: 6 }], ['School', 'Classroom floor', 'A square classroom is 8 m on each side.', { s: 8 }, 'school'], ['Village', 'Square plot', 'A square plot of land is 30 m on each side.', { s: 30 }, 'out']] });

  F({ id: 'time-convert', s: 'computing', t: 'Mathematics · Time', y: 'P6', title: 'Converting units of time', sc: 'school',
    f: `minutes = ${v('h')} × 60 + ${v('m')} ,&nbsp; seconds = minutes × 60`, sum: 'One hour has 60 minutes and one minute has 60 seconds. Multiply to change bigger units into smaller ones.',
    v: [['h', 'Hours', 'h'], ['m', 'Extra minutes', 'min']],
    p: [['h', 'Hours', 0, 24, 1, 2, 'h'], ['m', 'Minutes', 0, 59, 1, 30, 'min']],
    o: (p) => [['Total minutes', p.h * 60 + p.m, 'min'], ['Total seconds', (p.h * 60 + p.m) * 60, 's']], st: (p) => [`${p.h} × 60 + ${p.m} = <b>${p.h * 60 + p.m} min</b>`, `× 60 = ${(p.h * 60 + p.m) * 60} s`],
    q: (p) => `How many minutes are there in ${p.h} h ${p.m} min?`, pr: ['How many minutes are in 2½ hours?', ['150', '250', '120'], 0, '2 × 60 + 30 = 150.'],
    w: 'Hours × 60 = minutes; minutes × 60 = seconds.', an: 'Like changing 1 000 RWF notes into 100 RWF coins: more coins, same value.', why: 'Timetables, cooking, sports and travel all need time conversions.',
    u: [['Bus timetables', 'Journey times are given in hours and minutes.'], ['Sports', 'Race times are recorded in minutes and seconds.'], ['Medicine', 'Doses every 8 hours = every 480 minutes.']],
    how: ['Multiply hours by 60.', 'Add the extra minutes.'], mi: ['Using 100 minutes in an hour.'],
    ex: [['Bus park', 'Kigali to Huye', 'A bus journey takes 3 h 15 min.', { h: 3, m: 15 }, 'road'], ['School', 'School day', 'Lessons last 6 h 40 min a day.', { h: 6, m: 40 }], ['Sport', 'A football match', 'A match lasts 1 h 30 min.', { h: 1, m: 30 }, 'sport']] });

  F({ id: 'length-convert', s: 'computing', t: 'Mathematics · Measurement', y: 'P6', title: 'Converting units of length', sc: 'road',
    f: `metres = ${v('km')} × 1 000 ,&nbsp; centimetres = metres × 100`, sum: '1 km = 1 000 m and 1 m = 100 cm. Multiply to go to smaller units, divide to go to bigger ones.',
    v: [['km', 'Kilometres', 'km']], p: [['km', 'Distance', 0.1, 50, 0.1, 2.5, 'km']],
    o: (p) => [['Metres', p.km * 1000, 'm'], ['Centimetres', p.km * 100000, 'cm']], st: (p) => [`${f(p.km)} × 1 000 = <b>${f(p.km * 1000)} m</b>`, `× 100 = ${f(p.km * 100000)} cm`],
    q: (p) => `How many metres are in ${f(p.km)} km?`, pr: ['How many metres are in 3.5 km?', ['350 m', '3 500 m', '35 000 m'], 1, '3.5 × 1 000 = 3 500 m.'],
    w: 'km × 1 000 = m; m × 100 = cm.', an: 'Each step down the ladder (km → m → cm) multiplies.', why: 'Maps use km, builders use m, tailors use cm.',
    u: [['Road signs', 'Distances to towns are in km.'], ['Athletics', 'Races are in metres (100 m, 1 500 m).'], ['Tailoring', 'Clothes are measured in cm.']],
    how: ['Multiply km by 1 000 for metres.', 'Multiply metres by 100 for cm.'], mi: ['Multiplying by 100 instead of 1 000 for km to m.'],
    ex: [['School', 'Walk to school', 'A pupil walks 1.8 km to school.', { km: 1.8 }, 'school'], ['Sport', 'A marathon', 'A marathon is 42.2 km.', { km: 42.2 }, 'sport'], ['Road', 'Road works', 'A road being repaired is 0.6 km long.', { km: 0.6 }]] });

  F({ id: 'temp-change', s: 'physics', t: 'Heat · Temperature', y: 'P6', title: 'Temperature change', sc: 'kitchen',
    f: `Δ${v('T')} = ${v('T2', 'T<sub>final</sub>')} − ${v('T1', 'T<sub>start</sub>')}`, sum: 'The change in temperature is the final temperature minus the starting temperature. A negative answer means it cooled.',
    v: [['T<sub>start</sub>', 'Starting temperature', '°C', 'T1'], ['T<sub>final</sub>', 'Final temperature', '°C', 'T2'], ['ΔT', 'Change', '°C', 'T']],
    p: [['T1', 'Start temperature', -10, 100, 1, 20, '°C'], ['T2', 'Final temperature', -10, 100, 1, 85, '°C']],
    o: (p) => [['Change ΔT', p.T2 - p.T1, '°C']], st: (p) => [`ΔT = ${p.T2} − ${p.T1} = <b>${p.T2 - p.T1} °C</b>`, p.T2 < p.T1 ? '!Negative: it cooled down.' : '!Positive: it warmed up.'],
    q: (p) => `Water starts at ${p.T1} °C and ends at ${p.T2} °C. What is the temperature change?`, abs: 0.5, pr: ['Tea cools from 80 °C to 35 °C. The change is…', ['+45 °C', '−45 °C', '115 °C'], 1, '35 − 80 = −45 °C (it cooled).'],
    w: 'Change = final − start.', an: 'Like counting floors in a lift: up is positive, down is negative.', why: 'Weather reports, cooking and medicine (fever) all track temperature changes.',
    u: [['Weather', 'Forecasts give the change between night and day temperatures.'], ['Fever', 'A rise from 37 °C to 39 °C shows a fever.'], ['Cooking', 'Water heats from about 20 °C to 100 °C to boil.']],
    how: ['Subtract the start from the final.', 'Read the sign: + warmer, − cooler.'], mi: ['Subtracting the wrong way round.'],
    ex: [['Kitchen', 'Boiling water', 'Water at 22 °C is heated to 100 °C.', { T1: 22, T2: 100 }], ['Hills', 'Cold night', 'The temperature falls from 24 °C in the day to 12 °C at night.', { T1: 24, T2: 12 }, 'night'], ['Clinic', 'A fever', 'A child’s temperature rises from 37 °C to 39 °C.', { T1: 37, T2: 39 }, 'clinic']] });

  F({ id: 'battery-life', s: 'physics', t: 'Electricity · Batteries', y: 'P6', title: 'How long does a battery last?', sc: 'phone',
    f: `time = ${fr(v('C', 'capacity (mAh)'), v('I', 'current (mA)'))}`, sum: 'Battery capacity in milliamp-hours (mAh) divided by the current a device uses gives roughly how many hours it will run.',
    v: [['capacity', 'Battery capacity', 'mAh', 'C'], ['current', 'Current used', 'mA', 'I']],
    p: [['C', 'Battery capacity', 500, 6000, 100, 4000, 'mAh'], ['I', 'Current used', 50, 2000, 50, 400, 'mA']],
    o: (p) => [['Running time', p.C / p.I, 'h']], st: (p) => [`time = ${p.C} ÷ ${p.I} = <b>${f(p.C / p.I)} h</b>`],
    q: (p) => `A ${p.C} mAh battery powers a device using ${p.I} mA. How many hours will it last?`, pr: ['A 3 000 mAh power bank runs a 300 mA lamp for about…', ['10 h', '1 h', '900 h'], 0, '3 000 ÷ 300 = 10 h.'],
    w: 'Hours = mAh ÷ mA.', an: 'Like a water tank: a bigger tank or a smaller tap makes it last longer.', why: 'It helps choose power banks, solar lamps and batteries.',
    u: [['Phones', 'Phone batteries are rated in mAh; screen brightness changes the current used.'], ['Solar lamps', 'Off-grid families use solar lamp batteries for evening study.'], ['Hearing aids', 'Small batteries must last days at very low current.']],
    how: ['Find capacity (mAh) and current (mA).', 'Divide capacity by current.'], mi: ['Mixing A and mA.'],
    ex: [['Home', 'Solar lamp', 'A 2 000 mAh solar lamp battery powers a 250 mA LED.', { C: 2000, I: 250 }, 'night'], ['Phone', 'Watching videos', 'A 4 500 mAh phone uses 900 mA while playing video.', { C: 4500, I: 900 }], ['Radio', 'A radio', 'A 1 200 mAh battery runs a radio using 100 mA.', { C: 1200, I: 100 }, 'room']] });

  F({ id: 'water-use', s: 'computing', t: 'Mathematics · Rates', y: 'P6', title: 'Water needed by a family', sc: 'out',
    f: `water = ${v('n', 'people')} × ${v('L', 'litres per person')} × ${v('d', 'days')}`, sum: 'Multiply the number of people by the water each needs per day and by the number of days.',
    v: [['people', 'Number of people', '', 'n'], ['litres', 'Litres per person per day', 'L', 'L'], ['days', 'Days', '', 'd']],
    p: [['n', 'People', 1, 12, 1, 5, ''], ['L', 'Litres per person per day', 5, 100, 5, 20, 'L'], ['d', 'Days', 1, 30, 1, 7, '']],
    o: (p) => [['Water needed', p.n * p.L * p.d, 'L'], ['Jerrycans (20 L)', Math.ceil((p.n * p.L * p.d) / 20), '']], st: (p) => [`water = ${p.n} × ${p.L} × ${p.d} = <b>${p.n * p.L * p.d} L</b>`, `÷ 20 = ${f((p.n * p.L * p.d) / 20)} → ${Math.ceil((p.n * p.L * p.d) / 20)} jerrycans`],
    q: (p) => `A family of ${p.n} uses ${p.L} L each per day. How many litres for ${p.d} days?`, pr: ['4 people use 20 L each per day. Water for one week?', ['80 L', '560 L', '140 L'], 1, '4 × 20 × 7 = 560 L.'],
    w: 'Total = people × litres each × days.', an: 'Counting jerrycans for the whole week, not just today.', why: 'Families, schools and refugee camps plan water supplies this way.',
    u: [['Humanitarian standards', 'Aid agencies plan at least 15 L per person per day in emergencies.'], ['School tanks', 'Schools size rainwater tanks from pupils × litres per day.'], ['Water utilities', 'Cities plan supply from population × daily use.']],
    how: ['Multiply people by litres each.', 'Multiply by the days.'], mi: ['Forgetting the number of days.'],
    ex: [['Village', 'A family week', 'A family of 6 uses 15 L each per day for 7 days.', { n: 6, L: 15, d: 7 }], ['School', 'School day', 'A class of 12 pupils (as one group) uses 5 L each for 20 school days.', { n: 12, L: 5, d: 20 }, 'school'], ['Camp', 'Emergency planning', '10 people need 15 L each per day for 30 days.', { n: 10, L: 15, d: 30 }]] });

  F({ id: 'rain-harvest', s: 'computing', t: 'Mathematics · Volume', y: 'P6', title: 'Rainwater from a roof', sc: 'farm',
    f: `litres = ${v('A', 'roof area (m²)')} × ${v('r', 'rain (mm)')} × 0.8`, sum: 'Each square metre of roof collects 1 litre for every millimetre of rain. About 80 % reaches the tank (some splashes or evaporates).',
    v: [['area', 'Roof area', 'm²', 'A'], ['rain', 'Rainfall', 'mm', 'r']],
    p: [['A', 'Roof area', 10, 300, 5, 60, 'm²'], ['r', 'Rainfall', 1, 200, 1, 50, 'mm']],
    o: (p) => [['Water collected', p.A * p.r * 0.8, 'L']], st: (p) => [`${p.A} × ${p.r} = ${p.A * p.r} L of rain on the roof`, `× 0.8 = <b>${f(p.A * p.r * 0.8)} L</b> into the tank`],
    q: (p) => `A roof of ${p.A} m² gets ${p.r} mm of rain. About how many litres reach the tank (80 % collected)?`, pr: ['A 50 m² roof gets 10 mm of rain. Water collected (80 %)?', ['400 L', '500 L', '40 L'], 0, '50 × 10 × 0.8 = 400 L.'],
    w: 'Litres = area × rainfall (mm) × 0.8.', an: 'The roof is a giant funnel feeding the tank.', why: 'Harvesting rain gives families and schools water and reduces flooding.',
    u: [['Rwandan homes', 'Rainwater tanks are promoted to store water from iron-sheet roofs.'], ['Schools', 'Schools collect roof water for handwashing and toilets.'], ['Erosion control', 'Collecting roof water reduces runoff that washes away soil.']],
    how: ['Multiply roof area by rainfall in mm.', 'Multiply by 0.8 for losses.'], mi: ['Using cm of rain instead of mm.'],
    ex: [['Home', 'A family roof', 'A 40 m² roof gets 25 mm of rain in a storm.', { A: 40, r: 25 }, 'out'], ['School', 'A school roof', 'A 200 m² classroom roof gets 15 mm of rain.', { A: 200, r: 15 }, 'school'], ['Farm', 'A heavy rain', 'A 60 m² barn roof gets 80 mm in a rainy week.', { A: 60, r: 80 }]] });

  F({ id: 'juice-dilution', s: 'chemistry', t: 'Mixtures · Dilution', y: 'P6', title: 'Diluting juice concentrate', sc: 'kitchen',
    f: `total drink = ${v('c', 'concentrate')} × (1 + ${v('k', 'parts water')})`, sum: 'Concentrate is mixed with water in a ratio such as 1 : 4. One part concentrate plus four parts water makes five parts of drink.',
    v: [['concentrate', 'Concentrate used', 'mL', 'c'], ['parts water', 'Parts of water per part concentrate', '', 'k']],
    p: [['c', 'Concentrate', 50, 1000, 50, 250, 'mL'], ['k', 'Parts water', 1, 9, 1, 4, '']],
    o: (p) => [['Total drink', p.c * (1 + p.k), 'mL'], ['Water added', p.c * p.k, 'mL']], st: (p) => [`water = ${p.c} × ${p.k} = ${p.c * p.k} mL`, `total = ${p.c} + ${p.c * p.k} = <b>${p.c * (1 + p.k)} mL</b>`],
    q: (p) => `${p.c} mL of concentrate is mixed 1 : ${p.k} with water. How much drink is made?`, pr: ['200 mL concentrate mixed 1 : 4. Total drink?', ['800 mL', '1 000 mL', '400 mL'], 1, '200 + 4 × 200 = 1 000 mL.'],
    w: 'Total = concentrate × (1 + parts of water).', an: 'One spoon of colour in four cups of water makes five cups.', why: 'Diluting correctly makes drinks, medicines and cleaning liquids safe and not wasteful.',
    u: [['Juice and squash', 'Labels say “mix 1 part with 4 parts water”.'], ['Cleaning liquids', 'Bleach must be diluted as the label says before use.'], ['Farming sprays', 'Pesticides are diluted in exact ratios for safety.']],
    how: ['Multiply concentrate by the parts of water.', 'Add the concentrate.'], mi: ['Forgetting to add the concentrate itself.'],
    ex: [['Home', 'Party juice', '500 mL of mango concentrate is mixed 1 : 5.', { c: 500, k: 5 }], ['Clinic', 'Cleaning solution', '100 mL of disinfectant is mixed 1 : 9 with water.', { c: 100, k: 9 }, 'clinic'], ['Farm', 'A plant spray', '50 mL of liquid fertiliser is mixed 1 : 3 (follow the label).', { c: 50, k: 3 }, 'farm']] });

  F({ id: 'evaporation', s: 'chemistry', t: 'Mixtures · Evaporation', y: 'P6', title: 'Evaporation: what is left behind', sc: 'out',
    f: `water lost = ${v('m1', 'mass before')} − ${v('m2', 'mass after')}`, sum: 'When a salty or sugary solution evaporates, only the water leaves. The mass lost is the water that turned into vapour.',
    v: [['before', 'Mass before heating', 'g', 'm1'], ['after', 'Mass after drying', 'g', 'm2']],
    p: [['m1', 'Mass before', 50, 1000, 10, 300, 'g'], ['m2', 'Mass after (solid left)', 1, 300, 1, 36, 'g']], ok: (p) => p.m2 < p.m1,
    o: (p) => [['Water evaporated', p.m1 - p.m2, 'g'], ['Solid in the solution', (100 * p.m2) / p.m1, '%']], st: (p) => [`water lost = ${p.m1} − ${p.m2} = <b>${p.m1 - p.m2} g</b>`, `solid = ${p.m2} ÷ ${p.m1} × 100 = ${f((100 * p.m2) / p.m1)} %`],
    q: (p) => `A ${p.m1} g salt solution is evaporated and ${p.m2} g of salt is left. How much water evaporated?`, pr: ['250 g of salty water dries to leave 20 g of salt. Water lost?', ['230 g', '270 g', '20 g'], 0, '250 − 20 = 230 g.'],
    w: 'Water lost = mass before − mass after.', an: 'Like wet clothes drying: the water leaves, the cloth stays.', why: 'Salt making, drying crops and making sugar all use evaporation.',
    u: [['Salt pans', 'Sea water is evaporated by the sun to harvest salt.'], ['Drying maize and beans', 'Farmers dry crops to remove water so they store without rotting.'], ['Coffee drying', 'Coffee cherries are dried on raised tables after washing.']],
    how: ['Weigh before heating.', 'Weigh the dry solid.', 'Subtract.'], mi: ['Thinking the salt also evaporates.'],
    ex: [['Salt pans', 'Sea water', '500 g of sea water leaves 18 g of salt.', { m1: 500, m2: 18 }], ['Farm', 'Drying beans', 'Fresh beans weigh 800 g and 600 g after drying in the sun.', { m1: 800, m2: 600 }, 'farm'], ['School lab', 'Sugar solution', '150 g of sugar solution leaves 30 g of sugar.', { m1: 150, m2: 30 }, 'lab']] });

  F({ id: 'fuel-saving', s: 'chemistry', t: 'Fuels and burning', y: 'P6', title: 'Fuel saved by an improved cookstove', sc: 'kitchen',
    f: `saving % = ${fr(v('a', 'old fuel') + ' − ' + v('b', 'new fuel'), v('a', 'old fuel'))} × 100`, sum: 'Improved cookstoves burn charcoal or wood more completely, so they need less fuel for the same cooking.',
    v: [['old fuel', 'Fuel used by the old stove', 'kg', 'a'], ['new fuel', 'Fuel used by the improved stove', 'kg', 'b']],
    p: [['a', 'Old stove fuel per week', 2, 40, 1, 20, 'kg'], ['b', 'Improved stove fuel per week', 1, 40, 1, 12, 'kg']], ok: (p) => p.b < p.a,
    o: (p) => [['Fuel saved', (100 * (p.a - p.b)) / p.a, '%'], ['Saved per week', p.a - p.b, 'kg']], st: (p) => [`saved = ${p.a} − ${p.b} = ${p.a - p.b} kg`, `${p.a - p.b} ÷ ${p.a} × 100 = <b>${f((100 * (p.a - p.b)) / p.a)} %</b>`],
    q: (p) => `A family used ${p.a} kg of charcoal a week with an old stove and ${p.b} kg with an improved stove. What percentage of fuel is saved?`, pr: ['20 kg a week drops to 10 kg. Saving?', ['10 %', '50 %', '200 %'], 1, '10 ÷ 20 × 100 = 50 %.'],
    w: 'Saving % = fuel saved ÷ old fuel × 100.', an: 'A pot with a lid boils faster: less heat is wasted.', why: 'Less fuel means less money spent, fewer trees cut and less smoke in kitchens.',
    u: [['Clean cooking programmes', 'Improved stoves and LPG are promoted in Rwanda to cut charcoal and firewood use.'], ['Forests', 'Using less wood protects forests and soils.'], ['Health', 'Less smoke means fewer lung and eye problems, especially for women and children.']],
    how: ['Find the fuel saved.', 'Divide by the old amount.', '× 100.'], mi: ['Dividing by the new amount.'],
    ex: [['Home', 'Charcoal family', 'A family went from 24 kg to 15 kg of charcoal per week.', { a: 24, b: 15 }], ['School', 'School kitchen', 'A school kitchen went from 40 kg to 22 kg of firewood per day.', { a: 40, b: 22 }, 'school'], ['Restaurant', 'Small restaurant', 'A restaurant went from 30 kg to 18 kg of charcoal per week.', { a: 30, b: 18 }, 'market']] });

  F({ id: 'ramp', s: 'physics', t: 'Simple machines', y: 'P6', title: 'Inclined plane (ramp)', sc: 'road',
    f: `${v('MA')} = ${fr(v('L', 'length of ramp'), v('h', 'height'))} ,&nbsp; effort = ${fr(v('W', 'load'), v('MA'))}`, sum: 'A ramp lets you raise a heavy load with a smaller push, but over a longer distance.',
    v: [['MA', 'Mechanical advantage', ''], ['length', 'Length of the ramp', 'm', 'L'], ['height', 'Height raised', 'm', 'h'], ['load', 'Weight of the load', 'N', 'W']],
    p: [['L', 'Ramp length', 1, 12, 0.5, 4, 'm'], ['h', 'Height', 0.2, 3, 0.1, 1, 'm'], ['W', 'Load', 100, 2000, 50, 800, 'N']], ok: (p) => p.h < p.L,
    o: (p) => [['Effort (no friction)', (p.W * p.h) / p.L, 'N'], ['Mechanical advantage', p.L / p.h, '']], st: (p) => [`MA = ${f(p.L)} ÷ ${f(p.h)} = ${f(p.L / p.h)}`, `effort = ${p.W} ÷ ${f(p.L / p.h)} = <b>${f((p.W * p.h) / p.L)} N</b>`],
    q: (p) => `An ${p.W} N barrel is pushed up a ${f(p.L)} m ramp to a height of ${f(p.h)} m. What effort is needed (no friction)?`, pr: ['A 600 N drum, ramp 3 m long, 1 m high. Effort?', ['200 N', '1 800 N', '600 N'], 0, '600 × 1 ÷ 3 = 200 N.'],
    w: 'Effort = load × height ÷ length.', an: 'A zigzag path up a hill is longer but less steep.', why: 'Ramps help load lorries, move wheelchairs and build roads up hills.',
    u: [['Wheelchair ramps', 'Gentle ramps make buildings accessible.'], ['Loading lorries', 'Workers roll heavy drums up planks into trucks.'], ['Mountain roads', 'Roads in hilly areas zigzag to reduce the slope.']],
    how: ['MA = length ÷ height.', 'Effort = load ÷ MA.'], mi: ['Dividing height by length.'],
    ex: [['Market', 'Loading a lorry', 'A 900 N sack is pushed up a 3 m plank to 1.2 m.', { W: 900, L: 3, h: 1.2 }, 'market'], ['School', 'Wheelchair ramp', 'A 1 000 N wheelchair and rider go up a 6 m ramp, 0.5 m high.', { W: 1000, L: 6, h: 0.5 }, 'school'], ['Building site', 'Wheelbarrow ramp', 'An 800 N wheelbarrow is pushed up a 4 m ramp, 1 m high.', { W: 800, L: 4, h: 1 }, 'out']] });

  F({ id: 'wheel-distance', s: 'physics', t: 'Motion · Wheels', y: 'P6', title: 'Distance from turns of a wheel', sc: 'road',
    f: `distance = ${v('n', 'turns')} × π × ${v('d', 'diameter')}`, sum: 'Each full turn moves a wheel forward by its circumference, π × diameter.',
    v: [['turns', 'Number of turns', '', 'n'], ['diameter', 'Wheel diameter', 'm', 'd']],
    p: [['n', 'Turns', 1, 1000, 1, 100, ''], ['d', 'Wheel diameter', 0.2, 1.2, 0.05, 0.7, 'm']],
    o: (p) => [['Distance', p.n * Math.PI * p.d, 'm']], st: (p) => [`circumference = π × ${f(p.d)} = ${f(Math.PI * p.d)} m`, `distance = ${p.n} × ${f(Math.PI * p.d)} = <b>${f(p.n * Math.PI * p.d)} m</b>`],
    q: (p) => `A bicycle wheel of diameter ${f(p.d)} m turns ${p.n} times. How far does the bike travel? (π = 3.1416)`, pr: ['A 0.7 m wheel turns 100 times. About how far?', ['70 m', '220 m', '700 m'], 1, '100 × 3.14 × 0.7 ≈ 220 m.'],
    w: 'Distance = turns × π × diameter.', an: 'Rolling a coin along a ruler: one turn = its circumference.', why: 'Odometers and bicycle computers measure distance by counting wheel turns.',
    u: [['Bicycle taxis', 'Bike computers count wheel turns to show distance.'], ['Car odometers', 'Cars count wheel turns to show kilometres travelled.'], ['Surveyors', 'Measuring wheels are rolled along roads to measure them.']],
    how: ['Circumference = π × diameter.', 'Multiply by the number of turns.'], mi: ['Using radius instead of diameter with π × d.'],
    ex: [['Road', 'Bicycle ride', 'A 0.66 m wheel turns 500 times.', { d: 0.66, n: 500 }], ['Sport', 'Measuring a pitch', 'A 0.3 m measuring wheel turns 106 times across a field.', { d: 0.3, n: 106 }, 'sport'], ['Road', 'Moto wheel', 'A 0.55 m moto wheel turns 1 000 times.', { d: 0.55, n: 1000 }]] });

  F({ id: 'data-range', s: 'computing', t: 'Mathematics · Statistics', y: 'P6', title: 'Range of data', sc: 'school',
    f: `range = ${v('hi', 'highest')} − ${v('lo', 'lowest')}`, sum: 'The range shows how spread out data are: the difference between the biggest and smallest values.',
    v: [['highest', 'Highest value', '', 'hi'], ['lowest', 'Lowest value', '', 'lo']],
    p: [['hi', 'Highest value', 1, 100, 1, 85, ''], ['lo', 'Lowest value', 0, 99, 1, 40, '']], ok: (p) => p.lo < p.hi,
    o: (p) => [['Range', p.hi - p.lo, '']], st: (p) => [`range = ${p.hi} − ${p.lo} = <b>${p.hi - p.lo}</b>`],
    q: (p) => `In a test the highest mark is ${p.hi} and the lowest is ${p.lo}. What is the range?`, pr: ['Marks: 45, 72, 60, 91, 38. Range?', ['53', '91', '61'], 0, '91 − 38 = 53.'],
    w: 'Range = biggest − smallest.', an: 'The gap between the tallest and shortest pupil in a line.', why: 'Range shows whether results are close together or very different.',
    u: [['Weather', 'Daily temperature range = highest − lowest temperature.'], ['Exams', 'Teachers check the range of marks to see if a test was fair.'], ['Prices', 'Market price ranges show how much prices vary between sellers.']],
    how: ['Find the highest value.', 'Find the lowest.', 'Subtract.'], mi: ['Subtracting the first and last numbers instead of max and min.'],
    ex: [['Weather', 'Temperatures in Kigali', 'The day reached 28 °C and the night fell to 16 °C.', { hi: 28, lo: 16 }, 'out'], ['School', 'Test marks', 'The best mark was 96 and the lowest 41.', { hi: 96, lo: 41 }], ['Market', 'Tomato prices', 'Sellers charge between 300 and 700 RWF per kg.', { hi: 700, lo: 300 }, 'market']] });

  F({ id: 'angles-line', s: 'computing', t: 'Mathematics · Angles', y: 'P6', title: 'Angles on a straight line and around a point', sc: 'school',
    f: `${v('x')} = 180° − ${v('a')} ,&nbsp; around a point: 360°`, sum: 'Angles on a straight line add up to 180°. Angles all the way around a point add up to 360°.',
    v: [['a', 'Known angle', '°'], ['x', 'Missing angle', '°']],
    p: [['a', 'Known angle', 5, 175, 5, 65, '°']],
    o: (p) => [['Missing angle on a line', 180 - p.a, '°'], ['Missing angle round a point', 360 - p.a, '°']], st: (p) => [`x = 180 − ${p.a} = <b>${180 - p.a}°</b>`],
    q: (p) => `Two angles lie on a straight line. One is ${p.a}°. What is the other?`, pr: ['One angle on a straight line is 110°. The other is…', ['70°', '250°', '90°'], 0, '180 − 110 = 70°.'],
    w: 'On a line: 180°. Around a point: 360°.', an: 'A door opening flat against a wall turns through 180°.', why: 'Builders, carpenters and designers use angle rules to make shapes fit.',
    u: [['Roof frames', 'Carpenters cut timber so angles on beams add to 180°.'], ['Clock hands', 'The hands of a clock sweep 360° in a full turn.'], ['Road junctions', 'Engineers measure angles where roads meet.']],
    how: ['Subtract the known angle from 180°.'], mi: ['Subtracting from 90° or 360° by mistake.'],
    ex: [['Building', 'Roof beam', 'A roof beam meets a wall at 35° on a straight line.', { a: 35 }, 'out'], ['Classroom', 'Opened door', 'A door makes 120° with the wall line.', { a: 120 }], ['Road', 'Junction', 'A side road meets the main road at 75°.', { a: 75 }, 'road']] });

  F({ id: 'screen-pixels', s: 'computing', t: 'Computing · Images', y: 'P6', title: 'Pixels on a screen', sc: 'phone',
    f: `pixels = ${v('w', 'width')} × ${v('h', 'height')}`, sum: 'A screen is a grid of tiny dots called pixels. Multiply the pixels across by the pixels down to get the total.',
    v: [['width', 'Pixels across', 'px', 'w'], ['height', 'Pixels down', 'px', 'h']],
    p: [['w', 'Width', 100, 4000, 20, 1280, 'px'], ['h', 'Height', 100, 3000, 20, 720, 'px']],
    o: (p) => [['Total pixels', p.w * p.h, ''], ['Megapixels', (p.w * p.h) / 1e6, 'MP']], st: (p) => [`pixels = ${p.w} × ${p.h} = <b>${f(p.w * p.h)}</b>`, `÷ 1 000 000 = ${f((p.w * p.h) / 1e6)} megapixels`],
    q: (p) => `A screen is ${p.w} × ${p.h} pixels. How many pixels is that in total?`, pr: ['A 100 × 50 pixel picture has…', ['150 pixels', '5 000 pixels', '500 pixels'], 1, '100 × 50 = 5 000.'],
    w: 'Pixels = width × height.', an: 'Like counting seats in a hall: rows × seats per row.', why: 'More pixels make sharper pictures on phones, TVs and cameras.',
    u: [['Phone cameras', 'A 12 MP camera takes pictures of about 12 million pixels.'], ['TVs', 'A Full-HD TV is 1 920 × 1 080 pixels.'], ['School projectors', 'Projector resolution decides how clear lessons look.']],
    how: ['Multiply width by height.'], mi: ['Adding instead of multiplying.'],
    ex: [['Home', 'Full-HD TV', 'A TV shows 1 920 × 1 080 pixels.', { w: 1920, h: 1080 }, 'room'], ['Phone', 'Phone screen', 'A phone screen is 720 × 1 600 pixels.', { w: 720, h: 1600 }], ['School', 'Projector', 'A projector shows 1 280 × 800 pixels.', { w: 1280, h: 800 }, 'school']] });

  /* =========================== SENIOR 1 =========================== */
  F({ id: 'displacement-volume', s: 'physics', t: 'Measurement · Volume', y: 'S1', title: 'Volume by displacement', sc: 'lab',
    f: `${v('V', 'V<sub>object</sub>')} = ${v('V2', 'V<sub>after</sub>')} − ${v('V1', 'V<sub>before</sub>')}`, sum: 'Drop an irregular object into water in a measuring cylinder. The rise in water level equals the object’s volume.',
    v: [['V<sub>object</sub>', 'Volume of the object', 'cm³', 'V'], ['V<sub>before</sub>', 'Water level before', 'cm³', 'V1'], ['V<sub>after</sub>', 'Water level after', 'cm³', 'V2']],
    p: [['V1', 'Level before', 10, 80, 1, 50, 'cm³'], ['V2', 'Level after', 11, 100, 1, 68, 'cm³']], ok: (p) => p.V2 > p.V1,
    o: (p) => [['Volume of object', p.V2 - p.V1, 'cm³']], st: (p) => [`V = ${p.V2} − ${p.V1} = <b>${p.V2 - p.V1} cm³</b>`],
    q: (p) => `Water in a cylinder rises from ${p.V1} cm³ to ${p.V2} cm³ when a stone is added. What is the stone’s volume?`, pr: ['Water rises from 40 cm³ to 55 cm³. Stone volume?', ['55 cm³', '15 cm³', '95 cm³'], 1, '55 − 40 = 15 cm³.'],
    w: 'Volume = level after − level before.', an: 'Getting into a full bath makes the water rise.', why: 'It measures the volume of odd shapes like stones, keys and crowns.',
    u: [['Archimedes and the crown', 'Archimedes used displacement to test if a king’s crown was pure gold.'], ['Gemstones', 'Dealers measure gem volume to find density and spot fakes.'], ['Geology', 'Rock samples are measured this way to find their density.']],
    how: ['Read the level before.', 'Add the object and read again.', 'Subtract.'], mi: ['Reading the scale at the top of the curve instead of the bottom (meniscus).'],
    ex: [['School lab', 'A stone', 'Water rises from 30 cm³ to 42 cm³.', { V1: 30, V2: 42 }], ['Jeweller', 'A ring', 'Water rises from 20 cm³ to 21 cm³ with a gold ring.', { V1: 20, V2: 21 }, 'room'], ['Mining', 'Ore sample', 'Water rises from 50 cm³ to 85 cm³ with a tin-ore sample.', { V1: 50, V2: 85 }, 'factory']] });

  F({ id: 'acceleration', s: 'physics', t: 'Motion · Acceleration', y: 'S1', title: 'Acceleration', sc: 'road',
    f: `${v('a')} = ${fr(v('v') + ' − ' + v('u'), v('t'))}`, sum: 'Acceleration is how quickly velocity changes: the change in speed divided by the time taken.',
    v: [['a', 'Acceleration', 'm/s²'], ['v', 'Final speed', 'm/s'], ['u', 'Starting speed', 'm/s'], ['t', 'Time', 's']],
    p: [['u', 'Starting speed', 0, 30, 1, 0, 'm/s'], ['v', 'Final speed', 0, 40, 1, 20, 'm/s'], ['t', 'Time', 1, 20, 0.5, 8, 's']],
    o: (p) => [['Acceleration', (p.v - p.u) / p.t, 'm/s²']], st: (p) => [`a = (${p.v} − ${p.u}) ÷ ${f(p.t)} = <b>${f((p.v - p.u) / p.t)} m/s²</b>`, (p.v < p.u ? '!Negative: slowing down (deceleration).' : '!Positive: speeding up.')],
    q: (p) => `A moto speeds up from ${p.u} m/s to ${p.v} m/s in ${f(p.t)} s. What is its acceleration?`, abs: 0.01, pr: ['A bus goes from 0 to 12 m/s in 6 s. Acceleration?', ['2 m/s²', '72 m/s²', '0.5 m/s²'], 0, '12 ÷ 6 = 2 m/s².'],
    w: 'Acceleration = change in speed ÷ time.', an: 'Pressing a moto throttle: how fast the speedometer climbs.', why: 'It describes how vehicles, runners and rockets speed up or brake.',
    u: [['Car tests', 'Cars are compared by “0 to 100 km/h” acceleration times.'], ['Athletics', 'Sprinters accelerate hard in the first 30 m.'], ['Airbags', 'Sensors detect huge decelerations in a crash and fire the airbag.']],
    how: ['Subtract start speed from final speed.', 'Divide by the time.'], mi: ['Dividing speed by time without subtracting the starting speed.'],
    ex: [['Road', 'Moto starting', 'A moto goes from 0 to 15 m/s in 5 s.', { u: 0, v: 15, t: 5 }], ['Sport', 'Sprinter', 'A sprinter reaches 10 m/s from rest in 4 s.', { u: 0, v: 10, t: 4 }, 'sport'], ['Road', 'Bus braking', 'A bus slows from 20 m/s to 0 in 8 s.', { u: 20, v: 0, t: 8 }]] });

  F({ id: 'moments', s: 'physics', t: 'Forces · Moments', y: 'S1', title: 'Moment of a force (turning effect)', sc: 'out',
    f: `${v('M')} = ${v('F')} × ${v('d')}`, sum: 'The turning effect of a force is the force times its perpendicular distance from the pivot. Longer handles make turning easier.',
    v: [['M', 'Moment', 'N m'], ['F', 'Force', 'N'], ['d', 'Distance from pivot', 'm']],
    p: [['F', 'Force', 5, 500, 5, 50, 'N'], ['d', 'Distance from pivot', 0.05, 2, 0.05, 0.3, 'm']],
    o: (p) => [['Moment', p.F * p.d, 'N m']], st: (p) => [`M = ${p.F} × ${f(p.d)} = <b>${f(p.F * p.d)} N m</b>`],
    q: (p) => `A force of ${p.F} N is applied ${f(p.d)} m from a pivot. What is the moment?`, pr: ['Which is easier to undo: a nut with a 0.1 m spanner or a 0.3 m spanner?', ['0.1 m', '0.3 m', 'Same'], 1, 'A longer spanner gives a bigger moment for the same force.'],
    w: 'Moment = force × distance from the pivot.', an: 'Pushing a door near the hinge is hard; near the handle is easy.', why: 'Spanners, door handles, wheelbarrows and seesaws all use moments.',
    u: [['Spanners', 'Mechanics use long spanners to loosen tight wheel nuts.'], ['Door handles', 'Handles are placed far from hinges so doors open easily.'], ['Cranes', 'Tower cranes use counterweights so moments balance.']],
    how: ['Measure the perpendicular distance to the pivot.', 'Multiply by the force.'], mi: ['Using distance along a slanted line instead of the perpendicular distance.'],
    ex: [['Garage', 'Wheel nut', 'A mechanic pushes 200 N at the end of a 0.4 m spanner.', { F: 200, d: 0.4 }, 'room'], ['Home', 'Opening a door', 'You push with 20 N, 0.8 m from the hinges.', { F: 20, d: 0.8 }, 'room'], ['Farm', 'Hoe handle', 'A farmer pushes 60 N, 1 m from where the hoe pivots.', { F: 60, d: 1 }, 'farm']] });

  F({ id: 'period-frequency', s: 'physics', t: 'Waves · Frequency', y: 'S1', title: 'Period and frequency', sc: 'room',
    f: `${v('fq', 'f')} = ${fr('1', v('T'))}`, sum: 'Frequency is how many cycles happen each second (hertz). The period is the time for one cycle. One is the reciprocal of the other.',
    v: [['f', 'Frequency', 'Hz', 'fq'], ['T', 'Period (time for one cycle)', 's']],
    p: [['T', 'Period', 0.001, 2, 0.001, 0.02, 's']],
    o: (p) => [['Frequency', 1 / p.T, 'Hz']], st: (p) => [`f = 1 ÷ ${f(p.T, 4)} = <b>${f(1 / p.T)} Hz</b>`],
    q: (p) => `A vibration repeats every ${f(p.T, 4)} s. What is its frequency?`, pr: ['A swing takes 2 s for one full swing. Frequency?', ['2 Hz', '0.5 Hz', '20 Hz'], 1, 'f = 1 ÷ 2 = 0.5 Hz.'],
    w: 'Frequency = 1 ÷ period.', an: 'If a heart beats once every 0.8 s, it beats 1.25 times a second (75 per minute).', why: 'Frequency describes sound pitch, radio stations, electricity supply and heartbeats.',
    u: [['Mains electricity', 'Rwanda’s electricity alternates at 50 Hz, a period of 0.02 s.'], ['Radio stations', 'FM stations broadcast at around 100 MHz.'], ['Heart rate', 'Doctors turn heartbeat timing into beats per minute.']],
    how: ['Divide 1 by the period in seconds.'], mi: ['Using minutes instead of seconds.'],
    ex: [['Home', 'Mains electricity', 'The supply repeats every 0.02 s.', { T: 0.02 }, 'power'], ['Clinic', 'A heartbeat', 'A heart beats once every 0.8 s.', { T: 0.8 }, 'clinic'], ['Music', 'A guitar string', 'A string vibrates with a period of 0.005 s.', { T: 0.005 }]] });

  F({ id: 'pinhole', s: 'physics', t: 'Light · Pinhole camera', y: 'S1', title: 'Pinhole camera magnification', sc: 'out',
    f: `${v('m')} = ${fr(v('hi', 'image height'), v('ho', 'object height'))} = ${fr(v('di', 'image distance'), v('dd', 'object distance'))}`, sum: 'Light travels in straight lines through a tiny hole, making an upside-down image. Its size depends on the distances.',
    v: [['m', 'Magnification', ''], ['image height', 'Image height', 'cm', 'hi'], ['object height', 'Object height', 'm', 'ho'], ['image distance', 'Box length', 'cm', 'di'], ['object distance', 'Distance to the object', 'm', 'dd']],
    p: [['ho', 'Object height', 1, 50, 1, 10, 'm'], ['dd', 'Distance to object', 5, 200, 5, 50, 'm'], ['di', 'Box length', 5, 50, 1, 20, 'cm']],
    o: (p) => [['Image height', (p.ho * p.di) / p.dd, 'cm'], ['Magnification', p.di / 100 / p.dd, '']], st: (p) => [`image height = object height × image distance ÷ object distance`, `= ${p.ho} m × ${p.di} cm ÷ ${p.dd} m = <b>${f((p.ho * p.di) / p.dd)} cm</b>`],
    q: (p) => `A ${p.ho} m tall tree is ${p.dd} m from a pinhole camera ${p.di} cm long. How tall is the image (cm)?`, pr: ['Move a pinhole camera closer to a tree. The image gets…', ['bigger', 'smaller', 'the same'], 0, 'Smaller object distance → bigger image.'],
    w: 'Image height ÷ object height = image distance ÷ object distance.', an: 'Light rays crossing at the hole like an X.', why: 'It explains how cameras and eyes form images.',
    u: [['Eclipse viewing', 'Pinhole projectors let people watch solar eclipses safely.'], ['The human eye', 'The eye forms an upside-down image on the retina, like a pinhole camera with a lens.'], ['Early cameras', 'The camera obscura led to modern photography.']],
    how: ['Use the same units for both heights and both distances (or keep the ratio consistent).', 'Multiply object height by image distance and divide by object distance.'], mi: ['Mixing metres and centimetres inconsistently.'],
    ex: [['School', 'A flagpole', 'A 12 m flagpole is 60 m from a 15 cm pinhole camera.', { ho: 12, dd: 60, di: 15 }, 'school'], ['Village', 'A house', 'A 5 m house is 25 m from a 20 cm camera.', { ho: 5, dd: 25, di: 20 }], ['Town', 'A mast', 'A 40 m phone mast is 200 m from a 30 cm camera.', { ho: 40, dd: 200, di: 30 }, 'power']] });

  F({ id: 'light-time', s: 'physics', t: 'Light · Speed of light', y: 'S1', title: 'Time for light to travel', sc: 'space',
    f: `${v('t')} = ${fr(v('d'), v('c'))}`, sum: 'Light travels at about 300 000 km every second. Divide distance by this speed to find how long light takes.',
    v: [['t', 'Time', 's'], ['d', 'Distance', 'million km'], ['c', 'Speed of light (300 000 km/s)', 'km/s']],
    p: [['d', 'Distance', 0.384, 778, 0.001, 150, 'million km', (q) => f(q, 4) + ' million km' + (q === 150 ? ' (Sun)' : q === 0.384 ? ' (Moon)' : '')]],
    o: (p) => [['Time', (p.d * 1e6) / 3e5, 's'], ['In minutes', (p.d * 1e6) / 3e5 / 60, 'min']], st: (p) => [`t = ${f(p.d * 1e6)} km ÷ 300 000 km/s`, `= <b>${f((p.d * 1e6) / 3e5)} s</b> (${f((p.d * 1e6) / 3e5 / 60)} min)`],
    q: (p) => `How many seconds does light take to travel ${f(p.d, 4)} million km? (c = 300 000 km/s)`, pr: ['Sunlight takes about how long to reach Earth (150 million km)?', ['8 seconds', '8 minutes', '8 hours'], 1, '150 000 000 ÷ 300 000 = 500 s ≈ 8.3 min.'],
    w: 'Time = distance ÷ speed of light.', an: 'When you look at the Sun you see it as it was 8 minutes ago.', why: 'It explains delays in space communication and why we see stars as they were long ago.',
    u: [['Satellite TV and GPS', 'Signals take about a quarter of a second to bounce off satellites high above Earth.'], ['Mars rovers', 'Commands take several minutes to reach Mars, so rovers drive themselves.'], ['Astronomy', 'Light from distant stars left them thousands of years ago.']],
    how: ['Change distance to km.', 'Divide by 300 000.'], mi: ['Forgetting “million” in the distance.'],
    ex: [['Space', 'Moonlight', 'The Moon is about 0.384 million km away.', { d: 0.384 }], ['Space', 'Sunlight', 'The Sun is 150 million km away.', { d: 150 }], ['Space', 'Jupiter', 'Jupiter is about 628 million km from Earth at its closest.', { d: 628 }]] });

  F({ id: 'isotope-mass', s: 'chemistry', t: 'Atoms · Isotopes', y: 'S1', title: 'Average atomic mass of isotopes', sc: 'lab',
    f: `A<sub>r</sub> = ${fr(v('m1') + ' × ' + v('p') + ' + ' + v('m2') + ' × (100 − ' + v('p') + ')', '100')}`, sum: 'Most elements are a mixture of isotopes. The relative atomic mass is the average mass, weighted by how common each isotope is.',
    v: [['m1', 'Mass of isotope 1', ''], ['m2', 'Mass of isotope 2', ''], ['p', 'Percentage of isotope 1', '%']],
    p: [['m1', 'Isotope 1 mass', 1, 100, 1, 35, ''], ['m2', 'Isotope 2 mass', 1, 100, 1, 37, ''], ['p', 'Abundance of isotope 1', 1, 99, 1, 75, '%']],
    o: (p) => [['Average atomic mass', (p.m1 * p.p + p.m2 * (100 - p.p)) / 100, '']], st: (p) => [`(${p.m1} × ${p.p} + ${p.m2} × ${100 - p.p}) ÷ 100`, `= <b>${f((p.m1 * p.p + p.m2 * (100 - p.p)) / 100, 4)}</b>`],
    q: (p) => `An element has isotopes of mass ${p.m1} (${p.p} %) and ${p.m2} (${100 - p.p} %). Find its relative atomic mass.`, pr: ['Chlorine is 75 % Cl-35 and 25 % Cl-37. Its Ar is…', ['36', '35.5', '35'], 1, '(35 × 75 + 37 × 25) ÷ 100 = 35.5.'],
    w: 'Average mass = sum of (mass × percentage) ÷ 100.', an: 'Like a class average where more pupils got one mark than another.', why: 'It explains why atomic masses in the periodic table are not whole numbers.',
    u: [['Periodic table', 'Masses like Cl = 35.5 come from isotope averages.'], ['Radiocarbon dating', 'Scientists compare amounts of carbon isotopes to date old objects.'], ['Medicine', 'Isotopes of iodine and technetium are used in scans and treatment.']],
    how: ['Multiply each mass by its percentage.', 'Add.', 'Divide by 100.'], mi: ['Taking a simple average without the percentages.'],
    ex: [['Kitchen', 'Chlorine in salt', 'Chlorine: 75 % mass 35, 25 % mass 37.', { m1: 35, m2: 37, p: 75 }, 'kitchen'], ['Phone', 'Lithium in batteries', 'Lithium: 7.5 % mass 6, 92.5 % mass 7 (use 8 % and 92 %).', { m1: 6, m2: 7, p: 8 }, 'phone'], ['Hospital', 'Boron', 'Boron: 20 % mass 10, 80 % mass 11.', { m1: 10, m2: 11, p: 20 }, 'clinic']] });

  F({ id: 'ion-electrons', s: 'chemistry', t: 'Atoms · Ions', y: 'S1', title: 'Electrons in an ion', sc: 'lab',
    f: `electrons = ${v('Z')} − ${v('q', 'charge')}`, sum: 'An atom has as many electrons as protons. A positive ion has lost electrons; a negative ion has gained them.',
    v: [['Z', 'Atomic number (protons)', ''], ['charge', 'Charge of the ion', '', 'q']],
    p: [['Z', 'Atomic number', 1, 36, 1, 11, ''], ['q', 'Ion charge', -3, 3, 1, 1, '']], ok: (p) => p.Z - p.q > 0,
    o: (p) => [['Electrons', p.Z - p.q, ''], ['Protons', p.Z, '']], st: (p) => [`electrons = ${p.Z} − (${p.q > 0 ? '+' : ''}${p.q}) = <b>${p.Z - p.q}</b>`, p.q > 0 ? '!Positive ion: electrons were lost.' : p.q < 0 ? '!Negative ion: electrons were gained.' : '!Neutral atom.'],
    q: (p) => `An ion has atomic number ${p.Z} and charge ${p.q > 0 ? '+' : ''}${p.q}. How many electrons does it have?`, abs: 0.1, pr: ['Mg²⁺ (Z = 12) has how many electrons?', ['12', '14', '10'], 2, '12 − 2 = 10.'],
    w: 'Electrons = protons − charge.', an: 'Lose two coins and your total drops by two.', why: 'Ions make salts, carry signals in nerves and conduct electricity in batteries.',
    u: [['Nerves', 'Sodium and potassium ions carry nerve signals.'], ['Batteries', 'Lithium ions move between electrodes in phone batteries.'], ['Table salt', 'Na⁺ and Cl⁻ ions form salt crystals.']],
    how: ['Find Z (protons).', 'Subtract the charge (a negative charge adds electrons).'], mi: ['Adding the positive charge instead of subtracting.'],
    ex: [['Kitchen', 'Sodium ion', 'Na⁺ has Z = 11.', { Z: 11, q: 1 }, 'kitchen'], ['Kitchen', 'Chloride ion', 'Cl⁻ has Z = 17.', { Z: 17, q: -1 }, 'kitchen'], ['Bones', 'Calcium ion', 'Ca²⁺ in bones has Z = 20.', { Z: 20, q: 2 }, 'clinic']] });

  F({ id: 'rf-value', s: 'chemistry', t: 'Separation · Chromatography', y: 'S1', title: 'Chromatography Rf value', sc: 'lab',
    f: `R<sub>f</sub> = ${fr(v('a', 'distance moved by spot'), v('b', 'distance moved by solvent'))}`, sum: 'In paper chromatography each substance travels a fixed fraction of the solvent distance. This Rf value helps identify it.',
    v: [['spot', 'Distance moved by the spot', 'cm', 'a'], ['solvent', 'Distance moved by the solvent front', 'cm', 'b']],
    p: [['a', 'Spot distance', 0.5, 15, 0.1, 4.2, 'cm'], ['b', 'Solvent distance', 1, 15, 0.1, 8, 'cm']], ok: (p) => p.a < p.b,
    o: (p) => [['Rf value', p.a / p.b, '']], st: (p) => [`Rf = ${f(p.a)} ÷ ${f(p.b)} = <b>${f(p.a / p.b, 3)}</b>`],
    q: (p) => `A dye spot moves ${f(p.a)} cm while the solvent moves ${f(p.b)} cm. What is the Rf value?`, pr: ['Rf values are always…', ['between 0 and 1', 'bigger than 1', 'negative'], 0, 'A spot can never move further than the solvent.'],
    w: 'Rf = spot distance ÷ solvent distance.', an: 'Runners in a race: each finishes a set fraction of the leader’s distance.', why: 'It identifies dyes, food colours, inks, drugs and pollutants.',
    u: [['Food safety', 'Labs check food colourings are permitted dyes.'], ['Forensics', 'Inks on documents are compared to detect forgery.'], ['Medicine testing', 'Chromatography detects fake or impure medicines.']],
    how: ['Measure from the start line to the spot centre.', 'Measure to the solvent front.', 'Divide.'], mi: ['Measuring from the bottom of the paper instead of the start line.'],
    ex: [['School lab', 'Food colouring', 'A red dye moves 3.6 cm; the solvent moves 9 cm.', { a: 3.6, b: 9 }], ['Police lab', 'Ink test', 'A blue ink moves 6.3 cm; the solvent moves 7 cm.', { a: 6.3, b: 7 }, 'room'], ['Pharmacy', 'Medicine check', 'A tablet spot moves 2.4 cm; the solvent 8 cm.', { a: 2.4, b: 8 }, 'clinic']] });

  F({ id: 'conservation-mass', s: 'chemistry', t: 'Reactions · Conservation of mass', y: 'S1', title: 'Conservation of mass in reactions', sc: 'lab',
    f: `mass of products = ${v('a', 'mass of reactant A')} + ${v('b', 'mass of reactant B')}`, sum: 'Atoms are rearranged in a reaction, never created or destroyed, so the total mass stays the same (in a closed container).',
    v: [['A', 'Mass of the first reactant', 'g', 'a'], ['B', 'Mass of the second reactant', 'g', 'b']],
    p: [['a', 'Reactant A', 1, 200, 1, 56, 'g'], ['b', 'Reactant B', 1, 200, 1, 32, 'g']],
    o: (p) => [['Mass of products', p.a + p.b, 'g']], st: (p) => [`products = ${p.a} + ${p.b} = <b>${p.a + p.b} g</b>`, '!If a gas escapes from an open container, the mass seems to fall, but the atoms are still there.'],
    q: (p) => `${p.a} g of iron reacts completely with ${p.b} g of sulfur in a closed tube. What mass of product forms?`, pr: ['Magnesium burns in air and its ash weighs more than the metal. Why?', ['It gained oxygen atoms from the air', 'Mass was created', 'The scale is wrong'], 0, 'Oxygen from the air joins the magnesium.'],
    w: 'Total mass before = total mass after.', an: 'Rebuilding a house from the same bricks: same number of bricks, new shape.', why: 'It lets chemists predict how much product a reaction gives.',
    u: [['Lavoisier (1789)', 'Antoine Lavoisier weighed reactions in sealed vessels and discovered this law.'], ['Factories', 'Manufacturers balance masses to know how much raw material they need.'], ['Composting', 'Rotting plants lose mass as gases escape: the atoms go into the air.']],
    how: ['Add the masses of all reactants.', 'In a closed container that equals the products.'], mi: ['Forgetting gases taken from or released to the air.'],
    ex: [['School lab', 'Iron and sulfur', '56 g of iron reacts with 32 g of sulfur.', { a: 56, b: 32 }], ['Industry', 'Making lime', '100 g of limestone gives lime and carbon dioxide: 56 g lime + 44 g CO₂ (as products).', { a: 56, b: 44 }, 'factory'], ['Kitchen', 'Baking soda', '84 g of baking soda reacts with 60 g of vinegar acid.', { a: 84, b: 60 }, 'kitchen']] });

  F({ id: 'linear-equation', s: 'computing', t: 'Mathematics · Algebra', y: 'S1', title: 'Solving a linear equation', sc: 'school',
    f: `${v('a')}${v('x')} + ${v('b')} = ${v('c')} &nbsp;⇒&nbsp; ${v('x')} = ${fr(v('c') + ' − ' + v('b'), v('a'))}`, sum: 'To solve ax + b = c, undo the operations in reverse: subtract b, then divide by a.',
    v: [['a', 'Number multiplying x', ''], ['b', 'Number added', ''], ['c', 'Right-hand side', ''], ['x', 'Unknown', '']],
    p: [['a', 'a', 1, 12, 1, 3, ''], ['b', 'b', -20, 40, 1, 5, ''], ['c', 'c', -20, 100, 1, 26, '']],
    o: (p) => [['x', (p.c - p.b) / p.a, '']], st: (p) => [`${p.a}x = ${p.c} − ${p.b} = ${p.c - p.b}`, `x = ${p.c - p.b} ÷ ${p.a} = <b>${f((p.c - p.b) / p.a)}</b>`],
    q: (p) => `Solve ${p.a}x + ${p.b} = ${p.c}.`, abs: 0.01, pr: ['Solve 2x + 6 = 20.', ['7', '13', '10'], 0, '2x = 14, x = 7.'],
    w: 'Subtract b, then divide by a.', an: 'Like unwrapping a parcel: take off the last layer first.', why: 'Equations turn word problems into answers: prices, distances, quantities.',
    u: [['Mobile money', 'If fees are fixed + per amount, an equation finds how much you can send.'], ['Taxi fares', 'Fare = fixed charge + rate × km; solve for the km you can afford.'], ['Business', 'Find how many items to sell to reach a target.']],
    how: ['Subtract b from both sides.', 'Divide both sides by a.', 'Check by substituting.'], mi: ['Dividing before subtracting.'],
    ex: [['Moto taxi', 'How far can I go?', 'A fare is 300 RWF plus 200 RWF per km. You have 1 500 RWF: 200x + 300 = 1 500.', { a: 200, b: 300, c: 1500 }, 'road'], ['Market', 'Packs of eggs', 'Three packs and 500 RWF of bread cost 5 000 RWF: 3x + 500 = 5 000.', { a: 3, b: 500, c: 5000 }, 'market'], ['School', 'Missing mark', '4x + 12 = 60.', { a: 4, b: 12, c: 60 }]] });

  F({ id: 'standard-form', s: 'computing', t: 'Mathematics · Standard form', y: 'S1', title: 'Standard form (scientific notation)', sc: 'space',
    f: `${v('N')} = ${v('a')} × 10<sup>${v('n')}</sup>`, sum: 'Very big or very small numbers are written as a number between 1 and 10 times a power of 10.',
    v: [['N', 'The number', ''], ['a', 'Number between 1 and 10', ''], ['n', 'Power of ten', '']],
    p: [['a', 'a', 1, 9.9, 0.1, 3, ''], ['n', 'Power n', -9, 12, 1, 8, '']],
    o: (p) => [['Number', p.a * 10 ** p.n, '']], st: (p) => [`${f(p.a)} × 10^${p.n}`, `= <b>${f(p.a * 10 ** p.n, 6)}</b>`, p.n < 0 ? '!Negative power: move the decimal point left.' : '!Positive power: move the decimal point right.'],
    q: (p) => `Write ${f(p.a)} × 10^${p.n} as an ordinary number.`, tol: 0.001, pr: ['The speed of light, 300 000 000 m/s, in standard form is…', ['3 × 10⁸', '3 × 10⁹', '30 × 10⁷'], 0, '3 followed by 8 zeros.'],
    w: 'Number = a × 10ⁿ with 1 ≤ a < 10.', an: 'The power of ten tells you how many places to slide the decimal point.', why: 'Scientists write the size of atoms, planets and populations this way.',
    u: [['Astronomy', 'Distance to the Sun ≈ 1.5 × 10¹¹ m.'], ['Biology', 'A bacterium is about 1 × 10⁻⁶ m long.'], ['Population', 'The world population is about 8 × 10⁹ people.']],
    how: ['Positive n: move the point n places right.', 'Negative n: move it n places left.'], mi: ['Counting zeros instead of decimal places.'],
    ex: [['Space', 'Light speed', 'Light travels 3 × 10⁸ m every second.', { a: 3, n: 8 }], ['World', 'Population', 'About 8.1 × 10⁹ people live on Earth.', { a: 8.1, n: 9 }, 'out'], ['Biology', 'A bacterium', 'A bacterium is about 2 × 10⁻⁶ m long.', { a: 2, n: -6 }, 'lab']] });

  F({ id: 'trapezium', s: 'computing', t: 'Mathematics · Geometry', y: 'S1', title: 'Area of a trapezium', sc: 'farm',
    f: `${v('A')} = ½(${v('a')} + ${v('b')}) × ${v('h')}`, sum: 'A trapezium has two parallel sides. Its area is the average of the parallel sides times the height between them.',
    v: [['A', 'Area', 'm²'], ['a', 'One parallel side', 'm'], ['b', 'Other parallel side', 'm'], ['h', 'Height', 'm']],
    p: [['a', 'Side a', 1, 40, 1, 8, 'm'], ['b', 'Side b', 1, 40, 1, 14, 'm'], ['h', 'Height', 1, 30, 1, 6, 'm']],
    o: (p) => [['Area', 0.5 * (p.a + p.b) * p.h, 'm²']], st: (p) => [`A = ½ × (${p.a} + ${p.b}) × ${p.h}`, `= <b>${f(0.5 * (p.a + p.b) * p.h)} m²</b>`],
    q: (p) => `A trapezium has parallel sides ${p.a} m and ${p.b} m, and height ${p.h} m. Find its area.`, pr: ['Parallel sides 4 m and 6 m, height 3 m. Area?', ['15 m²', '30 m²', '72 m²'], 0, '½ × 10 × 3 = 15 m².'],
    w: 'Area = average of the parallel sides × height.', an: 'Turn two copies into a parallelogram and halve it.', why: 'Plots of land, terraces, ditches and roof panels are often trapezium-shaped.',
    u: [['Terraces', 'Hillside terraces in Rwanda have trapezium cross-sections.'], ['Drainage ditches', 'Engineers size ditches using trapezium areas to carry rain water.'], ['Land plots', 'Irregular plots are split into trapeziums to measure them.']],
    how: ['Add the parallel sides.', 'Halve.', 'Multiply by the height.'], mi: ['Using a slanted side as the height.'],
    ex: [['Farm', 'A trapezium plot', 'A plot has parallel sides 20 m and 30 m, 15 m apart.', { a: 20, b: 30, h: 15 }], ['Road', 'Drainage ditch', 'A ditch is 1 m wide at the bottom, 3 m at the top, 1 m deep.', { a: 1, b: 3, h: 1 }, 'road'], ['Hills', 'Terrace', 'A terrace section has sides 4 m and 6 m, 2 m apart.', { a: 4, b: 6, h: 2 }]] });

  F({ id: 'triangle-angles', s: 'computing', t: 'Mathematics · Angles', y: 'S1', title: 'Angles in a triangle', sc: 'school',
    f: `${v('c')} = 180° − ${v('a')} − ${v('b')}`, sum: 'The three angles inside any triangle add up to 180°.',
    v: [['a', 'First angle', '°'], ['b', 'Second angle', '°'], ['c', 'Third angle', '°']],
    p: [['a', 'Angle a', 5, 170, 5, 60, '°'], ['b', 'Angle b', 5, 170, 5, 70, '°']], ok: (p) => p.a + p.b < 180,
    o: (p) => [['Third angle', 180 - p.a - p.b, '°']], st: (p) => [`c = 180 − ${p.a} − ${p.b} = <b>${180 - p.a - p.b}°</b>`],
    q: (p) => `A triangle has angles ${p.a}° and ${p.b}°. What is the third angle?`, pr: ['A triangle has angles 90° and 35°. The third is…', ['55°', '65°', '125°'], 0, '180 − 90 − 35 = 55°.'],
    w: 'Third angle = 180° − the other two.', an: 'Tear off the three corners of a paper triangle: they make a straight line.', why: 'Triangles are the strongest shape in building, so their angles matter.',
    u: [['Roof trusses', 'Carpenters cut triangular trusses with matching angles.'], ['Bridges', 'Steel bridges use triangles for strength.'], ['Surveying', 'Surveyors measure triangles to map land.']],
    how: ['Add the two known angles.', 'Subtract from 180°.'], mi: ['Subtracting from 360°.'],
    ex: [['Building', 'Roof truss', 'A truss has angles of 30° and 30°.', { a: 30, b: 30 }, 'out'], ['Classroom', 'Set square', 'A set square has 90° and 45°.', { a: 90, b: 45 }], ['Bridge', 'Bridge frame', 'A bridge triangle has 60° and 75°.', { a: 60, b: 75 }, 'road']] });

  F({ id: 'gradient', s: 'computing', t: 'Mathematics · Coordinates', y: 'S1', title: 'Gradient between two points', sc: 'road',
    f: `${v('m')} = ${fr(v('y2', 'y₂') + ' − ' + v('y1', 'y₁'), v('x2', 'x₂') + ' − ' + v('x1', 'x₁'))}`, sum: 'Gradient measures steepness: how much a line rises for each step across.',
    x: 'y2', v: [['m', 'Gradient', ''], ['x₁', 'First point: x', '', 'x1'], ['y₁', 'First point: y', '', 'y1'], ['x₂', 'Second point: x', '', 'x2'], ['y₂', 'Second point: y', '', 'y2']],
    p: [['x1', 'x₁', -10, 10, 1, 0, ''], ['y1', 'y₁', -10, 10, 1, 1, ''], ['x2', 'x₂', -10, 10, 1, 4, ''], ['y2', 'y₂', -10, 10, 1, 9, '']], ok: (p) => p.x2 !== p.x1,
    o: (p) => [['Gradient', (p.y2 - p.y1) / (p.x2 - p.x1), '']], st: (p) => [`rise = ${p.y2} − ${p.y1} = ${p.y2 - p.y1}`, `run = ${p.x2} − ${p.x1} = ${p.x2 - p.x1}`, `m = <b>${f((p.y2 - p.y1) / (p.x2 - p.x1))}</b>`],
    q: (p) => `Find the gradient of the line through (${p.x1}, ${p.y1}) and (${p.x2}, ${p.y2}).`, abs: 0.01, pr: ['Through (1, 2) and (3, 8). Gradient?', ['3', '6', '2'], 0, '(8 − 2) ÷ (3 − 1) = 3.'],
    w: 'Gradient = rise ÷ run.', an: 'Road signs say “10 % hill”: 10 m up for every 100 m along.', why: 'Steepness matters for roads, roofs, ramps and graphs of change.',
    u: [['Road design', 'Engineers limit road gradients so lorries can climb.'], ['Wheelchair ramps', 'Ramps should have a gentle gradient (about 1 in 12).'], ['Graphs', 'The gradient of a distance–time graph is the speed.']],
    how: ['Subtract the y values.', 'Subtract the x values in the same order.', 'Divide.'], mi: ['Dividing run by rise.'],
    ex: [['Road', 'A hill road', 'A road rises from (0, 0) to (100, 8) metres.', { x1: 0, y1: 0, x2: 100, y2: 8 }], ['School', 'A ramp', 'A ramp goes from (0, 0) to (6, 0.5).', { x1: 0, y1: 0, x2: 6, y2: 0.5 }, 'school'], ['Graph', 'Distance–time', 'A walker is at 2 km at 1 h and 8 km at 3 h.', { x1: 1, y1: 2, x2: 3, y2: 8 }]] });

  F({ id: 'percent-change', s: 'computing', t: 'Mathematics · Percentages', y: 'S1', title: 'Percentage increase and decrease', sc: 'market',
    f: `% change = ${fr(v('n', 'new') + ' − ' + v('o', 'old'), v('o', 'old'))} × 100`, sum: 'Compare the change with the original value to see how big it is in per cent.',
    v: [['new', 'New value', '', 'n'], ['old', 'Original value', '', 'o']],
    p: [['o', 'Old value', 10, 10000, 10, 800, ''], ['n', 'New value', 10, 10000, 10, 1000, '']],
    o: (p) => [['Percentage change', ((p.n - p.o) / p.o) * 100, '%']], st: (p) => [`change = ${p.n} − ${p.o} = ${p.n - p.o}`, `${p.n - p.o} ÷ ${p.o} × 100 = <b>${f(((p.n - p.o) / p.o) * 100)} %</b>`],
    q: (p) => `A price changes from ${p.o} RWF to ${p.n} RWF. What is the percentage change?`, abs: 0.05, pr: ['A price rises from 500 to 600 RWF. % increase?', ['20 %', '100 %', '16.7 %'], 0, '100 ÷ 500 × 100 = 20 %.'],
    w: '% change = change ÷ original × 100.', an: 'A 100 RWF rise matters more on a 500 RWF item than on a 50 000 RWF one.', why: 'It compares price rises, population growth and exam improvement fairly.',
    u: [['Inflation', 'Governments report price changes as percentages.'], ['Harvests', 'Farmers compare yields year to year in per cent.'], ['School results', 'Schools track percentage improvement in pass rates.']],
    how: ['Find the change (new − old).', 'Divide by the old value.', '× 100.'], mi: ['Dividing by the new value.'],
    ex: [['Market', 'Price of beans', 'Beans rise from 800 to 1 000 RWF per kg.', { o: 800, n: 1000 }], ['Farm', 'Bigger harvest', 'A harvest grows from 1 200 kg to 1 500 kg.', { o: 1200, n: 1500 }, 'farm'], ['Shop', 'Price cut', 'A phone drops from 120 000 to 96 000 RWF.', { o: 120000, n: 96000 }, 'phone']] });

  F({ id: 'storage-units', s: 'computing', t: 'Computing · Data storage', y: 'S1', title: 'Units of data storage', sc: 'phone',
    f: `bytes = ${v('b', 'bits')} ÷ 8 ,&nbsp; 1 GB = 1 000 MB = 1 000 000 KB`, sum: 'Computers store data in bits (0 or 1). Eight bits make a byte; then kilobytes, megabytes and gigabytes each multiply by 1 000.',
    v: [['GB', 'Gigabytes', 'GB', 'g']], p: [['g', 'Storage', 0.5, 512, 0.5, 64, 'GB']],
    o: (p) => [['Megabytes', p.g * 1000, 'MB'], ['Photos of 4 MB', Math.floor((p.g * 1000) / 4), ''], ['Bits', p.g * 8e9, 'bits']], st: (p) => [`${f(p.g)} GB × 1 000 = <b>${f(p.g * 1000)} MB</b>`, `÷ 4 MB per photo ≈ ${Math.floor((p.g * 1000) / 4)} photos`],
    q: (p) => `How many megabytes are in ${f(p.g)} GB? (1 GB = 1 000 MB)`, pr: ['How many 5 MB songs fit on 1 GB?', ['20', '200', '5 000'], 1, '1 000 ÷ 5 = 200.'],
    w: 'GB × 1 000 = MB; MB × 1 000 = KB; bytes × 8 = bits.', an: 'Like money: 1 000 RWF notes, 100 RWF coins… just bigger steps.', why: 'It helps you choose phones, flash drives and data bundles.',
    u: [['Phones', 'Phone storage is sold in GB (64 GB, 128 GB).'], ['Data bundles', 'Internet bundles are sold in MB and GB.'], ['Schools', 'Lesson videos need GBs of storage on school computers.']],
    how: ['Multiply by 1 000 for each step down (GB → MB → KB).', 'Multiply bytes by 8 for bits.'], mi: ['Mixing bits (b) and bytes (B).'],
    ex: [['Phone', 'Phone storage', 'A phone has 32 GB of storage.', { g: 32 }], ['School', 'Flash drive', 'A teacher’s flash drive holds 16 GB.', { g: 16 }, 'school'], ['Home', 'Data bundle', 'A monthly bundle gives 2 GB.', { g: 2 }, 'room']] });

  F({ id: 'hex', s: 'computing', t: 'Computing · Number systems', y: 'S1', title: 'Hexadecimal to decimal', sc: 'room',
    f: `value = ${v('h1', 'first digit')} × 16 + ${v('h0', 'second digit')}`, sum: 'Hexadecimal uses 16 digits (0–9 then A–F for 10–15). A two-digit hex number is first digit × 16 plus the second digit.',
    v: [['first digit', 'Sixteens digit (0–15)', '', 'h1'], ['second digit', 'Units digit (0–15)', '', 'h0']],
    p: [['h1', 'First digit (0–F)', 0, 15, 1, 4, '', (q) => q.toString(16).toUpperCase() + ' (' + q + ')'], ['h0', 'Second digit (0–F)', 0, 15, 1, 13, '', (q) => q.toString(16).toUpperCase() + ' (' + q + ')']],
    o: (p) => [['Decimal value', p.h1 * 16 + p.h0, ''], ['Hex', (p.h1 * 16 + p.h0).toString(16).toUpperCase().padStart(2, '0'), '']], st: (p) => [`${p.h1.toString(16).toUpperCase()}${p.h0.toString(16).toUpperCase()} = ${p.h1} × 16 + ${p.h0}`, `= <b>${p.h1 * 16 + p.h0}</b>`],
    q: (p) => `Convert the hexadecimal number ${p.h1.toString(16).toUpperCase()}${p.h0.toString(16).toUpperCase()} to decimal.`, pr: ['Hex FF in decimal is…', ['255', '1515', '30'], 0, '15 × 16 + 15 = 255.'],
    w: 'Hex value = first digit × 16 + second digit.', an: 'Like counting in bundles of 16 instead of 10.', why: 'Hex is a short way to write binary: colours, memory addresses and error codes.',
    u: [['Web colours', 'Colours like #FF0000 (red) use hex for red, green and blue.'], ['Computer memory', 'Memory addresses are shown in hex.'], ['Network cards', 'MAC addresses like 3C:5A:B4… are hex.']],
    how: ['Change letters to numbers (A = 10 … F = 15).', 'Multiply the first digit by 16.', 'Add the second digit.'], mi: ['Multiplying by 10 instead of 16.'],
    ex: [['Web design', 'Colour channel', 'A green value is written C8.', { h1: 12, h0: 8 }, 'phone'], ['Computing', 'A byte', 'A byte is written 4D.', { h1: 4, h0: 13 }], ['Network', 'Address part', 'A network address part is 3C.', { h1: 3, h0: 12 }, 'room']] });

  F({ id: 'typing-speed', s: 'computing', t: 'Computing · Digital skills', y: 'S1', title: 'Typing speed (words per minute)', sc: 'room',
    f: `WPM = ${fr(v('c', 'characters') + ' ÷ 5', v('t', 'minutes'))}`, sum: 'Typing speed counts every 5 characters (including spaces) as one “word”, then divides by the time.',
    v: [['characters', 'Characters typed', '', 'c'], ['minutes', 'Time', 'min', 't']],
    p: [['c', 'Characters typed', 50, 3000, 10, 900, ''], ['t', 'Time', 0.5, 10, 0.5, 5, 'min']],
    o: (p) => [['Words per minute', p.c / 5 / p.t, 'WPM']], st: (p) => [`words = ${p.c} ÷ 5 = ${f(p.c / 5)}`, `WPM = ${f(p.c / 5)} ÷ ${f(p.t)} = <b>${f(p.c / 5 / p.t)}</b>`],
    q: (p) => `You type ${p.c} characters in ${f(p.t)} minutes. What is your typing speed in WPM?`, pr: ['1 000 characters in 5 minutes is…', ['40 WPM', '200 WPM', '20 WPM'], 0, '1 000 ÷ 5 = 200 words; 200 ÷ 5 = 40 WPM.'],
    w: 'WPM = (characters ÷ 5) ÷ minutes.', an: 'Like measuring a runner’s speed, but for fingers.', why: 'Typing well saves time in school, offices and digital jobs.',
    u: [['Digital jobs', 'Data-entry and office jobs often ask for 30–40 WPM.'], ['Exams online', 'Faster typing helps in computer-based exams.'], ['Programming', 'Coders type a lot; good technique prevents strain.']],
    how: ['Divide characters by 5.', 'Divide by the minutes.'], mi: ['Counting only letters, not spaces.'],
    ex: [['School', 'Typing test', 'A pupil types 600 characters in 4 minutes.', { c: 600, t: 4 }, 'school'], ['Office', 'Data entry', 'A clerk types 2 400 characters in 10 minutes.', { c: 2400, t: 10 }], ['Phone', 'Texting', 'You type 300 characters on a phone in 2 minutes.', { c: 300, t: 2 }, 'phone']] });

  F({ id: 'population-density', s: 'computing', t: 'Mathematics · Rates', y: 'S1', title: 'Population density', sc: 'out',
    f: `density = ${fr(v('P', 'population'), v('A', 'area'))}`, sum: 'Population density is the number of people living on each square kilometre.',
    v: [['population', 'Number of people', '', 'P'], ['area', 'Land area', 'km²', 'A']],
    p: [['P', 'Population', 1000, 15000000, 1000, 1200000, ''], ['A', 'Area', 10, 30000, 10, 730, 'km²']],
    o: (p) => [['People per km²', p.P / p.A, '']], st: (p) => [`density = ${f(p.P)} ÷ ${f(p.A)} = <b>${f(p.P / p.A)} people per km²</b>`],
    q: (p) => `A district has ${p.P} people on ${p.A} km². What is its population density?`, pr: ['Which is more crowded: 1 000 people on 2 km² or 3 000 people on 10 km²?', ['First', 'Second', 'Same'], 0, '500 per km² vs 300 per km².'],
    w: 'Density = people ÷ area.', an: 'How many people share each football pitch of land.', why: 'Planners use it to decide where to build schools, clinics and roads.',
    u: [['Rwanda', 'Rwanda is one of the most densely populated countries in Africa (over 500 people per km²).'], ['City planning', 'Dense areas need more public transport and water supply.'], ['Health', 'Disease spreads faster in crowded areas.']],
    how: ['Divide the population by the area.'], mi: ['Dividing area by population.'],
    ex: [['Country', 'Rwanda', 'About 14 000 000 people live on about 26 340 km².', { P: 14000000, A: 26340 }], ['City', 'A city', '1 200 000 people live on 730 km².', { P: 1200000, A: 730 }], ['District', 'A rural district', '350 000 people live on 1 000 km².', { P: 350000, A: 1000 }, 'farm']] });
})();
