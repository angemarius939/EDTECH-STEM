# CHP Learning Lab

**Chemistry, Physics & Computing (including AI and Mathematics)**

CHP is a web platform that helps secondary learners in Rwanda understand hard formulas by watching them work. For each formula, learners move sliders and see a live simulation respond, read a worked calculation that uses their own numbers, connect the formula to a real situation in Rwanda, and practise with questions that get new numbers every time.

CHP is developed by Research Analytics and AI Solutions (RAAS) as part of the EDTECH STEM work, in line with the SciMata Africa approach: *See it. Simulate it. Understand it.* Simulations support teacher-led lessons and hands-on practical work. They do not replace them.

## What is inside

13 interactive formulas in three subjects:

| Subject | Formula modules |
|---|---|
| Chemistry | Ideal gas law `PV = nRT` · Radioactive decay and half-life · The pH scale · Arrhenius equation |
| Physics | Projectile motion · Ohm's law and electrical power · Period of a pendulum · The wave equation `v = fλ` |
| Computing, AI & Mathematics | Gradient descent (how AI learns) · Line of best fit (least squares) · An artificial neuron (sigmoid) · Bayes' theorem · Compound interest |

Each module has five parts:

1. **Live simulation**: an animated canvas that reacts the moment a value changes. Some modules can be touched directly (drag data points, tap a learner).
2. **The formula, explained**: hover over a symbol to highlight its meaning and its slider.
3. **With your numbers**: the formula worked step by step with the current slider values.
4. **Real life**: a Rwandan context (moto tyres, solar home systems, liming farm soil, milk cooling, malaria tests, SACCO savings and more), with a button that loads the example into the simulation.
5. **Predict, then practise**: a "predict first" question, then unlimited practice questions with random numbers, instant feedback and a worked solution.

Other features:

- **Present mode** for teachers using a projector: the simulation fills the screen.
- **Works offline** after the first visit (service worker cache), so schools with weak internet can keep using it. It can also be copied to a school computer and served on the local network.
- **Progress tracking** on each device (stored in the browser, no account needed, no personal data collected).
- **Light and dark themes**, keyboard-accessible controls, and layouts that work on phones, tablets and classroom PCs.
- **No build step and no dependencies**: plain HTML, CSS and JavaScript. Low-cost devices can run it.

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
| `chemistry.js`, `physics.js`, `computing.js` | The formula modules for each subject |
| `sw.js`, `manifest.webmanifest`, `icon.svg` | Offline support and install-to-home-screen |

## Add a new formula

Create an object and pass it to `CHP.register()` in the subject file. The engine builds the page for you.

```js
CHP.register({
  id: 'kinetic-energy', subject: 'physics', topic: 'Energy', level: 'S3–S6',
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
- Biology modules and primary-level (P4–P6) science activities
- Teacher dashboard and lesson builder; class codes for shared progress
- A retrieval-grounded AI tutor limited to reviewed content, with age-appropriate safeguards
- Curriculum mapping to the Rwanda Competence-Based Curriculum and review by subject experts

## Notes on content

Figures marked "illustrative" in the app (for example rainfall and yield data, interest rates, test accuracy and prevalence) are made up for learning and are not official statistics. Scientific constants and formulas follow standard secondary-school conventions.

---

© 2026 Research Analytics and AI Solutions (RAAS). All rights reserved.
