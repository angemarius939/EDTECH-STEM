# CHP Learning Lab

**Chemistry, Physics & Computing (including AI and Mathematics)**

CHP is a web platform that helps learners in Rwanda, from Primary 6 to Senior 6, understand hard formulas by watching them work. For each formula, learners move sliders and see a live simulation respond, read a worked calculation that uses their own numbers, connect the formula to a real situation in Rwanda, and practise with questions that get new numbers every time.

CHP is developed by Research Analytics and AI Solutions (RAAS) as part of the EDTECH STEM work, in line with the SciMata Africa approach: *See it. Simulate it. Understand it.* Simulations support teacher-led lessons and hands-on practical work. They do not replace them.

## What is inside

35 interactive formulas, organised by class from Primary 6 to Senior 6. Learners pick their class on the home page and see the formulas for that year.

| Class | Physics | Chemistry | Computing, AI & Mathematics |
|---|---|---|---|
| P6 | Speed, distance and time · Law of the lever | | Circumference and area of a circle · Percentages and simple interest |
| S1 | Density (will it float?) | Inside the atom `A = Z + N` | Straight line `y = mx + c` · Binary numbers |
| S2 | Equations of motion · Pressure in liquids `P = ρgh` · Archimedes' principle | The mole `n = m/M` | Pythagoras' theorem |
| S3 | Ohm's law and power · Conservation of momentum · Quantity of heat `Q = mcΔT` · Transformer equation | Rate of reaction | Trigonometry (SOH CAH TOA) |
| S4 | Projectile motion · Wave equation `v = fλ` | Ideal gas law `PV = nRT` | Quadratic formula · Compound interest |
| S5 | Period of a pendulum | The pH scale | Derivative (slope at a point) · Line of best fit · Bayes' theorem |
| S6 | Photoelectric effect | Radioactive decay and half-life · Arrhenius equation | Integration (area under a curve) · Gradient descent · An artificial neuron |

Topics build on each other across the years: simple interest (P6) leads to compound interest (S4), the atom (S1) to half-life (S6), speed-time graphs (S2) to the derivative (S5) and integration (S6), and the derivative to gradient descent, the rule that trains AI models.

Each module has five parts:

1. **Live simulation**: an animated canvas that reacts the moment a value changes. Some modules can be touched directly (drag data points, tap a learner).
2. **The formula, explained**: hover over a symbol to highlight its meaning and its slider.
3. **With your numbers**: the formula worked step by step with the current slider values.
4. **Real life**: an animated 2D cartoon of a Rwandan situation (moto fares and braking, kitchen gardens, water towers, solar home systems, liming farm soil, milk cooling, malaria tests, savings groups and more), with a 3-step infographic: what we know → use the formula → answer. A **real-life problem** mode redraws the same cartoon with new numbers for the learner to solve, with a hint and a worked solution.
5. **Predict, then practise**: a "predict first" question, then unlimited practice questions with random numbers, instant feedback and a worked solution.

**3D real life**: 13 formulas, at least one in every class, also have a 3D scene of the real situation, built with Three.js. Learners switch between "2D lab" and "3D real life" and can drag to look around. The scenes react to the same sliders as the 2D lab:

| Class | 3D scene |
|---|---|
| P6 | A bus travelling between two towns (speed) · Lifting a stone with a bar (lever) |
| S1 | Objects floating and sinking in a water tank (density) · A 3D atom with orbiting electrons |
| S2 | A village water tank with jets at different depths (pressure) · A stone on a spring balance lowered into water (Archimedes) |
| S3 | Water heating on a stove (Q = mcΔT) · A transformer feeding power lines or a phone charger |
| S4 | A goal kick on a full-size football pitch (projectile) · Gas particles in a cylinder with a piston (ideal gas) |
| S5 | A playground swing (pendulum) |
| S6 | Light freeing electrons in a vacuum tube (photoelectric effect) · A ball rolling down a 3D error surface (gradient descent) |

The 3D engine (`three.min.js`, about 600 KB) only loads when a learner opens a 3D view, and it is cached for offline use after that.

Other features:

- **Present mode** for teachers using a projector: the simulation fills the screen.
- **Works offline** after the first visit (service worker cache), so schools with weak internet can keep using it. It can also be copied to a school computer and served on the local network.
- **Progress tracking** on each device (stored in the browser, no account needed, no personal data collected).
- **Light and dark themes**, keyboard-accessible controls, and layouts that work on phones, tablets and classroom PCs.
- **No build step**: plain HTML, CSS and JavaScript, with Three.js as the only library. Low-cost devices can run the 2D lab; the 3D view needs a device with basic graphics support (WebGL).

## Run it

Any static web server works. From this folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Opening `index.html` directly from the file system also works, but offline caching only switches on when the page is served over `http://` or `https://`.

To publish it for schools, host these files on any static host (GitHub Pages, Netlify, a ministry or school server, or a Raspberry Pi on the school network).

## Files

| File | Purpose |
|---|---|
| `index.html` | Page shell |
| `styles.css` | Design system and layout |
| `core.js` | Engine: module registry, routing, sliders, animation loop, practice checker, progress |
| `lower.js` | Primary 6 and Senior 1 formulas |
| `middle.js` | Senior 2 and Senior 3 formulas |
| `chemistry.js`, `physics.js`, `computing.js`, `upper.js` | Senior 3 to Senior 6 formulas |
| `scenes3d.js` | The 3D real-life scenes |
| `stories.js` | The animated real-life cartoons, infographics and real-life problems |
| `three.min.js` | Three.js r128 3D engine (MIT licence) |
| `sw.js`, `manifest.webmanifest`, `icon.svg` | Offline support and install-to-home-screen |

## Add a new formula

Create an object and pass it to `CHP.register()` in the subject file. The engine builds the page for you.

```js
CHP.register({
  id: 'kinetic-energy', subject: 'physics', topic: 'Energy', year: 'S3',   // P6, S1 … S6
  title: 'Kinetic energy',
  formula: 'E = ½ m v²',                 // HTML; wrap symbols in <span class="v" data-v="m">m</span> to link them
  summary: 'One or two plain sentences.',
  vars: [{ sym: 'm', name: 'Mass', unit: 'kg' }],
  params: [{ id: 'm', sym: 'm', label: 'Mass', min: 1, max: 100, step: 1, value: 10, unit: 'kg' }],
  live(p) { return { results: [['Energy', 0.5 * p.m * p.v ** 2, 'J']], steps: ['E = ...'] }; },
  draw(ctx, W, H, p, state, t, dt, C) { /* draw one animation frame */ },
  real: { place: 'Where', title: 'Example', text: ['Paragraph'], preset: { m: 70 } },
  predict: { q: 'Question?', options: ['A', 'B'], answer: 0, why: 'Explanation' },
  practice() { return { q: 'Question', answer: 42, unit: 'J', solution: ['step 1', 'step 2'] }; },
});
```

## Roadmap

- Kinyarwanda and French translations of every module
- Biology modules and more primary-level activities (P4–P5)
- Teacher dashboard and lesson builder; class codes for shared progress
- A retrieval-grounded AI tutor limited to reviewed content, with age-appropriate safeguards
- Review of every module by subject teachers and experts

## Notes on content

Figures marked "illustrative" in the app (for example rainfall and yield data, interest rates, test accuracy and prevalence) are made up for learning and are not official statistics. Scientific constants and formulas follow standard secondary-school conventions.

---

© 2026 Research Analytics and AI Solutions (RAAS). All rights reserved.
