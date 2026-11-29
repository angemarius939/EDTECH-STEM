/* CHP formula library II: Senior 4 and Senior 5. */
(function () {
  'use strict';
  const F = CHP.F, f = CHP.util.fmt;
  const rad = (d) => (d * Math.PI) / 180;
  const U = (t, d) => [t, d];
  const fact = (n) => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
  const erf = (x) => { const s = Math.sign(x), a = Math.abs(x), t = 1 / (1 + 0.3275911 * a); return s * (1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a)); };
  const PHI = (z) => 0.5 * (1 + erf(z / Math.SQRT2));

  /* ============================ S4 ============================ */
  F({ id: 'wave-on-string', s: 'physics', t: 'Waves · Strings', y: 'S4', title: 'Speed of a wave on a string', sc: 'room',
    f: 'v = √(T ÷ μ)', sum: 'Tighter, lighter strings carry waves faster. This is why tuning a guitar changes its pitch.',
    p: [['T', 'Tension', 1, 500, 1, 80, 'N'], ['mu', 'Mass per metre', 0.1, 20, 0.1, 2, 'g/m']],
    o: (p) => [['Wave speed', Math.sqrt(p.T / (p.mu / 1000)), 'm/s']], st: (p) => [`μ = ${f(p.mu)} g/m = ${f(p.mu / 1000, 4)} kg/m`, `v = √(${p.T} ÷ ${f(p.mu / 1000, 4)}) = <b>${f(Math.sqrt(p.T / (p.mu / 1000)))} m/s</b>`],
    q: (p) => `A string under ${p.T} N tension has a mass of ${f(p.mu)} g per metre. What is the wave speed?`, tol: 0.01, pr: ['Tightening a string four times more makes wave speed…', ['4×', '2×', 'the same'], 1, 'v ∝ √T.'],
    w: 'v = √(tension ÷ mass per metre).', why: 'Musical instruments are tuned by tension.',
    u: [U('Guitars', 'Tuning pegs change tension and pitch.'), U('Traditional instruments', 'The inanga’s strings are tuned by tension.'), U('Cables', 'Engineers predict vibrations in cables and bridges.')],
    ex: [['Music', 'Guitar string', '80 N tension, 2 g/m.', { T: 80, mu: 2 }], ['Music', 'Bass string', '150 N, 12 g/m.', { T: 150, mu: 12 }], ['Power line', 'Cable vibration', '400 N, 20 g/m.', { T: 400, mu: 20 }, 'power']] });

  F({ id: 'string-frequency', s: 'physics', t: 'Waves · Musical notes', y: 'S4', title: 'Frequency of a vibrating string', sc: 'room',
    f: 'f = v ÷ 2L', sum: 'A string fixed at both ends vibrates with a wavelength twice its length. Shorter strings give higher notes.',
    p: [['v', 'Wave speed on string', 50, 500, 5, 200, 'm/s'], ['L', 'String length', 0.1, 2, 0.01, 0.65, 'm']],
    o: (p) => [['Frequency', p.v / (2 * p.L), 'Hz']], st: (p) => [`f = ${p.v} ÷ (2 × ${f(p.L)}) = <b>${f(p.v / (2 * p.L))} Hz</b>`],
    q: (p) => `Waves travel at ${p.v} m/s on a string ${f(p.L)} m long. What is its fundamental frequency?`, tol: 0.01, pr: ['Pressing a guitar string at half its length makes the note…', ['an octave higher', 'lower', 'the same'], 0, 'Half length → double frequency.'],
    w: 'Frequency = wave speed ÷ (2 × length).', why: 'Explains how string instruments play different notes.',
    u: [U('Guitar frets', 'Frets shorten the vibrating length.'), U('Pianos', 'Long bass strings give low notes.'), U('Inanga', 'Rwanda’s zither-like inanga uses strings of different lengths.')],
    ex: [['Music', 'Guitar', '200 m/s on a 0.65 m string.', { v: 200, L: 0.65 }], ['Music', 'Half length', '200 m/s on 0.325 m.', { v: 200, L: 0.33 }], ['Music', 'Bass', '120 m/s on 0.86 m.', { v: 120, L: 0.86 }]] });

  F({ id: 'resonance-tube', s: 'physics', t: 'Waves · Resonance', y: 'S4', title: 'Resonance in a tube (closed at one end)', sc: 'lab',
    f: 'λ = 4L ; f = v ÷ 4L', sum: 'A tube closed at one end resonates when its length is a quarter wavelength. This measures the speed of sound.',
    p: [['L', 'Air column length', 0.05, 2, 0.01, 0.2, 'm'], ['v', 'Speed of sound', 330, 350, 1, 340, 'm/s']],
    o: (p) => [['Resonant frequency', p.v / (4 * p.L), 'Hz'], ['Wavelength', 4 * p.L, 'm']], st: (p) => [`λ = 4 × ${f(p.L)} = ${f(4 * p.L)} m`, `f = ${p.v} ÷ ${f(4 * p.L)} = <b>${f(p.v / (4 * p.L))} Hz</b>`],
    q: (p) => `A tube closed at one end has an air column of ${f(p.L)} m. With sound at ${p.v} m/s, what frequency makes it resonate?`, tol: 0.01, pr: ['Blowing across a bottle with less water (longer air column) gives a ___ note.', ['lower', 'higher', 'same'], 0, 'f ∝ 1/L.'],
    w: 'f = v ÷ 4L.', why: 'Flutes, bottles and organ pipes make notes this way.',
    u: [U('Flutes', 'Opening holes changes the effective tube length.'), U('Bottles', 'Blowing over bottles with different water levels plays a tune.'), U('Lab', 'Resonance tubes measure the speed of sound.')],
    ex: [['Party', 'Bottle', 'Air column 0.2 m.', { L: 0.2, v: 340 }, 'room'], ['Music', 'Flute pipe', 'Air column 0.3 m.', { L: 0.3, v: 340 }, 'room'], ['Lab', 'Tuning fork test', 'Air column 0.17 m.', { L: 0.17, v: 340 }]] });

  F({ id: 'angular-speed', s: 'physics', t: 'Circular motion', y: 'S4', title: 'Angular speed and linear speed', sc: 'road',
    f: 'v = ω r ; ω = 2π × rpm ÷ 60', sum: 'Every point on a spinning wheel turns through the same angle, but points further out move faster.',
    p: [['n', 'Speed of rotation', 1, 5000, 1, 300, 'rpm'], ['r', 'Radius', 0.01, 5, 0.01, 0.3, 'm']],
    o: (p) => [['Linear speed', ((2 * Math.PI * p.n) / 60) * p.r, 'm/s'], ['Angular speed', (2 * Math.PI * p.n) / 60, 'rad/s']], st: (p) => [`ω = 2π × ${p.n} ÷ 60 = ${f((2 * Math.PI * p.n) / 60)} rad/s`, `v = ω × ${f(p.r)} = <b>${f(((2 * Math.PI * p.n) / 60) * p.r)} m/s</b>`],
    q: (p) => `A wheel of radius ${f(p.r)} m turns at ${p.n} rpm. What is the speed of its rim?`, tol: 0.01, pr: ['On a merry-go-round, the child at the edge moves…', ['faster', 'slower', 'at the same speed'], 0, 'v = ωr.'],
    w: 'v = ωr.', why: 'Wheels, fans, drills and planets all rotate.',
    u: [U('Speedometers', 'They calculate speed from wheel rotation.'), U('Grinders', 'The edge of a grinding wheel moves fastest.'), U('Earth', 'People at the equator move about 1 670 km/h due to Earth’s spin.')],
    ex: [['Road', 'Moto wheel', 'Radius 0.3 m at 300 rpm.', { n: 300, r: 0.3 }], ['Workshop', 'Grinder', 'Radius 0.1 m at 3 000 rpm.', { n: 3000, r: 0.1 }, 'factory'], ['Home', 'Fan blade tip', 'Radius 0.6 m at 250 rpm.', { n: 250, r: 0.6 }, 'room']] });

  F({ id: 'drag-force', s: 'physics', t: 'Forces · Air resistance', y: 'S4', title: 'Air resistance (drag)', sc: 'road',
    f: 'F = ½ ρ C A v²', sum: 'Drag grows with the square of speed. Riding twice as fast means four times the air resistance.',
    p: [['v', 'Speed', 1, 50, 0.5, 15, 'm/s'], ['A', 'Frontal area', 0.1, 10, 0.1, 0.6, 'm²'], ['C', 'Drag coefficient', 0.1, 1.5, 0.05, 0.9, '']],
    o: (p) => [['Drag force', 0.5 * 1.2 * p.C * p.A * p.v * p.v, 'N'], ['Power to overcome', 0.5 * 1.2 * p.C * p.A * p.v ** 3, 'W']], st: (p) => [`F = ½ × 1.2 × ${f(p.C)} × ${f(p.A)} × ${f(p.v)}²`, `= <b>${f(0.5 * 1.2 * p.C * p.A * p.v * p.v)} N</b>`],
    q: (p) => `A rider (C = ${f(p.C)}, area ${f(p.A)} m²) moves at ${f(p.v)} m/s. What is the drag force? (air density 1.2 kg/m³)`, tol: 0.01, pr: ['Doubling speed makes the power needed against drag…', ['2×', '4×', '8×'], 2, 'P = Fv ∝ v³.'],
    w: 'Drag = ½ρCAv².', why: 'Fuel use rises steeply with speed; shapes are streamlined.',
    u: [U('Fuel saving', 'Driving slower saves fuel because drag falls sharply.'), U('Cycling', 'Cyclists crouch to reduce frontal area.'), U('Vehicle design', 'Buses and cars are shaped to cut drag.')],
    ex: [['Road', 'Moto rider', '15 m/s, area 0.6 m², C = 0.9.', { v: 15, A: 0.6, C: 0.9 }], ['Sport', 'Racing cyclist', '12 m/s, area 0.35 m², C = 0.8.', { v: 12, A: 0.35, C: 0.8 }, 'sport'], ['Road', 'Bus', '22 m/s, area 7 m², C = 0.7.', { v: 22, A: 7, C: 0.7 }]] });

  F({ id: 'battery-wh', s: 'physics', t: 'Electricity · Batteries', y: 'S4', title: 'Energy stored in a battery', sc: 'night',
    f: 'energy (Wh) = voltage × amp-hours', sum: 'Batteries are rated in volts and amp-hours. Their product is the energy stored in watt-hours.',
    p: [['V', 'Voltage', 1.2, 72, 0.1, 12, 'V'], ['Ah', 'Capacity', 0.5, 300, 0.5, 100, 'Ah'], ['P', 'Load power', 1, 2000, 1, 60, 'W']],
    o: (p) => [['Energy stored', p.V * p.Ah, 'Wh'], ['Running time', (p.V * p.Ah) / p.P, 'h']], st: (p) => [`E = ${f(p.V)} × ${f(p.Ah)} = <b>${f(p.V * p.Ah)} Wh</b>`, `runs a ${p.P} W load for ${f((p.V * p.Ah) / p.P)} h`],
    q: (p) => `A ${f(p.V)} V, ${f(p.Ah)} Ah battery stores how many watt-hours?`, tol: 0.01, pr: ['A 12 V 100 Ah battery stores…', ['112 Wh', '1 200 Wh', '100 Wh'], 1, '12 × 100.'],
    w: 'Wh = V × Ah.', why: 'Sizing solar batteries, inverters and e-moto packs.',
    u: [U('Solar homes', 'A 12 V 100 Ah battery can run lights and a TV for hours.'), U('E-motos', 'Packs are about 72 V, 30–40 Ah.'), U('Clinics', 'Backup batteries keep vaccine fridges cold during power cuts.')],
    ex: [['Home', 'Solar battery', '12 V, 100 Ah, 60 W load.', { V: 12, Ah: 100, P: 60 }], ['Road', 'E-moto pack', '72 V, 35 Ah, 1 500 W motor.', { V: 72, Ah: 35, P: 1500 }], ['Clinic', 'Vaccine fridge', '24 V, 200 Ah, 80 W fridge.', { V: 24, Ah: 200, P: 80 }, 'clinic']] });

  F({ id: 'charge-in-field', s: 'physics', t: 'Magnetism · Moving charges', y: 'S4', title: 'Force on a moving charge', sc: 'lab',
    f: 'F = q v B', sum: 'A charged particle moving across a magnetic field is pushed sideways. This bends electron beams and cosmic rays.',
    p: [['q', 'Charge (×1.6×10⁻¹⁹ C)', 1, 3, 1, 1, 'e'], ['v', 'Speed', 1e5, 3e7, 1e5, 5e6, 'm/s'], ['B', 'Field', 0.001, 2, 0.001, 0.1, 'T']],
    o: (p) => [['Force', p.q * 1.6e-19 * p.v * p.B, 'N']], st: (p) => [`F = ${p.q} × 1.6×10⁻¹⁹ × ${f(p.v, 3)} × ${f(p.B)}`, `= <b>${(p.q * 1.6e-19 * p.v * p.B).toExponential(3)} N</b>`],
    q: (p) => `A particle of charge ${p.q}e moves at ${f(p.v, 3)} m/s across a ${f(p.B)} T field. What force acts on it?`, tol: 0.01, pr: ['The magnetic force on a moving charge is…', ['along its motion', 'at right angles to its motion', 'zero always'], 1, 'It changes direction, not speed.'],
    w: 'F = qvB.', why: 'Mass spectrometers, old TVs and the auroras.',
    u: [U('Auroras', 'Earth’s field steers charged particles from the Sun to the poles.'), U('Mass spectrometers', 'Ions are separated by how much they bend.'), U('Particle accelerators', 'Magnets steer particle beams.')],
    ex: [['Lab', 'Electron beam', 'An electron at 5×10⁶ m/s in 0.1 T.', { q: 1, v: 5e6, B: 0.1 }], ['Space', 'Solar wind proton', 'A proton at 4×10⁵ m/s in a 0.001 T field.', { q: 1, v: 4e5, B: 0.001 }], ['Lab', 'Alpha particle', 'Charge 2e at 1.5×10⁷ m/s in 0.5 T.', { q: 2, v: 1.5e7, B: 0.5 }]] });

  F({ id: 'cyclotron-radius', s: 'physics', t: 'Magnetism · Circular paths', y: 'S4', title: 'Radius of a charged particle’s path', sc: 'lab',
    f: 'r = m v ÷ (q B)', sum: 'In a magnetic field a charged particle moves in a circle. Heavier or faster particles make bigger circles.',
    p: [['m', 'Mass (× proton mass)', 0.0005, 4, 0.0005, 1, 'mₚ'], ['v', 'Speed', 1e5, 1e7, 1e5, 2e6, 'm/s'], ['B', 'Field', 0.01, 2, 0.01, 0.5, 'T']],
    o: (p) => [['Radius', ((p.m * 1.67e-27 * p.v) / (1.6e-19 * p.B)) * 100, 'cm']], st: (p) => [`r = ${f(p.m, 4)} × 1.67×10⁻²⁷ × ${f(p.v, 3)} ÷ (1.6×10⁻¹⁹ × ${f(p.B)})`, `= <b>${f(((p.m * 1.67e-27 * p.v) / (1.6e-19 * p.B)) * 100, 4)} cm</b>`],
    q: (p) => `A particle of mass ${f(p.m, 4)} proton masses and charge +e moves at ${f(p.v, 3)} m/s in a ${f(p.B)} T field. What is the radius of its path (cm)?`, tol: 0.01, pr: ['A stronger field makes the circle…', ['bigger', 'smaller', 'the same'], 1, 'r ∝ 1/B.'],
    w: 'Radius = mv ÷ qB.', why: 'Mass spectrometers identify substances by their path radius.',
    u: [U('Mass spectrometry', 'Used to check drugs, food and pollutants.'), U('Medical cyclotrons', 'They make isotopes for scans.'), U('Particle physics', 'Track curvature reveals particle mass and charge.')],
    ex: [['Lab', 'Proton', 'Proton at 2×10⁶ m/s in 0.5 T.', { m: 1, v: 2e6, B: 0.5 }], ['Hospital', 'Cyclotron deuteron', 'Mass 2 at 5×10⁶ m/s in 1.5 T.', { m: 2, v: 5e6, B: 1.5 }, 'clinic'], ['Lab', 'Electron', 'Mass 0.0005 at 1×10⁷ m/s in 0.01 T.', { m: 0.0005, v: 1e7, B: 0.01 }]] });

  F({ id: 'motor-power-torque', s: 'physics', t: 'Machines · Motors', y: 'S4', title: 'Motor power and torque', sc: 'factory',
    f: 'P = τ × ω = τ × 2π × rpm ÷ 60', sum: 'A motor’s mechanical power is its turning force (torque) times its angular speed.',
    p: [['T', 'Torque', 0.1, 500, 0.1, 20, 'N m'], ['n', 'Speed', 10, 10000, 10, 1500, 'rpm']],
    o: (p) => [['Power', (p.T * 2 * Math.PI * p.n) / 60, 'W']], st: (p) => [`ω = 2π × ${p.n} ÷ 60 = ${f((2 * Math.PI * p.n) / 60)} rad/s`, `P = ${f(p.T)} × ω = <b>${f((p.T * 2 * Math.PI * p.n) / 60)} W</b>`],
    q: (p) => `A motor gives a torque of ${f(p.T)} N m at ${p.n} rpm. What is its power?`, tol: 0.01, pr: ['A motor with high torque but low rpm is good for…', ['lifting heavy loads slowly', 'spinning fans fast', 'nothing'], 0, 'Torque turns heavy loads.'],
    w: 'Power = torque × angular speed.', why: 'Choosing motors for mills, pumps and vehicles.',
    u: [U('Maize mills', 'Mill motors need high torque to start under load.'), U('Electric motos', 'E-motos give high torque from standstill.'), U('Water pumps', 'Pumps are rated in watts or horsepower.')],
    ex: [['Mill', 'Maize mill motor', '20 N m at 1 500 rpm.', { T: 20, n: 1500 }], ['Road', 'E-moto', '120 N m at 600 rpm.', { T: 120, n: 600 }], ['Home', 'Fan motor', '0.3 N m at 1 200 rpm.', { T: 0.3, n: 1200 }, 'room']] });

  F({ id: 'photon-energy', s: 'physics', t: 'Light · Photons', y: 'S4', title: 'Energy of a photon', sc: 'out',
    f: 'E = h c ÷ λ', sum: 'Light comes in packets (photons). Shorter wavelengths carry more energy per photon; that is why UV burns skin.',
    p: [['L', 'Wavelength', 100, 1500, 5, 550, 'nm']],
    o: (p) => [['Photon energy', ((6.63e-34 * 3e8) / (p.L * 1e-9)) / 1.6e-19, 'eV'], ['In joules', (6.63e-34 * 3e8) / (p.L * 1e-9), 'J']], st: (p) => [`E = 6.63×10⁻³⁴ × 3×10⁸ ÷ ${p.L}×10⁻⁹`, `= ${((6.63e-34 * 3e8) / (p.L * 1e-9)).toExponential(3)} J = <b>${f(((6.63e-34 * 3e8) / (p.L * 1e-9)) / 1.6e-19, 4)} eV</b>`],
    q: (p) => `What is the energy of a photon of wavelength ${p.L} nm, in eV?`, tol: 0.01, pr: ['Which photon has most energy?', ['red', 'green', 'ultraviolet'], 2, 'Shortest wavelength.'],
    w: 'E = hc ÷ λ (1 eV = 1.6×10⁻¹⁹ J).', why: 'Explains sunburn, solar cells and LED colours.',
    u: [U('Sunburn', 'UV photons have enough energy to damage skin cells.'), U('Solar cells', 'Photons must have at least the silicon band-gap energy (1.1 eV).'), U('LEDs', 'LED colour depends on photon energy.')],
    ex: [['Sky', 'Green light', '550 nm.', { L: 550 }], ['Beach', 'UV light', '300 nm.', { L: 300 }], ['Remote', 'Infrared remote', '940 nm.', { L: 940 }, 'room']] });

  F({ id: 'point-charge-field', s: 'physics', t: 'Electric fields', y: 'S4', title: 'Electric field of a point charge', sc: 'lab',
    f: 'E = k Q ÷ r²', sum: 'The electric field around a charge weakens with the square of distance.',
    p: [['Q', 'Charge', 0.1, 100, 0.1, 5, 'μC'], ['r', 'Distance', 0.01, 5, 0.01, 0.2, 'm']],
    o: (p) => [['Field strength', (9e9 * p.Q * 1e-6) / (p.r * p.r), 'N/C']], st: (p) => [`E = 9×10⁹ × ${f(p.Q)}×10⁻⁶ ÷ ${f(p.r)}²`, `= <b>${f((9e9 * p.Q * 1e-6) / (p.r * p.r))} N/C</b>`],
    q: (p) => `What is the electric field ${f(p.r)} m from a ${f(p.Q)} μC charge? (k = 9×10⁹)`, tol: 0.01, pr: ['At three times the distance, the field is…', ['⅓', '1/9', '3×'], 1, 'E ∝ 1/r².'],
    w: 'E = kQ ÷ r².', why: 'Explains static shocks, lightning rods and capacitors.',
    u: [U('Lightning rods', 'Sharp points concentrate fields and give lightning a safe path.'), U('Photocopiers', 'Charged drums attract toner.'), U('Static shocks', 'Rubbing builds charge and strong fields.')],
    ex: [['Lab', 'Charged sphere', '5 μC at 0.2 m.', { Q: 5, r: 0.2 }], ['Home', 'Static charge', '0.5 μC at 0.05 m.', { Q: 0.5, r: 0.05 }, 'room'], ['Lab', 'Van de Graaff', '20 μC at 0.5 m.', { Q: 20, r: 0.5 }]] });

  F({ id: 'partial-pressure', s: 'chemistry', t: 'Gases · Mixtures', y: 'S4', title: 'Dalton’s law of partial pressures', sc: 'out',
    f: 'partial pressure = mole fraction × total pressure', sum: 'In a gas mixture each gas pushes as if it were alone. Oxygen is 21 % of air, so it provides 21 % of the pressure.',
    p: [['x', 'Fraction of the gas', 0.01, 1, 0.01, 0.21, ''], ['P', 'Total pressure', 10, 500, 1, 101, 'kPa']],
    o: (p) => [['Partial pressure', p.x * p.P, 'kPa']], st: (p) => [`${f(p.x)} × ${p.P} = <b>${f(p.x * p.P)} kPa</b>`],
    q: (p) => `A gas makes up ${f(p.x)} of a mixture at ${p.P} kPa. What is its partial pressure?`, tol: 0.01, pr: ['At high altitude the oxygen partial pressure is…', ['lower', 'higher', 'the same'], 0, 'Total pressure is lower.'],
    w: 'Partial pressure = fraction × total.', why: 'Breathing at altitude, diving and medical oxygen.',
    u: [U('Altitude', 'In Kigali the oxygen partial pressure is about 18 kPa vs 21 kPa at sea level.'), U('Diving', 'Divers must avoid too much oxygen at depth.'), U('Hospitals', 'Oxygen masks raise the oxygen fraction.')],
    ex: [['Coast', 'Oxygen at sea level', '0.21 of 101 kPa.', { x: 0.21, P: 101 }], ['Kigali', 'Oxygen in Kigali', '0.21 of 85 kPa.', { x: 0.21, P: 85 }], ['Clinic', 'Oxygen mask', '0.5 of 85 kPa.', { x: 0.5, P: 85 }, 'clinic']] });

  F({ id: 'mole-fraction', s: 'chemistry', t: 'Solutions · Mole fraction', y: 'S4', title: 'Mole fraction', sc: 'lab',
    f: 'x(A) = n(A) ÷ (n(A) + n(B))', sum: 'Mole fraction is the share of all particles that belong to one substance.',
    p: [['a', 'Moles of A', 0.01, 50, 0.01, 1, 'mol'], ['b', 'Moles of B', 0.01, 50, 0.01, 9, 'mol']],
    o: (p) => [['Mole fraction of A', p.a / (p.a + p.b), '']], st: (p) => [`x = ${f(p.a)} ÷ (${f(p.a)} + ${f(p.b)}) = <b>${f(p.a / (p.a + p.b), 4)}</b>`],
    q: (p) => `A mixture has ${f(p.a)} mol of ethanol and ${f(p.b)} mol of water. What is the mole fraction of ethanol?`, tol: 0.01, pr: ['Mole fractions in a mixture add up to…', ['1', '100', 'it varies'], 0, 'They are shares.'],
    w: 'x = moles of A ÷ total moles.', why: 'Vapour pressure, gas mixtures and alloys use mole fractions.',
    u: [U('Raoult’s law', 'Vapour pressure depends on mole fraction.'), U('Air', 'Oxygen’s mole fraction in air is 0.21.'), U('Fuel blends', 'Ethanol–petrol blends are described by fractions.')],
    ex: [['Lab', 'Ethanol in water', '1 mol ethanol and 9 mol water.', { a: 1, b: 9 }], ['Kitchen', 'Salt solution', '0.5 mol salt in 55.5 mol water.', { a: 0.5, b: 50 }, 'kitchen'], ['Industry', 'Gas blend', '2 mol methane and 8 mol air.', { a: 2, b: 8 }, 'factory']] });

  F({ id: 'molality', s: 'chemistry', t: 'Solutions · Molality', y: 'S4', title: 'Molality', sc: 'lab',
    f: 'molality = moles of solute ÷ kg of solvent', sum: 'Molality uses the mass of solvent, so it does not change with temperature. It is used for boiling and freezing point changes.',
    p: [['m', 'Mass of solute', 0.1, 500, 0.1, 58.5, 'g'], ['M', 'Molar mass', 10, 400, 0.5, 58.5, 'g/mol'], ['w', 'Mass of water', 0.05, 10, 0.05, 1, 'kg']],
    o: (p) => [['Molality', p.m / p.M / p.w, 'mol/kg']], st: (p) => [`moles = ${f(p.m)} ÷ ${f(p.M)} = ${f(p.m / p.M, 4)} mol`, `molality = ÷ ${f(p.w)} kg = <b>${f(p.m / p.M / p.w, 4)} mol/kg</b>`],
    q: (p) => `${f(p.m)} g of a solute (M = ${f(p.M)}) is dissolved in ${f(p.w)} kg of water. What is the molality?`, tol: 0.01, pr: ['Molality uses the mass of…', ['solvent', 'solution', 'solute'], 0, 'kg of solvent.'],
    w: 'Molality = moles ÷ kg solvent.', why: 'Needed for colligative properties like boiling point rise.',
    u: [U('Antifreeze', 'Coolant strength is set by molality.'), U('Cooking', 'Salted water boils slightly hotter.'), U('Medicine', 'Osmolality of fluids must match blood.')],
    ex: [['Kitchen', 'Salted water', '58.5 g of NaCl in 1 kg water.', { m: 58.5, M: 58.5, w: 1 }], ['Lab', 'Sugar solution', '342 g sucrose in 2 kg water.', { m: 342, M: 342, w: 2 }], ['Garage', 'Coolant', '124 g ethylene glycol (62) in 0.5 kg water.', { m: 124, M: 62, w: 0.5 }, 'road']] });

  F({ id: 'bp-elevation', s: 'chemistry', t: 'Colligative properties', y: 'S4', title: 'Boiling point elevation', sc: 'kitchen',
    f: 'ΔT_b = i × K_b × molality (K_b water = 0.52 °C kg/mol)', sum: 'Dissolved particles make water boil at a higher temperature. Salt gives 2 particles per formula (i = 2).',
    p: [['m', 'Molality', 0.01, 6, 0.01, 1, 'mol/kg'], ['i', 'Particles per formula (sugar 1, NaCl 2, CaCl₂ 3)', 1, 3, 1, 2, '']],
    o: (p) => [['Boiling point rise', p.i * 0.52 * p.m, '°C'], ['New boiling point', 100 + p.i * 0.52 * p.m, '°C']], st: (p) => [`ΔT = ${p.i} × 0.52 × ${f(p.m)} = <b>${f(p.i * 0.52 * p.m, 4)} °C</b>`],
    q: (p) => `A solution has molality ${f(p.m)} mol/kg and i = ${p.i}. By how much is its boiling point raised? (K_b = 0.52)`, tol: 0.01, pr: ['A spoon of salt in cooking water raises the boiling point by…', ['a tiny amount', '10 °C', '50 °C'], 0, 'Much less than 1 °C.'],
    w: 'ΔT = i K_b m.', why: 'Explains salted water, antifreeze and food processing.',
    u: [U('Cooking', 'Salt barely changes boiling point; it is added for taste.'), U('Car coolant', 'Antifreeze raises boiling point and lowers freezing point.'), U('Jam making', 'Sugar syrups boil above 100 °C.')],
    ex: [['Kitchen', 'Very salty water', '1 mol/kg NaCl (i = 2).', { m: 1, i: 2 }], ['Kitchen', 'Sugar syrup', '5 mol/kg sugar (i = 1).', { m: 5, i: 1 }], ['Garage', 'Coolant', '4 mol/kg glycol (i = 1).', { m: 4, i: 1 }, 'road']] });

  F({ id: 'fp-depression', s: 'chemistry', t: 'Colligative properties', y: 'S4', title: 'Freezing point depression', sc: 'road',
    f: 'ΔT_f = i × K_f × molality (K_f water = 1.86 °C kg/mol)', sum: 'Dissolved particles lower the freezing point of water. This is how salt melts ice on roads.',
    p: [['m', 'Molality', 0.01, 6, 0.01, 1, 'mol/kg'], ['i', 'Particles per formula', 1, 3, 1, 2, '']],
    o: (p) => [['Freezing point drop', p.i * 1.86 * p.m, '°C'], ['New freezing point', -p.i * 1.86 * p.m, '°C']], st: (p) => [`ΔT = ${p.i} × 1.86 × ${f(p.m)} = <b>${f(p.i * 1.86 * p.m, 4)} °C</b>`, `freezes at ${f(-p.i * 1.86 * p.m)} °C`],
    q: (p) => `A solution has molality ${f(p.m)} mol/kg and i = ${p.i}. How much lower is its freezing point? (K_f = 1.86)`, tol: 0.01, pr: ['CaCl₂ melts ice better than the same molality of NaCl because…', ['it gives more particles', 'it is heavier', 'it is warmer'], 0, 'i = 3 vs 2.'],
    w: 'ΔT = i K_f m.', why: 'Road de-icing, ice cream making and car antifreeze.',
    u: [U('Ice cream', 'Salt and ice mixtures get cold enough to freeze cream.'), U('Antifreeze', 'Coolant keeps engines from freezing in cold countries.'), U('Fish', 'Some fish have natural antifreeze in their blood.')],
    ex: [['Road', 'De-icing', '2 mol/kg NaCl (i = 2).', { m: 2, i: 2 }], ['Kitchen', 'Ice cream maker', '3 mol/kg NaCl.', { m: 3, i: 2 }, 'kitchen'], ['Garage', 'Antifreeze', '5 mol/kg glycol (i = 1).', { m: 5, i: 1 }]] });

  F({ id: 'gas-moles-pv', s: 'chemistry', t: 'Gases · Ideal gas', y: 'S4', title: 'Moles of gas in a container', sc: 'factory',
    f: 'n = P V ÷ (R T)', sum: 'Rearranging the ideal gas law tells how much gas is in a tank from its pressure, volume and temperature.',
    p: [['P', 'Pressure', 50, 20000, 50, 1500, 'kPa'], ['V', 'Volume', 1, 1000, 1, 50, 'L'], ['T', 'Temperature', -20, 80, 1, 25, '°C']],
    o: (p) => [['Moles of gas', (p.P * 1000 * (p.V / 1000)) / (8.314 * (p.T + 273)), 'mol']], st: (p) => [`n = ${p.P * 1000} × ${f(p.V / 1000, 4)} ÷ (8.314 × ${p.T + 273})`, `= <b>${f((p.P * 1000 * (p.V / 1000)) / (8.314 * (p.T + 273)))} mol</b>`],
    q: (p) => `A ${p.V} L tank holds gas at ${p.P} kPa and ${p.T} °C. How many moles of gas does it contain? (R = 8.314)`, tol: 0.01, pr: ['Doubling pressure at fixed V and T means…', ['twice the moles', 'half', 'same'], 0, 'n ∝ P.'],
    w: 'n = PV ÷ RT.', why: 'Gas cylinders, tyres and balloons.',
    u: [U('LPG cylinders', 'Suppliers estimate gas content.'), U('Oxygen cylinders', 'Hospitals estimate remaining oxygen from pressure.'), U('Tyres', 'Air in a tyre is about 1–2 mol.')],
    ex: [['Hospital', 'Oxygen cylinder', '50 L at 15 000 kPa, 25 °C.', { P: 15000, V: 50, T: 25 }, 'clinic'], ['Road', 'Car tyre', '25 L at 320 kPa, 30 °C.', { P: 320, V: 25, T: 30 }], ['Lab', 'Gas jar', '1 L at 101 kPa, 20 °C.', { P: 101, V: 1, T: 20 }, 'lab']] });

  F({ id: 'alkane-mass', s: 'chemistry', t: 'Organic chemistry · Alkanes', y: 'S4', title: 'Molar mass of an alkane', sc: 'factory',
    f: 'CₙH₂ₙ₊₂ : M = 14n + 2', sum: 'Alkanes form a family where each member adds CH₂ (14 g/mol). The general formula gives any member’s molar mass.',
    p: [['n', 'Carbon atoms', 1, 20, 1, 3, '']],
    o: (p) => [['Molar mass', 14 * p.n + 2, 'g/mol'], ['Hydrogen atoms', 2 * p.n + 2, '']], st: (p) => [`C${p.n}H${2 * p.n + 2}`, `M = 14 × ${p.n} + 2 = <b>${14 * p.n + 2} g/mol</b>`],
    q: (p) => `What is the molar mass of the alkane with ${p.n} carbon atoms?`, pr: ['Butane (n = 4) has M =', ['56', '58', '60'], 1, '14 × 4 + 2.'],
    w: 'M = 14n + 2.', why: 'Natural gas, LPG, petrol and candle wax are alkanes.',
    u: [U('Methane (n = 1)', 'Biogas and Lake Kivu gas.'), U('Propane/butane (n = 3, 4)', 'LPG cooking gas.'), U('Wax (n ≈ 25)', 'Candles are long-chain alkanes.')],
    ex: [['Lake Kivu', 'Methane', 'n = 1.', { n: 1 }, 'lake'], ['Kitchen', 'Butane', 'n = 4.', { n: 4 }, 'kitchen'], ['Road', 'Octane in petrol', 'n = 8.', { n: 8 }, 'road']] });

  F({ id: 'alkane-oxygen', s: 'chemistry', t: 'Organic chemistry · Combustion', y: 'S4', title: 'Oxygen needed to burn an alkane', sc: 'kitchen',
    f: 'CₙH₂ₙ₊₂ + (3n + 1)/2 O₂ → n CO₂ + (n + 1) H₂O', sum: 'Complete combustion of an alkane needs (3n + 1)/2 moles of oxygen per mole of fuel.',
    p: [['n', 'Carbon atoms', 1, 12, 1, 3, ''], ['f', 'Moles of fuel', 0.1, 10, 0.1, 1, 'mol']],
    o: (p) => [['Oxygen needed', p.f * ((3 * p.n + 1) / 2), 'mol'], ['CO₂ produced', p.f * p.n, 'mol']], st: (p) => [`O₂ per mole = (3 × ${p.n} + 1) ÷ 2 = ${f((3 * p.n + 1) / 2)}`, `O₂ = ${f(p.f)} × ${f((3 * p.n + 1) / 2)} = <b>${f(p.f * ((3 * p.n + 1) / 2))} mol</b>`, `CO₂ = ${f(p.f * p.n)} mol`],
    q: (p) => `How many moles of oxygen are needed to burn ${f(p.f)} mol of the alkane with ${p.n} carbons completely?`, tol: 0.01, pr: ['Methane (n = 1) needs how many O₂ per CH₄?', ['1', '2', '3'], 1, '(3 + 1)/2 = 2.'],
    w: 'O₂ = f × (3n + 1)/2.', why: 'Burners need enough air for complete, safe combustion.',
    u: [U('Gas cookers', 'Air vents provide enough oxygen to avoid carbon monoxide.'), U('Engines', 'Engines are tuned for complete combustion.'), U('Climate', 'Each carbon becomes a CO₂ molecule.')],
    ex: [['Home', 'Methane', '1 mol of CH₄ (n = 1).', { n: 1, f: 1 }, 'farm'], ['Kitchen', 'Propane', '2 mol of propane (n = 3).', { n: 3, f: 2 }], ['Road', 'Octane', '1 mol of octane (n = 8).', { n: 8, f: 1 }, 'road']] });

  F({ id: 'actual-yield', s: 'chemistry', t: 'Chemical calculations · Yield', y: 'S4', title: 'Actual yield from percentage yield', sc: 'factory',
    f: 'actual = theoretical × % yield ÷ 100', sum: 'Real reactions rarely give all the product predicted. The percentage yield tells how much you actually get.',
    p: [['t', 'Theoretical yield', 1, 10000, 1, 500, 'kg'], ['y', 'Percentage yield', 1, 100, 1, 85, '%']],
    o: (p) => [['Actual yield', (p.t * p.y) / 100, 'kg'], ['Lost', p.t - (p.t * p.y) / 100, 'kg']], st: (p) => [`actual = ${p.t} × ${p.y} ÷ 100 = <b>${f((p.t * p.y) / 100)} kg</b>`],
    q: (p) => `A process should make ${p.t} kg of product but runs at ${p.y} % yield. How much is actually made?`, tol: 0.01, pr: ['Yields are below 100 % because…', ['of side reactions and losses', 'mass is destroyed', 'catalysts'], 0, 'Losses and side reactions.'],
    w: 'Actual = theoretical × yield %.', why: 'Factories plan raw materials and costs.',
    u: [U('Fertiliser plants', 'Ammonia plants convert only part of the gases each pass.'), U('Medicines', 'Multi-step syntheses have low overall yields.'), U('Food processing', 'Juice yield from fruit is a percentage.')],
    ex: [['Factory', 'Lime kiln', '500 kg expected, 85 % yield.', { t: 500, y: 85 }], ['Factory', 'Fertiliser', '10 000 kg expected, 92 % yield.', { t: 10000, y: 92 }], ['Lab', 'School synthesis', '10 kg expected, 60 % yield.', { t: 10, y: 60 }, 'lab']] });

  F({ id: 'discriminant', s: 'computing', t: 'Mathematics · Quadratics', y: 'S4', title: 'The discriminant', sc: 'school',
    f: 'Δ = b² − 4ac', sum: 'The discriminant tells how many real solutions ax² + bx + c = 0 has: two if positive, one if zero, none if negative.',
    p: [['a', 'a', -10, 10, 1, 1, ''], ['b', 'b', -20, 20, 1, -5, ''], ['c', 'c', -20, 20, 1, 6, '']], ok: (p) => p.a !== 0,
    o: (p) => [['Discriminant', p.b * p.b - 4 * p.a * p.c, ''], ['Real roots', p.b * p.b - 4 * p.a * p.c > 0 ? 2 : p.b * p.b - 4 * p.a * p.c === 0 ? 1 : 0, '']], st: (p) => [`Δ = (${p.b})² − 4 × ${p.a} × ${p.c} = <b>${p.b * p.b - 4 * p.a * p.c}</b>`, p.b * p.b - 4 * p.a * p.c > 0 ? '!Positive → two real roots.' : p.b * p.b - 4 * p.a * p.c === 0 ? '!Zero → one repeated root.' : '!Negative → no real roots.'],
    q: (p) => `Find the discriminant of ${p.a}x² + ${p.b}x + ${p.c} = 0.`, abs: 0.5, pr: ['x² + 1 = 0 has…', ['two real roots', 'one root', 'no real roots'], 2, 'Δ = −4.'],
    w: 'Δ = b² − 4ac.', why: 'Checks if a projectile reaches a height or if a design has a solution.',
    u: [U('Projectiles', 'Does a ball reach the height of a wall? Check Δ.'), U('Business', 'Can profit reach a target? The discriminant tells.'), U('Engineering', 'Stability checks use discriminants.')],
    ex: [['School', 'Equation', 'x² − 5x + 6 = 0.', { a: 1, b: -5, c: 6 }], ['Sport', 'Ball height', 'Can a ball reach a set height? −t² + 4t − 5 = 0.', { a: -1, b: 4, c: -5 }, 'sport'], ['Maths', 'Perfect square', 'x² + 6x + 9 = 0.', { a: 1, b: 6, c: 9 }]] });

  F({ id: 'arithmetic-series', s: 'computing', t: 'Mathematics · Series', y: 'S4', title: 'Sum of an arithmetic series', sc: 'market',
    f: 'S = n ÷ 2 × (2a + (n − 1)d)', sum: 'Add a sequence that goes up by the same amount each time without adding every term.',
    p: [['a', 'First term', -100, 10000, 10, 1000, ''], ['d', 'Difference', -500, 1000, 10, 200, ''], ['n', 'Number of terms', 1, 200, 1, 12, '']],
    o: (p) => [['Sum', (p.n / 2) * (2 * p.a + (p.n - 1) * p.d), ''], ['Last term', p.a + (p.n - 1) * p.d, '']], st: (p) => [`S = ${p.n}/2 × (2 × ${p.a} + ${p.n - 1} × ${p.d})`, `= <b>${f((p.n / 2) * (2 * p.a + (p.n - 1) * p.d))}</b>`],
    q: (p) => `A pupil saves ${p.a} RWF in month 1 and ${p.d} RWF more each month. How much is saved in ${p.n} months?`, abs: 0.5, pr: ['1 + 2 + … + 100 = ?', ['5 050', '5 000', '10 100'], 0, '100/2 × 101.'],
    w: 'S = n/2 × (2a + (n − 1)d).', why: 'Savings plans, loan schedules and seating counts.',
    u: [U('Savings plans', 'Increasing monthly savings add up as an arithmetic series.'), U('Salaries', 'Fixed yearly raises.'), U('Stadium seats', 'Rows growing by a fixed number.')],
    ex: [['Bank', 'Growing savings', 'Month 1: 1 000 RWF, +200 each month, 12 months.', { a: 1000, d: 200, n: 12 }], ['Stadium', 'Seats', 'Row 1: 30 seats, +2 per row, 25 rows.', { a: 30, d: 2, n: 25 }, 'sport'], ['Farm', 'Harvest', 'Week 1: 50 kg, +10 kg per week, 10 weeks.', { a: 50, d: 10, n: 10 }, 'farm']] });

  F({ id: 'geometric-series', s: 'computing', t: 'Mathematics · Series', y: 'S4', title: 'Sum of a geometric series', sc: 'phone',
    f: 'S = a(rⁿ − 1) ÷ (r − 1)', sum: 'When each term is multiplied by the same ratio, the sum grows very quickly (or settles if r < 1).',
    p: [['a', 'First term', 1, 1000, 1, 2, ''], ['r', 'Ratio', 0.1, 3, 0.1, 2, ''], ['n', 'Terms', 1, 30, 1, 10, '']], ok: (p) => p.r !== 1,
    o: (p) => [['Sum', (p.a * (p.r ** p.n - 1)) / (p.r - 1), '']], st: (p) => [`S = ${p.a} × (${f(p.r)}^${p.n} − 1) ÷ (${f(p.r)} − 1)`, `= <b>${f((p.a * (p.r ** p.n - 1)) / (p.r - 1))}</b>`],
    q: (p) => `A geometric series starts at ${p.a} with ratio ${f(p.r)}. What is the sum of the first ${p.n} terms?`, tol: 0.01, pr: ['1 + 2 + 4 + … (10 terms) =', ['1 023', '1 024', '512'], 0, '2¹⁰ − 1.'],
    w: 'S = a(rⁿ − 1)/(r − 1).', why: 'Chain messages, savings with interest, and the spread of infections.',
    u: [U('Chain messages', 'If each person forwards to 2 more, totals explode.'), U('Savings', 'Regular deposits with interest form a geometric series.'), U('Epidemics', 'Early spread of disease is geometric.')],
    ex: [['Phone', 'Chain message', 'Starts with 2 people, each sends to 2 more, 10 rounds.', { a: 2, r: 2, n: 10 }], ['School', 'Rumour', 'Starts with 1 person, ×3 each day, 6 days.', { a: 1, r: 3, n: 6 }, 'school'], ['Farm', 'Bouncing ball', 'Drops 100 cm, each bounce 0.5 as high, 8 bounces.', { a: 100, r: 0.5, n: 8 }, 'sport']] });

  F({ id: 'infinite-geometric', s: 'computing', t: 'Mathematics · Series', y: 'S4', title: 'Sum to infinity', sc: 'sport',
    f: 'S∞ = a ÷ (1 − r), for |r| < 1', sum: 'If each term is a fraction of the one before, infinitely many terms can add up to a finite total.',
    p: [['a', 'First term', 1, 1000, 1, 100, ''], ['r', 'Ratio', 0.05, 0.95, 0.05, 0.5, '']],
    o: (p) => [['Sum to infinity', p.a / (1 - p.r), '']], st: (p) => [`S∞ = ${p.a} ÷ (1 − ${f(p.r)}) = <b>${f(p.a / (1 - p.r))}</b>`],
    q: (p) => `A series starts at ${p.a} and each term is ${f(p.r)} of the previous one. What is its sum to infinity?`, tol: 0.01, pr: ['½ + ¼ + ⅛ + … = ?', ['1', '2', 'infinity'], 0, '½ ÷ ½ = 1.'],
    w: 'S∞ = a ÷ (1 − r).', why: 'Bouncing balls, repeating decimals and economics.',
    u: [U('Bouncing ball', 'Total distance of a bouncing ball is finite.'), U('Recurring decimals', '0.333… = 3/10 ÷ (1 − 1/10) = 1/3.'), U('Economics', 'The money multiplier in banking.')],
    ex: [['Sport', 'Bouncing ball', 'Each bounce is 0.5 as high; first bounce 100 cm.', { a: 100, r: 0.5 }], ['Maths', 'Recurring decimal', '3 + 0.3 + 0.03 + … (ratio 0.1).', { a: 3, r: 0.1 }, 'school'], ['Bank', 'Money multiplier', 'Banks lend out 0.8 of each deposit; first deposit 1 000.', { a: 1000, r: 0.8 }, 'market']] });

  F({ id: 'growth-time', s: 'computing', t: 'Mathematics · Logarithms', y: 'S4', title: 'How long until it grows to a target?', sc: 'market',
    f: 'n = log(target ÷ start) ÷ log(1 + r)', sum: 'Logarithms solve compound growth for time.',
    p: [['P', 'Start amount', 1000, 1000000, 1000, 100000, 'RWF'], ['T', 'Target', 1000, 10000000, 1000, 250000, 'RWF'], ['r', 'Growth rate per year', 1, 50, 0.5, 10, '%']], ok: (p) => p.T > p.P,
    o: (p) => [['Years needed', Math.log(p.T / p.P) / Math.log(1 + p.r / 100), 'years']], st: (p) => [`n = log(${p.T} ÷ ${p.P}) ÷ log(${f(1 + p.r / 100, 4)})`, `= <b>${f(Math.log(p.T / p.P) / Math.log(1 + p.r / 100))} years</b>`],
    q: (p) => `${p.P} RWF grows at ${f(p.r)} % a year. After how many years does it reach ${p.T} RWF?`, tol: 0.01, pr: ['At 10 % a year, money roughly doubles in…', ['5 years', '7 years', '10 years'], 1, 'log 2 ÷ log 1.1 ≈ 7.3.'],
    w: 'Years = log(target/start) ÷ log(1 + r).', why: 'Planning savings goals, population and business growth.',
    u: [U('Savings', 'How long to save for school fees?'), U('Population planning', 'When will a city reach a certain size?'), U('Business', 'How long until sales triple?')],
    ex: [['Bank', 'Savings goal', '100 000 to 250 000 RWF at 10 %.', { P: 100000, T: 250000, r: 10 }], ['City', 'Doubling a fund', '1 000 000 to 2 000 000 RWF at 3 %.', { P: 1000000, T: 2000000, r: 3 }, 'out'], ['Business', 'Sales target', '50 000 to 200 000 at 25 %.', { P: 50000, T: 200000, r: 25 }]] });

  F({ id: 'at-least-one', s: 'computing', t: 'Mathematics · Probability', y: 'S4', title: 'Probability of at least one', sc: 'clinic',
    f: 'P(at least one) = 1 − (1 − p)ⁿ', sum: 'It is easiest to find the chance that it never happens, then subtract from 1.',
    p: [['p', 'Probability each time', 0.001, 0.9, 0.001, 0.05, ''], ['n', 'Number of tries', 1, 200, 1, 20, '']],
    o: (p) => [['P(at least one)', 1 - (1 - p.p) ** p.n, '']], st: (p) => [`P(none) = (1 − ${f(p.p, 4)})^${p.n} = ${f((1 - p.p) ** p.n, 4)}`, `P(at least one) = <b>${f(1 - (1 - p.p) ** p.n, 4)}</b>`],
    q: (p) => `Each of ${p.n} independent tests has a ${f(p.p, 4)} chance of a false alarm. What is the chance of at least one false alarm?`, tol: 0.01, abs: 0.001, pr: ['Rolling a die 6 times, P(at least one six) is about…', ['1', '0.67', '0.17'], 1, '1 − (5/6)⁶ ≈ 0.665.'],
    w: '1 − P(none).', why: 'Risk over many tries: false alarms, failures and lucky events.',
    u: [U('Medical tests', 'Many tests increase the chance of at least one false positive.'), U('Engineering', 'Systems with many parts: chance at least one fails.'), U('Lotteries', 'Buying many tickets still gives a small chance.')],
    ex: [['Clinic', 'Screening tests', '20 tests, each 5 % false alarm.', { p: 0.05, n: 20 }], ['Game', 'Rolling a six', '6 rolls, p = 1/6.', { p: 0.167, n: 6 }], ['Factory', 'Machine parts', '50 parts, each 1 % failure.', { p: 0.01, n: 50 }, 'factory']] });

  F({ id: 'matrix-product', s: 'computing', t: 'Mathematics · Matrices', y: 'S4', title: 'Multiplying 2×2 matrices (top-left entry)', sc: 'room',
    f: '(AB)₁₁ = a₁₁b₁₁ + a₁₂b₂₁', sum: 'Each entry of a matrix product is a row times a column. Matrices combine transformations in graphics and models.',
    p: [['a', 'a₁₁', -10, 10, 1, 2, ''], ['b', 'a₁₂', -10, 10, 1, 3, ''], ['c', 'b₁₁', -10, 10, 1, 1, ''], ['d', 'b₂₁', -10, 10, 1, 4, '']],
    o: (p) => [['Top-left entry', p.a * p.c + p.b * p.d, '']], st: (p) => [`row 1 of A · column 1 of B`, `${p.a} × ${p.c} + ${p.b} × ${p.d} = <b>${p.a * p.c + p.b * p.d}</b>`],
    q: (p) => `Row 1 of A is (${p.a}, ${p.b}) and column 1 of B is (${p.c}, ${p.d}). What is the top-left entry of AB?`, abs: 0.5, pr: ['Matrix multiplication is usually…', ['commutative (AB = BA)', 'not commutative', 'impossible'], 1, 'Order matters.'],
    w: 'Entry = row · column.', why: 'Graphics, economics and AI all multiply matrices.',
    u: [U('Video games', 'Combining rotations and scalings.'), U('AI', 'Neural networks are mostly matrix multiplications.'), U('Economics', 'Input–output models of industries.')],
    ex: [['Shop', 'Sales × prices', 'Sales (2, 3) items × prices (1 000, 4 000) as (1, 4) thousands.', { a: 2, b: 3, c: 1, d: 4 }, 'market'], ['Game', 'Transform', 'Row (1, 2), column (3, −1).', { a: 1, b: 2, c: 3, d: -1 }, 'phone'], ['AI', 'Neuron layer', 'Weights (0, 5), inputs (2, 1) scaled ×1.', { a: 0, b: 5, c: 2, d: 1 }]] });

  F({ id: 'dot-product', s: 'computing', t: 'Mathematics · Vectors', y: 'S4', title: 'Dot product of two vectors', sc: 'factory',
    f: 'a · b = a₁b₁ + a₂b₂', sum: 'The dot product combines two vectors into one number. In physics, work = force · displacement.',
    p: [['a1', 'a₁', -20, 20, 0.5, 10, ''], ['a2', 'a₂', -20, 20, 0.5, 5, ''], ['b1', 'b₁', -20, 20, 0.5, 4, ''], ['b2', 'b₂', -20, 20, 0.5, 0, '']],
    o: (p) => [['Dot product', p.a1 * p.b1 + p.a2 * p.b2, '']], st: (p) => [`${f(p.a1)} × ${f(p.b1)} + ${f(p.a2)} × ${f(p.b2)} = <b>${f(p.a1 * p.b1 + p.a2 * p.b2)}</b>`],
    q: (p) => `Find the dot product of (${f(p.a1)}, ${f(p.a2)}) and (${f(p.b1)}, ${f(p.b2)}).`, abs: 0.01, pr: ['Perpendicular vectors have a dot product of…', ['0', '1', '−1'], 0, 'cos 90° = 0.'],
    w: 'Multiply matching parts and add.', why: 'Work, projections, lighting in games and AI similarity.',
    u: [U('Work done', 'Work = force · displacement.'), U('3D graphics', 'Lighting brightness uses the dot product.'), U('AI search', 'Similarity scores use dot products.')],
    ex: [['Farm', 'Pulling a cart', 'Force (10, 5) N, displacement (4, 0) m.', { a1: 10, a2: 5, b1: 4, b2: 0 }], ['Game', 'Lighting', 'Surface (0, 1), light (0.5, 0.8).', { a1: 0, a2: 1, b1: 0.5, b2: 0.8 }, 'phone'], ['Maths', 'Perpendicular', '(3, 4) and (−4, 3).', { a1: 3, a2: 4, b1: -4, b2: 3 }, 'school']] });

  F({ id: 'vector-angle', s: 'computing', t: 'Mathematics · Vectors', y: 'S4', title: 'Angle between two vectors', sc: 'out',
    f: 'cos θ = (a · b) ÷ (|a| |b|)', sum: 'The dot product divided by the lengths gives the cosine of the angle between two directions.',
    p: [['a1', 'a₁', -10, 10, 0.5, 3, ''], ['a2', 'a₂', -10, 10, 0.5, 4, ''], ['b1', 'b₁', -10, 10, 0.5, 5, ''], ['b2', 'b₂', -10, 10, 0.5, 0, '']], ok: (p) => Math.hypot(p.a1, p.a2) > 0 && Math.hypot(p.b1, p.b2) > 0,
    o: (p) => { const c = (p.a1 * p.b1 + p.a2 * p.b2) / (Math.hypot(p.a1, p.a2) * Math.hypot(p.b1, p.b2) || 1); return [['Angle', (Math.acos(Math.max(-1, Math.min(1, c))) * 180) / Math.PI, '°']]; },
    st: (p) => { const d = p.a1 * p.b1 + p.a2 * p.b2, c = d / (Math.hypot(p.a1, p.a2) * Math.hypot(p.b1, p.b2) || 1); return [`dot = ${f(d)}`, `cos θ = ${f(c, 4)}`, `θ = <b>${f((Math.acos(Math.max(-1, Math.min(1, c))) * 180) / Math.PI)}°</b>`]; },
    q: (p) => `Find the angle between (${f(p.a1)}, ${f(p.a2)}) and (${f(p.b1)}, ${f(p.b2)}).`, tol: 0.01, abs: 0.05, pr: ['(1, 0) and (1, 1) make…', ['30°', '45°', '90°'], 1, 'cos θ = 1/√2.'],
    w: 'θ = cos⁻¹(a·b ÷ |a||b|).', why: 'Navigation, robotics and graphics.',
    u: [U('Navigation', 'Angle between two headings.'), U('Robotics', 'Joint angles from direction vectors.'), U('Solar panels', 'Angle between the panel and sunlight.')],
    ex: [['Lake', 'Two headings', '(3, 4) and (5, 0).', { a1: 3, a2: 4, b1: 5, b2: 0 }, 'lake'], ['Solar', 'Panel and sun', 'Panel normal (0, 1), sun (1, 1).', { a1: 0, a2: 1, b1: 1, b2: 1 }], ['Robot', 'Arm joint', '(2, 1) and (−1, 3).', { a1: 2, a2: 1, b1: -1, b2: 3 }, 'factory']] });

  F({ id: 'birthday-problem', s: 'computing', t: 'Mathematics · Probability', y: 'S4', title: 'The birthday problem', sc: 'school',
    f: 'P(shared birthday) = 1 − (365 × 364 × … × (365 − n + 1)) ÷ 365ⁿ', sum: 'In a group of just 23 people there is about a 50 % chance two share a birthday. The same maths explains hash collisions in computers.',
    p: [['n', 'People in the group', 2, 80, 1, 23, '']],
    o: (p) => { let q = 1; for (let i = 0; i < p.n; i++) q *= (365 - i) / 365; return [['P(at least two share)', 1 - q, '']]; },
    st: (p) => { let q = 1; for (let i = 0; i < p.n; i++) q *= (365 - i) / 365; return [`P(all different) = ${f(q, 4)}`, `P(shared) = 1 − ${f(q, 4)} = <b>${f(1 - q, 4)}</b>`]; },
    q: (p) => `In a class of ${p.n}, what is the probability that at least two pupils share a birthday?`, tol: 0.01, abs: 0.002, pr: ['With 23 people, P(shared birthday) is about…', ['6 %', '50 %', '99 %'], 1, 'Surprisingly high.'],
    w: '1 − product of (365 − i)/365.', why: 'It shows our intuition about probability can be wrong.',
    u: [U('Classrooms', 'Most classes of 30+ have shared birthdays.'), U('Computer security', 'Hash collisions are found faster than expected.'), U('Data checks', 'Duplicate IDs appear sooner than people think.')],
    ex: [['School', 'Class of 23', '23 pupils.', { n: 23 }], ['School', 'Class of 40', '40 pupils.', { n: 40 }], ['Football', 'Two teams and referee', '23 people on the pitch.', { n: 23 }, 'sport']] });

  F({ id: 'circle-equation', s: 'computing', t: 'Mathematics · Coordinate geometry', y: 'S4', title: 'Is a point inside a circle?', sc: 'power',
    f: '(x − a)² + (y − b)² = r²', sum: 'The distance from a point to the centre tells if it is inside, on or outside the circle.',
    p: [['a', 'Centre x', -20, 20, 0.5, 0, 'km'], ['b', 'Centre y', -20, 20, 0.5, 0, 'km'], ['r', 'Radius (coverage)', 0.5, 30, 0.5, 5, 'km'], ['x', 'Point x', -30, 30, 0.5, 3, 'km'], ['y', 'Point y', -30, 30, 0.5, 4, 'km']],
    o: (p) => [['Distance from centre', Math.hypot(p.x - p.a, p.y - p.b), 'km'], ['Inside?', Math.hypot(p.x - p.a, p.y - p.b) <= p.r ? 'yes' : 'no', '']], st: (p) => [`d = √((${f(p.x)} − ${f(p.a)})² + (${f(p.y)} − ${f(p.b)})²) = <b>${f(Math.hypot(p.x - p.a, p.y - p.b))} km</b>`, Math.hypot(p.x - p.a, p.y - p.b) <= p.r ? `≤ ${f(p.r)} km → inside` : `> ${f(p.r)} km → outside`],
    q: (p) => `A phone mast at (${f(p.a)}, ${f(p.b)}) covers a radius of ${f(p.r)} km. How far is a village at (${f(p.x)}, ${f(p.y)}) from the mast?`, tol: 0.01, pr: ['Point (3, 4) and circle x² + y² = 25: the point is…', ['inside', 'on the circle', 'outside'], 1, '9 + 16 = 25.'],
    w: 'Compare (x − a)² + (y − b)² with r².', why: 'Coverage areas for masts, clinics and schools.',
    u: [U('Phone coverage', 'Engineers check which villages a mast covers.'), U('Health access', 'Planners check who lives within 5 km of a clinic.'), U('Delivery zones', 'Apps decide if an address is in range.')],
    ex: [['Town', 'Phone mast', 'Mast at (0, 0) with 5 km range; village at (3, 4).', { a: 0, b: 0, r: 5, x: 3, y: 4 }], ['Clinic', 'Health post', 'Clinic at (2, 1) with 5 km; home at (8, 5).', { a: 2, b: 1, r: 5, x: 8, y: 5 }, 'clinic'], ['School', 'Catchment', 'School at (−1, 2) with 3 km; pupil at (0, 3).', { a: -1, b: 2, r: 3, x: 0, y: 3 }, 'school']] });

  F({ id: 'modulo', s: 'computing', t: 'Computing · Modular arithmetic', y: 'S4', title: 'Modular arithmetic (clock maths)', sc: 'phone',
    f: 'a mod n = remainder when a is divided by n', sum: 'Modular arithmetic wraps around like a clock. It is the basis of cryptography and check digits.',
    p: [['a', 'Number a', 0, 10000, 1, 100, ''], ['n', 'Modulus n', 2, 100, 1, 7, '']],
    o: (p) => [['a mod n', p.a % p.n, '']], st: (p) => [`${p.a} = ${Math.floor(p.a / p.n)} × ${p.n} + ${p.a % p.n}`, `${p.a} mod ${p.n} = <b>${p.a % p.n}</b>`],
    q: (p) => `What is ${p.a} mod ${p.n}?`, abs: 0.1, pr: ['If today is Monday, in 100 days it is…', ['Monday', 'Wednesday', 'Tuesday'], 1, '100 mod 7 = 2 → Wednesday.'],
    w: 'Remainder after dividing by n.', why: 'Days of the week, check digits and encryption.',
    u: [U('Days of the week', 'Count days mod 7.'), U('Check digits', 'ID and bank numbers use mod checks to catch typing errors.'), U('Encryption', 'RSA and Diffie–Hellman use huge modular powers.')],
    ex: [['Calendar', 'Days later', '100 days from Monday (mod 7).', { a: 100, n: 7 }, 'school'], ['Clock', '24-hour clock', '50 hours after midnight (mod 24).', { a: 50, n: 24 }, 'room'], ['Bank', 'Check digit', 'Account digit sum 437 (mod 11).', { a: 437, n: 11 }, 'market']] });

  F({ id: 'truth-table-rows', s: 'computing', t: 'Computing · Logic', y: 'S4', title: 'Rows in a truth table', sc: 'room',
    f: 'rows = 2ⁿ', sum: 'Each input to a logic circuit can be 0 or 1, so n inputs give 2ⁿ combinations to test.',
    p: [['n', 'Number of inputs', 1, 20, 1, 3, '']],
    o: (p) => [['Rows', 2 ** p.n, '']], st: (p) => [`2^${p.n} = <b>${2 ** p.n}</b>`],
    q: (p) => `How many rows does a truth table with ${p.n} inputs have?`, pr: ['A circuit with 4 inputs needs a truth table with…', ['8 rows', '16 rows', '4 rows'], 1, '2⁴.'],
    w: 'Rows = 2ⁿ.', why: 'Testing every case of a digital circuit or program.',
    u: [U('Chip testing', 'Engineers test logic circuits for all inputs.'), U('Alarm systems', 'Multiple sensors combine with AND/OR logic.'), U('Software testing', 'Combinations of options grow as 2ⁿ.')],
    ex: [['School', 'AND gate', '2 inputs.', { n: 2 }, 'school'], ['Home', 'Alarm with 3 sensors', '3 inputs.', { n: 3 }], ['Factory', 'Control panel', '8 switches.', { n: 8 }, 'factory']] });

  F({ id: 'conditional-probability', s: 'computing', t: 'Mathematics · Probability', y: 'S4', title: 'Conditional probability', sc: 'school',
    f: 'P(A | B) = P(A and B) ÷ P(B)', sum: 'The probability of A given that B has happened: focus only on the cases where B is true.',
    p: [['ab', 'P(A and B)', 0.01, 1, 0.01, 0.12, ''], ['b', 'P(B)', 0.01, 1, 0.01, 0.4, '']], ok: (p) => p.ab <= p.b,
    o: (p) => [['P(A | B)', p.ab / p.b, '']], st: (p) => [`${f(p.ab)} ÷ ${f(p.b)} = <b>${f(p.ab / p.b, 4)}</b>`],
    q: (p) => `P(A and B) = ${f(p.ab)} and P(B) = ${f(p.b)}. What is P(A given B)?`, tol: 0.01, pr: ['30 % of pupils play football; 12 % play football and chess. P(chess | football)?', ['0.4', '0.12', '0.36'], 0, '0.12 ÷ 0.3.'],
    w: 'P(A|B) = P(A∩B) ÷ P(B).', why: 'Medical tests, spam filters and insurance rely on it.',
    u: [U('Medical tests', 'Chance of disease given a positive test.'), U('Spam filters', 'Chance of spam given certain words.'), U('Weather', 'Chance of rain given clouds.')],
    ex: [['School', 'Clubs', 'P(football and chess) = 0.12, P(football) = 0.3.', { ab: 0.12, b: 0.3 }], ['Clinic', 'Symptoms', 'P(fever and malaria) = 0.08, P(fever) = 0.2.', { ab: 0.08, b: 0.2 }, 'clinic'], ['Weather', 'Rain and clouds', 'P(rain and cloudy) = 0.25, P(cloudy) = 0.5.', { ab: 0.25, b: 0.5 }, 'out']] });

  F({ id: 'effective-rate', s: 'computing', t: 'Mathematics · Finance', y: 'S4', title: 'Effective annual interest rate', sc: 'market',
    f: 'effective rate = (1 + r ÷ k)ᵏ − 1', sum: 'Interest added k times a year grows more than the stated yearly rate suggests.',
    p: [['r', 'Stated yearly rate', 1, 40, 0.5, 12, '%'], ['k', 'Times interest is added per year', 1, 365, 1, 12, '']],
    o: (p) => [['Effective rate', ((1 + p.r / 100 / p.k) ** p.k - 1) * 100, '%']], st: (p) => [`(1 + ${f(p.r / 100)} ÷ ${p.k})^${p.k} − 1`, `= <b>${f(((1 + p.r / 100 / p.k) ** p.k - 1) * 100, 4)} %</b>`],
    q: (p) => `A loan states ${f(p.r)} % a year, added ${p.k} times a year. What is the effective annual rate?`, tol: 0.01, pr: ['12 % compounded monthly is effectively…', ['12 %', 'about 12.7 %', '144 %'], 1, '1.01¹² − 1.'],
    w: 'Effective = (1 + r/k)ᵏ − 1.', why: 'Comparing loans and savings with different compounding.',
    u: [U('Mobile loans', 'Short-term digital loans can have very high effective rates.'), U('Bank savings', 'Monthly compounding earns slightly more.'), U('Consumer protection', 'Lenders must disclose effective rates.')],
    ex: [['Bank', 'Monthly loan', '12 % a year, monthly.', { r: 12, k: 12 }], ['Phone', 'Daily interest', '36 % a year, daily.', { r: 36, k: 365 }, 'phone'], ['Bank', 'Quarterly savings', '8 % a year, quarterly.', { r: 8, k: 4 }]] });

  F({ id: 'real-value', s: 'computing', t: 'Mathematics · Inflation', y: 'S4', title: 'Real value after inflation', sc: 'market',
    f: 'real value = amount ÷ (1 + inflation)ⁿ', sum: 'Inflation means money buys less over time. Divide by the growth in prices to see what money is really worth.',
    p: [['A', 'Amount', 1000, 10000000, 1000, 100000, 'RWF'], ['i', 'Inflation per year', 0, 30, 0.5, 6, '%'], ['n', 'Years', 0, 30, 1, 5, '']],
    o: (p) => [['Real value (today’s money)', p.A / (1 + p.i / 100) ** p.n, 'RWF']], st: (p) => [`${p.A} ÷ ${f(1 + p.i / 100, 4)}^${p.n}`, `= <b>${f(p.A / (1 + p.i / 100) ** p.n)} RWF</b>`],
    q: (p) => `With ${f(p.i)} % inflation per year, what will ${p.A} RWF be worth in today’s money after ${p.n} years?`, tol: 0.01, pr: ['If savings earn 5 % and inflation is 7 %, real savings…', ['grow', 'shrink', 'stay the same'], 1, 'Prices rise faster.'],
    w: 'Real value = amount ÷ (1 + i)ⁿ.', why: 'Understanding savings, salaries and prices over time.',
    u: [U('Savings', 'Interest should beat inflation for savings to grow.'), U('Salaries', 'A raise below inflation is a real pay cut.'), U('Central banks', 'The National Bank of Rwanda targets low, stable inflation.')],
    ex: [['Home', 'Savings under the mattress', '100 000 RWF, 6 % inflation, 5 years.', { A: 100000, i: 6, n: 5 }], ['Office', 'Fixed salary', '300 000 RWF, 8 % inflation, 3 years.', { A: 300000, i: 8, n: 3 }, 'room'], ['Market', 'Price of goods', '1 000 000 RWF, 4 % inflation, 10 years.', { A: 1000000, i: 4, n: 10 }]] });

  /* ============================ S5 ============================ */
  F({ id: 'shm-max-speed', s: 'physics', t: 'Oscillations · SHM', y: 'S5', title: 'Maximum speed and acceleration in SHM', sc: 'road',
    f: 'v_max = A ω ; a_max = A ω² ; ω = 2π f', sum: 'In simple harmonic motion the speed is greatest at the centre and the acceleration is greatest at the ends.',
    p: [['A', 'Amplitude', 0.001, 1, 0.001, 0.05, 'm'], ['fq', 'Frequency', 0.1, 50, 0.1, 2, 'Hz']],
    o: (p) => [['Maximum speed', p.A * 2 * Math.PI * p.fq, 'm/s'], ['Maximum acceleration', p.A * (2 * Math.PI * p.fq) ** 2, 'm/s²']], st: (p) => [`ω = 2π × ${f(p.fq)} = ${f(2 * Math.PI * p.fq)} rad/s`, `v_max = ${f(p.A, 4)} × ω = <b>${f(p.A * 2 * Math.PI * p.fq, 4)} m/s</b>`, `a_max = A ω² = ${f(p.A * (2 * Math.PI * p.fq) ** 2)} m/s²`],
    q: (p) => `An object oscillates with amplitude ${f(p.A, 4)} m at ${f(p.fq)} Hz. What is its maximum speed?`, tol: 0.01, pr: ['In SHM, speed is maximum at…', ['the centre', 'the ends', 'everywhere equally'], 0, 'All energy is kinetic at the centre.'],
    w: 'v_max = Aω, a_max = Aω².', why: 'Vehicle suspension, earthquakes and machinery vibration.',
    u: [U('Suspension', 'Engineers limit vibration accelerations for comfort.'), U('Earthquakes', 'Building shaking is measured as acceleration.'), U('Machines', 'Vibration sensors detect worn bearings.')],
    ex: [['Road', 'Moto suspension', '0.05 m amplitude at 2 Hz.', { A: 0.05, fq: 2 }], ['Factory', 'Vibrating machine', '0.002 m at 25 Hz.', { A: 0.002, fq: 25 }, 'factory'], ['Building', 'Swaying tower', '0.2 m at 0.2 Hz.', { A: 0.2, fq: 0.2 }, 'out']] });

  F({ id: 'beats', s: 'physics', t: 'Waves · Beats', y: 'S5', title: 'Beat frequency', sc: 'room',
    f: 'f_beat = |f₁ − f₂|', sum: 'Two notes with slightly different frequencies make the loudness rise and fall. Musicians use this to tune instruments.',
    p: [['f1', 'Frequency 1', 100, 1000, 1, 440, 'Hz'], ['f2', 'Frequency 2', 100, 1000, 1, 444, 'Hz']],
    o: (p) => [['Beat frequency', Math.abs(p.f1 - p.f2), 'Hz']], st: (p) => [`|${p.f1} − ${p.f2}| = <b>${Math.abs(p.f1 - p.f2)} Hz</b>`],
    q: (p) => `Two tuning forks of ${p.f1} Hz and ${p.f2} Hz sound together. How many beats per second are heard?`, abs: 0.1, pr: ['When two strings are perfectly in tune, the beats…', ['disappear', 'get faster', 'get louder'], 0, 'Difference = 0.'],
    w: 'Beats = difference in frequencies.', why: 'Tuning instruments and measuring small frequency differences.',
    u: [U('Tuning', 'Guitarists tune by listening for beats to vanish.'), U('Radar', 'Police radar uses beat frequencies to find speed.'), U('Music', 'Beats create a shimmering effect in some instruments.')],
    ex: [['Music', 'Tuning a guitar', '440 Hz and 444 Hz.', { f1: 440, f2: 444 }], ['Lab', 'Tuning forks', '256 Hz and 260 Hz.', { f1: 256, f2: 260 }, 'lab'], ['Music', 'Nearly in tune', '440 Hz and 441 Hz.', { f1: 440, f2: 441 }]] });

  F({ id: 'harmonics', s: 'physics', t: 'Waves · Standing waves', y: 'S5', title: 'Harmonics of a string', sc: 'room',
    f: 'fₙ = n × f₁', sum: 'A string can vibrate in many patterns. Each harmonic is a whole-number multiple of the lowest (fundamental) frequency.',
    p: [['f1', 'Fundamental frequency', 20, 1000, 1, 110, 'Hz'], ['n', 'Harmonic number', 1, 10, 1, 3, '']],
    o: (p) => [['Frequency', p.n * p.f1, 'Hz'], ['Loops on the string', p.n, '']], st: (p) => [`f${p.n} = ${p.n} × ${p.f1} = <b>${p.n * p.f1} Hz</b>`],
    q: (p) => `A string’s fundamental is ${p.f1} Hz. What is the frequency of harmonic ${p.n}?`, abs: 0.5, pr: ['The 2nd harmonic of 220 Hz is…', ['110 Hz', '440 Hz', '660 Hz'], 1, '2 × 220.'],
    w: 'fₙ = n f₁.', why: 'Harmonics give instruments their unique sound (timbre).',
    u: [U('Timbre', 'The mix of harmonics makes a guitar sound different from a flute.'), U('Guitar harmonics', 'Lightly touching the middle of a string plays the 2nd harmonic.'), U('Bridges', 'Engineers avoid resonance at harmonic frequencies.')],
    ex: [['Music', 'Bass string', 'Fundamental 110 Hz, 3rd harmonic.', { f1: 110, n: 3 }], ['Music', 'Inanga string', 'Fundamental 196 Hz, 2nd harmonic.', { f1: 196, n: 2 }], ['Music', 'Violin', 'Fundamental 440 Hz, 5th harmonic.', { f1: 440, n: 5 }]] });

  F({ id: 'malus', s: 'physics', t: 'Light · Polarisation', y: 'S5', title: 'Malus’s law (polarised light)', sc: 'room',
    f: 'I = I₀ cos² θ', sum: 'Polarised light passing a second polarising filter is dimmed by cos² of the angle between them.',
    p: [['I0', 'Incoming intensity', 1, 1000, 1, 100, 'W/m²'], ['th', 'Angle between filters', 0, 90, 1, 45, '°']],
    o: (p) => [['Transmitted intensity', p.I0 * Math.cos(rad(p.th)) ** 2, 'W/m²']], st: (p) => [`I = ${p.I0} × cos²(${p.th}°) = ${p.I0} × ${f(Math.cos(rad(p.th)) ** 2, 4)}`, `= <b>${f(p.I0 * Math.cos(rad(p.th)) ** 2)} W/m²</b>`],
    q: (p) => `Polarised light of ${p.I0} W/m² meets a filter at ${p.th}°. What intensity gets through?`, tol: 0.01, abs: 0.01, pr: ['At 90° the transmitted light is…', ['all', 'half', 'none'], 2, 'cos 90° = 0.'],
    w: 'I = I₀ cos²θ.', why: 'Sunglasses, phone screens and 3D cinema.',
    u: [U('Sunglasses', 'Polarised lenses cut glare from water and roads.'), U('LCD screens', 'Phone screens use polarisers; tilted sunglasses can black them out.'), U('3D films', 'Each eye gets differently polarised light.')],
    ex: [['Lake', 'Glare from water', '100 W/m² at 60°.', { I0: 100, th: 60 }, 'lake'], ['Phone', 'Screen and sunglasses', '300 W/m² at 80°.', { I0: 300, th: 80 }, 'phone'], ['Lab', 'Two filters', '500 W/m² at 30°.', { I0: 500, th: 30 }, 'lab']] });

  F({ id: 'wire-field', s: 'physics', t: 'Magnetism · Fields from currents', y: 'S5', title: 'Magnetic field around a straight wire', sc: 'power',
    f: 'B = μ₀ I ÷ (2π r)', sum: 'A current in a wire makes circular magnetic field lines around it. The field weakens with distance.',
    p: [['I', 'Current', 0.1, 2000, 0.1, 100, 'A'], ['r', 'Distance', 0.01, 50, 0.01, 1, 'm']],
    o: (p) => [['Field strength', ((4e-7 * Math.PI * p.I) / (2 * Math.PI * p.r)) * 1e6, 'μT']], st: (p) => [`B = 4π×10⁻⁷ × ${f(p.I)} ÷ (2π × ${f(p.r)})`, `= <b>${f(((4e-7 * Math.PI * p.I) / (2 * Math.PI * p.r)) * 1e6, 4)} μT</b>`, '!Earth’s own field is about 30–50 μT.'],
    q: (p) => `What magnetic field does a ${f(p.I)} A current make at ${f(p.r)} m from the wire (in μT)?`, tol: 0.01, pr: ['Twice as far from the wire, B is…', ['half', 'a quarter', 'the same'], 0, 'B ∝ 1/r.'],
    w: 'B = μ₀I ÷ 2πr.', why: 'Shows power lines’ fields are weak compared with Earth’s at a distance.',
    u: [U('Power lines', 'Fields under lines are usually below Earth’s natural field.'), U('Compasses', 'Wires near a compass make it point wrongly.'), U('Clamp meters', 'Electricians measure current from the field around a wire.')],
    ex: [['Power line', 'Under a power line', '500 A at 15 m.', { I: 500, r: 15 }], ['Home', 'Kettle cable', '9 A at 0.05 m.', { I: 9, r: 0.05 }, 'kitchen'], ['Lab', 'Lab wire', '5 A at 0.02 m.', { I: 5, r: 0.02 }, 'lab']] });

  F({ id: 'solenoid-field', s: 'physics', t: 'Magnetism · Electromagnets', y: 'S5', title: 'Field inside a solenoid', sc: 'factory',
    f: 'B = μ₀ n I (n = turns per metre)', sum: 'A coil of wire makes a strong, uniform magnetic field inside — an electromagnet.',
    p: [['N', 'Turns', 10, 5000, 10, 500, ''], ['L', 'Length', 0.01, 1, 0.01, 0.1, 'm'], ['I', 'Current', 0.1, 20, 0.1, 2, 'A']],
    o: (p) => [['Field inside', 4e-7 * Math.PI * (p.N / p.L) * p.I * 1000, 'mT']], st: (p) => [`n = ${p.N} ÷ ${f(p.L)} = ${f(p.N / p.L)} turns/m`, `B = 4π×10⁻⁷ × ${f(p.N / p.L)} × ${f(p.I)} = <b>${f(4e-7 * Math.PI * (p.N / p.L) * p.I * 1000, 4)} mT</b>`],
    q: (p) => `A ${f(p.L)} m solenoid has ${p.N} turns and carries ${f(p.I)} A. What is the field inside (mT)?`, tol: 0.01, pr: ['Adding an iron core to a solenoid makes the field…', ['much stronger', 'weaker', 'zero'], 0, 'Iron concentrates the field.'],
    w: 'B = μ₀ n I.', why: 'Electromagnets in locks, relays, speakers and MRI.',
    u: [U('Electric door locks', 'Solenoids pull bolts in and out.'), U('Scrap yards', 'Huge electromagnets lift cars.'), U('MRI scanners', 'Superconducting solenoids make very strong fields.')],
    ex: [['Factory', 'Relay coil', '500 turns, 0.1 m, 2 A.', { N: 500, L: 0.1, I: 2 }], ['Home', 'Door lock', '1 000 turns, 0.05 m, 0.5 A.', { N: 1000, L: 0.05, I: 0.5 }, 'room'], ['Lab', 'Lab solenoid', '200 turns, 0.2 m, 5 A.', { N: 200, L: 0.2, I: 5 }, 'lab']] });

  F({ id: 'motional-emf', s: 'physics', t: 'Electromagnetism · Induction', y: 'S5', title: 'Voltage from a moving rod', sc: 'road',
    f: 'ε = B L v', sum: 'A conductor moving through a magnetic field has a voltage induced across it.',
    p: [['B', 'Field', 0.00001, 2, 0.00001, 0.5, 'T'], ['L', 'Length', 0.01, 100, 0.01, 0.2, 'm'], ['v', 'Speed', 0.1, 300, 0.1, 5, 'm/s']],
    o: (p) => [['Induced voltage', p.B * p.L * p.v, 'V']], st: (p) => [`ε = ${f(p.B, 5)} × ${f(p.L)} × ${f(p.v)} = <b>${f(p.B * p.L * p.v, 5)} V</b>`],
    q: (p) => `A rod ${f(p.L)} m long moves at ${f(p.v)} m/s through a ${f(p.B, 5)} T field. What voltage is induced?`, tol: 0.01, pr: ['Moving the rod faster makes the voltage…', ['bigger', 'smaller', 'the same'], 0, 'ε ∝ v.'],
    w: 'ε = BLv.', why: 'Generators, dynamos and induction braking.',
    u: [U('Aircraft wings', 'Wings cutting Earth’s field get tiny voltages.'), U('Generators', 'Coils moving past magnets generate electricity.'), U('Eddy-current brakes', 'Trains and roller coasters brake by induction.')],
    ex: [['Lab', 'Rod on rails', '0.5 T, 0.2 m rod, 5 m/s.', { B: 0.5, L: 0.2, v: 5 }, 'lab'], ['Sky', 'Plane wing', 'Earth’s field 0.00005 T, 30 m wing, 250 m/s.', { B: 0.00005, L: 30, v: 250 }, 'space'], ['Power', 'Generator conductor', '1 T, 0.5 m, 20 m/s.', { B: 1, L: 0.5, v: 20 }, 'power']] });

  F({ id: 'capacitors-series', s: 'physics', t: 'Capacitors · Combinations', y: 'S5', title: 'Capacitors in series and parallel', sc: 'phone',
    f: 'parallel: C = C₁ + C₂ ; series: 1/C = 1/C₁ + 1/C₂', sum: 'Capacitors combine the opposite way to resistors: parallel capacitances add.',
    p: [['C1', 'C₁', 1, 1000, 1, 100, 'μF'], ['C2', 'C₂', 1, 1000, 1, 220, 'μF']],
    o: (p) => [['Series', (p.C1 * p.C2) / (p.C1 + p.C2), 'μF'], ['Parallel', p.C1 + p.C2, 'μF']], st: (p) => [`series = ${p.C1} × ${p.C2} ÷ (${p.C1} + ${p.C2}) = <b>${f((p.C1 * p.C2) / (p.C1 + p.C2))} μF</b>`, `parallel = ${p.C1} + ${p.C2} = ${p.C1 + p.C2} μF`],
    q: (p) => `${p.C1} μF and ${p.C2} μF capacitors are connected in series. What is the total capacitance?`, tol: 0.01, pr: ['Two 100 μF capacitors in series give…', ['200 μF', '50 μF', '100 μF'], 1, 'Halved.'],
    w: 'Parallel adds; series uses reciprocals.', why: 'Designing power supplies, flashes and filters.',
    u: [U('Power supplies', 'Capacitors in parallel smooth output.'), U('High voltage', 'Series capacitors share high voltages.'), U('Electronics repair', 'Technicians combine spare capacitors to get a value.')],
    ex: [['Phone', 'Charger circuit', '100 μF and 220 μF.', { C1: 100, C2: 220 }], ['Lab', 'Equal pair', '470 μF and 470 μF.', { C1: 470, C2: 470 }, 'lab'], ['Camera', 'Flash bank', '330 μF and 680 μF.', { C1: 330, C2: 680 }]] });

  F({ id: 'radiocarbon-age', s: 'physics', t: 'Nuclear physics · Dating', y: 'S5', title: 'Radiocarbon dating', sc: 'lab',
    f: 'age = 5 730 × log₂(N₀ ÷ N)', sum: 'Living things take in carbon-14. After death it decays with a half-life of 5 730 years, so the fraction left gives the age.',
    p: [['p', 'Carbon-14 remaining', 0.5, 99, 0.5, 25, '%']],
    o: (p) => [['Age', 5730 * Math.log2(100 / p.p), 'years']], st: (p) => [`half-lives = log₂(100 ÷ ${f(p.p)}) = ${f(Math.log2(100 / p.p), 4)}`, `age = 5 730 × that = <b>${f(5730 * Math.log2(100 / p.p))} years</b>`],
    q: (p) => `A bone has ${f(p.p)} % of its original carbon-14. About how old is it?`, tol: 0.01, pr: ['25 % of C-14 left means about…', ['5 730 years', '11 460 years', '2 865 years'], 1, 'Two half-lives.'],
    w: 'Age = half-life × log₂(original ÷ remaining).', why: 'Archaeologists date bones, wood and charcoal.',
    u: [U('Archaeology', 'Iron-age sites in East Africa are dated from charcoal.'), U('Willard Libby', 'He won the Nobel Prize for radiocarbon dating.'), U('Art forgery', 'Dating exposes fake “ancient” objects.')],
    ex: [['Museum', 'Old bone', '25 % carbon-14 remaining.', { p: 25 }], ['Archaeology', 'Charcoal from a hearth', '70 % remaining.', { p: 70 }, 'out'], ['Lab', 'Very old wood', '5 % remaining.', { p: 5 }]] });

  F({ id: 'terminal-velocity', s: 'physics', t: 'Forces · Terminal velocity', y: 'S5', title: 'Terminal velocity', sc: 'space',
    f: 'v_t = √(2 m g ÷ (ρ C A))', sum: 'A falling object speeds up until air resistance equals its weight. Then it falls at a steady terminal velocity.',
    p: [['m', 'Mass', 0.001, 150, 0.001, 80, 'kg'], ['A', 'Area facing the air', 0.0001, 50, 0.0001, 0.7, 'm²'], ['C', 'Drag coefficient', 0.2, 1.5, 0.05, 1, '']],
    o: (p) => [['Terminal velocity', Math.sqrt((2 * p.m * 9.8) / (1.2 * p.C * p.A)), 'm/s']], st: (p) => [`v = √(2 × ${f(p.m, 4)} × 9.8 ÷ (1.2 × ${f(p.C)} × ${f(p.A, 4)}))`, `= <b>${f(Math.sqrt((2 * p.m * 9.8) / (1.2 * p.C * p.A)))} m/s</b>`],
    q: (p) => `A ${f(p.m, 4)} kg object with area ${f(p.A, 4)} m² and C = ${f(p.C)} falls through air (1.2 kg/m³). What is its terminal velocity?`, tol: 0.01, pr: ['Opening a parachute increases area, so terminal velocity…', ['falls', 'rises', 'stays the same'], 0, 'v ∝ 1/√A.'],
    w: 'v_t = √(2mg ÷ ρCA).', why: 'Parachutes, raindrops and skydiving.',
    u: [U('Parachutes', 'A large canopy lowers landing speed to about 5 m/s.'), U('Raindrops', 'Rain falls at a steady few m/s instead of speeding up.'), U('Aid drops', 'Supplies are dropped with parachutes to land gently.')],
    ex: [['Sky', 'Skydiver', '80 kg, 0.7 m², C = 1.', { m: 80, A: 0.7, C: 1 }], ['Sky', 'Open parachute', '80 kg, 40 m², C = 1.2.', { m: 80, A: 40, C: 1.2 }], ['Weather', 'Raindrop', '0.00004 kg, 0.0001 m², C = 0.5.', { m: 0.00004, A: 0.0001, C: 0.5 }, 'farm']] });

  F({ id: 'ka-from-ph', s: 'chemistry', t: 'Acids · Weak acids', y: 'S5', title: 'Finding Ka from pH', sc: 'lab',
    f: 'Ka ≈ [H⁺]² ÷ c, where [H⁺] = 10^(−pH)', sum: 'Measure the pH of a weak acid of known concentration to calculate its acid strength Ka.',
    p: [['pH', 'Measured pH', 1, 6.5, 0.01, 2.88, ''], ['c', 'Concentration', 0.001, 2, 0.001, 0.1, 'mol/L']],
    o: (p) => [['Ka', 10 ** (-2 * p.pH) / p.c, ''], ['pKa', -Math.log10(10 ** (-2 * p.pH) / p.c), '']], st: (p) => [`[H⁺] = 10^−${f(p.pH)} = ${(10 ** -p.pH).toExponential(3)}`, `Ka = [H⁺]² ÷ ${f(p.c, 4)} = <b>${(10 ** (-2 * p.pH) / p.c).toExponential(3)}</b>`, `pKa = ${f(-Math.log10(10 ** (-2 * p.pH) / p.c), 4)}`],
    q: (p) => `A ${f(p.c, 4)} mol/L weak acid has pH ${f(p.pH)}. What is its pKa?`, qi: 1, tol: 0.01, pr: ['A smaller Ka means a ___ acid.', ['weaker', 'stronger', 'neutral'], 0, 'Less ionisation.'],
    w: 'Ka = [H⁺]² ÷ c.', why: 'Identifying acids and choosing buffers.',
    u: [U('Food chemistry', 'Acids in fruit are identified by their Ka.'), U('Buffers', 'Choosing a buffer needs pKa near the target pH.'), U('Medicines', 'Drug absorption depends on pKa.')],
    ex: [['Lab', 'Ethanoic acid', '0.1 mol/L with pH 2.88.', { pH: 2.88, c: 0.1 }], ['Kitchen', 'Lemon juice acid', '0.3 mol/L with pH 2.1.', { pH: 2.1, c: 0.3 }], ['Lab', 'Very weak acid', '0.01 mol/L with pH 5.6.', { pH: 5.6, c: 0.01 }]] });

  F({ id: 'strong-acid-dilution', s: 'chemistry', t: 'Acids · pH and dilution', y: 'S5', title: 'pH after diluting a strong acid', sc: 'lab',
    f: 'pH = −log₁₀(c ÷ dilution factor)', sum: 'Diluting a strong acid 10 times raises its pH by 1.',
    p: [['c', 'Starting concentration', 0.001, 2, 0.001, 0.1, 'mol/L'], ['d', 'Dilution factor', 1, 10000, 1, 100, '×']],
    o: (p) => [['New pH', -Math.log10(p.c / p.d), ''], ['Starting pH', -Math.log10(p.c), '']], st: (p) => [`new [H⁺] = ${f(p.c, 4)} ÷ ${p.d} = ${(p.c / p.d).toExponential(3)}`, `pH = <b>${f(-Math.log10(p.c / p.d), 4)}</b>`],
    q: (p) => `${f(p.c, 4)} mol/L HCl is diluted ${p.d} times. What is the new pH?`, tol: 0.01, pr: ['Diluting a strong acid 100 times raises its pH by…', ['1', '2', '100'], 1, 'log 100 = 2.'],
    w: 'pH rises by log₁₀(dilution).', why: 'Safe disposal, lab preparation and cleaning.',
    u: [U('Lab safety', 'Concentrated acids are diluted (acid into water!) before use.'), U('Waste water', 'Acid waste is diluted and neutralised.'), U('Swimming pools', 'Acid is added in small amounts to adjust pH.')],
    ex: [['Lab', 'Dilute HCl', '0.1 mol/L diluted 100×.', { c: 0.1, d: 100 }], ['Factory', 'Waste acid', '1 mol/L diluted 1 000×.', { c: 1, d: 1000 }, 'factory'], ['Lab', 'Small dilution', '0.05 mol/L diluted 5×.', { c: 0.05, d: 5 }]] });

  F({ id: 'order-from-rates', s: 'chemistry', t: 'Kinetics · Order of reaction', y: 'S5', title: 'Finding the order of a reaction', sc: 'lab',
    f: 'order = log(rate ratio) ÷ log(concentration ratio)', sum: 'Change the concentration and see how the rate changes. If doubling concentration quadruples the rate, the order is 2.',
    p: [['cr', 'Concentration multiplied by', 1.5, 10, 0.5, 2, '×'], ['rr', 'Rate multiplied by', 1, 100, 0.5, 4, '×']],
    o: (p) => [['Order', Math.log(p.rr) / Math.log(p.cr), '']], st: (p) => [`order = log ${f(p.rr)} ÷ log ${f(p.cr)}`, `= <b>${f(Math.log(p.rr) / Math.log(p.cr), 3)}</b>`],
    q: (p) => `When [A] is multiplied by ${f(p.cr)}, the rate is multiplied by ${f(p.rr)}. What is the order with respect to A?`, tol: 0.02, abs: 0.02, pr: ['Tripling [A] triples the rate. Order?', ['0', '1', '3'], 1, '3¹ = 3.'],
    w: 'Order = log(rate ratio) ÷ log(conc ratio).', why: 'Rate laws predict how reactions behave.',
    u: [U('Drug design', 'Reaction orders show how fast drugs break down.'), U('Industry', 'Engineers set concentrations for the best rate.'), U('Pollution', 'Ozone reactions were understood through rate laws.')],
    ex: [['Lab', 'Second order', 'Double concentration, rate ×4.', { cr: 2, rr: 4 }], ['Lab', 'First order', 'Triple concentration, rate ×3.', { cr: 3, rr: 3 }], ['Lab', 'Zero order', 'Double concentration, rate unchanged.', { cr: 2, rr: 1 }]] });

  F({ id: 'arrhenius-two-point', s: 'chemistry', t: 'Kinetics · Activation energy', y: 'S5', title: 'Activation energy from two temperatures', sc: 'kitchen',
    f: 'ln(k₂ ÷ k₁) = (Ea ÷ R)(1/T₁ − 1/T₂)', sum: 'Measuring how much faster a reaction goes when warmer gives its activation energy.',
    p: [['T1', 'Temperature 1', 0, 100, 1, 20, '°C'], ['T2', 'Temperature 2', 1, 150, 1, 30, '°C'], ['r', 'Rate ratio k₂/k₁', 1.1, 20, 0.1, 2, '×']], ok: (p) => p.T2 > p.T1,
    o: (p) => [['Activation energy', (8.314 * Math.log(p.r)) / (1 / (p.T1 + 273) - 1 / (p.T2 + 273)) / 1000, 'kJ/mol']], st: (p) => [`1/T₁ − 1/T₂ = ${f(1 / (p.T1 + 273) - 1 / (p.T2 + 273), 6)} K⁻¹`, `Ea = 8.314 × ln ${f(p.r)} ÷ that = <b>${f((8.314 * Math.log(p.r)) / (1 / (p.T1 + 273) - 1 / (p.T2 + 273)) / 1000)} kJ/mol</b>`],
    q: (p) => `A reaction goes ${f(p.r)} times faster at ${p.T2} °C than at ${p.T1} °C. What is its activation energy (kJ/mol)?`, tol: 0.02, pr: ['A reaction that doubles in rate for +10 °C has Ea of about…', ['5 kJ/mol', '50 kJ/mol', '500 kJ/mol'], 1, 'Near room temperature.'],
    w: 'Ea = R ln(k₂/k₁) ÷ (1/T₁ − 1/T₂).', why: 'Food spoilage, cooking and medicine storage.',
    u: [U('Food storage', 'Fridges slow spoilage because of activation energy.'), U('Cooking', 'Pressure cookers cook faster at higher temperature.'), U('Medicine', 'Vaccines are kept cold to slow decay.')],
    ex: [['Kitchen', 'Milk souring', '2× faster at 30 °C than 20 °C.', { T1: 20, T2: 30, r: 2 }], ['Clinic', 'Vaccine decay', '5× faster at 37 °C than 4 °C.', { T1: 4, T2: 37, r: 5 }, 'clinic'], ['Kitchen', 'Pressure cooker', '3× faster at 120 °C than 100 °C.', { T1: 100, T2: 120, r: 3 }]] });

  F({ id: 'deltaG-K', s: 'chemistry', t: 'Thermodynamics · Equilibrium', y: 'S5', title: 'ΔG° and the equilibrium constant', sc: 'lab',
    f: 'ΔG° = −R T ln K', sum: 'A negative ΔG° means K > 1: products are favoured at equilibrium.',
    p: [['K', 'K = 10^x', -10, 10, 0.1, 3, '', (q) => '10^' + f(q)], ['T', 'Temperature', 0, 500, 1, 25, '°C']],
    o: (p) => [['ΔG°', (-8.314 * (p.T + 273) * Math.log(10 ** p.K)) / 1000, 'kJ/mol']], st: (p) => [`ln K = ${f(p.K)} × 2.303 = ${f(p.K * Math.LN10, 4)}`, `ΔG° = −8.314 × ${p.T + 273} × ${f(p.K * Math.LN10, 4)} = <b>${f((-8.314 * (p.T + 273) * Math.log(10 ** p.K)) / 1000)} kJ/mol</b>`],
    q: (p) => `A reaction has K = 10^${f(p.K)} at ${p.T} °C. What is ΔG°?`, tol: 0.01, abs: 0.05, pr: ['K = 1 means ΔG° is…', ['negative', 'zero', 'positive'], 1, 'ln 1 = 0.'],
    w: 'ΔG° = −RT ln K.', why: 'Predicts whether reactions favour products.',
    u: [U('Industry', 'Engineers check if a process can give good yields.'), U('Biochemistry', 'Cells couple reactions with negative ΔG.'), U('Corrosion', 'Rusting has negative ΔG°, so it happens naturally.')],
    ex: [['Lab', 'Product-favoured', 'K = 10³ at 25 °C.', { K: 3, T: 25 }], ['Lab', 'Reactant-favoured', 'K = 10⁻⁵ at 25 °C.', { K: -5, T: 25 }], ['Factory', 'Hot process', 'K = 10¹ at 400 °C.', { K: 1, T: 400 }, 'factory']] });

  F({ id: 'osmotic-pressure', s: 'chemistry', t: 'Colligative properties · Osmosis', y: 'S5', title: 'Osmotic pressure', sc: 'clinic',
    f: 'π = i c R T', sum: 'Water moves across a membrane towards the more concentrated side. The pressure needed to stop it is the osmotic pressure.',
    p: [['c', 'Concentration', 0.001, 2, 0.001, 0.15, 'mol/L'], ['i', 'Particles per formula', 1, 3, 1, 2, ''], ['T', 'Temperature', 0, 50, 1, 37, '°C']],
    o: (p) => [['Osmotic pressure', p.i * (p.c * 1000) * 8.314 * (p.T + 273) / 1000, 'kPa']], st: (p) => [`π = ${p.i} × ${f(p.c * 1000)} mol/m³ × 8.314 × ${p.T + 273}`, `= <b>${f((p.i * p.c * 1000 * 8.314 * (p.T + 273)) / 1000)} kPa</b>`],
    q: (p) => `What is the osmotic pressure of a ${f(p.c, 4)} mol/L solution (i = ${p.i}) at ${p.T} °C?`, tol: 0.01, pr: ['Red blood cells in pure water…', ['swell and may burst', 'shrink', 'stay the same'], 0, 'Water flows in.'],
    w: 'π = icRT.', why: 'Drips must match blood; plants absorb water by osmosis.',
    u: [U('Saline drips', '0.9 % saline matches blood’s osmotic pressure.'), U('Plants', 'Roots take up water by osmosis.'), U('Desalination', 'Reverse osmosis pushes sea water through membranes.')],
    ex: [['Hospital', 'Saline', '0.154 mol/L NaCl (i = 2) at 37 °C.', { c: 0.154, i: 2, T: 37 }], ['Lab', 'Sugar solution', '0.3 mol/L sucrose (i = 1) at 25 °C.', { c: 0.3, i: 1, T: 25 }], ['Factory', 'Sea water', '0.6 mol/L NaCl at 25 °C.', { c: 0.6, i: 2, T: 25 }, 'factory']] });

  F({ id: 'rate-two-reactants', s: 'chemistry', t: 'Kinetics · Rate equations', y: 'S5', title: 'Rate with two reactants', sc: 'lab',
    f: 'rate = k [A]ᵐ [B]ⁿ', sum: 'When two reactants are involved, the rate depends on each concentration raised to its order.',
    p: [['k', 'Rate constant', 0.001, 10, 0.001, 0.5, ''], ['A', '[A]', 0.01, 2, 0.01, 0.2, 'mol/L'], ['B', '[B]', 0.01, 2, 0.01, 0.4, 'mol/L'], ['m', 'Order in A', 0, 2, 1, 1, ''], ['n', 'Order in B', 0, 2, 1, 2, '']],
    o: (p) => [['Rate', p.k * p.A ** p.m * p.B ** p.n, 'mol L⁻¹ s⁻¹']], st: (p) => [`rate = ${f(p.k, 4)} × ${f(p.A)}^${p.m} × ${f(p.B)}^${p.n}`, `= <b>${f(p.k * p.A ** p.m * p.B ** p.n, 5)}</b>`],
    q: (p) => `rate = k[A]^${p.m}[B]^${p.n} with k = ${f(p.k, 4)}, [A] = ${f(p.A)}, [B] = ${f(p.B)}. Find the rate.`, tol: 0.01, abs: 0.00001, pr: ['First order in A and second in B: overall order is…', ['2', '3', '1'], 1, '1 + 2.'],
    w: 'rate = k[A]ᵐ[B]ⁿ.', why: 'Designing industrial reactors and understanding pollution chemistry.',
    u: [U('Smog', 'NO₂ formation follows multi-reactant rate laws.'), U('Industry', 'Reactor design uses rate equations.'), U('Biology', 'Enzyme reactions depend on substrate concentrations.')],
    ex: [['Lab', 'Mixed order', 'k = 0.5, [A] = 0.2, [B] = 0.4, orders 1 and 2.', { k: 0.5, A: 0.2, B: 0.4, m: 1, n: 2 }], ['City', 'Smog reaction', 'k = 7, [A] = 0.02, [B] = 0.01, orders 2 and 1.', { k: 7, A: 0.02, B: 0.01, m: 2, n: 1 }, 'out'], ['Factory', 'Reactor', 'k = 0.05, [A] = 1.5, [B] = 1, orders 1 and 1.', { k: 0.05, A: 1.5, B: 1, m: 1, n: 1 }, 'factory']] });

  F({ id: 'kp-simple', s: 'chemistry', t: 'Equilibrium · Kp', y: 'S5', title: 'Equilibrium constant in pressures (Kp)', sc: 'factory',
    f: 'N₂ + 3H₂ ⇌ 2NH₃ : Kp = p(NH₃)² ÷ (p(N₂) × p(H₂)³)', sum: 'For gas reactions, the equilibrium constant can be written with partial pressures.',
    p: [['a', 'p(NH₃)', 0.1, 100, 0.1, 10, 'atm'], ['n', 'p(N₂)', 0.1, 100, 0.1, 50, 'atm'], ['h', 'p(H₂)', 0.1, 200, 0.1, 150, 'atm']],
    o: (p) => [['Kp', (p.a * p.a) / (p.n * p.h ** 3), 'atm⁻²']], st: (p) => [`Kp = ${f(p.a)}² ÷ (${f(p.n)} × ${f(p.h)}³)`, `= <b>${((p.a * p.a) / (p.n * p.h ** 3)).toExponential(3)}</b>`],
    q: (p) => `At equilibrium, p(NH₃) = ${f(p.a)}, p(N₂) = ${f(p.n)} and p(H₂) = ${f(p.h)} atm. What is Kp?`, tol: 0.01, pr: ['Increasing pressure shifts N₂ + 3H₂ ⇌ 2NH₃ to…', ['the right (more NH₃)', 'the left', 'nowhere'], 0, 'Fewer gas moles on the right.'],
    w: 'Kp = products ÷ reactants, each to its power.', why: 'The Haber process for fertiliser uses these ideas.',
    u: [U('Haber process', 'High pressure increases ammonia yield for fertilisers.'), U('Fritz Haber', 'His process feeds billions through fertiliser.'), U('Industrial design', 'Plants balance yield, rate and cost.')],
    ex: [['Factory', 'Haber plant', 'p(NH₃) 10, p(N₂) 50, p(H₂) 150 atm.', { a: 10, n: 50, h: 150 }], ['Lab', 'Low pressure', 'p(NH₃) 0.5, p(N₂) 5, p(H₂) 15.', { a: 0.5, n: 5, h: 15 }, 'lab'], ['Factory', 'High conversion', 'p(NH₃) 40, p(N₂) 30, p(H₂) 90.', { a: 40, n: 30, h: 90 }]] });

  F({ id: 'metal-specific-heat', s: 'chemistry', t: 'Energetics · Specific heat', y: 'S5', title: 'Specific heat of a metal by mixing', sc: 'lab',
    f: 'c_metal = m_w c_w (T_f − T_w) ÷ (m_m (T_m − T_f))', sum: 'Drop a hot metal into water. The heat it loses equals the heat the water gains, so its specific heat can be found.',
    p: [['mm', 'Metal mass', 0.05, 2, 0.01, 0.2, 'kg'], ['Tm', 'Metal start temperature', 50, 100, 1, 100, '°C'], ['mw', 'Water mass', 0.05, 2, 0.01, 0.3, 'kg'], ['Tw', 'Water start temperature', 10, 30, 1, 20, '°C'], ['Tf', 'Final temperature', 11, 60, 0.1, 24.8, '°C']], ok: (p) => p.Tf > p.Tw && p.Tf < p.Tm,
    o: (p) => [['Specific heat of metal', (p.mw * 4200 * (p.Tf - p.Tw)) / (p.mm * (p.Tm - p.Tf)), 'J/kg°C']], st: (p) => [`heat gained by water = ${f(p.mw)} × 4 200 × ${f(p.Tf - p.Tw)} = ${f(p.mw * 4200 * (p.Tf - p.Tw))} J`, `c = that ÷ (${f(p.mm)} × ${f(p.Tm - p.Tf)}) = <b>${f((p.mw * 4200 * (p.Tf - p.Tw)) / (p.mm * (p.Tm - p.Tf)))} J/kg°C</b>`],
    q: (p) => `A ${f(p.mm)} kg metal at ${p.Tm} °C is dropped into ${f(p.mw)} kg of water at ${p.Tw} °C. The final temperature is ${f(p.Tf)} °C. What is the metal’s specific heat?`, tol: 0.02, pr: ['Heat lost by metal = heat gained by water assumes…', ['no heat is lost to the surroundings', 'the metal melts', 'water boils'], 0, 'Ideal insulation.'],
    w: 'Heat lost by metal = heat gained by water.', why: 'Choosing materials for cookware and heat sinks.',
    u: [U('Cookware', 'Aluminium (900 J/kg°C) heats evenly.'), U('Heat sinks', 'Computer chips use metals that absorb heat well.'), U('Engineering', 'Engine parts are chosen by heat capacity.')],
    ex: [['School lab', 'Aluminium block', '0.2 kg at 100 °C into 0.3 kg water at 20 °C; final 30.7 °C.', { mm: 0.2, Tm: 100, mw: 0.3, Tw: 20, Tf: 30.7 }], ['Lab', 'Copper block', '0.2 kg at 100 °C into 0.3 kg water at 20 °C; final 24.4 °C.', { mm: 0.2, Tm: 100, mw: 0.3, Tw: 20, Tf: 24.4 }], ['Lab', 'Iron nail bundle', '0.1 kg at 90 °C into 0.1 kg water at 20 °C; final 26.6 °C.', { mm: 0.1, Tm: 90, mw: 0.1, Tw: 20, Tf: 26.6 }]] });

  F({ id: 'confidence-interval', s: 'computing', t: 'Statistics · Confidence intervals', y: 'S5', title: '95 % confidence interval for a mean', sc: 'clinic',
    f: 'mean ± 1.96 × σ ÷ √n', sum: 'A survey mean is only an estimate. The confidence interval gives a range likely to contain the true mean.',
    p: [['m', 'Sample mean', 0, 1000, 0.5, 160, ''], ['s', 'Standard deviation', 0.1, 200, 0.1, 8, ''], ['n', 'Sample size', 2, 10000, 1, 100, '']],
    o: (p) => [['Margin of error', (1.96 * p.s) / Math.sqrt(p.n), ''], ['Lower limit', p.m - (1.96 * p.s) / Math.sqrt(p.n), ''], ['Upper limit', p.m + (1.96 * p.s) / Math.sqrt(p.n), '']], st: (p) => [`margin = 1.96 × ${f(p.s)} ÷ √${p.n} = <b>${f((1.96 * p.s) / Math.sqrt(p.n), 4)}</b>`, `interval = ${f(p.m - (1.96 * p.s) / Math.sqrt(p.n))} to ${f(p.m + (1.96 * p.s) / Math.sqrt(p.n))}`],
    q: (p) => `A survey of ${p.n} people has mean ${f(p.m)} and SD ${f(p.s)}. What is the 95 % margin of error?`, tol: 0.01, pr: ['To halve the margin of error you need…', ['twice the sample', 'four times the sample', 'half the sample'], 1, 'Margin ∝ 1/√n.'],
    w: 'CI = mean ± 1.96σ/√n.', why: 'Polls, medical studies and surveys report uncertainty this way.',
    u: [U('Health surveys', 'National surveys report averages with confidence intervals.'), U('Opinion polls', 'Polls state a margin of error.'), U('Quality control', 'Factories check product means.')],
    ex: [['School', 'Height survey', '100 pupils, mean 160 cm, SD 8 cm.', { m: 160, s: 8, n: 100 }, 'school'], ['Farm', 'Yield survey', '400 farms, mean 250 kg per plot, SD 60.', { m: 250, s: 60, n: 400 }, 'farm'], ['Clinic', 'Blood pressure', '1 000 adults, mean 320 (scaled units), SD 45.', { m: 320, s: 45, n: 1000 }]] });

  F({ id: 'standard-error', s: 'computing', t: 'Statistics · Sampling', y: 'S5', title: 'Standard error of the mean', sc: 'school',
    f: 'SE = σ ÷ √n', sum: 'Averages of bigger samples vary less. The standard error measures how much a sample mean wobbles.',
    p: [['s', 'Standard deviation', 0.1, 500, 0.1, 15, ''], ['n', 'Sample size', 2, 100000, 1, 25, '']],
    o: (p) => [['Standard error', p.s / Math.sqrt(p.n), '']], st: (p) => [`SE = ${f(p.s)} ÷ √${p.n} = <b>${f(p.s / Math.sqrt(p.n), 4)}</b>`],
    q: (p) => `Data have SD ${f(p.s)}. What is the standard error of the mean for a sample of ${p.n}?`, tol: 0.01, pr: ['Sample size 100 instead of 25 makes SE…', ['half', 'a quarter', 'the same'], 0, '√4 = 2.'],
    w: 'SE = σ ÷ √n.', why: 'Deciding how big a survey must be.',
    u: [U('Surveys', 'Bigger surveys give more reliable averages.'), U('Clinical trials', 'Sample sizes are set to make SE small.'), U('Exams', 'Average marks of big groups are stable.')],
    ex: [['School', 'Test marks', 'SD 15, 25 pupils.', { s: 15, n: 25 }], ['Country', 'National survey', 'SD 15, 10 000 households.', { s: 15, n: 10000 }, 'out'], ['Market', 'Price survey', 'SD 200, 64 stalls.', { s: 200, n: 64 }, 'market']] });

  F({ id: 'sample-size', s: 'computing', t: 'Statistics · Survey design', y: 'S5', title: 'How big should a survey be?', sc: 'clinic',
    f: 'n = (1.96 σ ÷ E)²', sum: 'To estimate a mean within a margin E with 95 % confidence, the sample must be at least this big.',
    p: [['s', 'Expected standard deviation', 0.1, 500, 0.1, 10, ''], ['E', 'Desired margin of error', 0.1, 100, 0.1, 2, '']],
    o: (p) => [['Sample size needed', Math.ceil(((1.96 * p.s) / p.E) ** 2), '']], st: (p) => [`n = (1.96 × ${f(p.s)} ÷ ${f(p.E)})²`, `= ${f(((1.96 * p.s) / p.E) ** 2)} → <b>${Math.ceil(((1.96 * p.s) / p.E) ** 2)}</b>`],
    q: (p) => `With SD about ${f(p.s)}, how many people must be surveyed to estimate the mean within ±${f(p.E)} (95 %)?`, abs: 1, tol: 0.01, pr: ['Halving the margin of error requires…', ['2× the sample', '4× the sample', 'no change'], 1, 'n ∝ 1/E².'],
    w: 'n = (1.96σ/E)².', why: 'Planning affordable but reliable surveys.',
    u: [U('M&E surveys', 'Programme evaluations set sample sizes before data collection.'), U('Health surveys', 'Demographic and Health Surveys plan samples carefully.'), U('Market research', 'Firms choose how many customers to ask.')],
    ex: [['Clinic', 'Child height', 'SD 10 cm, margin ±2 cm.', { s: 10, E: 2 }], ['Farm', 'Yield', 'SD 50 kg, margin ±10 kg.', { s: 50, E: 10 }, 'farm'], ['School', 'Test scores', 'SD 15, margin ±3.', { s: 15, E: 3 }, 'school']] });

  F({ id: 'quadratic-vertex', s: 'computing', t: 'Mathematics · Quadratics', y: 'S5', title: 'Maximum or minimum of a quadratic', sc: 'sport',
    f: 'x = −b ÷ 2a ; y = c − b² ÷ 4a', sum: 'The turning point of a parabola gives the highest point of a throw or the best price for profit.',
    p: [['a', 'a', -10, 10, 0.1, -5, ''], ['b', 'b', -50, 50, 0.5, 20, ''], ['c', 'c', -50, 50, 0.5, 1.5, '']], ok: (p) => p.a !== 0,
    o: (p) => [['Turning point x', -p.b / (2 * p.a), ''], ['Turning point y', p.c - (p.b * p.b) / (4 * p.a), '']], st: (p) => [`x = −${f(p.b)} ÷ (2 × ${f(p.a)}) = <b>${f(-p.b / (2 * p.a))}</b>`, `y = ${f(p.c)} − ${f(p.b)}² ÷ (4 × ${f(p.a)}) = ${f(p.c - (p.b * p.b) / (4 * p.a))}`],
    q: (p) => `For y = ${f(p.a)}x² + ${f(p.b)}x + ${f(p.c)}, at what x is the turning point?`, tol: 0.01, abs: 0.01, pr: ['If a < 0 the turning point is a…', ['maximum', 'minimum', 'neither'], 0, 'The parabola opens downward.'],
    w: 'x = −b/2a.', why: 'Maximum heights, best prices and minimum costs.',
    u: [U('Sport', 'Height of a ball: h = −5t² + 20t + 1.5 peaks at t = 2 s.'), U('Business', 'Profit curves peak at the best selling price.'), U('Engineering', 'Arches and cables follow parabolas.')],
    ex: [['Sport', 'Ball throw', 'h = −5t² + 20t + 1.5.', { a: -5, b: 20, c: 1.5 }], ['Business', 'Profit curve', 'P = −2x² + 40x − 50 (x in hundreds).', { a: -2, b: 40, c: -50 }, 'market'], ['Farm', 'Fence area', 'A = −x² + 20x (fixed fence length).', { a: -1, b: 20, c: 0 }, 'farm']] });

  F({ id: 'geometric-distribution', s: 'computing', t: 'Statistics · Probability distributions', y: 'S5', title: 'Waiting for the first success', sc: 'phone',
    f: 'P(first success on try k) = (1 − p)^(k − 1) × p', sum: 'The geometric distribution gives the chance that the first success happens on a particular try.',
    p: [['p', 'Chance of success each try', 0.01, 0.99, 0.01, 0.2, ''], ['k', 'Try number', 1, 50, 1, 3, '']],
    o: (p) => [['Probability', (1 - p.p) ** (p.k - 1) * p.p, ''], ['Average tries needed', 1 / p.p, '']], st: (p) => [`(1 − ${f(p.p)})^${p.k - 1} × ${f(p.p)}`, `= <b>${f((1 - p.p) ** (p.k - 1) * p.p, 4)}</b>`, `average wait = 1 ÷ ${f(p.p)} = ${f(1 / p.p)} tries`],
    q: (p) => `Each call connects with probability ${f(p.p)}. What is the chance the first successful call is attempt ${p.k}?`, tol: 0.01, abs: 0.0005, pr: ['If p = 0.25, the average number of tries until success is…', ['2', '4', '25'], 1, '1/p.'],
    w: 'P = (1 − p)^(k−1) p.', why: 'Network retries, sales calls and quality testing.',
    u: [U('Networks', 'Devices retry sending data until it gets through.'), U('Sales', 'Calls until the first sale.'), U('Games', 'Rolls until the first six.')],
    ex: [['Phone', 'Network retries', 'p = 0.2, success on try 3.', { p: 0.2, k: 3 }], ['Game', 'First six', 'p = 0.17, on roll 4.', { p: 0.17, k: 4 }], ['Market', 'Sales calls', 'p = 0.1, first sale on call 5.', { p: 0.1, k: 5 }, 'market']] });

  F({ id: 'centroid', s: 'computing', t: 'AI · Clustering', y: 'S5', title: 'Centroid of a cluster (k-means)', sc: 'farm',
    f: 'centroid = (average of x, average of y)', sum: 'k-means clustering groups data by repeatedly moving each centre to the average of its points.',
    p: [['x1', 'Point 1 x', -10, 10, 0.5, 1, ''], ['y1', 'Point 1 y', -10, 10, 0.5, 2, ''], ['x2', 'Point 2 x', -10, 10, 0.5, 3, ''], ['y2', 'Point 2 y', -10, 10, 0.5, 4, ''], ['x3', 'Point 3 x', -10, 10, 0.5, 5, ''], ['y3', 'Point 3 y', -10, 10, 0.5, 0, '']],
    o: (p) => [['Centroid x', (p.x1 + p.x2 + p.x3) / 3, ''], ['Centroid y', (p.y1 + p.y2 + p.y3) / 3, '']], st: (p) => [`x = (${f(p.x1)} + ${f(p.x2)} + ${f(p.x3)}) ÷ 3 = <b>${f((p.x1 + p.x2 + p.x3) / 3)}</b>`, `y = (${f(p.y1)} + ${f(p.y2)} + ${f(p.y3)}) ÷ 3 = ${f((p.y1 + p.y2 + p.y3) / 3)}`],
    q: (p) => `A cluster has points (${f(p.x1)}, ${f(p.y1)}), (${f(p.x2)}, ${f(p.y2)}) and (${f(p.x3)}, ${f(p.y3)}). What is the x-coordinate of its centroid?`, tol: 0.01, abs: 0.01, pr: ['k-means moves each centre to…', ['the average of its points', 'the furthest point', 'the origin'], 0, 'The mean position.'],
    w: 'Centroid = average position.', why: 'Grouping customers, crops or images automatically.',
    u: [U('Customer groups', 'Shops cluster customers by buying habits.'), U('Agriculture', 'Satellite data clusters fields by crop type.'), U('Facility planning', 'Clinics placed at cluster centres of villages.')],
    ex: [['Farm', 'Field cluster', 'Points (1, 2), (3, 4), (5, 0).', { x1: 1, y1: 2, x2: 3, y2: 4, x3: 5, y3: 0 }], ['Village', 'Where to build a clinic', 'Villages at (0, 0), (6, 0), (3, 6).', { x1: 0, y1: 0, x2: 6, y2: 0, x3: 3, y3: 6 }, 'clinic'], ['Market', 'Customer group', 'Customers at (2, 8), (4, 9), (3, 7).', { x1: 2, y1: 8, x2: 4, y2: 9, x3: 3, y3: 7 }, 'market']] });

  F({ id: 'queue-wait', s: 'computing', t: 'Computing · Queues', y: 'S5', title: 'Waiting time in a queue', sc: 'clinic',
    f: 'utilisation ρ = λ ÷ μ ; average time in system W = 1 ÷ (μ − λ)', sum: 'If people arrive at rate λ and are served at rate μ, queues grow sharply as the server gets busy.',
    p: [['l', 'Arrivals per hour', 1, 100, 1, 8, ''], ['mu', 'Served per hour', 2, 120, 1, 10, '']], ok: (p) => p.l < p.mu,
    o: (p) => [['Average time in system', 60 / (p.mu - p.l), 'min'], ['Utilisation', (100 * p.l) / p.mu, '%']], st: (p) => [`ρ = ${p.l} ÷ ${p.mu} = ${f(p.l / p.mu, 3)}`, `W = 1 ÷ (${p.mu} − ${p.l}) h = <b>${f(60 / (p.mu - p.l))} min</b>`],
    q: (p) => `Patients arrive at ${p.l} per hour and a nurse serves ${p.mu} per hour. What is the average time a patient spends (minutes)?`, tol: 0.01, pr: ['A server busy 95 % of the time has queues that are…', ['short', 'very long', 'zero'], 1, 'W explodes as λ → μ.'],
    w: 'W = 1/(μ − λ).', why: 'Planning staff at clinics, banks and call centres.',
    u: [U('Clinics', 'Adding one nurse can cut waiting time dramatically.'), U('Mobile money agents', 'Busy agents create long queues at month end.'), U('Internet routers', 'Packets queue the same way.')],
    ex: [['Clinic', 'Nurse station', '8 arrive per hour; 10 served per hour.', { l: 8, mu: 10 }], ['Bank', 'Teller', '20 per hour; 30 served per hour.', { l: 20, mu: 30 }, 'market'], ['Clinic', 'Very busy', '9 per hour; 10 served per hour.', { l: 9, mu: 10 }]] });

  F({ id: 'network-rtt', s: 'computing', t: 'Computing · Networks', y: 'S5', title: 'Network round-trip time', sc: 'power',
    f: 'RTT = 2 × distance ÷ signal speed + processing delay', sum: 'Data takes time to travel. In fibre, light moves about 200 000 km/s, so distant servers add delay.',
    p: [['d', 'Distance to server', 1, 20000, 10, 6000, 'km'], ['v', 'Signal speed', 100000, 300000, 10000, 200000, 'km/s'], ['pr', 'Processing delay', 0, 200, 1, 20, 'ms']],
    o: (p) => [['Round-trip time', ((2 * p.d) / p.v) * 1000 + p.pr, 'ms']], st: (p) => [`travel = 2 × ${p.d} ÷ ${p.v} = ${f(((2 * p.d) / p.v) * 1000)} ms`, `RTT = ${f(((2 * p.d) / p.v) * 1000)} + ${p.pr} = <b>${f(((2 * p.d) / p.v) * 1000 + p.pr)} ms</b>`],
    q: (p) => `A server is ${p.d} km away over fibre (${p.v} km/s) with ${p.pr} ms of processing. What is the round-trip time?`, tol: 0.01, pr: ['A server in Kigali instead of Europe makes pages load…', ['faster', 'slower', 'the same'], 0, 'Less distance.'],
    w: 'RTT = 2d/v + processing.', why: 'Local data centres make apps faster.',
    u: [U('Data centres', 'Hosting content locally cuts delay for users.'), U('Video calls', 'High RTT causes lag in conversations.'), U('Gaming', 'Players want low “ping”.')],
    ex: [['Office', 'Server in Europe', '6 000 km, fibre, 20 ms processing.', { d: 6000, v: 200000, pr: 20 }, 'room'], ['Kigali', 'Local server', '20 km, fibre, 5 ms.', { d: 20, v: 200000, pr: 5 }], ['Space', 'Long radio link', '20 000 km by radio (300 000 km/s), 30 ms.', { d: 20000, v: 300000, pr: 30 }]] });

  F({ id: 'matrix-inverse', s: 'computing', t: 'Mathematics · Matrices', y: 'S5', title: 'Inverse of a 2×2 matrix (top-left entry)', sc: 'room',
    f: 'A⁻¹ = (1 ÷ det) [d −b; −c a]', sum: 'The inverse undoes a matrix. It exists only if the determinant is not zero.',
    p: [['a', 'a', -10, 10, 1, 4, ''], ['b', 'b', -10, 10, 1, 7, ''], ['c', 'c', -10, 10, 1, 2, ''], ['d', 'd', -10, 10, 1, 6, '']], ok: (p) => p.a * p.d - p.b * p.c !== 0,
    o: (p) => [['Top-left of inverse', p.d / (p.a * p.d - p.b * p.c), ''], ['Determinant', p.a * p.d - p.b * p.c, '']], st: (p) => [`det = ${p.a} × ${p.d} − ${p.b} × ${p.c} = ${p.a * p.d - p.b * p.c}`, `top-left = d ÷ det = ${p.d} ÷ ${p.a * p.d - p.b * p.c} = <b>${f(p.d / (p.a * p.d - p.b * p.c), 4)}</b>`],
    q: (p) => `Find the top-left entry of the inverse of [[${p.a}, ${p.b}], [${p.c}, ${p.d}]].`, tol: 0.01, abs: 0.001, pr: ['A matrix with determinant 0…', ['has no inverse', 'is its own inverse', 'has two inverses'], 0, 'Division by zero.'],
    w: 'Swap a and d, negate b and c, divide by det.', why: 'Solving simultaneous equations and undoing transformations.',
    u: [U('Solving equations', 'X = A⁻¹B solves systems of equations.'), U('Cryptography', 'The Hill cipher uses matrix inverses to decode.'), U('Graphics', 'Undoing a camera transform.')],
    ex: [['School', 'Equation system', '[[4, 7], [2, 6]].', { a: 4, b: 7, c: 2, d: 6 }], ['Security', 'Hill cipher key', '[[3, 3], [2, 5]].', { a: 3, b: 3, c: 2, d: 5 }, 'phone'], ['Graphics', 'Scale matrix', '[[2, 0], [0, 4]].', { a: 2, b: 0, c: 0, d: 4 }]] });

  F({ id: 'bisection-steps', s: 'computing', t: 'Computing · Numerical methods', y: 'S5', title: 'Steps needed for the bisection method', sc: 'room',
    f: 'n ≥ log₂((b − a) ÷ tolerance)', sum: 'Bisection halves the interval containing a root each step. The number of steps depends on the accuracy needed.',
    p: [['w', 'Starting interval width', 0.1, 100, 0.1, 1, ''], ['t', 'Tolerance (10^x)', -10, -1, 1, -6, '', (q) => '10^' + q]],
    o: (p) => [['Steps needed', Math.ceil(Math.log2(p.w / 10 ** p.t)), '']], st: (p) => [`log₂(${f(p.w)} ÷ 10^${p.t}) = ${f(Math.log2(p.w / 10 ** p.t), 4)}`, `→ <b>${Math.ceil(Math.log2(p.w / 10 ** p.t))} steps</b>`],
    q: (p) => `Bisection starts with an interval of width ${f(p.w)}. How many steps to reach an accuracy of 10^${p.t}?`, abs: 0.1, pr: ['Each bisection step makes the interval…', ['half as wide', 'a tenth', 'twice as wide'], 0, 'Halving.'],
    w: 'Steps = ⌈log₂(width ÷ tolerance)⌉.', why: 'Computers find roots reliably this way.',
    u: [U('Calculators', 'Root-finding routines use bisection as a safe fallback.'), U('Engineering', 'Solving equations without formulas.'), U('Search', 'Binary search is the same halving idea.')],
    ex: [['Computer', 'Six decimal places', 'Width 1, tolerance 10⁻⁶.', { w: 1, t: -6 }], ['Computer', 'Rough answer', 'Width 10, tolerance 10⁻².', { w: 10, t: -2 }], ['Lab', 'High precision', 'Width 2, tolerance 10⁻¹⁰.', { w: 2, t: -10 }, 'lab']] });

  F({ id: 'binomial-variance', s: 'computing', t: 'Statistics · Binomial', y: 'S5', title: 'Mean and spread of a binomial count', sc: 'farm',
    f: 'mean = n p ; standard deviation = √(n p (1 − p))', sum: 'The number of successes in n tries varies around np. The standard deviation shows how much.',
    p: [['n', 'Number of trials', 1, 10000, 1, 200, ''], ['p', 'Probability of success', 0.01, 0.99, 0.01, 0.8, '']],
    o: (p) => [['Standard deviation', Math.sqrt(p.n * p.p * (1 - p.p)), ''], ['Mean', p.n * p.p, '']], st: (p) => [`mean = ${p.n} × ${f(p.p)} = ${f(p.n * p.p)}`, `SD = √(${p.n} × ${f(p.p)} × ${f(1 - p.p)}) = <b>${f(Math.sqrt(p.n * p.p * (1 - p.p)), 4)}</b>`],
    q: (p) => `${p.n} seeds are planted, each germinating with probability ${f(p.p)}. What is the standard deviation of the number that germinate?`, tol: 0.01, pr: ['The spread is largest when p is…', ['0.5', '0.1', '0.99'], 0, 'p(1 − p) is max at 0.5.'],
    w: 'SD = √(np(1 − p)).', why: 'Planning for variation in germination, attendance or defects.',
    u: [U('Farming', 'Expect germination to vary by about ±SD around the mean.'), U('Quality control', 'Defect counts outside 3 SD signal a problem.'), U('Elections', 'Vote counts in samples vary by this amount.')],
    ex: [['Farm', 'Seeds', '200 seeds, p = 0.8.', { n: 200, p: 0.8 }], ['Factory', 'Defects', '1 000 items, p = 0.02.', { n: 1000, p: 0.02 }, 'factory'], ['School', 'Attendance', '50 pupils, p = 0.9.', { n: 50, p: 0.9 }, 'school']] });

  F({ id: 'normal-cdf', s: 'computing', t: 'Statistics · Normal distribution', y: 'S5', title: 'Probability below a value (normal distribution)', sc: 'school',
    f: 'P(X < x) = Φ((x − μ) ÷ σ)', sum: 'For bell-shaped data, the z-score tells the proportion of values below a point.',
    p: [['mu', 'Mean', 0, 500, 0.5, 60, ''], ['s', 'Standard deviation', 0.5, 100, 0.5, 10, ''], ['x', 'Value', 0, 600, 0.5, 75, '']],
    o: (p) => [['Proportion below', PHI((p.x - p.mu) / p.s), ''], ['z-score', (p.x - p.mu) / p.s, '']], st: (p) => [`z = (${f(p.x)} − ${f(p.mu)}) ÷ ${f(p.s)} = ${f((p.x - p.mu) / p.s, 4)}`, `P = Φ(z) = <b>${f(PHI((p.x - p.mu) / p.s), 4)}</b>`],
    q: (p) => `Marks are normal with mean ${f(p.mu)} and SD ${f(p.s)}. What proportion score below ${f(p.x)}?`, tol: 0.01, abs: 0.002, pr: ['About what proportion lies within 1 SD of the mean?', ['50 %', '68 %', '95 %'], 1, 'The 68–95–99.7 rule.'],
    w: 'P = Φ(z), z = (x − μ)/σ.', why: 'Grading, growth charts and quality limits.',
    u: [U('Exam grading', 'Grade boundaries can be set from the distribution.'), U('Growth charts', 'Child heights are compared with normal curves.'), U('Manufacturing', 'Parts outside tolerance are predicted.')],
    ex: [['School', 'Exam marks', 'Mean 60, SD 10, below 75.', { mu: 60, s: 10, x: 75 }], ['Clinic', 'Heights', 'Mean 150 cm, SD 7 cm, below 140.', { mu: 150, s: 7, x: 140 }, 'clinic'], ['Factory', 'Bag weights', 'Mean 50 kg, SD 0.5 kg, below 49.', { mu: 50, s: 0.5, x: 49 }, 'factory']] });

  F({ id: 'simpson-rule', s: 'computing', t: 'Computing · Numerical methods', y: 'S5', title: 'Simpson’s rule', sc: 'lab',
    f: 'area ≈ h/3 [y₀ + 4y₁ + 2y₂ + 4y₃ + … + yₙ]; here y = x³ from 0 to b', sum: 'Simpson’s rule fits curves through the points and is much more accurate than the trapezium rule.',
    p: [['b', 'Upper limit', 1, 5, 0.5, 2, ''], ['n', 'Strips (even)', 2, 20, 2, 4, '']],
    o: (p) => { const h = p.b / p.n; let s = 0; for (let i = 0; i <= p.n; i++) { const y = (i * h) ** 3; s += i === 0 || i === p.n ? y : i % 2 ? 4 * y : 2 * y; } return [['Simpson estimate', (h / 3) * s, ''], ['Exact (b⁴/4)', p.b ** 4 / 4, '']]; },
    st: (p) => { const h = p.b / p.n; let s = 0; for (let i = 0; i <= p.n; i++) { const y = (i * h) ** 3; s += i === 0 || i === p.n ? y : i % 2 ? 4 * y : 2 * y; } return [`h = ${f(h, 4)}`, `area ≈ ${f(h / 3, 4)} × ${f(s, 5)} = <b>${f((h / 3) * s, 5)}</b>`, `exact = ${f(p.b ** 4 / 4, 5)}`]; },
    q: (p) => `Use Simpson’s rule with ${p.n} strips to estimate the area under y = x³ from 0 to ${f(p.b)}.`, tol: 0.01, pr: ['For cubic curves Simpson’s rule is…', ['exact', 'very rough', 'impossible'], 0, 'It integrates cubics exactly.'],
    w: 'h/3 × (ends + 4 × odds + 2 × evens).', why: 'Accurate areas, volumes and totals from data.',
    u: [U('Ship design', 'Naval architects compute hull volumes with Simpson’s rule.'), U('Surveying', 'Land areas from offset measurements.'), U('Engineering', 'Work done from force readings.')],
    ex: [['Lab', 'Area under x³', '0 to 2, 4 strips.', { b: 2, n: 4 }], ['Lab', 'Larger range', '0 to 4, 8 strips.', { b: 4, n: 8 }], ['Lab', 'Few strips', '0 to 3, 2 strips.', { b: 3, n: 2 }]] });

  F({ id: 'residual', s: 'computing', t: 'AI · Regression', y: 'S5', title: 'Prediction and residual', sc: 'farm',
    f: 'ŷ = m x + c ; residual = y − ŷ', sum: 'A regression line predicts values. The residual is how far a real value is from the prediction.',
    p: [['m', 'Slope', -10, 10, 0.1, 0.8, ''], ['c', 'Intercept', -50, 50, 0.5, 1, ''], ['x', 'x', 0, 100, 0.5, 5, ''], ['y', 'Actual y', -100, 200, 0.5, 6, '']],
    o: (p) => [['Residual', p.y - (p.m * p.x + p.c), ''], ['Prediction', p.m * p.x + p.c, '']], st: (p) => [`ŷ = ${f(p.m)} × ${f(p.x)} + ${f(p.c)} = ${f(p.m * p.x + p.c)}`, `residual = ${f(p.y)} − ${f(p.m * p.x + p.c)} = <b>${f(p.y - (p.m * p.x + p.c))}</b>`],
    q: (p) => `A model predicts ŷ = ${f(p.m)}x + ${f(p.c)}. At x = ${f(p.x)} the real value is ${f(p.y)}. What is the residual?`, abs: 0.01, pr: ['A positive residual means the real value is…', ['above the line', 'below the line', 'on the line'], 0, 'y > ŷ.'],
    w: 'Residual = actual − predicted.', why: 'Checking how well AI and statistical models fit.',
    u: [U('Crop prediction', 'Fields with big residuals may have pests or extra fertiliser.'), U('House prices', 'Residuals show bargains or overpriced homes.'), U('Model checking', 'Patterns in residuals reveal a poor model.')],
    ex: [['Farm', 'Yield vs rainfall', 'ŷ = 0.8x + 1; x = 5, actual 6.', { m: 0.8, c: 1, x: 5, y: 6 }], ['Market', 'Price vs size', 'ŷ = 2x + 10; x = 20, actual 45.', { m: 2, c: 10, x: 20, y: 45 }], ['School', 'Score vs study hours', 'ŷ = 5x + 40; x = 6, actual 65.', { m: 5, c: 40, x: 6, y: 65 }, 'school']] });

  F({ id: 'weight-update', s: 'computing', t: 'AI · Training', y: 'S5', title: 'One step of learning (weight update)', sc: 'room',
    f: 'new weight = weight − learning rate × gradient', sum: 'AI learns by nudging each weight a little in the direction that reduces the error.',
    p: [['w', 'Current weight', -10, 10, 0.01, 2, ''], ['eta', 'Learning rate', 0.001, 1, 0.001, 0.1, ''], ['g', 'Gradient of the error', -20, 20, 0.1, 4, '']],
    o: (p) => [['New weight', p.w - p.eta * p.g, '']], st: (p) => [`${f(p.w)} − ${f(p.eta, 4)} × ${f(p.g)} = <b>${f(p.w - p.eta * p.g, 4)}</b>`],
    q: (p) => `A weight is ${f(p.w)}, the gradient is ${f(p.g)} and the learning rate is ${f(p.eta, 4)}. What is the new weight?`, abs: 0.001, pr: ['A learning rate that is too large can…', ['make training jump around and fail', 'make training perfect', 'do nothing'], 0, 'Overshooting.'],
    w: 'w ← w − η × gradient.', why: 'This one step, repeated billions of times, trains modern AI.',
    u: [U('Neural networks', 'Every weight is updated this way during training.'), U('Recommendations', 'Models update from new user data.'), U('Robotics', 'Robots learn controls by gradient steps.')],
    ex: [['AI lab', 'Simple step', 'w = 2, gradient 4, rate 0.1.', { w: 2, eta: 0.1, g: 4 }], ['Phone', 'Small rate', 'w = 0.5, gradient −2, rate 0.01.', { w: 0.5, eta: 0.01, g: -2 }, 'phone'], ['AI lab', 'Big rate', 'w = 1, gradient 3, rate 0.9.', { w: 1, eta: 0.9, g: 3 }]] });

  F({ id: 'fibonacci', s: 'computing', t: 'Mathematics · Sequences', y: 'S5', title: 'Fibonacci numbers and the golden ratio', sc: 'farm',
    f: 'Fₙ ≈ φⁿ ÷ √5, φ = (1 + √5) ÷ 2 ≈ 1.618', sum: 'Each Fibonacci number is the sum of the two before. Binet’s formula finds any term directly.',
    p: [['n', 'Term number', 1, 70, 1, 12, '']],
    o: (p) => [['Fₙ', Math.round(((1 + Math.sqrt(5)) / 2) ** p.n / Math.sqrt(5)), '']], st: (p) => [`φ^${p.n} ÷ √5 = ${f(((1 + Math.sqrt(5)) / 2) ** p.n / Math.sqrt(5), 6)}`, `rounded: <b>${Math.round(((1 + Math.sqrt(5)) / 2) ** p.n / Math.sqrt(5))}</b>`],
    q: (p) => `What is the ${p.n}th Fibonacci number (F₁ = 1, F₂ = 1)?`, ok: (p) => p.n <= 40, tol: 0.0001, abs: 0.1, pr: ['1, 1, 2, 3, 5, 8, … the next is', ['11', '13', '12'], 1, '5 + 8.'],
    w: 'Fₙ = Fₙ₋₁ + Fₙ₋₂.', why: 'Patterns in nature, art and algorithms.',
    u: [U('Plants', 'Sunflower seeds and pine cones show Fibonacci spirals.'), U('Algorithms', 'Fibonacci appears in efficient search and data structures.'), U('Art and design', 'The golden ratio is used in design.')],
    ex: [['Farm', 'Sunflower spirals', 'Term 12.', { n: 12 }], ['Nature', 'Rabbit puzzle', 'Fibonacci’s rabbits after 10 months.', { n: 10 }, 'farm'], ['Computer', 'Big term', 'Term 30.', { n: 30 }, 'room']] });
})();
