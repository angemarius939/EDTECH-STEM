/* CHP: (1) Advanced real-life challenge questions for every formula, and
        (2) a "No-lab practical" for schools without laboratories:
            a virtual investigation (predict → measure → graph → conclude)
            plus a safe activity with everyday materials. */
(function () {
  'use strict';
  const U = CHP.util, f = U.fmt, R = U.rand, P = U.pick;
  const num = (x) => { if (typeof x === 'number') return x; if (typeof x !== 'string') return NaN; const s = x.replace(/[,\s  ]/g, '').replace(/[%×]$/, ''); return /^-?\d*\.?\d+(e[-+]?\d+)?$/i.test(s) ? parseFloat(s) : NaN; };
  const strip = (s) => String(s).replace(/<sup>([^<]*)<\/sup>/g, (m, x) => CHP.util.supText(x)).replace(/<[^>]+>/g, '').replace(/^!/, '');
  const liveRes = (m, p) => { try { return m.live(p, {}).results; } catch (e) { return null; } };
  const mainIdx = (m, p) => { const r = liveRes(m, p); if (!r) return -1; return r.findIndex((x) => isFinite(num(x[1]))); };
  const grid = (pr) => R(pr.min, pr.max, pr.step || (pr.max - pr.min) / 100);
  const unitTxt = (u) => (u ? ' ' + u : '');

  /* ---------- 1. Hand-written advanced questions (multi-step, real life) ---------- */
  const ADV = {
    speed: () => { const d1 = R(4, 15, 1), v1 = R(30, 60, 5), d2 = R(3, 12, 1), v2 = R(10, 30, 5), stop = R(5, 20, 5); const t = d1 / v1 + d2 / v2 + stop / 60; return { q: `A moto taxi rides ${d1} km on the main road at ${v1} km/h, stops ${stop} min to pick up a parcel, then rides ${d2} km uphill at ${v2} km/h. What is the average speed for the whole trip (km/h)?`, answer: (d1 + d2) / t, unit: 'km/h', solution: [`time 1 = ${d1} ÷ ${v1} = ${f(d1 / v1, 4)} h`, `time 2 = ${d2} ÷ ${v2} = ${f(d2 / v2, 4)} h`, `stop = ${stop} ÷ 60 = ${f(stop / 60, 4)} h`, `average = ${d1 + d2} km ÷ ${f(t, 4)} h = ${f((d1 + d2) / t)} km/h`] }; },
    density: () => { const V = R(10, 20, 1), w = R(1, 5, 1); const rho = (V * 1.03 + w * 1.0) / (V + w); return { q: `A trader adds ${w} L of water (1.00 kg/L) to ${V} L of pure milk (1.03 kg/L). What is the density of the mixture? Would a milk collection centre (rejects below 1.026 kg/L) accept it?`, answer: rho, unit: 'kg/L', tol: 0.001, solution: [`mass = ${V} × 1.03 + ${w} × 1.00 = ${f(V * 1.03 + w, 4)} kg`, `volume = ${V + w} L`, `density = ${f(rho, 5)} kg/L`, rho < 1.026 ? 'Below 1.026 → rejected: the milk was watered.' : 'Still above 1.026 → accepted, but the test is close.'] }; },
    ohm: () => { const P1 = P([60, 100, 1000, 1500, 2000]), V = 230, fuse = P([3, 5, 10, 13]); const I = P1 / V; return { q: `A ${P1} W appliance runs on Rwanda’s 230 V mains. What current does it draw, and is a ${fuse} A fuse big enough? (Give the current in A.)`, answer: I, unit: 'A', solution: [`I = P ÷ V = ${P1} ÷ 230 = ${f(I, 3)} A`, I < fuse ? `${f(I, 3)} A < ${fuse} A → the fuse is suitable.` : `${f(I, 3)} A > ${fuse} A → the fuse would blow; use a bigger fuse.`, `resistance = V ÷ I = ${f(V / I)} Ω`] }; },
    'electricity-cost': () => { const fridge = R(100, 200, 10), h = 24, bulbs = R(3, 8, 1), price = R(150, 250, 10); const old = (bulbs * 60 * 5) / 1000, led = (bulbs * 9 * 5) / 1000; return { q: `A family replaces ${bulbs} bulbs of 60 W with 9 W LEDs. The lights are on 5 hours a day. Electricity costs ${price} RWF/kWh (illustrative). How much money do they save in 30 days?`, answer: (old - led) * 30 * price, unit: 'RWF', solution: [`old: ${bulbs} × 60 W × 5 h = ${f(old)} kWh/day`, `LED: ${bulbs} × 9 W × 5 h = ${f(led)} kWh/day`, `saved = ${f(old - led)} kWh/day × 30 = ${f((old - led) * 30)} kWh`, `money = ${f((old - led) * 30)} × ${price} = ${f((old - led) * 30 * price)} RWF`] }; },
    'stopping-distance': () => { const k = P([40, 50, 60, 80]), tr = P([0.7, 1, 1.5]), a = 6, gap = R(15, 40, 5); const s = k / 3.6, d = s * tr + (s * s) / (2 * a); return { q: `A child runs onto the road ${gap} m ahead of a car moving at ${k} km/h. The driver reacts in ${tr} s and brakes at 6 m/s². How far does the car travel before stopping? Does it stop in time?`, answer: d, unit: 'm', solution: [`v = ${k} ÷ 3.6 = ${f(s)} m/s`, `thinking = ${f(s)} × ${tr} = ${f(s * tr)} m`, `braking = ${f(s)}² ÷ 12 = ${f((s * s) / 12)} m`, `total = ${f(d)} m → ${d < gap ? 'stops in time' : 'does NOT stop in time: slow down near schools!'}`] }; },
    'simple-interest': () => { const P1 = R(5, 50, 5) * 10000, r = R(8, 24, 1), months = R(6, 24, 6); const I = (P1 * r * months) / 1200; return { q: `A trader borrows ${f(P1)} RWF at ${r} % simple interest per year for ${months} months. What is the monthly repayment if the total is repaid in equal monthly instalments?`, answer: (P1 + I) / months, unit: 'RWF', solution: [`time = ${months} ÷ 12 = ${f(months / 12)} years`, `I = ${f(P1)} × ${r} × ${f(months / 12)} ÷ 100 = ${f(I)} RWF`, `total = ${f(P1 + I)} RWF`, `monthly = ${f(P1 + I)} ÷ ${months} = ${f((P1 + I) / months)} RWF`] }; },
    'compound-interest': () => { const P1 = R(1, 20, 1) * 100000, r = R(5, 12, 1); const n = Math.ceil(Math.log(2) / Math.log(1 + r / 100)); return { q: `Savings of ${f(P1)} RWF earn ${r} % compound interest per year. After how many whole years will the savings first double?`, answer: n, unit: 'years', tol: 0, abs: 0.1, solution: [`need (1 + ${r / 100})ⁿ ≥ 2`, `n ≥ log 2 ÷ log ${f(1 + r / 100, 3)} = ${f(Math.log(2) / Math.log(1 + r / 100), 4)}`, `so n = ${n} years (rule of 72: 72 ÷ ${r} ≈ ${f(72 / r)})`] }; },
    projectile: () => { const v = R(10, 25, 1), th = P([30, 40, 45, 50, 60]); const a = (th * Math.PI) / 180, range = (v * v * Math.sin(2 * a)) / 9.8, hmax = (v * v * Math.sin(a) ** 2) / (2 * 9.8); return { q: `A footballer kicks a ball at ${v} m/s and ${th}°. A defender 1.8 m tall stands at the highest point of the ball’s path. How high is the ball above the defender’s head there? (g = 9.8)`, answer: hmax - 1.8, unit: 'm', abs: 0.05, solution: [`max height = v² sin²θ ÷ 2g = ${f(hmax)} m`, `above head = ${f(hmax)} − 1.8 = ${f(hmax - 1.8)} m`, `(the ball lands ${f(range)} m away)`] }; },
    titration: () => { const vb = R(15, 30, 0.5), cb = 0.1, va = 25, dil = 10; const c = ((cb * vb) / va) * dil; return { q: `Vinegar is diluted 10 times. 25 mL of the diluted vinegar needs ${f(vb)} mL of 0.1 mol/L NaOH. What was the concentration of the original vinegar (mol/L)?`, answer: c, unit: 'mol/L', solution: [`moles NaOH = 0.1 × ${f(vb / 1000, 4)} = ${f((cb * vb) / 1000, 5)} mol`, `diluted acid = ${f((cb * vb) / 1000, 5)} ÷ 0.025 = ${f((cb * vb) / va, 4)} mol/L`, `original = × 10 = ${f(c, 4)} mol/L`] }; },
    dilution: () => { const c1 = P([4, 5, 6]), c2 = P([0.5, 0.1]), V2 = R(1, 10, 1); const V1 = (c2 * V2) / c1; return { q: `Household bleach is ${c1} % chlorine. A clinic needs ${V2} L of ${c2} % solution for disinfecting surfaces. How many mL of bleach must be diluted with water?`, answer: V1 * 1000, unit: 'mL', solution: [`C₁V₁ = C₂V₂`, `V₁ = ${c2} × ${V2} ÷ ${c1} = ${f(V1, 4)} L`, `= ${f(V1 * 1000)} mL of bleach, topped up to ${V2} L with water`] }; },
    'rain-harvest': () => { const A = R(40, 120, 10), r = R(80, 200, 10), people = R(4, 8, 1), use = 20; const L = A * r * 0.8; return { q: `A ${A} m² roof collects rain in a month with ${r} mm of rain (80 % collected). A family of ${people} uses 20 L each per day. For how many days does the water last?`, answer: L / (people * use), unit: 'days', solution: [`collected = ${A} × ${r} × 0.8 = ${f(L)} L`, `daily use = ${people} × 20 = ${people * use} L`, `days = ${f(L)} ÷ ${people * use} = ${f(L / (people * use))} days`] }; },
    calorimetry: () => { const m = R(1, 3, 0.5), T = 75, P1 = P([2.5, 5, 10]); const Q = m * 4.18 * T, kg = Q / 1000 / (30 * 0.2); return { q: `Charcoal releases about 30 kJ per gram, but an old stove passes only 20 % of it to the pot. How many grams of charcoal are needed to heat ${m} kg of water from 25 °C to 100 °C?`, answer: kg * 1000, unit: 'g', solution: [`Q = ${m * 1000} g × 4.18 × 75 = ${f(Q * 1000)} J = ${f(Q)} kJ`, `useful energy per gram = 30 × 0.2 = 6 kJ`, `charcoal = ${f(Q)} ÷ 6 = ${f(kg * 1000)} g`, '(an improved stove with 40 % would need half)'] }; },
    'heater-time': () => { const L = R(50, 200, 10), P1 = P([1500, 2000, 3000]), T = R(20, 40, 5), price = 200; const E = (L * 4200 * T) / 3.6e6; return { q: `A ${P1} W water heater warms a ${L} L tank by ${T} °C. How long does it take (minutes), and what does it cost at an illustrative 200 RWF/kWh? (Give the time.)`, answer: (L * 4200 * T) / P1 / 60, unit: 'min', solution: [`energy = ${L} × 4 200 × ${T} = ${f(L * 4200 * T)} J = ${f(E)} kWh`, `time = ${f(L * 4200 * T)} ÷ ${P1} = ${f((L * 4200 * T) / P1 / 60)} min`, `cost = ${f(E)} × 200 = ${f(E * price)} RWF`] }; },
    'percent-yield': () => { const lime = R(2, 10, 1) * 100, got = 0; const theo = (lime / 100) * 56, actual = theo * R(70, 95, 1) / 100; return { q: `A kiln heats ${lime} kg of limestone (CaCO₃, M = 100) and produces ${f(actual)} kg of lime (CaO, M = 56). What is the percentage yield?`, answer: (100 * actual) / theo, unit: '%', solution: [`theoretical CaO = ${lime} ÷ 100 × 56 = ${f(theo)} kg`, `yield = ${f(actual)} ÷ ${f(theo)} × 100 = ${f((100 * actual) / theo)} %`] }; },
    pulley: () => { const m = R(20, 80, 5), n = R(2, 6, 1), eff = R(60, 90, 5); const W = m * 10, E = W / n / (eff / 100); return { q: `A builder lifts a ${m} kg bag of cement with a pulley system of ${n} supporting ropes. Friction means the system is only ${eff} % efficient. What effort is needed? (g = 10 N/kg)`, answer: E, unit: 'N', solution: [`load = ${m} × 10 = ${W} N`, `ideal effort = ${W} ÷ ${n} = ${f(W / n)} N`, `real effort = ${f(W / n)} ÷ ${eff / 100} = ${f(E)} N`] }; },
    'gas-from-metal': () => { const V = R(50, 500, 10); const m = (V / 24000) * 24; return { q: `A school needs ${V} cm³ of hydrogen at room conditions for a demonstration. What mass of magnesium (M = 24) must react with excess acid? (24 000 cm³ per mole)`, answer: m, unit: 'g', solution: [`moles H₂ = ${V} ÷ 24 000 = ${f(V / 24000, 5)} mol`, `moles Mg = same (1 : 1)`, `mass = ${f(V / 24000, 5)} × 24 = ${f(m, 4)} g`] }; },
    'download-time': () => { const n = R(5, 20, 1), s = R(100, 400, 50), r = P([10, 20, 50]); const t = (n * s * 8) / r / 60; return { q: `A school downloads ${n} lesson videos of ${s} MB each over a ${r} Mbps connection shared equally by 2 classrooms. How many minutes does it take?`, answer: t * 2, unit: 'min', solution: [`total = ${n} × ${s} = ${n * s} MB = ${n * s * 8} megabits`, `each room gets ${r / 2} Mbps`, `time = ${n * s * 8} ÷ ${r / 2} = ${f((n * s * 8) / (r / 2))} s = ${f(t * 2)} min`] }; },
  };

  /* ---------- 2. Generic advanced question: work backwards (inverse problem) ---------- */
  function inverse(m) {
    const L = CHP.LEARN && CHP.LEARN[m.id];
    for (let k = 0; k < 30; k++) {
      const p = {}; m.params.forEach((q) => (p[q.id] = grid(q)));
      const idx = mainIdx(m, p); if (idx < 0) continue;
      const r0 = liveRes(m, p)[idx];
      const pr = P(m.params); if (pr.max === pr.min) continue;
      // the answer must be unique: result must be strictly monotonic in this parameter
      const ys = []; for (let i = 0; i <= 12; i++) { const t = Object.assign({}, p, { [pr.id]: pr.min + ((pr.max - pr.min) * i) / 12 }); const rr = liveRes(m, t); ys.push(rr ? num(rr[idx][1]) : NaN); }
      if (ys.some((y) => !isFinite(y))) continue;
      const inc = ys.every((y, i) => i === 0 || y > ys[i - 1]), dec = ys.every((y, i) => i === 0 || y < ys[i - 1]);
      if (!inc && !dec) continue;
      const target = num(r0[1]); if (!isFinite(target) || target === 0) continue;
      const others = m.params.filter((q) => q !== pr).map((q) => `${q.label} = ${f(p[q.id], 5)}${unitTxt(q.unit)}`);
      const ex = L && L.ex && L.ex.length ? P(L.ex) : null;
      const stepsAt = (liveRes(m, p) && m.live(p, {}).steps || []).map(strip).slice(0, 4);
      return {
        q: `<b>Work backwards (real life${ex ? ' · ' + ex.place : ''}).</b> ${ex ? 'A situation like “' + ex.title + '”. ' : ''}${others.length ? others.join(', ') + '. ' : ''}The ${r0[0].toLowerCase()} is measured as <b>${f(target, 5)}${unitTxt(r0[2])}</b>. What is the ${pr.label.toLowerCase()}?`,
        answer: p[pr.id], unit: pr.unit || '', tol: 0.02, abs: (pr.step || 0) / 2,
        solution: [`Write the formula: ${strip(m.formula)}`, `Rearrange it to make the ${pr.label.toLowerCase()} the subject (or try values in the simulation).`, `Answer: ${pr.label} = ${f(p[pr.id], 5)}${unitTxt(pr.unit)}`, 'Check by putting it back into the formula:'].concat(stepsAt),
      };
    }
    return null;
  }
  CHP.advancedQuestion = function (m) {
    if (ADV[m.id] && Math.random() < 0.65) { try { const q = ADV[m.id](); q.q = '<b>Advanced real-life problem.</b> ' + q.q; return q; } catch (e) { /* fall through */ } }
    return inverse(m) || (ADV[m.id] ? ADV[m.id]() : null);
  };

  /* ---------- 3. No-lab practical ---------- */
  const HOME = [
    [/densit|float|archimedes|upthrust|hydrometer|floating/, 'Float or sink', ['A basin or bucket of water', 'A stone, a piece of wood, a plastic bottle cap, an egg', 'Salt and a spoon'], ['Predict which objects float, then test each one.', 'Put the egg in plain water (it sinks). Stir in spoons of salt until it floats.', 'Explain: salt makes the water denser, so the egg is now less dense than the water.']],
    [/liquid-pressure|pressure in liquids|hydraulic/, 'Water jets from a bottle', ['An empty plastic bottle', 'A nail to make holes (ask an adult)', 'Water'], ['Make three holes at different heights.', 'Fill with water and watch the jets.', 'The lowest jet goes furthest: pressure increases with depth.']],
    [/speed|acceleration|motion|suvat|velocity|stopping|wheel-distance/, 'Measure speed with your phone', ['A measured distance (count 10 big steps ≈ 10 m, or use a tape)', 'A phone stopwatch', 'A ball and a plank or slope'], ['Time a friend walking and running 20 m; calculate both speeds.', 'Roll a ball down a slope; time it over the first and second half.', 'Compare: does the ball speed up (accelerate)?']],
    [/pendulum|oscillat|spring|hooke|elastic|shm/, 'String pendulum and rubber band', ['A string and a small stone', 'A rubber band and a plastic bag with sand', 'A phone stopwatch and a ruler'], ['Time 10 swings for 3 string lengths; divide by 10.', 'Hang more sand in the bag from the rubber band and measure the stretch each time.', 'Plot length vs time, and load vs stretch.']],
    [/lever|moment|pulley|ramp|gear|simple machine|mechanical/, 'Balance and lifting', ['A ruler balanced on a pencil', 'Coins or bottle tops', 'A bicycle (if available)'], ['Balance 2 coins on one side with coins on the other at different distances.', 'Check: coins × distance is the same on both sides.', 'On a bicycle, count pedal turns vs wheel turns in different gears.']],
    [/heat|temperature|latent|cooling|expansion|thermal|heater|calorim/, 'Cooling and melting at home', ['Two cups (one with a lid)', 'Hot water from a flask (an adult pours it)', 'Ice cubes or very cold water, a phone timer'], ['Feel how fast each cup cools every 5 minutes (or use a kitchen thermometer if available).', 'Watch ice melt in a cup: the water stays cold until the ice has gone (latent heat).', 'Never touch boiling water; let an adult handle it.']],
    [/light|reflect|refract|lens|pinhole|mirror|critical|snell|magnif|grating|slit|wien/, 'Light with a torch and water', ['A glass of water and a pencil', 'A mirror and a torch or phone light', 'A cardboard box, foil and tracing paper'], ['Put the pencil in water: it looks bent (refraction).', 'Shine the torch at the mirror and see the reflected beam on a wall.', 'Make a pinhole camera from the box and look at a bright window.']],
    [/wave|sound|echo|frequency|period|doppler|decibel|intensity/, 'Waves with a rope and claps', ['A long rope or skipping rope', 'A wall at least 50 m away', 'A phone (a free sound-meter app if available)'], ['Shake the rope faster: the waves get shorter (higher frequency).', 'Clap and time the echo from a big wall; d = v × t ÷ 2.', 'Listen to a passing moto: the pitch drops as it passes (Doppler).']],
    [/electric|circuit|cells|ohm|resist|battery|charge|current|potential divider|power loss|qv|ac |rms|reactance|capacitor/, 'Electricity from labels and torches', ['A torch and its batteries', 'Appliance labels (phone charger, kettle, radio)', 'The electricity meter or token receipt'], ['Count the cells in a torch: how many volts in total?', 'Read the watts and volts on labels; calculate current I = P ÷ V.', 'Read the meter today and tomorrow: how many kWh did the home use?', 'Never open mains plugs or sockets.']],
    [/magnet|motor|induction|flux|transformer|faraday/, 'Magnets and dynamos', ['A magnet (from an old speaker or fridge)', 'Paper clips, a compass if available', 'A bicycle with a dynamo light'], ['See how many clips the magnet can hold at different distances.', 'Spin the bicycle wheel slowly and quickly: the dynamo lamp gets brighter with speed.', 'Read a phone charger label: input 230 V, output 5 V (a transformer inside).']],
    [/energy|work|power|efficiency/, 'Your own power', ['Stairs or a slope', 'A phone stopwatch', 'Your mass (from a scale) or estimate it'], ['Time yourself walking and running up the stairs.', 'Power = (mass × 10 × height) ÷ time.', 'Compare walking power and running power.']],
    [/gravit|orbit|kepler|escape|satellite|space|hubble|light-time|relativ/, 'Sky watching and scale models', ['A clear night sky', 'Stones or seeds for planets', 'A long field or road'], ['Observe the Moon on 5 nights and draw its shape.', 'Make a scale solar system: if the Sun is a football, Earth is a peppercorn 25 m away.', 'Discuss why satellites need such high speeds.']],
    [/acid|base|alkali|ph|titration|buffer|neutralis|ionisation/, 'Natural indicator from purple vegetables', ['Red cabbage or purple flowers/beans boiled in water (by an adult)', 'Food items: lemon juice, vinegar, baking soda, soap water', 'Clear cups or bottle caps'], ['Add a little purple liquid to each cup.', 'Acids turn it pink/red; alkalis turn it green/blue.', 'Add baking soda to vinegar slowly: watch the colour change back (neutralisation).', 'Use only food items and soap. Never use drain cleaner or battery acid.']],
    [/reaction-rate|rate|catalyst|arrhenius|kinetic/, 'Speed of a reaction', ['Two cups of water: one warm, one cold', 'Sugar cubes or effervescent tablets', 'Baking soda and vinegar, a balloon and bottle'], ['Drop a tablet in warm and in cold water; time how long each takes.', 'Crush a tablet: smaller pieces react faster (more surface area).', 'Put baking soda in a balloon on a bottle of vinegar and watch the gas inflate it.']],
    [/solution|concentration|dilution|solubil|dissolv|mixture|evaporat|crystal|ppm|juice|purity|mol\/l|g\/l/, 'Kitchen solutions', ['Water, salt, sugar, spoons and cups', 'A plate in the sun'], ['Count how many spoons of salt dissolve in one cup before some stays at the bottom (saturated).', 'Make juice concentrate in different ratios and compare taste.', 'Leave salty water on a plate in the sun; salt crystals appear as water evaporates.']],
    [/gas|boyle|charles|pressure law|combined|graham|diffusion/, 'Balloon and bottle gas laws', ['A balloon and an empty plastic bottle', 'Warm and cold water in basins', 'A syringe without a needle (from a pharmacy)'], ['Stretch the balloon over the bottle neck; stand it in warm water (balloon grows), then cold water (it shrinks).', 'Block the syringe tip and push: the air resists more as it is squeezed (Boyle).', 'Spray perfume in a corner and time how long the smell takes to reach you (diffusion).']],
    [/atom|isotope|electron|shell|ion|periodic|relative|mole|avogadro|formula|molecular/, 'Atoms with beans and bottle tops', ['Beans, seeds or bottle tops of different colours', 'Paper and a pen'], ['Build atoms: one colour for protons, one for neutrons, one for electrons in shells (2, 8, 8).', 'Build molecules like H₂O and CO₂ and count their mass (H = 1, C = 12, O = 16).', 'Count the grains in a spoon of rice, then imagine 6.02 × 10²³ of them.']],
    [/fuel|burn|combust|bond|enthalpy|hess|gibbs|cookstove|energy from a fuel/, 'Comparing cooking fuels (with an adult)', ['The family stove, a pot and a measured litre of water', 'A phone timer'], ['With an adult, time how long 1 L of water takes to boil on the stove.', 'Weigh or count the charcoal used.', 'Discuss ways to save fuel: a lid, dry fuel, improved stoves. Always cook with good ventilation.']],
    [/electrochem|cell e\.m\.f|electrolysis|nernst|electrode/, 'Fruit battery', ['A lemon or potato', 'A copper wire or coin and a galvanised (zinc-coated) nail', 'A small LED or headphones'], ['Push the copper and the zinc-coated nail into the lemon, not touching.', 'Touch the wires to headphones: you may hear a crackle (a tiny current).', 'Join several lemons in series to light an LED.']],
    [/chromatograph|rf/, 'Ink chromatography', ['Tissue paper or coffee filter strips', 'Water-based felt pens', 'A cup with a little water'], ['Draw a dot 2 cm from the bottom of the strip.', 'Dip the strip end in water (dot above the water).', 'Watch colours separate; measure distances and calculate Rf.']],
    [/conservation|reacting|yield|limiting|atom economy/, 'Mass is conserved', ['A kitchen scale (if available) or a balance made from a ruler', 'A plastic bottle, a balloon, vinegar and baking soda'], ['Put vinegar in the bottle and baking soda in the balloon; weigh everything.', 'Tip the soda in: gas fills the balloon.', 'Weigh again: the mass is the same because nothing escaped.']],
    [/radioact|half-life|nuclear|activity|decay|first-order/, 'Bottle-top decay model', ['50–100 bottle tops or coins', 'A box or bowl'], ['Shake them and pour out. Remove all that land face up (“decayed”).', 'Count those left; repeat with the rest.', 'Plot count vs throw: about half go each time (half-life = 1 throw).']],
    [/ai|neuron|classif|softmax|entropy|precision|accuracy|similarity|nearest|regression|gradient descent|mse|cross/, 'Be the AI', ['10–20 fruits or leaves (or pictures)', 'Paper for a table'], ['Write two features for each (size and colour, or weight and sweetness).', 'Plot them on a graph and see groups form.', 'Ask a friend to bring a new one: classify it by its nearest neighbour, then check if you were right.']],
    [/binary|hex|storage|password|pixel|image|compression|ip |network|download|video|algorithm|sort|search|typing/, 'Computing without a computer', ['Paper cards, a pen', 'A phone (optional)'], ['Make 8 cards with 1, 2, 4 … 128 dots and show numbers in binary by turning cards over.', 'Sort 10 numbered cards using bubble sort and count your comparisons.', 'Estimate how much storage your class photos would need.']],
  ];
  const MATHS = ['Find this formula in your daily life', ['Paper, pencil and a ruler', 'Real numbers from home, the market or school'], ['Collect three real situations where this formula applies (prices, distances, land sizes, marks…).', 'Write the numbers down, apply the formula and show your steps.', 'Check your answers with the simulation sliders on this page.']];
  const GENERAL = ['Observe and explain', ['A notebook', 'Your surroundings'], ['Look for this idea in daily life for one week and write down three examples.', 'For each, explain which quantities in the formula change.', 'Use the virtual practical above to test your explanation.']];
  function homeFor(m) {
    const text = (m.id + ' ' + m.title + ' ' + m.topic + ' ' + (m.keywords || '')).toLowerCase();
    const hit = HOME.find(([re]) => re.test(text));
    if (hit) return hit.slice(1);
    return m.subject === 'computing' ? MATHS : GENERAL;
  }

  CHP.renderPractical = function (pane, cur) {
    const m = cur.m, L = CHP.LEARN && CHP.LEARN[m.id];
    const p0 = Object.assign({}, cur.p), idx = mainIdx(m, p0);
    const prs = m.params.filter((q) => q.max > q.min);
    if (idx < 0 || !prs.length) { pane.innerHTML = homeHTML(m); return; }
    let xp = prs[0];
    const resName = liveRes(m, p0)[idx][0], resUnit = liveRes(m, p0)[idx][2] || '';
    pane.innerHTML = `<div class="nolab">
      <div class="nlintro"><b>No laboratory? No problem.</b> Do this practical with the simulation as your lab, then try the home activity with everyday materials. Write your results in your exercise book.</div>
      <h3>1 · Virtual practical</h3>
      <p><b>Aim:</b> find out how the <b>${resName.toLowerCase()}</b> depends on <select id="nlx" aria-label="Variable to change">${prs.map((q) => `<option value="${q.id}">${q.label.toLowerCase()}</option>`).join('')}</select>.</p>
      <p class="muted-p" id="nlctrl"></p>
      <div class="nltable" id="nltable"></div>
      <div class="nlbtns"><button class="btn primary" id="nlrun">Measure all</button><button class="btn" id="nlreset">Clear</button></div>
      <canvas id="nlcv" class="nlcv" aria-label="Graph of your results"></canvas>
      <div id="nlconc"></div>
      ${homeHTML(m)}</div>`;
    let rows = [];
    const build = () => {
      rows = []; for (let i = 0; i < 5; i++) { const raw = xp.min + ((xp.max - xp.min) * (i + 0.5)) / 5, st = xp.step || 1, x = +(Math.round(raw / st) * st).toFixed(6); rows.push({ x, pred: '', y: null }); }
      document.getElementById('nlctrl').innerHTML = `<b>Keep the same (control variables):</b> ${m.params.filter((q) => q !== xp).map((q) => `${q.label} = ${f(p0[q.id], 4)}${unitTxt(q.unit)}`).join('; ') || 'nothing else'}.`;
      draw();
    };
    const draw = () => {
      document.getElementById('nltable').innerHTML = `<table><thead><tr><th>Trial</th><th>${xp.label}${xp.unit ? ' (' + xp.unit + ')' : ''}</th><th>Your prediction</th><th>Measured ${resName.toLowerCase()}${resUnit ? ' (' + resUnit + ')' : ''}</th><th></th></tr></thead><tbody>${rows.map((r, i) => `<tr><td>${i + 1}</td><td>${f(r.x, 5)}</td><td><input data-pred="${i}" inputmode="decimal" value="${r.pred}" aria-label="Prediction for trial ${i + 1}"></td><td class="nly">${r.y == null ? '—' : f(r.y, 5)}</td><td><button class="btn small" data-meas="${i}">Measure</button></td></tr>`).join('')}</tbody></table>`;
      pane.querySelectorAll('[data-pred]').forEach((el) => el.addEventListener('input', () => (rows[+el.dataset.pred].pred = el.value)));
      pane.querySelectorAll('[data-meas]').forEach((b) => b.addEventListener('click', () => measure(+b.dataset.meas)));
      plot();
    };
    const measure = (i) => {
      const p = Object.assign({}, p0, { [xp.id]: rows[i].x }); const r = liveRes(m, p); rows[i].y = r ? num(r[idx][1]) : NaN;
      CHP.setParams({ [xp.id]: rows[i].x }); draw(); if (rows.every((r2) => r2.y != null)) conclude();
    };
    const plot = () => {
      const cv = document.getElementById('nlcv'), rc = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1; if (!rc.width) return;
      cv.width = rc.width * dpr; cv.height = rc.height * dpr; const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, rc.width, rc.height);
      const C = { ink: getComputedStyle(document.body).getPropertyValue('--ink') || '#111', muted: '#94a3b8', line: '#cbd5e1', accent: getComputedStyle(document.body).getPropertyValue('--accent') || '#0f766e', grid: 'rgba(148,163,184,.25)' };
      const pts = rows.filter((r) => r.y != null && isFinite(r.y)), preds = rows.filter((r) => r.pred !== '' && isFinite(+r.pred));
      const ys = pts.map((r) => r.y).concat(preds.map((r) => +r.pred)); let lo = Math.min(0, ...ys), hi = Math.max(1e-9, ...ys); if (hi === lo) hi = lo + 1;
      try { const pl = U.plot(ctx, C, { x: 54, y: 14, w: rc.width - 70, h: rc.height - 50 }, [xp.min, xp.max], [lo, hi * 1.1], { xlabel: xp.label, ylabel: resName.toLowerCase(), yfmt: (q) => f(q, 3), xfmt: (q) => f(q, 3) });
        preds.forEach((r) => U.dot(ctx, pl.X(r.x), pl.Y(+r.pred), 5, '#f59e0b'));
        if (pts.length > 1) U.line(ctx, pts.map((r) => [pl.X(r.x), pl.Y(r.y)]), C.accent, 2);
        pts.forEach((r) => U.dot(ctx, pl.X(r.x), pl.Y(r.y), 6, C.accent));
      } catch (e) { /* plot helper missing */ }
    };
    const conclude = () => {
      const ys = rows.map((r) => r.y), inc = ys.every((y, i) => i === 0 || y > ys[i - 1]), dec = ys.every((y, i) => i === 0 || y < ys[i - 1]), same = ys.every((y) => Math.abs(y - ys[0]) < 1e-9 * (1 + Math.abs(ys[0])));
      const ans = same ? 2 : inc ? 0 : dec ? 1 : 3;
      const opts = ['increases', 'decreases', 'stays the same', 'goes up and down'];
      const box = document.getElementById('nlconc');
      box.innerHTML = `<div class="nlq"><b>Conclusion:</b> As the ${xp.label.toLowerCase()} increases, the ${resName.toLowerCase()}…<div class="opts">${opts.map((o, i) => `<button class="opt" data-c="${i}">${o}</button>`).join('')}</div><div id="nlfb"></div></div>`;
      box.querySelectorAll('[data-c]').forEach((b) => b.addEventListener('click', () => {
        const ok = +b.dataset.c === ans; box.querySelectorAll('[data-c]').forEach((x) => { x.disabled = true; if (+x.dataset.c === ans) x.classList.add('right'); }); if (!ok) b.classList.add('wrong');
        const predOk = rows.filter((r) => r.pred !== '' && Math.abs(+r.pred - r.y) <= Math.max(Math.abs(r.y) * 0.1, 1e-9)).length;
        document.getElementById('nlfb').innerHTML = `<div class="feedback ${ok ? 'ok' : 'no'}"><b>${ok ? 'Correct.' : 'Look at the table again.'}</b> The ${resName.toLowerCase()} ${opts[ans]}. ${rows.some((r) => r.pred !== '') ? `Your predictions were within 10 % in ${predOk} of 5 trials.` : ''} Write the aim, table, graph and conclusion in your book like a real lab report.</div>`;
      }));
    };
    document.getElementById('nlx').addEventListener('change', (e) => { xp = prs.find((q) => q.id === e.target.value); build(); document.getElementById('nlconc').innerHTML = ''; });
    document.getElementById('nlrun').addEventListener('click', () => { rows.forEach((r, i) => { const p = Object.assign({}, p0, { [xp.id]: r.x }); const rr = liveRes(m, p); r.y = rr ? num(rr[idx][1]) : NaN; }); draw(); conclude(); });
    document.getElementById('nlreset').addEventListener('click', () => { build(); document.getElementById('nlconc').innerHTML = ''; });
    build();
    void L;
  };
  function homeHTML(m) {
    const [title, mats, steps] = homeFor(m);
    return `<h3>2 · Try it at home or in class: ${title}</h3>
      <div class="nlhome"><div><h4>You need</h4><ul>${mats.map((x) => `<li>${x}</li>`).join('')}</ul></div><div><h4>What to do</h4><ol>${steps.map((x) => `<li>${x}</li>`).join('')}</ol></div></div>
      <div class="nlsafe">⚠ Use only safe everyday materials. Ask a teacher or adult to help with hot water, sharp tools or electricity, and never mix household chemicals such as bleach and acids.</div>
      <h3>3 · Explain it in your own words</h3>
      <p>Draw a labelled picture of what happens, then explain it to a friend or family member using the words in the formula card. If you can teach it, you understand it.</p>`;
  }
})();
