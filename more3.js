/* CHP: more formulas, Senior 4 to Senior 6. Uses the compact builder from more.js. */
(function () {
  'use strict';
  const U = CHP.util, f = U.fmt, R = U.rand, P = U.pick, K = CHP.toon;
  const { Q, ex, panel, v } = CHP.QB;
  const frac = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;
  const log10 = Math.log10, log2 = Math.log2;

  /* ======================= SENIOR 4 ======================= */
  Q({
    id: 'motor-force', subject: 'physics', topic: 'Magnetism · Motor effect', year: 'S4', keywords: 'magnetic force current wire motor BIL tesla',
    title: 'Force on a current in a magnetic field',
    formula: `${v('F')} = ${v('B')} × ${v('I')} × ${v('L')}`,
    summary: 'A wire carrying current across a magnetic field feels a push. This push spins every electric motor, from fans to electric motorcycles.',
    vars: [{ sym: 'F', name: 'Force on the wire', unit: 'N' }, { sym: 'B', name: 'Magnetic field strength', unit: 'T' }, { sym: 'I', name: 'Current', unit: 'A' }, { sym: 'L', name: 'Length of wire in the field', unit: 'm' }],
    params: [{ id: 'B', sym: 'B', label: 'Field strength', min: 0.05, max: 1, step: 0.05, value: 0.4, unit: 'T' }, { id: 'I', sym: 'I', label: 'Current', min: 0, max: 10, step: 0.5, value: 3, unit: 'A' }, { id: 'L', sym: 'L', label: 'Wire length in field', min: 0.05, max: 0.5, step: 0.05, value: 0.2, unit: 'm' }],
    x: 'I', y: (p) => p.B * p.I * p.L, yLabel: 'force (N)', yUnit: 'N',
    calc: (p) => ({ res: [['Force', p.B * p.I * p.L, 'N']], steps: [`F = ${f(p.B)} × ${f(p.I)} × ${f(p.L)} = <b>${f(p.B * p.I * p.L, 4)} N</b>`, '!Reverse the current or the magnet and the push reverses (Fleming’s left-hand rule).'] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#f8fafc'); K.rr(ctx, 20, H * 0.2, 40, H * 0.6, 4, '#dc2626'); K.rr(ctx, W - 60, H * 0.2, 40, H * 0.6, 4, '#2563eb');
      K.text(ctx, 'N', 40, H / 2, { color: '#fff', size: 16, align: 'center' }); K.text(ctx, 'S', W - 40, H / 2, { color: '#fff', size: 16, align: 'center' });
      for (let y = H * 0.28; y < H * 0.78; y += 18) U.arrow(ctx, 66, y, W - 66, y, 'rgba(100,116,139,.35)', 1);
      const F = p.B * p.I * p.L, off = Math.sin(t * 6) * Math.min(18, F * 12);
      K.circle(ctx, W / 2, H / 2 - off, 12, '#f59e0b'); K.text(ctx, '⊗', W / 2, H / 2 - off, { size: 14, align: 'center' });
      if (F > 0) U.arrow(ctx, W / 2, H / 2 - 18, W / 2, H / 2 - 18 - Math.min(60, F * 40), '#16a34a', 3);
      K.pill(ctx, 'F = ' + f(F, 3) + ' N', W / 2, H - 16, { size: 11 });
    },
    predict: { q: 'You double the current in a motor wire. The force…', options: ['doubles', 'halves', 'stays the same'], answer: 0, why: 'F = BIL, so F is proportional to I.' },
    practice() { const B = R(0.1, 1, 0.1), I = R(1, 10, 1), L = R(0.1, 0.5, 0.05); return { q: `A wire ${f(L)} m long carries ${I} A at right angles to a ${f(B)} T magnetic field. What force acts on it?`, answer: B * I * L, unit: 'N', solution: ['F = B × I × L', `= ${f(B)} × ${I} × ${f(L)}`, `= ${f(B * I * L, 4)} N`] }; },
    learn: {
      words: 'Force = field × current × length.', analogy: 'The magnet’s field is like a river current; the wire’s current is a boat crossing it; the boat gets pushed sideways.',
      why: 'This is how electricity becomes motion: motors in fans, pumps, cars, drills and hard drives.',
      used: [['Electric motorcycles', 'E-moto motors in Kigali turn because of the force on current-carrying coils in strong magnets.'], ['Loudspeakers', 'Current in a coil inside a magnet pushes the speaker cone back and forth to make sound.'], ['Faraday’s first motor (1821)', 'Michael Faraday made a wire spin round a magnet, the first electric motor.']],
      steps: ['Check the wire is at 90° to the field.', 'Multiply B × I × L.', 'Use Fleming’s left-hand rule for direction.'], mistakes: ['Using cm instead of m for L.'],
      ex: [
        ex('Workshop', 'A fan motor coil', 'A coil side of 0.1 m carries 2 A in a 0.5 T field. What force acts on it?', { bg: 'room', items: [['circle', 0.4, 0.45, 30, '#cbd5e1'], ['line', 0.4, 0.45, 0.4, 0.78, '#475569', 4], ['person', 0.8, 0.78, 1, { shirt: '#0f766e' }]] }, [['B', '0.5 T'], ['I', '2 A'], ['L', '0.1 m']], '0.5 × 2 × 0.1', 'Force', 0.1, 'N', ['F = 0.5 × 2 × 0.1', '= 0.1 N']),
        ex('Road', 'E-moto motor', 'A motor wire 0.3 m long carries 40 A in a 0.8 T field.', { bg: 'out', items: [['road', 0.76], ['moto', 0.45, 0.82, 1.1, { color: '#16a34a', move: 0.15 }]] }, [['B', '0.8 T'], ['I', '40 A'], ['L', '0.3 m']], '0.8 × 40 × 0.3', 'Force', 9.6, 'N', ['F = 0.8 × 40 × 0.3', '= 9.6 N']),
        ex('Music', 'Loudspeaker', 'A speaker coil has 5 m of wire in a 1 T field and carries 0.2 A.', { bg: 'room', items: [['circle', 0.4, 0.45, 34, '#1f2937'], ['circle', 0.4, 0.45, 14, '#6b7280'], ['person', 0.8, 0.78, 1, { shirt: '#db2777', wave: true }]] }, [['B', '1 T'], ['I', '0.2 A'], ['L', '5 m']], '1 × 0.2 × 5', 'Force', 1, 'N', ['F = 1 × 0.2 × 5', '= 1 N']),
      ],
    },
  });

  Q({
    id: 'bond-energy', subject: 'chemistry', topic: 'Energetics · Bond energies', year: 'S4', keywords: 'bond energy enthalpy exothermic endothermic combustion delta H',
    title: 'Energy change from bond energies',
    formula: `Δ${v('H')} = ${v('b', 'bonds broken')} − ${v('m', 'bonds made')}`,
    summary: 'Breaking bonds takes in energy; making bonds gives it out. If more energy comes out than goes in, the reaction is exothermic (ΔH negative) and feels hot.',
    vars: [{ sym: 'ΔH', v: 'H', name: 'Energy change of the reaction', unit: 'kJ/mol' }, { sym: 'broken', v: 'b', name: 'Energy to break bonds', unit: 'kJ' }, { sym: 'made', v: 'm', name: 'Energy released making bonds', unit: 'kJ' }],
    params: [{ id: 'b', sym: 'broken', label: 'Energy in (bonds broken)', min: 100, max: 4000, step: 50, value: 2648, unit: 'kJ' }, { id: 'm', sym: 'made', label: 'Energy out (bonds made)', min: 100, max: 4000, step: 50, value: 3466, unit: 'kJ' }],
    x: 'm', y: (p) => p.b - p.m, yLabel: 'ΔH (kJ/mol)', yUnit: 'kJ',
    calc: (p) => ({ res: [['ΔH', p.b - p.m, 'kJ/mol'], ['Reaction is', p.b < p.m ? 'exothermic (gets hot)' : p.b > p.m ? 'endothermic (gets cold)' : 'neither', '']], steps: [`ΔH = ${p.b} − ${p.m} = <b>${p.b - p.m} kJ/mol</b>`, '!Default values are methane burning: CH₄ + 2O₂ → CO₂ + 2H₂O.'] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#fff7ed'); const top = Math.max(p.b, p.m), sc = (H - 70) / 4000, base = H - 30, x1 = 30, x2 = W - 30;
      const yR = base - 1500 * sc, yT = yR - p.b * sc, yP = yT + p.m * sc;
      U.line(ctx, [[x1, yR], [x1 + 50, yR]], '#1f2937', 3); U.line(ctx, [[x2 - 50, yP], [x2, yP]], '#1f2937', 3);
      ctx.strokeStyle = '#94a3b8'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(x1 + 50, yR); ctx.lineTo(W / 2, yT); ctx.lineTo(x2 - 50, yP); ctx.stroke(); ctx.setLineDash([]);
      U.arrow(ctx, x1 + 64, yR, x1 + 64, yT, '#2563eb', 2); U.arrow(ctx, x2 - 64, yT, x2 - 64, yP, '#dc2626', 2);
      K.text(ctx, 'reactants', x1 + 25, yR + 12, { size: 10, align: 'center' }); K.text(ctx, 'products', x2 - 25, yP + 12, { size: 10, align: 'center' });
      K.pill(ctx, 'ΔH = ' + (p.b - p.m), W / 2, 18, { size: 11, bg: p.b < p.m ? '#fecaca' : '#bfdbfe' }); void top; void t;
    },
    predict: { q: 'A reaction needs 1 000 kJ to break bonds and releases 1 400 kJ making new ones. It is…', options: ['exothermic, ΔH = −400 kJ', 'endothermic, ΔH = +400 kJ', 'exothermic, ΔH = +400 kJ'], answer: 0, why: 'ΔH = 1 000 − 1 400 = −400 kJ. Negative means heat is given out.' },
    practice() { const b = R(500, 3000, 50), m = R(500, 3500, 50); return { q: `Breaking the bonds in a reaction takes ${b} kJ and forming the new bonds releases ${m} kJ. Find ΔH.`, answer: b - m, unit: 'kJ/mol', tol: 0, abs: 0.5, solution: ['ΔH = broken − made', `= ${b} − ${m}`, `= ${b - m} kJ/mol (${b < m ? 'exothermic' : 'endothermic'})`] }; },
    learn: {
      words: 'ΔH = energy in (breaking) − energy out (making).', analogy: 'Like spending money to buy materials (breaking bonds) and earning money selling the product (making bonds): profit means heat is released.',
      why: 'It explains why fuels release energy, why cold packs feel cold, and how engineers pick the best fuels.',
      used: [['Cooking gas and biogas', 'Methane gives out about 800 kJ per mole when it burns, enough to cook food in homes using biogas.'], ['Cold packs', 'Sports cold packs use an endothermic dissolving reaction that takes in heat.'], ['Rocket fuels', 'Engineers choose fuels whose products have very strong bonds, so a huge amount of energy is released.']],
      steps: ['List the bonds broken and add their energies.', 'List the bonds made and add their energies.', 'Subtract: broken − made.', 'Negative → exothermic.'], mistakes: ['Subtracting the wrong way round.', 'Forgetting to multiply by how many of each bond.'],
      ex: [
        ex('Home', 'Burning methane (biogas)', 'Breaking bonds in CH₄ + 2O₂ needs 2 648 kJ. Making CO₂ + 2H₂O releases 3 466 kJ.', { bg: 'room', items: [['flame', 0.4, 0.62], ['box', 0.3, 0.62, 0.2, 0.06, '#6b7280'], ['person', 0.8, 0.78, 1, { shirt: '#f97316' }]] }, [['Broken', '2 648 kJ'], ['Made', '3 466 kJ']], '2 648 − 3 466', 'ΔH', -818, 'kJ/mol', ['ΔH = 2 648 − 3 466', '= −818 kJ/mol (exothermic)']),
        ex('Industry', 'Making hydrogen chloride', 'H₂ + Cl₂ → 2HCl. Broken: 436 + 242 kJ. Made: 2 × 431 kJ.', { bg: 'lab', items: [['box', 0.2, 0.4, 0.2, 0.35, '#fef9c3', 'Cl₂'], ['box', 0.5, 0.4, 0.2, 0.35, '#e0f2fe', 'H₂'], ['person', 0.85, 0.78, 1, { shirt: '#ffffff' }]] }, [['Broken', '678 kJ'], ['Made', '862 kJ']], '678 − 862', 'ΔH', -184, 'kJ/mol', ['ΔH = 678 − 862', '= −184 kJ/mol']),
        ex('Sports', 'A cold pack', 'In a cold pack, ammonium nitrate dissolves: breaking bonds takes 700 kJ and forming new ones releases 674 kJ (per mole).', { bg: 'out', items: [['person', 0.4, 0.8, 1, { shirt: '#2563eb', arm: 1.5 }], ['box', 0.55, 0.5, 0.12, 0.1, '#bae6fd', 'cold'], ['sun', 0.88, 0.15]] }, [['In', '700 kJ'], ['Out', '674 kJ']], '700 − 674', 'ΔH', 26, 'kJ/mol', ['ΔH = +26 kJ/mol', 'positive → endothermic → feels cold']),
      ],
    },
  });

  Q({
    id: 'atom-economy', subject: 'chemistry', topic: 'Chemical calculations · Green chemistry', year: 'S4', keywords: 'atom economy waste green chemistry useful product percentage',
    title: 'Atom economy',
    formula: `atom economy = ${frac(v('u', 'M<sub>r</sub> of useful product'), v('t', 'M<sub>r</sub> of all products'))} × 100 %`,
    summary: 'Atom economy shows how much of what you start with ends up in the product you want. Higher atom economy means less waste.',
    vars: [{ sym: 'useful', v: 'u', name: 'Mass of the wanted product', unit: '' }, { sym: 'all', v: 't', name: 'Mass of all products', unit: '' }],
    params: [{ id: 'u', sym: 'useful', label: 'Mr of useful product', min: 10, max: 300, step: 1, value: 92, unit: '' }, { id: 'w', label: 'Mr of waste products', min: 0, max: 300, step: 1, value: 88, unit: '' }],
    x: 'w', y: (p) => (100 * p.u) / (p.u + p.w), yLabel: 'atom economy (%)', yUnit: '%',
    calc: (p) => ({ res: [['Atom economy', (100 * p.u) / (p.u + p.w), '%'], ['Wasted', (100 * p.w) / (p.u + p.w), '%']], steps: [`total products = ${p.u} + ${p.w} = ${p.u + p.w}`, `AE = ${p.u} ÷ ${p.u + p.w} × 100 = <b>${f((100 * p.u) / (p.u + p.w))} %</b>`, '!Starting values: fermentation C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ (useful ethanol 92, waste CO₂ 88).'] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#f0fdf4'); const ae = p.u / (p.u + p.w), cx = W / 2, cy = H / 2, r = Math.min(W, H) * 0.34;
      K.circle(ctx, cx, cy, r, '#d1d5db'); ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + ae * Math.PI * 2 * Math.min(1, (t * 0.5) % 1.5)); ctx.closePath(); ctx.fill();
      K.circle(ctx, cx, cy, r * 0.5, '#f0fdf4', null); K.text(ctx, f(ae * 100, 3) + ' %', cx, cy, { size: 15, align: 'center' });
      K.pill(ctx, 'useful', 50, H - 18, { size: 10, bg: '#bbf7d0' }); K.pill(ctx, 'waste', W - 50, H - 18, { size: 10, bg: '#e5e7eb' });
    },
    predict: { q: 'A reaction makes only the product you want and nothing else. Its atom economy is…', options: ['100 %', '50 %', '0 %'], answer: 0, why: 'All the atoms end up in the useful product, so nothing is wasted.' },
    practice() { const u = R(20, 200, 2), w = R(10, 200, 2); return { q: `A reaction produces a useful product (Mr ${u}) and waste products with a total Mr of ${w}. What is the atom economy?`, answer: (100 * u) / (u + w), unit: '%', solution: ['AE = useful ÷ total × 100', `= ${u} ÷ ${u + w} × 100`, `= ${f((100 * u) / (u + w))} %`] }; },
    learn: {
      words: 'Atom economy = useful product ÷ all products × 100.', analogy: 'Like cutting a dress from cloth: the cloth that ends up in the dress is useful, the offcuts are waste.',
      why: 'Industries pick reactions with high atom economy to save raw materials, money and reduce pollution.',
      used: [['Ibuprofen', 'A newer way of making the painkiller ibuprofen raised atom economy from about 40 % to 77 %, cutting waste greatly.'], ['Making ethanol', 'Ethanol from ethene and steam has 100 % atom economy; fermentation of sugar has about 51 %.'], ['Green chemistry awards', 'Factories win awards and save money by redesigning processes to waste fewer atoms.']],
      steps: ['Write the balanced equation.', 'Find Mr of the useful product (× its number).', 'Find the total Mr of all products.', 'Divide and × 100.'], mistakes: ['Forgetting the numbers in front of formulas.', 'Confusing atom economy with percentage yield.'],
      ex: [
        ex('Brewery', 'Fermentation', 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. Useful: 2 × 46 = 92. All products: 180.', { bg: 'room', items: [['box', 0.2, 0.3, 0.25, 0.45, '#fcd34d', 'tank'], ['person', 0.75, 0.78, 1, { shirt: '#7c3aed' }]] }, [['Useful', '92'], ['All products', '180']], '92 ÷ 180 × 100', 'Atom economy', (92 / 180) * 100, '%', ['AE = 92 ÷ 180 × 100', '≈ 51.1 %']),
        ex('Industry', 'Ethanol from ethene', 'C₂H₄ + H₂O → C₂H₅OH. The only product is ethanol (Mr 46).', { bg: 'lab', items: [['box', 0.3, 0.35, 0.3, 0.4, '#e0f2fe', 'reactor'], ['person', 0.82, 0.78, 1, { shirt: '#ffffff' }]] }, [['Useful', '46'], ['All', '46']], '46 ÷ 46 × 100', 'Atom economy', 100, '%', ['no waste product', 'AE = 100 %']),
        ex('Factory', 'Making lime', 'CaCO₃ → CaO + CO₂. Useful lime CaO = 56; CO₂ = 44 is waste.', { bg: 'out', items: [['box', 0.2, 0.4, 0.2, 0.35, '#a8a29e', 'kiln'], ['flame', 0.3, 0.75], ['cloud', 0.3, 0.2]] }, [['Useful', '56'], ['Waste', '44']], '56 ÷ 100 × 100', 'Atom economy', 56, '%', ['AE = 56 ÷ (56 + 44) × 100', '= 56 %']),
      ],
    },
  });

  Q({
    id: 'image-size', subject: 'computing', topic: 'Computing · Data representation', year: 'S4', keywords: 'image file size pixels bit depth bytes megabytes resolution colour',
    title: 'Size of a digital image',
    formula: `${v('s', 'size (bits)')} = ${v('w', 'width')} × ${v('h', 'height')} × ${v('d', 'bit depth')}`,
    summary: 'A picture is a grid of pixels. Each pixel stores its colour in a number of bits. More pixels or more colours means a bigger file.',
    vars: [{ sym: 'size', v: 's', name: 'File size before compression', unit: 'bits' }, { sym: 'width', v: 'w', name: 'Pixels across', unit: 'px' }, { sym: 'height', v: 'h', name: 'Pixels down', unit: 'px' }, { sym: 'bit depth', v: 'd', name: 'Bits per pixel (colours = 2^d)', unit: 'bits' }],
    params: [{ id: 'w', sym: 'width', label: 'Width', min: 100, max: 4000, step: 100, value: 1200, unit: 'px' }, { id: 'h', sym: 'height', label: 'Height', min: 100, max: 3000, step: 100, value: 800, unit: 'px' }, { id: 'd', sym: 'bit depth', label: 'Bit depth', min: 1, max: 24, step: 1, value: 24, unit: 'bits' }],
    x: 'w', y: (p) => (p.w * p.h * p.d) / 8 / 1e6, yLabel: 'size (MB)', yUnit: 'MB',
    calc: (p) => { const bits = p.w * p.h * p.d; return { res: [['Size', bits / 8 / 1e6, 'MB'], ['Bytes', bits / 8, 'B'], ['Colours possible', 2 ** p.d, '']], steps: [`bits = ${p.w} × ${p.h} × ${p.d} = ${f(bits)}`, `bytes = bits ÷ 8 = ${f(bits / 8)}`, `MB = bytes ÷ 1 000 000 = <b>${f(bits / 8 / 1e6, 4)} MB</b>`] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#0f172a'); const n = Math.max(4, Math.min(28, Math.round(p.w / 150))), m = Math.max(3, Math.round(n * (p.h / p.w))), cs = Math.min((W - 30) / n, (H - 50) / m), lv = Math.max(2, Math.min(2 ** p.d, 64));
      for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const sx = i / n, sy = j / m, sky = sy < 0.55, val = sky ? 0.55 + sy * 0.6 : 0.3 + 0.4 * Math.sin(sx * 6 + t * 0.3) * (sy - 0.5); const q = Math.round(Math.max(0, Math.min(1, val)) * (lv - 1)) / (lv - 1); ctx.fillStyle = sky ? `rgb(${80 * q},${160 * q},${255 * q})` : `rgb(${60 * q},${200 * q},${70 * q})`; ctx.fillRect(15 + i * cs, 15 + j * cs, cs - 0.5, cs - 0.5); }
      K.pill(ctx, f((p.w * p.h * p.d) / 8e6, 3) + ' MB', W / 2, H - 16, { size: 11 });
    },
    predict: { q: 'You change a photo from 24-bit colour to 8-bit colour. The file size becomes…', options: ['one third', 'one half', 'three times bigger'], answer: 0, why: 'Size is proportional to bit depth: 8 ÷ 24 = ⅓.' },
    practice() { const w = P([640, 800, 1024, 1280, 1920]), h = P([480, 600, 768, 720, 1080]), d = P([1, 8, 16, 24]); return { q: `An image is ${w} × ${h} pixels with a bit depth of ${d}. What is its size in bytes (no compression)?`, answer: (w * h * d) / 8, unit: 'bytes', solution: [`bits = ${w} × ${h} × ${d}`, `= ${w * h * d}`, `bytes = ÷ 8 = ${(w * h * d) / 8}`] }; },
    learn: {
      words: 'bits = width × height × bit depth; ÷ 8 for bytes.', analogy: 'Like a mosaic made of coloured tiles: more tiles, or more paint colours to choose from, means more information to store.',
      why: 'It explains phone storage, why photos are compressed, and how much data an internet bundle needs.',
      used: [['Phone cameras', 'A 12-megapixel photo at 24 bits would be 36 MB raw; JPEG compression shrinks it to about 3–4 MB.'], ['Satellite images', 'Earth-observation satellites send huge images; engineers choose resolution and bit depth to fit radio links.'], ['Medical X-rays', 'Digital X-rays use 12–16 bits per pixel so doctors can see small differences in tissue.']],
      steps: ['Multiply width × height (number of pixels).', 'Multiply by bit depth (bits).', 'Divide by 8 for bytes, by 1 000 000 for MB.'], mistakes: ['Forgetting to divide by 8.', 'Thinking bit depth is the number of colours (colours = 2^depth).'],
      ex: [
        ex('Phone', 'A selfie', 'A 1 920 × 1 080 photo has 24-bit colour. Size in MB (uncompressed)?', { bg: 'room', items: [['phone', 0.4, 0.5, 1.6, { screen: '#60a5fa' }], ['person', 0.75, 0.78, 1, { shirt: '#db2777', arm: 2.8 }]] }, [['Pixels', '1 920 × 1 080'], ['Depth', '24 bits']], '1 920 × 1 080 × 24 ÷ 8 ÷ 1 000 000', 'Size', (1920 * 1080 * 24) / 8e6, 'MB', ['bits = 49 766 400', 'bytes = 6 220 800', '≈ 6.22 MB']),
        ex('School', 'Black-and-white scan', 'A 1 000 × 1 400 page is scanned at 1 bit per pixel. Size in bytes?', { bg: 'room', items: [['box', 0.3, 0.35, 0.3, 0.3, '#f8fafc', 'scanner'], ['person', 0.8, 0.78, 1, { shirt: '#2563eb' }]] }, [['Pixels', '1 000 × 1 400'], ['Depth', '1 bit']], '1 000 × 1 400 ÷ 8', 'Size', 175000, 'bytes', ['bits = 1 400 000', '÷ 8', '= 175 000 bytes']),
        ex('Space', 'A satellite picture', 'A satellite image tile is 4 000 × 3 000 pixels at 16 bits. Size in MB?', { bg: 'space', items: [['box', 0.4, 0.35, 0.2, 0.12, '#cbd5e1', 'satellite'], ['circle', 0.5, 0.95, 60, '#2563eb']] }, [['Pixels', '4 000 × 3 000'], ['Depth', '16 bits']], '4 000 × 3 000 × 16 ÷ 8 ÷ 1 000 000', 'Size', 24, 'MB', ['bits = 192 000 000', 'bytes = 24 000 000', '= 24 MB']),
      ],
    },
  });

  Q({
    id: 'doubling', subject: 'computing', topic: 'Mathematics · Exponential growth', year: 'S4', keywords: 'exponential growth doubling bacteria population half life power',
    title: 'Exponential growth (doubling)',
    formula: `${v('N')} = ${v('N0', 'N₀')} × 2<sup>${v('t')} ⁄ ${v('T')}</sup>`,
    summary: 'When something doubles every fixed time T, it grows slowly at first and then explosively. Bacteria, savings and viral posts can grow this way.',
    vars: [{ sym: 'N', name: 'Amount after time t', unit: '' }, { sym: 'N₀', v: 'N0', name: 'Starting amount', unit: '' }, { sym: 't', name: 'Time passed', unit: 'h' }, { sym: 'T', name: 'Doubling time', unit: 'h' }],
    params: [{ id: 'N0', sym: 'N₀', label: 'Starting bacteria', min: 1, max: 100, step: 1, value: 10, unit: '' }, { id: 'T', sym: 'T', label: 'Doubling time', min: 0.5, max: 6, step: 0.5, value: 1, unit: 'h' }, { id: 't', sym: 't', label: 'Time passed', min: 0, max: 12, step: 0.5, value: 5, unit: 'h' }],
    x: 't', y: (p) => p.N0 * 2 ** (p.t / p.T), yLabel: 'amount', yUnit: '',
    calc: (p) => ({ res: [['Amount N', p.N0 * 2 ** (p.t / p.T), ''], ['Number of doublings', p.t / p.T, '']], steps: [`doublings = ${f(p.t)} ÷ ${f(p.T)} = ${f(p.t / p.T)}`, `N = ${p.N0} × 2^${f(p.t / p.T)} = <b>${f(p.N0 * 2 ** (p.t / p.T))}</b>`] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#fdf2f8'); const N = p.N0 * 2 ** (p.t / p.T), show = Math.min(400, Math.round(N)), r = U.seeded(2), cx = W / 2, cy = H / 2;
      K.circle(ctx, cx, cy, Math.min(W, H) * 0.42, '#fef9c3', '#d6d3d1');
      for (let i = 0; i < show; i++) { const a = r() * 7, d = Math.sqrt(r()) * Math.min(W, H) * 0.38; U.dot(ctx, cx + Math.cos(a) * d + Math.sin(t * 2 + i) * 0.8, cy + Math.sin(a) * d, 2.4, '#db2777'); }
      K.pill(ctx, f(N, 3) + (N > 400 ? ' (showing 400)' : ''), cx, H - 14, { size: 11 });
    },
    predict: { q: 'One bacterium doubles every hour. After 10 hours there are about…', options: ['20', '100', '1 000'], answer: 2, why: '2¹⁰ = 1 024. Doubling grows much faster than adding.' },
    practice() { const N0 = R(2, 50, 1), T = P([0.5, 1, 2, 3]), k = R(1, 8, 1); return { q: `A population of ${N0} doubles every ${T} h. How many are there after ${k * T} h?`, answer: N0 * 2 ** k, unit: '', solution: [`doublings = ${k * T} ÷ ${T} = ${k}`, `N = ${N0} × 2^${k}`, `= ${N0 * 2 ** k}`] }; },
    learn: {
      words: 'N = start × 2^(number of doublings).', analogy: 'The rice on a chessboard story: 1 grain, then 2, then 4… by the last square there is more rice than the whole world grows.',
      why: 'It explains the spread of infections, growth of savings, and why handwashing and early action matter so much.',
      used: [['Disease control', 'Health workers use doubling times to see how fast an outbreak grows and to plan vaccines and isolation.'], ['Moore’s law', 'For decades, the number of transistors on computer chips doubled about every two years.'], ['Food safety', 'Bacteria in warm food can double every 20 minutes, so cooked food must be cooled or eaten quickly.']],
      steps: ['Find the number of doublings: t ÷ T.', 'Raise 2 to that power.', 'Multiply by the starting amount.'], mistakes: ['Multiplying by 2 × doublings instead of 2 to the power.'],
      ex: [
        ex('Kitchen', 'Food left out', 'Food has 100 bacteria and they double every 20 minutes. How many after 2 hours?', { bg: 'room', items: [['box', 0.3, 0.6, 0.25, 0.1, '#fde68a', 'food'], ['sun', 0.85, 0.15]] }, [['Start', '100'], ['Doublings', '120 ÷ 20 = 6']], '100 × 2⁶', 'Bacteria', 6400, '', ['doublings = 6', 'N = 100 × 64', '= 6 400']),
        ex('Phone', 'A viral message', 'A message is shared by 5 people, and the number of sharers doubles every day. How many after 7 days?', { bg: 'room', items: [['phone', 0.3, 0.5, 1.2], ['phone', 0.5, 0.5, 1.2], ['phone', 0.7, 0.5, 1.2]] }, [['Start', '5'], ['Doublings', '7']], '5 × 2⁷', 'Sharers', 640, '', ['N = 5 × 128', '= 640']),
        ex('Technology', 'Computer chips', 'A chip has 1 million transistors. If this doubles every 2 years, how many after 10 years (in millions)?', { bg: 'plain', color: '#e0e7ff', items: [['box', 0.35, 0.35, 0.3, 0.3, '#1f2937', 'chip', { fg: '#a5b4fc' }]] }, [['Start', '1 million'], ['Doublings', '10 ÷ 2 = 5']], '1 × 2⁵', 'Transistors', 32, 'million', ['N = 1 × 32', '= 32 million']),
      ],
    },
  });

  /* ======================= SENIOR 5 ======================= */
  Q({
    id: 'internal-resistance', subject: 'physics', topic: 'Electricity · e.m.f.', year: 'S5', keywords: 'emf internal resistance terminal voltage battery lost volts',
    title: 'E.m.f. and internal resistance',
    formula: `${v('E')} = ${v('I')}(${v('R')} + ${v('r')}) ,&nbsp; ${v('V')} = ${v('E')} − ${v('I')}${v('r')}`,
    summary: 'A real battery has resistance inside it. When current flows, some voltage is "lost" inside, so the voltage reaching the circuit drops.',
    vars: [{ sym: 'E', name: 'e.m.f. of the cell', unit: 'V' }, { sym: 'I', name: 'Current', unit: 'A' }, { sym: 'R', name: 'External (load) resistance', unit: 'Ω' }, { sym: 'r', name: 'Internal resistance', unit: 'Ω' }, { sym: 'V', name: 'Terminal voltage', unit: 'V' }],
    params: [{ id: 'E', sym: 'E', label: 'e.m.f.', min: 1.5, max: 24, step: 0.5, value: 12, unit: 'V' }, { id: 'R', sym: 'R', label: 'Load resistance', min: 0.5, max: 50, step: 0.5, value: 5, unit: 'Ω' }, { id: 'r', sym: 'r', label: 'Internal resistance', min: 0.1, max: 5, step: 0.1, value: 1, unit: 'Ω' }],
    x: 'R', y: (p) => (p.E * p.R) / (p.R + p.r), yLabel: 'terminal voltage (V)', yUnit: 'V',
    calc: (p) => { const I = p.E / (p.R + p.r); return { res: [['Current I', I, 'A'], ['Terminal voltage V', p.E - I * p.r, 'V'], ['Lost volts Ir', I * p.r, 'V'], ['Power to the load', I * I * p.R, 'W']], steps: [`I = ${f(p.E)} ÷ (${f(p.R)} + ${f(p.r)}) = <b>${f(I, 4)} A</b>`, `V = ${f(p.E)} − ${f(I, 4)} × ${f(p.r)} = <b>${f(p.E - I * p.r, 4)} V</b>`, '!The load gets the most power when R = r.'] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#fefce8'); const I = p.E / (p.R + p.r), V = p.E - I * p.r;
      K.rr(ctx, 20, H * 0.25, W * 0.35, H * 0.4, 8, '#1f2937'); K.rr(ctx, 30, H * 0.3 + (H * 0.3) * (1 - V / p.E), 16, (H * 0.3) * (V / p.E), 2, '#4ade80', null); K.rr(ctx, 52, H * 0.3, 16, H * 0.3 * (1 - V / p.E), 2, '#f87171', null);
      K.text(ctx, 'V', 38, H * 0.68, { size: 10, align: 'center', color: '#fff' }); K.text(ctx, 'Ir', 60, H * 0.68, { size: 10, align: 'center', color: '#fff' });
      K.bulb(ctx, W * 0.75, H * 0.45, 16, Math.min(1, (I * I * p.R) / 30)); K.line(ctx, [[20 + W * 0.35, H * 0.35], [W * 0.75, H * 0.35], [W * 0.75, H * 0.38]], '#475569', 2); K.line(ctx, [[20 + W * 0.35, H * 0.55], [W * 0.75, H * 0.55], [W * 0.75, H * 0.52]], '#475569', 2);
      K.pill(ctx, 'V = ' + f(V, 3) + ' V of ' + f(p.E) + ' V', W / 2, H * 0.88, { size: 11 }); void t;
    },
    predict: { q: 'A car battery’s voltage drops when the starter motor (very low R) turns on. Why?', options: ['The battery makes less e.m.f.', 'A large current loses many volts across the internal resistance', 'The wires get longer'], answer: 1, why: 'Low R → large I → large lost volts Ir, so the terminal voltage V = E − Ir falls.' },
    practice() { const E = P([1.5, 6, 9, 12]), R = R2(1, 20), r = R2(0.2, 3), I = E / (R + r); return P([0, 1]) ? { q: `A cell of e.m.f. ${E} V and internal resistance ${r} Ω is connected to a ${R} Ω resistor. Find the current.`, answer: I, unit: 'A', solution: ['I = E ÷ (R + r)', `= ${E} ÷ (${R} + ${r})`, `= ${f(I, 4)} A`] } : { q: `A cell of e.m.f. ${E} V and internal resistance ${r} Ω drives a ${R} Ω load. What is the terminal voltage?`, answer: E - I * r, unit: 'V', solution: [`I = ${E} ÷ ${f(R + r)} = ${f(I, 4)} A`, `V = E − Ir = ${E} − ${f(I, 4)} × ${r}`, `= ${f(E - I * r, 4)} V`] }; },
    learn: {
      words: 'Current = e.m.f. ÷ total resistance; terminal voltage = e.m.f. − lost volts.', analogy: 'A tap with a narrow pipe inside the wall: the more water you draw, the more pressure is lost before it reaches you.',
      why: 'It explains why batteries get warm, why lights dim when a big motor starts, and how to design power packs.',
      used: [['Car batteries', 'Starter motors draw over 100 A, so batteries must have tiny internal resistance.'], ['Solar battery design', 'Engineers choose batteries with low internal resistance to waste less energy as heat.'], ['Battery testers', 'Testers measure the voltage under load to see if a battery’s internal resistance has grown with age.']],
      steps: ['Add R and r.', 'I = E ÷ (R + r).', 'Lost volts = I × r.', 'V = E − Ir.'], mistakes: ['Forgetting r in the total resistance.', 'Thinking e.m.f. changes with the load.'],
      ex: [
        ex('Garage', 'Car battery', 'A 12 V battery with r = 0.05 Ω drives a 0.15 Ω starter motor. What is the current?', { bg: 'out', items: [['bus', 0.4, 0.8, 1.3, { color: '#2563eb' }], ['person', 0.8, 0.8, 1, { shirt: '#0f766e' }]] }, [['E', '12 V'], ['R + r', '0.2 Ω']], '12 ÷ 0.2', 'Current', 60, 'A', ['I = 12 ÷ (0.15 + 0.05)', '= 60 A']),
        ex('Home', 'Torch battery', 'A 1.5 V cell with r = 0.5 Ω lights a 2.5 Ω bulb. What is the terminal voltage?', { bg: 'night', items: [['bulb', 0.35, 0.45, 10], ['person', 0.6, 0.8, 1, { shirt: '#f97316', arm: 1.8 }]] }, [['E', '1.5 V'], ['I', '1.5 ÷ 3 = 0.5 A']], '1.5 − 0.5 × 0.5', 'Terminal voltage', 1.25, 'V', ['I = 0.5 A', 'V = 1.5 − 0.25', '= 1.25 V']),
        ex('Solar home', 'Lost volts', 'A 12 V battery (r = 0.2 Ω) supplies 5 A to lights. How many volts are lost inside?', { bg: 'out', items: [['house', 0.4, 0.74, 1.5], ['box', 0.15, 0.3, 0.2, 0.12, '#1e3a8a', 'solar'], ['sun', 0.85, 0.15]] }, [['I', '5 A'], ['r', '0.2 Ω']], '5 × 0.2', 'Lost volts', 1, 'V', ['lost = I × r', '= 5 × 0.2', '= 1 V (lights get 11 V)']),
      ],
    },
  });
  function R2(a, b) { return Math.round((a + Math.random() * (b - a)) * 10) / 10; }

  Q({
    id: 'doppler', subject: 'physics', topic: 'Waves · Doppler effect', year: 'S5', keywords: 'doppler frequency pitch siren moving source sound speed',
    title: 'The Doppler effect',
    formula: `${v('f2', 'f′')} = ${v('f')} × ${frac(v('v'), v('v') + ' − ' + v('vs', 'v<sub>s</sub>'))}`,
    summary: 'When a sound source moves towards you, its waves bunch up and you hear a higher pitch. As it moves away, the pitch drops.',
    vars: [{ sym: 'f′', v: 'f2', name: 'Frequency you hear', unit: 'Hz' }, { sym: 'f', name: 'Frequency the source makes', unit: 'Hz' }, { sym: 'v', name: 'Speed of sound (340 m/s)', unit: 'm/s' }, { sym: 'vs', name: 'Speed of the source towards you', unit: 'm/s' }],
    params: [{ id: 'f', sym: 'f', label: 'Siren frequency', min: 200, max: 1200, step: 50, value: 700, unit: 'Hz' }, { id: 'vs', sym: 'vs', label: 'Source speed (− = moving away)', min: -60, max: 60, step: 2, value: 25, unit: 'm/s' }],
    x: 'vs', y: (p) => (p.f * 340) / (340 - p.vs), yLabel: 'heard frequency (Hz)', yUnit: 'Hz',
    calc: (p) => ({ res: [['Frequency heard', (p.f * 340) / (340 - p.vs), 'Hz'], ['Change', (p.f * 340) / (340 - p.vs) - p.f, 'Hz'], ['Source speed', p.vs * 3.6, 'km/h']], steps: [`f′ = ${p.f} × 340 ÷ (340 − ${p.vs})`, `= <b>${f((p.f * 340) / (340 - p.vs))} Hz</b>`, p.vs > 0 ? '!Approaching: higher pitch.' : p.vs < 0 ? '!Moving away: lower pitch.' : '!Not moving: no change.'] }),
    art(ctx, W, H, p, t) {
      K.bg(ctx, W, H, { gy: 0.75 }); const sx = W / 2 + Math.sin(t * 0.5) * 0, lam = 30;
      for (let k = 0; k < 9; k++) { const age = ((t * 2 + k) % 9), rr = age * lam * 0.9, cx = sx - p.vs * age * 0.9 * (lam / 340) * 6; ctx.strokeStyle = `rgba(37,99,235,${1 - age / 9})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, H * 0.55, rr, 0, 7); ctx.stroke(); }
      K.bus(ctx, sx, H * 0.78, 0.8, '#f8fafc', t); K.circle(ctx, sx, H * 0.78 - 32, 5, Math.sin(t * 10) > 0 ? '#ef4444' : '#3b82f6');
      K.person(ctx, W - 30, H * 0.8, 0.6, { shirt: '#16a34a' }); K.person(ctx, 30, H * 0.8, 0.6, { shirt: '#9333ea' });
      K.pill(ctx, f((p.f * 340) / (340 - p.vs), 4) + ' Hz →', W - 70, H * 0.15, { size: 10 }); K.pill(ctx, '← ' + f((p.f * 340) / (340 + p.vs), 4) + ' Hz', 70, H * 0.15, { size: 10 });
    },
    predict: { q: 'An ambulance siren passes you. The pitch you hear…', options: ['rises as it passes', 'drops as it passes', 'stays the same'], answer: 1, why: 'Higher while approaching, lower while moving away, so the pitch drops as it passes.' },
    practice() { const fq = R(300, 1000, 50), vs = R(10, 40, 5); return { q: `An ambulance siren makes ${fq} Hz and drives towards you at ${vs} m/s. Sound travels at 340 m/s. What frequency do you hear?`, answer: (fq * 340) / (340 - vs), unit: 'Hz', solution: ['f′ = f × v ÷ (v − vs)', `= ${fq} × 340 ÷ ${340 - vs}`, `= ${f((fq * 340) / (340 - vs))} Hz`] }; },
    learn: {
      words: 'Moving towards you: higher frequency. Moving away: lower.', analogy: 'Throwing balls every second while walking towards a friend: they arrive more often than once a second.',
      why: 'The Doppler effect measures speed without touching: police radar, weather radar, medical scans and the expanding universe.',
      used: [['Speed cameras', 'Police radar guns use the Doppler shift of reflected radio waves to measure car speeds.'], ['Weather radar', 'Doppler radar shows how fast rain clouds and storms are moving.'], ['Hubble and the universe', 'Light from distant galaxies is shifted to lower frequency, showing the universe is expanding.']],
      steps: ['Use v = 340 m/s in air.', 'Towards you: divide by (v − vs).', 'Away: divide by (v + vs).', 'Multiply by f.'], mistakes: ['Using + and − the wrong way round.'],
      ex: [
        ex('Kigali', 'Ambulance approaching', 'A 600 Hz siren comes towards you at 20 m/s. What do you hear?', { bg: 'out', items: [['road', 0.76], ['bus', 0.4, 0.8, 1, { color: '#f8fafc', move: 0.1 }], ['person', 0.88, 0.8, 0.9, { shirt: '#16a34a' }]] }, [['f', '600 Hz'], ['vs', '20 m/s']], '600 × 340 ÷ 320', 'Heard', 637.5, 'Hz', ['f′ = 600 × 340 ÷ (340 − 20)', '= 637.5 Hz']),
        ex('Kigali', 'Ambulance moving away', 'The same 600 Hz siren moves away at 20 m/s.', { bg: 'out', items: [['road', 0.76], ['bus', 0.6, 0.8, 1, { color: '#f8fafc' }], ['person', 0.1, 0.8, 0.9, { shirt: '#9333ea' }]] }, [['f', '600 Hz'], ['vs', '20 m/s away']], '600 × 340 ÷ 360', 'Heard', (600 * 340) / 360, 'Hz', ['f′ = 600 × 340 ÷ (340 + 20)', '≈ 566.7 Hz']),
        ex('Railway', 'A train horn', 'A 400 Hz train horn approaches at 30 m/s.', { bg: 'out', items: [['line', 0, 0.8, 1, 0.8, '#6b7280', 4], ['bus', 0.4, 0.8, 1.3, { color: '#dc2626', move: 0.1 }]] }, [['f', '400 Hz'], ['vs', '30 m/s']], '400 × 340 ÷ 310', 'Heard', (400 * 340) / 310, 'Hz', ['f′ = 400 × 340 ÷ 310', '≈ 438.7 Hz']),
      ],
    },
  });

  Q({
    id: 'power-loss', subject: 'physics', topic: 'Electricity · Transmission', year: 'S5', keywords: 'power loss transmission line high voltage grid I2R national grid',
    title: 'Power loss in power lines',
    formula: `${v('PL', 'P<sub>loss</sub>')} = ${v('I')}² ${v('R')} ,&nbsp; ${v('I')} = ${frac(v('Pt', 'P'), v('V'))}`,
    summary: 'Electricity is sent at very high voltage so the current is small. Since losses depend on I², a small current wastes far less energy as heat in the cables.',
    vars: [{ sym: 'P loss', v: 'PL', name: 'Power wasted as heat in cables', unit: 'kW' }, { sym: 'I', name: 'Current in the line', unit: 'A' }, { sym: 'R', name: 'Resistance of the line', unit: 'Ω' }, { sym: 'P', v: 'Pt', name: 'Power sent', unit: 'kW' }, { sym: 'V', name: 'Transmission voltage', unit: 'kV' }],
    params: [{ id: 'P', sym: 'P', label: 'Power sent', min: 100, max: 5000, step: 100, value: 2000, unit: 'kW' }, { id: 'V', sym: 'V', label: 'Line voltage', min: 1, max: 220, step: 1, value: 110, unit: 'kV' }, { id: 'R', sym: 'R', label: 'Line resistance', min: 1, max: 50, step: 1, value: 10, unit: 'Ω' }],
    x: 'V', y: (p) => ((p.P / p.V) ** 2 * p.R) / 1000, yLabel: 'power lost (kW)', yUnit: 'kW',
    calc: (p) => { const I = p.P / p.V, L = (I * I * p.R) / 1000; return { res: [['Current I', I, 'A'], ['Power lost', L, 'kW'], ['Percentage lost', (100 * L) / p.P, '%']], steps: [`I = ${p.P} kW ÷ ${p.V} kV = <b>${f(I)} A</b>`, `P loss = ${f(I)}² × ${p.R} = ${f(I * I * p.R)} W = <b>${f(L)} kW</b>`, `${f((100 * L) / p.P)} % of the power is wasted`] }; },
    art(ctx, W, H, p, t) {
      K.bg(ctx, W, H, { gy: 0.82 }); const I = p.P / p.V, loss = Math.min(1, (I * I * p.R) / 1000 / p.P * 5);
      [0.15, 0.5, 0.85].forEach((x) => { K.line(ctx, [[W * x - 12, H * 0.82], [W * x, H * 0.2], [W * x + 12, H * 0.82]], '#64748b', 2); K.line(ctx, [[W * x - 16, H * 0.28], [W * x + 16, H * 0.28]], '#64748b', 2); });
      ctx.strokeStyle = U.mix('#475569', '#ef4444', loss); ctx.lineWidth = 2 + loss * 3; ctx.beginPath(); ctx.moveTo(W * 0.15, H * 0.28); ctx.quadraticCurveTo(W * 0.32, H * 0.4, W * 0.5, H * 0.28); ctx.quadraticCurveTo(W * 0.68, H * 0.4, W * 0.85, H * 0.28); ctx.stroke();
      for (let k = 0; k < Math.min(12, Math.ceil(I / 5)); k++) { const ph = (t * 0.3 + k / 12) % 1; U.dot(ctx, W * (0.15 + ph * 0.7), H * 0.28 + Math.sin(ph * Math.PI * 2) ** 2 * H * 0.06, 3, '#facc15'); }
      K.pill(ctx, f((100 * (I * I * p.R) / 1000) / p.P, 3) + ' % lost', W / 2, H * 0.1, { size: 11, bg: loss > 0.3 ? '#fecaca' : '#bbf7d0' });
    },
    predict: { q: 'The voltage of a power line is doubled while sending the same power. The heat lost in the cables…', options: ['doubles', 'halves', 'falls to one quarter'], answer: 2, why: 'Doubling V halves I, and loss ∝ I², so loss becomes ¼.' },
    practice() { const Pk = R(500, 5000, 500), V = P([11, 33, 66, 110, 220]), Rr = R(2, 20, 1), I = Pk / V; return { q: `${Pk} kW is sent along a line of resistance ${Rr} Ω at ${V} kV. How much power is lost in the line (in kW)?`, answer: (I * I * Rr) / 1000, unit: 'kW', solution: [`I = ${Pk} ÷ ${V} = ${f(I)} A`, `P loss = I²R = ${f(I)}² × ${Rr}`, `= ${f((I * I * Rr) / 1000)} kW`] }; },
    learn: {
      words: 'Loss = I²R and I = P ÷ V, so higher voltage → much less loss.', analogy: 'Delivering water through a hose: a huge flow rubs against the walls and wastes energy; high pressure lets you send the same power with a small flow.',
      why: 'This is why national grids use transformers and pylons at 110 kV or 220 kV to carry electricity from power stations to towns.',
      used: [['Rwanda’s national grid', 'High-voltage lines (such as 110 kV and 220 kV) link hydro, methane and solar power plants to cities.'], ['The “War of the Currents”', 'Tesla and Westinghouse won the 1890s debate because AC could be stepped up to high voltage for long-distance transmission.'], ['Regional interconnectors', 'High-voltage lines connect East African countries so they can share electricity.']],
      steps: ['Find I = P ÷ V (use W and V, or kW and kV).', 'Square I and multiply by R.', 'Compare with the power sent.'], mistakes: ['Using P = V²/R with the full line voltage (that V is not across the cable).'],
      ex: [
        ex('Grid', 'Low vs high voltage', '1 000 kW is sent through 5 Ω cables at 10 kV. How much power is lost?', { bg: 'out', items: [['tower', 0.2, 0.25, '#64748b'], ['tower', 0.8, 0.25, '#64748b'], ['line', 0.2, 0.25, 0.8, 0.25, '#ef4444', 3]] }, [['I', '1 000 ÷ 10 = 100 A'], ['R', '5 Ω']], '100² × 5 ÷ 1 000', 'Power lost', 50, 'kW', ['P loss = 100² × 5 = 50 000 W', '= 50 kW (5 %)']),
        ex('Grid', 'Stepping up the voltage', 'The same 1 000 kW is now sent at 100 kV through 5 Ω.', { bg: 'out', items: [['tower', 0.2, 0.25, '#64748b'], ['tower', 0.8, 0.25, '#64748b'], ['line', 0.2, 0.25, 0.8, 0.25, '#16a34a', 2]] }, [['I', '1 000 ÷ 100 = 10 A'], ['R', '5 Ω']], '10² × 5 ÷ 1 000', 'Power lost', 0.5, 'kW', ['P loss = 10² × 5 = 500 W', '= 0.5 kW (0.05 %)']),
        ex('Village', 'Low-voltage line', 'A village line sends 50 kW at 0.4 kV through 0.5 Ω.', { bg: 'out', items: [['house', 0.2, 0.74, 1.1], ['house', 0.5, 0.74, 1.1], ['house', 0.8, 0.74, 1.1], ['line', 0.05, 0.35, 0.95, 0.35, '#475569', 2]] }, [['I', '50 ÷ 0.4 = 125 A'], ['R', '0.5 Ω']], '125² × 0.5 ÷ 1 000', 'Power lost', 7.8125, 'kW', ['P loss = 125² × 0.5', '= 7 812.5 W ≈ 7.8 kW']),
      ],
    },
  });

  Q({
    id: 'rate-law', subject: 'chemistry', topic: 'Kinetics · Rate equations', year: 'S5', keywords: 'rate law order rate constant concentration first second order kinetics',
    title: 'Rate equation',
    formula: `rate = ${v('k')}[${v('A')}]<sup>${v('n')}</sup>`,
    summary: 'The rate equation tells how the speed of a reaction depends on concentration. The order n is found by experiment: 0, 1 or 2.',
    vars: [{ sym: 'k', name: 'Rate constant', unit: '' }, { sym: '[A]', v: 'A', name: 'Concentration of reactant A', unit: 'mol/L' }, { sym: 'n', name: 'Order of reaction', unit: '' }],
    params: [{ id: 'k', sym: 'k', label: 'Rate constant', min: 0.01, max: 1, step: 0.01, value: 0.2, unit: '' }, { id: 'A', sym: '[A]', label: 'Concentration', min: 0.1, max: 2, step: 0.1, value: 1, unit: 'mol/L' }, { id: 'n', sym: 'n', label: 'Order', min: 0, max: 2, step: 1, value: 1, unit: '' }],
    x: 'A', y: (p) => p.k * p.A ** p.n, yLabel: 'rate (mol/L/s)', yUnit: '',
    calc: (p) => ({ res: [['Rate', p.k * p.A ** p.n, 'mol L⁻¹ s⁻¹'], ['If [A] doubles, rate ×', 2 ** p.n, '']], steps: [`rate = ${f(p.k)} × ${f(p.A)}^${p.n} = <b>${f(p.k * p.A ** p.n, 4)}</b>`, `order ${p.n}: doubling [A] multiplies the rate by 2^${p.n} = ${2 ** p.n}`] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#f0f9ff'); const nA = Math.round(p.A * 20), r = U.seeded(5), rate = p.k * p.A ** p.n;
      K.rr(ctx, 20, 20, W - 40, H - 60, 10, 'rgba(255,255,255,.7)', '#94a3b8');
      for (let i = 0; i < nA; i++) { const x = 30 + ((r() * (W - 60) + t * 40 * (r() - 0.5)) % (W - 60) + (W - 60)) % (W - 60), y = 30 + ((r() * (H - 80) + t * 30 * (r() - 0.5)) % (H - 80) + (H - 80)) % (H - 80); const flash = Math.sin(t * 4 + i * 1.7) > 1 - rate * 0.8; K.circle(ctx, x, y, 5, flash ? '#f59e0b' : '#3b82f6', null); }
      K.pill(ctx, 'rate = ' + f(rate, 3), W / 2, H - 20, { size: 11 });
    },
    predict: { q: 'A reaction is second order in A. You double [A]. The rate becomes…', options: ['2 times faster', '4 times faster', 'unchanged'], answer: 1, why: 'rate ∝ [A]², and 2² = 4.' },
    practice() { const k = R(0.05, 0.9, 0.05), A = R(0.2, 2, 0.1), n = R(0, 2, 1); return P([0, 1]) ? { q: `rate = k[A]^${n} with k = ${f(k)} and [A] = ${f(A)} mol/L. Find the rate.`, answer: k * A ** n, unit: 'mol L⁻¹ s⁻¹', solution: [`rate = ${f(k)} × ${f(A)}^${n}`, `= ${f(k * A ** n, 4)}`] } : { q: `A reaction is order ${n} in A. By what factor does the rate change if [A] is tripled?`, answer: 3 ** n, unit: '×', solution: [`factor = 3^${n}`, `= ${3 ** n}`] }; },
    learn: {
      words: 'rate = k × concentration^order.', analogy: 'For a second-order reaction, two particles must meet; doubling the crowd makes meetings four times as common.',
      why: 'Rate equations let chemists predict how fast medicines break down, how long pollutants last and how to speed up factory reactions.',
      used: [['Medicine shelf life', 'Drug makers use rate laws to set expiry dates by measuring how fast the active ingredient breaks down.'], ['Ozone chemistry', 'Rate equations explained how CFC chemicals destroy ozone, leading to the 1987 Montreal Protocol.'], ['Alcohol in the body', 'The liver removes alcohol at a nearly constant rate (zero order), which is why it takes hours to clear.']],
      steps: ['Write rate = k[A]^n.', 'Put in k, [A] and n.', 'For comparisons, the factor is (change in [A])^n.'], mistakes: ['Assuming the order equals the number in the balanced equation.'],
      ex: [
        ex('Pharmacy', 'Medicine breaking down', 'A medicine breaks down at first order with k = 0.02 per day. Its concentration is 5 mg/mL. What is the rate?', { bg: 'room', items: [['box', 0.3, 0.45, 0.14, 0.3, '#fecaca', 'medicine'], ['person', 0.75, 0.78, 1, { shirt: '#f8fafc' }]] }, [['k', '0.02 /day'], ['[A]', '5 mg/mL'], ['n', '1']], '0.02 × 5', 'Rate', 0.1, 'mg/mL per day', ['rate = 0.02 × 5¹', '= 0.1 mg/mL per day']),
        ex('School lab', 'Second-order reaction', 'rate = 0.5[A]². What is the rate when [A] = 0.4 mol/L?', { bg: 'lab', items: [['box', 0.35, 0.45, 0.2, 0.3, '#ddd6fe', 'A'], ['person', 0.8, 0.78, 1, { shirt: '#ffffff' }]] }, [['k', '0.5'], ['[A]', '0.4'], ['n', '2']], '0.5 × 0.4²', 'Rate', 0.08, 'mol/L/s', ['rate = 0.5 × 0.16', '= 0.08 mol/L/s']),
        ex('Factory', 'Tripling concentration', 'A first-order reaction runs at 0.03 mol/L/s. The concentration is tripled.', { bg: 'room', items: [['box', 0.25, 0.3, 0.3, 0.45, '#e0f2fe', 'reactor'], ['person', 0.8, 0.78, 1, { shirt: '#16a34a' }]] }, [['Old rate', '0.03'], ['Factor', '3¹ = 3']], '0.03 × 3', 'New rate', 0.09, 'mol/L/s', ['order 1 → ×3', '= 0.09 mol/L/s']),
      ],
    },
  });

  Q({
    id: 'binomial', subject: 'computing', topic: 'Mathematics · Probability', year: 'S5', keywords: 'binomial distribution probability trials success combinations',
    title: 'Binomial probability',
    formula: `P(X = ${v('k')}) = <sup>${v('n')}</sup>C<sub>${v('k')}</sub> ${v('p')}<sup>${v('k')}</sup>(1 − ${v('p')})<sup>${v('n')} − ${v('k')}</sup>`,
    summary: 'The chance of exactly k successes in n independent tries, when each try succeeds with probability p.',
    vars: [{ sym: 'n', name: 'Number of trials', unit: '' }, { sym: 'k', name: 'Number of successes wanted', unit: '' }, { sym: 'p', name: 'Chance of success each time', unit: '' }],
    params: [{ id: 'n', sym: 'n', label: 'Trials', min: 1, max: 20, step: 1, value: 10, unit: '' }, { id: 'k', sym: 'k', label: 'Successes', min: 0, max: 20, step: 1, value: 7, unit: '' }, { id: 'p', sym: 'p', label: 'Chance each time', min: 0.05, max: 0.95, step: 0.05, value: 0.7, unit: '' }],
    x: 'p', y: (p) => binom(p.n, Math.min(p.k, p.n), p.p), yLabel: 'P(X = k)', yUnit: '',
    calc: (p) => { const k = Math.min(p.k, p.n), pr = binom(p.n, k, p.p); return { res: [['P(X = k)', pr, ''], ['Expected successes np', p.n * p.p, ''], ['nCk', comb(p.n, k), '']], steps: [`${p.n}C${k} = ${comb(p.n, k)}`, `P = ${comb(p.n, k)} × ${f(p.p)}^${k} × ${f(1 - p.p)}^${p.n - k}`, `= <b>${f(pr, 4)}</b>`, p.k > p.n ? '!k cannot be more than n; using k = n.' : ''].filter(Boolean) }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#f5f3ff'); const n = p.n, bw = (W - 30) / (n + 1), base = H - 26, mx = Math.max(...Array.from({ length: n + 1 }, (_, i) => binom(n, i, p.p)));
      for (let i = 0; i <= n; i++) { const h = (binom(n, i, p.p) / mx) * (H - 70); K.rr(ctx, 15 + i * bw + 1, base - h, bw - 2, h, 2, i === Math.min(p.k, n) ? '#7c3aed' : '#c4b5fd', null); if (n <= 12 || i % 2 === 0) K.text(ctx, String(i), 15 + i * bw + bw / 2, base + 10, { size: 9, align: 'center' }); }
      K.pill(ctx, 'P = ' + f(binom(n, Math.min(p.k, n), p.p), 3), W / 2, 18, { size: 11 }); void t;
    },
    predict: { q: 'A fair coin is tossed 4 times. Which is most likely?', options: ['0 heads', '2 heads', '4 heads'], answer: 1, why: 'P(2) = 6 × 0.5⁴ = 0.375, bigger than P(0) = P(4) = 0.0625.' },
    practice() { const n = R(3, 8, 1), k = R(0, n, 1), p = P([0.2, 0.25, 0.5, 0.6, 0.8]); return { q: `A test has ${n} independent tries, each with success probability ${p}. Find P(exactly ${k} successes).`, answer: binom(n, k, p), unit: '', tol: 0.02, abs: 0.0005, solution: [`${n}C${k} = ${comb(n, k)}`, `P = ${comb(n, k)} × ${p}^${k} × ${f(1 - p)}^${n - k}`, `= ${f(binom(n, k, p), 4)}`] }; },
    learn: {
      words: 'Choose which tries succeed, times the chance of those successes and failures.', analogy: 'Tossing a coin 10 times: there are many orders that give 7 heads; nCk counts them.',
      why: 'Binomial probability is used in quality control, medicine trials, genetics and sports predictions.',
      used: [['Quality control', 'Factories test samples and use binomial probability to decide if a whole batch is good.'], ['Genetics', 'Mendel’s pea experiments follow binomial patterns: each child has a fixed chance of inheriting a trait.'], ['Vaccine trials', 'Researchers compare how many people in each group fall ill, using binomial models.']],
      steps: ['Check: fixed n, two outcomes, same p, independent.', 'Find nCk.', 'Multiply by p^k and (1 − p)^(n − k).'], mistakes: ['Forgetting nCk.', 'Using p for failures too.'],
      ex: [
        ex('Football', 'Penalty kicks', 'A player scores 80 % of penalties. What is the chance of scoring exactly 4 of 5?', { bg: 'out', items: [['ball', 0.45, 0.75], ['person', 0.3, 0.8, 1, { shirt: '#1d4ed8' }], ['box', 0.65, 0.4, 0.3, 0.35, 'rgba(255,255,255,.4)', 'goal']] }, [['n', '5'], ['k', '4'], ['p', '0.8']], '5 × 0.8⁴ × 0.2', 'Probability', binom(5, 4, 0.8), '', ['5C4 = 5', '5 × 0.4096 × 0.2', '≈ 0.4096']),
        ex('Factory', 'Faulty bulbs', '10 % of bulbs are faulty. In a box of 6, what is the chance none are faulty?', { bg: 'room', items: [['bulb', 0.3, 0.45, 9, { glow: 0.8 }], ['bulb', 0.45, 0.45, 9, { glow: 0.8 }], ['bulb', 0.6, 0.45, 9, { glow: 0.8 }], ['person', 0.85, 0.78, 1, { shirt: '#16a34a' }]] }, [['n', '6'], ['k', '0 faulty'], ['p', '0.1']], '0.9⁶', 'Probability', binom(6, 0, 0.1), '', ['P = 0.9⁶', '≈ 0.531']),
        ex('Farm', 'Seeds sprouting', 'Each seed sprouts with probability 0.6. Out of 4 seeds, what is P(exactly 2 sprout)?', { bg: 'field', items: [['tree', 0.25, 0.8, 0.4], ['tree', 0.45, 0.8, 0.4], ['person', 0.75, 0.8, 1, { shirt: '#a16207' }], ['sun', 0.88, 0.15]] }, [['n', '4'], ['k', '2'], ['p', '0.6']], '6 × 0.6² × 0.4²', 'Probability', binom(4, 2, 0.6), '', ['4C2 = 6', '6 × 0.36 × 0.16', '= 0.3456']),
      ],
    },
  });
  function comb(n, k) { let c = 1; for (let i = 1; i <= k; i++) c = (c * (n - k + i)) / i; return Math.round(c); }
  function binom(n, k, p) { return comb(n, k) * p ** k * (1 - p) ** (n - k); }

  /* ======================= SENIOR 6 ======================= */
  Q({
    id: 'induction', subject: 'physics', topic: 'Electromagnetism · Induction', year: 'S6', keywords: 'faraday law induction emf generator flux coil turns dynamo',
    title: 'Faraday’s law of induction',
    formula: `${v('E', 'ε')} = ${v('N')} × ${frac('Δ(' + v('B') + v('A') + ')', v('t', 'Δt'))}`,
    summary: 'Changing the magnetic field through a coil makes a voltage. More turns, a stronger field, a bigger coil or a faster change all give more voltage.',
    vars: [{ sym: 'ε', v: 'E', name: 'Induced e.m.f.', unit: 'V' }, { sym: 'N', name: 'Number of turns', unit: '' }, { sym: 'B', name: 'Change in field', unit: 'T' }, { sym: 'A', name: 'Coil area', unit: 'm²' }, { sym: 'Δt', v: 't', name: 'Time of the change', unit: 's' }],
    params: [{ id: 'N', sym: 'N', label: 'Turns', min: 10, max: 1000, step: 10, value: 200, unit: '' }, { id: 'B', sym: 'B', label: 'Change in field', min: 0.05, max: 1.5, step: 0.05, value: 0.5, unit: 'T' }, { id: 'A', sym: 'A', label: 'Coil area', min: 0.001, max: 0.05, step: 0.001, value: 0.01, unit: 'm²' }, { id: 't', sym: 'Δt', label: 'Time of change', min: 0.01, max: 1, step: 0.01, value: 0.1, unit: 's' }],
    x: 't', y: (p) => (p.N * p.B * p.A) / p.t, yLabel: 'e.m.f. (V)', yUnit: 'V',
    calc: (p) => ({ res: [['Induced e.m.f.', (p.N * p.B * p.A) / p.t, 'V'], ['Flux change per turn', p.B * p.A, 'Wb']], steps: [`ΔΦ = ${f(p.B)} × ${f(p.A, 3)} = ${f(p.B * p.A, 4)} Wb`, `ε = ${p.N} × ${f(p.B * p.A, 4)} ÷ ${f(p.t)} = <b>${f((p.N * p.B * p.A) / p.t, 4)} V</b>`] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#f8fafc'); const cx = W * 0.6, cy = H / 2, sp = 1 / p.t, mx = cx - 70 + Math.sin(t * sp * 0.6) * 40;
      for (let i = 0; i < 8; i++) { ctx.strokeStyle = '#b45309'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(cx + i * 6, cy, 10, 34, 0, 0, 7); ctx.stroke(); }
      K.rr(ctx, mx - 30, cy - 10, 30, 20, 3, '#dc2626'); K.rr(ctx, mx, cy - 10, 30, 20, 3, '#2563eb');
      const emf = (p.N * p.B * p.A) / p.t, swing = Math.cos(t * sp * 0.6) * Math.min(1, emf / 20);
      K.circle(ctx, W * 0.85, H * 0.2, 20, '#fff'); U.line(ctx, [[W * 0.85, H * 0.2 + 8], [W * 0.85 + Math.sin(swing) * 16, H * 0.2 - 12]], '#dc2626', 2);
      K.pill(ctx, 'ε = ' + f(emf, 3) + ' V', W / 2, H - 16, { size: 11 });
    },
    predict: { q: 'You push a magnet into a coil twice as fast. The induced voltage…', options: ['doubles', 'halves', 'stays the same'], answer: 0, why: 'Same flux change in half the time: ε = NΔΦ/Δt doubles.' },
    practice() { const N = R(50, 800, 50), B = R(0.1, 1, 0.1), A = R(0.002, 0.03, 0.002), t = R(0.05, 0.5, 0.05); return { q: `A coil of ${N} turns and area ${f(A, 3)} m² has the field through it change by ${f(B)} T in ${f(t)} s. Find the induced e.m.f.`, answer: (N * B * A) / t, unit: 'V', solution: [`ΔΦ = ${f(B)} × ${f(A, 3)} = ${f(B * A, 4)} Wb`, `ε = ${N} × ${f(B * A, 4)} ÷ ${f(t)}`, `= ${f((N * B * A) / t, 4)} V`] }; },
    learn: {
      words: 'Voltage = turns × change in flux ÷ time.', analogy: 'Like a water wheel: the faster the river changes past it, the more work you get.',
      why: 'Almost all electricity is generated this way: hydro, thermal and wind generators spin magnets near coils.',
      used: [['Hydropower stations', 'Turbines on rivers spin magnets inside coils, inducing the voltage that feeds the grid.'], ['Faraday’s discovery (1831)', 'Michael Faraday moved a magnet into a coil and saw a meter flick: the start of electric generators.'], ['Wireless phone charging', 'A changing field in the charging pad induces current in a coil inside the phone.']],
      steps: ['Find the change in flux: ΔB × A.', 'Multiply by N.', 'Divide by the time.'], mistakes: ['Forgetting to change cm² to m².', 'Forgetting N.'],
      ex: [
        ex('School lab', 'Magnet into a coil', 'A 500-turn coil of area 0.004 m² has its field go from 0 to 0.3 T in 0.2 s.', { bg: 'lab', items: [['circle', 0.5, 0.45, 26, '#d97706'], ['box', 0.2, 0.42, 0.15, 0.08, '#dc2626'], ['person', 0.85, 0.78, 1, { shirt: '#ffffff' }]] }, [['N', '500'], ['ΔΦ', '0.3 × 0.004 = 0.0012 Wb'], ['Δt', '0.2 s']], '500 × 0.0012 ÷ 0.2', 'e.m.f.', 3, 'V', ['ε = 500 × 0.0012 ÷ 0.2', '= 3 V']),
        ex('Bicycle', 'Dynamo light', 'A dynamo coil has 300 turns, area 0.002 m²; the field changes by 0.4 T every 0.02 s.', { bg: 'night', items: [['circle', 0.4, 0.75, 18, '#374151'], ['bulb', 0.7, 0.5, 8], ['person', 0.4, 0.7, 0.9, { shirt: '#db2777' }]] }, [['N', '300'], ['ΔΦ', '0.0008 Wb'], ['Δt', '0.02 s']], '300 × 0.0008 ÷ 0.02', 'e.m.f.', 12, 'V', ['ε = 300 × 0.0008 ÷ 0.02', '= 12 V']),
        ex('Phone', 'Wireless charger', 'A phone coil has 20 turns, area 0.001 m²; the field changes by 0.01 T in 0.000005 s.', { bg: 'room', items: [['phone', 0.45, 0.5, 1.4], ['box', 0.35, 0.7, 0.2, 0.05, '#1f2937']] }, [['N', '20'], ['ΔΦ', '0.00001 Wb'], ['Δt', '0.000005 s']], '20 × 0.00001 ÷ 0.000005', 'e.m.f.', 40, 'V', ['ε = 20 × 0.00001 ÷ 0.000005', '= 40 V peak']),
      ],
    },
  });

  Q({
    id: 'de-broglie', subject: 'physics', topic: 'Modern physics · Wave–particle duality', year: 'S6', keywords: 'de broglie wavelength electron matter wave momentum electron microscope',
    title: 'De Broglie wavelength',
    formula: `${v('L', 'λ')} = ${frac(v('h'), v('m') + v('vv', 'v'))}`,
    summary: 'Moving particles behave like waves. Their wavelength is Planck’s constant divided by their momentum. For electrons it is tiny, about the size of atoms.',
    vars: [{ sym: 'λ', v: 'L', name: 'Wavelength', unit: 'm' }, { sym: 'h', name: 'Planck’s constant 6.63×10⁻³⁴', unit: 'J s' }, { sym: 'm', name: 'Mass (electron 9.11×10⁻³¹ kg)', unit: 'kg' }, { sym: 'v', v: 'vv', name: 'Speed', unit: 'm/s' }],
    params: [{ id: 'V', label: 'Accelerating voltage', min: 10, max: 10000, step: 10, value: 100, unit: 'V' }],
    x: 'V', y: (p) => 6.63e-34 / Math.sqrt(2 * 9.11e-31 * 1.6e-19 * p.V) * 1e9, yLabel: 'λ (nm)', yUnit: 'nm',
    calc: (p) => { const vv = Math.sqrt((2 * 1.6e-19 * p.V) / 9.11e-31), lam = 6.63e-34 / (9.11e-31 * vv); return { res: [['Electron speed', vv, 'm/s'], ['Wavelength', lam * 1e9, 'nm']], steps: [`½mv² = eV → v = √(2 × 1.6×10⁻¹⁹ × ${p.V} ÷ 9.11×10⁻³¹) = ${f(vv, 3)} m/s`, `λ = 6.63×10⁻³⁴ ÷ (9.11×10⁻³¹ × ${f(vv, 3)}) = <b>${f(lam * 1e9, 4)} nm</b>`, '!Atoms are about 0.1–0.3 nm apart, so electrons diffract from crystals.'] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#0f172a'); const lam = 6.63e-34 / Math.sqrt(2 * 9.11e-31 * 1.6e-19 * p.V) * 1e9, wl = Math.max(6, Math.min(80, lam * 200));
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2; ctx.beginPath(); for (let x = 10; x < W * 0.6; x += 2) { const y = H / 2 + Math.sin((x - t * 80) / wl * Math.PI * 2) * 18; x === 10 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
      for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) U.dot(ctx, W * 0.65 + i * 12, H / 2 - 30 + j * 12, 3, '#fbbf24');
      K.pill(ctx, 'λ = ' + f(lam, 3) + ' nm', W / 2, H - 16, { size: 11 });
    },
    predict: { q: 'If an electron moves faster, its wavelength…', options: ['gets longer', 'gets shorter', 'does not change'], answer: 1, why: 'λ = h/(mv): bigger speed means bigger momentum and a shorter wavelength.' },
    practice() { const vv = R(1, 9, 1) * 10 ** R(5, 6, 1); return { q: `An electron (m = 9.11×10⁻³¹ kg) moves at ${f(vv, 3)} m/s. Find its de Broglie wavelength in nm. (h = 6.63×10⁻³⁴ J s)`, answer: (6.63e-34 / (9.11e-31 * vv)) * 1e9, unit: 'nm', solution: ['λ = h ÷ (mv)', `= 6.63×10⁻³⁴ ÷ (9.11×10⁻³¹ × ${f(vv, 3)})`, `= ${f((6.63e-34 / (9.11e-31 * vv)) * 1e9, 4)} nm`] }; },
    learn: {
      words: 'Wavelength = h ÷ momentum.', analogy: 'A heavy, fast lorry has an impossibly small wavelength; a light electron has one big enough to bounce off atoms like light off a grating.',
      why: 'Electron waves let us see things far smaller than light can show, such as viruses and the atoms in materials.',
      used: [['Electron microscopes', 'Their short electron wavelengths show viruses and cell parts thousands of times smaller than light microscopes can.'], ['Davisson–Germer experiment (1927)', 'Electrons fired at a nickel crystal diffracted like waves, confirming de Broglie’s idea.'], ['Computer chips', 'Electron-beam machines draw tiny patterns when making chips and check them for defects.']],
      steps: ['Find the speed (or use ½mv² = eV).', 'Multiply by mass for momentum.', 'Divide h by the momentum.'], mistakes: ['Using the proton mass for an electron.', 'Forgetting to convert m to nm (× 10⁹).'],
      ex: [
        ex('Research lab', 'Electron microscope', 'Electrons move at 2×10⁷ m/s. What is their wavelength in nm?', { bg: 'lab', items: [['box', 0.3, 0.2, 0.2, 0.55, '#cbd5e1', 'microscope'], ['person', 0.75, 0.78, 1, { shirt: '#ffffff' }]] }, [['m', '9.11×10⁻³¹ kg'], ['v', '2×10⁷ m/s']], '6.63×10⁻³⁴ ÷ (9.11×10⁻³¹ × 2×10⁷)', 'Wavelength', (6.63e-34 / (9.11e-31 * 2e7)) * 1e9, 'nm', ['p = 1.822×10⁻²³ kg m/s', 'λ ≈ 3.64×10⁻¹¹ m', '≈ 0.0364 nm']),
        ex('School lab', 'Slow electron', 'An electron moves at 1×10⁶ m/s. What is its wavelength in nm?', { bg: 'lab', items: [['circle', 0.4, 0.45, 8, '#38bdf8'], ['person', 0.8, 0.78, 1, { shirt: '#ffffff' }]] }, [['v', '1×10⁶ m/s']], '6.63×10⁻³⁴ ÷ 9.11×10⁻²⁵', 'Wavelength', (6.63e-34 / 9.11e-25) * 1e9, 'nm', ['λ = 7.28×10⁻¹⁰ m', '≈ 0.728 nm']),
        ex('Sports', 'A football', 'A 0.45 kg football moves at 20 m/s. What is its wavelength (in m)?', { bg: 'out', items: [['ball', 0.5, 0.6, { hop: 0.2 }], ['person', 0.3, 0.8, 1, { shirt: '#dc2626' }]] }, [['m', '0.45 kg'], ['v', '20 m/s']], '6.63×10⁻³⁴ ÷ 9', 'Wavelength', 6.63e-34 / 9, 'm', ['λ = 6.63×10⁻³⁴ ÷ 9', '≈ 7.4×10⁻³⁵ m (far too small to notice)']),
      ],
    },
  });

  Q({
    id: 'cell-emf', subject: 'chemistry', topic: 'Electrochemistry · Cells', year: 'S6', keywords: 'electrode potential cell emf cathode anode daniell cell standard potential',
    title: 'Cell e.m.f. from electrode potentials',
    formula: `${v('E', 'E°<sub>cell</sub>')} = ${v('c', 'E°<sub>cathode</sub>')} − ${v('a', 'E°<sub>anode</sub>')}`,
    summary: 'Every metal has a standard electrode potential. Join two half-cells: the one with the higher potential becomes the cathode, and the difference is the cell voltage.',
    vars: [{ sym: 'E° cell', v: 'E', name: 'Cell voltage', unit: 'V' }, { sym: 'E° cathode', v: 'c', name: 'Potential of the positive electrode (reduction)', unit: 'V' }, { sym: 'E° anode', v: 'a', name: 'Potential of the negative electrode (oxidation)', unit: 'V' }],
    params: [{ id: 'c', sym: 'E° cathode', label: 'Cathode potential', min: -1, max: 1, step: 0.01, value: 0.34, unit: 'V', display: (q) => f(q, 3) + ' V' + ({ 0.34: ' (Cu)', 0.8: ' (Ag)', 0: ' (H₂)' }[q] || '') }, { id: 'a', sym: 'E° anode', label: 'Anode potential', min: -3, max: 0.5, step: 0.01, value: -0.76, unit: 'V', display: (q) => f(q, 3) + ' V' + ({ '-0.76': ' (Zn)', '-0.44': ' (Fe)', '-2.37': ' (Mg)' }[q] || '') }],
    x: 'a', y: (p) => p.c - p.a, yLabel: 'E° cell (V)', yUnit: 'V',
    calc: (p) => { const E = p.c - p.a; return { res: [['E° cell', E, 'V'], ['ΔG° (2 electrons)', (-2 * 96500 * E) / 1000, 'kJ/mol'], ['Feasible?', E > 0 ? 'yes' : 'no', '']], steps: [`E° = ${f(p.c, 3)} − (${f(p.a, 3)}) = <b>${f(E, 3)} V</b>`, `ΔG° = −nFE = −2 × 96 500 × ${f(E, 3)} = ${f((-2 * 96500 * E) / 1000)} kJ/mol`] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#f8fafc'); const E = p.c - p.a;
      [[0.08, '#e0f2fe', 'anode'], [0.56, '#dbeafe', 'cathode']].forEach(([x, c, l]) => { K.rr(ctx, W * x, H * 0.45, W * 0.36, H * 0.42, 6, c, '#475569'); K.rr(ctx, W * x + W * 0.15, H * 0.32, W * 0.06, H * 0.45, 2, l === 'anode' ? '#94a3b8' : '#b45309'); K.text(ctx, l, W * x + W * 0.18, H * 0.92, { size: 10, align: 'center' }); });
      K.line(ctx, [[W * 0.26, H * 0.32], [W * 0.26, H * 0.15], [W * 0.74, H * 0.15], [W * 0.74, H * 0.32]], '#475569', 2); if (E > 0) for (let k = 0; k < 5; k++) { const ph = (t * 0.4 * E + k / 5) % 1; U.dot(ctx, W * 0.26 + ph * W * 0.48, H * 0.15, 3, '#2563eb'); }
      K.rr(ctx, W * 0.4, H * 0.07, W * 0.2, H * 0.16, 4, '#1f2937'); K.text(ctx, f(E, 3) + ' V', W / 2, H * 0.15, { color: '#4ade80', size: 11, align: 'center' });
      K.rr(ctx, W * 0.38, H * 0.5, W * 0.24, H * 0.06, 6, '#fde68a', '#a16207', 1);
    },
    predict: { q: 'Zn²⁺/Zn is −0.76 V and Cu²⁺/Cu is +0.34 V. What is the voltage of the zinc–copper (Daniell) cell?', options: ['0.42 V', '1.10 V', '−1.10 V'], answer: 1, why: 'E° = 0.34 − (−0.76) = 1.10 V. Copper is the cathode.' },
    practice() { const M = [['Mg', -2.37], ['Zn', -0.76], ['Fe', -0.44], ['Pb', -0.13], ['Cu', 0.34], ['Ag', 0.8]]; let a = P(M), c = P(M); while (a === c) c = P(M); if (a[1] > c[1]) [a, c] = [c, a]; return { q: `Find E° for a cell made from ${a[0]} (E° = ${a[1]} V) and ${c[0]} (E° = ${c[1]} V).`, answer: c[1] - a[1], unit: 'V', tol: 0.01, solution: [`cathode = ${c[0]} (higher E°)`, `E° = ${c[1]} − (${a[1]})`, `= ${f(c[1] - a[1], 3)} V`] }; },
    learn: {
      words: 'Cell voltage = cathode potential − anode potential.', analogy: 'Like water flowing from a high tank to a low tank: the bigger the height difference, the stronger the flow.',
      why: 'It predicts battery voltages, which metals corrode, and which reactions in a cell can happen.',
      used: [['Batteries', 'Every battery, from torch cells to lithium phone batteries, is designed by choosing electrode pairs with a large E° difference.'], ['Galvanising', 'Zinc (more negative) is coated on iron roofing sheets so zinc corrodes instead of the iron.'], ['Daniell cell (1836)', 'John Daniell’s zinc–copper cell gave a steady 1.1 V and powered early telegraph networks.']],
      steps: ['Look up both E° values.', 'The higher E° is the cathode.', 'Subtract: cathode − anode.', 'Positive E° → the cell works.'], mistakes: ['Subtracting the wrong way and getting a negative voltage.', 'Multiplying E° by the number of electrons (do not!).'],
      ex: [
        ex('School lab', 'Daniell cell', 'Zinc (−0.76 V) and copper (+0.34 V) half-cells are joined.', { bg: 'lab', items: [['box', 0.1, 0.5, 0.3, 0.3, '#e0f2fe', 'Zn'], ['box', 0.55, 0.5, 0.3, 0.3, '#93c5fd', 'Cu'], ['line', 0.25, 0.5, 0.25, 0.2, '#475569', 2], ['line', 0.7, 0.5, 0.7, 0.2, '#475569', 2], ['line', 0.25, 0.2, 0.7, 0.2, '#475569', 2]] }, [['Cathode', 'Cu +0.34 V'], ['Anode', 'Zn −0.76 V']], '0.34 − (−0.76)', 'E° cell', 1.1, 'V', ['E° = 0.34 + 0.76', '= 1.10 V']),
        ex('Jewellery', 'Silver and copper', 'A cell is made from copper (+0.34 V) and silver (+0.80 V).', { bg: 'room', items: [['circle', 0.35, 0.5, 14, '#d1d5db'], ['circle', 0.6, 0.5, 14, '#b45309'], ['person', 0.85, 0.78, 1, { shirt: '#7c3aed' }]] }, [['Cathode', 'Ag +0.80 V'], ['Anode', 'Cu +0.34 V']], '0.80 − 0.34', 'E° cell', 0.46, 'V', ['E° = 0.80 − 0.34', '= 0.46 V']),
        ex('Roofing', 'Zinc protecting iron', 'Zinc (−0.76 V) on iron (−0.44 V) roofing: what is E° for the zinc–iron cell?', { bg: 'out', items: [['house', 0.4, 0.74, 1.8, { roof: '#9ca3af' }], ['rain', 0.2, 0.1], ['cloud', 0.2, 0.08]] }, [['Cathode', 'Fe −0.44 V'], ['Anode', 'Zn −0.76 V']], '−0.44 − (−0.76)', 'E° cell', 0.32, 'V', ['E° = −0.44 + 0.76', '= 0.32 V → zinc corrodes first']),
      ],
    },
  });

  Q({
    id: 'buffer', subject: 'chemistry', topic: 'Acids and bases · Buffers', year: 'S6', keywords: 'buffer henderson hasselbalch pKa pH blood weak acid conjugate base',
    title: 'Buffer solutions',
    formula: `pH = ${v('pK', 'pK<sub>a</sub>')} + log ${frac('[' + v('b', 'A⁻') + ']', '[' + v('a', 'HA') + ']')}`,
    summary: 'A buffer is a weak acid mixed with its salt. It keeps the pH almost constant when small amounts of acid or alkali are added.',
    vars: [{ sym: 'pKa', v: 'pK', name: 'Strength of the weak acid', unit: '' }, { sym: '[A⁻]', v: 'b', name: 'Concentration of the salt (conjugate base)', unit: 'mol/L' }, { sym: '[HA]', v: 'a', name: 'Concentration of the weak acid', unit: 'mol/L' }],
    params: [{ id: 'pK', sym: 'pKa', label: 'pKa', min: 3, max: 10, step: 0.05, value: 4.75, unit: '', display: (q) => f(q, 3) + (q === 4.75 ? ' (ethanoic acid)' : q === 6.35 ? ' (carbonic acid)' : '') }, { id: 'b', sym: '[A⁻]', label: 'Salt concentration', min: 0.01, max: 1, step: 0.01, value: 0.2, unit: 'mol/L' }, { id: 'a', sym: '[HA]', label: 'Acid concentration', min: 0.01, max: 1, step: 0.01, value: 0.1, unit: 'mol/L' }],
    x: 'b', y: (p) => p.pK + log10(p.b / p.a), yLabel: 'pH', yUnit: '',
    calc: (p) => ({ res: [['pH', p.pK + log10(p.b / p.a), ''], ['Ratio [A⁻]/[HA]', p.b / p.a, '']], steps: [`pH = ${f(p.pK, 3)} + log(${f(p.b)} ÷ ${f(p.a)})`, `= ${f(p.pK, 3)} + ${f(log10(p.b / p.a), 3)} = <b>${f(p.pK + log10(p.b / p.a), 3)}</b>`, '!Equal acid and salt → pH = pKa.'] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#f8fafc'); const pH = p.pK + log10(p.b / p.a), hue = Math.max(0, Math.min(270, ((pH - 1) / 13) * 270));
      ctx.fillStyle = `hsl(${hue},75%,60%)`; K.rr(ctx, W * 0.25, H * 0.3, W * 0.5, H * 0.5, 10, `hsl(${hue},75%,62%)`, '#475569');
      const k = (t * 0.6) % 1; K.drop(ctx, W / 2, H * 0.1 + k * H * 0.2, 5, k < 0.5 ? '#ef4444' : '#3b82f6');
      for (let x = 0; x < W - 20; x += 2) { const ph = 1 + (x / (W - 20)) * 13; ctx.fillStyle = `hsl(${((ph - 1) / 13) * 270},75%,55%)`; ctx.fillRect(10 + x, H - 18, 2, 8); }
      U.dot(ctx, 10 + ((pH - 1) / 13) * (W - 20), H - 14, 5, '#111827'); K.pill(ctx, 'pH ' + f(pH, 3), W / 2, H * 0.55, { size: 12 });
    },
    predict: { q: 'A buffer has equal concentrations of ethanoic acid and sodium ethanoate (pKa 4.75). Its pH is…', options: ['7', '4.75', '2.4'], answer: 1, why: 'log(1) = 0, so pH = pKa = 4.75.' },
    practice() { const pK = P([4.75, 4.2, 6.35, 7.2, 9.25]), a = R(0.05, 0.5, 0.05), b = R(0.05, 0.5, 0.05); return { q: `A buffer contains ${f(a)} mol/L weak acid (pKa ${pK}) and ${f(b)} mol/L of its salt. Find the pH.`, answer: pK + log10(b / a), unit: '', tol: 0.01, solution: [`pH = ${pK} + log(${f(b)} ÷ ${f(a)})`, `= ${pK} + ${f(log10(b / a), 3)}`, `= ${f(pK + log10(b / a), 3)}`] }; },
    learn: {
      words: 'pH = pKa + log(salt ÷ acid).', analogy: 'A buffer is like a shock absorber on a motorcycle: bumps (added acid or alkali) hardly move the rider (the pH).',
      why: 'Buffers keep blood, medicines, foods and laboratory reactions at a safe, steady pH.',
      used: [['Blood', 'The carbonic acid/hydrogencarbonate buffer keeps blood pH close to 7.4; small changes can be life-threatening.'], ['Medicines and eye drops', 'Drops and injections are buffered so they do not sting or harm tissue.'], ['Fermentation and food', 'Food makers buffer yoghurt, drinks and sauces to control taste and stop spoilage.']],
      steps: ['Find pKa of the weak acid.', 'Divide salt concentration by acid concentration.', 'Take log₁₀ and add to pKa.'], mistakes: ['Putting acid on top of the fraction.', 'Using natural log instead of log₁₀.'],
      ex: [
        ex('Hospital', 'Blood buffer', 'In blood, [HCO₃⁻] is 20 times [H₂CO₃] and pKa = 6.1. What is the blood pH?', { bg: 'room', items: [['box', 0.2, 0.25, 0.15, 0.3, '#fecaca', 'blood'], ['person', 0.65, 0.78, 1, { shirt: '#f8fafc' }]] }, [['pKa', '6.1'], ['Ratio', '20']], '6.1 + log 20', 'Blood pH', 6.1 + log10(20), '', ['log 20 = 1.30', 'pH = 6.1 + 1.30', '≈ 7.40']),
        ex('School lab', 'Ethanoate buffer', '0.1 mol/L ethanoic acid (pKa 4.75) with 0.2 mol/L sodium ethanoate.', { bg: 'lab', items: [['box', 0.35, 0.45, 0.2, 0.3, '#fef9c3', 'buffer'], ['person', 0.8, 0.78, 1, { shirt: '#ffffff' }]] }, [['pKa', '4.75'], ['Ratio', '0.2 ÷ 0.1 = 2']], '4.75 + log 2', 'pH', 4.75 + log10(2), '', ['log 2 = 0.30', 'pH ≈ 5.05']),
        ex('Pharmacy', 'Eye drops', 'Eye drops use a phosphate buffer, pKa 7.2, with salt and acid in a 1.6 : 1 ratio.', { bg: 'room', items: [['box', 0.35, 0.45, 0.1, 0.25, '#e0f2fe', 'drops'], ['person', 0.75, 0.78, 1, { shirt: '#0ea5e9' }]] }, [['pKa', '7.2'], ['Ratio', '1.6']], '7.2 + log 1.6', 'pH', 7.2 + log10(1.6), '', ['log 1.6 = 0.20', 'pH ≈ 7.40']),
      ],
    },
  });

  Q({
    id: 'entropy-bits', subject: 'computing', topic: 'AI · Information', year: 'S6', keywords: 'entropy information bits decision tree uncertainty log2 machine learning',
    title: 'Information entropy',
    formula: `${v('H')} = −${v('p')} log₂${v('p')} − (1 − ${v('p')}) log₂(1 − ${v('p')})`,
    summary: 'Entropy measures surprise, or uncertainty, in bits. A fair coin has 1 bit; an outcome you can predict has almost 0. AI decision trees split data to reduce entropy.',
    vars: [{ sym: 'H', name: 'Entropy (uncertainty)', unit: 'bits' }, { sym: 'p', name: 'Probability of one outcome', unit: '' }],
    params: [{ id: 'p', sym: 'p', label: 'Probability of “yes”', min: 0.01, max: 0.99, step: 0.01, value: 0.5, unit: '' }],
    x: 'p', y: (p) => ent(p.p), yLabel: 'entropy (bits)', yUnit: 'bits',
    calc: (p) => ({ res: [['Entropy H', ent(p.p), 'bits'], ['Surprise if “yes”', -log2(p.p), 'bits']], steps: [`H = −${f(p.p)} log₂ ${f(p.p)} − ${f(1 - p.p)} log₂ ${f(1 - p.p)}`, `= <b>${f(ent(p.p), 4)} bits</b>`, p.p === 0.5 ? '!Maximum uncertainty: 1 bit.' : '!The more predictable, the fewer bits.'] }),
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#f0fdfa'); const n = 40, r = U.seeded(11); let yes = 0;
      for (let i = 0; i < n; i++) { const x = 20 + (i % 8) * ((W - 40) / 8) + 10, y = 30 + Math.floor(i / 8) * ((H - 80) / 5) + 10, isY = r() < p.p; if (isY) yes++; K.circle(ctx, x, y + Math.sin(t * 2 + i) * 2, 8, isY ? '#10b981' : '#f43f5e', null); }
      K.pill(ctx, 'H = ' + f(ent(p.p), 3) + ' bits', W / 2, H - 18, { size: 11 }); void yes;
    },
    predict: { q: 'Which is more uncertain: a coin that lands heads 50 % of the time, or one that lands heads 90 %?', options: ['The 50 % coin', 'The 90 % coin', 'They are the same'], answer: 0, why: 'H(0.5) = 1 bit, H(0.9) ≈ 0.47 bits. The fair coin is hardest to predict.' },
    practice() { const p = P([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.75, 0.8, 0.9]); return { q: `An outcome happens with probability ${p}. Find the entropy H in bits.`, answer: ent(p), unit: 'bits', tol: 0.02, solution: [`H = −${p} log₂ ${p} − ${f(1 - p)} log₂ ${f(1 - p)}`, `= ${f(ent(p), 4)} bits`] }; },
    learn: {
      words: 'Entropy = average surprise, measured in bits.', analogy: 'Guessing a friend’s answer to a yes/no question: if they always say yes, there is no surprise; if it is 50–50, every answer tells you something.',
      why: 'Entropy powers data compression, secure passwords and decision trees in machine learning.',
      used: [['Claude Shannon (1948)', 'Shannon invented information theory and the bit, the foundation of digital communication.'], ['Decision trees in AI', 'Algorithms choose the question that reduces entropy most (information gain) at each branch.'], ['Zip files', 'Compression shrinks predictable (low-entropy) data much more than random data.']],
      steps: ['Find p and 1 − p.', 'Work out each p × log₂ p.', 'Add and change the sign.'], mistakes: ['Using log base 10 instead of base 2.', 'Forgetting the second term.'],
      ex: [
        ex('Game', 'A fair coin', 'A fair coin has p = 0.5. What is its entropy?', { bg: 'plain', color: '#fef3c7', items: [['circle', 0.5, 0.45, 24, '#fbbf24'], ['person', 0.8, 0.78, 1, { shirt: '#2563eb', wave: true }]] }, [['p', '0.5']], '−2 × 0.5 log₂ 0.5', 'Entropy', 1, 'bits', ['H = −0.5 × (−1) − 0.5 × (−1)', '= 1 bit']),
        ex('Weather', 'Rain in the dry season', 'In the dry season it rains on 10 % of days. Entropy of “rain today?”', { bg: 'out', items: [['sun', 0.5, 0.2], ['cloud', 0.75, 0.15, 0.6]] }, [['p', '0.1']], '−0.1 log₂ 0.1 − 0.9 log₂ 0.9', 'Entropy', ent(0.1), 'bits', ['0.1 × 3.32 = 0.332', '0.9 × 0.152 = 0.137', 'H ≈ 0.469 bits']),
        ex('Spam filter', 'Emails', 'A quarter of emails are spam. What is the entropy of “is this spam?”', { bg: 'room', items: [['phone', 0.35, 0.5, 1.4], ['person', 0.75, 0.78, 1, { shirt: '#16a34a' }]] }, [['p', '0.25']], '−0.25 log₂ 0.25 − 0.75 log₂ 0.75', 'Entropy', ent(0.25), 'bits', ['0.25 × 2 = 0.5', '0.75 × 0.415 = 0.311', 'H ≈ 0.811 bits']),
      ],
    },
  });
  function ent(p) { return -(p * log2(p) + (1 - p) * log2(1 - p)); }

  Q({
    id: 'precision-recall', subject: 'computing', topic: 'AI · Evaluating models', year: 'S6', keywords: 'precision recall f1 accuracy confusion matrix true positive false positive machine learning',
    title: 'Precision and recall',
    formula: `precision = ${frac(v('tp', 'TP'), v('tp', 'TP') + ' + ' + v('fp', 'FP'))} ,&nbsp; recall = ${frac(v('tp', 'TP'), v('tp', 'TP') + ' + ' + v('fn', 'FN'))}`,
    summary: 'Precision: of everything the AI flagged, how much was right? Recall: of everything it should have found, how much did it find? Good models balance both.',
    vars: [{ sym: 'TP', v: 'tp', name: 'True positives (correctly found)', unit: '' }, { sym: 'FP', v: 'fp', name: 'False positives (false alarms)', unit: '' }, { sym: 'FN', v: 'fn', name: 'False negatives (missed)', unit: '' }],
    params: [{ id: 'tp', sym: 'TP', label: 'True positives', min: 1, max: 100, step: 1, value: 40, unit: '' }, { id: 'fp', sym: 'FP', label: 'False alarms', min: 0, max: 100, step: 1, value: 10, unit: '' }, { id: 'fn', sym: 'FN', label: 'Missed', min: 0, max: 100, step: 1, value: 20, unit: '' }],
    x: 'fp', y: (p) => p.tp / (p.tp + p.fp), yLabel: 'precision', yUnit: '',
    calc: (p) => { const pr = p.tp / (p.tp + p.fp), rc = p.tp / (p.tp + p.fn); return { res: [['Precision', pr, ''], ['Recall', rc, ''], ['F1 score', (2 * pr * rc) / (pr + rc), '']], steps: [`precision = ${p.tp} ÷ ${p.tp + p.fp} = <b>${f(pr, 3)}</b>`, `recall = ${p.tp} ÷ ${p.tp + p.fn} = <b>${f(rc, 3)}</b>`, `F1 = 2PR ÷ (P + R) = ${f((2 * pr * rc) / (pr + rc), 3)}`] }; },
    art(ctx, W, H, p, t) {
      panel(ctx, W, H, '#f8fafc'); const all = [].concat(Array(p.tp).fill(0), Array(p.fp).fill(1), Array(p.fn).fill(2)), cols = Math.ceil(Math.sqrt(all.length * (W / H))), cs = Math.min((W - 20) / cols, (H - 50) / Math.ceil(all.length / cols));
      all.forEach((k, i) => { const x = 10 + (i % cols) * cs + cs / 2, y = 10 + Math.floor(i / cols) * cs + cs / 2; K.circle(ctx, x, y, cs * 0.38, ['#16a34a', '#f59e0b', '#dc2626'][k], null); });
      K.pill(ctx, 'found', W * 0.2, H - 16, { size: 10, bg: '#bbf7d0' }); K.pill(ctx, 'false alarm', W * 0.5, H - 16, { size: 10, bg: '#fde68a' }); K.pill(ctx, 'missed', W * 0.8, H - 16, { size: 10, bg: '#fecaca' }); void t;
    },
    predict: { q: 'A disease test flags almost everyone as sick. It will have…', options: ['high recall, low precision', 'high precision, low recall', 'high precision and recall'], answer: 0, why: 'It finds nearly all sick people (high recall) but many flagged people are healthy (low precision).' },
    practice() { const tp = R(10, 90, 1), fp = R(0, 40, 1), fn = R(0, 40, 1); return P([0, 1]) ? { q: `A model has ${tp} true positives and ${fp} false positives. What is its precision?`, answer: tp / (tp + fp), unit: '', tol: 0.01, solution: ['precision = TP ÷ (TP + FP)', `= ${tp} ÷ ${tp + fp}`, `= ${f(tp / (tp + fp), 3)}`] } : { q: `A model finds ${tp} true positives and misses ${fn}. What is its recall?`, answer: tp / (tp + fn), unit: '', tol: 0.01, solution: ['recall = TP ÷ (TP + FN)', `= ${tp} ÷ ${tp + fn}`, `= ${f(tp / (tp + fn), 3)}`] }; },
    learn: {
      words: 'Precision = right flags ÷ all flags. Recall = right flags ÷ all real cases.', analogy: 'Fishing with a net: precision is how much of your catch is fish (not rubbish); recall is how many of the lake’s fish you caught.',
      why: 'Accuracy alone can hide bad models. Precision and recall show the cost of false alarms and of missed cases.',
      used: [['Medical screening', 'A malaria or TB test needs high recall so sick people are not missed; follow-up tests then raise precision.'], ['Spam filters', 'Email filters aim for high precision so important emails are not wrongly hidden.'], ['Crop-disease apps', 'Phone apps that spot cassava diseases from leaf photos report precision and recall when tested.']],
      steps: ['Count TP, FP and FN.', 'Precision = TP ÷ (TP + FP).', 'Recall = TP ÷ (TP + FN).', 'F1 combines them.'], mistakes: ['Mixing up FP and FN.', 'Using accuracy when cases are rare.'],
      ex: [
        ex('Health centre', 'A screening test', 'A test flags 50 people: 45 truly have the disease. It missed 5 sick people. Find the precision.', { bg: 'room', items: [['person', 0.25, 0.78, 1, { shirt: '#16a34a' }], ['person', 0.45, 0.78, 1, { shirt: '#f59e0b' }], ['person', 0.65, 0.78, 1, { shirt: '#dc2626' }]] }, [['TP', '45'], ['FP', '5']], '45 ÷ 50', 'Precision', 0.9, '', ['precision = 45 ÷ (45 + 5)', '= 0.9']),
        ex('Health centre', 'Same test: recall', 'The same test found 45 sick people and missed 5. Find the recall.', { bg: 'room', items: [['person', 0.3, 0.78, 1, { shirt: '#16a34a' }], ['person', 0.6, 0.78, 1, { shirt: '#dc2626' }]] }, [['TP', '45'], ['FN', '5']], '45 ÷ 50', 'Recall', 0.9, '', ['recall = 45 ÷ (45 + 5)', '= 0.9']),
        ex('Farm', 'Leaf-disease app', 'An app marks 80 leaves as diseased; 60 really are. 40 diseased leaves were missed. Find the recall.', { bg: 'field', items: [['tree', 0.3, 0.8, 0.8], ['phone', 0.6, 0.5, 1.2, { screen: '#16a34a' }], ['person', 0.8, 0.8, 1, { shirt: '#a16207' }]] }, [['TP', '60'], ['FN', '40']], '60 ÷ 100', 'Recall', 0.6, '', ['recall = 60 ÷ (60 + 40)', '= 0.6 (precision = 60 ÷ 80 = 0.75)']),
      ],
    },
  });
})();
