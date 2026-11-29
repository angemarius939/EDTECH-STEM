/* CHP formula library: Senior 6. */
(function () {
  'use strict';
  const F = CHP.F, v = F.v, f = CHP.util.fmt;
  const fr = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;

  F({ id: 'time-dilation', s: 'physics', t: 'Relativity', y: 'S6', title: 'Time dilation (special relativity)', sc: 'space',
    f: `${v('t')} = ${fr(v('t0', 't₀'), '√(1 − ' + v('b', 'v²/c²') + ')')}`, sum: 'Clocks moving very fast run slow compared with clocks at rest. The effect is tiny at everyday speeds but huge near the speed of light.',
    v: [['t', 'Time measured by the observer at rest', 'years'], ['t₀', 'Time on the moving clock', 'years', 't0'], ['v/c', 'Speed as a fraction of light speed', '', 'b']],
    p: [['t0', 'Time on the spaceship', 0.1, 20, 0.1, 1, 'years'], ['b', 'Speed (fraction of c)', 0, 0.999, 0.001, 0.8, 'c']],
    o: (p) => [['Time on Earth', p.t0 / Math.sqrt(1 - p.b * p.b), 'years'], ['Stretch factor γ', 1 / Math.sqrt(1 - p.b * p.b), '']], st: (p) => [`γ = 1 ÷ √(1 − ${f(p.b, 4)}²) = ${f(1 / Math.sqrt(1 - p.b * p.b), 4)}`, `t = ${f(p.t0)} × ${f(1 / Math.sqrt(1 - p.b * p.b), 4)} = <b>${f(p.t0 / Math.sqrt(1 - p.b * p.b), 4)} years</b>`],
    q: (p) => `A spaceship travels at ${f(p.b, 3)}c. ${f(p.t0)} years pass on board. How many years pass on Earth?`, tol: 0.01, pr: ['At 0.6c, γ = 1.25. 4 years on the ship are how long on Earth?', ['4 years', '5 years', '3.2 years'], 1, '4 × 1.25 = 5 years.'],
    w: 'Moving clocks run slow by the factor γ = 1/√(1 − v²/c²).', an: 'A light clock bouncing in a moving train has a longer zigzag path, so each tick takes longer.', why: 'GPS satellites must correct for relativity or positions would drift kilometres a day.',
    u: [['GPS', 'Satellite clocks are adjusted for relativity every day.'], ['Muons from space', 'Fast muons from cosmic rays reach the ground only because their clocks slow down.'], ['Particle accelerators', 'Fast unstable particles live longer, exactly as predicted.']],
    how: ['Square v/c.', 'γ = 1 ÷ √(1 − (v/c)²).', 'Multiply the proper time by γ.'], mi: ['Dividing by γ instead of multiplying.'],
    ex: [['Space', 'Fast spaceship', '1 year passes on a ship moving at 0.8c.', { t0: 1, b: 0.8 }], ['Space', 'Very fast trip', 'An astronaut’s clock records 2.2 years at 0.995c.', { t0: 2.2, b: 0.995 }], ['Space', 'Slow rocket', '10 years on a ship at 0.1c.', { t0: 10, b: 0.1 }]] });

  F({ id: 'activity', s: 'physics', t: 'Nuclear physics · Activity', y: 'S6', title: 'Radioactive activity', sc: 'clinic',
    f: `${v('A')} = ${v('l', 'λ')}${v('N')} ,&nbsp; λ = ${fr('ln 2', v('h', 't½'))}`, sum: 'Activity is the number of nuclei decaying per second (becquerels). It equals the decay constant times the number of nuclei.',
    v: [['A', 'Activity', 'Bq'], ['λ', 'Decay constant', '/s', 'l'], ['N', 'Number of nuclei', '×10¹⁸'], ['t½', 'Half-life', 'hours', 'h']],
    p: [['N', 'Nuclei (×10¹⁸)', 0.001, 100, 0.001, 1, '×10¹⁸'], ['h', 'Half-life', 0.1, 10000, 0.1, 6, 'h']],
    o: (p) => [['Activity', (Math.LN2 / (p.h * 3600)) * p.N * 1e18, 'Bq']], st: (p) => [`λ = 0.693 ÷ (${f(p.h)} × 3 600) = ${(Math.LN2 / (p.h * 3600)).toExponential(3)} /s`, `A = λ × ${f(p.N)}×10¹⁸ = <b>${((Math.LN2 / (p.h * 3600)) * p.N * 1e18).toExponential(3)} Bq</b>`],
    q: (p) => `A sample has ${f(p.N)}×10¹⁸ nuclei with a half-life of ${f(p.h)} hours. What is its activity in Bq?`, tol: 0.02, pr: ['Same number of nuclei, shorter half-life → activity is…', ['higher', 'lower', 'the same'], 0, 'λ is bigger, so A = λN is bigger.'],
    w: 'Activity = λ × N, with λ = 0.693 ÷ half-life.', an: 'A crowd where each person has a small chance of leaving each second.', why: 'Hospitals choose tracer doses by activity.',
    u: [['Medical scans', 'Technetium-99m (half-life 6 h) is given in a carefully chosen activity.'], ['Smoke detectors', 'Americium in detectors has a very small activity.'], ['Nuclear safety', 'Activity limits protect workers and the public.']],
    how: ['Change half-life to seconds.', 'λ = 0.693 ÷ t½.', 'A = λN.'], mi: ['Leaving half-life in hours.'],
    ex: [['Hospital', 'Bone scan tracer', 'A dose contains 0.05×10¹⁸ nuclei of Tc-99m (half-life 6 h).', { N: 0.05, h: 6 }], ['Lab', 'Long-lived source', 'A source has 0.001×10¹⁸ nuclei with a half-life of 10 000 h.', { N: 0.001, h: 10000 }, 'room'], ['Lab', 'Iodine-131', '0.5×10¹⁸ nuclei of I-131 (half-life 193 h).', { N: 0.5, h: 193 }, 'lab']] });

  F({ id: 'reactance', s: 'physics', t: 'AC circuits · Inductors', y: 'S6', title: 'Inductive reactance', sc: 'power',
    f: `X<sub>L</sub> = 2π${v('fq', 'f')}${v('L')}`, sum: 'An inductor (coil) opposes changing current. The faster the current alternates, the more it resists.',
    v: [['X<sub>L</sub>', 'Reactance', 'Ω'], ['f', 'Frequency', 'Hz', 'fq'], ['L', 'Inductance', 'mH']],
    p: [['fq', 'Frequency', 1, 20000, 1, 50, 'Hz'], ['L', 'Inductance', 0.1, 1000, 0.1, 100, 'mH']],
    o: (p) => [['Reactance', 2 * Math.PI * p.fq * p.L / 1000, 'Ω']], st: (p) => [`X = 2π × ${p.fq} × ${f(p.L / 1000, 4)}`, `= <b>${f((2 * Math.PI * p.fq * p.L) / 1000, 4)} Ω</b>`],
    q: (p) => `A ${f(p.L)} mH coil is used at ${p.fq} Hz. What is its reactance?`, tol: 0.01, pr: ['Doubling the frequency makes a coil’s reactance…', ['double', 'half', 'the same'], 0, 'X = 2πfL.'],
    w: 'Reactance = 2π × frequency × inductance.', an: 'A heavy flywheel resists being shaken back and forth quickly.', why: 'Coils filter signals in radios, chargers and speakers.',
    u: [['Speaker crossovers', 'Coils send low notes to the woofer and block high notes.'], ['Phone chargers', 'Inductors smooth current in switching chargers.'], ['Radios', 'Coils with capacitors tune to a station’s frequency.']],
    how: ['Change mH to H.', 'Multiply 2π × f × L.'], mi: ['Leaving L in mH.'],
    ex: [['Power', 'Mains choke', 'A 200 mH choke at 50 Hz.', { fq: 50, L: 200 }], ['Music', 'Speaker crossover', 'A 2 mH coil at 5 000 Hz.', { fq: 5000, L: 2 }, 'room'], ['Phone', 'Charger inductor', 'A 0.1 mH coil at 20 000 Hz.', { fq: 20000, L: 0.1 }, 'phone']] });

  F({ id: 'rc-discharge', s: 'physics', t: 'Capacitors · Discharge', y: 'S6', title: 'Capacitor discharge (time constant)', sc: 'phone',
    f: `${v('V')} = ${v('V0', 'V₀')} e<sup>−${v('t')}/RC</sup> ,&nbsp; τ = ${v('R')}${v('C')}`, sum: 'A capacitor discharging through a resistor loses voltage exponentially. After one time constant RC, about 37 % remains.',
    v: [['V', 'Voltage after time t', 'V'], ['V₀', 'Starting voltage', 'V', 'V0'], ['R', 'Resistance', 'kΩ'], ['C', 'Capacitance', 'μF'], ['t', 'Time', 's']],
    p: [['V0', 'Starting voltage', 1, 400, 1, 12, 'V'], ['R', 'Resistance', 1, 1000, 1, 100, 'kΩ'], ['C', 'Capacitance', 1, 5000, 1, 100, 'μF'], ['t', 'Time', 0, 60, 0.5, 10, 's']],
    o: (p) => { const tau = p.R * 1e3 * p.C * 1e-6; return [['Voltage', p.V0 * Math.exp(-p.t / tau), 'V'], ['Time constant', tau, 's']]; },
    st: (p) => { const tau = p.R * 1e3 * p.C * 1e-6; return [`τ = ${p.R} kΩ × ${p.C} μF = ${f(tau)} s`, `V = ${p.V0} × e^(−${f(p.t)} ÷ ${f(tau)}) = <b>${f(p.V0 * Math.exp(-p.t / tau), 4)} V</b>`]; },
    q: (p) => `A ${p.C} μF capacitor charged to ${p.V0} V discharges through ${p.R} kΩ. What is the voltage after ${f(p.t)} s?`, tol: 0.01, abs: 0.001, pr: ['After one time constant, the voltage is about…', ['0 %', '37 %', '50 %'], 1, 'e⁻¹ ≈ 0.37.'],
    w: 'V = V₀ e^(−t/RC).', an: 'Water draining from a tank through a narrow pipe: fast at first, then slower.', why: 'Timers, camera flashes and heart defibrillators depend on RC timing.',
    u: [['Camera flash', 'A charged capacitor dumps its energy into the flash tube.'], ['Delay timers', 'Courtesy lights fade out slowly using RC circuits.'], ['Defibrillators', 'Capacitor discharge delivers a timed pulse to the heart.']],
    how: ['τ = R × C (in Ω and F).', 'V = V₀ e^(−t/τ).'], mi: ['Forgetting kΩ → Ω and μF → F.'],
    ex: [['Car', 'Fading light', 'A 1 000 μF capacitor at 12 V discharges through 10 kΩ; after 15 s.', { V0: 12, R: 10, C: 1000, t: 15 }, 'road'], ['Camera', 'Flash capacitor', 'A 200 μF capacitor at 300 V discharges through 50 kΩ; after 5 s.', { V0: 300, R: 50, C: 200, t: 5 }], ['Lab', 'One time constant', '100 μF, 100 kΩ, 12 V, after 10 s.', { V0: 12, R: 100, C: 100, t: 10 }, 'lab']] });

  F({ id: 'wien', s: 'physics', t: 'Radiation · Black bodies', y: 'S6', title: 'Wien’s law (colour of hot objects)', sc: 'space',
    f: `λ<sub>max</sub> = ${fr('2.9 × 10⁻³', v('T'))}`, sum: 'Hot objects glow. The hotter they are, the shorter the wavelength of their brightest light: red-hot, then white-hot, then blue.',
    v: [['λ<sub>max</sub>', 'Peak wavelength', 'nm'], ['T', 'Temperature', 'K']],
    p: [['T', 'Temperature', 300, 30000, 50, 5800, 'K']],
    o: (p) => [['Peak wavelength', (2.9e-3 / p.T) * 1e9, 'nm']], st: (p) => [`λ = 2.9×10⁻³ ÷ ${p.T}`, `= <b>${f((2.9e-3 / p.T) * 1e9)} nm</b>`, (2.9e-3 / p.T) * 1e9 > 750 ? '!Infrared: we feel it as heat.' : (2.9e-3 / p.T) * 1e9 < 380 ? '!Ultraviolet: brighter than visible blue.' : '!Visible light.'],
    q: (p) => `A star has a surface temperature of ${p.T} K. At what wavelength (nm) does it shine brightest?`, tol: 0.01, pr: ['A blue star is ___ than a red star.', ['hotter', 'cooler', 'the same temperature'], 0, 'Shorter peak wavelength → higher temperature.'],
    w: 'Peak wavelength = 2.9 × 10⁻³ ÷ temperature.', an: 'A charcoal fire glows red; a welding arc glows blue-white.', why: 'Astronomers find star temperatures and thermal cameras detect body heat.',
    u: [['Star temperatures', 'The Sun (5 800 K) peaks at about 500 nm, green-yellow light.'], ['Thermal cameras', 'People at 310 K glow in infrared around 9 400 nm.'], ['Fever screening', 'Infrared thermometers measure skin temperature without touching.']],
    how: ['Use temperature in kelvin.', 'Divide 2.9×10⁻³ by T.', '× 10⁹ for nm.'], mi: ['Using °C.'],
    ex: [['Space', 'The Sun', 'The Sun’s surface is about 5 800 K.', { T: 5800 }], ['Clinic', 'Human body', 'Skin is about 310 K.', { T: 310 }, 'clinic'], ['Kitchen', 'Charcoal fire', 'Glowing charcoal is about 1 200 K.', { T: 1200 }, 'kitchen']] });

  F({ id: 'stefan', s: 'physics', t: 'Radiation · Stefan–Boltzmann', y: 'S6', title: 'Stefan–Boltzmann law', sc: 'space',
    f: `${v('P')} = σ${v('A')}${v('T')}⁴`, sum: 'The power radiated by a hot object grows with the fourth power of its temperature: double the temperature, 16 times the power.',
    v: [['P', 'Power radiated', 'W'], ['σ', '5.67×10⁻⁸ W/m²K⁴', ''], ['A', 'Surface area', 'm²'], ['T', 'Temperature', 'K']],
    p: [['A', 'Area', 0.01, 10, 0.01, 1.8, 'm²'], ['T', 'Temperature', 200, 3000, 10, 310, 'K']],
    o: (p) => [['Power', 5.67e-8 * p.A * p.T ** 4, 'W']], st: (p) => [`P = 5.67×10⁻⁸ × ${f(p.A)} × ${p.T}⁴`, `= <b>${f(5.67e-8 * p.A * p.T ** 4)} W</b>`],
    q: (p) => `An object of area ${f(p.A)} m² is at ${p.T} K. How much power does it radiate? (σ = 5.67×10⁻⁸)`, tol: 0.01, pr: ['Doubling the kelvin temperature multiplies radiated power by…', ['2', '4', '16'], 2, '2⁴ = 16.'],
    w: 'Power = σ × area × T⁴.', an: 'A slightly hotter fire feels much hotter on your face.', why: 'It explains star brightness, cooling of buildings and solar panels.',
    u: [['Human body', 'A person radiates about 1 000 W (but absorbs most back from the surroundings).'], ['Stars', 'Star luminosity comes from size and temperature.'], ['Cool roofs', 'Light-coloured roofs radiate and reflect heat to keep houses cooler.']],
    how: ['Raise T to the fourth power.', 'Multiply by σ and A.'], mi: ['Using °C or squaring instead of the fourth power.'],
    ex: [['Clinic', 'A person', 'A person has 1.8 m² of skin at 306 K.', { A: 1.8, T: 306 }], ['Kitchen', 'Stove plate', 'A 0.03 m² stove plate at 800 K.', { A: 0.03, T: 800 }, 'kitchen'], ['Workshop', 'Hot furnace door', 'A 0.01 m² glowing furnace window at 2 800 K.', { A: 0.01, T: 2800 }, 'factory']] });

  F({ id: 'hubble', s: 'physics', t: 'Cosmology', y: 'S6', title: 'Hubble’s law', sc: 'space',
    f: `${v('vv', 'v')} = ${v('H0', 'H₀')} × ${v('d')}`, sum: 'Distant galaxies move away from us faster the further away they are. This is evidence that the universe is expanding.',
    v: [['v', 'Recession speed', 'km/s', 'vv'], ['H₀', 'Hubble constant ≈ 70', 'km/s per Mpc', 'H0'], ['d', 'Distance', 'Mpc']],
    p: [['d', 'Distance', 1, 5000, 1, 100, 'Mpc'], ['H0', 'Hubble constant', 60, 80, 1, 70, 'km/s/Mpc']],
    o: (p) => [['Recession speed', p.H0 * p.d, 'km/s'], ['Age estimate 1/H₀', 978 / p.H0, 'billion years']], st: (p) => [`v = ${p.H0} × ${p.d} = <b>${f(p.H0 * p.d)} km/s</b>`, `1/H₀ ≈ ${f(978 / p.H0)} billion years (rough age of the universe)`],
    q: (p) => `A galaxy is ${p.d} Mpc away. With H₀ = ${p.H0} km/s/Mpc, how fast is it receding?`, pr: ['A galaxy twice as far away recedes…', ['twice as fast', 'half as fast', 'at the same speed'], 0, 'v ∝ d.'],
    w: 'Speed = Hubble constant × distance.', an: 'Dots on a balloon being blown up all move apart; far dots separate fastest.', why: 'It tells us the universe began about 14 billion years ago.',
    u: [['Edwin Hubble (1929)', 'Hubble found galaxies receding in proportion to distance.'], ['Age of the universe', '1/H₀ gives roughly 14 billion years.'], ['Space telescopes', 'Telescopes such as JWST measure distant galaxies to refine H₀.']],
    how: ['Multiply H₀ by distance in Mpc.'], mi: ['Mixing up Mpc and light-years.'],
    ex: [['Space', 'Nearby galaxy', 'A galaxy 20 Mpc away.', { d: 20, H0: 70 }], ['Space', 'Distant galaxy', 'A galaxy 1 000 Mpc away.', { d: 1000, H0: 70 }], ['Space', 'Coma cluster', 'The Coma cluster is about 100 Mpc away.', { d: 100, H0: 70 }]] });

  F({ id: 'ac-rms', s: 'physics', t: 'AC electricity', y: 'S6', title: 'Peak and r.m.s. voltage', sc: 'power',
    f: `V<sub>rms</sub> = ${fr(v('V0', 'V<sub>peak</sub>'), '√2')}`, sum: 'Mains voltage swings up and down. The r.m.s. value is the steady DC voltage that would give the same heating effect.',
    v: [['V<sub>peak</sub>', 'Peak voltage', 'V', 'V0']], p: [['V0', 'Peak voltage', 1, 500, 1, 325, 'V']],
    o: (p) => [['r.m.s. voltage', p.V0 / Math.SQRT2, 'V'], ['Peak-to-peak', 2 * p.V0, 'V']], st: (p) => [`V_rms = ${p.V0} ÷ 1.414 = <b>${f(p.V0 / Math.SQRT2)} V</b>`],
    q: (p) => `An AC supply has a peak voltage of ${p.V0} V. What is its r.m.s. voltage?`, tol: 0.01, pr: ['Rwanda’s mains is 230 V r.m.s. Its peak is about…', ['230 V', '325 V', '163 V'], 1, '230 × 1.414 ≈ 325 V.'],
    w: 'r.m.s. = peak ÷ √2.', an: 'The “average push” of a swing that goes back and forth.', why: 'Appliance ratings (230 V) are r.m.s. values.',
    u: [['Mains supply', 'Rwanda uses 230 V r.m.s. at 50 Hz; the peak is about 325 V.'], ['Appliance labels', '“230 V” on a kettle means r.m.s.'], ['Oscilloscopes', 'Technicians read peak voltages from the screen and convert.']],
    how: ['Divide the peak by 1.414.'], mi: ['Dividing by 2.'],
    ex: [['Home', 'Mains socket', 'Peak voltage 325 V.', { V0: 325 }, 'room'], ['Workshop', 'Low-voltage transformer', 'Peak 17 V.', { V0: 17 }, 'factory'], ['USA', '120 V countries', 'Peak 170 V.', { V0: 170 }]] });

  F({ id: 'continuity', s: 'physics', t: 'Fluids · Flow', y: 'S6', title: 'Continuity: faster flow in narrow pipes', sc: 'farm',
    f: `${v('A1', 'A₁')}${v('v1', 'v₁')} = ${v('A2', 'A₂')}${v('v2', 'v₂')}`, sum: 'Water cannot pile up in a pipe, so where the pipe narrows the water must flow faster.',
    v: [['A₁', 'Wide area', 'cm²', 'A1'], ['v₁', 'Speed in the wide part', 'm/s', 'v1'], ['A₂', 'Narrow area', 'cm²', 'A2'], ['v₂', 'Speed in the narrow part', 'm/s', 'v2']],
    p: [['A1', 'Wide area', 1, 100, 1, 20, 'cm²'], ['v1', 'Speed in wide part', 0.1, 5, 0.1, 1, 'm/s'], ['A2', 'Narrow area', 0.1, 100, 0.1, 2, 'cm²']],
    o: (p) => [['Speed in narrow part', (p.A1 * p.v1) / p.A2, 'm/s'], ['Flow rate', p.A1 * 1e-4 * p.v1 * 1000, 'L/s']], st: (p) => [`v₂ = ${p.A1} × ${f(p.v1)} ÷ ${f(p.A2)}`, `= <b>${f((p.A1 * p.v1) / p.A2)} m/s</b>`],
    q: (p) => `Water flows at ${f(p.v1)} m/s in a pipe of area ${p.A1} cm². The pipe narrows to ${f(p.A2)} cm². What is the new speed?`, tol: 0.01, pr: ['Putting your thumb over a hose end makes the water…', ['faster', 'slower', 'stop'], 0, 'Smaller area → higher speed.'],
    w: 'Area × speed stays the same.', an: 'Traffic squeezing from three lanes into one must move faster to keep up.', why: 'It designs irrigation nozzles, water mains and blood flow understanding.',
    u: [['Irrigation', 'Drip and sprinkler nozzles speed water up to reach further.'], ['Water supply', 'Engineers size pipes to keep speeds safe.'], ['Medicine', 'Narrowed arteries make blood flow faster, which doctors detect.']],
    how: ['Multiply A₁ × v₁.', 'Divide by A₂.'], mi: ['Inverting the ratio.'],
    ex: [['Farm', 'Hose nozzle', 'Water at 1.5 m/s in a 5 cm² hose leaves a 0.5 cm² nozzle.', { A1: 5, v1: 1.5, A2: 0.5 }], ['Town', 'Water main', 'Water at 1 m/s in 80 cm² enters a 20 cm² pipe.', { A1: 80, v1: 1, A2: 20 }, 'out'], ['Clinic', 'Narrowed artery', 'Blood at 0.3 m/s in 0.5 cm² passes a 0.2 cm² narrowing.', { A1: 0.5, v1: 0.3, A2: 0.2 }, 'clinic']] });

  F({ id: 'nernst', s: 'chemistry', t: 'Electrochemistry · Nernst equation', y: 'S6', title: 'Nernst equation', sc: 'lab',
    f: `${v('E')} = ${v('E0', 'E°')} − ${fr('0.0592', v('n'))} log ${v('Q')}`, sum: 'Cell voltage changes with concentration. As a battery is used, Q grows and the voltage falls.',
    v: [['E', 'Cell voltage', 'V'], ['E°', 'Standard voltage', 'V', 'E0'], ['n', 'Electrons transferred', ''], ['Q', 'Reaction quotient (power of ten)', '']],
    p: [['E0', 'Standard voltage', 0.1, 3, 0.01, 1.1, 'V'], ['n', 'Electrons', 1, 4, 1, 2, ''], ['Q', 'Q = 10^x', -4, 4, 0.1, 0, '', (q) => '10^' + f(q)]],
    o: (p) => [['Cell voltage', p.E0 - (0.0592 / p.n) * p.Q, 'V']], st: (p) => [`E = ${f(p.E0)} − (0.0592 ÷ ${p.n}) × ${f(p.Q)}`, `= <b>${f(p.E0 - (0.0592 / p.n) * p.Q, 4)} V</b>`],
    q: (p) => `A cell has E° = ${f(p.E0)} V, n = ${p.n} and Q = 10^${f(p.Q)}. What is its voltage at 25 °C?`, tol: 0.01, pr: ['A Daniell cell (E° = 1.10 V) with Q = 1 has E =', ['1.10 V', '0 V', '0.0592 V'], 0, 'log 1 = 0.'],
    w: 'E = E° − (0.0592 ÷ n) log Q.', an: 'A battery is like a ball rolling downhill: it slows as the slope flattens.', why: 'It explains why batteries lose voltage as they run down and how pH meters work.',
    u: [['pH meters', 'Glass electrodes give a voltage that follows the Nernst equation.'], ['Batteries', 'Voltage drops as reactant concentrations fall.'], ['Nerve cells', 'Nerve membrane voltages follow Nernst-type equations.']],
    how: ['Find log Q.', 'Multiply by 0.0592 ÷ n.', 'Subtract from E°.'], mi: ['Using natural log with 0.0592.'],
    ex: [['Lab', 'Fresh Daniell cell', 'E° = 1.10 V, n = 2, Q = 10⁻².', { E0: 1.1, n: 2, Q: -2 }], ['Lab', 'Used cell', 'E° = 1.10 V, n = 2, Q = 10³.', { E0: 1.1, n: 2, Q: 3 }], ['Lab', 'Silver cell', 'E° = 0.46 V, n = 2, Q = 10¹.', { E0: 0.46, n: 2, Q: 1 }]] });

  F({ id: 'ksp', s: 'chemistry', t: 'Equilibrium · Solubility product', y: 'S6', title: 'Solubility product (Ksp)', sc: 'lab',
    f: `${v('s')} = √${v('K', 'K<sub>sp</sub>')} (for salts like AgCl)`, sum: 'For a sparingly soluble salt AB, Ksp = [A⁺][B⁻] = s², so the solubility s is the square root of Ksp.',
    v: [['s', 'Solubility', 'mol/L'], ['K<sub>sp</sub>', 'Solubility product (power of ten)', '', 'K']],
    p: [['K', 'Ksp = 10^x', -20, -2, 0.1, -10, '', (q) => '10^' + f(q)], ['M', 'Molar mass (AgCl 143.5, BaSO₄ 233)', 50, 300, 0.5, 143.5, 'g/mol']],
    o: (p) => [['Solubility', Math.sqrt(10 ** p.K), 'mol/L'], ['Solubility in g/L', Math.sqrt(10 ** p.K) * p.M, 'g/L']], st: (p) => [`s = √(10^${f(p.K)}) = <b>${Math.sqrt(10 ** p.K).toExponential(3)} mol/L</b>`, `× ${f(p.M)} = ${(Math.sqrt(10 ** p.K) * p.M).toExponential(3)} g/L`],
    q: (p) => `A salt AB has Ksp = 10^${f(p.K)}. What is its solubility in mol/L?`, tol: 0.02, pr: ['Smaller Ksp means the salt is…', ['less soluble', 'more soluble', 'the same'], 0, 's = √Ksp.'],
    w: 'Solubility = √Ksp for a 1 : 1 salt.', an: 'A crowded room that only lets in a fixed number of each pair.', why: 'It predicts precipitation in water treatment, kidney stones and X-ray contrast safety.',
    u: [['Barium meal', 'BaSO₄ (Ksp ≈ 10⁻¹⁰) is so insoluble that toxic barium does not enter the blood.'], ['Kidney stones', 'Calcium oxalate stones form when its Ksp is exceeded.'], ['Water hardness', 'Limescale (CaCO₃) forms when its Ksp is exceeded on heating.']],
    how: ['Write Ksp = s².', 'Square root.'], mi: ['Forgetting the square root.'],
    ex: [['Lab', 'Silver chloride', 'AgCl has Ksp = 1.8 × 10⁻¹⁰ (use 10^−9.74).', { K: -9.74, M: 143.5 }], ['Hospital', 'Barium sulfate', 'BaSO₄ has Ksp ≈ 10⁻¹⁰.', { K: -10, M: 233 }, 'clinic'], ['Kettle', 'Calcium carbonate', 'CaCO₃ has Ksp ≈ 10^−8.4.', { K: -8.4, M: 100 }, 'kitchen']] });

  F({ id: 'partition', s: 'chemistry', t: 'Separation · Partition', y: 'S6', title: 'Partition coefficient (solvent extraction)', sc: 'lab',
    f: `K = ${fr(v('c1', 'c<sub>organic</sub>'), v('c2', 'c<sub>water</sub>'))}`, sum: 'A solute shared between two liquids that do not mix splits in a fixed ratio K. This is used to extract substances.',
    v: [['K', 'Partition coefficient', ''], ['total', 'Total solute', 'g', 'T'], ['volumes', 'Equal volumes of each liquid', '', 'V']],
    p: [['K', 'Partition coefficient K', 0.1, 50, 0.1, 4, ''], ['T', 'Total solute', 0.1, 50, 0.1, 10, 'g']],
    o: (p) => [['Extracted into organic layer', (p.T * p.K) / (p.K + 1), 'g'], ['Left in water', p.T / (p.K + 1), 'g']], st: (p) => [`equal volumes: organic : water = ${f(p.K)} : 1`, `extracted = ${f(p.T)} × ${f(p.K)} ÷ ${f(p.K + 1)} = <b>${f((p.T * p.K) / (p.K + 1))} g</b>`],
    q: (p) => `${f(p.T)} g of a solute is shaken with equal volumes of water and an organic solvent. K = ${f(p.K)} (organic : water). How much ends up in the organic layer?`, tol: 0.01, pr: ['Two small extractions vs one big one with the same total solvent extract…', ['more with two small ones', 'more with one big one', 'the same'], 0, 'Repeated extractions remove more.'],
    w: 'K = concentration in organic ÷ concentration in water.', an: 'Tea leaves give flavour to hot water; some compounds prefer oil instead.', why: 'It extracts caffeine, medicines and essential oils.',
    u: [['Decaffeinated coffee', 'Caffeine is extracted from coffee using solvents.'], ['Medicines', 'Drug molecules are purified by extraction.'], ['Essential oils', 'Flower oils are separated from water.']],
    how: ['With equal volumes, organic share = K ÷ (K + 1).', 'Multiply by the total.'], mi: ['Using K as the fraction directly.'],
    ex: [['Coffee factory', 'Extracting caffeine', '5 g of caffeine, K = 9.', { T: 5, K: 9 }, 'factory'], ['Lab', 'Iodine extraction', '2 g of iodine shared between water and an organic solvent, K = 50.', { T: 2, K: 50 }], ['Perfume', 'Plant oil', '10 g of plant oil, K = 4.', { T: 10, K: 4 }, 'farm']] });

  F({ id: 'beer-lambert', s: 'chemistry', t: 'Analysis · Colorimetry', y: 'S6', title: 'Beer–Lambert law', sc: 'clinic',
    f: `${v('A')} = ε ${v('c')} ${v('l')}`, sum: 'The darker a coloured solution, the more light it absorbs. Absorbance is proportional to concentration, so colorimeters measure concentration.',
    v: [['A', 'Absorbance', ''], ['ε', 'Molar absorptivity', 'L/mol/cm', 'e'], ['c', 'Concentration', 'mmol/L'], ['l', 'Path length', 'cm']],
    p: [['e', 'Molar absorptivity ε', 10, 5000, 10, 1000, 'L/mol/cm'], ['c', 'Concentration', 0.01, 5, 0.01, 0.5, 'mmol/L'], ['l', 'Path length', 0.5, 5, 0.5, 1, 'cm']],
    o: (p) => [['Absorbance', p.e * (p.c / 1000) * p.l, ''], ['Light transmitted', 100 * 10 ** -(p.e * (p.c / 1000) * p.l), '%']], st: (p) => [`A = ${p.e} × ${f(p.c / 1000, 5)} × ${f(p.l)}`, `= <b>${f(p.e * (p.c / 1000) * p.l, 4)}</b>`, `transmitted = 10^−A = ${f(100 * 10 ** -(p.e * (p.c / 1000) * p.l))} %`],
    q: (p) => `A solution with ε = ${p.e} L/mol/cm and concentration ${f(p.c)} mmol/L is in a ${f(p.l)} cm cell. What is its absorbance?`, tol: 0.01, pr: ['Doubling the concentration makes absorbance…', ['double', 'half', 'square'], 0, 'A ∝ c.'],
    w: 'Absorbance = ε × concentration × path length.', an: 'Strong tea blocks more light than weak tea.', why: 'Hospitals and water labs measure concentrations quickly by colour.',
    u: [['Blood tests', 'Glucose and haemoglobin are measured with colorimeters.'], ['Water testing', 'Kits measure nitrate and fluoride by colour.'], ['Food industry', 'Colour checks keep drinks consistent.']],
    how: ['Change mmol/L to mol/L.', 'Multiply ε × c × l.'], mi: ['Forgetting unit conversion.'],
    ex: [['Hospital', 'Haemoglobin test', 'ε = 2 000, c = 0.2 mmol/L, l = 1 cm.', { e: 2000, c: 0.2, l: 1 }], ['Water lab', 'Nitrate test', 'ε = 500, c = 1 mmol/L, l = 1 cm.', { e: 500, c: 1, l: 1 }, 'lab'], ['Factory', 'Juice colour', 'ε = 1 200, c = 0.5 mmol/L, l = 2 cm.', { e: 1200, c: 0.5, l: 2 }, 'factory']] });

  F({ id: 'ionisation', s: 'chemistry', t: 'Acids · Degree of ionisation', y: 'S6', title: 'Percentage ionisation of a weak acid', sc: 'lab',
    f: `% ionised = √${fr(v('Ka', 'K<sub>a</sub>'), v('c'))} × 100`, sum: 'Only a small fraction of a weak acid splits into ions. The fraction gets bigger when the acid is more dilute.',
    v: [['K<sub>a</sub>', 'Acid dissociation constant (power of ten)', '', 'Ka'], ['c', 'Concentration', 'mol/L']],
    p: [['Ka', 'Ka = 10^x', -10, -2, 0.01, -4.76, '', (q) => '10^' + f(q)], ['c', 'Concentration', 0.001, 2, 0.001, 0.1, 'mol/L']],
    o: (p) => [['Percentage ionised', 100 * Math.min(1, Math.sqrt(10 ** p.Ka / p.c)), '%']], st: (p) => [`√(10^${f(p.Ka)} ÷ ${f(p.c, 4)}) = ${f(Math.sqrt(10 ** p.Ka / p.c), 4)}`, `= <b>${f(100 * Math.min(1, Math.sqrt(10 ** p.Ka / p.c)), 4)} %</b>`],
    q: (p) => `A weak acid has Ka = 10^${f(p.Ka)} at ${f(p.c, 4)} mol/L. What percentage is ionised?`, ok: (p) => 10 ** p.Ka / p.c < 0.05, tol: 0.02, pr: ['Diluting a weak acid makes its percentage ionisation…', ['bigger', 'smaller', 'the same'], 0, '√(Ka/c) grows as c falls.'],
    w: '% ionised = √(Ka ÷ c) × 100.', an: 'In a less crowded room, more pairs split up.', why: 'It explains why vinegar is mild and how buffers and drugs behave.',
    u: [['Vinegar', 'Only about 1 % of ethanoic acid in vinegar is ionised.'], ['Aspirin', 'Drug absorption depends on how ionised a drug is in the stomach.'], ['Acid rain', 'Weak acids in rain ionise more as they are diluted.']],
    how: ['Divide Ka by c.', 'Square root.', '× 100.'], mi: ['Forgetting the square root.'],
    ex: [['Kitchen', 'Vinegar', 'Ethanoic acid Ka = 10^−4.76 at 0.8 mol/L.', { Ka: -4.76, c: 0.8 }, 'kitchen'], ['Lab', 'Dilute acid', 'Ka = 10^−4.76 at 0.01 mol/L.', { Ka: -4.76, c: 0.01 }], ['Pharmacy', 'Aspirin', 'Ka = 10^−3.5 at 0.01 mol/L.', { Ka: -3.5, c: 0.01 }, 'clinic']] });

  F({ id: 'softmax', s: 'computing', t: 'AI · Classification', y: 'S6', title: 'Softmax (turning scores into probabilities)', sc: 'phone',
    f: `P(A) = ${fr('e<sup>' + v('a') + '</sup>', 'e<sup>' + v('a') + '</sup> + e<sup>' + v('b') + '</sup>')}`, sum: 'A neural network gives raw scores to each class. Softmax turns them into probabilities that add up to 1.',
    v: [['a', 'Score for class A', ''], ['b', 'Score for class B', '']],
    p: [['a', 'Score for “cat”', -5, 10, 0.1, 2, ''], ['b', 'Score for “dog”', -5, 10, 0.1, 0.5, '']],
    o: (p) => [['P(cat)', Math.exp(p.a) / (Math.exp(p.a) + Math.exp(p.b)), ''], ['P(dog)', Math.exp(p.b) / (Math.exp(p.a) + Math.exp(p.b)), '']], st: (p) => [`e^${f(p.a)} = ${f(Math.exp(p.a), 4)}, e^${f(p.b)} = ${f(Math.exp(p.b), 4)}`, `P(cat) = ${f(Math.exp(p.a), 4)} ÷ ${f(Math.exp(p.a) + Math.exp(p.b), 4)} = <b>${f(Math.exp(p.a) / (Math.exp(p.a) + Math.exp(p.b)), 4)}</b>`],
    q: (p) => `A classifier scores “cat” ${f(p.a)} and “dog” ${f(p.b)}. Using softmax, what is P(cat)?`, tol: 0.01, abs: 0.001, pr: ['If both scores are equal, softmax gives each class…', ['0.5', '1', '0'], 0, 'Equal exponentials share equally.'],
    w: 'Probability = e^score ÷ sum of e^scores.', an: 'Turning election votes into percentages, but exaggerating the leader’s lead.', why: 'Every image, speech and text classifier ends with softmax.',
    u: [['Photo apps', 'Phones label photos with the class of highest softmax probability.'], ['Language models', 'AI chat models use softmax to choose the next word.'], ['Medical AI', 'Diagnostic AI reports a probability for each condition.']],
    how: ['Exponentiate each score.', 'Divide each by their sum.'], mi: ['Dividing raw scores by their sum.'],
    ex: [['Phone', 'Photo app', 'Scores: cat 3, dog 1.', { a: 3, b: 1 }], ['Farm', 'Leaf disease app', 'Scores: healthy 0.5, diseased 2.5.', { a: 0.5, b: 2.5 }, 'farm'], ['Email', 'Spam filter', 'Scores: spam 1.2, not spam 1.0.', { a: 1.2, b: 1 }, 'room']] });

  F({ id: 'cross-entropy', s: 'computing', t: 'AI · Loss functions', y: 'S6', title: 'Cross-entropy loss', sc: 'room',
    f: `loss = −ln(${v('p')})`, sum: 'When training a classifier, the loss is the negative log of the probability given to the correct answer. Confident and right → small loss; confident and wrong → huge loss.',
    v: [['p', 'Probability given to the correct class', '']], p: [['p', 'Probability of correct class', 0.01, 1, 0.01, 0.7, '']],
    o: (p) => [['Loss', -Math.log(p.p), '']], st: (p) => [`loss = −ln(${f(p.p)}) = <b>${f(-Math.log(p.p), 4)}</b>`],
    q: (p) => `A model gives probability ${f(p.p)} to the correct class. What is the cross-entropy loss?`, tol: 0.01, abs: 0.001, pr: ['Which has the bigger loss: p = 0.9 or p = 0.1 for the correct class?', ['0.9', '0.1', 'Same'], 1, '−ln 0.1 ≈ 2.3 vs −ln 0.9 ≈ 0.1.'],
    w: 'Loss = −ln(probability of the right answer).', an: 'A teacher who marks harder when you are confidently wrong.', why: 'Training AI means lowering this loss over millions of examples.',
    u: [['Image recognition', 'Networks are trained to minimise cross-entropy on labelled photos.'], ['Speech recognition', 'Voice assistants learn by lowering this loss.'], ['Translation', 'Translation models are trained with cross-entropy.']],
    how: ['Take the natural log of p.', 'Change the sign.'], mi: ['Using log of the wrong class.'],
    ex: [['Phone', 'Confident and right', 'The model gives 0.95 to the correct label.', { p: 0.95 }, 'phone'], ['Lab', 'Unsure', 'The model gives 0.5 to the correct label.', { p: 0.5 }], ['Farm', 'Confident and wrong', 'The model gives only 0.05 to the correct label.', { p: 0.05 }, 'farm']] });

  F({ id: 'accuracy', s: 'computing', t: 'AI · Evaluating models', y: 'S6', title: 'Accuracy of a classifier', sc: 'clinic',
    f: `accuracy = ${fr(v('tp', 'TP') + ' + ' + v('tn', 'TN'), 'total')}`, sum: 'Accuracy is the share of all predictions that were right. It can be misleading when one class is rare.',
    v: [['TP', 'True positives', '', 'tp'], ['TN', 'True negatives', '', 'tn'], ['FP', 'False positives', '', 'fp'], ['FN', 'False negatives', '', 'fn']],
    p: [['tp', 'True positives', 0, 500, 1, 40, ''], ['tn', 'True negatives', 0, 1000, 1, 900, ''], ['fp', 'False positives', 0, 200, 1, 30, ''], ['fn', 'False negatives', 0, 200, 1, 30, '']], ok: (p) => p.tp + p.tn + p.fp + p.fn > 0,
    o: (p) => [['Accuracy', (100 * (p.tp + p.tn)) / (p.tp + p.tn + p.fp + p.fn), '%']], st: (p) => [`correct = ${p.tp} + ${p.tn} = ${p.tp + p.tn}`, `total = ${p.tp + p.tn + p.fp + p.fn}`, `accuracy = <b>${f((100 * (p.tp + p.tn)) / (p.tp + p.tn + p.fp + p.fn))} %</b>`],
    q: (p) => `A test has TP = ${p.tp}, TN = ${p.tn}, FP = ${p.fp}, FN = ${p.fn}. What is its accuracy (%)?`, tol: 0.01, pr: ['A disease affects 1 % of people. A test that always says “healthy” has accuracy…', ['1 %', '50 %', '99 %'], 2, 'It is right for the 99 % who are healthy, yet useless.'],
    w: 'Accuracy = correct ÷ total.', an: 'Your test score: correct answers out of all questions.', why: 'Accuracy is the first number reported for AI models, but must be read with care.',
    u: [['Medical screening', 'For rare diseases, recall matters more than accuracy.'], ['Spam filters', 'High accuracy is needed so few real emails are lost.'], ['AI competitions', 'Models are ranked by accuracy on test sets.']],
    how: ['Add TP and TN.', 'Divide by all four counts.'], mi: ['Trusting accuracy when classes are unbalanced.'],
    ex: [['Health centre', 'Malaria test', 'TP 90, TN 850, FP 40, FN 20.', { tp: 90, tn: 850, fp: 40, fn: 20 }], ['Email', 'Spam filter', 'TP 300, TN 650, FP 10, FN 40.', { tp: 300, tn: 650, fp: 10, fn: 40 }, 'room'], ['Farm', 'Disease app', 'TP 60, TN 25, FP 5, FN 10.', { tp: 60, tn: 25, fp: 5, fn: 10 }, 'farm']] });

  F({ id: 'cosine-similarity', s: 'computing', t: 'AI · Similarity', y: 'S6', title: 'Cosine similarity', sc: 'phone',
    f: `cos θ = ${fr(v('a1', 'a₁') + v('b1', 'b₁') + ' + ' + v('a2', 'a₂') + v('b2', 'b₂'), '|a| |b|')}`, sum: 'AI compares meanings of words and documents as vectors. Cosine similarity is 1 for the same direction, 0 for unrelated, −1 for opposite.',
    v: [['a₁, a₂', 'Vector A', '', 'a1'], ['b₁, b₂', 'Vector B', '', 'b1']],
    p: [['a1', 'a₁', -10, 10, 0.5, 3, ''], ['a2', 'a₂', -10, 10, 0.5, 4, ''], ['b1', 'b₁', -10, 10, 0.5, 4, ''], ['b2', 'b₂', -10, 10, 0.5, 3, '']], ok: (p) => Math.hypot(p.a1, p.a2) > 0 && Math.hypot(p.b1, p.b2) > 0,
    o: (p) => { const d = Math.hypot(p.a1, p.a2) * Math.hypot(p.b1, p.b2); return [['Cosine similarity', d ? (p.a1 * p.b1 + p.a2 * p.b2) / d : 0, '']]; },
    st: (p) => [`dot = ${f(p.a1)}×${f(p.b1)} + ${f(p.a2)}×${f(p.b2)} = ${f(p.a1 * p.b1 + p.a2 * p.b2)}`, `|a| = ${f(Math.hypot(p.a1, p.a2), 4)}, |b| = ${f(Math.hypot(p.b1, p.b2), 4)}`, `cos θ = <b>${f((p.a1 * p.b1 + p.a2 * p.b2) / (Math.hypot(p.a1, p.a2) * Math.hypot(p.b1, p.b2) || 1), 4)}</b>`],
    q: (p) => `Find the cosine similarity of vectors (${f(p.a1)}, ${f(p.a2)}) and (${f(p.b1)}, ${f(p.b2)}).`, tol: 0.01, abs: 0.005, pr: ['Vectors (1, 0) and (0, 1) have cosine similarity…', ['1', '0', '−1'], 1, 'They are at 90°.'],
    w: 'Cosine similarity = dot product ÷ (lengths multiplied).', an: 'Two arrows pointing the same way agree; at right angles they have nothing in common.', why: 'Search engines and recommendation systems use it to find similar items.',
    u: [['Search engines', 'Queries and pages are compared by cosine similarity of their vectors.'], ['Recommendations', 'Apps suggest songs whose vectors point like the ones you like.'], ['AI assistants', 'Text embeddings are compared to find relevant information.']],
    how: ['Dot product: a₁b₁ + a₂b₂.', 'Divide by |a| × |b|.'], mi: ['Forgetting to divide by the lengths.'],
    ex: [['Music app', 'Similar songs', 'Song vectors (3, 4) and (4, 3).', { a1: 3, a2: 4, b1: 4, b2: 3 }], ['Search', 'Unrelated pages', 'Vectors (5, 0) and (0, 2).', { a1: 5, a2: 0, b1: 0, b2: 2 }, 'room'], ['Reviews', 'Opposite opinions', 'Vectors (2, 1) and (−4, −2).', { a1: 2, a2: 1, b1: -4, b2: -2 }, 'market']] });

  F({ id: 'logistic-growth', s: 'computing', t: 'Mathematics · Modelling', y: 'S6', title: 'Logistic growth', sc: 'farm',
    f: `${v('N')} = ${fr(v('K'), '1 + ((' + v('K') + ' − ' + v('N0', 'N₀') + ')/' + v('N0', 'N₀') + ') e<sup>−' + v('r') + v('t') + '</sup>')}`, sum: 'Populations grow fast at first, then slow as they approach the carrying capacity K (limited food or space).',
    v: [['N', 'Population at time t', ''], ['K', 'Carrying capacity', ''], ['N₀', 'Starting population', '', 'N0'], ['r', 'Growth rate', '/year'], ['t', 'Time', 'years']],
    p: [['K', 'Carrying capacity', 100, 10000, 100, 1000, ''], ['N0', 'Starting population', 1, 500, 1, 20, ''], ['r', 'Growth rate', 0.05, 2, 0.05, 0.5, '/year'], ['t', 'Time', 0, 30, 0.5, 8, 'years']],
    o: (p) => [['Population', p.K / (1 + ((p.K - p.N0) / p.N0) * Math.exp(-p.r * p.t)), '']], st: (p) => [`N = ${p.K} ÷ (1 + ${f((p.K - p.N0) / p.N0)} × e^(−${f(p.r)} × ${f(p.t)}))`, `= <b>${f(p.K / (1 + ((p.K - p.N0) / p.N0) * Math.exp(-p.r * p.t)))}</b>`],
    q: (p) => `A fish pond can hold ${p.K} fish. It starts with ${p.N0} fish growing at r = ${f(p.r)} per year. How many fish are there after ${f(p.t)} years?`, ok: (p) => p.N0 < p.K, tol: 0.01, pr: ['A logistic population grows fastest when it is at…', ['half of K', 'the start', 'K'], 0, 'Growth rate peaks at N = K/2.'],
    w: 'Growth slows as the population nears K.', an: 'Filling a classroom: easy at first, then harder to find a seat.', why: 'It models fish farms, disease spread, technology adoption and wildlife.',
    u: [['Fish farming', 'Fish cages on Lake Kivu have a carrying capacity set by food and oxygen.'], ['Epidemics', 'Infections in a closed community follow an S-shaped curve.'], ['Mobile phones', 'Phone adoption grew slowly, then quickly, then levelled off.']],
    how: ['Find (K − N₀) ÷ N₀.', 'Multiply by e^(−rt).', 'N = K ÷ (1 + that).'], mi: ['Letting N exceed K.'],
    ex: [['Lake Kivu', 'Fish cage', 'K = 2 000 fish, start 50, r = 0.8, after 5 years.', { K: 2000, N0: 50, r: 0.8, t: 5 }, 'lake'], ['Village', 'Phone users', 'K = 5 000 people, start 100, r = 0.6, after 8 years.', { K: 5000, N0: 100, r: 0.6, t: 8 }, 'phone'], ['Farm', 'Goats on a hill', 'K = 300, start 20, r = 0.4, after 10 years.', { K: 300, N0: 20, r: 0.4, t: 10 }]] });

  F({ id: 'rotation', s: 'computing', t: 'Mathematics · Transformations', y: 'S6', title: 'Rotating a point (rotation matrix)', sc: 'phone',
    f: `x′ = ${v('x')} cos θ − ${v('y')} sin θ ,&nbsp; y′ = ${v('x')} sin θ + ${v('y')} cos θ`, sum: 'Games and maps rotate points using a rotation matrix. Each point turns by angle θ around the origin.',
    v: [['x, y', 'Original point', '', 'x'], ['θ', 'Rotation angle', '°', 'th']],
    p: [['x', 'x', -10, 10, 0.5, 4, ''], ['y', 'y', -10, 10, 0.5, 1, ''], ['th', 'Angle θ', 0, 360, 5, 90, '°']],
    o: (p) => { const a = (p.th * Math.PI) / 180; return [['New x′', p.x * Math.cos(a) - p.y * Math.sin(a), ''], ['New y′', p.x * Math.sin(a) + p.y * Math.cos(a), '']]; },
    st: (p) => { const a = (p.th * Math.PI) / 180; return [`cos ${p.th}° = ${f(Math.cos(a), 4)}, sin ${p.th}° = ${f(Math.sin(a), 4)}`, `x′ = <b>${f(p.x * Math.cos(a) - p.y * Math.sin(a), 4)}</b>`, `y′ = ${f(p.x * Math.sin(a) + p.y * Math.cos(a), 4)}`]; },
    q: (p) => `Rotate the point (${f(p.x)}, ${f(p.y)}) by ${p.th}° anticlockwise about the origin. What is the new x-coordinate?`, tol: 0.01, abs: 0.01, pr: ['Rotating (1, 0) by 90° anticlockwise gives…', ['(0, 1)', '(−1, 0)', '(0, −1)'], 0, 'x′ = 0, y′ = 1.'],
    w: 'Multiply by the matrix [[cos θ, −sin θ], [sin θ, cos θ]].', an: 'Turning a page on a table: every point moves round the pin.', why: 'Every game, map app and robot arm uses rotation matrices.',
    u: [['Video games', 'Characters and cameras rotate using these formulas every frame.'], ['Map apps', 'Maps rotate to match the direction you face.'], ['Robots and drones', 'Drones compute rotations to stay stable.']],
    how: ['Find cos θ and sin θ.', 'Apply both formulas.'], mi: ['Mixing up the signs.'],
    ex: [['Game', 'Turning a car', 'Rotate (4, 1) by 90°.', { x: 4, y: 1, th: 90 }], ['Map app', 'Map rotation', 'Rotate (3, 3) by 45°.', { x: 3, y: 3, th: 45 }], ['Drone', 'Drone arm', 'Rotate (2, 0) by 120°.', { x: 2, y: 0, th: 120 }, 'out']] });

  F({ id: 'crack-time', s: 'computing', t: 'Computing · Cyber security', y: 'S6', title: 'Time to crack a password', sc: 'phone',
    f: `time = ${fr(v('c') + '<sup>' + v('L') + '</sup>', v('g', 'guesses per second'))}`, sum: 'An attacker guessing every possible password needs on average half of all combinations. Longer passwords make this take impossibly long.',
    v: [['c', 'Characters available', ''], ['L', 'Password length', ''], ['g', 'Guesses per second (power of ten)', '']],
    p: [['c', 'Characters available', 10, 94, 1, 62, ''], ['L', 'Length', 4, 16, 1, 8, ''], ['g', 'Guesses per second = 10^x', 3, 12, 1, 9, '', (q) => '10^' + q]],
    o: (p) => { const t = p.c ** p.L / 2 / 10 ** p.g; return [['Average time', t / 86400, 'days'], ['In years', t / 3.156e7, 'years']]; },
    st: (p) => { const t = p.c ** p.L / 2 / 10 ** p.g; return [`combinations = ${p.c}^${p.L} = ${(p.c ** p.L).toExponential(3)}`, `average = half ÷ 10^${p.g} = ${t.toExponential(3)} s`, `= <b>${(t / 86400).toExponential(3)} days</b> (${(t / 3.156e7).toExponential(2)} years)`]; },
    q: (p) => `A password uses ${p.c} characters and is ${p.L} long. An attacker tries 10^${p.g} guesses per second. On average, how many days would it take?`, ok: (p) => p.c ** p.L / 2 / 10 ** p.g / 86400 > 0.01 && p.c ** p.L / 2 / 10 ** p.g / 86400 < 1e15, tol: 0.02, pr: ['Which helps more: going from 8 to 12 characters, or adding symbols to 8 characters?', ['Longer password', 'Adding symbols', 'Same'], 0, 'Length grows the number of combinations exponentially.'],
    w: 'Average time = combinations ÷ 2 ÷ guess speed.', an: 'Searching for one key on a giant keyring; each extra character multiplies the keys.', why: 'It shows why long passphrases protect accounts.',
    u: [['Password advice', 'Security experts recommend long passphrases over short complex ones.'], ['Mobile money', 'PIN lockouts stop attackers from trying all combinations.'], ['Data breaches', 'Leaked weak passwords are cracked within minutes.']],
    how: ['Combinations = c^L.', 'Halve and divide by guesses per second.', 'Convert seconds to days.'], mi: ['Forgetting the powers grow very fast.'],
    ex: [['Phone', 'Short password', '8 lowercase letters (26), 10⁹ guesses/s.', { c: 26, L: 8, g: 9 }], ['Office', 'Strong password', '12 mixed characters (62), 10⁹ guesses/s.', { c: 62, L: 12, g: 9 }, 'room'], ['Phone', 'PIN offline', '6 digits (10), 10³ guesses/s.', { c: 10, L: 6, g: 3 }]] });
})();
