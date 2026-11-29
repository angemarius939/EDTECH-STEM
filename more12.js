/* CHP formula library III: Senior 6. */
(function () {
  'use strict';
  const F = CHP.F, f = CHP.util.fmt;
  const U = (t, d) => [t, d];
  const h = 6.63e-34, c = 3e8, e = 1.6e-19, me = 9.11e-31;

  /* ---------------- Physics ---------------- */
  F({ id: 'length-contraction', s: 'physics', t: 'Relativity', y: 'S6', title: 'Length contraction', sc: 'space',
    f: 'L = L₀ √(1 − v²/c²)', sum: 'Objects moving close to the speed of light look shorter along their direction of motion.',
    p: [['L0', 'Rest length', 1, 1000, 1, 100, 'm'], ['b', 'Speed (fraction of c)', 0.01, 0.999, 0.001, 0.8, 'c']],
    o: (p) => [['Measured length', p.L0 * Math.sqrt(1 - p.b * p.b), 'm']], st: (p) => [`√(1 − ${f(p.b, 3)}²) = ${f(Math.sqrt(1 - p.b * p.b), 4)}`, `L = ${p.L0} × that = <b>${f(p.L0 * Math.sqrt(1 - p.b * p.b))} m</b>`],
    q: (p) => `A ${p.L0} m spaceship moves at ${f(p.b, 3)}c. How long does it look to an observer at rest?`, tol: 0.01, pr: ['At 0.6c, a 100 m ship looks…', ['80 m', '60 m', '100 m'], 0, '√(1 − 0.36) = 0.8.'],
    w: 'L = L₀√(1 − v²/c²).', why: 'Explains why fast muons from space reach the ground.',
    u: [U('Muons', 'From the muon’s view, the atmosphere is contracted, so it reaches the ground.'), U('Particle accelerators', 'Fast particle bunches are contracted.'), U('Einstein', 'Special relativity changed how we think about space and time.')],
    ex: [['Space', 'Fast spaceship', '100 m at 0.8c.', { L0: 100, b: 0.8 }], ['Lab', 'Particle bunch', '1 m at 0.99c.', { L0: 1, b: 0.99 }, 'lab'], ['Sky', 'Atmosphere for a muon', '1 000 m (scaled) at 0.995c.', { L0: 1000, b: 0.995 }]] });

  F({ id: 'photon-momentum', s: 'physics', t: 'Quantum physics · Photons', y: 'S6', title: 'Momentum of a photon', sc: 'space',
    f: 'p = h ÷ λ', sum: 'Light has no mass but still carries momentum. Solar sails use this push.',
    p: [['L', 'Wavelength', 1, 2000, 1, 500, 'nm']],
    o: (p) => [['Momentum', h / (p.L * 1e-9), 'kg m/s']], st: (p) => [`p = 6.63×10⁻³⁴ ÷ ${p.L}×10⁻⁹ = <b>${(h / (p.L * 1e-9)).toExponential(3)} kg m/s</b>`],
    q: (p) => `What is the momentum of a photon of wavelength ${p.L} nm?`, tol: 0.01, pr: ['Shorter wavelength photons carry…', ['more momentum', 'less momentum', 'none'], 0, 'p ∝ 1/λ.'],
    w: 'p = h/λ.', why: 'Solar sails, optical tweezers and radiation pressure.',
    u: [U('Solar sails', 'Spacecraft like IKAROS were pushed by sunlight.'), U('Optical tweezers', 'Lasers hold and move single cells.'), U('Comet tails', 'Light pressure pushes dust away from the Sun.')],
    ex: [['Space', 'Sunlight', '500 nm.', { L: 500 }], ['Lab', 'Laser tweezers', '1 064 nm.', { L: 1064 }, 'lab'], ['Clinic', 'X-ray', '1 nm.', { L: 1 }, 'clinic']] });

  F({ id: 'compton', s: 'physics', t: 'Quantum physics · Compton effect', y: 'S6', title: 'Compton shift', sc: 'clinic',
    f: 'Δλ = (h ÷ m c)(1 − cos θ)', sum: 'X-rays bouncing off electrons lose energy and get longer wavelengths. This proved light behaves like particles.',
    p: [['th', 'Scattering angle', 0, 180, 1, 90, '°']],
    o: (p) => [['Wavelength shift', (h / (me * c)) * (1 - Math.cos((p.th * Math.PI) / 180)) * 1e12, 'pm']], st: (p) => [`h/mc = 2.43 pm`, `Δλ = 2.43 × (1 − cos ${p.th}°) = <b>${f((h / (me * c)) * (1 - Math.cos((p.th * Math.PI) / 180)) * 1e12, 4)} pm</b>`],
    q: (p) => `X-rays scatter off electrons at ${p.th}°. What is the wavelength shift (pm)?`, tol: 0.01, abs: 0.001, pr: ['The largest shift happens at…', ['0°', '90°', '180°'], 2, '1 − cos 180° = 2.'],
    w: 'Δλ = 2.43 pm × (1 − cos θ).', why: 'Evidence for photons; used in medical imaging physics.',
    u: [U('Medical imaging', 'Compton scattering affects X-ray image quality.'), U('Radiotherapy', 'Most dose from high-energy X-rays comes by Compton scattering.'), U('Arthur Compton', 'He won the 1927 Nobel Prize.')],
    ex: [['Clinic', 'Side scatter', '90°.', { th: 90 }], ['Lab', 'Back scatter', '180°.', { th: 180 }, 'lab'], ['Clinic', 'Small angle', '30°.', { th: 30 }]] });

  F({ id: 'bohr-levels', s: 'physics', t: 'Atomic physics · Hydrogen', y: 'S6', title: 'Energy levels of hydrogen', sc: 'lab',
    f: 'Eₙ = −13.6 ÷ n² eV', sum: 'The electron in hydrogen can only have certain energies. The ground state is −13.6 eV.',
    p: [['n', 'Level n', 1, 10, 1, 2, '']],
    o: (p) => [['Energy', -13.6 / (p.n * p.n), 'eV']], st: (p) => [`E = −13.6 ÷ ${p.n}² = <b>${f(-13.6 / (p.n * p.n), 4)} eV</b>`],
    q: (p) => `What is the energy of hydrogen’s level n = ${p.n}?`, tol: 0.01, pr: ['Energy needed to ionise hydrogen from the ground state:', ['13.6 eV', '3.4 eV', '1 eV'], 0, 'From −13.6 to 0.'],
    w: 'Eₙ = −13.6/n² eV.', why: 'Explains the line spectra of stars and lamps.',
    u: [U('Astronomy', 'Hydrogen lines reveal the make-up of stars.'), U('Street lamps', 'Gas lamps glow in specific colours.'), U('Niels Bohr', 'His model began quantum atomic physics.')],
    ex: [['Lab', 'Ground state', 'n = 1.', { n: 1 }], ['Lab', 'First excited', 'n = 2.', { n: 2 }], ['Space', 'High level', 'n = 5.', { n: 5 }, 'space']] });

  F({ id: 'hydrogen-transition', s: 'physics', t: 'Atomic physics · Spectra', y: 'S6', title: 'Light from an electron jump', sc: 'night',
    f: 'ΔE = 13.6 (1/n₂² − 1/n₁²) ; λ = hc ÷ ΔE', sum: 'When an electron drops between levels, it emits a photon with exactly the energy difference.',
    p: [['n1', 'Upper level', 2, 8, 1, 3, ''], ['n2', 'Lower level', 1, 7, 1, 2, '']], ok: (p) => p.n1 > p.n2,
    o: (p) => { const E = 13.6 * (1 / (p.n2 * p.n2) - 1 / (p.n1 * p.n1)); return [['Wavelength', (h * c) / (E * e) * 1e9, 'nm'], ['Photon energy', E, 'eV']]; },
    st: (p) => { const E = 13.6 * (1 / (p.n2 * p.n2) - 1 / (p.n1 * p.n1)); return [`ΔE = 13.6 × (1/${p.n2}² − 1/${p.n1}²) = ${f(E, 4)} eV`, `λ = hc ÷ ΔE = <b>${f((h * c) / (E * e) * 1e9)} nm</b>`]; },
    q: (p) => `A hydrogen electron drops from n = ${p.n1} to n = ${p.n2}. What wavelength of light is emitted (nm)?`, tol: 0.01, pr: ['The 3 → 2 jump gives red light at about…', ['656 nm', '400 nm', '1 000 nm'], 0, 'The H-alpha line.'],
    w: 'ΔE from levels; λ = hc/ΔE.', why: 'Spectral lines identify elements in stars and lab samples.',
    u: [U('Red nebulae', 'Glowing gas clouds are red from the 3 → 2 line.'), U('Spectroscopy', 'Labs identify elements by their lines.'), U('Lasers', 'Lasers rely on specific electron transitions.')],
    ex: [['Night sky', 'H-alpha', '3 → 2.', { n1: 3, n2: 2 }], ['Space', 'Ultraviolet line', '2 → 1.', { n1: 2, n2: 1 }, 'space'], ['Lab', 'Blue-green line', '4 → 2.', { n1: 4, n2: 2 }, 'lab']] });

  F({ id: 'nuclear-radius', s: 'physics', t: 'Nuclear physics · Size', y: 'S6', title: 'Radius of a nucleus', sc: 'lab',
    f: 'R = R₀ A^(1/3), R₀ = 1.2 fm', sum: 'A nucleus grows with the cube root of its mass number, because nuclear matter has nearly constant density.',
    p: [['A', 'Mass number', 1, 260, 1, 56, '']],
    o: (p) => [['Radius', 1.2 * Math.cbrt(p.A), 'fm']], st: (p) => [`R = 1.2 × ${p.A}^(1/3) = 1.2 × ${f(Math.cbrt(p.A), 4)} = <b>${f(1.2 * Math.cbrt(p.A), 4)} fm</b>`],
    q: (p) => `What is the radius of a nucleus with mass number ${p.A}? (R₀ = 1.2 fm)`, tol: 0.01, pr: ['A nucleus 8 times heavier has radius…', ['8×', '2×', '4×'], 1, 'Cube root of 8.'],
    w: 'R = 1.2 A^(1/3) fm.', why: 'Nuclei are tiny: about 100 000 times smaller than atoms.',
    u: [U('Rutherford', 'Alpha scattering first showed the tiny nucleus.'), U('Nuclear energy', 'Size affects how nuclei split and fuse.'), U('Density', 'Nuclear matter is about 2×10¹⁷ kg/m³.')],
    ex: [['Lab', 'Iron', 'A = 56.', { A: 56 }], ['Power', 'Uranium', 'A = 235.', { A: 235 }, 'power'], ['Lab', 'Carbon', 'A = 12.', { A: 12 }]] });

  F({ id: 'binding-energy', s: 'physics', t: 'Nuclear physics · Mass defect', y: 'S6', title: 'Binding energy from mass defect', sc: 'power',
    f: 'E = Δm × 931.5 MeV (Δm in u)', sum: 'A nucleus weighs less than its separate parts. The missing mass is the energy holding it together.',
    p: [['Z', 'Protons', 1, 92, 1, 2, ''], ['N', 'Neutrons', 0, 146, 1, 2, ''], ['M', 'Nuclear mass', 1, 240, 0.0001, 4.0015, 'u']], ok: (p) => p.Z * 1.00728 + p.N * 1.00866 > p.M,
    o: (p) => { const d = p.Z * 1.00728 + p.N * 1.00866 - p.M; return [['Binding energy', d * 931.5, 'MeV'], ['Per nucleon', (d * 931.5) / (p.Z + p.N || 1), 'MeV']]; },
    st: (p) => { const d = p.Z * 1.00728 + p.N * 1.00866 - p.M; return [`parts = ${p.Z} × 1.00728 + ${p.N} × 1.00866 = ${f(p.Z * 1.00728 + p.N * 1.00866, 6)} u`, `Δm = ${f(d, 6)} u`, `E = Δm × 931.5 = <b>${f(d * 931.5, 4)} MeV</b>`]; },
    q: (p) => `A nucleus has ${p.Z} protons, ${p.N} neutrons and mass ${f(p.M, 6)} u. What is its binding energy (MeV)? (proton 1.00728 u, neutron 1.00866 u)`, gen: (R) => { const Z = R(1, 20, 1), N = Z + R(0, 4, 1); return { Z, N, M: Math.round((Z * 1.00728 + N * 1.00866 - (Z + N) * 0.0085) * 10000) / 10000 }; }, tol: 0.02, pr: ['The most tightly bound nucleus (per nucleon) is near…', ['hydrogen', 'iron', 'uranium'], 1, 'Iron-56.'],
    w: 'E = Δm × 931.5 MeV.', why: 'Explains why fission and fusion release energy.',
    u: [U('Nuclear power', 'Splitting uranium releases binding energy.'), U('The Sun', 'Fusing hydrogen to helium powers the Sun.'), U('E = mc²', 'Mass and energy are interchangeable.')],
    ex: [['Sun', 'Helium-4', '2 p, 2 n, mass 4.0015 u.', { Z: 2, N: 2, M: 4.0015 }, 'space'], ['Lab', 'Deuterium', '1 p, 1 n, mass 2.0136 u.', { Z: 1, N: 1, M: 2.0136 }, 'lab'], ['Power', 'Carbon-12', '6 p, 6 n, mass 11.9967 u.', { Z: 6, N: 6, M: 11.9967 }]] });

  F({ id: 'rlc-resonance', s: 'physics', t: 'AC circuits · Resonance', y: 'S6', title: 'Resonant frequency of an LC circuit', sc: 'phone',
    f: 'f = 1 ÷ (2π √(L C))', sum: 'A coil and capacitor together resonate at one frequency. This is how radios tune to a station.',
    p: [['L', 'Inductance', 0.001, 1000, 0.001, 10, 'μH'], ['C', 'Capacitance', 1, 10000, 1, 100, 'pF']],
    o: (p) => [['Resonant frequency', 1 / (2 * Math.PI * Math.sqrt(p.L * 1e-6 * p.C * 1e-12)) / 1e6, 'MHz']], st: (p) => [`√(LC) = √(${f(p.L, 4)}×10⁻⁶ × ${p.C}×10⁻¹²)`, `f = <b>${f(1 / (2 * Math.PI * Math.sqrt(p.L * 1e-6 * p.C * 1e-12)) / 1e6, 4)} MHz</b>`],
    q: (p) => `A ${f(p.L, 4)} μH coil and a ${p.C} pF capacitor form a circuit. What is its resonant frequency (MHz)?`, tol: 0.01, pr: ['Increasing C makes the resonant frequency…', ['lower', 'higher', 'unchanged'], 0, 'f ∝ 1/√C.'],
    w: 'f = 1/(2π√LC).', why: 'Radios, phones and wireless chargers tune by resonance.',
    u: [U('FM radio', 'Turning the dial changes C to select a station near 100 MHz.'), U('Wireless charging', 'Coils resonate to transfer energy.'), U('Metal detectors', 'Metal changes L and shifts the frequency.')],
    ex: [['Radio', 'FM tuner', '0.25 μH and 10 pF.', { L: 0.25, C: 10 }], ['Radio', 'AM tuner', '200 μH and 200 pF.', { L: 200, C: 200 }, 'room'], ['Phone', 'Wireless charger', '10 μH and 3 000 pF (scaled).', { L: 10, C: 3000 }]] });

  F({ id: 'capacitive-reactance', s: 'physics', t: 'AC circuits · Reactance', y: 'S6', title: 'Reactance of a capacitor and inductor', sc: 'power',
    f: 'X_C = 1 ÷ (2π f C) ; X_L = 2π f L', sum: 'Capacitors block low frequencies; inductors block high frequencies.',
    p: [['fq', 'Frequency', 1, 100000, 1, 50, 'Hz'], ['C', 'Capacitance', 0.1, 1000, 0.1, 10, 'μF'], ['L', 'Inductance', 0.001, 10, 0.001, 0.5, 'H']],
    o: (p) => [['Capacitive reactance', 1 / (2 * Math.PI * p.fq * p.C * 1e-6), 'Ω'], ['Inductive reactance', 2 * Math.PI * p.fq * p.L, 'Ω']], st: (p) => [`X_C = 1 ÷ (2π × ${p.fq} × ${f(p.C)}×10⁻⁶) = <b>${f(1 / (2 * Math.PI * p.fq * p.C * 1e-6))} Ω</b>`, `X_L = 2π × ${p.fq} × ${f(p.L, 4)} = ${f(2 * Math.PI * p.fq * p.L)} Ω`],
    q: (p) => `What is the reactance of a ${f(p.C)} μF capacitor at ${p.fq} Hz?`, tol: 0.01, pr: ['A capacitor at very high frequency acts like…', ['a short circuit', 'an open circuit', 'a battery'], 0, 'X_C → 0.'],
    w: 'X_C = 1/2πfC; X_L = 2πfL.', why: 'Filters in speakers, chargers and radios.',
    u: [U('Speaker crossovers', 'Capacitors send treble to tweeters.'), U('Power supplies', 'Inductors smooth current.'), U('Motor starters', 'Capacitors help single-phase motors start.')],
    ex: [['Power', 'Mains capacitor', '10 μF at 50 Hz.', { fq: 50, C: 10, L: 0.5 }], ['Music', 'Tweeter filter', '4.7 μF at 5 000 Hz.', { fq: 5000, C: 4.7, L: 0.001 }, 'room'], ['Factory', 'Motor capacitor', '40 μF at 50 Hz.', { fq: 50, C: 40, L: 0.1 }, 'factory']] });

  F({ id: 'impedance', s: 'physics', t: 'AC circuits · Impedance', y: 'S6', title: 'Impedance of an RLC circuit', sc: 'power',
    f: 'Z = √(R² + (X_L − X_C)²)', sum: 'In AC circuits resistance and reactance combine like the sides of a right triangle.',
    p: [['R', 'Resistance', 1, 1000, 1, 30, 'Ω'], ['XL', 'X_L', 0, 1000, 1, 80, 'Ω'], ['XC', 'X_C', 0, 1000, 1, 40, 'Ω'], ['V', 'Supply voltage', 1, 400, 1, 230, 'V']],
    o: (p) => { const Z = Math.hypot(p.R, p.XL - p.XC); return [['Impedance', Z, 'Ω'], ['Current', p.V / Z, 'A'], ['Phase angle', (Math.atan2(p.XL - p.XC, p.R) * 180) / Math.PI, '°']]; },
    st: (p) => { const Z = Math.hypot(p.R, p.XL - p.XC); return [`Z = √(${p.R}² + (${p.XL} − ${p.XC})²) = <b>${f(Z)} Ω</b>`, `I = ${p.V} ÷ ${f(Z)} = ${f(p.V / Z)} A`]; },
    q: (p) => `An AC circuit has R = ${p.R} Ω, X_L = ${p.XL} Ω and X_C = ${p.XC} Ω. What is its impedance?`, tol: 0.01, pr: ['When X_L = X_C, impedance equals…', ['R', 'zero', 'X_L + X_C'], 0, 'Resonance.'],
    w: 'Z = √(R² + (X_L − X_C)²).', why: 'Designing motors, power factor correction and audio circuits.',
    u: [U('Power factor', 'Factories add capacitors to cancel motor reactance and save money.'), U('Audio', 'Speaker impedance (4 or 8 Ω) matters for amplifiers.'), U('Grids', 'Utilities manage reactive power.')],
    ex: [['Power', 'Mixed circuit', 'R 30, X_L 80, X_C 40 Ω at 230 V.', { R: 30, XL: 80, XC: 40, V: 230 }], ['Factory', 'Motor', 'R 10, X_L 20, X_C 0 at 230 V.', { R: 10, XL: 20, XC: 0, V: 230 }, 'factory'], ['Lab', 'At resonance', 'R 50, X_L 100, X_C 100 at 12 V.', { R: 50, XL: 100, XC: 100, V: 12 }, 'lab']] });

  F({ id: 'bernoulli', s: 'physics', t: 'Fluids · Bernoulli', y: 'S6', title: 'Bernoulli’s principle', sc: 'out',
    f: 'P₁ − P₂ = ½ ρ (v₂² − v₁²)', sum: 'Where a fluid moves faster, its pressure is lower. This helps lift aircraft and makes sprayers work.',
    p: [['rho', 'Fluid density', 1, 1100, 0.1, 1.2, 'kg/m³'], ['v1', 'Slower speed', 0, 100, 0.5, 60, 'm/s'], ['v2', 'Faster speed', 0, 120, 0.5, 70, 'm/s']], ok: (p) => p.v2 > p.v1,
    o: (p) => [['Pressure difference', 0.5 * p.rho * (p.v2 * p.v2 - p.v1 * p.v1), 'Pa']], st: (p) => [`ΔP = ½ × ${f(p.rho)} × (${f(p.v2)}² − ${f(p.v1)}²)`, `= <b>${f(0.5 * p.rho * (p.v2 * p.v2 - p.v1 * p.v1))} Pa</b>`],
    q: (p) => `A fluid (ρ = ${f(p.rho)} kg/m³) speeds up from ${f(p.v1)} m/s to ${f(p.v2)} m/s. By how much does its pressure drop?`, tol: 0.01, pr: ['Blowing between two hanging sheets of paper makes them…', ['move together', 'move apart', 'stay still'], 0, 'Low pressure between them.'],
    w: 'ΔP = ½ρ(v₂² − v₁²).', why: 'Wings, sprayers, chimneys and blood flow.',
    u: [U('Aircraft wings', 'Faster air above the wing gives lower pressure and lift.'), U('Crop sprayers', 'Fast air draws liquid up a tube.'), U('Roofs in storms', 'Fast wind over a roof can lift it off.')],
    ex: [['Sky', 'Aircraft wing', 'Air 1.2 kg/m³, 60 m/s below, 70 m/s above.', { rho: 1.2, v1: 60, v2: 70 }, 'space'], ['Farm', 'Sprayer nozzle', 'Water 1 000 kg/m³, 1 → 10 m/s.', { rho: 1000, v1: 1, v2: 10 }, 'farm'], ['Storm', 'Wind over a roof', 'Air 1.2, 0 → 30 m/s.', { rho: 1.2, v1: 0, v2: 30 }, 'out']] });

  F({ id: 'stokes', s: 'physics', t: 'Fluids · Viscosity', y: 'S6', title: 'Stokes’ law (sinking in a liquid)', sc: 'lake',
    f: 'v = 2 r² (ρ_s − ρ_f) g ÷ (9 η)', sum: 'Small particles sink slowly through liquids at a steady speed set by their size and the liquid’s viscosity.',
    p: [['r', 'Particle radius', 1, 1000, 1, 50, 'μm'], ['ps', 'Particle density', 1100, 8000, 10, 2650, 'kg/m³'], ['eta', 'Viscosity', 0.0005, 2, 0.0001, 0.001, 'Pa s']],
    o: (p) => [['Settling speed', ((2 * (p.r * 1e-6) ** 2 * (p.ps - 1000) * 9.8) / (9 * p.eta)) * 1000, 'mm/s']], st: (p) => [`v = 2 × (${p.r}×10⁻⁶)² × (${p.ps} − 1 000) × 9.8 ÷ (9 × ${f(p.eta, 4)})`, `= <b>${f(((2 * (p.r * 1e-6) ** 2 * (p.ps - 1000) * 9.8) / (9 * p.eta)) * 1000, 4)} mm/s</b>`],
    q: (p) => `A particle of radius ${p.r} μm and density ${p.ps} kg/m³ sinks in water-like liquid (η = ${f(p.eta, 4)} Pa s). What is its settling speed (mm/s)?`, tol: 0.01, pr: ['A particle twice as wide sinks…', ['2× faster', '4× faster', 'at the same speed'], 1, 'v ∝ r².'],
    w: 'v = 2r²Δρg/9η.', why: 'Water treatment, blood tests and sediment in lakes.',
    u: [U('Water treatment', 'Settling tanks let mud particles sink before filtering.'), U('Blood tests', 'Red-cell sedimentation rate is a medical test.'), U('Lakes and rivers', 'Fine clay stays suspended, making water cloudy.')],
    ex: [['Lake', 'Sand grain in water', '50 μm, 2 650 kg/m³, η = 0.001.', { r: 50, ps: 2650, eta: 0.001 }], ['Factory', 'Treatment tank', '10 μm clay, 2 600 kg/m³.', { r: 10, ps: 2600, eta: 0.001 }, 'factory'], ['Kitchen', 'Steel ball in honey', '1 000 μm, 7 800 kg/m³, η = 2.', { r: 1000, ps: 7800, eta: 2 }]] });

  F({ id: 'young-modulus', s: 'physics', t: 'Materials · Elasticity', y: 'S6', title: 'Young’s modulus', sc: 'factory',
    f: 'E = (F ÷ A) ÷ (ΔL ÷ L)', sum: 'Stress divided by strain measures how stiff a material is. Steel is about 200 GPa.',
    p: [['F', 'Force', 1, 100000, 1, 1000, 'N'], ['d', 'Wire diameter', 0.1, 20, 0.1, 1, 'mm'], ['L', 'Length', 0.1, 10, 0.1, 2, 'm'], ['dL', 'Extension', 0.01, 50, 0.01, 12.7, 'mm']],
    o: (p) => { const A = Math.PI * (p.d / 2000) ** 2; return [['Young’s modulus', ((p.F / A) / (p.dL / 1000 / p.L)) / 1e9, 'GPa'], ['Stress', p.F / A / 1e6, 'MPa']]; },
    st: (p) => { const A = Math.PI * (p.d / 2000) ** 2; return [`A = π × (${f(p.d / 2000, 5)})² = ${A.toExponential(3)} m²`, `stress = ${f(p.F / A / 1e6)} MPa, strain = ${f(p.dL / 1000 / p.L, 6)}`, `E = <b>${f(((p.F / A) / (p.dL / 1000 / p.L)) / 1e9)} GPa</b>`]; },
    q: (p) => `A ${f(p.L)} m wire of diameter ${f(p.d)} mm stretches ${f(p.dL)} mm under ${p.F} N. What is its Young’s modulus (GPa)?`, tol: 0.01, pr: ['A higher Young’s modulus means a material is…', ['stiffer', 'softer', 'heavier'], 0, 'Less strain per stress.'],
    w: 'E = stress ÷ strain.', why: 'Choosing materials for bridges, cables and buildings.',
    u: [U('Construction', 'Steel bars in concrete are chosen for stiffness.'), U('Bridges', 'Cables must not stretch too much.'), U('Sports gear', 'Carbon fibre is stiff and light.')],
    ex: [['Factory', 'Steel wire', '1 000 N on a 1 mm, 2 m wire; stretches 12.7 mm.', { F: 1000, d: 1, L: 2, dL: 12.7 }], ['Lab', 'Copper wire', '200 N on 0.5 mm, 1.5 m; stretches 13 mm.', { F: 200, d: 0.5, L: 1.5, dL: 13 }, 'lab'], ['Building', 'Rebar test', '50 000 N on 12 mm, 1 m; stretches 2.2 mm.', { F: 50000, d: 12, L: 1, dL: 2.2 }, 'out']] });

  F({ id: 'heisenberg', s: 'physics', t: 'Quantum physics · Uncertainty', y: 'S6', title: 'Heisenberg uncertainty principle', sc: 'lab',
    f: 'Δx × Δp ≥ h ÷ 4π', sum: 'You cannot know both position and momentum exactly. Confining an electron makes its speed uncertain.',
    p: [['dx', 'Position uncertainty', 0.01, 1000, 0.01, 0.1, 'nm']],
    o: (p) => [['Minimum Δp', h / (4 * Math.PI * p.dx * 1e-9), 'kg m/s'], ['Electron speed uncertainty', h / (4 * Math.PI * p.dx * 1e-9) / me / 1000, 'km/s']], st: (p) => [`Δp ≥ 6.63×10⁻³⁴ ÷ (4π × ${f(p.dx)}×10⁻⁹) = <b>${(h / (4 * Math.PI * p.dx * 1e-9)).toExponential(3)} kg m/s</b>`, `for an electron, Δv ≥ ${f(h / (4 * Math.PI * p.dx * 1e-9) / me / 1000)} km/s`],
    q: (p) => `An electron is located within ${f(p.dx)} nm. What is the minimum uncertainty in its momentum?`, tol: 0.01, pr: ['Squeezing a particle into a smaller space makes its momentum…', ['more uncertain', 'more certain', 'zero'], 0, 'Δp ∝ 1/Δx.'],
    w: 'Δp ≥ h/(4πΔx).', why: 'Explains why atoms don’t collapse and how quantum devices work.',
    u: [U('Atoms', 'Electrons can’t fall into the nucleus because of uncertainty.'), U('Electron microscopes', 'Resolution limits come from quantum physics.'), U('Quantum computers', 'They exploit quantum behaviour.')],
    ex: [['Lab', 'Atom-sized box', '0.1 nm.', { dx: 0.1 }], ['Lab', 'Quantum dot', '5 nm.', { dx: 5 }], ['Lab', 'Nucleus-sized', '0.01 nm (closest the slider goes).', { dx: 0.01 }]] });

  F({ id: 'schwarzschild', s: 'physics', t: 'Astrophysics · Black holes', y: 'S6', title: 'Schwarzschild radius of a black hole', sc: 'space',
    f: 'r_s = 2 G M ÷ c²', sum: 'If a mass is squeezed inside this radius, not even light can escape. It becomes a black hole.',
    p: [['M', 'Mass (Sun masses)', 0.000001, 1e10, 0.000001, 1, 'M☉']],
    o: (p) => [['Schwarzschild radius', (2 * 6.67e-11 * p.M * 1.99e30) / (c * c) / 1000, 'km']], st: (p) => [`r = 2 × 6.67×10⁻¹¹ × ${f(p.M, 4)} × 1.99×10³⁰ ÷ (3×10⁸)²`, `= <b>${f((2 * 6.67e-11 * p.M * 1.99e30) / (c * c) / 1000, 4)} km</b>`],
    q: (p) => `What is the Schwarzschild radius of an object of ${f(p.M, 4)} Sun masses (km)?`, tol: 0.01, pr: ['The Sun’s Schwarzschild radius is about…', ['3 km', '3 000 km', '700 000 km'], 0, 'About 2.95 km.'],
    w: 'r_s = 2GM/c².', why: 'Black holes, gravitational waves and galaxy centres.',
    u: [U('Sagittarius A*', 'Our galaxy’s centre has a 4-million-Sun-mass black hole.'), U('Event Horizon Telescope', 'It photographed a black hole’s shadow in 2019.'), U('Gravitational waves', 'Merging black holes shake space-time.')],
    ex: [['Space', 'The Sun (if squeezed)', '1 Sun mass.', { M: 1 }], ['Galaxy', 'Milky Way centre', '4 000 000 Sun masses.', { M: 4000000 }], ['Home', 'Earth (if squeezed)', '0.000003 Sun masses.', { M: 0.000003 }, 'out']] });

  F({ id: 'redshift', s: 'physics', t: 'Astrophysics · Expanding universe', y: 'S6', title: 'Redshift and Hubble’s law', sc: 'space',
    f: 'v ≈ z c ; d = v ÷ H₀ (H₀ ≈ 70 km/s per Mpc)', sum: 'Light from distant galaxies is stretched to longer wavelengths. The bigger the redshift, the faster and further away they are.',
    p: [['L0', 'Lab wavelength', 100, 1000, 0.1, 656.3, 'nm'], ['L', 'Observed wavelength', 100, 1200, 0.1, 670, 'nm']], ok: (p) => p.L > p.L0 && (p.L - p.L0) / p.L0 < 0.3,
    o: (p) => { const z = (p.L - p.L0) / p.L0; return [['Speed of recession', z * 3e5, 'km/s'], ['Redshift z', z, ''], ['Distance', (z * 3e5) / 70, 'Mpc']]; },
    st: (p) => { const z = (p.L - p.L0) / p.L0; return [`z = (${f(p.L)} − ${f(p.L0)}) ÷ ${f(p.L0)} = ${f(z, 5)}`, `v = z × 300 000 = <b>${f(z * 3e5)} km/s</b>`, `d = v ÷ 70 = ${f((z * 3e5) / 70)} Mpc`]; },
    q: (p) => `A hydrogen line at ${f(p.L0)} nm in the lab is seen at ${f(p.L)} nm in a galaxy. How fast is the galaxy moving away (km/s)?`, tol: 0.01, pr: ['Redshift tells us that most galaxies are…', ['moving away', 'moving closer', 'still'], 0, 'The universe is expanding.'],
    w: 'z = Δλ/λ₀; v = zc; d = v/H₀.', why: 'Evidence for the Big Bang and the expanding universe.',
    u: [U('Edwin Hubble', 'He found galaxies moving away faster the further they are.'), U('Big Bang', 'Expansion points back to a hot, dense beginning.'), U('Doppler radar', 'The same idea measures storm and car speeds.')],
    ex: [['Space', 'Nearby galaxy', '656.3 nm seen at 670 nm.', { L0: 656.3, L: 670 }], ['Space', 'Close galaxy', '656.3 nm seen at 658 nm.', { L0: 656.3, L: 658 }], ['Space', 'Distant galaxy', '486.1 nm seen at 600 nm.', { L0: 486.1, L: 600 }]] });

  /* ---------------- Chemistry ---------------- */
  F({ id: 'gibbs-crossover', s: 'chemistry', t: 'Thermodynamics · Feasibility', y: 'S6', title: 'Temperature where a reaction becomes feasible', sc: 'factory',
    f: 'T = ΔH ÷ ΔS (when ΔG = 0)', sum: 'Some reactions only happen above a certain temperature. That is where ΔH − TΔS changes sign.',
    p: [['H', 'ΔH', 1, 1000, 1, 178, 'kJ/mol'], ['S', 'ΔS', 1, 1000, 1, 161, 'J/(mol K)']],
    o: (p) => [['Crossover temperature', (p.H * 1000) / p.S - 273, '°C'], ['In kelvin', (p.H * 1000) / p.S, 'K']], st: (p) => [`T = ${p.H} 000 ÷ ${p.S} = ${f((p.H * 1000) / p.S)} K`, `= <b>${f((p.H * 1000) / p.S - 273)} °C</b>`],
    q: (p) => `A reaction has ΔH = +${p.H} kJ/mol and ΔS = +${p.S} J/(mol K). Above what temperature (°C) is it feasible?`, tol: 0.01, abs: 0.5, pr: ['Decomposing limestone (CaCO₃) needs…', ['high temperature', 'cooling', 'no energy'], 0, 'ΔH and ΔS both positive.'],
    w: 'T = ΔH/ΔS.', why: 'Kilns, furnaces and industrial processes are run above this temperature.',
    u: [U('Lime kilns', 'Limestone decomposes above about 830 °C to make lime for construction and farming.'), U('Iron smelting', 'Furnaces must be hot enough to reduce ores.'), U('Cement', 'Cement kilns run near 1 450 °C.')],
    ex: [['Factory', 'Lime kiln', 'ΔH = +178, ΔS = +161.', { H: 178, S: 161 }], ['Factory', 'Water splitting', 'ΔH = +242, ΔS = +44 (hard!).', { H: 242, S: 44 }], ['Lab', 'Easy decomposition', 'ΔH = +50, ΔS = +200.', { H: 50, S: 200 }, 'lab']] });

  F({ id: 'electrolysis-gas-volume', s: 'chemistry', t: 'Electrochemistry · Electrolysis', y: 'S6', title: 'Volume of gas from electrolysis', sc: 'lab',
    f: 'moles = I t ÷ (z F) ; volume = moles × 24 L', sum: 'Electrolysing water gives hydrogen and oxygen. The charge passed sets how much gas forms.',
    p: [['I', 'Current', 0.1, 100, 0.1, 2, 'A'], ['t', 'Time', 1, 600, 1, 30, 'min'], ['z', 'Electrons per molecule (H₂ 2, O₂ 4)', 2, 4, 2, 2, '']],
    o: (p) => [['Gas volume', ((p.I * p.t * 60) / (p.z * 96500)) * 24, 'L']], st: (p) => [`Q = ${f(p.I)} × ${p.t * 60} = ${f(p.I * p.t * 60)} C`, `moles = Q ÷ (${p.z} × 96 500) = ${f((p.I * p.t * 60) / (p.z * 96500), 5)}`, `V = × 24 = <b>${f(((p.I * p.t * 60) / (p.z * 96500)) * 24, 4)} L</b>`],
    q: (p) => `A current of ${f(p.I)} A passes for ${p.t} min. What volume of gas (z = ${p.z}) forms at room conditions?`, tol: 0.01, pr: ['Electrolysing water gives H₂ and O₂ in the volume ratio…', ['1 : 1', '2 : 1', '1 : 2'], 1, 'H₂O → H₂ + ½O₂.'],
    w: 'V = (It ÷ zF) × 24 L.', why: 'Green hydrogen production and chlor-alkali plants.',
    u: [U('Green hydrogen', 'Solar power can split water into clean fuel.'), U('Chlorine plants', 'Brine electrolysis makes chlorine for water treatment.'), U('School labs', 'The Hofmann voltameter shows the 2 : 1 ratio.')],
    ex: [['Lab', 'Hydrogen', '2 A for 30 min, z = 2.', { I: 2, t: 30, z: 2 }], ['Lab', 'Oxygen', '2 A for 30 min, z = 4.', { I: 2, t: 30, z: 4 }], ['Solar', 'Solar electrolyser', '50 A for 300 min, z = 2.', { I: 50, t: 300, z: 2 }, 'power']] });

  F({ id: 'ice-simple', s: 'chemistry', t: 'Equilibrium · ICE tables', y: 'S6', title: 'Equilibrium amount from Kc (A ⇌ B)', sc: 'lab',
    f: 'A ⇌ B : x = Kc × a₀ ÷ (1 + Kc)', sum: 'Starting with only A, an ICE table gives how much B forms when equilibrium is reached.',
    p: [['a', 'Starting [A]', 0.01, 5, 0.01, 1, 'mol/L'], ['K', 'Kc', 0.01, 100, 0.01, 4, '']],
    o: (p) => [['[B] at equilibrium', (p.K * p.a) / (1 + p.K), 'mol/L'], ['[A] at equilibrium', p.a / (1 + p.K), 'mol/L']], st: (p) => [`Kc = x ÷ (${f(p.a)} − x)`, `x = ${f(p.K)} × ${f(p.a)} ÷ (1 + ${f(p.K)}) = <b>${f((p.K * p.a) / (1 + p.K), 4)} mol/L</b>`],
    q: (p) => `For A ⇌ B with Kc = ${f(p.K)}, starting with ${f(p.a)} mol/L of A, what is [B] at equilibrium?`, tol: 0.01, pr: ['If Kc = 1, at equilibrium…', ['[A] = [B]', '[B] = 0', '[A] = 0'], 0, 'Equal amounts.'],
    w: 'x = Kc a₀/(1 + Kc).', why: 'Predicting product amounts and conversion in reactors.',
    u: [U('Isomerisation', 'Refineries convert straight-chain to branched alkanes.'), U('Biochemistry', 'Glucose ⇌ fructose in cells.'), U('Drug stability', 'Some medicines slowly convert to other forms.')],
    ex: [['Lab', 'Isomer mix', '[A]₀ = 1, Kc = 4.', { a: 1, K: 4 }], ['Factory', 'Refinery', '[A]₀ = 2, Kc = 0.5.', { a: 2, K: 0.5 }, 'factory'], ['Lab', 'Strongly favoured', '[A]₀ = 0.5, Kc = 50.', { a: 0.5, K: 50 }]] });

  F({ id: 'ksp-12', s: 'chemistry', t: 'Solubility · Ksp', y: 'S6', title: 'Solubility of an AB₂ salt from Ksp', sc: 'lab',
    f: 'AB₂ ⇌ A²⁺ + 2B⁻ : Ksp = 4s³ → s = ∛(Ksp ÷ 4)', sum: 'For salts like CaF₂ or Mg(OH)₂, the solubility is found from a cube root.',
    p: [['k', 'Ksp = 10^x', -40, -2, 0.1, -11, '', (q) => '10^' + f(q)]],
    o: (p) => [['Solubility', Math.cbrt(10 ** p.k / 4), 'mol/L']], st: (p) => [`s = ∛(10^${f(p.k)} ÷ 4)`, `= <b>${Math.cbrt(10 ** p.k / 4).toExponential(3)} mol/L</b>`],
    q: (p) => `An AB₂ salt has Ksp = 10^${f(p.k)}. What is its molar solubility?`, tol: 0.01, pr: ['For AB₂, Ksp equals…', ['s²', '4s³', '2s²'], 1, 's × (2s)².'],
    w: 's = ∛(Ksp/4).', why: 'Tooth enamel, kidney stones and water hardness.',
    u: [U('Fluoride', 'CaF₂ solubility matters for tooth enamel and water fluoridation.'), U('Antacids', 'Mg(OH)₂ is only slightly soluble.'), U('Kidney stones', 'Calcium salts precipitate when Ksp is exceeded.')],
    ex: [['Clinic', 'Calcium fluoride', 'Ksp = 10^−10.5.', { k: -10.5 }, 'clinic'], ['Lab', 'Magnesium hydroxide', 'Ksp = 10^−11.', { k: -11 }], ['Lab', 'Lead iodide', 'Ksp = 10^−8.', { k: -8 }]] });

  F({ id: 'common-ion', s: 'chemistry', t: 'Solubility · Common ion effect', y: 'S6', title: 'Common ion effect', sc: 'lab',
    f: 'AB salt in c mol/L of B⁻ : s ≈ Ksp ÷ c', sum: 'A salt dissolves much less if one of its ions is already in the water.',
    p: [['k', 'Ksp = 10^x', -20, -4, 0.1, -10, '', (q) => '10^' + f(q)], ['cc', 'Common ion concentration', 0.001, 2, 0.001, 0.1, 'mol/L']],
    o: (p) => [['Solubility with common ion', 10 ** p.k / p.cc, 'mol/L'], ['In pure water', Math.sqrt(10 ** p.k), 'mol/L']], st: (p) => [`pure water: s = √Ksp = ${Math.sqrt(10 ** p.k).toExponential(3)}`, `with ion: s ≈ 10^${f(p.k)} ÷ ${f(p.cc, 4)} = <b>${(10 ** p.k / p.cc).toExponential(3)} mol/L</b>`],
    q: (p) => `A salt AB (Ksp = 10^${f(p.k)}) dissolves in ${f(p.cc, 4)} mol/L of B⁻. What is its solubility?`, tol: 0.01, pr: ['Adding NaCl to saturated AgCl solution makes AgCl…', ['less soluble', 'more soluble', 'unchanged'], 0, 'Common Cl⁻ ion.'],
    w: 's ≈ Ksp ÷ [common ion].', why: 'Removing ions from water and purifying salts.',
    u: [U('Water treatment', 'Adding lime removes hardness by precipitation.'), U('Salt purification', 'Common salt crystallises out when HCl gas is added.'), U('Photography', 'Silver halides and the common ion effect.')],
    ex: [['Lab', 'AgCl in salt water', 'Ksp 10^−10, [Cl⁻] = 0.1.', { k: -10, cc: 0.1 }], ['Factory', 'Water softening', 'Ksp 10^−8.5, 0.01 mol/L.', { k: -8.5, cc: 0.01 }, 'factory'], ['Lab', 'Barium sulfate', 'Ksp 10^−10, [SO₄²⁻] = 0.5.', { k: -10, cc: 0.5 }]] });

  F({ id: 'wavenumber', s: 'chemistry', t: 'Spectroscopy · Infrared', y: 'S6', title: 'Wavenumber in IR spectroscopy', sc: 'lab',
    f: 'wavenumber (cm⁻¹) = 10 000 ÷ λ (μm)', sum: 'IR spectra use wavenumbers. Each bond absorbs at its own wavenumber, e.g. C=O near 1 700 cm⁻¹.',
    p: [['L', 'Wavelength', 2, 25, 0.01, 5.88, 'μm']],
    o: (p) => [['Wavenumber', 10000 / p.L, 'cm⁻¹']], st: (p) => [`10 000 ÷ ${f(p.L)} = <b>${f(10000 / p.L)} cm⁻¹</b>`, 10000 / p.L > 3200 && 10000 / p.L < 3600 ? '!This region suggests O–H.' : 10000 / p.L > 1650 && 10000 / p.L < 1750 ? '!This region suggests C=O.' : '!Compare with a table of bond absorptions.'],
    q: (p) => `An IR absorption is at ${f(p.L)} μm. What is its wavenumber?`, tol: 0.01, pr: ['A strong peak at 1 700 cm⁻¹ suggests…', ['C=O', 'O–H', 'C–H'], 0, 'Carbonyl group.'],
    w: 'ṽ = 10 000/λ(μm).', why: 'Identifying substances, breath tests and pollution monitoring.',
    u: [U('Breathalysers', 'IR detects ethanol’s C–H and O–H bonds.'), U('Forensics', 'IR identifies unknown powders.'), U('Climate', 'CO₂ absorbs IR near 667 cm⁻¹, trapping heat.')],
    ex: [['Lab', 'Carbonyl', '5.88 μm.', { L: 5.88 }], ['Police', 'Alcohol O–H', '2.94 μm.', { L: 2.94 }, 'road'], ['Climate', 'CO₂ bending', '15 μm.', { L: 15 }, 'out']] });

  F({ id: 'zero-order-half-life', s: 'chemistry', t: 'Kinetics · Half-life', y: 'S6', title: 'Half-lives for zero and second order', sc: 'clinic',
    f: 'zero: t½ = [A]₀ ÷ 2k ; second: t½ = 1 ÷ (k [A]₀)', sum: 'Unlike first order, these half-lives depend on the starting concentration.',
    p: [['a', 'Starting concentration', 0.01, 5, 0.01, 1, 'mol/L'], ['k', 'Rate constant', 0.001, 5, 0.001, 0.05, '']],
    o: (p) => [['Zero-order half-life', p.a / (2 * p.k), 's'], ['Second-order half-life', 1 / (p.k * p.a), 's']], st: (p) => [`zero order: ${f(p.a)} ÷ (2 × ${f(p.k, 4)}) = <b>${f(p.a / (2 * p.k))} s</b>`, `second order: 1 ÷ (${f(p.k, 4)} × ${f(p.a)}) = ${f(1 / (p.k * p.a))} s`],
    q: (p) => `A zero-order reaction has k = ${f(p.k, 4)} mol L⁻¹ s⁻¹ and [A]₀ = ${f(p.a)} mol/L. What is its first half-life?`, tol: 0.01, pr: ['Alcohol is removed by the liver at a steady rate. That is…', ['zero order', 'first order', 'second order'], 0, 'Constant rate.'],
    w: 'Zero: [A]₀/2k; second: 1/k[A]₀.', why: 'Drug elimination, catalysis and enzyme saturation.',
    u: [U('Alcohol', 'The liver removes alcohol at a nearly constant rate (zero order).'), U('Catalytic converters', 'Saturated catalysts give zero-order kinetics.'), U('Dimerisation', 'Many 2A → products reactions are second order.')],
    ex: [['Clinic', 'Alcohol in blood', '[A]₀ = 1, k = 0.05.', { a: 1, k: 0.05 }], ['Road', 'Catalytic converter', '[A]₀ = 0.2, k = 0.01.', { a: 0.2, k: 0.01 }, 'road'], ['Lab', 'Fast reaction', '[A]₀ = 2, k = 1.', { a: 2, k: 1 }]] });

  F({ id: 'emf-from-dG', s: 'chemistry', t: 'Electrochemistry · Free energy', y: 'S6', title: 'Cell voltage from ΔG', sc: 'phone',
    f: 'ΔG = −n F E', sum: 'A cell’s voltage is the free energy released per coulomb of charge.',
    p: [['G', 'ΔG', -1500, -1, 1, -237, 'kJ/mol'], ['n', 'Electrons transferred', 1, 6, 1, 2, '']],
    o: (p) => [['Cell voltage', (-p.G * 1000) / (p.n * 96500), 'V']], st: (p) => [`E = −(${p.G} 000) ÷ (${p.n} × 96 500)`, `= <b>${f((-p.G * 1000) / (p.n * 96500), 4)} V</b>`],
    q: (p) => `A reaction has ΔG = ${p.G} kJ/mol with ${p.n} electrons transferred. What voltage can its cell give?`, tol: 0.01, pr: ['A hydrogen fuel cell (ΔG = −237 kJ, n = 2) gives about…', ['1.23 V', '12 V', '0.1 V'], 0, '237 000 ÷ 193 000.'],
    w: 'E = −ΔG ÷ nF.', why: 'Designing batteries and fuel cells.',
    u: [U('Fuel cells', 'Hydrogen fuel cells give about 1.2 V per cell.'), U('Batteries', 'Battery voltage comes from reaction free energy.'), U('Corrosion', 'Corrosion cells have small voltages.')],
    ex: [['Car', 'Hydrogen fuel cell', 'ΔG = −237, n = 2.', { G: -237, n: 2 }, 'road'], ['Phone', 'Lithium cell', 'ΔG = −350, n = 1.', { G: -350, n: 1 }], ['Lab', 'Daniell cell', 'ΔG = −212, n = 2.', { G: -212, n: 2 }, 'lab']] });

  /* ---------------- Computing & AI ---------------- */
  F({ id: 'amdahl', s: 'computing', t: 'Computing · Parallel processing', y: 'S6', title: 'Amdahl’s law', sc: 'room',
    f: 'speed-up = 1 ÷ ((1 − p) + p ÷ n)', sum: 'Extra processors only speed up the part of a program that can run in parallel.',
    p: [['p', 'Parallel fraction', 0, 1, 0.01, 0.9, ''], ['n', 'Processors', 1, 1024, 1, 8, '']],
    o: (p) => [['Speed-up', 1 / (1 - p.p + p.p / p.n), '×'], ['Maximum possible', p.p < 1 ? 1 / (1 - p.p) : Infinity, '×']], st: (p) => [`1 ÷ ((1 − ${f(p.p)}) + ${f(p.p)} ÷ ${p.n})`, `= <b>${f(1 / (1 - p.p + p.p / p.n), 4)}×</b>`],
    q: (p) => `${f(p.p * 100)} % of a program can run in parallel. What speed-up do ${p.n} processors give?`, tol: 0.01, pr: ['If 90 % is parallel, the speed-up can never exceed…', ['10×', '90×', 'unlimited'], 0, '1 ÷ 0.1.'],
    w: 'S = 1/((1 − p) + p/n).', why: 'Deciding if more cores or GPUs are worth it.',
    u: [U('Phones', 'More CPU cores help only some apps.'), U('AI training', 'GPUs work because training is highly parallel.'), U('Teams', 'Adding people helps only parallelisable tasks.')],
    ex: [['Office', 'Video export', '90 % parallel on 8 cores.', { p: 0.9, n: 8 }], ['AI lab', 'GPU training', '99 % parallel on 1 000 cores.', { p: 0.99, n: 1000 }], ['Phone', 'Mostly serial app', '50 % parallel on 8 cores.', { p: 0.5, n: 8 }, 'phone']] });

  F({ id: 'gini', s: 'computing', t: 'AI · Decision trees', y: 'S6', title: 'Gini impurity', sc: 'farm',
    f: 'Gini = 1 − Σ pᵢ²', sum: 'Decision trees split data to make groups as pure as possible. Gini impurity is 0 for a pure group.',
    p: [['a', 'Count of class A', 0, 100, 1, 6, ''], ['b', 'Count of class B', 0, 100, 1, 4, '']], ok: (p) => p.a + p.b > 0,
    o: (p) => { const n = p.a + p.b || 1; return [['Gini impurity', 1 - (p.a / n) ** 2 - (p.b / n) ** 2, '']]; },
    st: (p) => { const n = p.a + p.b || 1; return [`p(A) = ${f(p.a / n, 4)}, p(B) = ${f(p.b / n, 4)}`, `Gini = 1 − ${f((p.a / n) ** 2, 4)} − ${f((p.b / n) ** 2, 4)} = <b>${f(1 - (p.a / n) ** 2 - (p.b / n) ** 2, 4)}</b>`]; },
    q: (p) => `A group has ${p.a} healthy and ${p.b} diseased plants. What is its Gini impurity?`, tol: 0.01, abs: 0.001, pr: ['A 50/50 group of two classes has Gini…', ['0', '0.5', '1'], 1, '1 − 0.25 − 0.25.'],
    w: 'Gini = 1 − Σp².', why: 'Building decision trees for diagnosis and credit decisions.',
    u: [U('Crop disease', 'Trees classify leaf images as healthy or diseased.'), U('Loans', 'Banks use trees to assess risk.'), U('Medicine', 'Simple trees guide triage decisions.')],
    ex: [['Farm', 'Leaf samples', '6 healthy, 4 diseased.', { a: 6, b: 4 }], ['Clinic', 'Pure group', '10 positive, 0 negative.', { a: 10, b: 0 }, 'clinic'], ['Bank', 'Mixed group', '25 repay, 25 default.', { a: 25, b: 25 }, 'market']] });

  F({ id: 'nn-parameters', s: 'computing', t: 'AI · Neural networks', y: 'S6', title: 'Parameters in a neural network layer', sc: 'room',
    f: 'parameters = inputs × outputs + outputs (biases)', sum: 'Each connection has a weight and each neuron a bias. Counting them shows how big a model is.',
    p: [['i', 'Inputs', 1, 10000, 1, 784, ''], ['o', 'Neurons in layer', 1, 10000, 1, 128, '']],
    o: (p) => [['Parameters', p.i * p.o + p.o, ''], ['Memory (32-bit)', ((p.i * p.o + p.o) * 4) / 1e6, 'MB']], st: (p) => [`${p.i} × ${p.o} + ${p.o} = <b>${p.i * p.o + p.o}</b>`, `× 4 bytes = ${f(((p.i * p.o + p.o) * 4) / 1e6, 4)} MB`],
    q: (p) => `A dense layer has ${p.i} inputs and ${p.o} neurons. How many parameters does it have?`, abs: 0.5, pr: ['A layer with 10 inputs and 5 neurons has…', ['50', '55', '15'], 1, '50 weights + 5 biases.'],
    w: 'Params = in × out + out.', why: 'Model size decides memory, speed and cost.',
    u: [U('Phones', 'Small models run offline on phones.'), U('Large language models', 'They have billions of parameters.'), U('Handwriting', 'A 28×28 image has 784 inputs.')],
    ex: [['School', 'Digit recogniser', '784 inputs, 128 neurons.', { i: 784, o: 128 }], ['Phone', 'Tiny model', '50 inputs, 10 neurons.', { i: 50, o: 10 }, 'phone'], ['AI lab', 'Big layer', '4 096 inputs, 4 096 neurons.', { i: 4096, o: 4096 }]] });

  F({ id: 'conv-output', s: 'computing', t: 'AI · Convolutional networks', y: 'S6', title: 'Output size of a convolution', sc: 'phone',
    f: 'output = (n + 2p − k) ÷ s + 1', sum: 'Image AI slides small filters over pictures. This formula gives the size of the result.',
    p: [['n', 'Input width', 4, 1024, 1, 28, 'px'], ['k', 'Filter size', 1, 11, 1, 3, 'px'], ['pd', 'Padding', 0, 5, 1, 0, 'px'], ['s', 'Stride', 1, 4, 1, 1, '']], ok: (p) => (p.n + 2 * p.pd - p.k) % p.s === 0 && p.n + 2 * p.pd >= p.k,
    o: (p) => [['Output width', (p.n + 2 * p.pd - p.k) / p.s + 1, 'px']], st: (p) => [`(${p.n} + 2 × ${p.pd} − ${p.k}) ÷ ${p.s} + 1 = <b>${f((p.n + 2 * p.pd - p.k) / p.s + 1)}</b>`],
    q: (p) => `A ${p.n}-pixel-wide image passes a ${p.k}×${p.k} filter with padding ${p.pd} and stride ${p.s}. What is the output width?`, abs: 0.5, pr: ['A 3×3 filter with padding 1 and stride 1 keeps the size…', ['the same', 'smaller by 2', 'doubled'], 0, '(n + 2 − 3) + 1 = n.'],
    w: 'out = (n + 2p − k)/s + 1.', why: 'Designing image recognition models.',
    u: [U('Crop disease apps', 'Phone apps detect leaf disease from photos.'), U('Medical imaging', 'AI reads X-rays and scans.'), U('Face unlock', 'Phones use convolutional networks.')],
    ex: [['Phone', 'Digit image', '28 px, 3×3 filter, no padding, stride 1.', { n: 28, k: 3, pd: 0, s: 1 }], ['Farm', 'Leaf photo', '224 px, 7×7, padding 3, stride 2.', { n: 224, k: 7, pd: 3, s: 2 }, 'farm'], ['Clinic', 'Same padding', '64 px, 3×3, padding 1, stride 1.', { n: 64, k: 3, pd: 1, s: 1 }, 'clinic']] });

  F({ id: 'perplexity', s: 'computing', t: 'AI · Language models', y: 'S6', title: 'Perplexity of a language model', sc: 'phone',
    f: 'perplexity = 2^(average bits per word) = 1 ÷ p (for equal guesses)', sum: 'Perplexity is roughly how many words a model is choosing between. Lower is better.',
    p: [['p', 'Average probability given to the right word', 0.001, 1, 0.001, 0.05, '']],
    o: (p) => [['Perplexity', 1 / p.p, ''], ['Bits per word', -Math.log2(p.p), 'bits']], st: (p) => [`cross-entropy = −log₂ ${f(p.p, 4)} = ${f(-Math.log2(p.p), 4)} bits`, `perplexity = 2^that = <b>${f(1 / p.p)}</b>`],
    q: (p) => `A model gives the correct next word probability ${f(p.p, 4)} on average (geometric mean). What is its perplexity?`, tol: 0.01, pr: ['A perplexity of 10 means the model is as unsure as…', ['choosing among 10 words', 'being 10 % right', 'using 10 layers'], 0, 'Effective choices.'],
    w: 'PPL = 1/p = 2^H.', why: 'Comparing language models and predictive keyboards.',
    u: [U('Phone keyboards', 'Next-word prediction is judged by perplexity.'), U('Translation', 'Kinyarwanda models improve as perplexity falls.'), U('Chatbots', 'Training aims to lower perplexity.')],
    ex: [['Phone', 'Keyboard model', 'p = 0.05.', { p: 0.05 }], ['AI lab', 'Strong model', 'p = 0.2.', { p: 0.2 }], ['AI lab', 'Random guessing over 1 000 words', 'p = 0.001.', { p: 0.001 }]] });

  F({ id: 'markov-steady', s: 'computing', t: 'Mathematics · Markov chains', y: 'S6', title: 'Long-run share in a two-state Markov chain', sc: 'out',
    f: 'π(A) = q ÷ (p + q) where p = P(A→B), q = P(B→A)', sum: 'If things switch between two states with fixed chances, they settle into a steady long-run share.',
    p: [['p', 'P(A → B)', 0.01, 1, 0.01, 0.2, ''], ['q', 'P(B → A)', 0.01, 1, 0.01, 0.4, '']],
    o: (p) => [['Long-run share in A', p.q / (p.p + p.q), ''], ['Long-run share in B', p.p / (p.p + p.q), '']], st: (p) => [`π(A) = ${f(p.q)} ÷ (${f(p.p)} + ${f(p.q)}) = <b>${f(p.q / (p.p + p.q), 4)}</b>`],
    q: (p) => `Sunny days become rainy with chance ${f(p.p)}; rainy days become sunny with chance ${f(p.q)}. In the long run, what fraction of days are sunny?`, tol: 0.01, pr: ['If p = q, the long-run shares are…', ['50/50', 'all A', 'all B'], 0, 'Symmetric.'],
    w: 'π(A) = q/(p + q).', why: 'Weather models, customer loyalty and web page ranking.',
    u: [U('Weather', 'Simple weather models use Markov chains.'), U('Customers', 'Shops predict long-run market share.'), U('PageRank', 'Google’s original ranking used a Markov chain.')],
    ex: [['Weather', 'Sun and rain', 'p = 0.2, q = 0.4.', { p: 0.2, q: 0.4 }], ['Market', 'Two networks', 'Customers switch 0.1 and 0.15.', { p: 0.1, q: 0.15 }, 'phone'], ['Farm', 'Healthy/sick animals', 'Sick 0.05, recover 0.5.', { p: 0.05, q: 0.5 }, 'farm']] });

  F({ id: 'mod-power', s: 'computing', t: 'Computing · Cryptography', y: 'S6', title: 'Modular exponentiation', sc: 'phone',
    f: 'result = bᵉ mod m', sum: 'Raising to a power and taking the remainder is easy one way but hard to undo. This protects online banking.',
    p: [['b', 'Base', 2, 50, 1, 5, ''], ['ex', 'Exponent', 1, 200, 1, 13, ''], ['m', 'Modulus', 3, 500, 1, 23, '']],
    o: (p) => { let r = 1, x = p.b % p.m, k = p.ex; while (k > 0) { if (k & 1) r = (r * x) % p.m; x = (x * x) % p.m; k >>= 1; } return [['Result', r, '']]; },
    st: (p) => { let r = 1, x = p.b % p.m, k = p.ex; while (k > 0) { if (k & 1) r = (r * x) % p.m; x = (x * x) % p.m; k >>= 1; } return [`square-and-multiply: ${p.b}^${p.ex} mod ${p.m}`, `= <b>${r}</b>`]; },
    q: (p) => `Compute ${p.b}^${p.ex} mod ${p.m}.`, abs: 0.1, pr: ['Which is hard for a computer?', ['computing bᵉ mod m', 'finding e from the result (discrete log)', 'adding numbers'], 1, 'One-way function.'],
    w: 'Repeated squaring, reduce mod m each step.', why: 'Diffie–Hellman and RSA keep messages and payments secure.',
    u: [U('Secure websites', 'HTTPS key exchange uses modular powers.'), U('Mobile money', 'Transactions are protected by cryptography.'), U('Digital signatures', 'RSA signatures use bᵉ mod m.')],
    ex: [['Phone', 'Diffie–Hellman', '5^13 mod 23.', { b: 5, ex: 13, m: 23 }], ['Bank', 'Toy RSA', '7^17 mod 143.', { b: 7, ex: 17, m: 143 }, 'market'], ['School', 'Small example', '3^4 mod 7.', { b: 3, ex: 4, m: 7 }, 'school']] });

  F({ id: 'taylor-exp', s: 'computing', t: 'Mathematics · Series', y: 'S6', title: 'Taylor series for eˣ', sc: 'room',
    f: 'eˣ ≈ 1 + x + x²/2! + x³/3! + … + xⁿ/n!', sum: 'Calculators find eˣ by adding a few terms of a series. More terms give more accuracy.',
    p: [['x', 'x', -3, 3, 0.1, 1, ''], ['n', 'Highest power used', 1, 12, 1, 4, '']],
    o: (p) => { let s = 0, t = 1; for (let k = 0; k <= p.n; k++) { if (k > 0) t *= p.x / k; s += t; } return [['Approximation', s, ''], ['True value', Math.exp(p.x), '']]; },
    st: (p) => { let s = 0, t = 1; for (let k = 0; k <= p.n; k++) { if (k > 0) t *= p.x / k; s += t; } return [`sum of ${p.n + 1} terms = <b>${f(s, 6)}</b>`, `true e^${f(p.x)} = ${f(Math.exp(p.x), 6)}`]; },
    q: (p) => `Use the Taylor series up to x^${p.n} to estimate e^${f(p.x)}.`, tol: 0.001, abs: 0.0001, pr: ['Using more terms makes the estimate…', ['closer to the true value', 'further away', 'unchanged'], 0, 'The series converges.'],
    w: 'Add xᵏ/k! for k = 0 to n.', why: 'How calculators and computers evaluate functions.',
    u: [U('Calculators', 'Built-in functions use series and similar approximations.'), U('Physics', 'Small-angle approximations come from series.'), U('Finance', 'Continuous compounding uses eˣ.')],
    ex: [['Computer', 'e¹ with 4 terms', 'x = 1, up to x⁴.', { x: 1, n: 4 }], ['Computer', 'More terms', 'x = 1, up to x⁸.', { x: 1, n: 8 }], ['Bank', 'Continuous growth', 'x = 0.5, up to x³.', { x: 0.5, n: 3 }, 'market']] });

  F({ id: 'euler-step', s: 'computing', t: 'Computing · Simulation', y: 'S6', title: 'Euler’s method for growth', sc: 'farm',
    f: 'yₙ₊₁ = yₙ + h × k × yₙ (dy/dt = k y)', sum: 'Computers simulate change step by step. Each step adds the rate times the time step.',
    p: [['y0', 'Start value', 1, 10000, 1, 100, ''], ['k', 'Growth rate', -1, 1, 0.01, 0.1, 'per day'], ['h', 'Time step', 0.1, 5, 0.1, 1, 'day'], ['n', 'Steps', 1, 50, 1, 10, '']],
    o: (p) => [['Euler estimate', p.y0 * (1 + p.h * p.k) ** p.n, ''], ['Exact', p.y0 * Math.exp(p.k * p.h * p.n), '']], st: (p) => [`each step multiplies by (1 + ${f(p.h)} × ${f(p.k)}) = ${f(1 + p.h * p.k, 4)}`, `after ${p.n} steps: <b>${f(p.y0 * (1 + p.h * p.k) ** p.n)}</b>`, `exact: ${f(p.y0 * Math.exp(p.k * p.h * p.n))}`],
    q: (p) => `Start at ${p.y0}, growth rate ${f(p.k)} per day, step ${f(p.h)} day. What does Euler’s method give after ${p.n} steps?`, tol: 0.01, pr: ['Smaller time steps make Euler’s method…', ['more accurate', 'less accurate', 'impossible'], 0, 'Less error per step.'],
    w: 'y ← y + h × rate.', why: 'Weather, epidemics and engineering simulations.',
    u: [U('Epidemic models', 'Simulations of disease spread step forward in time.'), U('Games', 'Physics engines update positions each frame.'), U('Weather forecasts', 'Models step the atmosphere forward.')],
    ex: [['Farm', 'Chicken flock', '100 birds, 10 % a day, 1-day steps, 10 steps.', { y0: 100, k: 0.1, h: 1, n: 10 }], ['Lab', 'Bacteria', '500 cells, 0.5 per hour, 0.5 h steps, 8 steps.', { y0: 500, k: 0.5, h: 0.5, n: 8 }, 'lab'], ['Clinic', 'Drug decay', '1 000 mg, −0.2 per hour, 1 h steps, 5 steps.', { y0: 1000, k: -0.2, h: 1, n: 5 }, 'clinic']] });

  F({ id: 'dropout-expected', s: 'computing', t: 'AI · Training tricks', y: 'S6', title: 'Dropout: neurons kept and scaling', sc: 'room',
    f: 'kept = n × (1 − p) ; scale = 1 ÷ (1 − p)', sum: 'Dropout randomly switches off neurons during training so the model doesn’t over-rely on any one.',
    p: [['n', 'Neurons', 1, 10000, 1, 512, ''], ['p', 'Dropout rate', 0, 0.9, 0.05, 0.5, '']],
    o: (p) => [['Neurons kept (on average)', p.n * (1 - p.p), ''], ['Scale factor', 1 / (1 - p.p), '×']], st: (p) => [`kept = ${p.n} × ${f(1 - p.p)} = <b>${f(p.n * (1 - p.p))}</b>`, `outputs scaled by ${f(1 / (1 - p.p), 4)}`],
    q: (p) => `A layer of ${p.n} neurons uses dropout rate ${f(p.p)}. On average, how many neurons stay active?`, tol: 0.01, abs: 0.5, pr: ['Dropout is used to reduce…', ['overfitting', 'memory', 'speed'], 0, 'It regularises.'],
    w: 'Kept = n(1 − p).', why: 'Helps AI models generalise to new data.',
    u: [U('Image models', 'Dropout reduces overfitting on small datasets.'), U('Local language AI', 'Small datasets for local languages benefit from dropout.'), U('Medical AI', 'Prevents memorising a few patients.')],
    ex: [['AI lab', 'Hidden layer', '512 neurons, p = 0.5.', { n: 512, p: 0.5 }], ['Phone', 'Small model', '64 neurons, p = 0.2.', { n: 64, p: 0.2 }, 'phone'], ['Clinic', 'Medical model', '1 024 neurons, p = 0.3.', { n: 1024, p: 0.3 }, 'clinic']] });

  F({ id: 'tokens-cost', s: 'computing', t: 'AI · Using AI services', y: 'S6', title: 'Cost of using an AI model', sc: 'phone',
    f: 'cost = (input tokens × input price + output tokens × output price) ÷ 1 000 000', sum: 'AI services charge per token (about ¾ of a word). Estimating tokens helps plan budgets.',
    p: [['ti', 'Input tokens per request', 10, 100000, 10, 2000, ''], ['to', 'Output tokens per request', 10, 20000, 10, 500, ''], ['pi', 'Input price per million', 0.1, 20, 0.1, 3, '$'], ['po', 'Output price per million', 0.1, 80, 0.1, 15, '$'], ['r', 'Requests', 1, 100000, 1, 1000, '']],
    o: (p) => [['Total cost', (p.r * (p.ti * p.pi + p.to * p.po)) / 1e6, '$'], ['Per request', (p.ti * p.pi + p.to * p.po) / 1e6, '$']], st: (p) => [`per request = (${p.ti} × ${f(p.pi)} + ${p.to} × ${f(p.po)}) ÷ 10⁶ = $${f((p.ti * p.pi + p.to * p.po) / 1e6, 5)}`, `× ${p.r} = <b>$${f((p.r * (p.ti * p.pi + p.to * p.po)) / 1e6)}</b>`],
    q: (p) => `Each request uses ${p.ti} input and ${p.to} output tokens at $${f(p.pi)} and $${f(p.po)} per million. What do ${p.r} requests cost ($)?`, tol: 0.01, pr: ['1 000 tokens is roughly…', ['750 words', '1 000 sentences', '10 words'], 0, 'About ¾ word per token.'],
    w: 'Cost = Σ tokens × price ÷ 10⁶.', why: 'Planning AI tools for schools, NGOs and businesses.',
    u: [U('NGO chatbots', 'Budget an SMS or WhatsApp helper by tokens.'), U('Schools', 'Estimate the cost of AI tutoring per pupil.'), U('Start-ups', 'Token costs shape business models.')],
    ex: [['Phone', 'Help chatbot', '2 000 in, 500 out, $3/$15, 1 000 requests.', { ti: 2000, to: 500, pi: 3, po: 15, r: 1000 }], ['School', 'Essay feedback', '3 000 in, 800 out, $1/$5, 500 pupils.', { ti: 3000, to: 800, pi: 1, po: 5, r: 500 }, 'school'], ['Office', 'Document summaries', '20 000 in, 1 000 out, $3/$15, 200 docs.', { ti: 20000, to: 1000, pi: 3, po: 15, r: 200 }, 'room']] });

  F({ id: 'training-time', s: 'computing', t: 'AI · Compute', y: 'S6', title: 'How long does training take?', sc: 'power',
    f: 'compute ≈ 6 × parameters × tokens ; time = compute ÷ (FLOP/s × utilisation)', sum: 'Training a language model needs about 6 calculations per parameter per training token.',
    p: [['N', 'Parameters (millions)', 1, 100000, 1, 100, 'M'], ['D', 'Training tokens (billions)', 0.1, 10000, 0.1, 2, 'B'], ['g', 'GPU speed (TFLOP/s)', 1, 2000, 1, 100, 'TFLOP/s'], ['u', 'Utilisation', 0.1, 1, 0.05, 0.4, '']],
    o: (p) => [['Training time', (6 * p.N * 1e6 * p.D * 1e9) / (p.g * 1e12 * p.u) / 3600, 'GPU-hours'], ['Total compute', 6 * p.N * 1e6 * p.D * 1e9, 'FLOP']], st: (p) => [`compute = 6 × ${p.N}×10⁶ × ${f(p.D)}×10⁹ = ${(6 * p.N * 1e6 * p.D * 1e9).toExponential(3)} FLOP`, `time = ÷ (${p.g}×10¹² × ${f(p.u)}) = <b>${f((6 * p.N * 1e6 * p.D * 1e9) / (p.g * 1e12 * p.u) / 3600)} GPU-hours</b>`],
    q: (p) => `A ${p.N}M-parameter model trains on ${f(p.D)}B tokens using GPUs of ${p.g} TFLOP/s at ${f(p.u * 100)} % utilisation. How many GPU-hours?`, tol: 0.01, pr: ['Doubling both parameters and tokens multiplies compute by…', ['2', '4', '8'], 1, 'C ∝ N × D.'],
    w: 'C ≈ 6ND.', why: 'Planning AI projects, costs and energy use.',
    u: [U('Local language models', 'Small models for Kinyarwanda can be trained in a few GPU-days.'), U('Energy', 'Compute determines electricity use.'), U('Research planning', 'Labs budget GPU time with this rule.')],
    ex: [['AI lab', 'Small model', '100M parameters, 2B tokens, 100 TFLOP/s, 40 %.', { N: 100, D: 2, g: 100, u: 0.4 }], ['University', 'Medium model', '1 000M, 20B tokens, 300 TFLOP/s, 40 %.', { N: 1000, D: 20, g: 300, u: 0.4 }, 'school'], ['Data centre', 'Large model', '70 000M, 2 000B tokens, 1 000 TFLOP/s, 40 %.', { N: 70000, D: 2000, g: 1000, u: 0.4 }]] });
  F({ id: 'sigmoid', s: 'computing', t: 'AI · Activation functions', y: 'S6', title: 'Sigmoid (logistic) function', sc: 'clinic',
    f: 'σ(z) = 1 ÷ (1 + e^(−z))', sum: 'The sigmoid squeezes any number into a value between 0 and 1, so a model can give a probability.',
    p: [['z', 'Score z', -10, 10, 0.1, 1.5, '']],
    o: (p) => [['Probability', 1 / (1 + Math.exp(-p.z)), '']], st: (p) => [`e^(−${f(p.z)}) = ${f(Math.exp(-p.z), 4)}`, `σ = 1 ÷ (1 + that) = <b>${f(1 / (1 + Math.exp(-p.z)), 4)}</b>`],
    q: (p) => `A model gives a score z = ${f(p.z)}. What probability does the sigmoid output?`, tol: 0.01, abs: 0.001, pr: ['σ(0) equals…', ['0', '0.5', '1'], 1, '1 ÷ 2.'],
    w: 'σ(z) = 1/(1 + e^−z).', why: 'Turning model scores into yes/no probabilities.',
    u: [U('Medical screening', 'Logistic models give the chance a patient is at risk.'), U('Spam filters', 'Scores become probabilities of spam.'), U('Loan decisions', 'Credit models output a default probability.')],
    ex: [['Clinic', 'Risk score', 'z = 1.5.', { z: 1.5 }], ['Phone', 'Spam score', 'z = −2.', { z: -2 }, 'phone'], ['Bank', 'Strong signal', 'z = 4.', { z: 4 }, 'market']] });

  F({ id: 'f1-score', s: 'computing', t: 'AI · Evaluation', y: 'S6', title: 'F1 score', sc: 'farm',
    f: 'F1 = 2 × precision × recall ÷ (precision + recall)', sum: 'The F1 score balances precision (how many alarms were right) and recall (how many real cases were caught).',
    p: [['tp', 'True positives', 0, 1000, 1, 80, ''], ['fp', 'False positives', 0, 1000, 1, 20, ''], ['fn', 'False negatives', 0, 1000, 1, 40, '']], ok: (p) => p.tp > 0,
    o: (p) => { const pr = p.tp / (p.tp + p.fp || 1), rc = p.tp / (p.tp + p.fn || 1); return [['F1 score', (2 * pr * rc) / (pr + rc || 1), ''], ['Precision', pr, ''], ['Recall', rc, '']]; },
    st: (p) => { const pr = p.tp / (p.tp + p.fp || 1), rc = p.tp / (p.tp + p.fn || 1); return [`precision = ${p.tp} ÷ ${p.tp + p.fp} = ${f(pr, 4)}`, `recall = ${p.tp} ÷ ${p.tp + p.fn} = ${f(rc, 4)}`, `F1 = <b>${f((2 * pr * rc) / (pr + rc || 1), 4)}</b>`]; },
    q: (p) => `A disease detector has ${p.tp} true positives, ${p.fp} false positives and ${p.fn} false negatives. What is its F1 score?`, tol: 0.01, abs: 0.001, pr: ['F1 is high only when…', ['both precision and recall are high', 'precision alone is high', 'there are many negatives'], 0, 'Harmonic mean.'],
    w: 'F1 = 2PR/(P + R).', why: 'Fairly judging AI that detects rare events.',
    u: [U('Crop disease apps', 'Missing sick plants and false alarms both matter.'), U('Fraud detection', 'Mobile money fraud is rare, so F1 beats accuracy.'), U('Medical AI', 'Screening tools report F1 alongside sensitivity.')],
    ex: [['Farm', 'Leaf disease app', '80 TP, 20 FP, 40 FN.', { tp: 80, fp: 20, fn: 40 }], ['Phone', 'Fraud detector', '30 TP, 10 FP, 5 FN.', { tp: 30, fp: 10, fn: 5 }, 'phone'], ['Clinic', 'Screening AI', '95 TP, 50 FP, 5 FN.', { tp: 95, fp: 50, fn: 5 }, 'clinic']] });
})();
