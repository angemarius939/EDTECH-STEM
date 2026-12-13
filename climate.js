/* CHP climate examples: real-life climate-change situations added to existing formulas,
   and CHP.isClimate(m) for the 🌍 Climate filter on the home page. Numbers are rounded, illustrative values. */
(function () {
  'use strict';
  const U = CHP.util;
  const strip = (s) => String(s || '').replace(/<sup>([^<]*)<\/sup>/g, (m, x) => CHP.util.supText(x)).replace(/<[^>]+>/g, '');

  /* add one example to any formula, computing the answer from the formula itself */
  CHP.addExample = function (id, place, title, text, preset, climate = true) {
    const m = CHP.modules.find((x) => x.id === id), L = CHP.LEARN && CHP.LEARN[id];
    if (!m || !L) return false;
    const p = {}; m.params.forEach((q) => (p[q.id] = q.value));
    for (const k of Object.keys(preset)) { const q = m.params.find((x) => x.id === k); if (!q) return false; p[k] = Math.min(q.max, Math.max(q.min, preset[k])); }
    let out; try { out = m.live(Object.assign({}, p), {}); } catch (e) { return false; }
    const rr = out.results.find((x) => CHP.num ? CHP.num(x[1]) != null : typeof x[1] === 'number'); if (!rr) return false; const r = [rr[0], CHP.num ? CHP.num(rr[1]) : rr[1], rr[2]];
    const given = Object.keys(preset).map((k) => { const q = m.params.find((x) => x.id === k); return [q.label.replace(/\s*\(.*\)$/, ''), U.fmt(p[k], 6) + (q.unit ? ' ' + q.unit : '')]; });
    const steps = (out.steps || []).filter((s) => !String(s).startsWith('!')).map(strip);
    const base = (L.ex || [])[0] || {};
    L.ex = L.ex || [];
    L.ex.push({ place: climate ? '🌍 ' + place : place, title, text, scene: base.scene, given, formula: steps[0] || '', label: r[0], answer: r[1], unit: r[2] || '', steps, preset: p, climate: !!climate });
    return true;
  };

  const C = [
    ['percent-change', 'Out', 'Climate: carbon dioxide in the air', 'Before factories, the air had about 280 parts per million (ppm) of CO₂. Today it has about 420 ppm.', { o: 280, n: 420 }],
    ['temp-change', 'Out', 'Climate: the world is getting warmer', 'The average temperature of the Earth was about 14 °C a century and a half ago; now it is about 15.2 °C.', { T1: 14, T2: 15.2 }],
    ['electricity-cost', 'Room', 'Climate: swapping an old bulb for an LED', 'A 9 W LED gives as much light as an old 60 W bulb. Lit 6 hours a day at 200 RWF per kWh.', { P: 9, h: 6, c: 200 }],
    ['electricity-cost', 'Room', 'Climate: the old 60 W bulb, for comparison', 'The same 6 hours a day with the old bulb.', { P: 60, h: 6, c: 200 }],
    ['solar-charge', 'Out', 'Climate: charging a solar home battery', 'A 500 Wh battery charged by a 100 W panel: clean energy with no smoke.', { E: 500, P: 100 }],
    ['rain-harvest', 'Out', 'Climate: storing a stormy month’s rain', 'A school roof of 150 m² in a month with 120 mm of rain — water saved for the dry season.', { A: 150, r: 120 }],
    ['fuel-saving', 'Kitchen', 'Climate: an improved cookstove', 'A family used 20 kg of charcoal a week; with an improved stove they use 8 kg. Fewer trees are cut.', { a: 20, b: 8 }],
    ['water-use', 'Kitchen', 'Climate: saving water in a drought', '6 people cut their use to 15 L a day each for a month while the rains are late.', { n: 6, L: 15, d: 30 }],
    ['logistic-growth', 'Farm', 'Climate: trees growing back on a bare hill', 'A hill can hold about 5 000 trees. 100 seedlings are planted and grow back over 10 years.', { K: 5000, N0: 100, r: 0.5, t: 10 }],
    ['power-loss', 'Power', 'Climate: high-voltage lines waste less energy', '1 000 kW sent at 110 kV through a 10 Ω line. Less energy lost means less fuel burned.', { P: 1000, V: 110, R: 10 }],
    ['efficiency', 'Room', 'Climate: an LED lamp', 'Out of 100 J of electricity, an LED gives about 40 J of light.', { i: 100, u: 40 }],
    ['efficiency', 'Room', 'Climate: an old filament bulb', 'Out of 100 J, an old bulb gives only about 5 J of light; the rest is wasted as heat.', { i: 100, u: 5 }],
    ['thermal-expansion', 'Road', 'Climate: a steel bridge in a heatwave', 'A 500 m steel bridge warms by 40 °C on extreme hot days; engineers leave gaps so it can expand.', { al: 12, L0: 500, T: 40 }],
    ['ph', 'Out', 'Climate: acid rain', 'Pollution from burning fuel makes rain more acidic, with hydrogen ions of about 10⁻⁴·² mol/L.', { H: -4.2 }],
    ['gas-density', 'Lab', 'Climate: carbon dioxide (CO₂)', 'CO₂ (Mr 44) is the main greenhouse gas from burning fuel. Is it heavier than air?', { M: 44 }],
    ['gas-density', 'Farm', 'Climate: methane from cows and rubbish dumps', 'Methane (Mr 16) traps heat strongly. Is it lighter than air?', { M: 16 }],
    ['latent-heat', 'Out', 'Climate: melting glacier ice', 'Energy needed to melt 5 kg of ice — glaciers on high mountains like Rwenzori are shrinking as the world warms.', { m: 5, L: 334 }],
    ['carnot', 'Power', 'Climate: why fuel power stations waste heat', 'Steam at 550 °C and cooling water at 30 °C: most energy cannot become electricity.', { Th: 550, Tc: 30 }],
    ['energy', 'Lake', 'Climate: clean energy from a hydropower dam', '80 kg of water falling 50 m through a turbine, with no smoke or CO₂.', { m: 80, h: 50 }],
    ['liquid-pressure', 'House', 'Climate: flood water against a house wall', 'In a flash flood, water 2 m deep presses on a wall.', { h: 2, rho: 1000 }],
    ['decimal-percent', 'Farm', 'Climate: forest cover', 'On a hill, 30 of every 100 hectares are covered with forest.', { a: 30, b: 100 }],
    ['water-mass', 'House', 'Climate: a full rainwater tank', 'A 1 000 L tank stores rain for the dry season. How heavy is the water?', { V: 1000 }],
    ['battery-life', 'Night', 'Climate: a solar lantern instead of a kerosene lamp', 'A 4 000 mAh solar lantern battery powering a 300 mA LED.', { C: 4000, I: 300 }],
    ['simple-interest', 'Market', 'Climate: a loan for a solar home system', '150 000 RWF borrowed at 10 % a year for 2 years to buy solar panels.', { P: 150000, R: 10, T: 2 }],
    ['doubling', 'Lake', 'Climate: algae spreading in a warm lake', 'Warmer water helps algae double every 2 hours. Start with 10 cells, after 12 hours.', { N0: 10, T: 2, t: 12 }],
    ['floating', 'Lake', 'Climate: icebergs melting into the sea', 'Ice (917 kg/m³) floating in sea water (1 025 kg/m³): how much is hidden under water?', { ro: 917, rl: 1025 }],
    ['speed', 'Road', 'Climate: cycling instead of driving', 'Cycling 6 km to work in half an hour produces no exhaust gases.', { d: 6, t: 0.5 }],
    ['ohm', 'Out', 'Climate: a small solar panel powering a fan', 'A 12 V solar battery and a fan with 24 Ω resistance.', { V: 12, R: 24 }],
    ['heater-time', 'Kitchen', 'Climate: boiling only the water you need', 'Boiling 0.5 kg instead of a full 1.7 kg kettle (rise 75 °C, 2 000 W) saves energy.', { m: 0.5, T: 75, P: 2000 }],
    ['compound-interest', 'Market', 'Climate: a green savings group for a biogas tank', '100 000 RWF saved at 8 % a year for 5 years, compounded yearly.', { P: 100000, r: 8, n: 1, t: 5 }],
  ];
  CHP.CLIMATE_ADDED = C.filter(([id, pl, ti, tx, pr]) => CHP.addExample(id, pl, ti, tx, pr)).length;


  /* more everyday Rwandan examples (not climate) */
  const LOCAL = [
    ['p4-fraction-of', 'Farm', 'Sharing cassava roots', 'A farmer digs 24 cassava roots and gives ¾ of them to the cooperative.', { a: 24, top: 3, bot: 4 }],
    ['p4-count-squares', 'Farm', 'Cassava cuttings in a field', 'Cassava cuttings planted in 15 rows of 20.', { r: 15, c: 20 }],
    ['p5-crop-yield', 'Farm', 'Cassava harvest', 'A quarter-hectare of cassava gives about 10 000 kg per hectare.', { a: 0.25, y: 10000 }],
    ['p4-profit', 'Market', 'Selling cassava flour', 'A bag of cassava flour bought for 9 000 RWF is sold for 11 500 RWF.', { s: 11500, b: 9000 }],
    ['percent-of', 'Market', 'Mobile money fee', 'Sending 20 000 RWF by mobile money with a 1 % fee.', { r: 1, N: 20000 }],
    ['p5-percent-of', 'Phone', 'Mobile money savings interest', 'A mobile money savings account pays 7 % a year on 50 000 RWF.', { pc: 7, a: 50000 }],
    ['p4-money-change', 'Phone', 'Paying the market by mobile money', 'Mama pays 5 000 RWF by mobile money for vegetables costing 3 650 RWF; the seller sends the change back.', { paid: 5000, price: 3650 }],
    ['p5-unit-price', 'Market', 'Coffee beans at the cooperative', 'A 25 kg sack of coffee cherries for 15 000 RWF: what is the price per kg?', { pr: 15000, n: 25 }],
  ];
  CHP.LOCAL_ADDED = LOCAL.filter(([id, pl, ti, tx, pr]) => CHP.addExample(id, pl, ti, tx, pr, false)).length;

  CHP.isClimate = function (m) {
    if (/climate/i.test(m.keywords || '')) return true;
    const L = CHP.LEARN && CHP.LEARN[m.id]; return !!(L && (L.ex || []).some((e) => e.climate || /climate/i.test(e.title || '')));
  };
})();
