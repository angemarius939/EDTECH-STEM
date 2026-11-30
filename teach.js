/* CHP "Step by step" teaching guide for every formula.
   1. The situation  2. The numbers  3. Why it matters here  4. Understand every character
   5. Your task (worked step by step)  6. What to understand  7. Practise on your own  8. Three questions before any formula.
   Built automatically from each module's examples, variables, sliders and practice questions; a few formulas have hand-written guides. */
(function () {
  'use strict';
  const U = CHP.util, f = (x) => (typeof x === 'number' ? U.fmt(x, 4) : x);
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

  /* ---------- dictionaries ---------- */
  const SYM = {
    '=': ['equals', 'Equals sign: the left side has the same value as the right side. The answer you want is usually on the left.'],
    '+': ['plus', 'Addition: put the two amounts together.'],
    '−': ['minus', 'Subtraction: take the second amount away from the first.'],
    '-': ['minus', 'Subtraction: take the second amount away from the first.'],
    '×': ['times', 'Multiplication: repeat the amount that many times.'],
    '·': ['times', 'A small dot also means multiply.'],
    '÷': ['divided by', 'Division: share the first amount into the number of parts given by the second.'],
    '/': ['divided by / per', 'Division. In units it means “per”, e.g. km/h is kilometres per hour.'],
    '(': ['open bracket', 'Brackets: work out what is inside first, before anything else.'],
    ')': ['close bracket', 'End of the bracket. Everything inside is worked out first.'],
    '[': ['open square bracket', 'In chemistry, square brackets mean “concentration of”, in mol/L. In maths they group like ordinary brackets.'],
    ']': ['close square bracket', 'End of the square bracket.'],
    '√': ['square root of', 'Square root: the number that, multiplied by itself, gives the number underneath. √9 = 3 because 3 × 3 = 9.'],
    '∛': ['cube root of', 'Cube root: the number that, used three times in a multiplication, gives the number underneath.'],
    'π': ['pi', 'Pi: a fixed number, about 3.142. It is the circumference of any circle divided by its diameter.'],
    'Σ': ['sum of', 'Capital sigma: add up all the values that follow.'],
    'Δ': ['delta, “change in”', 'Delta: the change in a quantity = final value − starting value.'],
    '⌈': ['round up', 'Ceiling brackets: round the number inside UP to the next whole number.'],
    '⌉': ['', 'End of the round-up brackets.'],
    '⌊': ['round down', 'Floor brackets: round the number inside DOWN to the whole number below.'],
    '⌋': ['', 'End of the round-down brackets.'],
    '%': ['per cent', 'Per cent: out of 100. 25 % means 25 out of every 100.'],
    '≈': ['is about', 'Approximately equal: the two values are very close but not exactly the same.'],
    '≥': ['is at least', 'Greater than or equal to.'], '≤': ['is at most', 'Less than or equal to.'],
    '>': ['is greater than', 'The left value is bigger than the right value.'], '<': ['is less than', 'The left value is smaller than the right value.'],
    '±': ['plus or minus', 'Plus or minus: there are two answers, one adding and one subtracting.'],
    '∞': ['infinity', 'Infinity: without end, bigger than any number.'],
    '∫': ['integral of', 'Integral: adds up an endless number of very thin strips — the area under a curve.'],
    '°': ['degrees', 'Degrees: a unit for angles (a full turn is 360°) or for temperature (°C).'],
    '!': ['factorial', 'Factorial: multiply all whole numbers from 1 up to this one. 4! = 4 × 3 × 2 × 1 = 24.'],
    '|': ['absolute value bar', 'Absolute value bars: take the size of the number and ignore any minus sign.'],
    '⇌': ['reversible reaction', 'Double arrow: the reaction goes forwards and backwards at the same time.'],
    '→': ['gives / becomes', 'Arrow: the left side turns into (or leads to) the right side.'],
    '∝': ['is proportional to', 'Proportional to: if one doubles, the other doubles too.'],
    ',': ['and', 'A comma separates two formulas that are used together.'],
    ';': ['and', 'A semicolon separates two related formulas.'],
    ':': ['to', 'A colon shows a ratio, e.g. 1 : 2 means one part to two parts.'],
    '½': ['one half', 'One half: multiply by 0.5 (or divide by 2).'], '⅓': ['one third', 'One third: divide by 3.'], '¼': ['one quarter', 'One quarter: divide by 4.'],
    '′': ['prime', 'Prime mark: the new value after a change (x′ is the new x).'], "'": ['prime', 'Prime mark: the new value after a change.'],
    '·10': ['times ten to the power', 'Standard form: multiply by a power of 10.'],
  };
  const FUNCS = {
    log: ['log', 'Logarithm: answers “what power gives this number?”. log₁₀ 1000 = 3 because 10³ = 1000. A small number after log is the base.'],
    ln: ['natural log', 'Natural logarithm: a logarithm with base e (about 2.718). It undoes eˣ.'],
    sin: ['sine', 'Sine of an angle: in a right-angled triangle, opposite side ÷ hypotenuse.'],
    cos: ['cosine', 'Cosine of an angle: adjacent side ÷ hypotenuse.'],
    tan: ['tangent', 'Tangent of an angle: opposite side ÷ adjacent side.'],
    atan2: ['angle from x and y', 'Gives the angle of a point (x, y) measured from the positive x-axis.'],
    exp: ['e to the power', 'The exponential function eˣ.'], max: ['maximum', 'The largest of the values.'], min: ['minimum', 'The smallest of the values.'],
    mod: ['modulo, remainder', 'Remainder after division: 17 mod 5 = 2.'], round: ['round', 'Round to the nearest whole number.'],
    cosh: ['hyperbolic cosine', 'Hyperbolic cosine: (eˣ + e⁻ˣ) ÷ 2. The shape of a hanging cable.'], arg: ['argument', 'The angle of a complex number.'],
    C: null,
    Mr: ['M r', 'Relative formula (molecular) mass: the sum of the relative atomic masses of all atoms in one formula unit.'],
    Ar: ['A r', 'Relative atomic mass of an element, read from the periodic table.'],
    dx: ['d x', 'A tiny step along x (used inside integrals and derivatives).'], dy: ['d y', 'A tiny change in y.'], dt: ['d t', 'A tiny step of time.'],
    lim: ['limit', 'Limit: the value something gets closer and closer to.'], sqrt: ['square root', 'Square root.'], ceil: ['round up', 'Round up to the next whole number.'], floor: ['round down', 'Round down.'],
  };
  const GREEK = { α: 'alpha', β: 'beta', γ: 'gamma', δ: 'delta', ε: 'epsilon', η: 'eta', θ: 'theta', λ: 'lambda', μ: 'mu', ν: 'nu', ρ: 'rho', σ: 'sigma', τ: 'tau', φ: 'phi', χ: 'chi', ω: 'omega', Ω: 'omega (ohm)', κ: 'kappa', Λ: 'capital lambda', ψ: 'psi', ξ: 'xi', ζ: 'zeta', ι: 'iota' };
  const CONST = {
    '9.8': 'g, the pull of gravity on Earth: 9.8 newtons on every kilogram (or 9.8 m/s² of acceleration).', '9.81': 'g, the pull of gravity on Earth: 9.81 N/kg.',
    '3.6': 'the number that changes m/s into km/h (1 m/s = 3.6 km/h).', '4200': 'the specific heat of water: 4200 J warms 1 kg of water by 1 °C.', '4.2': 'the specific heat of water: 4.2 J warms 1 g of water by 1 °C.',
    '96500': 'the Faraday constant: the charge on one mole of electrons (coulombs).', '96485': 'the Faraday constant: the charge on one mole of electrons (coulombs).',
    '8.314': 'R, the gas constant (J per mol per kelvin).', '273': 'the number added to °C to get kelvin.', '100': 'one hundred — often used to change a fraction into a percentage.',
    '1000': 'one thousand — often used to change units (g → kg, m → km, mL → L).', '60': 'sixty — seconds in a minute or minutes in an hour.', '3600': 'seconds in one hour.',
    '24': 'litres filled by one mole of any gas at room conditions (or hours in a day).', '22.4': 'litres filled by one mole of gas at 0 °C.', '340': 'the speed of sound in air, about 340 m/s.', '343': 'the speed of sound in air at 20 °C, 343 m/s.',
    '6.02': 'Avogadro’s number, 6.02 × 10²³ particles in one mole.', '2': 'the number two.', '1': 'the number one.', '0.5': 'one half.', '14': 'pH + pOH = 14 for water at 25 °C (or another fixed number).',
    '1.6': 'the charge on one electron, 1.6 × 10⁻¹⁹ coulombs (when written with 10⁻¹⁹).', '6.626': 'Planck’s constant, 6.626 × 10⁻³⁴ J s (when written with 10⁻³⁴).', '1240': 'hc in eV·nm: photon energy (eV) = 1240 ÷ wavelength (nm).',
  };
  const UNITS = { m: 'metres', cm: 'centimetres', mm: 'millimetres', km: 'kilometres', kg: 'kilograms', g: 'grams', s: 'seconds', h: 'hours', min: 'minutes', N: 'newtons (force)', J: 'joules (energy)', kJ: 'kilojoules', W: 'watts (power)', kW: 'kilowatts', kWh: 'kilowatt-hours', V: 'volts', A: 'amperes (current)', Pa: 'pascals (pressure)', kPa: 'kilopascals', Hz: 'hertz (per second)', L: 'litres', mL: 'millilitres', mol: 'moles', K: 'kelvin', RWF: 'Rwandan francs', dB: 'decibels', MB: 'megabytes', GB: 'gigabytes', Mbps: 'megabits per second', bits: 'binary digits', ppm: 'parts per million', D: 'dioptres' };
  const LCONST = { g: 'g: the pull of gravity, 9.8 N on every kg (9.8 m/s²).', R: 'R: the gas constant, 8.314 J per mole per kelvin.', c: 'c: the speed of light, 3 × 10⁸ m/s (or a concentration in chemistry).', G: 'G: the universal gravitational constant, 6.67 × 10⁻¹¹ N m²/kg².', h: 'h: Planck’s constant, 6.63 × 10⁻³⁴ J s.', F: 'F: the Faraday constant, 96 485 C per mole of electrons.', k: 'k: a constant — a fixed number that links the two quantities in this situation.', ρ: 'ρ (rho): density, mass per unit volume.', σ: 'σ (sigma): a standard deviation, or the sigmoid/Stefan constant depending on the topic.', e: 'e: Euler’s number, about 2.718.', HA: 'HA: a weak acid written in short form (H is the hydrogen it can give away, A is the rest).' };
  Object.assign(UNITS, { mA: 'milliamperes', mAh: 'milliamp-hours', Wh: 'watt-hours', KB: 'kilobytes', kB: 'kilobytes', B: 'bytes', dm: 'decimetres', AU: 'astronomical units (Earth–Sun distance)', C: 'degrees Celsius or coulombs' });
  const SUNIT = { m: 'metres', s: 'seconds', h: 'hours', g: 'grams', L: 'litres', W: 'watts', V: 'volts', A: 'amperes', N: 'newtons', J: 'joules', K: 'kelvin', C: '°C or coulombs' };
  const GLUE = new Set(['of', 'for', 'in', 'out', 'per', 'and', 'the', 'to', 'at', 'by', 'from', 'with', 'a', 'an', 'or', 'if', 'on', 'each', 'all', 'your', 'when', 'where', 'then', 'is', 'as', 'than', 'into', 'over', 'under', 'one', 'two', 'number']);
  const WORDS = {
    total: 'everything added together', average: 'the total shared out equally (add up, then divide by how many)', mean: 'the average: add up, then divide by how many', area: 'the flat space a surface covers, in square units', volume: 'the space something takes up, in cubic units', perimeter: 'the distance all the way round the edge', ratio: 'how many times bigger one amount is than another', product: 'the result of multiplying (in chemistry: the substance made)', constant: 'a number that stays the same', rate: 'how much happens in each unit of time (or per 100 for a percentage rate)', energy: 'the ability to do work, in joules', height: 'how tall or how high, in metres', time: 'how long, in seconds, minutes or hours', distance: 'how far', speed: 'how fast: distance in each unit of time', output: 'what comes out', input: 'what goes in', saving: 'money put aside', biggest: 'the largest', smaller: 'the one that is less', divides: 'goes into exactly, with no remainder', both: 'the two numbers together', same: 'equal / alike', direction: 'the way something moves', depends: 'changes when the other thing changes', simplify: 'write the ratio with the smallest whole numbers', swap: 'exchange the two numbers', unit: 'one of something (one dollar, one kilogram…)', old: 'the value before the change', new: 'the value after the change', room: 'the space inside the room', point: 'one position', around: 'all the way round', salts: 'ionic compounds', like: 'similar to', planet: 'the planet you are on', boiling: 'turning from liquid to gas', so: 'already (so far)', HCF: 'highest common factor: the biggest number that divides both exactly', LCM: 'lowest common multiple: the smallest number both divide into', per: 'in each', square: 'multiplied by itself', cube: 'multiplied by itself three times', fuel: 'what is burned for energy', mass: 'how much matter, in grams or kilograms', weight: 'the pull of gravity on a mass, in newtons', concentration: 'how much is dissolved in each litre', interest: 'money earned (or paid) for saving (or borrowing)', profit: 'money gained after costs', cost: 'money paid', price: 'money asked for one item' };
  const UNITWORDS = { litres: 'litres', litre: 'litres', hour: 'hours', hours: 'hours', second: 'seconds', seconds: 'seconds', minute: 'minutes', minutes: 'minutes', grams: 'grams', gram: 'grams', metres: 'metres', metre: 'metres', hectare: 'hectares', hectares: 'hectares', inches: 'inches (2.54 cm each)', inch: 'inches', cups: 'cups (about 250 mL each)', cup: 'cups', km: 'kilometres', petrol: 'litres of petrol' };
  const GMEAN = { η: 'efficiency (the useful share of the energy)', μ: 'the friction coefficient (how rough the surfaces are) — or “micro”, one millionth, in units', λ: 'wavelength', θ: 'an angle', ω: 'angular speed', ρ: 'density', σ: 'standard deviation (spread) or a constant', Δ: 'change in', φ: 'an angle or phase', α: 'an angle or a rate', β: 'a ratio or angle', ε: 'a very small number or emissivity' };
  const COMMON = { v: 'speed (velocity), or the final speed', u: 'the starting speed — or the atomic mass unit in nuclear physics', f: 'frequency (per second) or focal length', q: 'electric charge, in coulombs', P: 'pressure or power', p: 'pressure (or momentum / probability)', N: 'a number of objects (for example the size of a population) — or newtons in units', n: 'a count: number of terms, moles, items or trials', t: 'time', d: 'distance', x: 'the value along the x-axis (the input)', y: 'the value along the y-axis (the output)', z: 'a weighted total, or a z-score', b: 'a second value, vector or limit', X: 'the first unknown element', Y: 'the second unknown element', T: 'temperature (in kelvin) or period', w: 'a mass or weight', KE: 'kinetic energy, the energy of movement', Ea: 'activation energy, the energy needed to start a reaction', eV: 'electronvolts, a tiny energy unit (1 eV = 1.6 × 10⁻¹⁹ J)', hc: 'Planck’s constant × the speed of light', fm: 'femtometres (10⁻¹⁵ m), used for nuclei', H0: 'the Hubble constant', τ: 'torque, the turning effect of a force', Φ: 'the area under the normal curve up to a value', xi: 'the i-th value of x', Cn: 'n carbon atoms', O: 'oxygen', up: 'used up', Mr: 'relative formula mass' };
  const ELEM = { H: 'hydrogen', He: 'helium', Li: 'lithium', C: 'carbon', N: 'nitrogen', O: 'oxygen', F: 'fluorine', Na: 'sodium', Mg: 'magnesium', Al: 'aluminium', Si: 'silicon', P: 'phosphorus', S: 'sulfur', Cl: 'chlorine', K: 'potassium', Ca: 'calcium', Fe: 'iron', Cu: 'copper', Zn: 'zinc', Ag: 'silver', I: 'iodine', Mn: 'manganese', Cr: 'chromium', Pb: 'lead', Ba: 'barium', Br: 'bromine', Sn: 'tin', Au: 'gold', U: 'uranium', Ni: 'nickel', Co: 'cobalt' };
  const SUBS = '₀₁₂₃₄₅₆₇₈₉ₐₑₒₓₙₘₚₛₜₖₗₕᵢⱼᵣᵤᵥ₊₋', SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿⁱˣʸ';
  const subPlain = (s) => [...s].map((c) => { const i = SUBS.indexOf(c); return i < 0 ? c : '0123456789aeoxnmpstklhijruv+-'[i]; }).join('');
  const supPlain = (s) => [...s].map((c) => { const i = SUPS.indexOf(c); return i < 0 ? c : '0123456789+-nixy'[i]; }).join('');

  /* ---------- read the formula into tokens ---------- */
  function tokens(m) {
    const out = [], box = document.createElement('div'); box.innerHTML = m.formula;
    const push = (t) => out.push(t);
    const textTok = (txt, key) => {
      const re = new RegExp(`([A-Za-zÀ-ÖØ-öø-ÿ\\u0370-\\u03FF][A-Za-zÀ-ÖØ-öø-ÿ\\u0370-\\u03FF’]*)([${SUBS}]*)([${SUPS}]*)|(\\d[\\d.,]*)([${SUPS}]*)|(\\S)`, 'g'); let r;
      while ((r = re.exec(txt))) { if (r[1] && /\d/.test(txt[re.lastIndex] || '')) { const dm = txt.slice(re.lastIndex).match(/^\d+/); re.lastIndex += dm[0].length; push({ k: 'w', t: r[1], dig: dm[0], sub: subPlain(r[2] || ''), sup: supPlain(r[3] || ''), key }); continue; } if (r[1]) push({ k: 'w', t: r[1], sub: subPlain(r[2] || ''), sup: supPlain(r[3] || ''), key }); else if (r[4]) push({ k: 'n', t: r[4].replace(/,$/, ''), sup: supPlain(r[5] || '') }); else if (r[6]) push({ k: 's', t: r[6] }); }
    };
    const walk = (node, key) => {
      node.childNodes.forEach((ch) => {
        if (ch.nodeType === 3) textTok(ch.textContent.replace(/ /g, ' '), key);
        else if (ch.nodeType === 1) {
          const tag = ch.tagName.toLowerCase();
          if (tag === 'sub' || tag === 'sup') { const prev = out[out.length - 1]; const txt = ch.textContent.trim(); if (prev && (prev.k === 'w' || prev.k === 'n')) prev[tag] = (prev[tag] ? prev[tag] + ' ' : '') + txt; else push({ k: 'n', t: txt }); if (tag === 'sup' && /[a-zA-Z]/.test(txt)) textTok(txt.replace(/[\d−\-+ ]/g, ' '), key); }
          else if (ch.classList.contains('frac')) { const kids = ch.children; push({ k: 'g', t: '(' }); if (kids[0]) walk(kids[0], key); push({ k: 'g', t: ')' }); push({ k: 's', t: 'FRAC' }); push({ k: 'g', t: '(' }); if (kids[1]) walk(kids[1], key); push({ k: 'g', t: ')' }); }
          else walk(ch, ch.dataset && ch.dataset.v ? ch.dataset.v : key);
        }
      });
    };
    walk(box, null);
    return out;
  }

  /* ---------- explain one token ---------- */
  function findVar(m, tk) {
    const name = tk.t + (tk.sub ? tk.sub : ''), plain = (s) => String(s).replace(/<[^>]+>/g, '').replace(/[₀-₉ₙ]/g, (c) => subPlain(c)).replace(/\s/g, '');
    let v = m.vars.find((x) => plain(x.sym) === name || plain(x.sym) === tk.t + tk.sub) || (tk.key && m.vars.find((x) => (x.v || x.sym) === tk.key && plain(x.sym).startsWith(tk.t)));
    if (!v) v = m.vars.find((x) => plain(x.sym) === tk.t && !tk.sub);
    const p = m.params.find((x) => plain(x.sym || x.id) === name) || m.params.find((x) => x.id === name) || (!tk.sub && m.params.find((x) => plain(x.sym || '') === tk.t));
    return { v, p };
  }
  function exampleValue(ex, v, p) {
    if (!ex || !ex.given) return '';
    const keys = [v && v.name, p && p.label, v && String(v.sym).replace(/<[^>]+>/g, ''), p && p.sym].filter(Boolean).map((s) => s.toLowerCase());
    const g = ex.given.find(([l]) => { const L = l.toLowerCase(); return keys.some((k) => k.length > 1 ? L.includes(k) || k.includes(L) : new RegExp(`(^|\\s)${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|\\s)`).test(L)); });
    return g ? g[1] : '';
  }
  function chemFormula(t) {
    const parts = t.match(/[A-Z][a-z]?\d*/g); if (!parts || parts.join('') !== t) return null;
    const list = parts.map((x) => { const e = x.match(/[A-Z][a-z]?/)[0], n = x.slice(e.length) || '1'; return ELEM[e] ? `${n} ${ELEM[e]}` : null; });
    return list.every(Boolean) ? list : null;
  }
  function explain(m, tk, i, all, ex, resLabel) {
    const show = tk.t + (tk.sub ? `<sub>${esc(tk.sub)}</sub>` : '') + (tk.sup ? `<sup>${esc(tk.sup)}</sup>` : '');
    const extra = [];
    if (tk.sub) extra.push(`The small <b>${esc(tk.sub)}</b> written low (a subscript) is a label: it tells you <i>which</i> ${esc(tk.t)} — for example ${esc(tk.t)}<sub>1</sub> is the first one and ${esc(tk.t)}<sub>2</sub> the second.`);
    if (tk.sup) extra.push(`The small <b>${esc(tk.sup)}</b> written high (a power) means multiply by itself: x² = x × x, x³ = x × x × x${/[−-]/.test(tk.sup) ? '; a minus power means “one divided by”, e.g. 10⁻² = 1 ÷ 100' : ''}.`);
    if (tk.k === 'g') return null;
    if (tk.k === 's') {
      if (tk.t === 'FRAC') return { show: '—', read: 'over (divided by)', mean: 'Fraction bar: divide the top part by the bottom part.', val: '' };
      const d = SYM[tk.t]; return d ? { show: esc(tk.t), read: d[0], mean: d[1], val: '' } : null;
    }
    if (tk.k === 'n') {
      const c = CONST[tk.t.replace(/\s/g, '')];
      return { show, read: tk.t, mean: (c ? 'A fixed number: ' + c : 'A fixed number that is always the same in this formula.') + (extra.length ? ' ' + extra.join(' ') : ''), val: tk.t };
    }
    // words and letters
    if (tk.dig) { const fv = findVar(m, { t: tk.t, sub: '' }); if (fv.v || fv.p) tk.sub = tk.dig; else tk.sup = tk.dig; tk.dig = ''; return explain(m, tk, i, all, ex, resLabel); }
    if (/^Δ./.test(tk.t)) { const rest = tk.t.slice(1), fv = findVar(m, { t: rest, sub: tk.sub || '' }), nm = fv.v ? fv.v.name : fv.p ? fv.p.label : rest; return { show, read: 'delta ' + rest + ', change in ' + rest, mean: `Δ means “change in”. <b>${esc(tk.t)}</b> is the change in ${esc(nm)}: final value − starting value.`, val: (fv.p ? f(fv.p.value) + ' ' + (fv.p.unit || '') + ' (slider)' : '') }; }
    const fn = FUNCS[tk.t]; if (fn && fn !== null && tk.t.length > 1) return { show, read: fn[0] + (tk.sub ? ' base ' + tk.sub : ''), mean: fn[1], val: '' };
    const { v, p } = findVar(m, tk);
    const greek = GREEK[tk.t] ? ` (the Greek letter <i>${GREEK[tk.t]}</i>)` : '';
    if (v || p) {
      const name = v ? v.name : p.label, unit = (v && v.unit) || (p && p.unit) || '';
      const def = CHP.defineVar ? CHP.defineVar(name, unit, m) : '';
      let val = exampleValue(ex, v, p); if (!val && ex && ex.label && (ex.label.toLowerCase().includes(name.toLowerCase().split(' (')[0]) || name.toLowerCase().includes(ex.label.toLowerCase()))) val = `<b>${f(ex.answer)} ${ex.unit || ''}</b> (what we find)`; if (!val && p) val = `${f(p.value)} ${p.unit || ''} (slider)`;
      return { show, read: (GREEK[tk.t] || tk.t) + (tk.sub ? ' sub ' + tk.sub : ''), mean: `<b>${esc(name)}</b>${unit ? ` (measured in ${esc(unit)})` : ''}${greek}. ${def}${extra.length ? ' ' + extra.join(' ') : ''}`, val };
    }
    if (tk.t === 'π') return { show, read: 'pi', mean: SYM['π'][1], val: '3.142' };
    if (tk.t === 'Δ') return { show, read: 'delta', mean: SYM['Δ'][1], val: '' };
    if (tk.t === 'Σ') return { show, read: 'sum of', mean: SYM['Σ'][1], val: '' };
    if (tk.t === 'e' && tk.sup && !findVar(m, tk).v) return { show, read: 'e', mean: 'e: a fixed number, about 2.718, used for natural growth and decay. ' + extra.join(' '), val: '2.718' };
    if (m.subject === 'chemistry') { const ch = chemFormula(tk.t + (tk.sub || '').replace(/\s/g, '')); if (ch && (ch.length > 1 || tk.sub)) return { show, read: tk.t, mean: `Chemical formula: one unit contains ${ch.join(', ')} atom${ch.length > 1 || +(tk.sub || 1) > 1 ? 's' : ''}. The small numbers say how many of each atom.`, val: '' }; }
    if (UNITS[tk.t] && tk.t.length > 1) return { show, read: UNITS[tk.t], mean: `A unit: ${UNITS[tk.t]}.`, val: '' };
    const eqAt = all.findIndex((x) => x.k === 's' && x.t === '=');
    if (eqAt > 0 && i < eqAt) return { show, read: tk.t, mean: `<b>The answer you are finding: ${esc(resLabel || 'the result')}</b>. It is on the left of the equals sign.${greek}${extra.length ? ' ' + extra.join(' ') : ''}`, val: ex ? `${f(ex.answer)} ${ex.unit || ''} (answer)` : '' };
    const defAt = all.findIndex((x, j) => j > 0 && x.k === 'w' && x.t === tk.t && (x.sub || '') === (tk.sub || '') && all[j + 1] && all[j + 1].k === 's' && all[j + 1].t === '=');
    if (defAt > 0 && defAt !== eqAt - 1) { let txt = ''; for (let j = defAt; j < all.length; j++) { const x = all[j]; if (j > defAt + 1 && x.k === 's' && (x.t === ',' || x.t === ';')) break; txt += x.k === 's' ? (x.t === 'FRAC' ? ' ÷ ' : /[=+−×÷]/.test(x.t) ? ` ${x.t} ` : x.t) : x.t + (x.sub ? `<sub>${esc(x.sub)}</sub>` : '') + (x.sup ? `<sup>${esc(x.sup)}</sup>` : ''); }
      return { show, read: GREEK[tk.t] || tk.t, mean: `A helper quantity: work it out <b>first</b> with its own formula, <span class="tinline">${txt.replace(/\s+/g, ' ')}</span>, then put that number into the main formula.${greek}`, val: '' }; }
    if (all[i + 1] && all[i + 1].k === 's' && all[i + 1].t === '=') return { show, read: tk.t, mean: `A helper quantity: you work it out first with the formula written after its equals sign, then use it in the main formula.${greek}`, val: '' };
    const prevNum = all[i - 1] && all[i - 1].k === 'n';
    if ((prevNum || (tk.sup && !LCONST[tk.t])) && (SUNIT[tk.t] || UNITS[tk.t])) return { show, read: SUNIT[tk.t] || UNITS[tk.t], mean: `A unit: <b>${SUNIT[tk.t] || UNITS[tk.t]}</b>${tk.sup ? ` to the power ${esc(tk.sup)} (${tk.sup === '2' ? 'square' : tk.sup === '3' ? 'cubic' : 'power'} units)` : ''}. Units tell you what the number measures.`, val: '' };
    if (LCONST[tk.t]) return { show, read: GREEK[tk.t] || tk.t, mean: 'A known constant: ' + LCONST[tk.t] + (extra.length ? ' ' + extra.join(' ') : ''), val: '' };
    if (UNITS[tk.t] && tk.t.length > 1) return { show, read: UNITS[tk.t], mean: `A unit: ${UNITS[tk.t]}.`, val: '' };
    if (GLUE.has(tk.t.toLowerCase())) return { show, read: tk.t, mean: `An ordinary joining word — read the formula like a sentence (“${esc(tk.t)}”).`, val: '' };
    if (tk.t.length >= 2 && tk.t.length <= 3 && !tk.sub) { const parts = [...tk.t].map((c) => findVar(m, { t: c, sub: '' })); if (parts.every((x) => x.v || x.p)) return { show, read: [...tk.t].join(' times '), mean: `Letters written side by side are multiplied: ${[...tk.t].map((c, j) => `<b>${c}</b> (${esc(parts[j].v ? parts[j].v.name : parts[j].p.label)})`).join(' × ')}.`, val: '' }; }
    if (tk.t.length > 2) { const w = tk.t.toLowerCase().replace(/s$/, ''); const hit = m.vars.find((x) => x.name.toLowerCase().includes(w)) || m.params.find((x) => x.label.toLowerCase().includes(w));
      if (hit) { const nm = hit.name || hit.label, un = hit.unit || ''; return { show, read: tk.t, mean: `A word standing for <b>${esc(nm)}</b>${un ? ' (in ' + esc(un) + ')' : ''}. ${CHP.defineVar ? CHP.defineVar(nm, un, m) : ''}`, val: exampleValue(ex, hit.name ? hit : null, hit.label ? hit : null) || (hit.value != null ? f(hit.value) + ' ' + (hit.unit || '') + ' (slider)' : '') }; }
      if (resLabel && resLabel.toLowerCase().includes(w)) return { show, read: tk.t, mean: `A word standing for the answer you are finding: <b>${esc(resLabel)}</b>.`, val: '' };
      const lw = tk.t.toLowerCase(); if (UNITWORDS[lw]) return { show, read: tk.t, mean: `A unit word: the amount is measured in <b>${UNITWORDS[lw]}</b>.`, val: '' };
      if (WORDS[tk.t] || WORDS[lw] || WORDS[w]) return { show, read: tk.t, mean: `The word “${esc(tk.t)}” means <b>${WORDS[tk.t] || WORDS[lw] || WORDS[w]}</b>. In the situation, find this amount and put its number here.`, val: '' };
      return { show, read: tk.t, mean: `The word “${esc(tk.t)}” names a quantity in plain language — the situation tells you its value. Replace the word with that number.`, val: '' }; }
    const lbl = m.params.find((x) => new RegExp(`(^|[\\s(])${tk.t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[\\s)])`).test(x.label)); if (lbl) return { show, read: GREEK[tk.t] || tk.t, mean: `<b>${esc(lbl.label)}</b>${lbl.unit ? ' (in ' + esc(lbl.unit) + ')' : ''}${greek}.`, val: `${f(lbl.value)} ${lbl.unit || ''} (slider)` };
    if (tk.sub) { const sib = m.vars.find((x) => String(x.sym).replace(/<[^>]+>/g, '').startsWith(tk.t) && x.sym !== tk.t) || m.params.find((x) => String(x.sym || x.id).startsWith(tk.t)); if (sib) return { show, read: tk.t + ' sub ' + tk.sub, mean: `The same kind of quantity as <b>${esc(sib.name || sib.label)}</b>, but number <b>${esc(tk.sub)}</b> — for example the value at the ${tk.sub === '2' ? 'second' : tk.sub === '1' ? 'first' : tk.sub + '-th'} moment or the ${tk.sub === '2' ? 'second' : 'other'} object. ${extra[0] || ''}`, val: '' }; }
    const cm = COMMON[tk.t + (tk.sub || '')] || COMMON[tk.t]; if (cm) return { show, read: GREEK[tk.t] || tk.t, mean: `Here it stands for <b>${cm}</b>.${greek} ${extra.join(' ')}`, val: '' };
    if (GMEAN[tk.t]) return { show, read: GREEK[tk.t] || tk.t, mean: `The Greek letter <i>${GREEK[tk.t] || tk.t}</i>, used here for <b>${GMEAN[tk.t]}</b>.`, val: '' };
    if (tk.t.length === 1 && SUNIT[tk.t] && i > 0) return { show, read: SUNIT[tk.t], mean: `Here it is a unit: <b>${SUNIT[tk.t]}</b>.`, val: '' };
    return { show, read: GREEK[tk.t] || tk.t, mean: `A quantity used in this formula${greek}. Look at the sliders and the “What we know” list to find its value.${extra.length ? ' ' + extra.join(' ') : ''}`, val: '' };
  }
  function characterRows(m, ex, resLabel) {
    const all = tokens(m), seen = new Set(), rows = [];
    all.forEach((tk, i) => { const key = tk.k + tk.t + (tk.sub || '') + (tk.sup || ''); if (seen.has(key)) return; seen.add(key); const r = explain(m, tk, i, all, ex, resLabel); if (r) rows.push(r); });
    return rows;
  }

  /* ---------- the guide ---------- */
  const H = {};
  CHP.TEACH = H; // hand-written guides (by module id)

  function patternTable(m) {
    try {
      const pr = m.params[0]; if (!pr) return '';
      const p = {}; m.params.forEach((q) => (p[q.id] = q.value));
      const vals = [...new Set([0.5, 0.75, 1, 1.25, 1.5].map((k) => +Math.min(pr.max, Math.max(pr.min, Math.round((pr.value * k) / pr.step) * pr.step)).toFixed(6)))];
      const rows = vals.map((x) => { try { const r = m.live(Object.assign({}, p, { [pr.id]: x }), {}).results[0]; return [x, r]; } catch (e) { return [x, null]; } }).filter(([x, r]) => r && (typeof r[1] !== 'number' || isFinite(r[1])));
      if (rows.length < 3) return '';
      const lab = rows[0][1][0], unit = rows[0][1][2] || '';
      return `<table class="ttable"><thead><tr><th>${esc(pr.label)}${pr.unit ? ' (' + esc(pr.unit) + ')' : ''}</th><th>${esc(lab)}${unit ? ' (' + esc(unit) + ')' : ''}</th></tr></thead><tbody>${rows.map(([x, r]) => `<tr><td>${f(x)}</td><td>${typeof r[1] === 'number' ? f(r[1]) : r[1]}</td></tr>`).join('')}</tbody></table>
        <p class="tnote">The other sliders stay at their starting values. Look for the pattern: when ${esc(pr.label.toLowerCase())} goes up, what happens to ${esc(lab.toLowerCase())}?</p>`;
    } catch (e) { return ''; }
  }
  function numOf(s) { const mm = String(s).replace(/\s(?=\d{3})/g, '').replace(/,(?=\d{3})/g, '').match(/-?\d+(\.\d+)?(e-?\d+)?/); return mm ? mm[0] : null; }
  function substitute(m, ex) {
    const all = tokens(m); let out = '', prevVal = false, changed = 0, lastNum = null;
    all.forEach((tk) => {
      let piece = '', isVal = false;
      if (tk.k === 'g') { piece = tk.t; isVal = tk.t === ')'; if (tk.t === '(' && prevVal) out += ' × '; }
      else if (tk.k === 's') { const t = tk.t === 'FRAC' ? '÷' : tk.t; piece = /[=+−\-×÷,;]/.test(t) || t === '÷' ? ` ${t} ` : t; isVal = t === ')'; if (t === '(' && prevVal) out += ' × '; }
      else if (tk.k === 'n') { piece = tk.t + (tk.sup ? `<sup>${esc(tk.sup)}</sup>` : ''); if (prevVal) out += ' × '; isVal = true; }
      else { const { v, p } = findVar(m, tk); let val = null;
        if (p && ex && ex.preset && ex.preset[p.id] != null) val = ex.preset[p.id];
        else if (ex && (v || p)) { const g = exampleValue(ex, v, p); if (g) val = numOf(g); }
        if (val != null && !(FUNCS[tk.t] && tk.t.length > 1)) { const vs = f(+val); piece = (+val < 0 ? `(${vs})` : vs) + (tk.sup ? `<sup>${esc(tk.sup)}</sup>` : ''); changed++; if (prevVal && lastNum != null && out.endsWith(lastNum)) { out = out.slice(0, -lastNum.length); piece = `(${lastNum} × ${piece})`; } else if (prevVal) out += ' × '; isVal = true; }
        else { piece = esc(tk.t) + (tk.sub ? `<sub>${esc(tk.sub)}</sub>` : '') + (tk.sup ? `<sup>${esc(tk.sup)}</sup>` : ''); if (prevVal && !(FUNCS[tk.t] && tk.t.length > 1)) out += ' × '; isVal = !(FUNCS[tk.t] && tk.t.length > 1); } }
      out += piece; prevVal = isVal; lastNum = tk.k === 'n' && !tk.sup ? piece : null;
    });
    return changed ? out.replace(/\s+/g, ' ').replace(/\( /g, '(').replace(/ \)/g, ')') : '';
  }
  /* evaluate innermost bracket groups that contain only numbers, to show the middle working */
  function evalNum(s) { const src = s.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/\^/g, '**'); if (!/^[\d.\s+\-*/()e]*$/.test(src.replace(/\*\*/g, '*'))) return null; let v; try { v = Function('"use strict";return (' + src + ')')(); } catch (e) { return null; } return isFinite(v) ? v : null; }
  function bracketSteps(subHTML) {
    let s = subHTML.replace(/<sup>([^<]*)<\/sup>/g, '^($1)').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/,(\d{3})/g, '$1'); const out = [];
    for (let k = 0; k < 4; k++) { const mm = s.match(/(√?)\(([^()]*)\)/); if (!mm) break; const inner = mm[2].trim(); const v = evalNum(inner); if (v == null) break;
      const val = mm[1] ? Math.sqrt(v) : v; if (!isFinite(val)) break; if (/[+\-−×÷*/^]/.test(inner.replace(/^-/, '')) || mm[1]) out.push(`${mm[1] ? 'Square root' : 'Inside the brackets'}: ${mm[1]}(${inner.replace(/\^\(([^)]*)\)/g, '<sup>$1</sup>')}) = <b>${f(val)}</b>`);
      s = s.replace(mm[0], String(+val.toPrecision(8))); }
    return out.slice(0, 3);
  }
  const toJs = (s) => s.replace(/<sup>([^<]*)<\/sup>/g, '^($1)').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/(\d),(\d{3})/g, '$1$2').replace(/(\d) (\d{3})/g, '$1$2').replace(/π/g, '(3.14159265)').replace(/⅓/g, '(1/3)').replace(/½/g, '(1/2)').replace(/¼/g, '(1/4)');
  function evalExpr(s) { let src = toJs(s).replace(/×/g, '*').replace(/·/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/\^/g, '**').replace(/√\(/g, 'Math.sqrt(').replace(/√(\d+(\.\d+)?)/g, 'Math.sqrt($1)');
    if (/[A-Za-z_]/.test(src.replace(/Math\.sqrt/g, ''))) return null; try { const v = Function('"use strict";return (' + src + ')')(); return isFinite(v) ? v : null; } catch (e) { return null; } }
  function helperAndFinal(sub, ex) {
    const segs = sub.split(/ [,;] /).map((x) => x.trim()), steps = []; if (!ex) return { steps, sub };
    const helpers = {}; segs.forEach((sg, i) => { if (i === 0) return; const mm = sg.match(/^([A-Za-zα-ω]+(?:<sub>[^<]*<\/sub>)?) = (.+)$/); if (mm) { const v = evalExpr(mm[2]); if (v != null) { helpers[mm[1]] = v; steps.push(`Work out the helper first: <span class="tinline">${mm[1]} = ${mm[2]} = <b>${f(v)}</b></span>`); } } });
    let main = segs[0]; Object.entries(helpers).forEach(([k, v]) => { main = main.replace(new RegExp(`(^|[^A-Za-z>])${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![A-Za-z<])`, 'g'), `$1${f(v)}`); });
    if (Object.keys(helpers).length) steps.push(`Put the helper into the main formula: <span class="tinline">${main}</span>`);
    const mm = main.match(/^(.+?) = (.+)$/); if (mm) { const v = evalExpr(mm[2]); if (v != null && typeof ex.answer === 'number' && Math.abs(v - ex.answer) <= Math.max(1e-9, Math.abs(ex.answer) * 0.02)) steps.push(`Calculate: <span class="tinline">${mm[2]} = <b>${f(v)}</b></span>`); }
    return { steps, main };
  }
  function practiceHTML(m, n) {
    let out = ''; for (let i = 0; i < n; i++) { let q; try { q = m.practice(); } catch (e) { continue; }
      out += `<div class="tex"><b>Exercise ${i + 1}.</b> ${q.q}<details><summary>Show the answer and working</summary><ol>${(q.solution || []).map((s) => `<li>${s}</li>`).join('')}</ol><p class="tans">Answer: <b>${f(q.answer)} ${q.unit || ''}</b></p></details></div>`; }
    return out;
  }

  function render(pane, cur, which) {
    const m = cur.m, L = (CHP.LEARN || {})[m.id] || {}, exs = L.ex || [], hw = H[m.id];
    which = which || 0; const nh = hw ? hw.parts.length : 0; const ex = which >= nh ? exs[which - nh] : null;
    let resLabel = ''; try { const p = {}; m.params.forEach((q) => (p[q.id] = q.value)); resLabel = m.live(p, {}).results[0][0]; } catch (e) { /* none */ }
    const tabs = (hw ? hw.parts.map((h) => h.tab) : []).concat(exs.map((e, i) => `Example ${nh + i + 1}: ${e.place}`)).map((t, i) => `<button class="tsel" data-ex="${i}" aria-pressed="${i === which}">${esc(t)}</button>`).join('');
    const block = hw && which < nh ? hw.parts[which] : null;
    const formulaHTML = block && block.formula ? block.formula : m.formula;
    const rows = block ? block.chars : characterRows(m, ex, ex ? ex.label : resLabel);
    const shortTxt = ex && String(ex.text).replace(/<[^>]+>/g, '').length < 80;
    const situation = block ? block.situation : ex ? `<p><span class="place">${esc(ex.place)}</span></p><h4>${esc(ex.title)}</h4><p>${ex.text}</p>${shortTxt ? `<p>${L.why || ''}</p><p>${m.summary}</p>${ex.given ? `<p>In this situation we know: ${ex.given.map(([l, v]) => `${l.toLowerCase()} is <b>${v}</b>`).join(', ')}.</p>` : ''}` : ''}<p class="tq">❓ What is the <b>${esc((ex.label || resLabel).toLowerCase())}</b>?</p>` : `<p>${m.summary}</p>`;
    const numbers = block ? block.numbers : `${ex && ex.given ? `<table class="ttable"><thead><tr><th>What we know</th><th>Value</th></tr></thead><tbody>${ex.given.map(([l, v]) => `<tr><td>${l}</td><td><b>${v}</b></td></tr>`).join('')}<tr><td>What we want</td><td><b>${esc(ex.label || resLabel)}</b> = ?</td></tr></tbody></table>` : ''}
      <div class="sub-h" style="margin-top:12px">See the pattern</div>${patternTable(m)}`;
    const fplain = m.formula.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ');
    const wordsOk = L.words && !(L.words.includes('=') && L.words.length < fplain.length + 15), anOk = L.analogy && L.analogy !== L.words && !(L.analogy.includes('=') && L.analogy.length < fplain.length + 15);
    const why = block ? block.why : `<p>${L.why || m.summary}</p><p><b>In plain words:</b> ${wordsOk ? L.words : m.summary}</p>${anOk ? `<p><b>Picture it:</b> ${L.analogy}</p>` : ''}<p>The formula is:</p><div class="tformula">${formulaHTML}</div>`;
    const sub = ex ? substitute(m, ex) : '';
    const exSteps = (ex && ex.steps || []).filter((s, i) => !(i === 0 && ex.preset && /=.*,/.test(s) && !/[×÷+−]/.test(s)));
    const hf = sub ? helperAndFinal(sub, ex) : { steps: [] }; const pre = hf.steps.filter((x) => !x.startsWith('Calculate')), calc = hf.steps.filter((x) => x.startsWith('Calculate')); const mid = sub ? pre.concat(bracketSteps(hf.main || sub), calc) : [];
    const allSteps = [`Write the formula: <span class="tinline">${formulaHTML}</span>`].concat(sub ? [`Replace each letter with its number from the table: <span class="tinline">${sub}</span>`] : ex && ex.formula ? [`Put in the numbers: <span class="tinline">${ex.formula}</span>`] : [], mid, (mid.length || !sub ? [] : ['Follow the order of operations: brackets first, then powers and roots, then × and ÷, then + and −.']), exSteps.map((s) => s.replace(/^[=→]\s*/, 'Work it out: ')), [`Give the answer with its unit and check that it is sensible for the situation.`]);
    const task = block ? block.task : ex ? `<ol class="tsteps">${allSteps.map((s, i) => `<li><b>Step ${i + 1}.</b> ${s}</li>`).join('')}</ol><div class="tanswer">Answer: <b>${esc(ex.label)} = ${f(ex.answer)} ${ex.unit || ''}</b></div><button class="btn" id="tload">Show this example in the simulation</button>` : '';
    const learn = block ? block.learn : `${L.steps ? `<p><b>How to use this formula every time:</b></p><ol>${L.steps.map((s) => `<li>${s}</li>`).join('')}</ol>` : ''}${L.mistakes ? `<p><b>Watch out:</b></p><ul>${L.mistakes.map((s) => `<li>${s}</li>`).join('')}</ul>` : ''}`;
    const vq = m.vars.slice(0, 3).map((v) => `<li>What does <b>${v.sym}</b> represent?<details><summary>Check</summary><p>${esc(v.name)}${v.unit ? ', measured in ' + esc(v.unit) : ''}. ${CHP.defineVar ? CHP.defineVar(v.name, v.unit, m) : ''}</p></details></li>`).join('');
    pane.innerHTML = `<div class="teach">
      <p class="tintro">Learn this formula step by step: start from a real situation, find the numbers, understand every character, then solve it yourself.</p>
      <div class="tselrow">${tabs}</div>
      <section class="tcard"><h3><span class="tn">1</span> The situation</h3>${situation}</section>
      <section class="tcard"><h3><span class="tn">2</span> The numbers</h3>${numbers}</section>
      <section class="tcard"><h3><span class="tn">3</span> Why it matters here</h3>${why}</section>
      <section class="tcard"><h3><span class="tn">4</span> Understand every character</h3><div class="tformula">${formulaHTML}</div>
        <div class="tscroll"><table class="ttable chars"><thead><tr><th>Character</th><th>Say it as</th><th>What it means</th><th>In our example</th></tr></thead><tbody>${rows.map((r) => `<tr><td class="tch">${r.show}</td><td>${r.read || ''}</td><td>${r.mean}</td><td>${r.val || '—'}</td></tr>`).join('')}</tbody></table></div></section>
      <section class="tcard"><h3><span class="tn">5</span> Your task: solve it step by step</h3>${task}</section>
      <section class="tcard"><h3><span class="tn">6</span> What you should understand</h3>${learn}</section>
      <section class="tcard"><h3><span class="tn">7</span> Practise on your own</h3><p>Before calculating, say the situation, the numbers, the formula and the meaning of every symbol.</p>${block && block.practice ? block.practice : ''}${practiceHTML(m, block && block.practice ? 1 : 2)}<ul class="tvq">${vq}</ul></section>
      <section class="tcard tthree"><h3>Before using any formula, answer three questions</h3><ol><li>What problem am I trying to solve?</li><li>What does each letter or symbol represent?</li><li>Why is this the correct formula for this problem?</li></ol><p>When you can answer these, you understand the formula instead of just memorising it.</p></section>
    </div>`;
    pane.querySelectorAll('[data-ex]').forEach((b) => b.addEventListener('click', () => render(pane, cur, +b.dataset.ex)));
    const tl = pane.querySelector('#tload'); if (tl) tl.addEventListener('click', () => { const r = m.real; if (ex && ex.preset) CHP.setParams(ex.preset); else if (r && r.preset && which === 0) CHP.setParams(r.preset); document.getElementById('cv').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
  }
  CHP.renderGuide = render;
  CHP.guideRows = (m) => characterRows(m, ((CHP.LEARN || {})[m.id] || {}).ex && CHP.LEARN[m.id].ex[0], '');

  /* ---------- hand-written guides ---------- */
  const row = (show, read, mean, val) => ({ show, read, mean, val });
  H.sequences = { parts: [
    { tab: 'Arithmetic: saving money every week', formula: 'a<sub>n</sub> = a + (n − 1)d',
      situation: '<p><span class="place">Savings</span></p><h4>Saving for a laptop</h4><p>A student wants to buy a laptop and saves money every week. In the first week they save <b>RWF 1,000</b>. Every week after that, they save <b>RWF 500 more</b> than the week before.</p><p class="tq">❓ How much will they save in the <b>10th week</b>?</p>',
      numbers: '<table class="ttable"><thead><tr><th>Week</th><th>Amount saved</th></tr></thead><tbody><tr><td>1</td><td>RWF 1,000</td></tr><tr><td>2</td><td>RWF 1,500</td></tr><tr><td>3</td><td>RWF 2,000</td></tr><tr><td>4</td><td>RWF 2,500</td></tr><tr><td>5</td><td>RWF 3,000</td></tr></tbody></table><p class="tnote">Notice: the student adds the <b>same amount (RWF 500)</b> every week.</p>',
      why: '<p>This is an <b>arithmetic sequence</b> because the difference between one week and the next is always the same. Instead of writing out all 10 weeks, one formula jumps straight to any week.</p><div class="tformula">a<sub>n</sub> = a + (n − 1)d</div>',
      chars: [row('a<sub>n</sub>', 'a sub n', 'The amount saved in the week we want to find (the n-th term). The small n is a label: “the term at position n”.', 'Unknown'), row('a', 'a', 'The first amount saved (the first term).', '1,000'), row('n', 'n', 'The week number (position in the sequence).', '10'), row('n − 1', 'n minus one', 'The number of increases after the first week. Week 10 has had 9 increases.', '9'), row('d', 'd', 'The common difference: the same amount added each week.', '500'), row('=', 'equals', 'The left side has the same value as the right side.', '—'), row('+', 'plus', 'Addition.', '—'), row('−', 'minus', 'Subtraction.', '—'), row('( )', 'brackets', 'Work out what is inside first.', '—'), row('(n − 1)d', 'n minus one, times d', 'A number written next to a letter or bracket means multiply: (n − 1) × d.', '9 × 500')],
      task: '<p>Substitute the numbers into the formula:</p><div class="tformula small">a<sub>10</sub> = 1000 + (10 − 1) × 500</div><ol class="tsteps"><li><b>Step 1.</b> Calculate inside the brackets: 10 − 1 = 9.</li><li><b>Step 2.</b> Multiply: 9 × 500 = 4,500.</li><li><b>Step 3.</b> Add the first week’s savings: 1,000 + 4,500 = 5,500.</li></ol><div class="tanswer">Answer: <b>a<sub>10</sub> = RWF 5,500</b></div>',
      learn: '<p>The student does <b>not</b> save RWF 5,500 every week. This is the amount saved <b>specifically in week 10</b>.</p><p><b>Remember:</b> arithmetic = repeated <b>addition</b> (+500 each time: 1,000 → 1,500 → 2,000 → 2,500).</p>',
      practice: '<div class="tex"><b>Exercise A – Transport savings.</b> A student saves RWF 2,000 in the first week and increases the amount by RWF 1,000 every week. What is the amount saved in week 8? What do <i>a</i> and <i>d</i> represent?<details><summary>Show the answer</summary><p>a<sub>8</sub> = 2000 + (8 − 1) × 1000 = 2000 + 7000 = <b>RWF 9,000</b>. <i>a</i> = 2,000 (first week’s saving); <i>d</i> = 1,000 (the extra amount each week).</p></details></div>' },
    { tab: 'Geometric: growing a business online', formula: 'g<sub>n</sub> = a r<sup>n − 1</sup>',
      situation: '<p><span class="place">Business</span></p><h4>Followers on a business page</h4><p>A young entrepreneur in Rwanda starts a social media page for their business. On the first day, <b>10 people</b> follow the page. Every day, the number of followers <b>doubles</b>.</p><p class="tq">❓ How many followers will they have on the <b>6th day</b>?</p>',
      numbers: '<table class="ttable"><thead><tr><th>Day</th><th>Followers</th></tr></thead><tbody><tr><td>1</td><td>10</td></tr><tr><td>2</td><td>20</td></tr><tr><td>3</td><td>40</td></tr><tr><td>4</td><td>80</td></tr><tr><td>5</td><td>160</td></tr><tr><td>6</td><td>320</td></tr></tbody></table><p class="tnote">Notice: instead of adding the same number, the followers are <b>multiplied by 2</b> every day.</p>',
      why: '<p>This is a <b>geometric sequence</b> because each new term is the previous term multiplied by the same number. Growth by multiplication becomes very fast — this is how compound interest, population growth and viral posts behave.</p><div class="tformula">g<sub>n</sub> = a r<sup>n − 1</sup></div>',
      chars: [row('g<sub>n</sub>', 'g sub n', 'The value at the position we want (the n-th term).', 'Unknown'), row('g', 'g', 'Shows this is the geometric sequence (to tell it apart from aₙ).', '—'), row('a', 'a', 'The first value in the sequence.', '10'), row('r', 'r', 'The common ratio: the number we multiply by each time.', '2'), row('n', 'n', 'The position (day) we want.', '6'), row('n − 1', 'n minus one', 'How many times we multiply after the first day.', '5'), row('r<sup>n − 1</sup>', 'r to the power n minus one', 'A power: multiply r by itself (n − 1) times. 2⁵ = 2 × 2 × 2 × 2 × 2.', '2⁵ = 32'), row('a r', 'a times r…', 'Letters written side by side are multiplied.', '10 × 32')],
      task: '<p>Substitute the values:</p><div class="tformula small">g<sub>6</sub> = 10 × 2<sup>6 − 1</sup></div><ol class="tsteps"><li><b>Step 1.</b> Work out the power: 6 − 1 = 5.</li><li><b>Step 2.</b> Multiply 2 by itself five times: 2 × 2 × 2 × 2 × 2 = 32.</li><li><b>Step 3.</b> Multiply by the first value: 10 × 32 = 320.</li></ol><div class="tanswer">Answer: <b>g<sub>6</sub> = 320 followers</b></div>',
      learn: '<p><b>Compare the two sequences:</b></p><table class="ttable"><thead><tr><th>Arithmetic</th><th>Geometric</th></tr></thead><tbody><tr><td>+500: adds the same amount</td><td>×2: multiplies by the same amount</td></tr><tr><td>1,000 → 1,500 → 2,000 → 2,500</td><td>10 → 20 → 40 → 80 → 160</td></tr></tbody></table><p>Arithmetic = repeated <b>addition</b>. Geometric = repeated <b>multiplication</b>. Over time, multiplying wins by a mile.</p>',
      practice: '<div class="tex"><b>Exercise B – Tree planting.</b> A community plants 5 trees in the first activity, and twice as many in each activity after that. How many trees in the 5th activity? What does <i>r</i> represent? Why is it geometric?<details><summary>Show the answer</summary><p>g<sub>5</sub> = 5 × 2<sup>4</sup> = 5 × 16 = <b>80 trees</b>. <i>r</i> = 2, the number we multiply by each time. It is geometric because each activity multiplies (not adds) the previous number.</p></details></div>' },
  ] };
  H['binary-search'] = { parts: [
    { tab: 'Finding a student in a school register', formula: 'steps = ⌊log<sub>2</sub> n⌋ + 1',
      situation: '<p><span class="place">School</span></p><h4>Finding MARIUS in the register</h4><p>A school register has <b>1,000 student names</b> in alphabetical order. The teacher wants to find a student named <b>MARIUS</b>. Instead of checking every name from the beginning, the computer uses <b>binary search</b>: it checks the middle name and throws away the half where the name cannot be.</p><p class="tq">❓ At most, how many checks are needed?</p>',
      numbers: '<table class="ttable"><thead><tr><th>Check</th><th>Names still possible</th></tr></thead><tbody><tr><td>Start</td><td>1,000</td></tr><tr><td>After check 1</td><td>about 500</td></tr><tr><td>After check 2</td><td>about 250</td></tr><tr><td>After check 3</td><td>about 125</td></tr><tr><td>After check 4</td><td>about 63</td></tr><tr><td>…</td><td>… until 1 name is left</td></tr></tbody></table>',
      why: '<p>Binary search saves time when searching large <b>sorted</b> collections: names in a register, books in an alphabetical library, products in a sorted database, numbers in an ordered list.</p><p>The number of times a list can be halved is ⌊log₂ n⌋; one more check finds the item, so the exact worst-case number of checks is:</p><div class="tformula">steps = ⌊log<sub>2</sub> n⌋ + 1</div>',
      chars: [row('steps', 'steps', 'The number of search checks in the worst case.', 'Unknown'), row('n', 'n', 'The total number of items in the sorted list.', '1,000'), row('log', 'log', 'Logarithm: tells how many times we can divide by the base before reaching 1. log₂ 8 = 3 because 2 × 2 × 2 = 8.', '—'), row('<sub>2</sub>', 'base 2', 'The base: each check divides the list into two halves.', '2'), row('⌊ ⌋', 'floor, round down', 'Floor brackets: round the number inside DOWN to a whole number.', '⌊9.97⌋ = 9'), row('=', 'equals', 'Equal to.', '—'), row('+ 1', 'plus one', 'Adds the final comparison that finds (or rules out) the name.', '1')],
      task: '<div class="tformula small">steps = ⌊log<sub>2</sub> 1000⌋ + 1</div><ol class="tsteps"><li><b>Step 1.</b> Find the powers of 2 around 1,000: 2⁹ = 512 and 2¹⁰ = 1,024.</li><li><b>Step 2.</b> So log₂ 1,000 is between 9 and 10: about 9.97.</li><li><b>Step 3.</b> Round down and add 1: 9 + 1 = 10.</li></ol><div class="tanswer">Answer: <b>steps = 10 checks</b></div>',
      learn: '<p>A computer can search 1,000 sorted items in <b>at most 10 comparisons</b>, instead of possibly checking all 1,000 one by one. Doubling the list to 2,000 adds just one check.</p><p><b>Important:</b> the list must be <b>sorted</b> before binary search can work correctly.</p>',
      practice: '<div class="tex"><b>Exercise C – Library books.</b> A library has 256 books in alphabetical order. How many comparisons are needed in the worst case? What does <i>n</i> represent? Why must the books be in order?<details><summary>Show the answer</summary><p>256 = 2⁸, so ⌊log₂ 256⌋ + 1 = 8 + 1 = <b>9 comparisons</b>. <i>n</i> = 256, the number of books. They must be in order so that, after checking the middle, we know which half to throw away.</p></details></div>' },
  ] };
})();
