/* CHP library IX · Primary 4: Mathematics and SET (Science and Elementary Technology), written for young learners.
   Every formula has simple words, an everyday comparison and three examples from Rwandan life. Climate examples are tagged “climate”. */
(function () {
  'use strict';
  const G = CHP.G, f = CHP.util.fmt, y = 'P4', M = 'computing', P = 'physics', C = 'chemistry';
  const how = (a) => a; // steps are written per formula for children

  /* ---------------- Mathematics (34) ---------------- */
  G({ id: 'p4-add', s: M, y, t: 'Mathematics · Numbers', title: 'Adding two big numbers', sc: 'market', f: 'total = first number + second number', sum: 'Adding puts two amounts together to find how many there are altogether.',
    words: 'Put the two amounts together to find the total.', an: 'You have 245 beans in one basket and 130 in another. Pour them into one big basket: now you have 375 beans.',
    how: ['Write the two numbers one under the other, ones under ones.', 'Add the ones, then the tens, then the hundreds.', 'If a column makes 10 or more, carry 1 to the next column.'],
    p: [['a', 'First number', 0, 9999, 1, 245, ''], ['b', 'Second number', 0, 9999, 1, 130, '']], r: ['Total', ''], c: (p) => p.a + p.b,
    why: 'Shopkeepers, farmers and families add every day: money, crops, people.', ex: [['Farm', 'Beans in two baskets', '245 beans and 130 beans.', { a: 245, b: 130 }], ['School', 'Pupils in two classes', '48 and 52 pupils.', { a: 48, b: 52 }], ['Market', 'Money from two days', '2 500 RWF and 3 700 RWF.', { a: 2500, b: 3700 }]] });
  G({ id: 'p4-subtract', s: M, y, t: 'Mathematics · Numbers', title: 'Taking away (subtraction)', sc: 'market', f: 'what is left = start − taken away', sum: 'Subtraction finds how many are left when some are taken away, or the difference between two numbers.',
    words: 'Start with an amount, take some away, and see what is left.', an: 'You have 20 mangoes and give 7 to friends. Count what stays in your bag: 13 mangoes.',
    how: ['Write the bigger number on top.', 'Take away the ones, then the tens, then the hundreds.', 'If the top digit is too small, borrow 10 from the next column.'],
    p: [['a', 'Start', 0, 9999, 1, 20, ''], ['b', 'Taken away', 0, 9999, 1, 7, '']], r: ['What is left', ''], c: (p) => p.a - p.b, ok: (p) => p.a >= p.b,
    why: 'Finding change, what remains in stock, or how much more you need.', ex: [['Out', 'Sharing mangoes', '20 mangoes, 7 given away.', { a: 20, b: 7 }], ['Market', 'Eggs sold', '120 eggs, 85 sold.', { a: 120, b: 85 }], ['School', 'Pages still to read', 'A 96-page book, 38 pages read.', { a: 96, b: 38 }]] });
  G({ id: 'p4-multiply', s: M, y, t: 'Mathematics · Numbers', title: 'Multiplication: equal groups', sc: 'school', f: 'total = number of groups × how many in each group', sum: 'Multiplying is a quick way to add the same number many times.',
    words: 'Many equal groups: groups times how many in each.', an: '6 benches with 4 children on each bench. Instead of 4 + 4 + 4 + 4 + 4 + 4, say 6 × 4 = 24 children.',
    how: ['Count the groups.', 'Count how many are in one group.', 'Multiply the two numbers.'],
    p: [['g', 'Number of groups', 0, 100, 1, 6, ''], ['n', 'How many in each group', 0, 100, 1, 4, '']], r: ['Total', ''], c: (p) => p.g * p.n,
    why: 'Counting seats, eggs in trays, legs of animals, money for many items.', ex: [['School', 'Children on benches', '6 benches, 4 each.', { g: 6, n: 4 }], ['Market', 'Egg trays', '5 trays of 30 eggs.', { g: 5, n: 30 }], ['Farm', 'Legs of cows', '9 cows, 4 legs each.', { g: 9, n: 4 }]] });
  G({ id: 'p4-share', s: M, y, t: 'Mathematics · Numbers', title: 'Sharing equally (division)', sc: 'school', f: 'each one gets = total ÷ number of people', sum: 'Division shares a total into equal parts so everyone gets the same.',
    words: 'Share fairly: total divided by the number of people.', an: '24 sweets shared by 6 friends: give one each, again and again, until none are left. Each friend has 4.',
    how: ['Find the total.', 'Count the people or groups.', 'Divide the total by the number of groups.'],
    p: [['t', 'Total', 0, 1000, 1, 24, ''], ['n', 'Number of people', 1, 50, 1, 6, '']], r: ['Each one gets', ''], c: (p) => p.t / p.n, abs: 0.01,
    why: 'Fair sharing of food, books or money.', ex: [['School', 'Sweets for friends', '24 sweets, 6 friends.', { t: 24, n: 6 }], ['Farm', 'Seedlings in rows', '120 seedlings, 8 rows.', { t: 120, n: 8 }], ['Market', 'Money shared by brothers', '9 000 RWF, 3 brothers.', { t: 9000, n: 3 }]] });
  G({ id: 'p4-remainder', s: M, y, t: 'Mathematics · Numbers', title: 'Division with a remainder', sc: 'school', f: 'left over = total − (groups × size of each group)', sum: 'Sometimes things cannot be shared exactly. The remainder is what is left over.',
    words: 'Make full groups, then count what is left over.', an: '17 pupils and benches for 5 each: 3 full benches use 15 pupils, and 2 pupils are left over.',
    how: ['Divide to find how many full groups fit.', 'Multiply full groups by the group size.', 'Subtract from the total: that is the remainder.'],
    p: [['t', 'Total', 1, 500, 1, 17, ''], ['n', 'Size of each group', 1, 30, 1, 5, '']], r: ['Left over', ''], c: (p) => p.t % p.n, more: (p) => [['Full groups', Math.floor(p.t / p.n), '']],
    step: (p) => `${p.t} ÷ ${p.n} = ${Math.floor(p.t / p.n)} full groups; ${Math.floor(p.t / p.n)} × ${p.n} = ${Math.floor(p.t / p.n) * p.n}; ${p.t} − ${Math.floor(p.t / p.n) * p.n}`,
    why: 'Knowing how many extra seats, bags or buses you need.', ex: [['School', 'Pupils on benches', '17 pupils, 5 per bench.', { t: 17, n: 5 }], ['Market', 'Eggs in trays of 30', '100 eggs.', { t: 100, n: 30 }], ['Road', 'People in taxis of 14', '45 people.', { t: 45, n: 14 }]] });
  G({ id: 'p4-place-value', s: M, y, t: 'Mathematics · Place value', title: 'Building a number from its digits', sc: 'school', f: 'number = thousands × 1000 + hundreds × 100 + tens × 10 + ones', sum: 'The place of a digit tells its value: the same 3 can mean 3, 30, 300 or 3 000.',
    words: 'Each digit is worth more the further left it stands.', an: 'Think of money: 2 notes of 1 000, 4 coins of 100, 1 coin of 10 and 5 coins of 1 make 2 415 RWF.',
    how: ['Multiply the thousands digit by 1 000.', 'Multiply the hundreds digit by 100 and the tens digit by 10.', 'Add everything, with the ones.'],
    p: [['th', 'Thousands', 0, 9, 1, 2, ''], ['h', 'Hundreds', 0, 9, 1, 4, ''], ['te', 'Tens', 0, 9, 1, 1, ''], ['o', 'Ones', 0, 9, 1, 5, '']], r: ['Number', ''], c: (p) => p.th * 1000 + p.h * 100 + p.te * 10 + p.o,
    why: 'Reading prices, phone numbers and big amounts correctly.', ex: [['Market', 'Paying with notes and coins', '2 thousands, 4 hundreds, 1 ten, 5 ones.', { th: 2, h: 4, te: 1, o: 5 }], ['School', 'Pupils in a school', '1 thousand, 2 hundreds, 0 tens, 8 ones.', { th: 1, h: 2, te: 0, o: 8 }], ['Road', 'Distance on a sign', '0, 3, 6, 0.', { th: 0, h: 3, te: 6, o: 0 }]] });
  G({ id: 'p4-round10', s: M, y, t: 'Mathematics · Rounding', title: 'Rounding to the nearest ten', sc: 'market', f: 'rounded = 10 × round(number ÷ 10)', sum: 'Rounding gives a simpler number that is close enough, useful for quick estimates.',
    words: 'Go to the closest ten: 5 or more goes up, less than 5 goes down.', an: 'A price of 47 RWF is closer to 50 than to 40, so we say “about 50”.',
    how: ['Look at the ones digit.', 'If it is 5 or more, go up to the next ten.', 'If it is less than 5, go down.'],
    p: [['n', 'Number', 0, 9999, 1, 47, '']], r: ['Rounded to the nearest 10', ''], c: (p) => 10 * Math.round(p.n / 10),
    why: 'Quick estimates when shopping or counting.', ex: [['Market', 'Price of a pen', '47 RWF.', { n: 47 }], ['School', 'Pupils in a class', '62 pupils.', { n: 62 }], ['Road', 'Distance', '135 km.', { n: 135 }]] });
  G({ id: 'p4-round100', s: M, y, t: 'Mathematics · Rounding', title: 'Rounding to the nearest hundred', sc: 'market', f: 'rounded = 100 × round(number ÷ 100)', sum: 'Rounding to hundreds helps us estimate big totals quickly.',
    words: 'Go to the closest hundred: look at the tens digit.', an: '1 260 people at a match is closer to 1 300 than to 1 200.',
    how: ['Look at the tens digit.', 'If it is 5 or more, round up to the next hundred.', 'Otherwise round down.'],
    p: [['n', 'Number', 0, 99999, 1, 1260, '']], r: ['Rounded to the nearest 100', ''], c: (p) => 100 * Math.round(p.n / 100),
    why: 'Estimating crowds, budgets and harvests.', ex: [['Sport', 'Crowd at a match', '1 260 people.', { n: 1260 }], ['Market', 'Price of a radio', '8 450 RWF.', { n: 8450 }], ['Farm', 'Kilograms of maize', '1 925 kg.', { n: 1925 }]] });
  G({ id: 'p4-fraction-of', s: M, y, t: 'Mathematics · Fractions', title: 'A fraction of an amount', sc: 'kitchen', f: 'part = amount ÷ bottom number × top number', sum: 'A fraction like ¾ means: cut into 4 equal parts and take 3 of them.',
    words: 'Divide by the bottom number, then multiply by the top number.', an: 'Cut a cake of 12 pieces into 4 equal shares: each share has 3 pieces. Three shares (¾) are 9 pieces.',
    how: ['Divide the amount by the bottom number (denominator).', 'Multiply by the top number (numerator).'],
    p: [['a', 'Amount', 0, 1000, 1, 12, ''], ['top', 'Top number', 1, 12, 1, 3, ''], ['bot', 'Bottom number', 1, 12, 1, 4, '']], r: ['Part', ''], c: (p) => (p.a / p.bot) * p.top, abs: 0.01,
    why: 'Sharing food, measuring ingredients and land.', ex: [['Kitchen', '¾ of 12 pieces of cake', '', { a: 12, top: 3, bot: 4 }], ['Farm', '½ of 40 goats', '', { a: 40, top: 1, bot: 2 }], ['School', '⅔ of 30 pupils', '', { a: 30, top: 2, bot: 3 }]] });
  G({ id: 'p4-add-fractions-same', s: M, y, t: 'Mathematics · Fractions', title: 'Adding fractions with the same bottom', sc: 'kitchen', f: 'a/n + b/n = (a + b)/n', sum: 'When the bottom numbers are the same, just add the top numbers.',
    words: 'Same-size pieces: add how many pieces you have.', an: '2 slices of an 8-slice pizza plus 3 more slices is 5 slices: ⅝ of the pizza.',
    how: ['Check the bottom numbers are the same.', 'Add the top numbers.', 'Keep the same bottom number.'],
    p: [['a', 'First top number', 0, 20, 1, 2, ''], ['b', 'Second top number', 0, 20, 1, 3, ''], ['n', 'Bottom number', 1, 20, 1, 8, '']], r: ['Answer as a decimal', ''], c: (p) => (p.a + p.b) / p.n, more: (p) => [['Answer as a fraction', `${p.a + p.b}/${p.n}`, '']], abs: 0.001,
    step: (p) => `${p.a}/${p.n} + ${p.b}/${p.n} = ${p.a + p.b}/${p.n}`,
    why: 'Adding parts of a whole: time, food, land.', ex: [['Kitchen', 'Pizza slices', '2/8 + 3/8.', { a: 2, b: 3, n: 8 }], ['Farm', 'Parts of a field dug', '1/4 + 2/4.', { a: 1, b: 2, n: 4 }], ['School', 'Parts of a lesson', '1/3 + 1/3.', { a: 1, b: 1, n: 3 }]] });
  G({ id: 'p4-money-change', s: M, y, t: 'Mathematics · Money', title: 'Change from a shop', sc: 'market', f: 'change = money paid − price', sum: 'Change is the money you get back when you pay more than the price.',
    words: 'Money you gave minus what it costs.', an: 'A notebook costs 350 RWF. You give a 500 RWF coin, so the seller gives you back 150 RWF.',
    how: ['Write the money you paid.', 'Subtract the price.', 'Check: price + change = money paid.'],
    p: [['paid', 'Money paid', 0, 10000, 50, 500, 'RWF'], ['price', 'Price', 0, 10000, 50, 350, 'RWF']], r: ['Change', 'RWF'], c: (p) => p.paid - p.price, ok: (p) => p.paid >= p.price,
    why: 'Every shopping trip needs it, so nobody is cheated.', ex: [['Market', 'Buying a notebook', 'Pay 500, price 350.', { paid: 500, price: 350 }], ['Market', 'Buying bread', 'Pay 2 000, price 1 200.', { paid: 2000, price: 1200 }], ['Road', 'Bus ticket', 'Pay 5 000, price 3 400.', { paid: 5000, price: 3400 }]] });
  G({ id: 'p4-cost', s: M, y, t: 'Mathematics · Money', title: 'Cost of many items', sc: 'market', f: 'cost = price of one × number of items', sum: 'If you know the price of one, multiply to find the price of many.',
    words: 'One price times how many you buy.', an: 'One pencil is 100 RWF. Five pencils cost 100 + 100 + 100 + 100 + 100 = 500 RWF.',
    how: ['Find the price of one item.', 'Count the items.', 'Multiply.'],
    p: [['pr', 'Price of one', 0, 10000, 50, 100, 'RWF'], ['n', 'Number of items', 0, 100, 1, 5, '']], r: ['Cost', 'RWF'], c: (p) => p.pr * p.n,
    why: 'Planning shopping and budgets.', ex: [['School', 'Pencils', '100 RWF each, 5 pencils.', { pr: 100, n: 5 }], ['Market', 'Kilograms of rice', '1 200 RWF per kg, 3 kg.', { pr: 1200, n: 3 }], ['Farm', 'Bags of seed', '4 500 RWF each, 4 bags.', { pr: 4500, n: 4 }]] });
  G({ id: 'p4-profit', s: M, y, t: 'Mathematics · Money', title: 'Profit from selling', sc: 'market', f: 'profit = selling price − buying price', sum: 'Profit is the extra money a seller keeps after paying for what was sold.',
    words: 'What you sell it for minus what you paid for it.', an: 'Buy a bunch of bananas for 1 500 RWF and sell it for 2 000 RWF: you keep 500 RWF profit.',
    how: ['Find the selling price.', 'Subtract the buying price.', 'If the answer is negative, it is a loss.'],
    p: [['s', 'Selling price', 0, 50000, 100, 2000, 'RWF'], ['b', 'Buying price', 0, 50000, 100, 1500, 'RWF']], r: ['Profit', 'RWF'], c: (p) => p.s - p.b,
    why: 'Small businesses must know if they are earning or losing.', ex: [['Market', 'Selling bananas', 'Sell 2 000, buy 1 500.', { s: 2000, b: 1500 }], ['Market', 'Selling a chicken', 'Sell 7 000, buy 5 500.', { s: 7000, b: 5500 }], ['Farm', 'Selling a goat at a loss', 'Sell 30 000, buy 32 000.', { s: 30000, b: 32000 }]] });
  G({ id: 'p4-rect-perimeter', s: M, y, t: 'Mathematics · Shapes', title: 'Distance around a rectangle (perimeter)', sc: 'farm', f: 'perimeter = 2 × (length + width)', sum: 'The perimeter is the total distance all the way around a shape.',
    words: 'Walk all around the edge: two lengths and two widths.', an: 'A garden 8 m long and 5 m wide: walk 8 + 5 + 8 + 5 = 26 m to go all the way round. That is the fence you need.',
    how: ['Add the length and the width.', 'Multiply by 2, because there are two of each.', 'Give the answer in m or cm.'],
    p: [['l', 'Length', 0.5, 100, 0.5, 8, 'm'], ['w', 'Width', 0.5, 100, 0.5, 5, 'm']], r: ['Perimeter', 'm'], c: (p) => 2 * (p.l + p.w),
    why: 'Fences, borders, frames and running tracks.', ex: [['Farm', 'Fence for a garden', '8 m by 5 m.', { l: 8, w: 5 }], ['School', 'Ribbon around a notice board', '2 m by 1.5 m.', { l: 2, w: 1.5 }], ['Sport', 'Running round a pitch', '100 m by 60 m.', { l: 100, w: 60 }]] });
  G({ id: 'p4-rect-area', s: M, y, t: 'Mathematics · Shapes', title: 'Space inside a rectangle (area)', sc: 'room', f: 'area = length × width', sum: 'Area tells how much flat space a shape covers, counted in squares.',
    words: 'Rows of squares times how many squares in each row.', an: 'Cover a floor with square tiles: 4 rows of 6 tiles is 24 tiles. That number of squares is the area.',
    how: ['Measure the length and the width in the same unit.', 'Multiply them.', 'Write the unit as square units, such as m².'],
    p: [['l', 'Length', 0.5, 100, 0.5, 6, 'm'], ['w', 'Width', 0.5, 100, 0.5, 4, 'm']], r: ['Area', 'm²'], c: (p) => p.l * p.w,
    why: 'Tiles for a floor, land for crops, paint for a wall.', ex: [['Room', 'Classroom floor', '6 m by 4 m.', { l: 6, w: 4 }], ['Farm', 'Vegetable bed', '10 m by 2 m.', { l: 10, w: 2 }], ['Room', 'A door', '2 m by 1 m.', { l: 2, w: 1 }]] });
  G({ id: 'p4-square-area', s: M, y, t: 'Mathematics · Shapes', title: 'Area and perimeter of a square', sc: 'room', f: 'area = side × side, perimeter = 4 × side', sum: 'A square has four equal sides, so one measurement is enough.',
    words: 'Side times side for the inside; four sides for the outside.', an: 'A square mat with sides of 3 m: 3 rows of 3 squares = 9 m² inside, and 3 + 3 + 3 + 3 = 12 m around.',
    how: ['Measure one side.', 'Area: multiply the side by itself.', 'Perimeter: multiply the side by 4.'],
    p: [['s', 'Side', 0.5, 50, 0.5, 3, 'm']], r: ['Area', 'm²'], c: (p) => p.s * p.s, more: (p) => [['Perimeter', 4 * p.s, 'm']],
    why: 'Mats, tiles, square gardens and boxes.', ex: [['Room', 'A square mat', '3 m sides.', { s: 3 }], ['School', 'A chess board', '0.5 m sides.', { s: 0.5 }], ['Farm', 'A square plot', '20 m sides.', { s: 20 }]] });
  G({ id: 'p4-count-squares', s: M, y, t: 'Mathematics · Shapes', title: 'Counting things in rows and columns', sc: 'farm', f: 'total = rows × columns', sum: 'Things arranged in a grid can be counted by multiplying rows by columns.',
    words: 'Count one row, count the rows, multiply.', an: 'Banana plants in 7 rows with 9 plants in each row: no need to count one by one, 7 × 9 = 63 plants.',
    how: ['Count the rows.', 'Count how many are in one row (the columns).', 'Multiply.'],
    p: [['r', 'Rows', 1, 100, 1, 7, ''], ['c', 'Columns', 1, 100, 1, 9, '']], r: ['Total', ''], c: (p) => p.r * p.c,
    why: 'Planting, arranging chairs, packing boxes.', ex: [['Farm', 'Banana plants', '7 rows of 9.', { r: 7, c: 9 }], ['School', 'Chairs in a hall', '12 rows of 15.', { r: 12, c: 15 }], ['Market', 'Soda crates', '4 rows of 6 bottles.', { r: 4, c: 6 }]] });
  G({ id: 'p4-hours-minutes', s: M, y, t: 'Mathematics · Time', title: 'Hours into minutes', sc: 'school', f: 'minutes = hours × 60 + extra minutes', sum: 'One hour has 60 minutes. Multiply to change hours into minutes.',
    words: 'Each hour is 60 minutes.', an: 'A football match of 1 hour 30 minutes is 60 + 30 = 90 minutes.',
    how: ['Multiply the hours by 60.', 'Add any extra minutes.'],
    p: [['h', 'Hours', 0, 24, 1, 1, 'h'], ['m', 'Extra minutes', 0, 59, 1, 30, 'min']], r: ['Minutes', 'min'], c: (p) => p.h * 60 + p.m,
    why: 'Timetables, cooking and travel.', ex: [['Sport', 'A football match', '1 h 30 min.', { h: 1, m: 30 }], ['Road', 'A bus trip to Huye', '3 h 15 min.', { h: 3, m: 15 }], ['School', 'A school morning', '4 h 0 min.', { h: 4, m: 0 }]] });
  G({ id: 'p4-days-weeks', s: M, y, t: 'Mathematics · Time', title: 'Days into weeks and days', sc: 'school', f: 'weeks = days ÷ 7 (whole part), days left = remainder', sum: 'A week has 7 days. Divide by 7 to find weeks.',
    words: 'Every 7 days make one week.', an: 'A holiday of 17 days is 2 weeks (14 days) and 3 more days.',
    how: ['Divide the days by 7.', 'The whole number is the weeks.', 'The remainder is the extra days.'],
    p: [['d', 'Days', 0, 365, 1, 17, 'days']], r: ['Full weeks', ''], c: (p) => Math.floor(p.d / 7), more: (p) => [['Days left over', p.d % 7, 'days']],
    why: 'Planning holidays, school terms and farming seasons.', ex: [['School', 'A school holiday', '17 days.', { d: 17 }], ['Farm', 'Time for beans to sprout', '10 days.', { d: 10 }], ['School', 'A school term', '84 days.', { d: 84 }]] });
  G({ id: 'p4-km-m', s: M, y, t: 'Mathematics · Measurement', title: 'Kilometres into metres', sc: 'road', f: 'metres = kilometres × 1000', sum: 'One kilometre is 1 000 metres.',
    words: 'Multiply by 1 000 to go from km to m.', an: 'Walking 2 km to school is the same as walking 2 000 m: about 2 500 steps for a child.',
    how: ['Multiply the kilometres by 1 000.', 'Write m after the answer.'],
    p: [['k', 'Kilometres', 0, 100, 0.1, 2, 'km']], r: ['Metres', 'm'], c: (p) => p.k * 1000,
    why: 'Distances on road signs and sports races.', ex: [['Road', 'Walk to school', '2 km.', { k: 2 }], ['Sport', 'A long race', '5 km.', { k: 5 }], ['Road', 'Short walk to the shop', '0.4 km.', { k: 0.4 }]] });
  G({ id: 'p4-kg-g', s: M, y, t: 'Mathematics · Measurement', title: 'Kilograms into grams', sc: 'market', f: 'grams = kilograms × 1000', sum: 'One kilogram is 1 000 grams.',
    words: 'Multiply by 1 000 to go from kg to g.', an: 'A 2 kg bag of sugar holds 2 000 g: enough for 400 spoons of 5 g.',
    how: ['Multiply the kilograms by 1 000.', 'Write g after the answer.'],
    p: [['k', 'Kilograms', 0, 100, 0.1, 2, 'kg']], r: ['Grams', 'g'], c: (p) => p.k * 1000,
    why: 'Recipes, medicine and market weights.', ex: [['Market', 'Bag of sugar', '2 kg.', { k: 2 }], ['Kitchen', 'Flour for chapati', '0.5 kg.', { k: 0.5 }], ['Farm', 'Sack of beans', '25 kg.', { k: 25 }]] });
  G({ id: 'p4-l-ml', s: M, y, t: 'Mathematics · Measurement', title: 'Litres into millilitres', sc: 'kitchen', f: 'millilitres = litres × 1000', sum: 'One litre is 1 000 millilitres.',
    words: 'Multiply by 1 000 to go from L to mL.', an: 'A 1.5 L bottle of water fills six cups of 250 mL, because 1.5 L = 1 500 mL.',
    how: ['Multiply the litres by 1 000.', 'Write mL after the answer.'],
    p: [['l', 'Litres', 0, 50, 0.1, 1.5, 'L']], r: ['Millilitres', 'mL'], c: (p) => p.l * 1000,
    why: 'Drinks, medicine doses, cooking.', ex: [['Kitchen', 'Bottle of water', '1.5 L.', { l: 1.5 }], ['Clinic', 'Bottle of syrup', '0.1 L.', { l: 0.1 }], ['Farm', 'Jerrycan', '20 L.', { l: 20 }]] });
  G({ id: 'p4-average', s: M, y, t: 'Mathematics · Data', title: 'Average of three numbers', sc: 'school', f: 'average = (first + second + third) ÷ 3', sum: 'The average is the fair share: what each would be if they were all made equal.',
    words: 'Add them all, then share by how many there are.', an: 'Three friends have 4, 6 and 8 sweets. Put them together (18) and share fairly: each gets 6. That is the average.',
    how: ['Add the three numbers.', 'Divide the total by 3.'],
    p: [['a', 'First', 0, 1000, 1, 4, ''], ['b', 'Second', 0, 1000, 1, 6, ''], ['c', 'Third', 0, 1000, 1, 8, '']], r: ['Average', ''], c: (p) => (p.a + p.b + p.c) / 3, abs: 0.01,
    why: 'Average marks, average rainfall, average sales.', ex: [['School', 'Sweets for three friends', '4, 6 and 8.', { a: 4, b: 6, c: 8 }], ['School', 'Test marks', '12, 15 and 18 out of 20.', { a: 12, b: 15, c: 18 }], ['Farm', 'Eggs laid on three days', '20, 25, 24.', { a: 20, b: 25, c: 24 }]] });
  G({ id: 'p4-pattern', s: M, y, t: 'Mathematics · Patterns', title: 'Number patterns: the next numbers', sc: 'school', f: 'nth number = first + (n − 1) × step', sum: 'In a counting pattern we add the same step each time.',
    words: 'Start, then keep adding the same jump.', an: 'Counting fingers in groups of 5: 5, 10, 15, 20… The 6th number is 5 + 5 × 5 = 30.',
    how: ['Find the first number.', 'Find the step between numbers.', 'Add the step (n − 1) times.'],
    p: [['a', 'First number', 0, 100, 1, 5, ''], ['d', 'Step', 1, 50, 1, 5, ''], ['n', 'Position n', 1, 50, 1, 6, '']], r: ['nth number', ''], c: (p) => p.a + (p.n - 1) * p.d,
    why: 'Counting in groups, seat numbers, saving the same amount every week.', ex: [['School', 'Counting in fives', 'First 5, step 5, 6th number.', { a: 5, d: 5, n: 6 }], ['Market', 'Saving 200 RWF a week', 'Start 200, step 200, week 10.', { a: 200, d: 200, n: 10 }], ['Room', 'House numbers on one side', '1, 3, 5… 12th house.', { a: 1, d: 2, n: 12 }]] });
  G({ id: 'p4-triangle-angles', s: M, y, t: 'Mathematics · Angles', title: 'The three angles of a triangle', sc: 'school', f: 'third angle = 180° − first angle − second angle', sum: 'The three angles inside any triangle always add up to 180°.',
    words: 'All three corners together make a straight line: 180°.', an: 'Tear the three corners off a paper triangle and put them side by side: they make a straight line, which is 180°.',
    how: ['Add the two angles you know.', 'Subtract from 180°.'],
    p: [['a', 'First angle', 1, 178, 1, 60, '°'], ['b', 'Second angle', 1, 178, 1, 70, '°']], r: ['Third angle', '°'], c: (p) => 180 - p.a - p.b, ok: (p) => p.a + p.b < 180,
    why: 'Roofs, bridges and bicycle frames use triangles because they are strong.', ex: [['House', 'A roof triangle', '60° and 70°.', { a: 60, b: 70 }], ['School', 'A set square', '90° and 45°.', { a: 90, b: 45 }], ['Out', 'A tent', '50° and 50°.', { a: 50, b: 50 }]] });
  G({ id: 'p4-double-half', s: M, y, t: 'Mathematics · Numbers', title: 'Doubling and halving', sc: 'kitchen', f: 'double = number × 2, half = number ÷ 2', sum: 'Doubling makes twice as many; halving shares into two equal parts.',
    words: 'Double: two times as much. Half: split into two equal parts.', an: 'A recipe for 4 people uses 3 cups of rice. For 8 people, double it: 6 cups. For 2 people, halve it: 1.5 cups.',
    how: ['To double, multiply by 2.', 'To halve, divide by 2.'],
    p: [['n', 'Number', 0, 10000, 1, 3, '']], r: ['Double', ''], c: (p) => p.n * 2, more: (p) => [['Half', p.n / 2, '']],
    why: 'Changing recipes, sharing between two people.', ex: [['Kitchen', 'Cups of rice', '3 cups.', { n: 3 }], ['Market', 'Price of two items', '450 RWF.', { n: 450 }], ['Farm', 'Seeds per row', '48 seeds.', { n: 48 }]] });
  G({ id: 'p4-temp-change', s: M, y, t: 'Mathematics · Measurement', title: 'How much warmer or colder?', sc: 'out', f: 'change = later temperature − earlier temperature', sum: 'The difference between two temperatures shows how much it warmed up or cooled down.', k: 'temperature climate weather',
    words: 'Later temperature minus earlier temperature.', an: 'At 6 am it is 15 °C in Kigali; at 2 pm it is 27 °C. It warmed up by 12 degrees.',
    how: ['Read the earlier temperature.', 'Read the later temperature.', 'Subtract: later − earlier. A minus answer means it got colder.'],
    p: [['a', 'Earlier temperature', -10, 50, 0.5, 15, '°C'], ['b', 'Later temperature', -10, 50, 0.5, 27, '°C']], r: ['Change', '°C'], c: (p) => p.b - p.a,
    why: 'Weather reports, and watching our climate get warmer over the years.', ex: [['Out', 'Morning to afternoon in Kigali', '15 °C to 27 °C.', { a: 15, b: 27 }], ['Out', 'Climate: hottest day then and now', 'Hottest day 29 °C long ago, 31 °C now.', { a: 29, b: 31 }], ['Out', 'Evening in the hills of Musanze', '20 °C to 12 °C.', { a: 20, b: 12 }]] });
  G({ id: 'p4-rain-week', s: M, y, t: 'Mathematics · Data', title: 'Total and average rainfall in a week', sc: 'farm', f: 'average per day = total rain ÷ number of rainy days', sum: 'Adding the rain of each day gives the total; dividing shares it equally over the days.', k: 'rain rainfall climate weather',
    words: 'Add up the rain, then share it over the days.', an: 'A rain gauge collects 6, 0, 12, 3 and 9 mm on five days: 30 mm in total, about 6 mm per day.',
    how: ['Add the rain of all the days.', 'Divide by the number of days.'],
    p: [['t', 'Total rain', 0, 500, 1, 30, 'mm'], ['d', 'Number of days', 1, 31, 1, 5, 'days']], r: ['Average per day', 'mm'], c: (p) => p.t / p.d, abs: 0.01,
    why: 'Farmers use rainfall to decide when to plant. With climate change, rain is less regular, so measuring it matters even more.', ex: [['Farm', 'A school rain gauge', '30 mm over 5 days.', { t: 30, d: 5 }], ['Farm', 'Climate: a very wet week (flood risk)', '140 mm in 7 days.', { t: 140, d: 7 }], ['Farm', 'Climate: a dry spell', '4 mm in 14 days.', { t: 4, d: 14 }]] });
  G({ id: 'p4-multiply-10', s: M, y, t: 'Mathematics · Numbers', title: 'Multiplying by 10, 100 and 1000', sc: 'school', f: 'answer = number × 10, × 100 or × 1000', sum: 'Multiplying by 10 moves every digit one place to the left.',
    words: 'Add one zero for ×10, two for ×100, three for ×1000.', an: '35 coins of 10 RWF = 350 RWF. Each digit moved one place left.',
    how: ['Count the zeros in 10, 100 or 1 000.', 'Move the digits that many places left (add zeros).'],
    p: [['n', 'Number', 0, 999, 1, 35, ''], ['z', 'Number of zeros (1, 2 or 3)', 1, 3, 1, 1, '']], r: ['Answer', ''], c: (p) => p.n * 10 ** p.z,
    why: 'Counting money in notes and big quantities fast.', ex: [['Market', '35 coins of 10 RWF', '', { n: 35, z: 1 }], ['Market', '12 notes of 1 000 RWF', '', { n: 12, z: 3 }], ['Farm', '7 boxes of 100 seeds', '', { n: 7, z: 2 }]] });
  G({ id: 'p4-bar-total', s: M, y, t: 'Mathematics · Data', title: 'Reading a tally: the total', sc: 'school', f: 'total = groups of five × 5 + extra marks', sum: 'Tally marks are drawn in groups of five so they are quick to count.',
    words: 'Count the bundles of five, then the extra marks.', an: '𝍸𝍸𝍸 || means 3 bundles of 5 and 2 extra marks: 17.',
    how: ['Count the bundles of five.', 'Multiply by 5.', 'Add the extra marks.'],
    p: [['g', 'Bundles of five', 0, 40, 1, 3, ''], ['e', 'Extra marks (0–4)', 0, 4, 1, 2, '']], r: ['Total', ''], c: (p) => p.g * 5 + p.e,
    why: 'Counting votes, cars, birds or rainy days.', ex: [['School', 'Votes for class leader', '3 bundles and 2 marks.', { g: 3, e: 2 }], ['Road', 'Cars passing the school', '9 bundles and 4 marks.', { g: 9, e: 4 }], ['Farm', 'Climate: rainy days in a month', '2 bundles and 1 mark.', { g: 2, e: 1 }]] });
  G({ id: 'p4-water-saving', s: M, y, t: 'Mathematics · Money', title: 'Saving a little every week', sc: 'market', f: 'savings = amount each week × number of weeks', sum: 'Saving the same small amount every week grows into a big amount.',
    words: 'Weekly saving times the number of weeks.', an: 'Put 200 RWF in a box every week. After 20 weeks you have 4 000 RWF, enough for a school bag.',
    how: ['Find the amount saved each week.', 'Count the weeks.', 'Multiply.'],
    p: [['a', 'Saved each week', 0, 10000, 50, 200, 'RWF'], ['w', 'Weeks', 0, 104, 1, 20, '']], r: ['Savings', 'RWF'], c: (p) => p.a * p.w,
    why: 'Saving for school things, a bicycle or a goat.', ex: [['Market', 'Saving for a school bag', '200 RWF for 20 weeks.', { a: 200, w: 20 }], ['Market', 'Saving for a bicycle', '1 000 RWF for 52 weeks.', { a: 1000, w: 52 }], ['Farm', 'Saving for a goat', '500 RWF for 40 weeks.', { a: 500, w: 40 }]] });

  /* ---------------- SET: Science and Elementary Technology (26) ---------------- */
  G({ id: 'p4-plant-growth', s: C, y, t: 'SET · Plants', title: 'How fast does my plant grow?', sc: 'farm', f: 'growth per day = (new height − old height) ÷ days', sum: 'Measure a plant twice and divide the growth by the days between to find how fast it grows.',
    words: 'How much taller it got, shared over the days.', an: 'A bean plant was 4 cm on Monday and 18 cm a week later: it grew 14 cm in 7 days, 2 cm every day.',
    how: ['Subtract the old height from the new height.', 'Divide by the number of days.'],
    p: [['h1', 'Old height', 0, 200, 0.5, 4, 'cm'], ['h2', 'New height', 0, 300, 0.5, 18, 'cm'], ['d', 'Days', 1, 60, 1, 7, 'days']], r: ['Growth per day', 'cm/day'], c: (p) => (p.h2 - p.h1) / p.d, abs: 0.01,
    why: 'Farmers and scientists compare seeds, soil and water this way.', ex: [['Farm', 'A bean plant', '4 cm to 18 cm in 7 days.', { h1: 4, h2: 18, d: 7 }], ['Farm', 'Maize seedling', '10 cm to 40 cm in 10 days.', { h1: 10, h2: 40, d: 10 }], ['Farm', 'Climate: tree seedling in a dry season', '20 cm to 23 cm in 30 days.', { h1: 20, h2: 23, d: 30 }]] });
  G({ id: 'p4-germination', s: C, y, t: 'SET · Plants', title: 'How many seeds sprouted? (germination %)', sc: 'farm', f: 'germination % = seeds that sprouted ÷ seeds planted × 100', sum: 'The germination percentage tells how good a batch of seeds is.',
    words: 'Out of every 100 seeds, how many grow.', an: 'Plant 20 beans; 17 come up. That is 17 out of 20, which is 85 out of 100: 85 %.',
    how: ['Count the seeds you planted.', 'Count the ones that sprouted.', 'Divide, then multiply by 100.'],
    p: [['s', 'Seeds that sprouted', 0, 1000, 1, 17, ''], ['n', 'Seeds planted', 1, 1000, 1, 20, '']], r: ['Germination', '%'], c: (p) => (Math.min(p.s, p.n) / p.n) * 100, abs: 0.05,
    why: 'Deciding which seeds to buy and plant.', ex: [['Farm', 'Beans in a school garden', '17 of 20.', { s: 17, n: 20 }], ['Farm', 'Old maize seeds', '30 of 50.', { s: 30, n: 50 }], ['Farm', 'Climate: seeds in very dry soil', '8 of 40.', { s: 8, n: 40 }]] });
  G({ id: 'p4-heartbeat', s: P, y, t: 'SET · Human body', title: 'Heartbeats in one minute', sc: 'sport', f: 'beats per minute = beats counted in 15 seconds × 4', sum: 'Count your pulse for 15 seconds and multiply by 4 to get beats per minute.',
    words: 'Count for a quarter of a minute, then times 4.', an: 'Put two fingers on your wrist. You count 20 beats in 15 seconds, so your heart beats about 80 times a minute.',
    how: ['Find your pulse on your wrist or neck.', 'Count the beats for 15 seconds.', 'Multiply by 4.'],
    p: [['b', 'Beats in 15 seconds', 5, 60, 1, 20, '']], r: ['Beats per minute', 'per min'], c: (p) => p.b * 4,
    why: 'Exercise makes the heart beat faster to bring more oxygen to the muscles.', ex: [['School', 'Resting in class', '20 beats.', { b: 20 }], ['Sport', 'After running', '35 beats.', { b: 35 }], ['Room', 'Before sleeping', '17 beats.', { b: 17 }]] });
  G({ id: 'p4-water-family', s: C, y, t: 'SET · Water', title: 'Water used by a family each day', sc: 'kitchen', f: 'water per day = people × litres per person', sum: 'Multiply the number of people by the water each one uses to see how much a family needs.', k: 'water climate saving',
    words: 'People times the water each person uses.', an: '5 people each using 20 L a day need 100 L: five full jerrycans.',
    how: ['Count the people.', 'Find how many litres one person uses.', 'Multiply.'],
    p: [['n', 'People', 1, 20, 1, 5, ''], ['l', 'Litres per person', 1, 200, 1, 20, 'L']], r: ['Water per day', 'L'], c: (p) => p.n * p.l, more: (p) => [['Jerrycans of 20 L', p.n * p.l / 20, '']],
    why: 'Planning water carrying, tanks and saving water during droughts.', ex: [['Kitchen', 'A family of five', '20 L each.', { n: 5, l: 20 }], ['School', 'A boarding dormitory', '18 pupils, 15 L each.', { n: 18, l: 15 }], ['Kitchen', 'Climate: saving in a drought', '5 people, only 12 L each.', { n: 5, l: 12 }]] });
  G({ id: 'p4-rain-harvest', s: C, y, t: 'SET · Water', title: 'Rainwater collected from a roof', sc: 'out', f: 'litres = roof area (m²) × rain (mm)', sum: 'Each millimetre of rain falling on 1 m² of roof gives 1 litre of water.', k: 'rain water harvesting climate',
    words: 'Roof size times rain depth gives litres.', an: 'A small roof of 30 m² in a 10 mm shower collects 30 × 10 = 300 L: fifteen jerrycans of free water.',
    how: ['Find the roof area in m².', 'Read the rain in mm.', 'Multiply: the answer is in litres.'],
    p: [['a', 'Roof area', 1, 500, 1, 30, 'm²'], ['r', 'Rain', 0, 200, 1, 10, 'mm']], r: ['Water collected', 'L'], c: (p) => p.a * p.r, more: (p) => [['Jerrycans of 20 L', (p.a * p.r) / 20, '']],
    why: 'Rainwater tanks help families and schools have water in the dry season, a smart way to adapt to climate change.', ex: [['House', 'Climate: a house roof in a shower', '30 m², 10 mm.', { a: 30, r: 10 }], ['School', 'Climate: a school roof in heavy rain', '200 m², 25 mm.', { a: 200, r: 25 }], ['Farm', 'A small kitchen roof', '12 m², 5 mm.', { a: 12, r: 5 }]] });
  G({ id: 'p4-dripping-tap', s: C, y, t: 'SET · Water', title: 'Water lost by a dripping tap', sc: 'kitchen', f: 'litres lost = drops per minute × minutes × 0.05 mL ÷ 1000', sum: 'Small drops add up: a dripping tap can waste many litres every day.', k: 'water saving climate',
    words: 'Count the drops, multiply by time and drop size.', an: 'A tap dripping 30 times a minute all day wastes about 2 litres: a whole bottle of drinking water.',
    how: ['Count the drops in one minute.', 'Multiply by the minutes (1 day = 1 440 minutes).', 'Multiply by 0.05 mL per drop and divide by 1 000 to get litres.'],
    p: [['d', 'Drops per minute', 1, 200, 1, 30, ''], ['m', 'Minutes', 1, 43200, 60, 1440, 'min']], r: ['Water lost', 'L'], c: (p) => (p.d * p.m * 0.05) / 1000, abs: 0.01,
    why: 'Fixing taps saves water, money and energy for pumping, which also helps the climate.', ex: [['Kitchen', 'A dripping tap for one day', '30 drops a minute.', { d: 30, m: 1440 }], ['School', 'School tap for a month', '60 drops a minute, 43 200 min.', { d: 60, m: 43200 }], ['Kitchen', 'A slow drip overnight', '10 drops, 600 min.', { d: 10, m: 600 }]] });
  G({ id: 'p4-trees-co2', s: C, y, t: 'SET · Environment', title: 'Carbon dioxide taken in by trees', sc: 'farm', f: 'CO₂ taken in = number of trees × kg per tree per year', sum: 'Growing trees take carbon dioxide out of the air and store it in their wood. More trees, less CO₂.', k: 'trees climate carbon environment',
    words: 'Trees times what each tree cleans from the air.', an: 'One young tree takes in about 20 kg of CO₂ a year. A class that plants 30 trees removes 600 kg every year.',
    how: ['Count the trees.', 'Multiply by the kilograms one tree takes in per year (about 20 kg).'],
    p: [['n', 'Number of trees', 1, 10000, 1, 30, ''], ['k', 'CO₂ per tree per year', 5, 50, 1, 20, 'kg']], r: ['CO₂ taken in per year', 'kg'], c: (p) => p.n * p.k,
    why: 'Planting trees (like on Umuganda days) is one of the simplest ways to fight climate change.', ex: [['Farm', 'Climate: a class plants trees', '30 trees.', { n: 30, k: 20 }], ['School', 'Climate: a whole school', '500 trees.', { n: 500, k: 20 }], ['Farm', 'Climate: a family plot', '8 trees.', { n: 8, k: 20 }]] });
  G({ id: 'p4-bulb-energy', s: P, y, t: 'SET · Energy', title: 'Energy saved by switching off a bulb', sc: 'night', f: 'energy saved (Wh) = power (W) × hours switched off', sum: 'A bulb uses energy every hour it is on. Switching it off saves energy and money.', k: 'energy electricity saving climate',
    words: 'Power of the bulb times the hours it is off.', an: 'A 10 W bulb left on for 8 extra hours uses 80 Wh. Switch it off and you save that energy.',
    how: ['Read the power on the bulb (W).', 'Count the hours it would be on for nothing.', 'Multiply: the answer is in watt-hours (Wh).'],
    p: [['w', 'Power of the bulb', 1, 200, 1, 10, 'W'], ['h', 'Hours switched off', 0, 24, 0.5, 8, 'h']], r: ['Energy saved', 'Wh'], c: (p) => p.w * p.h,
    why: 'Saving electricity lowers bills and means less fuel burned in power stations, which helps the climate.', ex: [['Night', 'Climate: a bulb left on all night', '10 W, 8 h.', { w: 10, h: 8 }], ['School', 'Climate: classroom lights at lunchtime', '6 bulbs of 20 W = 120 W, 1 h.', { w: 120, h: 1 }], ['Room', 'Old bulb versus new bulb', '60 W, 5 h.', { w: 60, h: 5 }]] });
  G({ id: 'p4-walk-speed', s: P, y, t: 'SET · Movement', title: 'How fast do I walk?', sc: 'road', f: 'speed = distance ÷ time', sum: 'Speed tells how far you go in each unit of time.',
    words: 'How far, shared by how long.', an: 'You walk 100 m to the shop in 50 seconds: every second you move 2 m.',
    how: ['Measure the distance.', 'Time the walk.', 'Divide distance by time.'],
    p: [['d', 'Distance', 1, 5000, 1, 100, 'm'], ['t', 'Time', 1, 3600, 1, 50, 's']], r: ['Speed', 'm/s'], c: (p) => p.d / p.t, abs: 0.01,
    why: 'Comparing walking, running and cycling, and planning journeys.', ex: [['Road', 'Walking to the shop', '100 m in 50 s.', { d: 100, t: 50 }], ['Sport', 'Running a race', '100 m in 16 s.', { d: 100, t: 16 }], ['Road', 'Walking to school', '1 500 m in 1 200 s.', { d: 1500, t: 1200 }]] });
  G({ id: 'p4-lever-balance', s: P, y, t: 'SET · Simple machines', title: 'Balancing a seesaw', sc: 'sport', f: 'weight × distance (left) = weight × distance (right)', sum: 'A seesaw balances when each side’s weight times its distance from the middle is the same.',
    words: 'A heavy person sits close, a light person sits far.', an: 'Dad (60 kg) sits 1 m from the middle; you (30 kg) must sit 2 m from the middle to balance him.',
    how: ['Multiply the first weight by its distance.', 'Divide by the second weight.', 'That is where the second person must sit.'],
    p: [['w1', 'Heavy person', 10, 120, 1, 60, 'kg'], ['d1', 'Their distance', 0.1, 3, 0.1, 1, 'm'], ['w2', 'Light person', 10, 120, 1, 30, 'kg']], r: ['Distance for the light person', 'm'], c: (p) => (p.w1 * p.d1) / p.w2, abs: 0.01,
    why: 'Seesaws, scales, wheelbarrows and hoes all use this rule.', ex: [['Sport', 'Dad and child', '60 kg at 1 m, child 30 kg.', { w1: 60, d1: 1, w2: 30 }], ['Sport', 'Two friends', '40 kg at 1.5 m, friend 30 kg.', { w1: 40, d1: 1.5, w2: 30 }], ['Market', 'Old balance scale', '5 kg at 0.2 m, weight 1 kg.', { w1: 5, d1: 0.2, w2: 1 }]] });
  G({ id: 'p4-water-mass', s: C, y, t: 'SET · Matter', title: 'How heavy is water?', sc: 'kitchen', f: 'mass (kg) = volume (L) × 1', sum: 'One litre of water has a mass of about 1 kilogram.',
    words: 'Every litre of water weighs about 1 kg.', an: 'A full 20 L jerrycan is about 20 kg: that is why it is so heavy to carry!',
    how: ['Find the volume in litres.', 'The mass in kilograms is the same number.'],
    p: [['v', 'Volume of water', 0, 200, 0.5, 20, 'L']], r: ['Mass', 'kg'], c: (p) => p.v,
    why: 'Planning how much water a person, bicycle or roof tank can carry.', ex: [['Kitchen', 'A jerrycan', '20 L.', { v: 20 }], ['School', 'A water bottle', '0.5 L.', { v: 0.5 }], ['House', 'A rain tank', '100 L.', { v: 100 }]] });
  G({ id: 'p4-recycle', s: C, y, t: 'SET · Environment', title: 'How much of our waste is recycled?', sc: 'school', f: 'recycled % = recycled waste ÷ all waste × 100', sum: 'This percentage shows how much rubbish is reused instead of thrown away.', k: 'waste recycling environment climate',
    words: 'Out of every 100 kg of rubbish, how much is reused.', an: 'A school collects 50 kg of rubbish; 20 kg are bottles and paper sent for recycling. 20 of 50 is 40 %.',
    how: ['Weigh all the waste.', 'Weigh the part that is recycled.', 'Divide, then multiply by 100.'],
    p: [['r', 'Recycled waste', 0, 1000, 1, 20, 'kg'], ['t', 'All waste', 1, 1000, 1, 50, 'kg']], r: ['Recycled', '%'], c: (p) => (Math.min(p.r, p.t) / p.t) * 100, abs: 0.05,
    why: 'Less rubbish burned or buried means cleaner air and less greenhouse gas.', ex: [['School', 'Climate: school rubbish', '20 kg of 50 kg.', { r: 20, t: 50 }], ['Market', 'Market waste for compost', '300 kg of 400 kg.', { r: 300, t: 400 }], ['Kitchen', 'A family’s week', '2 kg of 10 kg.', { r: 2, t: 10 }]] });
  G({ id: 'p4-shadow', s: P, y, t: 'SET · Light', title: 'Using a shadow to find a height', sc: 'out', f: 'height of tree = tree shadow × stick height ÷ stick shadow', sum: 'At the same moment, tall things have long shadows in the same proportion as their height.',
    words: 'Compare with a stick: same sun, same proportion.', an: 'A 1 m stick has a 2 m shadow. A tree’s shadow is 12 m, so the tree is 6 m tall.',
    how: ['Measure a stick and its shadow.', 'Measure the tree’s shadow.', 'Height = tree shadow × stick height ÷ stick shadow.'],
    p: [['ts', 'Tree shadow', 0.5, 60, 0.5, 12, 'm'], ['sh', 'Stick height', 0.2, 3, 0.1, 1, 'm'], ['ss', 'Stick shadow', 0.1, 10, 0.1, 2, 'm']], r: ['Tree height', 'm'], c: (p) => (p.ts * p.sh) / p.ss, abs: 0.01,
    why: 'Measuring tall trees, poles and buildings without climbing.', ex: [['Out', 'A eucalyptus tree', 'Shadow 12 m; stick 1 m with 2 m shadow.', { ts: 12, sh: 1, ss: 2 }], ['School', 'The flag pole', 'Shadow 5 m; stick 1 m with 1 m shadow.', { ts: 5, sh: 1, ss: 1 }], ['Out', 'A house', 'Shadow 9 m; stick 1.5 m with 3 m shadow.', { ts: 9, sh: 1.5, ss: 3 }]] });
  G({ id: 'p4-evaporation', s: C, y, t: 'SET · Water', title: 'Water lost to evaporation', sc: 'out', f: 'water lost = water at start − water at the end', sum: 'Heat from the sun turns water into vapour. Measure what disappears from an open dish.', k: 'evaporation water climate heat',
    words: 'What you started with minus what is left.', an: 'Leave 500 mL of water in the sun. After a day only 380 mL remain: 120 mL went into the air as vapour.',
    how: ['Measure the water at the start.', 'Measure it again later.', 'Subtract.'],
    p: [['a', 'Water at start', 0, 5000, 10, 500, 'mL'], ['b', 'Water at the end', 0, 5000, 10, 380, 'mL']], r: ['Water lost', 'mL'], c: (p) => p.a - p.b, ok: (p) => p.a >= p.b,
    why: 'Hotter days dry out soil and ponds faster; that is one way climate change affects farms.', ex: [['Out', 'A dish in the sun', '500 mL to 380 mL.', { a: 500, b: 380 }], ['Room', 'A dish in the shade', '500 mL to 470 mL.', { a: 500, b: 470 }], ['Farm', 'Climate: a pond on a very hot day', '5 000 mL to 4 300 mL.', { a: 5000, b: 4300 }]] });
  G({ id: 'p4-food-energy', s: C, y, t: 'SET · Food', title: 'Energy in food', sc: 'kitchen', f: 'energy (kcal) = grams of food × kcal per gram', sum: 'Food gives our body energy. Each kind of food gives a different amount per gram.',
    words: 'How much food times the energy in each gram.', an: '100 g of rice gives about 130 kcal; a 300 g plate gives about 390 kcal of energy to play and learn.',
    how: ['Weigh the food in grams.', 'Find the energy per gram (on the packet or a table).', 'Multiply.'],
    p: [['g', 'Food', 0, 2000, 10, 300, 'g'], ['k', 'Energy per gram', 0.1, 9, 0.1, 1.3, 'kcal/g']], r: ['Energy', 'kcal'], c: (p) => p.g * p.k,
    why: 'A balanced diet gives children enough energy to grow.', ex: [['Kitchen', 'A plate of rice', '300 g at 1.3 kcal/g.', { g: 300, k: 1.3 }], ['Kitchen', 'Beans', '200 g at 1.3 kcal/g.', { g: 200, k: 1.3 }], ['School', 'A banana', '120 g at 0.9 kcal/g.', { g: 120, k: 0.9 }]] });
  G({ id: 'p4-milk-cups', s: C, y, t: 'SET · Food', title: 'Cups of milk for the class', sc: 'school', f: 'cups = litres of milk × 1000 ÷ cup size (mL)', sum: 'Divide the milk by the size of one cup to see how many children get a cup.',
    words: 'All the milk shared into cups of the same size.', an: '10 L of milk is 10 000 mL. With 250 mL cups, that is 40 cups: one for each child in a class of 40.',
    how: ['Change litres to millilitres (× 1 000).', 'Divide by the size of one cup.'],
    p: [['l', 'Milk', 0.5, 100, 0.5, 10, 'L'], ['c', 'Cup size', 100, 500, 50, 250, 'mL']], r: ['Cups', ''], c: (p) => (p.l * 1000) / p.c, abs: 0.01,
    why: 'School milk programmes plan how much milk each school needs.', ex: [['School', 'Milk for one class', '10 L, 250 mL cups.', { l: 10, c: 250 }], ['School', 'Whole school', '80 L, 200 mL cups.', { l: 80, c: 200 }], ['Kitchen', 'A family breakfast', '1.5 L, 300 mL cups.', { l: 1.5, c: 300 }]] });
  G({ id: 'p4-solar-hours', s: P, y, t: 'SET · Energy', title: 'Energy from a small solar panel', sc: 'out', f: 'energy (Wh) = panel power (W) × hours of sunshine', sum: 'A solar panel turns sunlight into electricity. More sun hours, more energy.', k: 'solar energy climate renewable',
    words: 'Panel power times hours of sunshine.', an: 'A 20 W panel in 5 hours of good sun makes 100 Wh: enough for a 5 W lamp for 20 hours.',
    how: ['Read the power of the panel (W).', 'Count the hours of strong sunshine.', 'Multiply.'],
    p: [['w', 'Panel power', 1, 500, 1, 20, 'W'], ['h', 'Sunshine hours', 0, 12, 0.5, 5, 'h']], r: ['Energy', 'Wh'], c: (p) => p.w * p.h, more: (p) => [['Hours of a 5 W lamp', (p.w * p.h) / 5, 'h']],
    why: 'Solar power is clean energy: no smoke and no greenhouse gases.', ex: [['Out', 'Climate: a solar lamp kit', '20 W, 5 h.', { w: 20, h: 5 }], ['School', 'Climate: a school solar panel', '300 W, 6 h.', { w: 300, h: 6 }], ['Out', 'A cloudy rainy-season day', '20 W, 2 h.', { w: 20, h: 2 }]] });
  G({ id: 'p4-breathing', s: P, y, t: 'SET · Human body', title: 'Breaths in one minute', sc: 'sport', f: 'breaths per minute = breaths in 30 seconds × 2', sum: 'Counting breaths for half a minute and doubling gives the breathing rate.',
    words: 'Count for half a minute, then times 2.', an: 'Watch your chest rise: 9 breaths in 30 seconds means 18 breaths a minute.',
    how: ['Sit still and count breaths for 30 seconds.', 'Multiply by 2.'],
    p: [['b', 'Breaths in 30 seconds', 3, 40, 1, 9, '']], r: ['Breaths per minute', 'per min'], c: (p) => p.b * 2,
    why: 'Breathing faster after exercise brings more oxygen to the body.', ex: [['School', 'Sitting in class', '9 breaths.', { b: 9 }], ['Sport', 'After skipping rope', '20 breaths.', { b: 20 }], ['Room', 'Sleeping', '7 breaths.', { b: 7 }]] });
  G({ id: 'p4-compost', s: C, y, t: 'SET · Soil', title: 'Compost from kitchen waste', sc: 'farm', f: 'compost (kg) = kitchen waste (kg) × 0.4', sum: 'Rotting food peels turn into compost, a natural fertiliser. About 4 kg of compost comes from every 10 kg of waste.', k: 'compost soil waste climate',
    words: 'Waste shrinks to about 4 tenths when it becomes compost.', an: 'Banana and potato peels from a week (10 kg) become about 4 kg of rich compost for the garden.',
    how: ['Weigh the kitchen waste.', 'Multiply by 0.4.'],
    p: [['w', 'Kitchen waste', 0, 1000, 0.5, 10, 'kg']], r: ['Compost made', 'kg'], c: (p) => p.w * 0.4,
    why: 'Composting returns goodness to the soil and stops waste from making methane at dumps, which is good for the climate.', ex: [['Farm', 'A family’s week', '10 kg.', { w: 10 }], ['School', 'Climate: school kitchen for a month', '200 kg.', { w: 200 }], ['Market', 'Climate: market leftovers', '500 kg.', { w: 500 }]] });
  G({ id: 'p4-magnet-clips', s: P, y, t: 'SET · Magnets', title: 'Strength of magnets: clips held', sc: 'school', f: 'clips held by many magnets = clips held by one × number of magnets', sum: 'Stacking magnets makes them stronger: they can hold more paper clips.',
    words: 'One magnet’s clips times the number of magnets (roughly).', an: 'One fridge magnet holds 4 clips. Stack 3 together and they hold about 12.',
    how: ['Test how many clips one magnet holds.', 'Multiply by the number of magnets stacked.'],
    p: [['c', 'Clips held by one magnet', 1, 50, 1, 4, ''], ['n', 'Magnets stacked', 1, 10, 1, 3, '']], r: ['Clips held', ''], c: (p) => p.c * p.n,
    why: 'Magnets are used in doors, speakers, motors and bicycle lights.', ex: [['School', 'Fridge magnets', '4 clips each, 3 magnets.', { c: 4, n: 3 }], ['School', 'Small round magnets', '2 clips each, 5 magnets.', { c: 2, n: 5 }], ['Room', 'A strong magnet', '20 clips, 1 magnet.', { c: 20, n: 1 }]] });
  G({ id: 'p4-sound-echo', s: P, y, t: 'SET · Sound', title: 'Sound travelling far away', sc: 'out', f: 'distance = 340 m/s × time', sum: 'Sound travels about 340 metres every second in air.',
    words: 'Every second, sound goes about 340 m.', an: 'You see lightning and hear thunder 3 seconds later: the storm is about 1 000 m (1 km) away.',
    how: ['Count the seconds between the flash and the sound.', 'Multiply by 340.'],
    p: [['t', 'Seconds', 0, 30, 0.5, 3, 's']], r: ['Distance', 'm'], c: (p) => 340 * p.t,
    why: 'Knowing how far away a thunderstorm is keeps you safe: go indoors if it is close.', ex: [['Out', 'Thunder after lightning', '3 seconds.', { t: 3 }], ['Out', 'A far storm', '10 seconds.', { t: 10 }], ['Sport', 'A drum across the field', '0.5 seconds.', { t: 0.5 }]] });
  G({ id: 'p4-cookstove', s: C, y, t: 'SET · Energy', title: 'Firewood saved by an improved stove', sc: 'kitchen', f: 'wood saved per week = wood per day × % saved ÷ 100 × 7', sum: 'An improved cookstove burns less wood to cook the same meal.', k: 'firewood stove energy climate trees',
    words: 'Daily wood times the share saved, for 7 days.', an: 'A family burns 10 kg of wood a day. A new stove saves half: 5 kg a day, 35 kg every week. Fewer trees are cut!',
    how: ['Find the wood used each day.', 'Multiply by the percentage saved and divide by 100.', 'Multiply by 7 days.'],
    p: [['w', 'Wood per day', 1, 50, 0.5, 10, 'kg'], ['s', 'Saved by the new stove', 0, 90, 5, 50, '%']], r: ['Wood saved per week', 'kg'], c: (p) => (p.w * p.s / 100) * 7,
    why: 'Saving firewood protects forests and means less smoke in the kitchen and less CO₂.', ex: [['Kitchen', 'Climate: a family stove', '10 kg a day, 50 % saved.', { w: 10, s: 50 }], ['School', 'Climate: a school kitchen', '40 kg a day, 60 % saved.', { w: 40, s: 60 }], ['Kitchen', 'A small family', '6 kg a day, 40 % saved.', { w: 6, s: 40 }]] });
  G({ id: 'p4-weather-days', s: C, y, t: 'SET · Weather', title: 'What share of days were rainy?', sc: 'farm', f: 'rainy days % = rainy days ÷ days in the month × 100', sum: 'Keeping a weather diary shows how often it rains, and how it changes from year to year.', k: 'weather rain climate',
    words: 'Rainy days out of all the days, as a percentage.', an: 'In March it rained on 18 of 31 days: 18 ÷ 31 × 100 ≈ 58 %. More than half the days!',
    how: ['Count the rainy days in your diary.', 'Divide by the number of days in the month.', 'Multiply by 100.'],
    p: [['r', 'Rainy days', 0, 31, 1, 18, 'days'], ['d', 'Days in the month', 28, 31, 1, 31, 'days']], r: ['Rainy days', '%'], c: (p) => (Math.min(p.r, p.d) / p.d) * 100, abs: 0.05,
    why: 'Comparing diaries over years shows how our climate is changing.', ex: [['Farm', 'March weather diary', '18 of 31 days.', { r: 18, d: 31 }], ['Farm', 'Climate: a dry July', '1 of 31 days.', { r: 1, d: 31 }], ['Farm', 'Climate: a very wet April', '25 of 30 days.', { r: 25, d: 30 }]] });
  G({ id: 'p4-bicycle-load', s: P, y, t: 'SET · Movement', title: 'Trips needed to carry a load', sc: 'road', f: 'trips = total load ÷ load per trip (round up)', sum: 'If one trip cannot carry everything, divide and round up to find how many trips are needed.',
    words: 'Total load shared by what one trip can carry, rounded up.', an: 'A bicycle carries 50 kg. To bring 180 kg of potatoes to market you need 4 trips (3 is not enough).',
    how: ['Divide the total load by the load per trip.', 'If there is any remainder, add one more trip.'],
    p: [['t', 'Total load', 1, 2000, 1, 180, 'kg'], ['c', 'Load per trip', 1, 500, 1, 50, 'kg']], r: ['Trips needed', ''], c: (p) => Math.ceil(p.t / p.c),
    why: 'Planning transport for harvests and water.', ex: [['Road', 'Potatoes by bicycle', '180 kg, 50 kg a trip.', { t: 180, c: 50 }], ['Road', 'Water by jerrycan', '100 L, 20 L a trip.', { t: 100, c: 20 }], ['Farm', 'Maize by truck', '1 500 kg, 400 kg a trip.', { t: 1500, c: 400 }]] });
  G({ id: 'p4-thermometer', s: P, y, t: 'SET · Heat', title: 'Body temperature: fever or not?', sc: 'clinic', f: 'difference = your temperature − 37 °C', sum: 'Normal body temperature is about 37 °C. More than about 38 °C is a fever.',
    words: 'How far above or below 37 °C you are.', an: 'A thermometer reads 38.5 °C: that is 1.5 °C above normal, a fever. Tell an adult and drink water.',
    how: ['Read the thermometer.', 'Subtract 37.', 'Above about 1 °C more means fever.'],
    p: [['t', 'Your temperature', 34, 42, 0.1, 38.5, '°C']], r: ['Difference from normal', '°C'], c: (p) => p.t - 37, abs: 0.01, more: (p) => [['Fever?', p.t >= 38 ? 'yes — see a nurse' : 'no', '']],
    why: 'Checking for fever helps catch malaria and other illnesses early.', ex: [['Clinic', 'A child with a fever', '38.5 °C.', { t: 38.5 }], ['School', 'A healthy pupil', '36.8 °C.', { t: 36.8 }], ['Clinic', 'A high fever', '39.6 °C.', { t: 39.6 }]] });
})();
