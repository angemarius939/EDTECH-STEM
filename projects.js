/* CHP Real-life projects for the Chemistry and Physics labs.
   Plan → make it live → see what you made (results, score, tips) → save to "My projects" → download a report. */
(function () {
  'use strict';
  const U = CHP.util, K = CHP.toon, f = U.fmt, INK = '#1f2937';
  const clamp = U.clamp, lerp = U.lerp;
  const stars = (s) => '★★★★★'.slice(0, Math.round(s / 20)) + '☆☆☆☆☆'.slice(0, 5 - Math.round(s / 20));
  const near = (x, lo, hi, soft) => (x >= lo && x <= hi ? 100 : Math.max(0, 100 - (Math.min(Math.abs(x - lo), Math.abs(x - hi)) / soft) * 100));

  const P = [
    /* ===================== CHEMISTRY ===================== */
    { id: 'cabbage', lab: 'chem', icon: '🟣', title: 'Red cabbage pH indicator', level: 'P6–S3',
      goal: 'Make your own acid–base indicator from red cabbage and use it to test liquids at home.',
      real: 'Farmers, cooks and health workers need to know if things are acidic or alkaline. A cheap home-made indicator shows it by colour, with no expensive kit.',
      materials: ['Red cabbage leaves', 'Hot water', 'A pot and a strainer', 'Clear cups', 'Lemon, vinegar, soap, baking soda'],
      controls: [['g', 'Cabbage leaves', 20, 300, 10, 100, 'g'], ['w', 'Water', 100, 1000, 50, 400, 'mL'], ['t', 'Soaking / boiling time', 1, 30, 1, 10, 'min']],
      compute(p) { const strength = clamp((p.g / p.w) * 4 * (1 - Math.exp(-p.t / 6)), 0, 1.4); const s = near(strength, 0.6, 1.1, 0.6);
        return { stats: [['Indicator strength', strength, ''], ['Volume made', p.w * 0.85, 'mL'], ['Cups you can test', Math.floor((p.w * 0.85) / 20), '']], score: s,
          made: `${f(p.w * 0.85)} mL of purple cabbage indicator. Lemon turns it red, vinegar pink, water stays purple, soap goes green and baking soda turns it blue-green.`,
          verdict: strength < 0.6 ? 'Too weak: the colours are pale. Use more leaves or soak longer.' : strength > 1.1 ? 'Very strong: it works, but you used more cabbage than needed. Add water to make more.' : 'Excellent: clear, strong colours for every test.',
          tips: ['Chop the leaves finely to release more colour.', 'Keep the indicator in a cool place; it lasts about a week.'] }; },
      draw(c, W, H, p, R, k, t) { K.room(c, W, H, { wall: '#faf5ff' });
        const strength = R.stats[0][1], col = U.mix('#e9d5ff', '#6d28d9', clamp(strength, 0, 1));
        K.rr(c, W * 0.12, H * 0.42, W * 0.22, H * 0.34, 10, '#9ca3af', INK, 2); c.fillStyle = U.mix('#e0f2fe', col, k); c.fillRect(W * 0.13, H * 0.5, W * 0.2, H * 0.25);
        for (let i = 0; i < 5; i++) K.circle(c, W * (0.16 + i * 0.035), H * 0.5 - Math.sin(t * 3 + i) * 3 * k, 6, '#7c3aed');
        if (k > 0.2) for (let i = 0; i < 3; i++) K.flame(c, W * (0.18 + i * 0.05), H * 0.8, 0.8, t + i);
        const tests = [['Lemon', '#dc2626'], ['Vinegar', '#ec4899'], ['Water', col], ['Soap', '#16a34a'], ['Baking soda', '#14b8a6']];
        tests.forEach(([n, cc], i) => { const x = W * (0.45 + i * 0.105), show = clamp((k - 0.5) * 2 - i * 0.12, 0, 1); K.rr(c, x, H * 0.5, W * 0.075, H * 0.24, 6, '#ffffff', INK, 1.5); c.fillStyle = U.mix('#e0f2fe', strength < 0.3 ? '#e9d5ff' : cc, show); c.fillRect(x + 2, H * 0.6, W * 0.075 - 4, H * 0.14 - 2); U.text(c, n, x + W * 0.037, H * 0.8, { size: 10, align: 'center' }); }); },
      home: ['Chop 2–3 big red cabbage leaves.', 'Soak in hot (not boiling) water for 10 minutes, then strain.', 'Pour a little purple liquid into clear cups.', 'Add lemon, vinegar, soap or baking soda and watch the colour.'],
      safety: 'Use hot water carefully and ask an adult to help with the stove. Do not drink the test liquids.' },

    { id: 'filter', lab: 'chem', icon: '💧', title: 'Water filter for muddy water', level: 'P6–S2',
      goal: 'Build a layered filter from gravel, sand and charcoal that turns muddy water clear.',
      real: 'Many families collect water from rivers and ponds. Filtering removes mud; boiling or chlorine then kills germs.',
      materials: ['A cut plastic bottle', 'Clean cloth', 'Gravel', 'Fine sand', 'Charcoal (crushed)', 'Muddy water'],
      controls: [['gr', 'Gravel layer', 0, 15, 1, 5, 'cm'], ['sa', 'Sand layer', 0, 20, 1, 8, 'cm'], ['ch', 'Charcoal layer', 0, 10, 1, 3, 'cm']],
      compute(p) { const clear = clamp(100 * (1 - Math.exp(-(p.gr * 0.04 + p.sa * 0.14 + p.ch * 0.22))), 0, 99); const flow = clamp(6 / (1 + p.sa * 0.12 + p.ch * 0.15 + p.gr * 0.02), 0.2, 6);
        const s = clamp(clear * 0.75 + Math.min(flow, 2) * 12.5, 0, 100);
        return { stats: [['Water made clearer by', clear, '%'], ['Flow rate', flow, 'L/h'], ['Litres in a day', flow * 24, 'L']], score: s,
          made: `A ${p.gr + p.sa + p.ch} cm filter that makes water ${f(clear)} % clearer at ${f(flow)} litres per hour.`,
          verdict: clear < 70 ? 'Still cloudy: add more sand and charcoal.' : flow < 0.8 ? 'Very clear but slow: a thinner sand layer would speed it up.' : 'Great filter: clear water at a useful speed.',
          tips: ['Filtered water still has germs: boil it or add chlorine before drinking.', 'Wash the sand layer when the flow gets slow.'] }; },
      draw(c, W, H, p, R, k, t) { K.room(c, W, H, { wall: '#ecfeff' });
        const x = W * 0.3, w = W * 0.16, top = H * 0.12, scale = (H * 0.52) / 35; let y = top + 20;
        K.rr(c, x, top, w, H * 0.62, 8, null, INK, 2.5);
        c.fillStyle = U.mix('#a16207', '#78350f', 0.3); c.fillRect(x + 2, top + 2, w - 4, 18); // muddy water on top
        [['gr', '#9ca3af'], ['sa', '#fcd34d'], ['ch', '#111827']].forEach(([id, cc]) => { const h = p[id] * scale; c.fillStyle = cc; c.fillRect(x + 2, y, w - 4, h); if (h > 12) U.text(c, { gr: 'gravel', sa: 'sand', ch: 'charcoal' }[id], x + w + 8, y + h / 2, { size: 10, align: 'left' }); y += h; });
        const clear = R.stats[0][1] / 100, cup = W * 0.62;
        for (let i = 0; i < 4; i++) { const ph = (t * (0.4 + R.stats[1][1] * 0.15) + i / 4) % 1; if (k > 0.1) U.dot(c, x + w / 2, top + H * 0.62 + ph * H * 0.12, 3, U.mix('#a16207', '#93c5fd', clear)); }
        K.rr(c, cup - W * 0.08, H * 0.6, W * 0.16, H * 0.3, 6, '#ffffff', INK, 2); c.fillStyle = U.mix('#a16207', '#bfdbfe', clear); c.fillRect(cup - W * 0.08 + 2, H * 0.9 - H * 0.25 * k, W * 0.16 - 4, H * 0.25 * k);
        K.rr(c, W * 0.8, H * 0.6, W * 0.12, H * 0.3, 6, '#ffffff', INK, 2); c.fillStyle = '#a16207'; c.fillRect(W * 0.8 + 2, H * 0.68, W * 0.12 - 4, H * 0.22 - 2); U.text(c, 'before', W * 0.86, H * 0.95, { size: 10, align: 'center' }); U.text(c, 'after', cup, H * 0.95, { size: 10, align: 'center' }); },
      home: ['Cut a plastic bottle in half and turn the top upside down into the bottom.', 'Put a cloth in the neck, then charcoal, then sand, then gravel.', 'Pour muddy water in slowly and collect it below.', 'Compare before and after in clear glasses. Boil before drinking.'],
      safety: 'Never drink filtered water without boiling or treating it. Cut bottles carefully.' },

    { id: 'ors', lab: 'chem', icon: '🥤', title: 'Oral rehydration solution (ORS)', level: 'P6–S2',
      goal: 'Mix the right amounts of clean water, sugar and salt to make a life-saving drink for diarrhoea.',
      real: 'ORS saves millions of children each year. The balance of salt and sugar must be right: too much salt is harmful, too little does not work.',
      materials: ['1 litre of clean boiled water (cooled)', 'Sugar', 'Salt', 'A clean container and a teaspoon'],
      controls: [['w', 'Water', 0.5, 2, 0.1, 1, 'L'], ['su', 'Sugar', 0, 12, 0.5, 6, 'level tsp'], ['sa', 'Salt', 0, 2, 0.25, 0.5, 'level tsp']],
      compute(p) { const sug = p.su / p.w, salt = p.sa / p.w; const s = Math.min(near(sug, 5.5, 6.5, 3), near(salt, 0.45, 0.55, 0.4));
        return { stats: [['Sugar per litre', sug, 'tsp'], ['Salt per litre', salt, 'tsp'], ['Glasses (250 mL)', (p.w * 1000) / 250, '']], score: s,
          made: `${f(p.w)} L of ORS with ${f(sug)} teaspoons of sugar and ${f(salt)} teaspoons of salt per litre.`,
          verdict: salt > 0.6 ? 'Too salty — this can be dangerous. Throw it away and mix again.' : salt < 0.4 ? 'Too little salt: it will not replace the salts the body has lost.' : sug < 5 ? 'Too little sugar: the body absorbs salt and water better with the right sugar.' : sug > 7 ? 'Too much sugar: this can make diarrhoea worse.' : 'Correct ORS: 6 level teaspoons of sugar and ½ teaspoon of salt in 1 litre.',
          tips: ['It should taste no saltier than tears.', 'Use ready-made ORS sachets from a health centre when you can, and see a health worker if the child is very weak.'] }; },
      draw(c, W, H, p, R, k, t) { K.room(c, W, H, { wall: '#f0f9ff' });
        const x = W * 0.38, w = W * 0.24, y0 = H * 0.2, h = H * 0.6; K.rr(c, x, y0, w, h, 10, null, INK, 2.5);
        const lvl = (p.w / 2) * h * k; c.fillStyle = U.mix('#e0f2fe', R.score > 80 ? '#bae6fd' : '#fde68a', 0.6); c.fillRect(x + 2, y0 + h - lvl, w - 4, lvl - 2);
        for (let i = 0; i < Math.round(p.su * k); i++) U.dot(c, x + 12 + ((i * 23) % (w - 24)), y0 + h - 6 - ((i * 7) % 20) - Math.sin(t * 2 + i) * 2, 3, '#ffffff');
        for (let i = 0; i < Math.round(p.sa * 4 * k); i++) U.dot(c, x + 16 + ((i * 31) % (w - 30)), y0 + h - 10 - ((i * 5) % 14), 2, '#94a3b8');
        K.person(c, W * 0.2, H * 0.9, 1.1, { shirt: '#0ea5e9', arm: 2.2 + Math.sin(t * 3) * 0.2 });
        K.pill(c, R.score > 80 ? 'Safe ORS ✓' : 'Check the amounts', W * 0.5, H * 0.12, { size: 12, bg: R.score > 80 ? '#dcfce7' : '#fee2e2' }); },
      home: ['Wash your hands and use 1 litre of boiled, cooled water.', 'Add 6 level teaspoons of sugar.', 'Add ½ level teaspoon of salt.', 'Stir until dissolved. Give small sips often. Make fresh every day.'],
      safety: 'Measure carefully — too much salt is dangerous. A sick child should also be seen by a health worker.' },

    { id: 'crystals', lab: 'chem', icon: '💎', title: 'Grow salt crystals', level: 'S1–S3',
      goal: 'Make a saturated salt solution and grow the biggest crystals you can.',
      real: 'Crystallisation is how salt, sugar and many medicines are purified in factories. Rwanda’s salt and sugar industries use the same idea.',
      materials: ['Table salt', 'Hot water', 'A jar', 'String and a pencil', 'A dark, still place'],
      controls: [['s', 'Salt dissolved per 100 mL', 10, 45, 1, 40, 'g'], ['T', 'Water temperature', 20, 90, 5, 70, '°C'], ['d', 'Days left to grow', 1, 14, 1, 7, 'days']],
      compute(p) { const sol = 35.7 + (p.T - 20) * 0.04; const sat = clamp(p.s / sol, 0, 1.3); const grows = sat >= 0.98; const size = grows ? clamp(1.2 * Math.sqrt(p.d) * (0.7 + (p.T - 20) / 120), 0, 8) : 0;
        return { stats: [['Biggest crystal', size, 'mm'], ['Saturation', sat * 100, '%'], ['Undissolved salt', Math.max(0, p.s - sol), 'g']], score: grows ? clamp(size * 14, 10, 100) : 5,
          made: grows ? `Cube-shaped salt crystals up to ${f(size)} mm across after ${p.d} days.` : 'No crystals yet — the solution was not saturated.',
          verdict: !grows ? 'Add more salt until no more dissolves, so the solution is saturated.' : size < 3 ? 'Small crystals: leave them longer, without moving the jar.' : 'Beautiful crystals! Slow cooling and patience made them big.',
          tips: ['Let the hot solution cool slowly.', 'Do not shake the jar; movement makes many tiny crystals instead of a few big ones.'] }; },
      draw(c, W, H, p, R, k, t) { K.room(c, W, H, { wall: '#f8fafc' });
        const x = W * 0.33, w = W * 0.34, y0 = H * 0.25, h = H * 0.58; K.rr(c, x, y0, w, h, 12, null, INK, 2.5); c.fillStyle = 'rgba(186,230,253,.6)'; c.fillRect(x + 2, y0 + h * 0.25, w - 4, h * 0.75 - 2);
        U.line(c, [[x - 20, y0 - 6], [x + w + 20, y0 - 6]], '#a16207', 6); U.line(c, [[W / 2, y0 - 6], [W / 2, y0 + h * 0.85]], INK, 1.5);
        const size = R.stats[0][1] * k, n = Math.round(6 * k);
        for (let i = 0; i < n; i++) { const s2 = 4 + size * 3 * (0.6 + ((i * 37) % 10) / 25), yy = y0 + h * 0.4 + i * 22; c.save(); c.translate(W / 2 + (i % 2 ? 6 : -6), yy); c.rotate(0.3 + i); K.rr(c, -s2 / 2, -s2 / 2, s2, s2, 1, `rgba(255,255,255,${0.7 + Math.sin(t * 2 + i) * 0.2})`, '#64748b', 1); c.restore(); }
        for (let i = 0; i < Math.round(size * 2 * k); i++) { const s2 = 3 + (i % 3) * size; K.rr(c, x + 10 + ((i * 29) % (w - 30)), y0 + h - 8 - s2, s2, s2, 1, '#ffffff', '#94a3b8', 1); }
        U.text(c, 'Day ' + Math.max(1, Math.round(p.d * k)), W * 0.82, H * 0.2, { size: 14, align: 'center', weight: 700 }); },
      home: ['Heat a cup of water (ask an adult).', 'Stir in salt until no more dissolves.', 'Pour the clear solution into a jar and hang a string in it from a pencil.', 'Leave it still for a week and watch the crystals grow.'],
      safety: 'Hot water burns: let an adult pour it. Do not eat the crystals made with dirty string.' },

    { id: 'lime', lab: 'chem', icon: '🌱', title: 'Fix acidic soil with lime', level: 'S2–S4',
      goal: 'Work out how much agricultural lime raises an acidic field to the best pH for beans and maize (6.0–7.0).',
      real: 'Many Rwandan hillside soils are acidic, which lowers harvests. Farmers add agricultural lime (calcium carbonate) to neutralise the acid.',
      materials: ['Soil sample and pH test strips', 'Agricultural lime', 'A measured plot', 'A hoe for mixing'],
      controls: [['ph', 'Starting soil pH', 4, 6.5, 0.1, 4.8, ''], ['A', 'Plot area', 10, 2000, 10, 500, 'm²'], ['L', 'Lime added', 0, 400, 5, 100, 'kg']],
      compute(p) { const dose = (p.L / p.A) * 10000; const newPh = clamp(p.ph + dose / 2000, 0, 8.5); const s = near(newPh, 6, 7, 1);
        const yieldUp = clamp((Math.min(newPh, 7) - p.ph) * 22, 0, 60);
        return { stats: [['New soil pH', newPh, ''], ['Lime per hectare', dose / 1000, 't/ha'], ['Expected harvest increase', newPh > 7.5 ? 0 : yieldUp, '%']], score: s,
          made: `A ${p.A} m² plot limed with ${p.L} kg, raising the soil from pH ${f(p.ph)} to ${f(newPh)}.`,
          verdict: newPh < 6 ? 'Still too acidic: add more lime.' : newPh > 7.2 ? 'Too much lime: the soil is now alkaline and you wasted money.' : 'Just right: beans and maize grow best at this pH.',
          tips: ['Mix lime into the soil a few weeks before planting.', 'Retest the pH each season; acidity slowly returns.'] }; },
      draw(c, W, H, p, R, k, t) { K.bg(c, W, H, { ground: '#92400e' });
        const ph = lerp(p.ph, R.stats[0][1], k); for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) { const x = W * (0.1 + i * 0.09), y = H * (0.72 + r * 0.06), hgt = (10 + (ph - 4) * 9) * (1 + r * 0.1); U.line(c, [[x, y], [x, y - hgt]], '#4d7c0f', 3); K.circle(c, x, y - hgt, 4 + (ph - 4), U.mix('#a3a33a', '#22c55e', clamp((ph - 4.5) / 2.5, 0, 1))); }
        for (let i = 0; i < Math.round(20 * k * Math.min(1, p.L / 100)); i++) U.dot(c, W * (0.1 + ((i * 37) % 80) / 100), H * 0.7 + ((i * 13) % 30) + Math.sin(t + i) * 2, 2.5, '#f5f5f4');
        const gx = W * 0.82; K.rr(c, gx - 12, H * 0.12, 24, H * 0.4, 6, '#ffffff', INK, 1.5); for (let i = 0; i < 9; i++) { c.fillStyle = ['#dc2626', '#ea580c', '#f59e0b', '#eab308', '#84cc16', '#22c55e', '#14b8a6', '#2563eb', '#7c3aed'][i]; c.fillRect(gx - 10, H * 0.12 + 2 + i * ((H * 0.4 - 4) / 9), 20, (H * 0.4 - 4) / 9); }
        const py = H * 0.12 + (1 - (ph - 4) / 4.5) * H * 0.4; U.line(c, [[gx - 22, py], [gx + 22, py]], INK, 3); U.text(c, 'pH ' + f(ph), gx, H * 0.58, { size: 13, align: 'center', weight: 700 }); },
      home: ['Test a soil sample with pH strips or a cabbage indicator.', 'Measure the plot with a tape or by pacing.', 'Spread the calculated lime evenly and dig it in.', 'Plant after 2–4 weeks and compare with an unlimed row.'],
      safety: 'Wear gloves and a mask when spreading lime; keep it out of your eyes.' },

    { id: 'biogas', lab: 'chem', icon: '🔥', title: 'Biogas from cow dung', level: 'S3–S6',
      goal: 'Design a small biogas digester that makes enough methane to cook a family’s meals.',
      real: 'Rwanda’s biogas programme helps families cook with gas made from dung instead of firewood, saving trees and smoke-free kitchens.',
      materials: ['Fresh cow dung', 'Water', 'A sealed drum or digester', 'Pipe to a stove'],
      controls: [['d', 'Dung added per day', 5, 100, 5, 30, 'kg'], ['r', 'Water : dung ratio', 0.5, 3, 0.1, 1, ''], ['T', 'Digester temperature', 15, 40, 1, 25, '°C']],
      compute(p) { const mix = near(p.r, 0.9, 1.1, 1.2) / 100; const temp = clamp((p.T - 12) / 23, 0, 1); const gas = p.d * 0.04 * mix * temp;
        const hours = gas / 0.35; const s = clamp((hours / 3) * 100, 0, 100);
        return { stats: [['Biogas per day', gas, 'm³'], ['Cooking time per day', hours, 'h'], ['Firewood saved per day', gas * 2.5, 'kg']], score: s,
          made: `A digester making ${f(gas)} m³ of biogas a day — about ${f(hours)} hours of cooking.`,
          verdict: mix < 0.7 ? 'Mix dung and water about 1 : 1 for the bacteria to work well.' : temp < 0.5 ? 'Too cold: bury or insulate the digester to keep it warm.' : hours < 2 ? 'Some gas, but not enough for all meals: add more dung each day.' : 'Enough gas to cook all the family’s meals!',
          tips: ['Two cows give about 20–30 kg of dung a day.', 'The leftover slurry is an excellent fertiliser.'] }; },
      draw(c, W, H, p, R, k, t) { K.bg(c, W, H, { ground: '#65a30d' });
        const cx = W * 0.35, cy = H * 0.78; c.fillStyle = '#78350f'; c.beginPath(); c.arc(cx, cy, W * 0.16, Math.PI, 0); c.fill(); c.strokeStyle = INK; c.lineWidth = 2.5; c.stroke();
        const gas = R.stats[0][1]; for (let i = 0; i < 10; i++) { const ph = (t * 0.5 + i / 10) % 1; if (k > 0.2) U.dot(c, cx - W * 0.1 + ((i * 41) % (W * 0.2)), cy - ph * H * 0.15, 3, 'rgba(255,255,255,.7)'); }
        U.line(c, [[cx, cy - W * 0.16], [cx, H * 0.3], [W * 0.72, H * 0.3], [W * 0.72, H * 0.5]], '#64748b', 5);
        K.rr(c, W * 0.66, H * 0.5, W * 0.12, H * 0.08, 4, '#374151', INK, 1.5); const fl = clamp((gas / 1.2) * k, 0, 1); if (fl > 0.05) for (let i = -1; i <= 1; i++) K.flame(c, W * 0.72 + i * 10, H * 0.5, 0.6 + fl, t + i);
        K.person(c, W * 0.86, H * 0.78, 1, { shirt: '#db2777' }); K.rr(c, W * 0.12, H * 0.66, 40, 26, 5, '#fef3c7', INK, 1.5); U.text(c, 'dung', W * 0.12 + 20, H * 0.66 + 13, { size: 10, align: 'center' }); },
      home: ['Visit a home or school with a biogas digester and ask how much dung they add.', 'Make a mini digester: a plastic bottle with dung and water, a balloon on top.', 'Keep it warm in the sun and watch the balloon fill over a week.'],
      safety: 'Biogas burns — never test it near flames indoors. Wash hands after handling dung.' },

    /* ===================== PHYSICS ===================== */
    { id: 'solarheater', lab: 'phys', icon: '☀️', title: 'Solar water heater', level: 'S1–S4',
      goal: 'Design a solar heater that warms water to at least 45 °C for a shower by evening.',
      real: 'Solar water heaters on roofs in Kigali save electricity. The black collector absorbs sunlight; insulation keeps the heat in.',
      materials: ['Black-painted metal sheet or pipes', 'Glass or clear plastic cover', 'Insulated tank', 'Water'],
      controls: [['A', 'Collector area', 0.5, 4, 0.1, 2, 'm²'], ['V', 'Water in tank', 20, 300, 10, 100, 'L'], ['h', 'Sunny hours', 1, 9, 0.5, 6, 'h'], ['ins', 'Insulation (0 none – 1 good)', 0, 1, 0.1, 0.7, '']],
      compute(p) { const E = p.A * 600 * 0.5 * (0.5 + p.ins * 0.5) * p.h * 3600; const dT = E / (p.V * 4200); const Tf = clamp(20 + dT, 20, 95); const s = near(Tf, 45, 70, 25);
        return { stats: [['Final water temperature', Tf, '°C'], ['Energy collected', E / 1e6, 'MJ'], ['Electricity saved', E / 3.6e6, 'kWh']], score: s,
          made: `A ${f(p.A)} m² solar heater that warms ${p.V} L of water to ${f(Tf)} °C.`,
          verdict: Tf < 45 ? 'Not warm enough: use a bigger collector, less water or better insulation.' : Tf > 75 ? 'Very hot — careful! You could heat more water with this collector.' : 'Perfect for a warm shower.',
          tips: ['Paint the collector matt black.', 'Tilt it towards the sun (about 10–15° in Rwanda).'] }; },
      draw(c, W, H, p, R, k, t) { K.bg(c, W, H, {}); K.sun(c, W * 0.85, H * 0.15, 22, t);
        for (let i = 0; i < 5; i++) { const ph = (t * 0.6 + i / 5) % 1; U.line(c, [[W * 0.8 - ph * W * 0.4, H * 0.2 + ph * H * 0.3], [W * 0.78 - ph * W * 0.4, H * 0.23 + ph * H * 0.3]], '#facc15', 3); }
        K.house(c, W * 0.35, H * 0.78, 1.6); c.save(); c.translate(W * 0.28, H * 0.4); c.rotate(-0.3); const cw = 40 + p.A * 22; K.rr(c, -cw / 2, -12, cw, 24, 3, '#111827', '#64748b', 2); for (let i = 1; i < 5; i++) U.line(c, [[-cw / 2 + (i * cw) / 5, -12], [-cw / 2 + (i * cw) / 5, 12]], '#475569', 1); c.restore();
        const T = lerp(20, R.stats[0][1], k); K.rr(c, W * 0.45, H * 0.28, 50, 34, 8, U.mix('#93c5fd', '#ef4444', (T - 20) / 60), INK, 2);
        const tx = W * 0.62; K.rr(c, tx, H * 0.2, 12, H * 0.45, 6, '#ffffff', INK, 1.5); const tf = clamp((T - 0) / 100, 0, 1); K.rr(c, tx + 3, H * 0.2 + H * 0.45 * (1 - tf), 6, H * 0.45 * tf, 3, '#ef4444');
        U.text(c, f(T) + ' °C', tx + 22, H * 0.22, { size: 13, align: 'left', weight: 700 }); },
      home: ['Paint a plastic bottle or tin black (or wrap in black plastic).', 'Fill with water, close it and put it in a sunny place with a clear plastic cover.', 'Measure the temperature every hour with a thermometer.', 'Compare with an unpainted bottle.'],
      safety: 'Water can get very hot — test before touching. Ask an adult before using rooftops.' },

    { id: 'solarhome', lab: 'phys', icon: '💡', title: 'Light a home with solar', level: 'S1–S4',
      goal: 'Choose a solar panel and battery so a home’s LED bulbs stay on all evening.',
      real: 'Off-grid solar home systems light many Rwandan homes. Engineers size the panel to charge the battery and the battery to last the night.',
      materials: ['Solar panel', 'Charge controller', '12 V battery', 'LED bulbs', 'Wires and switches'],
      controls: [['Pw', 'Panel power', 10, 200, 5, 50, 'W'], ['Ah', 'Battery capacity', 5, 100, 5, 20, 'Ah'], ['n', 'LED bulbs (3 W each)', 1, 10, 1, 4, ''], ['h', 'Hours of light wanted', 1, 8, 0.5, 5, 'h']],
      compute(p) { const charge = p.Pw * 5 * 0.7, batt = 12 * p.Ah * 0.8, store = Math.min(charge, batt), need = p.n * 3 * p.h, lasts = store / (p.n * 3);
        const s = clamp((lasts / p.h) * 100, 0, 100) * (charge > batt * 3 ? 0.85 : 1);
        return { stats: [['Lights stay on for', lasts, 'h'], ['Energy stored', store, 'Wh'], ['Energy needed', need, 'Wh']], score: s,
          made: `A ${p.Pw} W solar system with a ${p.Ah} Ah battery that keeps ${p.n} bulbs on for ${f(lasts)} hours.`,
          verdict: lasts < p.h ? (charge < batt ? 'The panel is too small to fill the battery: choose a bigger panel.' : 'The battery is too small: choose more amp-hours.') : charge > batt * 3 ? 'Works, but the panel is much bigger than needed — a cheaper panel would do.' : 'Lights on all evening — well designed!',
          tips: ['LEDs use about 5× less energy than old bulbs.', 'Don’t drain lead-acid batteries below about 50 %.'] }; },
      draw(c, W, H, p, R, k, t) { const night = clamp(k * 1.2, 0, 1); c.fillStyle = U.mix('#bfdbfe', '#1e293b', night); c.fillRect(0, 0, W, H); c.fillStyle = U.mix('#86efac', '#14532d', night); c.fillRect(0, H * 0.78, W, H * 0.22);
        if (night < 0.6) K.sun(c, W * 0.85, H * 0.15, 20, t); else for (let i = 0; i < 20; i++) U.dot(c, (i * 97) % W, (i * 41) % (H * 0.5), 1.4, 'rgba(255,255,255,.8)');
        K.house(c, W * 0.45, H * 0.8, 2.2); c.save(); c.translate(W * 0.36, H * 0.4); c.rotate(-0.35); const pw = 30 + p.Pw * 0.4; K.rr(c, -pw / 2, -10, pw, 20, 2, '#1e3a8a', '#93c5fd', 1.5); c.restore();
        const on = night > 0.5 && R.stats[0][1] >= p.h * (night - 0.5) * 2; for (let i = 0; i < p.n; i++) { const x = W * 0.38 + (i % 5) * 18, y = H * 0.58 + Math.floor(i / 5) * 18; if (on) { c.fillStyle = 'rgba(250,204,21,.35)'; c.beginPath(); c.arc(x, y, 12, 0, 7); c.fill(); } K.circle(c, x, y, 5, on ? '#fde047' : '#9ca3af', INK, 1); }
        K.rr(c, W * 0.78, H * 0.55, 46, 70, 6, '#111827', INK, 1.5); const lvl = clamp(1 - night * (p.n * 3 * p.h) / Math.max(1, R.stats[1][1]), 0, 1); K.rr(c, W * 0.78 + 6, H * 0.55 + 6 + 58 * (1 - lvl), 34, 58 * lvl, 3, lvl > 0.3 ? '#22c55e' : '#ef4444'); U.text(c, f(lvl * 100) + ' %', W * 0.78 + 23, H * 0.55 + 82, { size: 11, align: 'center', color: night > 0.5 ? '#fff' : INK }); },
      home: ['Read the watts on a small solar lamp or phone charger panel.', 'Count the bulbs and hours your family needs.', 'Multiply watts × hours to find the energy needed each night.', 'Compare with the battery’s volts × amp-hours.'],
      safety: 'Do not open batteries; they contain acid. Never connect solar systems to mains wiring yourself.' },

    { id: 'clock', lab: 'phys', icon: '⏱️', title: 'Pendulum clock that keeps time', level: 'S2–S4',
      goal: 'Set the pendulum length so each swing takes exactly 1 second, then see how many seconds your clock gains or loses in a day.',
      real: 'Pendulum clocks were the most accurate clocks for 300 years. A 1-second pendulum is just under 1 metre long.',
      materials: ['String', 'A small heavy weight (stone, nut)', 'A ruler', 'A phone stopwatch'],
      controls: [['L', 'Pendulum length', 0.5, 1.5, 0.005, 0.9, 'm'], ['g', 'Place', 0, 2, 1, 0, '', ['Kigali (9.78)', 'Sea level (9.81)', 'Moon (1.62)']]],
      G: [9.78, 9.81, 1.62],
      compute(p) { const g = [9.78, 9.81, 1.62][p.g], half = Math.PI * Math.sqrt(p.L / g), err = (1 - half) * 86400; const s = clamp(100 - Math.abs(err) / 30, 0, 100);
        return { stats: [['Time per swing (one way)', half, 's'], ['Clock error per day', err, 's'], ['Ideal length here', g / (Math.PI * Math.PI), 'm']], score: s,
          made: `A ${f(p.L)} m pendulum clock that ${err >= 0 ? 'gains' : 'loses'} ${f(Math.abs(err))} seconds a day.`,
          verdict: Math.abs(err) < 300 ? 'Very accurate clock!' : err > 0 ? 'Your clock runs fast: make the pendulum a little longer.' : 'Your clock runs slow: make the pendulum a little shorter.',
          tips: ['Temperature changes the length slightly; good clocks correct for it.', 'Swings must stay small (under 15°) for accurate timing.'] }; },
      draw(c, W, H, p, R, k, t) { K.room(c, W, H, { wall: '#fef3c7' }); const px = W * 0.4, py = 30, L = (H - 90) * (p.L / 1.5), half = R.stats[0][1];
        K.rr(c, px - 70, 14, 140, 20, 4, '#92400e', INK, 2); const a = Math.sin((t * Math.PI) / half) * 0.25; const bx = px + Math.sin(a) * L, by = py + Math.cos(a) * L; U.line(c, [[px, py], [bx, by]], INK, 2); K.circle(c, bx, by, 14, '#b45309', INK, 2);
        const cx = W * 0.78, cy = H * 0.35; K.circle(c, cx, cy, 50, '#ffffff', INK, 3); const sec = (t / (2 * half)) * 2; const an = (sec % 60) / 60 * Math.PI * 2; U.line(c, [[cx, cy], [cx + Math.sin(an) * 40, cy - Math.cos(an) * 40]], '#dc2626', 2); for (let i = 0; i < 12; i++) U.line(c, [[cx + Math.sin(i * Math.PI / 6) * 44, cy - Math.cos(i * Math.PI / 6) * 44], [cx + Math.sin(i * Math.PI / 6) * 50, cy - Math.cos(i * Math.PI / 6) * 50]], INK, 2);
        U.text(c, (R.stats[1][1] >= 0 ? '+' : '') + f(R.stats[1][1]) + ' s/day', cx, cy + 72, { size: 13, align: 'center', weight: 700, color: Math.abs(R.stats[1][1]) < 300 ? '#15803d' : '#b91c1c' }); },
      home: ['Tie a stone to a string and hang it from a door frame.', 'Time 20 swings (one way) with a phone and divide by 20.', 'Adjust the length until each swing takes 1 s (about 99 cm).', 'Check it against your phone clock for 5 minutes.'],
      safety: 'Keep the swinging weight away from faces and windows.' },

    { id: 'racer', lab: 'phys', icon: '🏎️', title: 'Ramp racer: hit the target', level: 'S1–S3',
      goal: 'Choose the ramp height and surface so your toy car stops exactly on the target 3 m away.',
      real: 'Engineers design road slopes, slides and runaway truck ramps using the same energy and friction ideas.',
      materials: ['A plank as a ramp', 'Books to raise it', 'A toy car or can', 'Tape measure', 'Different floor surfaces'],
      controls: [['h', 'Ramp height', 0.05, 1, 0.01, 0.3, 'm'], ['mu', 'Floor surface', 0, 2, 1, 1, '', ['Smooth tiles (μ 0.05)', 'Wood (μ 0.1)', 'Carpet (μ 0.25)']]],
      MU: [0.05, 0.1, 0.25],
      compute(p) { const mu = [0.05, 0.1, 0.25][p.mu], v = Math.sqrt(2 * 9.8 * p.h * 0.9), d = (v * v) / (2 * mu * 9.8); const s = clamp(100 - (Math.abs(d - 3) / 3) * 100, 0, 100);
        return { stats: [['Distance travelled', d, 'm'], ['Speed at the bottom', v, 'm/s'], ['Distance from target', d - 3, 'm']], score: s,
          made: `A ramp ${f(p.h * 100)} cm high that sends the car ${f(d)} m — ${Math.abs(d - 3) < 0.2 ? 'right on target!' : f(Math.abs(d - 3)) + ' m ' + (d > 3 ? 'past' : 'short of') + ' the target.'}`,
          verdict: Math.abs(d - 3) < 0.2 ? 'Bullseye!' : d > 3 ? 'Too far: lower the ramp or use a rougher floor.' : 'Too short: raise the ramp or use a smoother floor.',
          tips: ['Height gives potential energy; friction takes it away on the floor.', 'Distance ∝ height ÷ friction.'] }; },
      draw(c, W, H, p, R, k, t) { K.room(c, W, H, { wall: '#eef2ff' }); const gy = H * 0.8, sc = (W * 0.75) / 6, x0 = W * 0.08, rh = p.h * sc * 1.5;
        c.fillStyle = '#a16207'; c.beginPath(); c.moveTo(x0, gy - rh); c.lineTo(x0 + W * 0.15, gy); c.lineTo(x0, gy); c.fill();
        const tx = x0 + W * 0.15 + 3 * sc; c.strokeStyle = '#dc2626'; c.lineWidth = 3; for (let r = 6; r <= 18; r += 6) { c.beginPath(); c.ellipse(tx, gy + 4, r * 1.6, r * 0.4, 0, 0, 7); c.stroke(); }
        const d = R.stats[0][1], prog = clamp(k * 1.1, 0, 1); let x, y; if (prog < 0.25) { const q = prog / 0.25; x = x0 + q * W * 0.15; y = gy - rh * (1 - q); } else { const q = (prog - 0.25) / 0.75, e = 1 - (1 - q) * (1 - q); x = x0 + W * 0.15 + Math.min(d, 6.2) * sc * e; y = gy; }
        K.rr(c, x - 14, y - 16, 28, 12, 4, '#2563eb', INK, 1.5); K.circle(c, x - 8, y - 3, 4, INK); K.circle(c, x + 8, y - 3, 4, INK);
        for (let m = 0; m <= 6; m++) { const mx = x0 + W * 0.15 + m * sc; U.line(c, [[mx, gy + 10], [mx, gy + 18]], INK, 1.5); U.text(c, m + ' m', mx, gy + 28, { size: 10, align: 'center' }); } },
      home: ['Lean a plank on books to make a ramp.', 'Let a toy car or tin roll down onto the floor.', 'Measure how far it travels for different heights.', 'Try tiles, wood and a mat — which surface stops it fastest?'],
      safety: 'Keep the area clear and don’t stand on the ramp.' },

    { id: 'rocket', lab: 'phys', icon: '🚀', title: 'Water bottle rocket', level: 'S2–S5',
      goal: 'Choose the water and air pressure that launch your bottle rocket the highest.',
      real: 'Rockets push gas or water backwards to go forwards (Newton’s third law). Too little water gives a short push; too much is too heavy.',
      materials: ['A 1.5 L plastic bottle', 'Cork or rocket nozzle', 'Bicycle pump', 'Water', 'Cardboard fins'],
      controls: [['f', 'Bottle filled with water', 0, 80, 1, 30, '%'], ['P', 'Pump pressure', 1, 6, 0.1, 4, 'bar'], ['fins', 'Fins (0 none – 1 good)', 0, 1, 0.1, 0.8, '']],
      compute(p) { const fill = p.f / 100, thrust = fill * (1 - fill) * 4, hgt = clamp(p.P * 9 * thrust * (0.6 + p.fins * 0.4), 0, 80); const best = 1 / 3; const s = clamp((hgt / 45) * 100, 0, 100);
        return { stats: [['Height reached', hgt, 'm'], ['Water used', 1.5 * fill, 'L'], ['Flight time', 2 * Math.sqrt((2 * hgt) / 9.8), 's']], score: s,
          made: `A bottle rocket that flew ${f(hgt)} m high for ${f(2 * Math.sqrt((2 * hgt) / 9.8))} s.`,
          verdict: p.f < 15 ? 'Too little water: the push ends too quickly. Try about one third full.' : p.f > 50 ? 'Too much water: the rocket is too heavy. Try about one third full.' : p.fins < 0.5 ? 'Add fins so it flies straight.' : 'Great launch!',
          tips: ['About one third water gives the highest flights.', 'Pump pressure must stay within what the bottle can take (about 6 bar).'] }; },
      draw(c, W, H, p, R, k, t) { K.bg(c, W, H, {}); const hgt = R.stats[0][1], gy = H * 0.86, sc = (H * 0.75) / 80; const prog = Math.sin(clamp(k, 0, 1) * Math.PI);
        const y = gy - hgt * sc * prog; for (let m = 0; m <= 80; m += 20) { U.line(c, [[W * 0.86, gy - m * sc], [W * 0.9, gy - m * sc]], INK, 1.5); U.text(c, m + ' m', W * 0.92, gy - m * sc, { size: 10, align: 'left' }); }
        if (k > 0.02 && k < 0.5) for (let i = 0; i < 8; i++) U.dot(c, W * 0.45 + Math.sin(i * 7) * 6, y + 30 + i * 6, 3, 'rgba(59,130,246,.7)');
        c.save(); c.translate(W * 0.45, y); K.rr(c, -10, -34, 20, 50, 8, '#e0f2fe', INK, 2); c.fillStyle = 'rgba(59,130,246,.6)'; c.fillRect(-8, 14 - 46 * (p.f / 100) * (1 - k * 0.9), 16, 46 * (p.f / 100) * (1 - k * 0.9)); if (p.fins > 0.2) { c.fillStyle = '#dc2626'; c.beginPath(); c.moveTo(-10, 6); c.lineTo(-10 - 10 * p.fins, 18); c.lineTo(-10, 16); c.fill(); c.beginPath(); c.moveTo(10, 6); c.lineTo(10 + 10 * p.fins, 18); c.lineTo(10, 16); c.fill(); } c.restore();
        K.person(c, W * 0.2, gy, 1, { shirt: '#16a34a', arm: 2.6 }); },
      home: ['Fill a 1.5 L bottle one third with water.', 'Push in a tight cork with a pump needle through it.', 'Stand it upright on a launcher outdoors and pump.', 'Measure height with angles or by comparing with a building.'],
      safety: 'Launch only outdoors with an adult. Never stand over the rocket; wear eye protection.' },

    { id: 'lemon', lab: 'phys', icon: '🍋', title: 'Lemon battery that lights an LED', level: 'S1–S4',
      goal: 'Connect enough lemon cells to light a red LED (needs about 1.8 V).',
      real: 'Every battery uses two different metals and a liquid electrolyte. A lemon battery shows how chemistry makes electricity.',
      materials: ['Lemons (or potatoes)', 'Copper coins or wire', 'Zinc (galvanised nails)', 'Wires with clips', 'A small red LED'],
      controls: [['n', 'Lemons in series', 1, 6, 1, 2, ''], ['m', 'Metal pair', 0, 2, 1, 0, '', ['Copper + zinc (0.9 V)', 'Copper + iron (0.5 V)', 'Copper + copper (0 V)']], ['d', 'Electrode depth', 1, 5, 0.5, 3, 'cm']],
      compute(p) { const e = [0.9, 0.5, 0][p.m], V = e * p.n, I = e > 0 ? clamp(0.25 * p.d * Math.min(1, V / 1.8), 0, 2) : 0; const lit = V >= 1.8 && I > 0.3; const s = lit ? clamp(60 + I * 30, 0, 100) : clamp((V / 1.8) * 50, 0, 50);
        return { stats: [['Total voltage', V, 'V'], ['Current', I, 'mA'], ['LED lit?', lit ? 'yes' : 'no', '']], score: s,
          made: lit ? `A ${p.n}-lemon battery giving ${f(V)} V that lights the LED.` : `A ${p.n}-lemon battery giving ${f(V)} V — not enough to light the LED yet.`,
          verdict: e === 0 ? 'Two of the same metal make no voltage: you need two different metals.' : V < 1.8 ? 'Add more lemons in series to raise the voltage.' : I < 0.3 ? 'Push the metals deeper to get more current.' : 'The LED glows — you made electricity from fruit!',
          tips: ['Connect copper of one lemon to zinc of the next (series).', 'Squeeze and roll the lemons first to release juice.'] }; },
      draw(c, W, H, p, R, k, t) { K.room(c, W, H, { wall: '#fefce8' }); const V = R.stats[0][1], lit = R.stats[2][1] === 'yes' && k > 0.6;
        for (let i = 0; i < p.n; i++) { const x = W * 0.1 + i * W * 0.11, y = H * 0.68; c.fillStyle = '#facc15'; c.beginPath(); c.ellipse(x, y, W * 0.045, H * 0.07, 0, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 1.5; c.stroke();
          K.rr(c, x - 12, y - H * 0.07 - 14 - p.d * 2, 6, 18 + p.d * 2, 1, '#b45309'); K.rr(c, x + 6, y - H * 0.07 - 14 - p.d * 2, 5, 18 + p.d * 2, 1, ['#9ca3af', '#57534e', '#b45309'][p.m]);
          if (i < p.n - 1 && k > i / p.n) U.line(c, [[x + 8, y - H * 0.07 - 16], [x + W * 0.11 - 10, y - H * 0.07 - 16]], '#dc2626', 2); }
        const lx = W * 0.82, ly = H * 0.42; if (lit) { c.fillStyle = 'rgba(239,68,68,.35)'; c.beginPath(); c.arc(lx, ly, 26 + Math.sin(t * 6) * 3, 0, 7); c.fill(); } K.circle(c, lx, ly, 12, lit ? '#ef4444' : '#fecaca', INK, 2);
        if (k > 0.3) U.line(c, [[W * 0.1 - 9, H * 0.68 - H * 0.07 - 16], [W * 0.1 - 9, H * 0.3], [lx - 6, H * 0.3], [lx - 6, ly - 10]], INK, 2); if (k > 0.5) U.line(c, [[W * 0.1 + (p.n - 1) * W * 0.11 + 8, H * 0.6], [lx + 6, H * 0.6], [lx + 6, ly + 10]], INK, 2);
        K.rr(c, W * 0.6, H * 0.12, 90, 44, 6, '#111827', INK, 1.5); U.text(c, f(V * clamp(k * 1.5, 0, 1)) + ' V', W * 0.6 + 45, H * 0.12 + 22, { size: 16, align: 'center', color: '#4ade80', weight: 700 }); },
      home: ['Push a copper coin and a galvanised nail into each lemon.', 'Join copper of one lemon to the nail of the next with wire.', 'Connect the ends to an LED (long leg to copper).', 'Count how many lemons light it. Try potatoes too.'],
      safety: 'Don’t eat lemons used in the experiment (metal gets into them). Never connect fruit batteries to mains.' },
  ];

  /* ---------------- page ---------------- */
  const KEY = 'chp-projects';
  const loadSaved = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } };
  const saveAll = (a) => { try { localStorage.setItem(KEY, JSON.stringify(a.slice(-40))); return true; } catch (e) { return false; } };

  const SK = { measure: ['📏', 'Measuring'], predict: ['🔮', 'Predicting'], design: ['🛠️', 'Designing'], analyse: ['📊', 'Analysing data'], safety: ['🦺', 'Working safely'], problem: ['🧩', 'Problem solving'], real: ['🌍', 'Real-world thinking'], communicate: ['🗣️', 'Communicating'] };
  const BKEY = 'chp-proj-best', SKEY = 'chp-proj-skills';
  const ld = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || d); } catch (e) { return JSON.parse(d); } };
  const sv = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } };
  const badge = (s) => (s >= 90 ? ['🥇', 'Gold'] : s >= 70 ? ['🥈', 'Silver'] : s >= 50 ? ['🥉', 'Bronze'] : ['🔁', 'Keep trying']);
  const band = (s) => (s >= 80 ? 2 : s >= 50 ? 1 : 0);
  const LEVELS = [['all', 'All classes'], ['P4', 'Primary 4'], ['P5', 'Primary 5'], ['P6', 'Primary 6'], ['S1', 'Senior 1'], ['S2', 'Senior 2'], ['S3', 'Senior 3'], ['S4', 'Senior 4'], ['S5', 'Senior 5'], ['S6', 'Senior 6']];
  const ORDER = ['P4', 'P5', 'P6', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6'];
  const fits = (lv, want) => { if (want === 'all') return true; const m = lv.split(/[–-]/); const a = ORDER.indexOf(m[0].trim()), b = ORDER.indexOf((m[1] || m[0]).trim()), w = ORDER.indexOf(want); return w >= a && w <= b; };
  let filt = { lv: 'all', q: '' };
  try { const y = CHP.db && CHP.db.profile && CHP.db.profile.year; if (y && ORDER.includes(y)) filt.lv = y; } catch (e) { /* none */ }

  let run = null;
  function render(app, lab, wantId) {
    if (run) cancelAnimationFrame(run.raf);
    if (!wantId) { try { wantId = sessionStorage.getItem('chp:proj') || undefined; sessionStorage.removeItem('chp:proj'); if (wantId) { filt.lv = 'all'; filt.q = ''; } } catch (e) { /* ignore */ } }
    const all = P.filter((x) => x.lab === lab);
    let list = all.filter((x) => fits(x.level, filt.lv) && (!filt.q || (x.title + ' ' + x.goal).toLowerCase().includes(filt.q.toLowerCase())));
    if (!list.length) list = all;
    const Pr = all.find((x) => x.id === wantId) || list[0];
    const best = ld(BKEY, '{}'), skills = ld(SKEY, '{}');
    const done = all.filter((x) => best[x.id] != null).length, golds = all.filter((x) => best[x.id] >= 90).length;
    const p = {}; Pr.controls.forEach((q) => (p[q[0]] = q[5]));
    run = { Pr, p, k: 0, phase: 'plan', t0: 0, R: Pr.compute(p) };
    const labName = lab === 'chem' ? 'Chemistry lab' : 'Physics lab', labHash = lab === 'chem' ? '#lab' : '#physlab';
    app.innerHTML = `
      <div class="proj" id="projpage">
        <div class="wrap crumbs"><button data-home>All formulas</button><span>/</span><a href="${labHash}">${labName}</a><span>/</span><span>Real-life projects</span></div>
        <div class="wrap mhead"><div><div class="tag">${labName} · real-life projects</div><h1>Make something real</h1>
          <p class="inwords">Pick a project, plan it with the sliders, <b>predict</b>, press <b>Make it</b> and watch it being made. See what you made, earn a badge, explain the science, then do it for real at home or school.</p></div>
          <div class="mnav"><a class="btn" href="${labHash}">Back to ${labName.toLowerCase()}</a><a class="btn" href="${lab === 'chem' ? '#physprojects' : '#chemprojects'}">${lab === 'chem' ? 'Physics' : 'Chemistry'} projects</a></div></div>
        <div class="wrap projprog panel"><div><b>${all.length} projects</b> in this lab · you have completed <b>${done}</b> · gold badges <b>${golds}</b></div>
          <div class="progbar"><span style="width:${Math.round((done / all.length) * 100)}%"></span></div>
          <div class="skillbars">${Object.keys(SK).map((k) => `<span class="skb" title="${SK[k][1]}">${SK[k][0]} ${SK[k][1]} <b>${Math.round(skills[k] || 0)}</b></span>`).join('')}</div></div>
        <div class="wrap projfilter"><label>Class <select id="pflv">${LEVELS.map(([v, l]) => `<option value="${v}" ${v === filt.lv ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
          <label class="grow">Search <input type="search" id="pfq" value="${filt.q.replace(/"/g, '')}" placeholder="e.g. solar, water, soap"></label><span class="muted-p">${list.length} shown</span></div>
        <div class="wrap expnav projchips" role="tablist">${list.map((x) => `<button class="expchip" role="tab" data-proj="${x.id}" aria-selected="${x.id === Pr.id}"><span class="expi">${x.icon}</span><b>${x.title}</b><small>${x.level}${best[x.id] != null ? ' · ' + badge(best[x.id])[0] : ''}</small></button>`).join('')}</div>
        <div class="wrap physgrid">
          <section class="panel">
            <p class="aim"><b>Your goal:</b> ${Pr.goal}</p>
            ${Pr.target ? `<p class="aim tgt">🎯 <b>Target:</b> ${Pr.target}</p>` : ''}
            ${Pr.skills ? `<div class="skchips">Skills you build: ${Pr.skills.map((k) => `<span>${SK[k] ? SK[k][0] + ' ' + SK[k][1] : k}</span>`).join('')}</div>` : ''}
            <div class="bench"><canvas id="projcv" role="img" aria-label="${Pr.title}"></canvas><div class="projstage" id="projstage">Planning</div></div>
            <div class="physctl">${Pr.controls.map((q) => q[7] ? `<label class="pc"><span>${q[1]}</span><select data-pc="${q[0]}">${q[7].map((o, i) => `<option value="${i}" ${i === q[5] ? 'selected' : ''}>${o}</option>`).join('')}</select></label>` : `<label class="pc"><span>${q[1]} <output id="po_${q[0]}">${f(q[5])} ${q[6]}</output></span><input type="range" data-pc="${q[0]}" min="${q[2]}" max="${q[3]}" step="${q[4]}" value="${q[5]}"></label>`).join('')}</div>
            <label class="pc predict"><span>🔮 Predict first: how well will your plan work?</span><select id="ppred"><option value="">— choose —</option><option value="0">Needs work (under 50)</option><option value="1">Good (50–79)</option><option value="2">Excellent (80+)</option></select></label>
            <div class="physbtns"><button class="btn primary" id="pmake">▶ Make it</button><button class="btn" id="pagain" hidden>Change the plan and try again</button></div>
          </section>
          <aside class="physside">
            <div class="panel"><div class="sub-h">Why it matters in real life</div><p class="projp">${Pr.real}</p><div class="sub-h" style="margin-top:10px">You need</div><ul class="projul">${Pr.materials.map((m) => `<li>${m}</li>`).join('')}</ul></div>
            <div class="panel made" id="pmade"><div class="sub-h">What you made</div><p class="muted-p">Plan your project, then press <b>Make it</b> to see the result.</p></div>
          </aside>
        </div>
        <div class="wrap physinfo">
          <div class="panel nolab"><div class="sub-h">Do it for real at home or school</div><ol>${Pr.home.map((m) => `<li>${m}</li>`).join('')}</ol></div>
          <div class="panel warn"><div class="sub-h">Safety</div><p>${Pr.safety}</p></div>
          ${Pr.f && Pr.f.length ? `<div class="panel"><div class="sub-h">The science behind it</div><p class="muted-p">Open the formulas this project uses:</p><div class="flinks">${Pr.f.map((id) => { const m = CHP.modules.find((z) => z.id === id); return m ? `<a class="btn" href="#m-${id}">${m.title}</a>` : ''; }).join('')}</div></div>` : ''}
          <div class="panel"><div class="sub-h">My projects</div><div id="pgallery"></div></div>
        </div>
      </div>`;
    app.querySelector('[data-home]').addEventListener('click', () => (location.hash = '#home'));
    app.querySelectorAll('[data-proj]').forEach((b) => b.addEventListener('click', () => render(app, lab, b.dataset.proj)));
    document.getElementById('pflv').addEventListener('change', (e) => { filt.lv = e.target.value; render(app, lab); });
    let qt; document.getElementById('pfq').addEventListener('input', (e) => { clearTimeout(qt); qt = setTimeout(() => { filt.q = e.target.value; render(app, lab, Pr.id); const el = document.getElementById('pfq'); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } }, 400); });
    const ctlEls = app.querySelectorAll('[data-pc]');
    ctlEls.forEach((el) => el.addEventListener('input', () => { const id = el.dataset.pc, q = Pr.controls.find((c) => c[0] === id); p[id] = +el.value; const o = document.getElementById('po_' + id); if (o) o.textContent = f(p[id]) + ' ' + q[6]; run.R = Pr.compute(p); if (run.phase !== 'plan') toPlan(); }));
    const stage = document.getElementById('projstage'), made = document.getElementById('pmade');
    function toPlan() { run.phase = 'plan'; run.k = 0; stage.textContent = 'Planning'; document.getElementById('pmake').hidden = false; document.getElementById('pagain').hidden = true; made.innerHTML = '<div class="sub-h">What you made</div><p class="muted-p">Press <b>Make it</b> to see the result of your new plan.</p>'; }
    document.getElementById('pmake').addEventListener('click', () => { run.R = Pr.compute(p); run.phase = 'make'; run.t0 = performance.now(); stage.textContent = 'Making…'; document.getElementById('pmake').hidden = true; ctlEls.forEach((e) => (e.disabled = true)); });
    document.getElementById('pagain').addEventListener('click', () => { ctlEls.forEach((e) => (e.disabled = false)); toPlan(); });
    function showResult() {
      const R = run.R; run.phase = 'done'; const hwq = CHP.hwProject ? CHP.hwProject() : null, hwc = hwq && hwq.pid === Pr.id;
      const B = ld(BKEY, '{}'), prevBest = B[Pr.id], bd = badge(R.score); if (prevBest == null || R.score > prevBest) { B[Pr.id] = R.score; sv(BKEY, B); }
      const pv = document.getElementById('ppred').value, predOk = pv !== '' && +pv === band(R.score);
      const Sk = ld(SKEY, '{}'); (Pr.skills || ['real']).forEach((k) => (Sk[k] = (Sk[k] || 0) + R.score / 20)); if (predOk) Sk.predict = (Sk.predict || 0) + 3; sv(SKEY, Sk);
      const predTxt = pv === '' ? '<p class="muted-p">Tip: predict before you make it — scientists always do.</p>' : `<p class="verdict ${predOk ? 'ok' : 'try'}">🔮 ${predOk ? 'Your prediction was right! +3 predicting points.' : 'Your prediction did not match. Look at the results: what did you not expect?'}</p>`;
      if (CHP.db && CHP.db.recordProgress) { try { CHP.db.recordProgress('proj-' + Pr.id, R.score >= 50); } catch (e) { /* offline */ } } stage.textContent = 'Finished ✓'; ctlEls.forEach((e) => (e.disabled = false)); document.getElementById('pagain').hidden = false;
      made.innerHTML = `<div class="sub-h">What you made</div>
        <p class="madeline">${R.made}</p>
        <div class="meters">${R.stats.map(([l, v, u]) => `<div class="meter"><small>${l}</small><b>${typeof v === 'number' ? f(v, 3) : v} ${u}</b></div>`).join('')}</div>
        <div class="score"><span class="stars" aria-label="${Math.round(R.score)} out of 100">${stars(R.score)}</span><b>${Math.round(R.score)}/100</b></div>
        <p class="verdict ${R.score >= 70 ? 'ok' : 'try'}">${R.verdict}</p>
        <div class="badgeline"><span class="bigbadge">${bd[0]}</span><div><b>${bd[1]} badge</b>${prevBest != null ? `<small> · your best before: ${Math.round(prevBest)}/100</small>` : ''}<br><small>${R.score >= 90 ? 'Top level! Try a harder project next.' : 'Next level at ' + (R.score >= 70 ? 90 : R.score >= 50 ? 70 : 50) + '/100 — change one thing and try again.'}</small></div></div>
        ${predTxt}
        <ul class="projul">${R.tips.map((x) => `<li>${x}</li>`).join('')}</ul>
        <div class="sub-h" style="margin-top:10px">Think like a scientist</div>
        <label class="pc"><span>1. What did you change, and what happened?</span><textarea id="pr1" rows="2" maxlength="300"></textarea></label>
        <label class="pc"><span>2. ${Pr.q || 'Explain the science behind your result.'}</span><textarea id="pr2" rows="2" maxlength="300"></textarea></label>
        <label class="pc"><span>3. How would you make it better in real life?</span><textarea id="pr3" rows="2" maxlength="300"></textarea></label>
        <label class="pc"><span>Your name (for the report)</span><input type="text" id="pname" maxlength="40" placeholder="e.g. Aline"></label>
        <div class="physbtns">${hwc ? '<button class="btn primary" id="phw">📤 Submit to my teacher</button>' : ''}<button class="btn" id="psave">Save to my projects</button><button class="btn ${hwc ? '' : 'primary'}" id="pdl">Download project report</button></div><p class="aflash" id="phw-m"></p>`;
      if (hwc) document.getElementById('phw').addEventListener('click', async () => { const m = document.getElementById('phw-m'); const r = refl(); if (r.filter((x) => x.length > 5).length < 2) { m.className = 'aflash bad'; m.textContent = 'Answer at least two of the “think like a scientist” questions first.'; return; } try { await CHP.hwSubmitProject(Pr.id, Math.round(R.score), R.made + ' · ' + R.stats.map(([l, v, u]) => l + ': ' + (typeof v === 'number' ? f(v, 3) : v) + ' ' + u).join('; '), r); m.className = 'aflash ok'; m.textContent = 'Sent to your teacher ✓ (score ' + Math.round(R.score) + '/100). You can improve it and send again.'; } catch (er) { m.className = 'aflash bad'; m.textContent = er.message; } });
      document.getElementById('psave').addEventListener('click', () => { const a = loadSaved(); a.push({ id: Pr.id, title: Pr.title, lab, when: new Date().toISOString().slice(0, 10), made: R.made, score: Math.round(R.score), name: document.getElementById('pname').value.trim(), refl: refl() }); flashBtn('psave', saveAll(a) ? 'Saved ✓' : 'Could not save on this device'); gallery(); });
      document.getElementById('pdl').addEventListener('click', () => report(document.getElementById('pname').value.trim()));
    }
    function refl() { return ['pr1', 'pr2', 'pr3'].map((id) => { const e = document.getElementById(id); return e ? e.value.trim() : ''; }); }
    function flashBtn(id, txt) { const b = document.getElementById(id); const o = b.textContent; b.textContent = txt; setTimeout(() => (b.textContent = o), 1600); }
    function gallery() { const a = loadSaved().filter((x) => x.lab === lab).reverse(); document.getElementById('pgallery').innerHTML = a.length ? `<ul class="pgal">${a.slice(0, 12).map((x) => `<li><b>${x.title}</b> <span class="stars">${stars(x.score)}</span><small>${x.when}${x.name ? ' · ' + x.name.replace(/</g, '') : ''}</small><span>${x.made}</span></li>`).join('')}</ul>` : '<p class="muted-p">Projects you save appear here (kept on this device).</p>'; }
    function report(name) {
      const R = run.R, cv = document.createElement('canvas'); cv.width = 1200; cv.height = 1900; const c = cv.getContext('2d');
      c.fillStyle = '#ffffff'; c.fillRect(0, 0, 1200, 1900); c.fillStyle = lab === 'chem' ? '#0f766e' : '#1d4ed8'; c.fillRect(0, 0, 1200, 120);
      const T = (s, x, y, o = {}) => { c.font = `${o.w || 400} ${o.s || 26}px Inter, system-ui, sans-serif`; c.fillStyle = o.c || '#111827'; c.textAlign = o.a || 'left'; c.fillText(s, x, y); };
      const wrap = (s, x, y, w, lh, o) => { const words = String(s).split(' '); let line = ''; for (const wd of words) { const tst = line + wd + ' '; c.font = `${(o && o.w) || 400} ${(o && o.s) || 24}px Inter, system-ui, sans-serif`; if (c.measureText(tst).width > w && line) { T(line, x, y, o); line = wd + ' '; y += lh; } else line = tst; } T(line, x, y, o); return y + lh; };
      T('CHP Learning Lab · ' + labName + ' project report', 50, 75, { s: 34, w: 700, c: '#ffffff' });
      T(Pr.title, 50, 190, { s: 44, w: 700 }); T((name ? 'Made by ' + name + ' · ' : '') + new Date().toLocaleDateString(), 50, 235, { s: 24, c: '#475569' });
      const src = document.getElementById('projcv'); try { c.drawImage(src, 50, 270, 1100, 1100 * (src.height / src.width)); } catch (e) { /* ignore */ }
      let y = 270 + 1100 * (src.height / src.width) + 60;
      T('What I made', 50, y, { s: 30, w: 700 }); y = wrap(R.made, 50, y + 40, 1100, 34);
      R.stats.forEach(([l, v, u]) => { T('• ' + l + ': ' + (typeof v === 'number' ? f(v, 3) : v) + ' ' + u, 50, y + 10, { s: 26 }); y += 38; });
      T('Score: ' + Math.round(R.score) + '/100  ' + stars(R.score), 50, y + 30, { s: 30, w: 700, c: R.score >= 70 ? '#15803d' : '#b45309' }); y = wrap(R.verdict, 50, y + 75, 1100, 34);
      T('Badge: ' + badge(R.score)[1], 50, y + 10, { s: 26, w: 700 }); y += 40;
      const rq = ['What I changed and what happened', Pr.q || 'The science behind it', 'How I would improve it']; refl().forEach((r, i) => { if (r) { T(rq[i] + ':', 50, y + 10, { s: 22, w: 700 }); y = wrap(r, 50, y + 42, 1100, 30, { s: 22 }); } });
      T('My plan: ' + Pr.controls.map((q) => q[1] + ' ' + (q[7] ? q[7][p[q[0]]] : f(p[q[0]]) + ' ' + q[6])).join(', '), 50, y + 20, { s: 20, c: '#475569' });
      const a = document.createElement('a'); a.download = 'CHP-project-' + Pr.id + '.png'; a.href = cv.toDataURL('image/png'); document.body.appendChild(a); a.click(); a.remove();
    }
    const cv = document.getElementById('projcv');
    const size = () => { const r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1; cv.width = Math.max(1, r.width * d); cv.height = Math.max(1, r.height * d); cv.getContext('2d').setTransform(d, 0, 0, d, 0, 0); cv._w = r.width; cv._h = r.height; };
    size(); window.addEventListener('resize', size, { once: true }); gallery();
    const loop = (ts) => {
      if (!document.getElementById('projcv')) return;
      if (run.phase === 'make') { run.k = clamp((ts - run.t0) / 4500, 0, 1); stage.textContent = 'Making… ' + Math.round(run.k * 100) + ' %'; if (run.k >= 1) showResult(); }
      const c = cv.getContext('2d'); c.clearRect(0, 0, cv._w, cv._h); c.save();
      try { Pr.draw(c, cv._w, cv._h, p, run.R, run.phase === 'plan' ? 0.15 + 0.1 * Math.sin(ts / 600) : run.k, ts / 1000); } catch (e) { /* keep running */ }
      c.restore(); run.raf = requestAnimationFrame(loop);
    };
    run.raf = requestAnimationFrame(loop);
  }

  CHP.PROJECTS = P;
  CHP.PAGES = CHP.PAGES || {};
  CHP.PAGES.chemprojects = { title: 'Chemistry real-life projects', nav: 'lab', render: (app) => render(app, 'chem') };
  CHP.PAGES.physprojects = { title: 'Physics real-life projects', nav: 'physlab', render: (app) => render(app, 'phys') };
})();
