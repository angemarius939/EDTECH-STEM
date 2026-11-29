/* CHP: periodic table of the elements with an element mixer (part of the chemistry lab).
   Click an element to learn about it; drag it (or press "Add to mixer") into the mixing bowl,
   then press Mix to see what compound forms, what it is used for, a safer/better way and safety notes.
   Simulation only: it never replaces real lab rules. */
(function () {
  'use strict';
  const U = CHP.util, K = CHP.toon;

  /* ---------- 1. Element data: Z|symbol|name|French name|mass|category|state|uses ---------- */
  const RAW = `1|H|Hydrogen|Hydrogène|1.008|nm|g|Lightest element. Fuel for hydrogen buses and rockets; makes ammonia for fertiliser; the Sun shines by fusing it.
2|He|Helium|Hélium|4.003|ng|g|Fills balloons and airships safely (does not burn); cools MRI scanner magnets in hospitals.
3|Li|Lithium|Lithium|6.94|am|s|Rechargeable batteries in phones, laptops and electric motorcycles; also a medicine in tiny doses.
4|Be|Beryllium|Béryllium|9.012|ae|s|Light, stiff metal for satellites and space telescope mirrors. Mined as the gem mineral beryl (emerald, aquamarine).
5|B|Boron|Bore|10.81|md|s|Heat-proof glass for cooking and labs (borosilicate); fertiliser trace element; detergents.
6|C|Carbon|Carbone|12.011|nm|s|Basis of all life. Charcoal, graphite pencils, diamond, steel, plastics and fuels all contain carbon.
7|N|Nitrogen|Azote|14.007|nm|g|78 % of air. Makes fertilisers and proteins; liquid nitrogen freezes food and medical samples.
8|O|Oxygen|Oxygène|15.999|nm|g|21 % of air; needed for breathing and burning. Hospitals give oxygen to patients; used in steel making.
9|F|Fluorine|Fluor|18.998|hg|g|Most reactive element. As fluoride it protects teeth in toothpaste; used in non-stick pans (PTFE).
10|Ne|Neon|Néon|20.180|ng|g|Glows red-orange in advertising signs; used in some lasers.
11|Na|Sodium|Sodium|22.990|am|s|Soft metal that reacts with water. In compounds: table salt, baking soda, soap and street lights (yellow).
12|Mg|Magnesium|Magnésium|24.305|ae|s|Light alloys for bicycles and cars; burns with a bright white light; needed by plants (chlorophyll) and people.
13|Al|Aluminium|Aluminium|26.982|pm|s|Light, rust-proof metal for cooking pots, roofing, window frames, drink cans, aircraft and power cables.
14|Si|Silicon|Silicium|28.085|md|s|Computer chips and solar panels; as sand (SiO₂) it makes glass and concrete.
15|P|Phosphorus|Phosphore|30.974|nm|s|Fertilisers (the P in NPK), matches, and the phosphate in your bones, teeth and DNA.
16|S|Sulfur|Soufre|32.06|nm|s|Makes sulfuric acid (car batteries, fertilisers); vulcanises rubber for tyres; found near volcanoes.
17|Cl|Chlorine|Chlore|35.45|hg|g|Kills germs in drinking water and swimming pools; bleach; PVC water pipes. Poisonous as a gas.
18|Ar|Argon|Argon|39.948|ng|g|Fills light bulbs and protects metal during welding because it does not react.
19|K|Potassium|Potassium|39.098|am|s|Very reactive metal. In compounds it is the K in NPK fertiliser; bananas and beans are rich in it.
20|Ca|Calcium|Calcium|40.078|ae|s|Bones, teeth and milk; limestone, cement, chalk and plaster.
21|Sc|Scandium|Scandium|44.956|tm|s|Strengthens aluminium for sports equipment and aircraft parts; stadium lights.
22|Ti|Titanium|Titane|47.867|tm|s|Strong, light and rust-proof: hip replacements, dental implants, aircraft; TiO₂ is white paint and sunscreen.
23|V|Vanadium|Vanadium|50.942|tm|s|Toughens steel tools and springs; large vanadium batteries store solar energy.
24|Cr|Chromium|Chrome|51.996|tm|s|Shiny chrome plating; with nickel and iron it makes stainless steel for sinks and cutlery.
25|Mn|Manganese|Manganèse|54.938|tm|s|Essential in steel making; dry-cell batteries (MnO₂); needed by plants.
26|Fe|Iron|Fer|55.845|tm|s|Most used metal: steel for buildings, bridges, iron sheets, tools. Carries oxygen in blood (haemoglobin).
27|Co|Cobalt|Cobalt|58.933|tm|s|Lithium-ion battery cathodes, strong magnets, blue glass and pottery; part of vitamin B12.
28|Ni|Nickel|Nickel|58.693|tm|s|Stainless steel, coins, rechargeable batteries and plating.
29|Cu|Copper|Cuivre|63.546|tm|s|Best cheap conductor: electrical wires, motors, water pipes; brass and bronze alloys.
30|Zn|Zinc|Zinc|65.38|tm|s|Coats (galvanises) iron roofing sheets against rust; batteries; zinc oxide creams; brass.
31|Ga|Gallium|Gallium|69.723|pm|s|Melts in your hand. LEDs, laser diodes and fast phone chips (gallium nitride chargers).
32|Ge|Germanium|Germanium|72.630|md|s|Fibre-optic cables, infrared night-vision lenses and early transistors.
33|As|Arsenic|Arsenic|74.922|md|s|Very poisonous. Tiny amounts in semiconductors (gallium arsenide) for solar cells and electronics.
34|Se|Selenium|Sélénium|78.971|nm|s|Solar cells, photocopiers and glass colouring; trace nutrient (toxic in excess).
35|Br|Bromine|Brome|79.904|hg|l|Red-brown liquid. Flame retardants, water treatment and medicines. Toxic and corrosive.
36|Kr|Krypton|Krypton|83.798|ng|g|High-performance light bulbs, flash lamps for photography and some lasers.
37|Rb|Rubidium|Rubidium|85.468|am|s|Atomic clocks used in GPS and mobile phone networks.
38|Sr|Strontium|Strontium|87.62|ae|s|Red colour in fireworks and road flares.
39|Y|Yttrium|Yttrium|88.906|tm|s|Red colour in old TV screens, LEDs and lasers; superconductors.
40|Zr|Zirconium|Zirconium|91.224|tm|s|Nuclear reactor fuel tubes; zirconia for ceramic knives and artificial diamonds.
41|Nb|Niobium|Niobium|92.906|tm|s|Strengthens steel for pipelines and cars; superconducting magnets. Found with tantalum in coltan.
42|Mo|Molybdenum|Molybdène|95.95|tm|s|High-strength steel for tools and engines; plants need it to use nitrogen.
43|Tc|Technetium|Technétium|98|tm|s|Radioactive. Used in hospitals for medical scans (bone and heart imaging) in tiny, controlled doses.
44|Ru|Ruthenium|Ruthénium|101.07|tm|s|Hard-wearing electrical contacts and computer hard drives; catalysts.
45|Rh|Rhodium|Rhodium|102.91|tm|s|Catalytic converters that clean car exhaust; mirror coatings.
46|Pd|Palladium|Palladium|106.42|tm|s|Catalytic converters, electronics and dentistry; absorbs hydrogen.
47|Ag|Silver|Argent|107.87|tm|s|Best conductor of electricity; jewellery, mirrors, solar panels and antibacterial dressings.
48|Cd|Cadmium|Cadmium|112.41|tm|s|Toxic. Older rechargeable batteries and yellow pigments; now being replaced.
49|In|Indium|Indium|114.82|pm|s|Touch screens and flat-panel displays (indium tin oxide).
50|Sn|Tin|Étain|118.71|pm|s|Solder for electronics, tin-plated food cans, bronze. Rwanda mines tin ore (cassiterite).
51|Sb|Antimony|Antimoine|121.76|md|s|Flame retardants and hardening lead in batteries. Toxic.
52|Te|Tellurium|Tellure|127.60|md|s|Thin-film solar panels and heat-to-electricity devices.
53|I|Iodine|Iode|126.90|hg|s|Added to salt (iodised salt) to prevent goitre; antiseptic for wounds; tests for starch.
54|Xe|Xenon|Xénon|131.29|ng|g|Bright car headlights, cinema projectors and ion engines on spacecraft.
55|Cs|Caesium|Césium|132.91|am|s|Atomic clocks that define the second; reacts explosively with water.
56|Ba|Barium|Baryum|137.33|ae|s|Barium meal for X-ray pictures of the stomach; green fireworks. Soluble compounds are toxic.
57|La|Lanthanum|Lanthane|138.91|la|s|Camera and telescope lenses; batteries in hybrid cars.
58|Ce|Cerium|Cérium|140.12|la|s|Polishing glass; lighter flints; catalytic converters.
59|Pr|Praseodymium|Praséodyme|140.91|la|s|Strong magnets; yellow glass for welders’ goggles.
60|Nd|Neodymium|Néodyme|144.24|la|s|The strongest permanent magnets: in earphones, wind turbines, electric motors and hard drives.
61|Pm|Promethium|Prométhium|145|la|s|Radioactive. Used in tiny nuclear batteries and luminous paint.
62|Sm|Samarium|Samarium|150.36|la|s|Magnets for headphones and guitars; cancer treatment.
63|Eu|Europium|Europium|151.96|la|s|Red and blue glow in screens and anti-forgery marks on banknotes.
64|Gd|Gadolinium|Gadolinium|157.25|la|s|Contrast agent that makes MRI scans clearer.
65|Tb|Terbium|Terbium|158.93|la|s|Green glow in screens and energy-saving lamps.
66|Dy|Dysprosium|Dysprosium|162.50|la|s|Keeps magnets strong when hot, in electric car motors.
67|Ho|Holmium|Holmium|164.93|la|s|Medical lasers (kidney stones) and the strongest magnetic fields.
68|Er|Erbium|Erbium|167.26|la|s|Amplifies light signals in fibre-optic internet cables.
69|Tm|Thulium|Thulium|168.93|la|s|Portable X-ray machines and surgical lasers.
70|Yb|Ytterbium|Ytterbium|173.05|la|s|Ultra-precise atomic clocks and some lasers.
71|Lu|Lutetium|Lutécium|174.97|la|s|PET medical scanners and cancer treatment.
72|Hf|Hafnium|Hafnium|178.49|tm|s|Control rods in nuclear reactors; computer chips.
73|Ta|Tantalum|Tantale|180.95|tm|s|Tiny capacitors in phones and laptops; surgical implants. Comes from coltan, mined in Rwanda.
74|W|Tungsten|Tungstène|183.84|tm|s|Highest melting point of all metals: drill bits, light-bulb filaments, heavy machinery. Rwanda mines tungsten ore (wolframite).
75|Re|Rhenium|Rhénium|186.21|tm|s|Jet-engine turbine blades that survive extreme heat.
76|Os|Osmium|Osmium|190.23|tm|s|Densest element; fountain-pen tips and electrical contacts. Its oxide is very toxic.
77|Ir|Iridium|Iridium|192.22|tm|s|Spark plugs and the standard kilogram (with platinum); most corrosion-resistant metal.
78|Pt|Platinum|Platine|195.08|tm|s|Catalytic converters, jewellery, lab equipment and cancer medicines.
79|Au|Gold|Or|196.97|tm|s|Never rusts: jewellery, money reserves, connectors in phones and computers, dentistry.
80|Hg|Mercury|Mercure|200.59|tm|l|Liquid metal. Old thermometers and lamps. Very toxic; being phased out worldwide (Minamata Convention).
81|Tl|Thallium|Thallium|204.38|pm|s|Very toxic. Special glass and infrared detectors.
82|Pb|Lead|Plomb|207.2|pm|s|Car batteries and radiation shields. Toxic: banned from paint and petrol.
83|Bi|Bismuth|Bismuth|208.98|pm|s|Stomach medicines, cosmetics and lead-free solder; forms rainbow crystals.
84|Po|Polonium|Polonium|209|md|s|Highly radioactive and toxic. Used in anti-static devices in factories.
85|At|Astatine|Astate|210|hg|s|Extremely rare and radioactive; studied for cancer treatment.
86|Rn|Radon|Radon|222|ng|g|Radioactive gas from rocks; can build up in closed basements and is a health risk.
87|Fr|Francium|Francium|223|am|s|Extremely rare and radioactive; lasts only minutes. Research only.
88|Ra|Radium|Radium|226|ae|s|Radioactive. Once used in glowing watch dials, which harmed workers; now replaced.
89|Ac|Actinium|Actinium|227|ac|s|Radioactive; used in targeted cancer therapy.
90|Th|Thorium|Thorium|232.04|ac|s|Possible future nuclear fuel; heat-resistant lamp mantles in the past.
91|Pa|Protactinium|Protactinium|231.04|ac|s|Rare and radioactive; scientific research only.
92|U|Uranium|Uranium|238.03|ac|s|Fuel for nuclear power stations. Radioactive and toxic.
93|Np|Neptunium|Neptunium|237|ac|s|Made in nuclear reactors; used in neutron detectors.
94|Pu|Plutonium|Plutonium|244|ac|s|Made in reactors; powers space probes (Voyager, Mars rovers) with nuclear batteries.
95|Am|Americium|Américium|243|ac|s|Smoke detectors in homes contain a tiny, sealed amount.
96|Cm|Curium|Curium|247|ac|s|Powers instruments on space missions that analyse rocks.
97|Bk|Berkelium|Berkélium|247|ac|s|Made in tiny amounts for research into new elements.
98|Cf|Californium|Californium|251|ac|s|Neutron source to start nuclear reactors and find gold and oil underground.
99|Es|Einsteinium|Einsteinium|252|ac|s|Made in nuclear explosions and reactors; research only. Named after Albert Einstein.
100|Fm|Fermium|Fermium|257|ac|s|Research only; named after Enrico Fermi.
101|Md|Mendelevium|Mendélévium|258|ac|s|Research only; named after Dmitri Mendeleev, who created the periodic table.
102|No|Nobelium|Nobélium|259|ac|s|Research only; named after Alfred Nobel.
103|Lr|Lawrencium|Lawrencium|266|ac|s|Research only; lasts seconds.
104|Rf|Rutherfordium|Rutherfordium|267|tm|s|Made in particle accelerators; research only.
105|Db|Dubnium|Dubnium|268|tm|s|Made a few atoms at a time; research only.
106|Sg|Seaborgium|Seaborgium|269|tm|s|Research only; lasts minutes.
107|Bh|Bohrium|Bohrium|270|tm|s|Research only; named after Niels Bohr.
108|Hs|Hassium|Hassium|269|tm|s|Research only.
109|Mt|Meitnerium|Meitnérium|278|tm|s|Research only; named after Lise Meitner.
110|Ds|Darmstadtium|Darmstadtium|281|tm|s|Research only.
111|Rg|Roentgenium|Roentgenium|282|tm|s|Research only; named after Wilhelm Röntgen (X-rays).
112|Cn|Copernicium|Copernicium|285|tm|s|Research only; named after Copernicus.
113|Nh|Nihonium|Nihonium|286|pm|s|Made in Japan in 2004; research only (old name ununtrium, Uut).
114|Fl|Flerovium|Flérovium|289|pm|s|Research only.
115|Mc|Moscovium|Moscovium|290|pm|s|Research only (old name ununpentium, Uup).
116|Lv|Livermorium|Livermorium|293|pm|s|Research only.
117|Ts|Tennessine|Tennessine|294|hg|s|Research only (old name ununseptium, Uus).
118|Og|Oganesson|Oganesson|294|ng|s|Heaviest element known; a few atoms ever made (old name ununoctium, Uuo).`;

  const CAT = {
    nm: ['Non-metal', 'Non-métal', '#9ca3af'], am: ['Alkali metal', 'Métal alcalin', '#f26b21'], ae: ['Alkaline earth metal', 'Métal alcalino-terreux', '#f5a524'],
    tm: ['Transition metal', 'Métal de transition', '#6d3fa0'], pm: ['Post-transition metal', 'Métal pauvre', '#11804a'], md: ['Metalloid', 'Métalloïde', '#7bbf3f'],
    hg: ['Halogen', 'Halogène', '#1fa5de'], ng: ['Noble gas', 'Gaz noble', '#1565c0'], la: ['Lanthanide', 'Lanthanide', '#c8102e'], ac: ['Actinide', 'Actinide', '#b5408f'],
  };
  const STATE = { s: 'solid', l: 'liquid', g: 'gas' };
  const EL = RAW.split('\n').map((l) => { const [z, s, n, fr, m, c, st, u] = l.split('|'); return { z: +z, s, n, fr, m: +m, c, st, u }; });
  const BY = {}; EL.forEach((e) => (BY[e.s] = e));
  const METAL = new Set(['am', 'ae', 'tm', 'pm', 'la', 'ac']);

  // position in the 18-column table (row 1–7 main, 9–10 for lanthanides/actinides)
  function place(z) {
    if (z === 1) return [1, 1]; if (z === 2) return [1, 18];
    if (z <= 10) return [2, z <= 4 ? z - 2 : z + 8]; if (z <= 18) return [3, z <= 12 ? z - 10 : z];
    if (z <= 36) return [4, z - 18]; if (z <= 54) return [5, z - 36];
    if (z <= 56) return [6, z - 54]; if (z <= 71) return [9, z - 54]; if (z <= 86) return [6, z - 68];
    if (z <= 88) return [7, z - 86]; if (z <= 103) return [10, z - 86]; return [7, z - 100];
  }
  const groupOf = (z) => { const [r, c] = place(z); return r >= 9 ? '3 (f-block)' : String(c); };
  const periodOf = (z) => { const [r] = place(z); return r === 9 ? 6 : r === 10 ? 7 : r; };
  function shells(z) { const c = []; let left = z; [2, 8, 8, 2].forEach((cap) => { if (left > 0) { c.push(Math.min(cap, left)); left -= cap; } }); return c; }

  /* ---------- 2. Hazards of single elements (0 safe · 1 caution · 2 danger) ---------- */
  const RAD = (e) => e.z >= 84 || e.s === 'Tc' || e.s === 'Pm';
  const HAZ = {
    Li: [2, 'reacts with water and can catch fire'], Na: [2, 'reacts violently with water'], K: [2, 'reacts violently with water and catches fire'], Rb: [2, 'explodes in water'], Cs: [2, 'explodes in water'],
    F: [2, 'extremely reactive, poisonous gas'], Cl: [2, 'poisonous gas'], Br: [2, 'toxic, corrosive liquid'], P: [2, 'white phosphorus catches fire in air'], H: [1, 'flammable gas'], O: [1, 'makes fires burn fiercely'],
    Hg: [2, 'toxic metal: vapour damages brain and kidneys'], Pb: [2, 'toxic metal, especially for children'], Cd: [2, 'toxic metal'], Tl: [2, 'very poisonous'], As: [2, 'very poisonous'], Be: [2, 'dust is toxic to lungs'], Os: [2, 'its oxide is very toxic'],
    Ba: [1, 'soluble compounds are toxic'], Se: [1, 'toxic in larger amounts'], Sb: [1, 'toxic'], Ni: [1, 'can cause skin allergy'], Cr: [1, 'some compounds (chromium-6) cause cancer'], Co: [1, 'dust is harmful'], Mg: [1, 'burns with a blinding flame'], I: [1, 'irritates skin and eyes'], Sr: [0, ''],
  };
  function elHaz(e) { if (RAD(e)) return [2, 'radioactive: only licensed laboratories may handle it']; return HAZ[e.s] || [0, '']; }

  /* ---------- 3. Known mixes ---------- */
  // haz: 0 safe to know/see in daily life · 1 caution · 2 harmful
  const MIX = {};
  const add = (els, o) => { MIX[els.split('+').sort().join('+')] = o; };
  add('H+O', { f: 'H₂O', n: 'Water', eq: '2H₂ + O₂ → 2H₂O', see: 'A loud pop or explosion and a flash; droplets of water form.', col: '#60a5fa', haz: 2, uses: 'Drinking, cooking, farming and industry. Fuel cells combine hydrogen and oxygen to make electricity with only water as waste.', better: 'Get water from a safe, treated tap or boil it. Hydrogen and oxygen are only combined safely inside fuel cells, never mixed and lit.', life: 'Hydrogen buses and the Space Shuttle used this reaction for clean energy.' });
  add('Na+Cl', { f: 'NaCl', n: 'Sodium chloride (table salt)', eq: '2Na + Cl₂ → 2NaCl', see: 'A bright yellow flame and white smoke of salt crystals.', col: '#f8fafc', haz: 2, uses: 'Seasoning and preserving food, iodised salt against goitre, oral rehydration solution, making chlorine and soda.', better: 'Buy food-grade iodised salt. Making it from sodium and chlorine is dangerous: one is explosive with water, the other is a poison gas.', life: 'Two dangerous elements make a safe, everyday food. This shows compounds behave very differently from their elements.' });
  add('H+Cl', { f: 'HCl', n: 'Hydrogen chloride → hydrochloric acid', eq: 'H₂ + Cl₂ → 2HCl', see: 'A violent reaction in light; a choking gas that fumes in moist air.', col: '#fde68a', haz: 2, uses: 'Your stomach makes dilute hydrochloric acid to digest food. Industry uses it to clean steel and make PVC.', better: 'Schools use ready-made dilute hydrochloric acid with goggles and gloves.', life: 'Stomach acid has a pH of about 1–2; antacid tablets neutralise extra acid.' });
  add('C+O', { f: 'CO₂ (CO if air is short)', n: 'Carbon dioxide / carbon monoxide', eq: 'C + O₂ → CO₂ ; 2C + O₂ → 2CO', see: 'Charcoal glows red and gives off an invisible gas.', col: '#e5e7eb', haz: 2, uses: 'CO₂: fizzy drinks, fire extinguishers, plants use it for photosynthesis.', better: 'Cook with charcoal or firewood only in a well-ventilated space, or use improved cookstoves, LPG or biogas. Never bring a burning charcoal stove into a closed room.', life: 'Carbon monoxide has no smell and kills people who sleep near charcoal stoves in closed rooms. Extra CO₂ in the air warms the climate.' });
  add('H+N', { f: 'NH₃', n: 'Ammonia', eq: 'N₂ + 3H₂ ⇌ 2NH₃', see: 'Needs high pressure, heat and an iron catalyst; a gas with a sharp smell forms.', col: '#dbeafe', haz: 1, uses: 'Making fertilisers (urea, ammonium nitrate) that grow about half of the world’s food; cleaning products.', better: 'Farmers buy ready-made fertiliser and follow the dose on the bag; too much harms soil and water.', life: 'The Haber process (1909) made it possible to feed billions of people.' });
  add('C+H', { f: 'CH₄', n: 'Methane', eq: 'C + 2H₂ → CH₄', see: 'A colourless gas that burns with a blue flame.', col: '#bae6fd', haz: 1, uses: 'Cooking gas (biogas from cow dung), electricity from Lake Kivu methane, making hydrogen and fertiliser.', better: 'Biogas digesters at home make methane safely from manure, saving firewood. Keep gas lines checked for leaks.', life: 'Lake Kivu holds huge amounts of dissolved methane, which Rwanda extracts to generate electricity.' });
  add('Fe+O', { f: 'Fe₂O₃', n: 'Iron(III) oxide (rust)', eq: '4Fe + 3O₂ → 2Fe₂O₃ (with water)', see: 'Slowly, iron turns orange-brown and flaky.', col: '#b45309', haz: 0, uses: 'Iron ore that steel is made from; red pigment in paint and bricks.', better: 'Protect iron: paint it, oil it, or use galvanised (zinc-coated) iron sheets so it does not rust.', life: 'Rust weakens bridges, roofs and cars, costing countries billions every year.' });
  add('Fe+S', { f: 'FeS', n: 'Iron(II) sulfide', eq: 'Fe + S → FeS', see: 'When heated, the mixture glows red and becomes a black solid that a magnet no longer picks out.', col: '#1f2937', haz: 1, uses: 'Classroom example of a mixture becoming a compound; found in nature as the mineral pyrrhotite.', better: 'Do the classic iron–sulfur experiment only in a school lab with a fume cupboard: heating can release choking sulfur dioxide.', life: 'Shows that a compound has new properties: iron is magnetic, iron sulfide is not.' });
  add('Mg+O', { f: 'MgO', n: 'Magnesium oxide', eq: '2Mg + O₂ → 2MgO', see: 'A blinding white flame and white powder ash.', col: '#f8fafc', haz: 1, uses: 'Antacid (milk of magnesia), heat-proof bricks in furnaces, magnesium supplements.', better: 'Burn magnesium only with a teacher; do not look straight at the flame.', life: 'Early photographers used burning magnesium as a camera flash.' });
  add('Ca+O', { f: 'CaO', n: 'Calcium oxide (quicklime)', eq: '2Ca + O₂ → 2CaO', see: 'White solid; it gets very hot when water is added.', col: '#f5f5f4', haz: 1, uses: 'Making cement and mortar, treating acidic soils, whitewash, sugar refining.', better: 'Use agricultural lime (calcium carbonate) on acidic soils: it is safer to handle than quicklime.', life: 'Many soils in Rwanda’s high-rainfall areas are acidic; liming helps crops like beans and maize grow.' });
  add('C+Ca+O', { f: 'CaCO₃', n: 'Calcium carbonate (limestone, chalk)', eq: 'CaO + CO₂ → CaCO₃', see: 'A white solid.', col: '#f5f5f4', haz: 0, uses: 'Chalk for blackboards, cement, agricultural lime, toothpaste, eggshells and seashells.', better: 'It is mined as limestone; safe to handle.', life: 'Cement made from limestone builds most houses, schools and roads.' });
  add('H+Na+O', { f: 'NaOH', n: 'Sodium hydroxide (caustic soda)', eq: '2Na + 2H₂O → 2NaOH + H₂', see: 'Sodium fizzes, melts into a ball and may burst into flame on water.', col: '#e0f2fe', haz: 2, uses: 'Making soap and paper, drain cleaners, aluminium production.', better: 'Soap makers buy caustic soda flakes and use goggles, gloves and good ventilation. Never drop sodium metal in water.', life: 'Caustic soda burns skin and eyes; store it locked away from children.' });
  add('O+S', { f: 'SO₂', n: 'Sulfur dioxide', eq: 'S + O₂ → SO₂', see: 'Sulfur burns with a blue flame and gives off a choking gas.', col: '#fef9c3', haz: 2, uses: 'Making sulfuric acid; preserving dried fruit and wine (tiny amounts).', better: 'Industries use scrubbers to remove SO₂ from smoke.', life: 'SO₂ from burning coal and volcanoes causes acid rain and breathing problems.' });
  add('N+O', { f: 'NO₂', n: 'Nitrogen dioxide', eq: 'N₂ + 2O₂ → 2NO₂', see: 'Needs a spark or great heat; forms a brown, choking gas.', col: '#c2410c', haz: 2, uses: 'Making nitric acid for fertilisers. Lightning makes small amounts that wash into soil as nitrate.', better: 'Keep engines well serviced; catalytic converters turn NO₂ back into nitrogen.', life: 'Car and motorcycle exhaust in busy cities produces NO₂ and smog.' });
  add('Cu+O', { f: 'CuO', n: 'Copper(II) oxide', eq: '2Cu + O₂ → 2CuO', see: 'Shiny copper turns black when heated.', col: '#1f2937', haz: 0, uses: 'Pigments for ceramics, making other copper compounds.', better: 'Old copper roofs turn green (patina) slowly; that protects them.', life: 'The Statue of Liberty is green because its copper skin reacted with air.' });
  add('Cu+O+S', { f: 'CuSO₄', n: 'Copper(II) sulfate', eq: 'CuO + H₂SO₄ → CuSO₄ + H₂O', see: 'Beautiful blue crystals.', col: '#2563eb', haz: 1, uses: 'Bordeaux mixture fungicide for potatoes, coffee and vines; school crystal growing.', better: 'Farmers use measured fungicide doses with protective clothing; it is toxic to fish.', life: 'Used against potato blight, which once caused the Irish famine.' });
  add('Ag+Cl', { f: 'AgCl', n: 'Silver chloride', eq: '2Ag + Cl₂ → 2AgCl', see: 'A white solid that darkens in sunlight.', col: '#e5e7eb', haz: 1, uses: 'Old photographic film, light-sensitive glasses, reference electrodes.', better: 'Schools make it by mixing silver nitrate and salt solutions as a test for chloride.', life: 'Photography for over 100 years relied on silver salts darkening in light.' });
  add('K+N+O', { f: 'KNO₃', n: 'Potassium nitrate (saltpetre)', eq: 'K⁺ + NO₃⁻ → KNO₃', see: 'White crystals.', col: '#f8fafc', haz: 1, uses: 'Fertiliser that gives both potassium and nitrogen; food preservation.', better: 'Store fertilisers dry and away from fuels and flames: nitrates make fires burn fiercely.', life: 'Nitrate fertilisers increase yields, but too much runs into lakes and causes algae blooms.' });
  add('O+Si', { f: 'SiO₂', n: 'Silicon dioxide (sand, quartz)', eq: 'Si + O₂ → SiO₂', see: 'Hard, glassy crystals.', col: '#fde68a', haz: 0, uses: 'Glass, concrete, sandpaper, filters for clean water, and pure silicon for chips.', better: 'Wear a mask when cutting stone: fine silica dust damages lungs.', life: 'Glass for windows and bottles is mostly melted sand.' });
  add('Al+O', { f: 'Al₂O₃', n: 'Aluminium oxide', eq: '4Al + 3O₂ → 2Al₂O₃', see: 'A thin, invisible layer forms on aluminium at once.', col: '#e5e7eb', haz: 0, uses: 'Protects aluminium pots from corrosion; sandpaper and grinding wheels; rubies and sapphires are coloured Al₂O₃.', better: 'The oxide layer is why aluminium roofs and pots last for years.', life: 'Aluminium is made from bauxite ore (Al₂O₃) using huge amounts of electricity.' });
  add('O+Zn', { f: 'ZnO', n: 'Zinc oxide', eq: '2Zn + O₂ → 2ZnO', see: 'White powder (yellow while hot).', col: '#f8fafc', haz: 0, uses: 'Sunscreen, baby nappy cream, rubber tyres, ointments.', better: 'Buy zinc oxide creams ready-made from a pharmacy.', life: 'Zinc coating on iron sheets slowly forms zinc oxide and protects the iron below.' });
  add('O+Ti', { f: 'TiO₂', n: 'Titanium dioxide', eq: 'Ti + O₂ → TiO₂', see: 'A brilliant white powder.', col: '#ffffff', haz: 0, uses: 'White paint, paper, toothpaste, sunscreen; self-cleaning glass.', better: 'Use it as ready-made paint pigment.', life: 'Most white paint on houses and road markings uses TiO₂.' });
  add('F+Na', { f: 'NaF', n: 'Sodium fluoride', eq: '2Na + F₂ → 2NaF', see: 'A violent reaction forming a white solid.', col: '#f8fafc', haz: 2, uses: 'Fluoride in toothpaste and some water supplies protects teeth from decay.', better: 'Use fluoride toothpaste (a pea-sized amount for children) and do not swallow it.', life: 'Too much fluoride in drinking water (as in parts of the East African Rift) stains and weakens teeth and bones.' });
  add('Co+Li+O', { f: 'LiCoO₂', n: 'Lithium cobalt oxide', eq: 'Li + Co + O → LiCoO₂', see: 'A dark powder made in battery factories.', col: '#1e293b', haz: 1, uses: 'Positive electrode in lithium-ion batteries for phones and laptops.', better: 'Never puncture or overheat batteries; recycle old ones at e-waste collection points.', life: 'Every smartphone battery depends on lithium and cobalt mined around the world.' });
  add('Cu+Zn', { f: 'Cu–Zn alloy', n: 'Brass', eq: 'melt and mix (alloy, not a compound)', see: 'A golden-yellow metal.', col: '#eab308', haz: 0, uses: 'Door handles, taps, musical instruments (trumpets), bullet casings, decorations.', better: 'Brass resists rust and kills some germs on its surface.', life: 'Brass instruments are played in brass bands around the world.' });
  add('Cu+Sn', { f: 'Cu–Sn alloy', n: 'Bronze', eq: 'melt and mix (alloy)', see: 'A hard, brown-gold metal.', col: '#b45309', haz: 0, uses: 'Statues, medals, bells, ship propellers.', better: 'Bronze lasts outdoors for centuries.', life: 'The Bronze Age began when people learned to mix copper with tin; Rwanda mines tin ore today.' });
  add('C+Fe', { f: 'Fe + up to 2 % C', n: 'Steel', eq: 'melt iron with a little carbon (alloy)', see: 'A strong grey metal.', col: '#94a3b8', haz: 0, uses: 'Buildings, bridges, iron sheets, tools, cars, nails.', better: 'Galvanise or paint steel to stop rust.', life: 'Steel reinforcing bars inside concrete hold up modern buildings.' });
  add('Pb+Sn', { f: 'Sn–Pb alloy', n: 'Lead solder', eq: 'melt and mix (alloy)', see: 'A soft grey metal that melts easily.', col: '#9ca3af', haz: 2, uses: 'Joining electronic parts and pipes (in the past).', better: 'Use lead-free solder (tin with copper and silver) and solder in a ventilated room; wash hands afterwards.', life: 'Lead is toxic, so most countries now require lead-free solder in electronics.' });
  add('Au+Cu', { f: 'Au–Cu alloy', n: 'Rose gold / 18-carat gold', eq: 'melt and mix (alloy)', see: 'A pinkish gold metal, harder than pure gold.', col: '#f59e0b', haz: 0, uses: 'Jewellery and watches that are stronger than pure (24-carat) gold.', better: 'Buy from licensed dealers who check carat and source.', life: '18-carat gold is 75 % gold, the rest copper or silver.' });
  add('Cr+Fe+Ni', { f: 'Fe–Cr–Ni alloy', n: 'Stainless steel', eq: 'melt and mix (alloy)', see: 'A shiny metal that does not rust.', col: '#cbd5e1', haz: 0, uses: 'Cutlery, sinks, hospital equipment, milk tanks and food factories.', better: 'Ideal for anything that touches food or water.', life: 'Milk collection centres use stainless steel tanks because they are easy to clean and do not rust.' });
  add('C+H+N+O', { f: 'CO(NH₂)₂', n: 'Urea', eq: '2NH₃ + CO₂ → CO(NH₂)₂ + H₂O', see: 'White granules.', col: '#f8fafc', haz: 1, uses: 'The most widely used nitrogen fertiliser; also in creams and cattle feed supplements.', better: 'Apply the recommended dose and work it into moist soil so nitrogen is not lost to the air.', life: 'Urea is a key fertiliser for maize, rice and potatoes in Rwanda.' });
  add('Ca+O+P', { f: 'Ca₃(PO₄)₂', n: 'Calcium phosphate', eq: '3Ca²⁺ + 2PO₄³⁻ → Ca₃(PO₄)₂', see: 'A white solid.', col: '#f8fafc', haz: 0, uses: 'Bones and teeth are mostly calcium phosphate; phosphate fertilisers; baking powder.', better: 'Milk, beans and small fish give the calcium and phosphorus children need for strong bones.', life: 'Rock phosphate is mined to make fertilisers like DAP and NPK.' });
  add('C+H+Na+O', { f: 'NaHCO₃', n: 'Sodium hydrogencarbonate (baking soda)', eq: 'NaOH + CO₂ → NaHCO₃', see: 'A white powder that fizzes with acids.', col: '#f8fafc', haz: 0, uses: 'Baking (makes bread and mandazi rise), antacids, cleaning, fire extinguishers.', better: 'Safe in the kitchen in small amounts.', life: 'It releases CO₂ gas when heated or mixed with acid, which makes dough rise.' });
  add('Cl+Na+O', { f: 'NaOCl', n: 'Sodium hypochlorite (bleach)', eq: 'Cl₂ + 2NaOH → NaOCl + NaCl + H₂O', see: 'A pale yellow solution with a strong smell.', col: '#fef9c3', haz: 2, uses: 'Household bleach, disinfecting surfaces, making water safe to drink (a few drops per litre).', better: 'Dilute bleach as the label says. NEVER mix bleach with acids or ammonia cleaners: it releases poisonous chlorine or chloramine gas.', life: 'Diluted chlorine solutions were used for hand-washing stations during the Ebola and COVID-19 outbreaks.' });
  add('Au+Hg', { f: 'Au–Hg amalgam', n: 'Gold amalgam', eq: 'Hg dissolves gold', see: 'A silvery paste.', col: '#d1d5db', haz: 2, uses: 'Was used to collect gold in small-scale mining.', better: 'Use mercury-free gold processing (gravity concentration, shaking tables). Mercury poisons miners, rivers and fish.', life: 'The Minamata Convention, which Rwanda has joined, aims to end mercury use in gold mining.' });
  add('H+O+S', { f: 'H₂SO₄', n: 'Sulfuric acid', eq: 'SO₃ + H₂O → H₂SO₄', see: 'An oily, colourless liquid.', col: '#fef3c7', haz: 2, uses: 'Car batteries, fertilisers, cleaning metals, making many chemicals.', better: 'Only trained people handle concentrated acid. When diluting, always add acid to water, never water to acid.', life: 'Sulfuric acid is the most produced chemical in the world.' });
  add('C+H+O', { f: 'C₆H₁₂O₆', n: 'Glucose (and other sugars)', eq: '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (photosynthesis)', see: 'Plants make it using sunlight.', col: '#fef3c7', haz: 0, uses: 'Energy for every living cell; glucose drips in hospitals; fermentation to ethanol.', better: 'Get sugars from fruits, cassava, sweet potatoes and grains in a balanced diet.', life: 'All the food chains on Earth start with plants making glucose.' });
  add('Ca+F', { f: 'CaF₂', n: 'Calcium fluoride (fluorite)', eq: 'Ca + F₂ → CaF₂', see: 'Colourful crystals that glow under UV light.', col: '#c4b5fd', haz: 1, uses: 'Source of fluorine for chemicals, special camera lenses, steel making.', better: 'It is mined as the mineral fluorite.', life: 'The word "fluorescence" comes from fluorite.' });
  add('H+O+Ca', { f: 'Ca(OH)₂', n: 'Calcium hydroxide (slaked lime)', eq: 'CaO + H₂O → Ca(OH)₂', see: 'Fizzing and heat when water meets quicklime; a white paste.', col: '#f5f5f4', haz: 1, uses: 'Limewater test for CO₂, mortar and plaster, whitewash, water treatment.', better: 'Wear gloves and goggles: lime burns skin and eyes.', life: 'Whitewashed walls use slaked lime that slowly hardens to limestone.' });

  /* ---------- 4. Rules for mixes not in the list ---------- */
  const MCH = { Al: 3, Ga: 3, In: 3, Tl: 1, Sn: 2, Pb: 2, Bi: 3, Fe: 3, Cu: 2, Zn: 2, Ag: 1, Au: 3, Ni: 2, Co: 2, Mn: 2, Cr: 3, Ti: 4, Hg: 2, Cd: 2, Sc: 3, V: 3, Zr: 4, Mo: 4, W: 6, Pt: 2, Pd: 2 };
  const ANION = { O: [2, 'oxide'], S: [2, 'sulfide'], Se: [2, 'selenide'], Te: [2, 'telluride'], N: [3, 'nitride'], P: [3, 'phosphide'], F: [1, 'fluoride'], Cl: [1, 'chloride'], Br: [1, 'bromide'], I: [1, 'iodide'], At: [1, 'astatide'], H: [1, 'hydride'], C: [4, 'carbide'] };
  const ANION_USE = {
    oxide: 'Metal oxides form when metals burn or corrode in air. Many are ores that metals are extracted from, or pigments and ceramics.',
    sulfide: 'Metal sulfides are common ores in rocks (for example galena PbS and zinc blende ZnS). Roasting them releases harmful SO₂.',
    chloride: 'Metal chlorides are salts. Many dissolve in water; some are used in medicine, de-icing and making the pure metal by electrolysis.',
    fluoride: 'Fluorides are hard salts; some protect teeth, others are used in steel making.',
    bromide: 'Bromides are salts used in photography and some medicines in the past.',
    iodide: 'Iodides are salts; potassium iodide is added to salt to prevent goitre.',
    nitride: 'Nitrides are very hard materials used for cutting tools and LEDs.',
    phosphide: 'Phosphides react with water to give toxic phosphine gas; some are pesticides.',
    hydride: 'Metal hydrides store hydrogen; some react strongly with water.',
    carbide: 'Carbides are extremely hard (tungsten carbide drill bits).',
    selenide: 'Selenides are semiconductors used in solar cells.', telluride: 'Tellurides are used in thin-film solar panels.', astatide: 'Astatine compounds are radioactive research materials.',
  };
  const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI'];
  const SUB = (n) => (n === 1 ? '' : String(n).split('').map((d) => '₀₁₂₃₄₅₆₇₈₉'[d]).join(''));
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const COVALENT = { 'C+S': ['CS₂', 'Carbon disulfide', 'A toxic, flammable solvent once used to make rayon.'], 'Cl+P': ['PCl₃', 'Phosphorus trichloride', 'Used to make pesticides and plastics additives; reacts with water to give acid fumes.'], 'Cl+Si': ['SiCl₄', 'Silicon tetrachloride', 'Step in making ultra-pure silicon for chips and solar panels.'], 'Cl+C': ['CCl₄', 'Carbon tetrachloride', 'Old cleaning solvent, now banned because it damages the ozone layer and the liver.'], 'H+S': ['H₂S', 'Hydrogen sulfide', 'Rotten-egg smelling, very poisonous gas from sewers and volcanoes.'], 'F+H': ['HF', 'Hydrogen fluoride', 'Etches glass; extremely dangerous to skin.'], 'Br+H': ['HBr', 'Hydrogen bromide', 'Strong acid used in industry.'], 'H+I': ['HI', 'Hydrogen iodide', 'Strong acid used in chemical synthesis.'], 'H+P': ['PH₃', 'Phosphine', 'Very toxic gas used to fumigate stored grain (only by licensed people).'], 'N+C': ['C₂N₂ / HCN with H', 'Cyanogen', 'Highly poisonous; never handled outside industry.'], 'O+P': ['P₄O₁₀', 'Phosphorus pentoxide', 'Forms when phosphorus burns; turns into phosphoric acid used in fertilisers and soft drinks.'], 'Cl+O': ['ClO₂', 'Chlorine dioxide', 'Disinfects drinking water and bleaches paper.'], 'Si+C': ['SiC', 'Silicon carbide', 'Very hard; sandpaper, car brakes and power electronics.'], 'B+N': ['BN', 'Boron nitride', 'Heat-proof lubricant and very hard coatings.'] };

  // real-life applications for predicted ionic compounds, by type
  const ANION_LIFE = {
    oxide: 'Iron oxide is the ore used to make steel; zinc oxide is in sunscreen and baby cream; aluminium oxide protects cooking pots; titanium dioxide whitens paint.',
    sulfide: 'Sulfide ores such as galena (lead) and sphalerite (zinc) are mined and roasted to obtain metals; silver sulfide is the black tarnish on silver jewellery.',
    chloride: 'Sodium chloride seasons food; calcium chloride dries air and melts ice; potassium chloride is a fertiliser; magnesium chloride is made from sea water to produce magnesium metal.',
    fluoride: 'Sodium fluoride protects teeth in toothpaste; calcium fluoride (fluorite) is used in steel making and special lenses.',
    bromide: 'Silver bromide was the light-sensitive chemical in photographic film; potassium bromide is used in lab instruments.',
    iodide: 'Potassium iodide is added to iodised salt to prevent goitre and is given as a protective tablet in nuclear emergencies.',
    nitride: 'Gallium nitride makes bright LEDs and fast phone chargers; titanium nitride gives drill bits a hard gold coating.',
    phosphide: 'Aluminium and zinc phosphide are used by licensed fumigators to protect stored grain from pests; indium phosphide is used in fibre-optic lasers.',
    hydride: 'Metal hydrides store hydrogen for fuel cells; lithium aluminium hydride is used to make medicines.',
    carbide: 'Tungsten carbide makes drill bits and cutting tools for mining and construction; calcium carbide was used in miners’ lamps.',
    selenide: 'Cadmium and zinc selenides are used in solar cells and quantum-dot TV screens.', telluride: 'Cadmium telluride makes thin-film solar panels.', astatide: 'Research only.',
  };
  const NOBLE_METAL = new Set(['Au', 'Pt', 'Ir', 'Rh', 'Pd', 'Ru', 'Os']);
  const NITRIDE_OK = new Set(['Li', 'Mg', 'Ca', 'Sr', 'Ba', 'Al', 'Ga', 'In', 'Ti', 'Zr', 'V', 'Cr']);
  const HYDRIDE_OK = new Set(['Li', 'Na', 'K', 'Rb', 'Cs', 'Mg', 'Ca', 'Sr', 'Ba', 'Al', 'Ti', 'Zr', 'La']);
  const CARBIDE_OK = new Set(['Ca', 'Al', 'Ti', 'Zr', 'V', 'Cr', 'Mo', 'W', 'Be', 'Ta', 'Nb', 'Hf']);
  const covOf = (x, y) => COVALENT[[x, y].sort().join('+')] || COVALENT[x + '+' + y] || COVALENT[y + '+' + x];

  // can these elements be mixed into a new substance? returns { ok } or { ok:false, title, why, tip }
  function check(list) {
    const els = list.map((s) => BY[s]);
    if (els.length < 2) return { ok: false, title: 'Add another element', why: 'A reaction needs at least two different elements.', tip: '' };
    const sup = els.find((e) => e.z >= 99);
    if (sup) return { ok: false, title: `${sup.n} cannot be mixed`, why: `${sup.n} is made in particle accelerators only a few atoms at a time, and it breaks apart (decays) in seconds or less. There is never enough of it to react with anything.`, tip: 'Choose elements you can find in nature or in everyday materials.' };
    const rad = els.find(RAD);
    if (rad) return { ok: false, title: `${rad.n} cannot be mixed here`, why: `${rad.n} is radioactive. Its invisible radiation damages living cells, so it is handled only in licensed laboratories, hospitals or power stations with shielding and special training.`, tip: 'Read its card to learn how professionals use it safely.' };
    const ng = els.find((e) => e.c === 'ng');
    if (ng) return { ok: false, title: `${ng.n} does not react`, why: `${ng.n} is a noble gas: its outer electron shell is already full, so it has no need to gain, lose or share electrons. That is why it stays unreacted.${['Xe', 'Kr'].includes(ng.s) ? ' (Scientists can force xenon and krypton to react with fluorine, but only in special labs.)' : ''}`, tip: 'Real-life use of this “laziness”: helium in balloons, argon in light bulbs and welding, neon in signs.' };
    const key = list.slice().sort().join('+');
    if (MIX[key]) return { ok: true };
    if (els.every((e) => METAL.has(e.c))) return { ok: true, alloy: true };
    if (els.length > 2) return { ok: false, title: 'This group cannot be mixed into one compound', why: 'Three or four elements only combine in particular known recipes (for example Na + Cl + O makes bleach, or C + H + N + O makes urea). This combination does not form a single substance you would meet in school or daily life.', tip: 'Try two elements at a time, or tap one of the suggested mixes.' };
    const [p, q] = els, m = els.find((e) => METAL.has(e.c)), x = els.find((e) => !METAL.has(e.c));
    if (m && x) {
      if (x.c === 'md') return { ok: false, title: `${m.n} and ${x.n} do not form a simple compound`, why: `${x.n} is a metalloid, halfway between metals and non-metals. With ${m.n} it only forms special industrial alloys made in furnaces, not a compound you could mix.`, tip: 'Try the metal with oxygen, sulfur or chlorine instead.' };
      if (NOBLE_METAL.has(m.s) && !['F', 'Cl', 'Br', 'I'].includes(x.s)) return { ok: false, title: `${m.n} does not react with ${x.n.toLowerCase()}`, why: `${m.n} is a “noble” metal: it holds on to its electrons very tightly, so it does not react with ${x.n.toLowerCase()} under normal conditions. That is exactly why ${m.s === 'Au' ? 'gold jewellery never rusts or tarnishes' : 'it is used where metal must not corrode'}.`, tip: 'Only very aggressive chemicals (like aqua regia) attack it, and only professionals use them.' };
      if (x.s === 'N' && !NITRIDE_OK.has(m.s)) return { ok: false, title: `${m.n} does not react with nitrogen`, why: 'Nitrogen gas (N₂) has a very strong triple bond. Most metals cannot break it, which is why nitrogen in the air does not attack them. Only a few metals such as lithium, magnesium, calcium, aluminium and titanium form nitrides, and usually only when very hot.', tip: 'Try the metal with oxygen instead.' };
      if (x.s === 'H' && !HYDRIDE_OK.has(m.s)) return { ok: false, title: `${m.n} does not form a hydride`, why: `Hydrogen only combines directly with very reactive metals (groups 1 and 2, and a few others) to form hydrides. ${m.s === 'Pd' ? 'Palladium soaks up hydrogen like a sponge, but does not form a normal compound.' : `${m.n} cannot pull an electron onto hydrogen.`}`, tip: 'Try hydrogen with oxygen, nitrogen or carbon instead.' };
      if (x.s === 'C' && !CARBIDE_OK.has(m.s)) return { ok: false, title: `${m.n} and carbon do not form a simple compound`, why: `Carbon only forms hard carbides with certain metals (calcium, tungsten, titanium…) at furnace temperatures. ${m.s === 'Fe' ? 'With iron it makes steel (see Fe + C).' : `With ${m.n.toLowerCase()} it mostly just stays a mixture.`}`, tip: 'Try carbon with oxygen or hydrogen.' };
      if (!ANION[x.s]) return { ok: false, title: 'These cannot be mixed', why: `${x.n} does not form simple negative ions with metals.`, tip: '' };
      return { ok: true, ionic: true };
    }
    if (covOf(p.s, q.s)) return { ok: true, covalent: true };
    if (p.c === q.c && p.c === 'hg') return { ok: false, title: 'Two halogens: not a useful mix', why: 'Halogens can join into rare “interhalogen” compounds, but only in specialist labs, and all are highly toxic and corrosive. They are not made in schools or daily life.', tip: 'Try a halogen with a metal such as sodium or calcium.' };
    return { ok: false, title: `${p.n} and ${q.n} do not combine simply`, why: `These two non-metals do not form a stable compound under normal conditions that you would meet in school or daily life. Most useful non-metal compounds (water, CO₂, methane, ammonia) are already in the suggested list.`, tip: 'Try one of the suggested mixes, or pair a non-metal with a metal.' };
  }

  function predict(list) {
    const els = list.map((s) => BY[s]);
    let haz = 0; const notes = [];
    els.forEach((e) => { const [h, why] = elHaz(e); if (h > haz) haz = h; if (why) notes.push(`${e.n}: ${why}.`); });
    const c = check(list);
    if (!c.ok) return Object.assign({ blocked: true, notes }, c);
    const key = list.slice().sort().join('+');
    if (MIX[key]) { const r = MIX[key]; return Object.assign({ known: true }, r, { app: r.uses + ' ' + r.life, notes }); }
    if (c.alloy) return { f: els.map((e) => e.s).join('–') + ' alloy', n: 'An alloy (a mixture of metals)', eq: 'melt and mix: no new compound, the metals share electrons', see: 'A new metal with mixed properties, often harder than the pure metals.', col: '#cbd5e1', haz, app: 'Alloys make most metal objects around you: steel in buildings and iron sheets, brass taps and instruments, bronze statues, solder in phones and light aluminium alloys in bicycles and aircraft. Engineers mix metals to make them stronger, lighter or rust-proof.', better: 'Alloys are made in foundries with protective equipment; molten metal causes severe burns.', notes };
    const m = els.find((e) => METAL.has(e.c)), x = els.find((e) => !METAL.has(e.c));
    if (c.ionic) {
      const mc = MCH[m.s] || (m.c === 'am' ? 1 : m.c === 'ae' ? 2 : m.c === 'la' || m.c === 'ac' ? 3 : 2), [ac, an] = ANION[x.s], g = gcd(mc, ac), a = ac / g, b = mc / g;
      const name = (m.c === 'tm' || m.s === 'Sn' || m.s === 'Pb' ? `${m.n.toLowerCase()}(${ROMAN[mc]})` : m.n.toLowerCase()) + ' ' + an;
      return { f: m.s + SUB(a) + x.s + SUB(b), n: name[0].toUpperCase() + name.slice(1), eq: `${m.s}${mc > 1 ? mc : ''}+ and ${x.s}${ac > 1 ? ac : ''}− ions: ${a} × ${mc} = ${b} × ${ac}, so the charges cancel`, see: 'The metal gives electrons to the non-metal, forming a solid made of ions (a salt-like crystal).', col: CAT[m.c][2], haz: Math.max(haz, ['P', 'H'].includes(x.s) ? 1 : 0), app: ANION_USE[an] + ' ' + ANION_LIFE[an], better: 'This compound is predicted from the usual charges. Real reactions may need heat or form other products; industries usually get these compounds from ores or safer reactions.', notes, predicted: true };
    }
    const cov = covOf(els[0].s, els[1].s);
    return { f: cov[0], n: cov[1], eq: 'non-metal atoms share electrons (covalent bonds)', see: 'The atoms share electron pairs and form molecules.', col: '#e9d5ff', haz: /poison|toxic|dangerous|banned/i.test(cov[2]) ? 2 : Math.max(haz, 1), app: cov[2], better: 'Reactions between non-metals often make toxic gases; they belong in a fume cupboard with a qualified person.', notes };
  }

  /* ---------- 5. Page ---------- */
  let sel = null, bowl = [], raf = 0, lastResult = null, mixT = -10;
  const SUGGEST = ['Na+Cl', 'H+O', 'C+O', 'C+H', 'Fe+O', 'Cu+Zn', 'H+N', 'Cl+Na+O', 'C+H+N+O', 'Au+Hg', 'Mg+O', 'Ca+O+P'];
  function render(app) {
    bowl = []; sel = BY.Fe; lastResult = null;
    const rows = [];
    EL.forEach((e) => { const [r, c] = place(e.z); rows.push(`<button class="el" data-el="${e.s}" style="--c:${CAT[e.c][2]};grid-row:${r};grid-column:${c}" title="${e.n} (${e.fr})"><i>${e.z}</i><b>${e.s}</b><small>${e.n}</small></button>`); });
    rows.push('<div class="el ph" style="grid-row:6;grid-column:3;--c:#c8102e">57–71</div><div class="el ph" style="grid-row:7;grid-column:3;--c:#b5408f">89–103</div><div class="elgap" style="grid-row:8;grid-column:1/-1"></div>');
    app.innerHTML = `
      <div class="chem" id="ptab">
        <div class="wrap crumbs"><button data-home>All formulas</button><span>/</span><a href="#lab">Chemistry lab</a><span>/</span><span>Periodic table</span></div>
        <div class="wrap mhead"><div><div class="tag">Chemistry lab · Tableau périodique des éléments</div><h1>Periodic table and element mixer</h1><p class="inwords">Tap an element to see what it is and what it is used for. Drag elements into the mixing bowl (or press “Add to mixer”), then press Mix to see what forms, what it is used for and whether it is safe.</p></div>
          <div class="mnav"><a class="btn" href="#lab">Beaker lab</a><a class="btn primary" href="#elements" aria-current="page">Periodic table</a></div></div>
        <div class="wrap"><div class="safebar" role="note"><b>⚠ Safety first.</b> This is a simulation. Many elements and mixes are harmful. Never mix chemicals in real life without a qualified professional (a teacher, chemist or lab technician), proper equipment and supervision.</div></div>
        <div class="wrap ptools"><input id="elq" type="search" placeholder="Search: iron, Fe, 26, fer…" aria-label="Search elements"><div class="legend">${Object.keys(CAT).map((k) => `<button class="lg" data-cat="${k}" style="--c:${CAT[k][2]}"><span></span>${CAT[k][0]}</button>`).join('')}</div></div>
        <div class="wrap ptwrap"><div class="ptable" id="ptable">${rows.join('')}</div></div>
        <div class="wrap mixgrid">
          <section class="panel elinfo" id="elinfo" aria-live="polite"></section>
          <section class="panel mixer">
            <div class="mixhead"><h2>Mixing bowl</h2><div><button class="btn" id="mclear">Clear</button> <button class="btn primary" id="mgo">Mix</button></div></div>
            <div class="bowlzone" id="bowlzone"><canvas id="mixcv" aria-label="Mixing bowl"></canvas><div class="bowlchips" id="bowlchips"></div></div>
            <div class="mixstat" id="mixstat" aria-live="polite"></div>
            <div class="suggest"><span>Try:</span>${SUGGEST.map((k) => `<button class="sg" data-mix="${k}">${k.split('+').join(' + ')}</button>`).join('')}</div>
            <div id="mixres"></div>
          </section>
        </div>
      </div>`;
    app.querySelector('[data-home]').addEventListener('click', () => (location.hash = 'home'));
    const tbl = document.getElementById('ptable');
    // pointer drag for mouse/pen; tap selects (touch users use the Add button so the table can still scroll)
    let drag = null;
    tbl.addEventListener('pointerdown', (e) => { const b = e.target.closest('[data-el]'); if (!b) return; drag = { s: b.dataset.el, x: e.clientX, y: e.clientY, ghost: null, touch: e.pointerType === 'touch' }; });
    window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp);
    function onMove(e) {
      if (!drag || drag.touch) return;
      if (!drag.ghost && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 8) { drag.ghost = document.createElement('div'); drag.ghost.className = 'elghost'; drag.ghost.style.setProperty('--c', CAT[BY[drag.s].c][2]); drag.ghost.textContent = drag.s; document.body.appendChild(drag.ghost); document.body.classList.add('dragging'); }
      if (drag.ghost) { drag.ghost.style.left = e.clientX + 'px'; drag.ghost.style.top = e.clientY + 'px'; const z = document.getElementById('bowlzone'), r = z.getBoundingClientRect(); z.classList.toggle('over', e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom); }
    }
    function onUp(e) {
      if (!drag) return; const d = drag; drag = null;
      if (d.ghost) { d.ghost.remove(); document.body.classList.remove('dragging'); const z = document.getElementById('bowlzone'); z.classList.remove('over'); const r = z.getBoundingClientRect(); if (e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom) addBowl(d.s); else showInfo(BY[d.s]); }
      else if (e.target.closest && e.target.closest('[data-el]')) showInfo(BY[d.s], true);
    }
    CHP.pageStop = () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); };
    document.getElementById('elq').addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      tbl.querySelectorAll('[data-el]').forEach((b) => { const el = BY[b.dataset.el]; const hit = !q || el.s.toLowerCase() === q || el.n.toLowerCase().includes(q) || el.fr.toLowerCase().includes(q) || String(el.z) === q; b.classList.toggle('dim', !hit); });
      const one = EL.find((el) => q && (el.s.toLowerCase() === q || el.n.toLowerCase() === q || el.fr.toLowerCase() === q || String(el.z) === q)); if (one) showInfo(one);
    });
    app.querySelectorAll('[data-cat]').forEach((b) => b.addEventListener('click', () => { const on = b.classList.toggle('on'); app.querySelectorAll('[data-cat]').forEach((x) => x !== b && x.classList.remove('on')); tbl.querySelectorAll('[data-el]').forEach((t) => t.classList.toggle('dim', on && BY[t.dataset.el].c !== b.dataset.cat)); }));
    document.getElementById('mclear').addEventListener('click', () => { bowl = []; lastResult = null; drawChips(); document.getElementById('mixres').innerHTML = ''; });
    document.getElementById('mgo').addEventListener('click', doMix);
    app.querySelectorAll('[data-mix]').forEach((b) => b.addEventListener('click', () => { bowl = b.dataset.mix.split('+'); drawChips(); doMix(); }));
    showInfo(sel); drawChips();
    let last = 0; const loop = (ts) => { const t = ts / 1000; last = t; drawBowl(t); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); void last;
  }

  function showInfo(e, scroll) {
    sel = e; const [h, why] = elHaz(e), sh = e.z <= 20 ? shells(e.z).join(', ') : null;
    document.querySelectorAll('.el.on').forEach((x) => x.classList.remove('on')); const t = document.querySelector(`[data-el="${e.s}"]`); if (t) t.classList.add('on');
    const box = document.getElementById('elinfo');
    box.innerHTML = `<div class="eltop"><div class="elbig" style="--c:${CAT[e.c][2]}"><i>${e.z}</i><b>${e.s}</b><small>${e.m}</small></div><div><h2>${e.n}</h2><p class="fr">${e.fr} · ${CAT[e.c][0]} (${CAT[e.c][1]})</p><button class="btn primary" id="eladd">Add to mixer</button></div></div>
      <dl class="eldl"><div><dt>Atomic number</dt><dd>${e.z}</dd></div><div><dt>Relative atomic mass</dt><dd>${e.m}</dd></div><div><dt>State at room temperature</dt><dd>${STATE[e.st]}</dd></div><div><dt>Group · Period</dt><dd>${groupOf(e.z)} · ${periodOf(e.z)}</dd></div>${sh ? `<div><dt>Electron shells</dt><dd>${sh}</dd></div>` : ''}<div><dt>Protons · Electrons</dt><dd>${e.z} · ${e.z}</dd></div></dl>
      <h3>What it is used for</h3><p>${e.u}</p>
      <div class="hz hz${h}"><b>${['Safe to learn about', 'Handle with care', 'Harmful'][h]}</b>${why ? ': ' + why + '.' : '.'}${h ? ' Do not handle it in real life without a qualified professional.' : ''}</div>`;
    document.getElementById('eladd').addEventListener('click', () => addBowl(e.s));
    if (scroll && window.innerWidth < 900) box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function addBowl(s) {
    if (bowl.includes(s)) return flash('Already in the bowl.');
    if (bowl.length >= 4) return flash('The bowl holds up to 4 elements.');
    bowl.push(s); lastResult = null; drawChips(); document.getElementById('mixres').innerHTML = '';
  }
  function flash(msg) { const r = document.getElementById('mixres'); r.innerHTML = `<div class="feedback no">${msg}</div>`; }
  function drawChips() {
    const c = document.getElementById('bowlchips');
    const st = document.getElementById('mixstat'), go = document.getElementById('mgo');
    if (st && go) {
      const k = bowl.length >= 2 ? check(bowl) : null;
      go.disabled = !k || !k.ok;
      st.className = 'mixstat ' + (!k ? '' : k.ok ? 'ok' : 'no');
      st.innerHTML = !k ? (bowl.length ? 'Add one more element.' : '') : k.ok ? '✓ These can react. Press <b>Mix</b>.' : `✕ <b>Cannot be mixed:</b> ${k.title}. <button class="linkbtn" id="whyno">Why?</button>`;
      const w = document.getElementById('whyno'); if (w) w.addEventListener('click', doMix);
    }
    c.innerHTML = bowl.length ? bowl.map((s) => `<span class="bchip" style="--c:${CAT[BY[s].c][2]}">${s}<button aria-label="Remove ${BY[s].n}" data-rm="${s}">×</button></span>`).join('') : '<span class="bhint">Drag elements here, or press “Add to mixer”</span>';
    c.querySelectorAll('[data-rm]').forEach((b) => b.addEventListener('click', () => { bowl = bowl.filter((x) => x !== b.dataset.rm); lastResult = null; drawChips(); document.getElementById('mixres').innerHTML = ''; }));
  }
  function doMix() {
    if (bowl.length < 2) return flash('Add at least two elements to mix.');
    const r = predict(bowl); mixT = performance.now() / 1000;
    if (r.blocked) {
      lastResult = { blocked: true };
      document.getElementById('mixres').innerHTML = `<div class="mres blocked"><div class="mrtop"><div class="mrf nomix">✕</div><div><h3>${r.title}</h3><p class="muted-p" style="margin:2px 0 0">The simulation does not allow this mix.</p></div><span class="mrbadge blocked">Not allowed</span></div>
        <div class="whybox"><h4>Why it cannot be mixed</h4><p>${r.why}</p>${r.tip ? `<p class="tip">💡 ${r.tip}</p>` : ''}</div>
        ${r.notes.length ? `<ul class="mrnotes">${r.notes.map((n) => `<li>${n}</li>`).join('')}</ul>` : ''}</div>`;
      return;
    }
    lastResult = r;
    const lvl = ['safe', 'caution', 'danger'][r.haz];
    document.getElementById('mixres').innerHTML = `<div class="mres ${lvl}">
      <div class="mrtop"><div class="mrf" style="--c:${r.col}">${r.f}</div><div><h3>${r.n}</h3><code>${r.eq}</code></div><span class="mrbadge ${lvl}">${['Safe in daily life', 'Caution', 'Harmful'][r.haz]}</span></div>
      ${r.predicted ? '<p class="muted-p">Predicted from the usual charges of the elements.</p>' : ''}
      <div class="appbox"><h4>🌍 Real-life application</h4><p>${r.app}</p></div>
      <div class="mrgrid"><div><h4>What you would see</h4><p>${r.see}</p></div><div><h4>Better and safer way</h4><p>${r.better}</p></div></div>
      ${r.notes.length ? `<ul class="mrnotes">${r.notes.map((n) => `<li>${n}</li>`).join('')}</ul>` : ''}
      <div class="mrwarn ${lvl}">${r.haz === 2 ? '<b>⚠ Harmful. Do not try this in real life.</b> Only qualified professionals with proper equipment and safety training should ever handle these substances.' : r.haz === 1 ? '<b>⚠ Caution.</b> Do not mix these in real life without a qualified professional (teacher, chemist or lab technician) supervising you.' : '<b>Note.</b> Even safe-looking reactions should only be done in real life with a teacher or professional present.'}</div></div>`;
  }
  function drawBowl(t) {
    const cv = document.getElementById('mixcv'); if (!cv) return; const r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1, W = r.width, H = r.height; if (!W) return;
    if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H * 0.5, R = Math.min(W * 0.36, H * 0.42), age = t - mixT;
    ctx.fillStyle = 'rgba(148,163,184,.15)'; ctx.beginPath(); ctx.ellipse(cx, cy + R * 0.9, R * 1.05, R * 0.18, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0.05 * Math.PI, 0.95 * Math.PI); ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fill(); ctx.strokeStyle = '#64748b'; ctx.lineWidth = 3; ctx.stroke();
    if (lastResult && lastResult.blocked) {
      bowl.forEach((sy, i) => { const sep = Math.min(1, age * 1.5), x = cx + (i - (bowl.length - 1) / 2) * R * 0.5 * (1 + sep * 0.4), y = cy + R * 0.45; K.circle(ctx, x, y, 14, CAT[BY[sy].c][2], '#1f2937', 1.5); K.text(ctx, sy, x, y, { size: 11, align: 'center', color: '#fff' }); });
      ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 5; const s2 = R * 0.35; ctx.beginPath(); ctx.moveTo(cx - s2, cy - s2 * 0.2 - s2); ctx.lineTo(cx + s2, cy - s2 * 0.2 + s2); ctx.moveTo(cx + s2, cy - s2 * 0.2 - s2); ctx.lineTo(cx - s2, cy - s2 * 0.2 + s2); ctx.stroke();
      K.pill(ctx, 'cannot be mixed', cx, cy - R - 2, { size: 11, bg: '#fecaca' });
    } else if (lastResult) {
      const k = Math.min(1, age / 1.2);
      if (age < 0.6) { ctx.fillStyle = `rgba(253,224,71,${0.8 - age})`; ctx.beginPath(); ctx.arc(cx, cy, R * (0.6 + age), 0, 7); ctx.fill(); }
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R - 3, 0.05 * Math.PI, 0.95 * Math.PI); ctx.closePath(); ctx.clip();
      ctx.fillStyle = lastResult.col; ctx.globalAlpha = 0.85 * k; ctx.fillRect(cx - R, cy + R * 0.1 + Math.sin(t * 2) * 2, R * 2, R); ctx.globalAlpha = 1; ctx.restore();
      if (lastResult.haz === 2) { const p = 0.5 + 0.5 * Math.sin(t * 6); ctx.strokeStyle = `rgba(220,38,38,${0.4 + 0.5 * p})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, R + 8, 0, 7); ctx.stroke(); K.pill(ctx, '⚠ harmful', cx, cy - R - 2, { size: 11, bg: '#fecaca' }); }
      for (let i = 0; i < 8; i++) { const ph = (t * 0.5 + i / 8) % 1; U.dot(ctx, cx - R * 0.6 + (i / 8) * R * 1.2, cy + R * 0.7 - ph * R * 0.6, 2.5 * (1 - ph), 'rgba(255,255,255,.8)'); }
      K.pill(ctx, lastResult.f, cx, cy + R * 0.45, { size: 12 });
    } else {
      bowl.forEach((s, i) => { const a = t * 1.2 + (i / Math.max(1, bowl.length)) * Math.PI * 2, x = cx + Math.cos(a) * R * 0.45, y = cy + R * 0.45 + Math.sin(a) * R * 0.12; K.circle(ctx, x, y, 14, CAT[BY[s].c][2], '#1f2937', 1.5); K.text(ctx, s, x, y, { size: 11, align: 'center', color: '#fff' }); });
    }
  }

  CHP.ELEMENTS = { EL, BY, predict, MIX };
  CHP.PAGES = CHP.PAGES || {};
  CHP.PAGES.elements = { title: 'Periodic table and element mixer', nav: 'lab', render };
})();
