/* CHP library X · Primary 5: Mathematics and SET (Science and Elementary Technology), written for young learners.
   Every formula has simple words, an everyday comparison and three examples from Rwandan life. Climate examples are tagged “climate”. */
(function () {
  'use strict';
  const G = CHP.G, y = 'P5', M = 'computing', P = 'physics', C = 'chemistry';
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);

  /* ---------------- Mathematics (34) ---------------- */
  G({ id: 'p5-long-multiply', s: M, y, t: 'Mathematics · Numbers', title: 'Multiplying big numbers', sc: 'market', f: 'total = number × number', sum: 'Long multiplication breaks a big multiplication into easy parts and adds them.',
    words: 'Multiply part by part, then add the parts.', an: '23 × 14: think of 23 × 10 = 230 and 23 × 4 = 92, then add: 322.',
    how: ['Split the second number into tens and ones.', 'Multiply the first number by each part.', 'Add the answers.'],
    p: [['a', 'First number', 0, 999, 1, 23, ''], ['b', 'Second number', 0, 999, 1, 14, '']], r: ['Product', ''], c: (p) => p.a * p.b,
    step: (p) => `${p.a} × ${Math.floor(p.b / 10) * 10} = ${p.a * Math.floor(p.b / 10) * 10}; ${p.a} × ${p.b % 10} = ${p.a * (p.b % 10)}`,
    why: 'Costs for a whole class, harvests from many fields.', ex: [['School', 'Exercise books for a class', '23 pupils, 14 books each.', { a: 23, b: 14 }], ['Farm', 'Coffee trees', '45 rows of 36 trees.', { a: 45, b: 36 }], ['Market', 'Price of 125 eggs at 120 RWF', '', { a: 125, b: 120 }]] });
  G({ id: 'p5-long-divide', s: M, y, t: 'Mathematics · Numbers', title: 'Long division', sc: 'school', f: 'each share = total ÷ number of shares', sum: 'Long division shares a big number step by step, starting from the biggest place.',
    words: 'Share the big number, one digit at a time.', an: '936 books shared by 4 schools: 9 hundreds ÷ 4 = 2 hundreds (1 left), 13 tens ÷ 4 = 3 tens (1 left), 16 ÷ 4 = 4. Each school gets 234.',
    how: ['Divide the first digit (or digits).', 'Bring down the next digit with any remainder.', 'Repeat until all digits are used.'],
    p: [['t', 'Total', 0, 99999, 1, 936, ''], ['n', 'Shares', 1, 99, 1, 4, '']], r: ['Each share', ''], c: (p) => p.t / p.n, abs: 0.01,
    why: 'Sharing budgets, food and materials fairly.', ex: [['School', 'Books for 4 schools', '936 books.', { t: 936, n: 4 }], ['Farm', 'Seedlings for 12 farmers', '1 440 seedlings.', { t: 1440, n: 12 }], ['Market', 'Profit shared by 5 partners', '75 000 RWF.', { t: 75000, n: 5 }]] });
  G({ id: 'p5-add-fractions', s: M, y, t: 'Mathematics · Fractions', title: 'Adding fractions with different bottoms', sc: 'kitchen', f: 'a/b + c/d = (a × d + c × b) ÷ (b × d)', sum: 'To add fractions with different bottom numbers, first make the pieces the same size.',
    words: 'Make the pieces the same size, then add them.', an: '½ of a chapati plus ⅓ of a chapati: cut both into sixths. ½ = 3/6 and ⅓ = 2/6, together 5/6.',
    how: ['Multiply the two bottom numbers to get a common bottom.', 'Change each top number to match.', 'Add the new top numbers.'],
    p: [['a', 'First top', 1, 12, 1, 1, ''], ['b', 'First bottom', 1, 12, 1, 2, ''], ['c', 'Second top', 1, 12, 1, 1, ''], ['d', 'Second bottom', 1, 12, 1, 3, '']], r: ['Answer as a decimal', ''], c: (p) => p.a / p.b + p.c / p.d, abs: 0.001,
    more: (p) => { const n = p.a * p.d + p.c * p.b, m = p.b * p.d, g = gcd(n, m); return [['Answer as a fraction', `${n / g}/${m / g}`, '']]; },
    step: (p) => `${p.a}/${p.b} + ${p.c}/${p.d} = ${p.a * p.d}/${p.b * p.d} + ${p.c * p.b}/${p.b * p.d} = ${p.a * p.d + p.c * p.b}/${p.b * p.d}`,
    why: 'Combining parts of time, land or recipes.', ex: [['Kitchen', 'Pieces of chapati', '½ + ⅓.', { a: 1, b: 2, c: 1, d: 3 }], ['Farm', 'Parts of a field planted', '¼ + ⅖.', { a: 1, b: 4, c: 2, d: 5 }], ['School', 'Hours of homework', '¾ + ⅙.', { a: 3, b: 4, c: 1, d: 6 }]] });
  G({ id: 'p5-fraction-percent', s: M, y, t: 'Mathematics · Percentages', title: 'Fraction into a percentage', sc: 'school', f: 'percentage = top ÷ bottom × 100', sum: 'A percentage is a fraction out of 100.',
    words: 'Divide, then multiply by 100.', an: '15 out of 20 in a test: 15 ÷ 20 = 0.75, and 0.75 × 100 = 75 %.',
    how: ['Divide the top number by the bottom number.', 'Multiply by 100.', 'Add the % sign.'],
    p: [['a', 'Top number (score)', 0, 1000, 1, 15, ''], ['b', 'Bottom number (out of)', 1, 1000, 1, 20, '']], r: ['Percentage', '%'], c: (p) => (p.a / p.b) * 100, abs: 0.05,
    why: 'Test marks, survey results, discounts.', ex: [['School', 'A test mark', '15 out of 20.', { a: 15, b: 20 }], ['School', 'Girls in a class', '22 of 40.', { a: 22, b: 40 }], ['Farm', 'Climate: forest cover on a hill', '3 of 10 parts.', { a: 3, b: 10 }]] });
  G({ id: 'p5-percent-of', s: M, y, t: 'Mathematics · Percentages', title: 'A percentage of an amount', sc: 'market', f: 'part = percentage ÷ 100 × amount', sum: 'To find a percentage of something, divide by 100 and multiply.',
    words: 'Find 1 % first (÷ 100), then multiply by the percentage.', an: '20 % of 5 000 RWF: 1 % is 50 RWF, so 20 % is 20 × 50 = 1 000 RWF.',
    how: ['Divide the amount by 100 to find 1 %.', 'Multiply by the percentage.'],
    p: [['pc', 'Percentage', 0, 100, 1, 20, '%'], ['a', 'Amount', 0, 100000, 100, 5000, '']], r: ['Part', ''], c: (p) => (p.pc / 100) * p.a,
    why: 'Discounts, taxes, savings and shares.', ex: [['Market', '20 % of 5 000 RWF', '', { pc: 20, a: 5000 }], ['School', '45 % of 600 pupils walk to school', '', { pc: 45, a: 600 }], ['Farm', 'Climate: 30 % of 200 trees lost in a storm', '', { pc: 30, a: 200 }]] });
  G({ id: 'p5-discount', s: M, y, t: 'Mathematics · Money', title: 'Price after a discount', sc: 'market', f: 'new price = price − price × discount % ÷ 100', sum: 'A discount takes a percentage off the price.',
    words: 'Work out the money taken off, then subtract it.', an: 'Shoes cost 12 000 RWF with 25 % off: 25 % of 12 000 is 3 000, so you pay 9 000 RWF.',
    how: ['Find the discount: price × % ÷ 100.', 'Subtract it from the price.'],
    p: [['pr', 'Price', 0, 200000, 500, 12000, 'RWF'], ['d', 'Discount', 0, 90, 5, 25, '%']], r: ['New price', 'RWF'], c: (p) => p.pr - (p.pr * p.d) / 100,
    why: 'Shopping wisely during sales.', ex: [['Market', 'Shoes on sale', '12 000 RWF, 25 % off.', { pr: 12000, d: 25 }], ['Market', 'A school bag', '8 000 RWF, 10 % off.', { pr: 8000, d: 10 }], ['Market', 'A solar lamp', '20 000 RWF, 15 % off.', { pr: 20000, d: 15 }]] });
  G({ id: 'p5-profit-percent', s: M, y, t: 'Mathematics · Money', title: 'Profit as a percentage', sc: 'market', f: 'profit % = (selling − buying) ÷ buying × 100', sum: 'Profit percentage compares the profit with what the seller paid.',
    words: 'Profit out of every 100 RWF spent.', an: 'Buy a hen for 5 000 and sell for 6 000: profit 1 000, which is 20 % of 5 000.',
    how: ['Find the profit: selling − buying.', 'Divide by the buying price.', 'Multiply by 100.'],
    p: [['s', 'Selling price', 1, 100000, 100, 6000, 'RWF'], ['b', 'Buying price', 1, 100000, 100, 5000, 'RWF']], r: ['Profit', '%'], c: (p) => ((p.s - p.b) / p.b) * 100, abs: 0.05,
    why: 'Comparing which business earns more.', ex: [['Market', 'Selling a hen', '6 000, bought 5 000.', { s: 6000, b: 5000 }], ['Market', 'Selling tomatoes', '15 000, bought 12 000.', { s: 15000, b: 12000 }], ['Farm', 'Selling milk', '9 000, bought 6 000.', { s: 9000, b: 6000 }]] });
  G({ id: 'p5-ratio-share', s: M, y, t: 'Mathematics · Ratio', title: 'Sharing in a ratio', sc: 'market', f: 'first share = total × a ÷ (a + b)', sum: 'A ratio like 2 : 3 means for every 2 parts one gets, the other gets 3.',
    words: 'Count all the parts, then give each person their parts.', an: 'Share 10 000 RWF in the ratio 2 : 3. There are 5 parts of 2 000 RWF: one gets 4 000, the other 6 000.',
    how: ['Add the ratio numbers to find the total parts.', 'Divide the total by the parts to get one part.', 'Multiply by each person’s number.'],
    p: [['t', 'Total', 0, 100000, 100, 10000, ''], ['a', 'First ratio number', 1, 10, 1, 2, ''], ['b', 'Second ratio number', 1, 10, 1, 3, '']], r: ['First share', ''], c: (p) => (p.t * p.a) / (p.a + p.b), more: (p) => [['Second share', (p.t * p.b) / (p.a + p.b), '']], abs: 0.01,
    why: 'Sharing money, mixing cement or juice.', ex: [['Market', 'Two partners share 10 000 RWF', 'Ratio 2 : 3.', { t: 10000, a: 2, b: 3 }], ['Kitchen', 'Juice and water', '1 000 mL, 1 : 4.', { t: 1000, a: 1, b: 4 }], ['Farm', 'Seeds for two plots', '700 seeds, 3 : 4.', { t: 700, a: 3, b: 4 }]] });
  G({ id: 'p5-unit-price', s: M, y, t: 'Mathematics · Proportion', title: 'Which pack is cheaper? (unit price)', sc: 'market', f: 'price for one = pack price ÷ number in the pack', sum: 'Dividing the price by the amount shows the cost of one, so you can compare packs.',
    words: 'Price shared over the amount: the cost of one.', an: '6 eggs for 900 RWF is 150 each; 30 eggs for 3 900 is 130 each. The big tray is cheaper per egg.',
    how: ['Divide the price by the number of items (or kg).', 'Do the same for the other pack.', 'The smaller answer is the better buy.'],
    p: [['pr', 'Pack price', 1, 100000, 50, 3900, 'RWF'], ['n', 'Items in the pack', 1, 1000, 1, 30, '']], r: ['Price for one', 'RWF'], c: (p) => p.pr / p.n, abs: 0.01,
    why: 'Smart shopping saves money for families.', ex: [['Market', 'A tray of 30 eggs', '3 900 RWF.', { pr: 3900, n: 30 }], ['Market', 'A box of 6 eggs', '900 RWF.', { pr: 900, n: 6 }], ['Market', 'A 5 kg bag of rice', '6 500 RWF.', { pr: 6500, n: 5 }]] });
  G({ id: 'p5-mean5', s: M, y, t: 'Mathematics · Data', title: 'Mean (average) of five numbers', sc: 'school', f: 'mean = (sum of the five numbers) ÷ 5', sum: 'The mean shares the total equally among all the values.',
    words: 'Add all five, then divide by 5.', an: 'Marks 12, 15, 9, 18 and 16 add to 70; 70 ÷ 5 = 14. That is the class average for these five.',
    how: ['Add the five numbers.', 'Divide by 5.'],
    p: [['a', 'First', 0, 1000, 1, 12, ''], ['b', 'Second', 0, 1000, 1, 15, ''], ['c', 'Third', 0, 1000, 1, 9, ''], ['d', 'Fourth', 0, 1000, 1, 18, ''], ['e', 'Fifth', 0, 1000, 1, 16, '']], r: ['Mean', ''], c: (p) => (p.a + p.b + p.c + p.d + p.e) / 5, abs: 0.01,
    why: 'Average marks, average temperature, average sales.', ex: [['School', 'Five test marks', '12, 15, 9, 18, 16.', { a: 12, b: 15, c: 9, d: 18, e: 16 }], ['Out', 'Climate: hottest temperature on five days', '27, 28, 30, 31, 29 °C.', { a: 27, b: 28, c: 30, d: 31, e: 29 }], ['Market', 'Daily sales', '5 000, 7 000, 6 000, 4 000, 8 000.', { a: 5000, b: 7000, c: 6000, d: 4000, e: 8000 }]] });
  G({ id: 'p5-range', s: M, y, t: 'Mathematics · Data', title: 'Range: how spread out?', sc: 'out', f: 'range = biggest value − smallest value', sum: 'The range shows how far apart the biggest and smallest values are.',
    words: 'Biggest minus smallest.', an: 'In a week the hottest day was 30 °C and the coolest 21 °C: the range is 9 °C.',
    how: ['Find the biggest value.', 'Find the smallest value.', 'Subtract.'],
    p: [['mx', 'Biggest value', -50, 1000, 0.5, 30, ''], ['mn', 'Smallest value', -50, 1000, 0.5, 21, '']], r: ['Range', ''], c: (p) => p.mx - p.mn, ok: (p) => p.mx >= p.mn,
    why: 'Weather, marks and prices: a big range means big changes.', ex: [['Out', 'Temperatures in a week', '30 and 21 °C.', { mx: 30, mn: 21 }], ['School', 'Heights in a class', '152 and 128 cm.', { mx: 152, mn: 128 }], ['Farm', 'Climate: monthly rain in a year', '180 mm and 5 mm.', { mx: 180, mn: 5 }]] });
  G({ id: 'p5-probability', s: M, y, t: 'Mathematics · Chance', title: 'Chance of an event (probability)', sc: 'school', f: 'probability = ways it can happen ÷ all possible ways', sum: 'Probability is a number from 0 (impossible) to 1 (certain) that tells how likely something is.',
    words: 'Good outcomes out of all outcomes.', an: 'A bag has 3 red and 7 blue balls. Pick one without looking: the chance of red is 3 out of 10 = 0.3.',
    how: ['Count the ways the event can happen.', 'Count all the possible outcomes.', 'Divide.'],
    p: [['g', 'Ways it can happen', 0, 100, 1, 3, ''], ['n', 'All possible ways', 1, 100, 1, 10, '']], r: ['Probability', ''], c: (p) => Math.min(p.g, p.n) / p.n, more: (p) => [['As a percentage', (Math.min(p.g, p.n) / p.n) * 100, '%']], abs: 0.001,
    why: 'Games, weather forecasts and making fair choices.', ex: [['School', 'Red ball from a bag', '3 red of 10.', { g: 3, n: 10 }], ['Room', 'Rolling a six on a die', '1 of 6.', { g: 1, n: 6 }], ['Out', 'Climate: rain on a day in April', '24 rainy days of 30.', { g: 24, n: 30 }]] });
  G({ id: 'p5-triangle-area', s: M, y, t: 'Mathematics · Shapes', title: 'Area of a triangle', sc: 'farm', f: 'area = base × height ÷ 2', sum: 'A triangle is half of a rectangle with the same base and height.',
    words: 'Half of base times height.', an: 'Cut a rectangular cloth corner to corner: each triangle is half the cloth. Base 6 m, height 4 m gives 12 m².',
    how: ['Measure the base.', 'Measure the height (straight up from the base).', 'Multiply and divide by 2.'],
    p: [['b', 'Base', 0.5, 100, 0.5, 6, 'm'], ['h', 'Height', 0.5, 100, 0.5, 4, 'm']], r: ['Area', 'm²'], c: (p) => (p.b * p.h) / 2,
    why: 'Triangular plots, roofs and sails.', ex: [['Farm', 'A triangular plot', 'Base 6 m, height 4 m.', { b: 6, h: 4 }], ['House', 'The end of a roof', 'Base 8 m, height 3 m.', { b: 8, h: 3 }], ['School', 'A flag', 'Base 1 m, height 0.6 m.', { b: 1, h: 0.6 }]] });
  G({ id: 'p5-parallelogram', s: M, y, t: 'Mathematics · Shapes', title: 'Area of a parallelogram', sc: 'farm', f: 'area = base × height', sum: 'Slide the slanted end of a parallelogram across and it becomes a rectangle with the same area.',
    words: 'Base times the straight-up height.', an: 'A slanted field 20 m along the road and 8 m deep covers 160 m², the same as a 20 m by 8 m rectangle.',
    how: ['Measure the base.', 'Measure the height at right angles to the base (not the slanted side).', 'Multiply.'],
    p: [['b', 'Base', 0.5, 200, 0.5, 20, 'm'], ['h', 'Height', 0.5, 200, 0.5, 8, 'm']], r: ['Area', 'm²'], c: (p) => p.b * p.h,
    why: 'Fields and pieces of land are rarely perfect rectangles.', ex: [['Farm', 'A slanted field', 'Base 20 m, height 8 m.', { b: 20, h: 8 }], ['Room', 'A floor tile', 'Base 0.3 m, height 0.2 m.', { b: 0.3, h: 0.2 }], ['Road', 'A painted road crossing', 'Base 4 m, height 0.5 m.', { b: 4, h: 0.5 }]] });
  G({ id: 'p5-cuboid-volume', s: M, y, t: 'Mathematics · Volume', title: 'Volume of a box (cuboid)', sc: 'room', f: 'volume = length × width × height', sum: 'Volume tells how much space is inside a box, counted in little cubes.',
    words: 'Length times width times height.', an: 'A box 5 cubes long, 3 wide and 2 high holds 5 × 3 × 2 = 30 small cubes.',
    how: ['Measure length, width and height in the same unit.', 'Multiply all three.', 'Write cubic units, such as cm³ or m³.'],
    p: [['l', 'Length', 0.1, 100, 0.1, 5, 'cm'], ['w', 'Width', 0.1, 100, 0.1, 3, 'cm'], ['h', 'Height', 0.1, 100, 0.1, 2, 'cm']], r: ['Volume', 'cm³'], c: (p) => p.l * p.w * p.h,
    why: 'Boxes, water tanks, rooms and trucks.', ex: [['Room', 'A chalk box', '5 × 3 × 2 cm.', { l: 5, w: 3, h: 2 }], ['School', 'A shoe box', '30 × 18 × 12 cm.', { l: 30, w: 18, h: 12 }], ['Room', 'A brick', '22 × 11 × 7 cm.', { l: 22, w: 11, h: 7 }]] });
  G({ id: 'p5-tank-litres', s: M, y, t: 'Mathematics · Volume', title: 'How many litres does a tank hold?', sc: 'out', f: 'litres = length × width × height (m) × 1000', sum: 'One cubic metre holds 1 000 litres.', k: 'water tank volume climate',
    words: 'Volume in m³ times 1 000 gives litres.', an: 'A tank 2 m × 1 m × 1 m is 2 m³, which holds 2 000 L: 100 jerrycans.',
    how: ['Multiply length, width and height in metres.', 'Multiply by 1 000 to get litres.'],
    p: [['l', 'Length', 0.1, 10, 0.1, 2, 'm'], ['w', 'Width', 0.1, 10, 0.1, 1, 'm'], ['h', 'Height', 0.1, 5, 0.1, 1, 'm']], r: ['Capacity', 'L'], c: (p) => p.l * p.w * p.h * 1000,
    why: 'Water tanks store rain for dry seasons, important as the climate changes.', ex: [['House', 'Climate: a home water tank', '2 × 1 × 1 m.', { l: 2, w: 1, h: 1 }], ['School', 'Climate: a school rain tank', '3 × 2 × 2 m.', { l: 3, w: 2, h: 2 }], ['Farm', 'A fish pond', '5 × 4 × 1 m.', { l: 5, w: 4, h: 1 }]] });
  G({ id: 'p5-polygon-perimeter', s: M, y, t: 'Mathematics · Shapes', title: 'Perimeter of a regular shape', sc: 'school', f: 'perimeter = number of sides × length of one side', sum: 'A regular shape has all sides equal, so multiply.',
    words: 'Count the equal sides and multiply by one side.', an: 'A hexagon-shaped flower bed with sides of 2 m: 6 × 2 = 12 m of border.',
    how: ['Count the sides.', 'Measure one side.', 'Multiply.'],
    p: [['n', 'Number of sides', 3, 12, 1, 6, ''], ['s', 'Length of one side', 0.1, 100, 0.1, 2, 'm']], r: ['Perimeter', 'm'], c: (p) => p.n * p.s,
    why: 'Borders, fences and frames.', ex: [['Farm', 'Hexagon flower bed', '6 sides of 2 m.', { n: 6, s: 2 }], ['School', 'A triangle sign', '3 sides of 0.9 m.', { n: 3, s: 0.9 }], ['Sport', 'A square boxing ring', '4 sides of 6 m.', { n: 4, s: 6 }]] });
  G({ id: 'p5-straight-angles', s: M, y, t: 'Mathematics · Angles', title: 'Angles on a straight line', sc: 'school', f: 'missing angle = 180° − known angle', sum: 'Angles that sit together on a straight line always add up to 180°.',
    words: 'A straight line is half a turn: 180°.', an: 'A ladder leans at 70° with the ground. The angle on the other side is 180 − 70 = 110°.',
    how: ['Find the known angle.', 'Subtract it from 180°.'],
    p: [['a', 'Known angle', 0, 180, 1, 70, '°']], r: ['Missing angle', '°'], c: (p) => 180 - p.a,
    why: 'Carpentry, roads and drawing plans.', ex: [['House', 'A leaning ladder', '70°.', { a: 70 }], ['Road', 'A road junction', '125°.', { a: 125 }], ['School', 'Clock hands at 3 o’clock', '90°.', { a: 90 }]] });
  G({ id: 'p5-point-angles', s: M, y, t: 'Mathematics · Angles', title: 'Angles around a point', sc: 'school', f: 'missing angle = 360° − sum of the other angles', sum: 'All the angles around a point make a full turn: 360°.',
    words: 'A full turn is 360°.', an: 'Three slices of a round cake have angles 100°, 120° and 90°. The last slice is 360 − 310 = 50°.',
    how: ['Add the known angles.', 'Subtract from 360°.'],
    p: [['a', 'First angle', 0, 360, 1, 100, '°'], ['b', 'Second angle', 0, 360, 1, 120, '°'], ['c', 'Third angle', 0, 360, 1, 90, '°']], r: ['Missing angle', '°'], c: (p) => 360 - p.a - p.b - p.c, ok: (p) => p.a + p.b + p.c <= 360,
    why: 'Pie charts, wheels and turning.', ex: [['Kitchen', 'Slices of a round cake', '100°, 120°, 90°.', { a: 100, b: 120, c: 90 }], ['Road', 'A roundabout', '90°, 90°, 120°.', { a: 90, b: 90, c: 120 }], ['School', 'A pie chart', '180°, 90°, 45°.', { a: 180, b: 90, c: 45 }]] });
  G({ id: 'p5-squares', s: M, y, t: 'Mathematics · Numbers', title: 'Square numbers and square roots', sc: 'school', f: 'square = n × n, square root of square = n', sum: 'A square number makes a perfect square of dots. The square root is its side.',
    words: 'A number times itself; the root goes back to the side.', an: '36 chairs in a perfect square: 6 rows of 6. So 6 × 6 = 36 and √36 = 6.',
    how: ['To square, multiply the number by itself.', 'To find the root, look for the number that times itself gives it.'],
    p: [['n', 'Side n', 0, 100, 1, 6, '']], r: ['Square', ''], c: (p) => p.n * p.n,
    why: 'Square plots, tiles and arranging things in squares.', ex: [['School', 'Chairs in a square', '6 per row.', { n: 6 }], ['Farm', 'A square plot of trees', '12 per row.', { n: 12 }], ['Room', 'Floor tiles', '9 per row.', { n: 9 }]] });
  G({ id: 'p5-handshakes', s: M, y, t: 'Mathematics · Patterns', title: 'Handshakes in a group', sc: 'school', f: 'handshakes = n × (n − 1) ÷ 2', sum: 'If everyone shakes hands with everyone once, this formula counts all the handshakes.',
    words: 'Everyone shakes hands with all the others, but each handshake is counted once.', an: '4 friends: each shakes 3 hands (4 × 3 = 12), but each handshake has two people, so 12 ÷ 2 = 6.',
    how: ['Multiply the number of people by one less.', 'Divide by 2.'],
    p: [['n', 'People', 2, 100, 1, 4, '']], r: ['Handshakes', ''], c: (p) => (p.n * (p.n - 1)) / 2,
    why: 'Planning matches where every team plays every other team.', ex: [['School', 'Four friends', '4 people.', { n: 4 }], ['Sport', 'Football league: each team plays each once', '10 teams.', { n: 10 }], ['School', 'A class meeting', '30 pupils.', { n: 30 }]] });
  G({ id: 'p5-sum-1-to-n', s: M, y, t: 'Mathematics · Patterns', title: 'Adding 1 + 2 + 3 + … + n quickly', sc: 'school', f: 'sum = n × (n + 1) ÷ 2', sum: 'Pair the first and last numbers: each pair makes the same total.',
    words: 'Pair big with small, count the pairs.', an: '1 + 2 + … + 10: pair 1 + 10, 2 + 9, 3 + 8… five pairs of 11 make 55.',
    how: ['Add 1 to n.', 'Multiply by n.', 'Divide by 2.'],
    p: [['n', 'Last number n', 1, 1000, 1, 10, '']], r: ['Sum', ''], c: (p) => (p.n * (p.n + 1)) / 2,
    why: 'Saving 1, 2, 3… coins each day; stacking bricks in a triangle.', ex: [['School', '1 to 10', '', { n: 10 }], ['Market', 'Saving 1, 2, 3… 100 RWF each day for 30 days (in hundreds)', '', { n: 30 }], ['House', 'Bricks in a triangle stack, 12 rows', '', { n: 12 }]] });
  G({ id: 'p5-scale-map', s: M, y, t: 'Mathematics · Measurement', title: 'Real distance from a map', sc: 'road', f: 'real distance = map distance × scale', sum: 'A map scale like 1 : 100 000 means 1 cm on the map is 100 000 cm (1 km) in real life.',
    words: 'Map distance times the scale number.', an: 'On a 1 : 100 000 map two villages are 4.5 cm apart. In real life that is 4.5 × 100 000 = 450 000 cm, which is 4.5 km in a straight line.',
    how: ['Measure on the map in cm.', 'Multiply by the scale number.', 'Change cm into km: divide by 100 000.'],
    p: [['m', 'Map distance', 0.1, 50, 0.1, 4.5, 'cm'], ['s', 'Scale number', 1000, 1000000, 1000, 100000, '']], r: ['Real distance', 'km'], c: (p) => (p.m * p.s) / 100000, abs: 0.001,
    why: 'Reading maps for travel and planning.', ex: [['Road', 'A district map', '4.5 cm at 1 : 100 000.', { m: 4.5, s: 100000 }], ['School', 'A school plan', '12 cm at 1 : 1 000.', { m: 12, s: 1000 }], ['Road', 'A country map', '8 cm at 1 : 1 000 000.', { m: 8, s: 1000000 }]] });
  G({ id: 'p5-c-to-f', s: M, y, t: 'Mathematics · Measurement', title: 'Celsius into Fahrenheit', sc: 'out', f: '°F = °C × 9 ÷ 5 + 32', sum: 'Some countries measure temperature in °F. This formula changes °C into °F.',
    words: 'Times 9, divide by 5, then add 32.', an: 'Water boils at 100 °C: 100 × 9 ÷ 5 + 32 = 212 °F.',
    how: ['Multiply the °C by 9.', 'Divide by 5.', 'Add 32.'],
    p: [['c', 'Temperature', -40, 120, 0.5, 25, '°C']], r: ['Temperature', '°F'], c: (p) => (p.c * 9) / 5 + 32, abs: 0.01,
    why: 'Reading weather reports and thermometers from other countries.', ex: [['Out', 'A warm Kigali day', '25 °C.', { c: 25 }], ['Kitchen', 'Boiling water', '100 °C.', { c: 100 }], ['Out', 'Climate: a heatwave', '35 °C.', { c: 35 }]] });
  G({ id: 'p5-budget', s: M, y, t: 'Mathematics · Money', title: 'Weeks needed to save for something', sc: 'market', f: 'weeks = price ÷ money saved each week (round up)', sum: 'Divide the price by your weekly saving to know how long it will take.',
    words: 'Price shared by weekly saving, rounded up.', an: 'A football costs 7 500 RWF. Saving 500 RWF a week takes 15 weeks.',
    how: ['Divide the price by the weekly saving.', 'If there is a remainder, add one more week.'],
    p: [['pr', 'Price', 1, 500000, 100, 7500, 'RWF'], ['s', 'Saved each week', 1, 50000, 50, 500, 'RWF']], r: ['Weeks needed', ''], c: (p) => Math.ceil(p.pr / p.s),
    why: 'Planning savings for school fees, a bicycle or a phone.', ex: [['Sport', 'A football', '7 500 RWF, 500 a week.', { pr: 7500, s: 500 }], ['Road', 'A bicycle', '80 000 RWF, 2 000 a week.', { pr: 80000, s: 2000 }], ['Out', 'Climate: a solar lamp', '15 000 RWF, 1 000 a week.', { pr: 15000, s: 1000 }]] });
  G({ id: 'p5-lcm', s: M, y, t: 'Mathematics · Numbers', title: 'When do two things happen together? (LCM)', sc: 'road', f: 'LCM = a × b ÷ HCF(a, b)', sum: 'The lowest common multiple is the first time two repeating events happen together.',
    words: 'The smallest number both numbers go into.', an: 'One bus leaves every 4 minutes, another every 6. They leave together again after 12 minutes.',
    how: ['List the multiples of each number, or use a × b ÷ HCF.', 'The first number in both lists is the LCM.'],
    p: [['a', 'First number', 1, 60, 1, 4, ''], ['b', 'Second number', 1, 60, 1, 6, '']], r: ['LCM', ''], c: (p) => (p.a * p.b) / gcd(p.a, p.b),
    why: 'Timetables, packing things in equal groups.', ex: [['Road', 'Buses every 4 and 6 minutes', '', { a: 4, b: 6 }], ['Market', 'Packs of 8 buns and 12 sausages', '', { a: 8, b: 12 }], ['School', 'Bells every 15 and 20 minutes', '', { a: 15, b: 20 }]] });
  G({ id: 'p5-decimal-money', s: M, y, t: 'Mathematics · Decimals', title: 'Multiplying decimals: cost by weight', sc: 'market', f: 'cost = price per kg × kilograms', sum: 'When a weight has a decimal, multiply as usual and place the decimal point carefully.',
    words: 'Price for one kilogram times how many kilograms.', an: 'Tomatoes cost 800 RWF per kg. 2.5 kg cost 800 × 2.5 = 2 000 RWF.',
    how: ['Multiply as if there were no decimal point.', 'Count the decimal places and put the point back.'],
    p: [['pr', 'Price per kg', 1, 20000, 10, 800, 'RWF'], ['kg', 'Kilograms', 0.1, 100, 0.1, 2.5, 'kg']], r: ['Cost', 'RWF'], c: (p) => p.pr * p.kg, abs: 0.01,
    why: 'Buying food by weight at the market.', ex: [['Market', 'Tomatoes', '800 per kg, 2.5 kg.', { pr: 800, kg: 2.5 }], ['Market', 'Meat', '5 000 per kg, 1.2 kg.', { pr: 5000, kg: 1.2 }], ['Market', 'Beans', '1 100 per kg, 3.5 kg.', { pr: 1100, kg: 3.5 }]] });
  G({ id: 'p5-time-difference', s: M, y, t: 'Mathematics · Time', title: 'How long did it take?', sc: 'road', f: 'time taken = end time − start time', sum: 'Subtracting the start time from the end time gives how long something lasted.',
    words: 'End time minus start time (in minutes).', an: 'A bus leaves at 7:40 and arrives at 10:15. That is 2 hours 35 minutes, or 155 minutes.',
    how: ['Change both times into minutes after midnight.', 'Subtract.', 'Change back to hours and minutes if you like.'],
    p: [['s', 'Start (minutes after midnight)', 0, 1439, 5, 460, 'min'], ['e', 'End (minutes after midnight)', 0, 1439, 5, 615, 'min']], r: ['Time taken', 'min'], c: (p) => p.e - p.s, ok: (p) => p.e >= p.s, more: (p) => [['In hours', (p.e - p.s) / 60, 'h']],
    why: 'Timetables, cooking and sports.', ex: [['Road', 'Bus 7:40 to 10:15', '460 to 615 minutes.', { s: 460, e: 615 }], ['School', 'School day 7:30 to 16:00', '450 to 960.', { s: 450, e: 960 }], ['Kitchen', 'Cooking beans 11:00 to 12:30', '660 to 750.', { s: 660, e: 750 }]] });
  G({ id: 'p5-pie-angle', s: M, y, t: 'Mathematics · Data', title: 'Angle for a slice of a pie chart', sc: 'school', f: 'angle = part ÷ total × 360°', sum: 'In a pie chart the whole circle (360°) is the total, so each part gets its share of 360°.',
    words: 'The part’s share of the whole circle.', an: '10 of 40 pupils like football: that is a quarter, so its slice is a quarter of 360° = 90°.',
    how: ['Divide the part by the total.', 'Multiply by 360°.'],
    p: [['a', 'Part', 0, 1000, 1, 10, ''], ['t', 'Total', 1, 1000, 1, 40, '']], r: ['Angle', '°'], c: (p) => (Math.min(p.a, p.t) / p.t) * 360, abs: 0.05,
    why: 'Showing survey results clearly.', ex: [['School', 'Pupils who like football', '10 of 40.', { a: 10, t: 40 }], ['Kitchen', 'Family money spent on food', '30 000 of 80 000 RWF.', { a: 30000, t: 80000 }], ['House', 'Climate: energy from solar at home', '2 of 12 hours.', { a: 2, t: 12 }]] });
  G({ id: 'p5-hcf', s: M, y, t: 'Mathematics · Numbers', title: 'Biggest equal groups (HCF)', sc: 'school', f: 'HCF = biggest number that divides both exactly', sum: 'The highest common factor tells the biggest group size that shares two amounts with nothing left over.',
    words: 'The largest number that goes exactly into both.', an: '18 pens and 24 pencils packed in identical bags with nothing left: at most 6 bags (3 pens and 4 pencils each).',
    how: ['List the factors of each number.', 'Find the biggest factor they share.'],
    p: [['a', 'First number', 1, 200, 1, 18, ''], ['b', 'Second number', 1, 200, 1, 24, '']], r: ['HCF', ''], c: (p) => gcd(p.a, p.b),
    why: 'Making identical packs, cutting cloth into equal pieces.', ex: [['School', 'Pens and pencils in bags', '18 and 24.', { a: 18, b: 24 }], ['Market', 'Mangoes and oranges in baskets', '36 and 48.', { a: 36, b: 48 }], ['Farm', 'Two plots in equal rows', '45 and 60 plants.', { a: 45, b: 60 }]] });
  G({ id: 'p5-rain-average-month', s: M, y, t: 'Mathematics · Data', title: 'Average rain per month in a season', sc: 'farm', f: 'average = (rain in month 1 + month 2 + month 3) ÷ 3', sum: 'Averaging the rain of a season lets us compare seasons and years.', k: 'rain climate season',
    words: 'Add the season’s rain and share it over the months.', an: 'March 120 mm, April 160 mm, May 80 mm: 360 mm in total, 120 mm a month on average.',
    how: ['Add the rain of the three months.', 'Divide by 3.'],
    p: [['a', 'Month 1', 0, 500, 1, 120, 'mm'], ['b', 'Month 2', 0, 500, 1, 160, 'mm'], ['c', 'Month 3', 0, 500, 1, 80, 'mm']], r: ['Average per month', 'mm'], c: (p) => (p.a + p.b + p.c) / 3, abs: 0.01,
    why: 'Comparing seasons over many years shows how climate change makes rain less predictable.', ex: [['Farm', 'Climate: the long rainy season', '120, 160, 80 mm.', { a: 120, b: 160, c: 80 }], ['Farm', 'Climate: a season with a dry spell', '90, 40, 30 mm.', { a: 90, b: 40, c: 30 }], ['Farm', 'Climate: a season with floods', '200, 260, 150 mm.', { a: 200, b: 260, c: 150 }]] });

  /* ---------------- SET (26) ---------------- */
  G({ id: 'p5-weight', s: P, y, t: 'SET · Forces', title: 'Weight from mass', sc: 'school', f: 'weight (N) = mass (kg) × 10', sum: 'Weight is the pull of the Earth on an object. On Earth each kilogram is pulled with about 10 newtons.',
    words: 'Every kilogram is pulled down with about 10 newtons.', an: 'A 30 kg child is pulled down with about 300 N. On the Moon the pull would be 6 times smaller.',
    how: ['Find the mass in kg.', 'Multiply by 10 to get newtons (N).'],
    p: [['m', 'Mass', 0.1, 200, 0.1, 30, 'kg']], r: ['Weight', 'N'], c: (p) => p.m * 10,
    why: 'Engineers check that bridges and shelves can hold the weight.', ex: [['School', 'A pupil', '30 kg.', { m: 30 }], ['Market', 'A sack of rice', '25 kg.', { m: 25 }], ['Kitchen', 'A jerrycan of water', '20 kg.', { m: 20 }]] });
  G({ id: 'p5-lever-effort', s: P, y, t: 'SET · Simple machines', title: 'Effort needed with a lever', sc: 'farm', f: 'effort = load × load distance ÷ effort distance', sum: 'A long handle lets a small push lift a heavy load.',
    words: 'Long handle, small push.', an: 'Lifting a 600 N stone with a crowbar: stone 0.2 m from the pivot, hands 1.2 m away. You only push 100 N.',
    how: ['Multiply the load by its distance from the pivot.', 'Divide by the distance of your hands from the pivot.'],
    p: [['L', 'Load', 10, 5000, 10, 600, 'N'], ['dl', 'Load distance', 0.05, 2, 0.05, 0.2, 'm'], ['de', 'Effort distance', 0.1, 5, 0.1, 1.2, 'm']], r: ['Effort', 'N'], c: (p) => (p.L * p.dl) / p.de, abs: 0.01,
    why: 'Crowbars, wheelbarrows, bottle openers and hoes save effort.', ex: [['Farm', 'Crowbar lifting a stone', '600 N, 0.2 m, 1.2 m.', { L: 600, dl: 0.2, de: 1.2 }], ['Farm', 'A wheelbarrow of soil', '800 N, 0.4 m, 1.4 m.', { L: 800, dl: 0.4, de: 1.4 }], ['Kitchen', 'A bottle opener', '50 N, 0.05 m, 0.2 m.', { L: 50, dl: 0.05, de: 0.2 }]] });
  G({ id: 'p5-float-sink', s: C, y, t: 'SET · Matter', title: 'Will it float? (density)', sc: 'lake', f: 'density = mass ÷ volume (floats if less than 1 g/cm³)', sum: 'If an object is less dense than water (1 g per cm³), it floats.',
    words: 'How heavy for its size, compared with water.', an: 'A wooden block of 60 g and 100 cm³ has density 0.6: lighter than water for its size, so it floats.',
    how: ['Weigh the object in grams.', 'Find its volume in cm³.', 'Divide. Less than 1 floats; more than 1 sinks.'],
    p: [['m', 'Mass', 1, 5000, 1, 60, 'g'], ['v', 'Volume', 1, 5000, 1, 100, 'cm³']], r: ['Density', 'g/cm³'], c: (p) => p.m / p.v, more: (p) => [['In water it will', p.m / p.v < 1 ? 'float' : 'sink', '']], abs: 0.001,
    why: 'Boats, life jackets and fishing floats are designed to float.', ex: [['Lake', 'A wooden block', '60 g, 100 cm³.', { m: 60, v: 100 }], ['Lake', 'A stone', '270 g, 100 cm³.', { m: 270, v: 100 }], ['Kitchen', 'A plastic bottle cap', '2 g, 3 cm³.', { m: 2, v: 3 }]] });
  G({ id: 'p5-echo', s: P, y, t: 'SET · Sound', title: 'How far is the wall? (echo)', sc: 'out', f: 'distance = 340 × time ÷ 2', sum: 'An echo travels to the wall and back, so halve the total distance.',
    words: 'Sound speed times time, halved because it goes there and back.', an: 'Clap near a cliff and hear the echo after 1 second: sound went 340 m, so the cliff is 170 m away.',
    how: ['Time the echo in seconds.', 'Multiply by 340.', 'Divide by 2.'],
    p: [['t', 'Echo time', 0.1, 10, 0.1, 1, 's']], r: ['Distance to the wall', 'm'], c: (p) => (340 * p.t) / 2,
    why: 'Bats, ships (sonar) and car parking sensors use echoes.', ex: [['Out', 'A cliff', '1 s.', { t: 1 }], ['School', 'A school wall', '0.3 s.', { t: 0.3 }], ['Lake', 'Across Lake Kivu’s bay', '4 s.', { t: 4 }]] });
  G({ id: 'p5-battery-life', s: P, y, t: 'SET · Electricity', title: 'How long will a battery last?', sc: 'night', f: 'hours = battery capacity (mAh) ÷ current (mA)', sum: 'A battery holds a certain amount of charge. A device that uses more current empties it faster.',
    words: 'What the battery holds, shared by what the device uses each hour.', an: 'A 2 000 mAh power bank with a 200 mA torch lasts about 10 hours.',
    how: ['Read the battery capacity in mAh.', 'Find the current the device uses in mA.', 'Divide.'],
    p: [['c', 'Battery capacity', 100, 20000, 100, 2000, 'mAh'], ['i', 'Current used', 10, 3000, 10, 200, 'mA']], r: ['Hours', 'h'], c: (p) => p.c / p.i, abs: 0.01,
    why: 'Choosing batteries for torches, radios and phones.', ex: [['Night', 'A torch on a power bank', '2 000 mAh, 200 mA.', { c: 2000, i: 200 }], ['Room', 'A radio', '1 200 mAh, 60 mA.', { c: 1200, i: 60 }], ['Night', 'Climate: a solar lamp battery', '4 000 mAh, 250 mA.', { c: 4000, i: 250 }]] });
  G({ id: 'p5-appliance-cost', s: P, y, t: 'SET · Electricity', title: 'Cost of using an appliance', sc: 'room', f: 'cost = power (kW) × hours × price per kWh', sum: 'Electricity is paid in kilowatt-hours (kWh). Powerful appliances used for long cost more.', k: 'electricity energy cost climate',
    words: 'Power times time gives energy; energy times price gives cost.', an: 'A 1 kW iron used for 2 hours uses 2 kWh. At 200 RWF per kWh that costs 400 RWF.',
    how: ['Change watts to kilowatts (÷ 1 000).', 'Multiply by the hours used.', 'Multiply by the price of 1 kWh.'],
    p: [['w', 'Power', 1, 3000, 1, 1000, 'W'], ['h', 'Hours used', 0, 24, 0.5, 2, 'h'], ['pr', 'Price per kWh', 50, 500, 1, 200, 'RWF']], r: ['Cost', 'RWF'], c: (p) => (p.w / 1000) * p.h * p.pr,
    why: 'Families save money, and saving electricity also cuts greenhouse gases.', ex: [['Room', 'Ironing clothes', '1 000 W, 2 h, 200 RWF.', { w: 1000, h: 2, pr: 200 }], ['Room', 'A TV for an evening', '100 W, 4 h, 200 RWF.', { w: 100, h: 4, pr: 200 }], ['Night', 'Climate: LED bulb all night', '9 W, 10 h, 200 RWF.', { w: 9, h: 10, pr: 200 }]] });
  G({ id: 'p5-solar-energy', s: P, y, t: 'SET · Energy', title: 'Daily energy from solar panels', sc: 'out', f: 'energy (kWh) = panels × watts per panel × sun hours ÷ 1000', sum: 'Several solar panels together make enough clean energy to run a home or school.', k: 'solar renewable energy climate',
    words: 'Number of panels times panel power times sun hours.', an: '4 panels of 250 W in 5 sun hours make 4 × 250 × 5 = 5 000 Wh = 5 kWh a day: enough for lights, phones and a TV.',
    how: ['Multiply the number of panels by the watts of one panel.', 'Multiply by the sun hours.', 'Divide by 1 000 to get kWh.'],
    p: [['n', 'Panels', 1, 100, 1, 4, ''], ['w', 'Watts per panel', 10, 600, 10, 250, 'W'], ['h', 'Sun hours', 0, 12, 0.5, 5, 'h']], r: ['Energy per day', 'kWh'], c: (p) => (p.n * p.w * p.h) / 1000,
    why: 'Solar energy is renewable and clean: it does not add CO₂ to the air.', ex: [['House', 'Climate: a home system', '4 × 250 W, 5 h.', { n: 4, w: 250, h: 5 }], ['School', 'Climate: a school roof', '20 × 300 W, 6 h.', { n: 20, w: 300, h: 6 }], ['Clinic', 'Climate: a health centre', '10 × 400 W, 5 h.', { n: 10, w: 400, h: 5 }]] });
  G({ id: 'p5-car-co2', s: C, y, t: 'SET · Environment', title: 'Carbon dioxide from a car journey', sc: 'road', f: 'CO₂ (kg) = distance (km) × kg CO₂ per km', sum: 'Cars and motorbikes burn fuel and release CO₂. Longer trips release more.', k: 'carbon transport climate pollution',
    words: 'Distance times the CO₂ for each kilometre.', an: 'A car releases about 0.2 kg of CO₂ per km. A 100 km trip releases 20 kg, the same as 20 big bags of invisible gas.',
    how: ['Find the distance in km.', 'Multiply by the CO₂ per km for the vehicle.'],
    p: [['d', 'Distance', 0, 2000, 1, 100, 'km'], ['k', 'CO₂ per km', 0, 1, 0.01, 0.2, 'kg']], r: ['CO₂ released', 'kg'], c: (p) => p.d * p.k,
    why: 'Walking, cycling, sharing rides and electric buses cut greenhouse gases.', ex: [['Road', 'Climate: car from Kigali to Huye and back', '260 km, 0.2 kg/km.', { d: 260, k: 0.2 }], ['Road', 'Climate: a motorbike taxi', '15 km, 0.08 kg/km.', { d: 15, k: 0.08 }], ['Road', 'Climate: a full bus (per passenger)', '100 km, 0.03 kg/km.', { d: 100, k: 0.03 }]] });
  G({ id: 'p5-trees-offset', s: C, y, t: 'SET · Environment', title: 'Trees needed to absorb our CO₂', sc: 'farm', f: 'trees = CO₂ per year (kg) ÷ 20 kg per tree', sum: 'A growing tree absorbs about 20 kg of CO₂ a year. Divide to find how many trees balance our pollution.', k: 'trees carbon climate offset',
    words: 'Our CO₂ shared by what one tree absorbs.', an: 'A family’s cooking and travel release 2 000 kg of CO₂ a year: they would need 100 growing trees to balance it.',
    how: ['Find the CO₂ released in a year (kg).', 'Divide by 20 kg per tree.', 'Round up.'],
    p: [['c', 'CO₂ per year', 0, 100000, 100, 2000, 'kg'], ['k', 'CO₂ one tree absorbs', 5, 50, 1, 20, 'kg']], r: ['Trees needed', ''], c: (p) => Math.ceil(p.c / p.k),
    why: 'Planting and protecting trees, and polluting less, are both needed to slow climate change.', ex: [['Farm', 'Climate: a family', '2 000 kg a year.', { c: 2000, k: 20 }], ['School', 'Climate: a school bus', '10 000 kg a year.', { c: 10000, k: 20 }], ['Road', 'Climate: one long car trip', '52 kg.', { c: 52, k: 20 }]] });
  G({ id: 'p5-temp-trend', s: C, y, t: 'SET · Weather', title: 'How much warmer over the years?', sc: 'out', f: 'total warming = warming per 10 years × number of decades', sum: 'Climate change makes average temperatures rise slowly. Small rises each decade add up.', k: 'temperature warming climate',
    words: 'The rise every 10 years times how many tens of years.', an: 'If a town warms by 0.3 °C every 10 years, after 50 years it is 1.5 °C warmer: enough to change which crops grow well.',
    how: ['Find the warming every 10 years.', 'Count the decades (years ÷ 10).', 'Multiply.'],
    p: [['r', 'Warming per 10 years', 0, 1, 0.05, 0.3, '°C'], ['y', 'Years', 0, 100, 10, 50, 'years']], r: ['Total warming', '°C'], c: (p) => p.r * (p.y / 10), abs: 0.001,
    why: 'Scientists track warming to warn farmers and plan for floods and droughts.', ex: [['Out', 'Climate: a town over 50 years', '0.3 °C per decade.', { r: 0.3, y: 50 }], ['Farm', 'Climate: highlands over 30 years', '0.25 °C per decade.', { r: 0.25, y: 30 }], ['Out', 'Climate: a faster-warming place', '0.5 °C per decade, 40 years.', { r: 0.5, y: 40 }]] });
  G({ id: 'p5-rain-volume', s: C, y, t: 'SET · Water', title: 'Rain falling on a field', sc: 'farm', f: 'litres = field area (m²) × rain (mm)', sum: 'Each millimetre of rain on each square metre is one litre of water.', k: 'rain flood water climate',
    words: 'Area times rain depth gives litres.', an: 'A 1 000 m² field in a 20 mm storm receives 20 000 L of water. If the soil cannot soak it up, it runs off and can cause floods.',
    how: ['Find the area in m².', 'Read the rain in mm.', 'Multiply: the answer is in litres.'],
    p: [['a', 'Field area', 1, 100000, 10, 1000, 'm²'], ['r', 'Rain', 0, 200, 1, 20, 'mm']], r: ['Water falling', 'L'], c: (p) => p.a * p.r, more: (p) => [['In cubic metres', (p.a * p.r) / 1000, 'm³']],
    why: 'Planning terraces and trenches to stop floods and soil erosion during heavy rain.', ex: [['Farm', 'Climate: a storm on a field', '1 000 m², 20 mm.', { a: 1000, r: 20 }], ['Farm', 'Climate: an extreme storm on a hillside', '5 000 m², 80 mm.', { a: 5000, r: 80 }], ['School', 'A football pitch in light rain', '7 000 m², 3 mm.', { a: 7000, r: 3 }]] });
  G({ id: 'p5-erosion', s: C, y, t: 'SET · Soil', title: 'Soil lost on a slope', sc: 'farm', f: 'soil kept = soil lost without terraces × % reduction ÷ 100', sum: 'Terraces and trees slow down rainwater so less soil is washed away.', k: 'soil erosion terraces climate',
    words: 'How much soil the terraces save.', an: 'A bare slope loses 50 tonnes of soil a year. Terraces cut this by 80 %: 40 tonnes of good soil stay on the farm.',
    how: ['Find the soil lost without protection.', 'Multiply by the reduction percentage.', 'Divide by 100.'],
    p: [['s', 'Soil lost without terraces', 0, 500, 1, 50, 't'], ['r', 'Reduction from terraces', 0, 100, 5, 80, '%']], r: ['Soil kept', 't'], c: (p) => (p.s * p.r) / 100,
    why: 'Rwanda’s hills need terraces and tree cover, especially as storms get heavier with climate change.', ex: [['Farm', 'Climate: terraces on a steep farm', '50 t, 80 %.', { s: 50, r: 80 }], ['Farm', 'Climate: grass strips only', '50 t, 40 %.', { s: 50, r: 40 }], ['Farm', 'Climate: agroforestry trees', '30 t, 60 %.', { s: 30, r: 60 }]] });
  G({ id: 'p5-crop-yield', s: C, y, t: 'SET · Farming', title: 'Harvest from a field (yield)', sc: 'farm', f: 'harvest (kg) = area (ha) × yield (kg per ha)', sum: 'The yield is how much a crop produces on each hectare.', k: 'farming yield climate food',
    words: 'Field size times what each hectare gives.', an: 'Beans give about 1 200 kg per hectare. A half-hectare field gives about 600 kg.',
    how: ['Find the field area in hectares.', 'Find the usual yield per hectare.', 'Multiply.'],
    p: [['a', 'Area', 0.05, 50, 0.05, 0.5, 'ha'], ['y', 'Yield', 100, 20000, 100, 1200, 'kg/ha']], r: ['Harvest', 'kg'], c: (p) => p.a * p.y,
    why: 'Planning food for families. Droughts and floods from climate change can lower yields.', ex: [['Farm', 'Beans on half a hectare', '0.5 ha, 1 200 kg/ha.', { a: 0.5, y: 1200 }], ['Farm', 'Climate: beans in a drought year', '0.5 ha, 600 kg/ha.', { a: 0.5, y: 600 }], ['Farm', 'Potatoes', '0.25 ha, 12 000 kg/ha.', { a: 0.25, y: 12000 }]] });
  G({ id: 'p5-biogas', s: C, y, t: 'SET · Energy', title: 'Biogas from cow dung', sc: 'farm', f: 'biogas (m³) = dung (kg) × 0.04', sum: 'Cow dung in a closed tank makes biogas, a clean fuel for cooking.', k: 'biogas energy climate cooking',
    words: 'Each kilogram of dung gives about 0.04 m³ of gas.', an: 'Two cows give about 40 kg of dung a day, enough for about 1.6 m³ of biogas: cooking for a family for a day without firewood.',
    how: ['Weigh the dung (kg).', 'Multiply by 0.04.'],
    p: [['d', 'Dung per day', 0, 500, 1, 40, 'kg']], r: ['Biogas per day', 'm³'], c: (p) => p.d * 0.04, abs: 0.001,
    why: 'Biogas saves trees, cuts smoke and turns waste into energy — good for the climate.', ex: [['Farm', 'Climate: a family with 2 cows', '40 kg.', { d: 40 }], ['School', 'Climate: a school farm', '200 kg.', { d: 200 }], ['Farm', 'One cow', '20 kg.', { d: 20 }]] });
  G({ id: 'p5-pulse-exercise', s: P, y, t: 'SET · Human body', title: 'How much faster does my heart beat?', sc: 'sport', f: 'increase % = (after − before) ÷ before × 100', sum: 'Exercise makes the heart beat faster. This percentage shows by how much.',
    words: 'The rise compared with the resting rate.', an: 'Resting 80 beats a minute, after running 120: a rise of 40, which is 50 % faster.',
    how: ['Subtract the resting rate from the rate after exercise.', 'Divide by the resting rate.', 'Multiply by 100.'],
    p: [['b', 'Before (resting)', 40, 120, 1, 80, 'per min'], ['a', 'After exercise', 40, 220, 1, 120, 'per min']], r: ['Increase', '%'], c: (p) => ((p.a - p.b) / p.b) * 100, abs: 0.05,
    why: 'A fit heart returns to resting quickly. Exercise keeps it strong.', ex: [['Sport', 'After running', '80 to 120.', { b: 80, a: 120 }], ['Sport', 'After skipping', '75 to 140.', { b: 75, a: 140 }], ['School', 'After walking', '80 to 92.', { b: 80, a: 92 }]] });
  G({ id: 'p5-insect-doubling', s: C, y, t: 'SET · Living things', title: 'Growing insect population', sc: 'farm', f: 'number = start × 2 ^ (days ÷ doubling time)', sum: 'Some insects multiply very fast: their number can double every few days.',
    words: 'Start number doubled again and again.', an: '50 aphids that double every 4 days become 100, 200, 400… after 12 days there are 400.',
    how: ['Divide the days by the doubling time.', 'Raise 2 to that power.', 'Multiply by the starting number.'],
    p: [['n', 'Starting insects', 1, 1000, 1, 50, ''], ['d', 'Days', 0, 60, 1, 12, 'days'], ['t', 'Doubling time', 1, 20, 1, 4, 'days']], r: ['Insects', ''], c: (p) => p.n * 2 ** (p.d / p.t), abs: 0.5,
    why: 'Farmers watch pests early. Warmer weather from climate change can make some pests multiply faster.', ex: [['Farm', 'Aphids on beans', '50, 12 days, doubling every 4.', { n: 50, d: 12, t: 4 }], ['Farm', 'Climate: in hotter weather (doubling every 3 days)', '50, 12 days.', { n: 50, d: 12, t: 3 }], ['House', 'Mosquito larvae in a puddle', '20, 10 days, every 5.', { n: 20, d: 10, t: 5 }]] });
  G({ id: 'p5-circuit-bulbs', s: P, y, t: 'SET · Electricity', title: 'Current shared by bulbs in parallel', sc: 'night', f: 'total current = number of bulbs × current of one bulb', sum: 'In a parallel circuit each bulb gets its own path, so the battery gives the current for all of them.',
    words: 'Each bulb takes its share; add them up.', an: '3 bulbs of 0.2 A in parallel take 0.6 A from the battery together: the battery empties 3 times faster.',
    how: ['Find the current of one bulb.', 'Multiply by the number of bulbs.'],
    p: [['n', 'Bulbs', 1, 20, 1, 3, ''], ['i', 'Current of one bulb', 0.01, 2, 0.01, 0.2, 'A']], r: ['Total current', 'A'], c: (p) => p.n * p.i, abs: 0.001,
    why: 'House wiring is in parallel so one broken bulb does not switch off the others.', ex: [['Night', 'Three torch bulbs', '0.2 A each.', { n: 3, i: 0.2 }], ['House', 'Five LED lamps', '0.05 A each.', { n: 5, i: 0.05 }], ['School', 'A model house circuit', '4 bulbs, 0.3 A.', { n: 4, i: 0.3 }]] });
  G({ id: 'p5-pulley', s: P, y, t: 'SET · Simple machines', title: 'Effort with a pulley system', sc: 'factory', f: 'effort = load ÷ number of supporting ropes', sum: 'With more rope sections holding the load, each one carries less, so you pull with less force.',
    words: 'The load shared by the ropes that hold it.', an: 'Lifting a 400 N bucket with 2 rope sections holding it needs only about 200 N of pull.',
    how: ['Count the rope sections holding the moving pulley.', 'Divide the load by that number.'],
    p: [['L', 'Load', 10, 5000, 10, 400, 'N'], ['n', 'Supporting ropes', 1, 8, 1, 2, '']], r: ['Effort', 'N'], c: (p) => p.L / p.n, abs: 0.01,
    why: 'Wells, building sites and cranes use pulleys.', ex: [['Out', 'A well bucket', '400 N, 2 ropes.', { L: 400, n: 2 }], ['Factory', 'Building site bricks', '1 200 N, 4 ropes.', { L: 1200, n: 4 }], ['School', 'Raising the flag', '20 N, 1 rope.', { L: 20, n: 1 }]] });
  G({ id: 'p5-water-filter', s: C, y, t: 'SET · Water', title: 'Time to filter drinking water', sc: 'kitchen', f: 'time (min) = water needed (L) ÷ filter speed (L per min)', sum: 'A water filter cleans water slowly. Divide to plan how long it takes.', k: 'water health',
    words: 'Water needed shared by how fast the filter works.', an: 'A clay filter cleans 0.5 L a minute. 10 L for the family takes 20 minutes.',
    how: ['Find how many litres you need.', 'Find how many litres the filter cleans each minute.', 'Divide.'],
    p: [['v', 'Water needed', 0.5, 200, 0.5, 10, 'L'], ['s', 'Filter speed', 0.05, 10, 0.05, 0.5, 'L/min']], r: ['Time', 'min'], c: (p) => p.v / p.s, abs: 0.01,
    why: 'Clean water prevents diseases like cholera and typhoid.', ex: [['Kitchen', 'Family water', '10 L, 0.5 L/min.', { v: 10, s: 0.5 }], ['School', 'A class of 40', '40 L, 2 L/min.', { v: 40, s: 2 }], ['Clinic', 'A health centre', '100 L, 5 L/min.', { v: 100, s: 5 }]] });
  G({ id: 'p5-mixture', s: C, y, t: 'SET · Matter', title: 'Concentration of a sugar drink', sc: 'kitchen', f: 'concentration (g per L) = sugar (g) ÷ water (L)', sum: 'Concentration tells how much is dissolved in each litre.',
    words: 'Sugar shared by the litres of water.', an: '40 g of sugar in 2 L of water: each litre has 20 g. Add more water and it tastes less sweet.',
    how: ['Weigh the sugar in grams.', 'Measure the water in litres.', 'Divide.'],
    p: [['s', 'Sugar', 0, 500, 1, 40, 'g'], ['w', 'Water', 0.1, 20, 0.1, 2, 'L']], r: ['Concentration', 'g/L'], c: (p) => p.s / p.w, abs: 0.01,
    why: 'Making juice, oral rehydration solution and medicine correctly.', ex: [['Kitchen', 'Sweet juice', '40 g in 2 L.', { s: 40, w: 2 }], ['Clinic', 'Oral rehydration (sugar part)', '20 g in 1 L.', { s: 20, w: 1 }], ['Kitchen', 'Tea for the family', '30 g in 1.5 L.', { s: 30, w: 1.5 }]] });
  G({ id: 'p5-mosquito-net', s: C, y, t: 'SET · Health', title: 'Mosquito nets for a family', sc: 'clinic', f: 'nets = sleeping places (each net covers up to 2 people)', sum: 'Sleeping under a treated net protects against malaria. One net usually covers two people.',
    words: 'People shared by 2, rounded up.', an: 'A family of 7: 7 ÷ 2 = 3.5, so they need 4 nets.',
    how: ['Count the people.', 'Divide by 2.', 'Round up.'],
    p: [['n', 'People', 1, 30, 1, 7, '']], r: ['Nets needed', ''], c: (p) => Math.ceil(p.n / 2),
    why: 'Malaria is spread by mosquitoes. Warmer climate can bring mosquitoes to higher places, so nets matter more.', ex: [['House', 'A family of seven', '', { n: 7 }], ['School', 'Climate: a boarding dormitory in a warmer area', '24 pupils.', { n: 24 }], ['Clinic', 'A health centre ward', '9 patients.', { n: 9 }]] });
  G({ id: 'p5-fuel-saved', s: C, y, t: 'SET · Energy', title: 'Charcoal saved by solar cooking', sc: 'kitchen', f: 'charcoal saved (kg) = days × kg per day × share cooked with solar', sum: 'Cooking some meals with a solar cooker saves charcoal, money and trees.', k: 'solar cooking charcoal climate',
    words: 'Days times daily charcoal times the share replaced by sun.', an: 'A family uses 2 kg of charcoal a day. Cooking half the meals with a solar cooker saves 1 kg a day, 30 kg a month.',
    how: ['Multiply days by charcoal per day.', 'Multiply by the share cooked with solar (as a decimal).'],
    p: [['d', 'Days', 1, 365, 1, 30, 'days'], ['k', 'Charcoal per day', 0.5, 10, 0.5, 2, 'kg'], ['s', 'Share cooked with solar', 0, 1, 0.05, 0.5, '']], r: ['Charcoal saved', 'kg'], c: (p) => p.d * p.k * p.s,
    why: 'Less charcoal means fewer trees cut and less CO₂ in the air.', ex: [['Kitchen', 'Climate: a family for a month', '30 days, 2 kg, half.', { d: 30, k: 2, s: 0.5 }], ['School', 'Climate: a school kitchen for a term', '90 days, 15 kg, 30 %.', { d: 90, k: 15, s: 0.3 }], ['Kitchen', 'Climate: a whole year', '365 days, 2 kg, 40 %.', { d: 365, k: 2, s: 0.4 }]] });
  G({ id: 'p5-ice-melt', s: C, y, t: 'SET · Matter', title: 'How fast does ice melt?', sc: 'kitchen', f: 'melting rate (g per min) = ice melted (g) ÷ time (min)', sum: 'Warmer surroundings make ice melt faster. Measure what melts in a set time.', k: 'melting heat climate ice',
    words: 'Ice melted shared over the minutes.', an: 'In the shade 60 g of ice melts in 30 minutes (2 g a minute); in the sun 60 g melts in 12 minutes (5 g a minute).',
    how: ['Weigh the ice before and after.', 'Subtract to find what melted.', 'Divide by the minutes.'],
    p: [['m', 'Ice melted', 0, 1000, 1, 60, 'g'], ['t', 'Time', 1, 600, 1, 30, 'min']], r: ['Melting rate', 'g/min'], c: (p) => p.m / p.t, abs: 0.01,
    why: 'Mountain glaciers like those on Rwenzori are melting as the world warms.', ex: [['Kitchen', 'Ice in the shade', '60 g in 30 min.', { m: 60, t: 30 }], ['Out', 'Climate: ice in the hot sun', '60 g in 12 min.', { m: 60, t: 12 }], ['Room', 'Ice in a cool box', '60 g in 240 min.', { m: 60, t: 240 }]] });
  G({ id: 'p5-water-cycle', s: C, y, t: 'SET · Water', title: 'Water vapour from a lake', sc: 'lake', f: 'water evaporated (m³) = lake area (m²) × evaporation (mm) ÷ 1000', sum: 'The sun warms lakes and turns some water into vapour, which later falls as rain.', k: 'evaporation water cycle climate',
    words: 'Lake area times evaporation depth, changed into cubic metres.', an: 'A small lake of 10 000 m² loses 5 mm a day: 50 m³ of water, 50 000 litres, rises into the air every day.',
    how: ['Find the lake area in m².', 'Multiply by the evaporation in mm.', 'Divide by 1 000 to get m³.'],
    p: [['a', 'Lake area', 100, 1000000, 100, 10000, 'm²'], ['e', 'Evaporation', 0, 20, 0.5, 5, 'mm']], r: ['Water evaporated', 'm³'], c: (p) => (p.a * p.e) / 1000,
    why: 'Hotter days increase evaporation, drying lakes and wetlands in long droughts.', ex: [['Lake', 'A small lake', '10 000 m², 5 mm.', { a: 10000, e: 5 }], ['Lake', 'Climate: on a very hot day', '10 000 m², 9 mm.', { a: 10000, e: 9 }], ['Farm', 'A farm dam', '2 000 m², 4 mm.', { a: 2000, e: 4 }]] });
  G({ id: 'p5-bicycle-distance', s: P, y, t: 'SET · Movement', title: 'Distance from wheel turns', sc: 'road', f: 'distance = wheel turns × wheel distance around (m)', sum: 'Each full turn of a wheel moves the bicycle forward one wheel circumference.',
    words: 'Turns times the distance around the wheel.', an: 'A bicycle wheel goes 2 m forward each turn. 500 turns take you 1 000 m (1 km).',
    how: ['Measure how far the wheel moves in one turn.', 'Count the turns.', 'Multiply.'],
    p: [['n', 'Wheel turns', 0, 10000, 10, 500, ''], ['c', 'Distance per turn', 0.5, 3, 0.05, 2, 'm']], r: ['Distance', 'm'], c: (p) => p.n * p.c,
    why: 'Bicycle computers and car speedometers work this way. Cycling is clean transport.', ex: [['Road', 'A bicycle ride', '500 turns, 2 m.', { n: 500, c: 2 }], ['Road', 'Climate: cycling to school instead of a car', '1 200 turns, 2.1 m.', { n: 1200, c: 2.1 }], ['School', 'A measuring wheel', '80 turns, 1 m.', { n: 80, c: 1 }]] });
})();
