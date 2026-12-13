/* CHP languages: English, Français, Kinyarwanda.
   Interface text is translated here (draft, to be checked by teachers).
   Module titles and summaries come from teacher-reviewed translations saved in the review screen. */
(function () {
  'use strict';
  const D = {
    fr: {
      'Formulas': 'Formules', 'Chemistry lab': 'Labo de chimie', 'Physics lab': 'Labo de physique', 'Games': 'Jeux', '◐ Theme': '◐ Thème', 'Sign in': 'Se connecter',
      'All formulas': 'Toutes les formules', 'Choose your class': 'Choisis ta classe', 'All': 'Toutes', 'All subjects': 'Toutes les matières', 'Chemistry': 'Chimie', 'Physics': 'Physique', 'Computing, AI & Mathematics': 'Informatique, IA et mathématiques',
      'Understand': 'Comprendre', 'Predict': 'Prédire', 'Practice': 'S’exercer', 'Game': 'Jeu', 'No-lab practical': 'TP sans labo', 'Real life': 'Vie réelle',
      'Pause': 'Pause', 'Play': 'Lecture', 'Reset values': 'Réinitialiser', 'Present': 'Présenter', 'New question': 'Nouvelle question', 'Show worked solution': 'Voir la solution', 'Show the answer': 'Voir la réponse', 'Check': 'Vérifier',
      'With your numbers': 'Avec tes nombres', 'Previous': 'Précédent', 'Next': 'Suivant', 'Try a real-life problem': 'Essayer un problème réel', 'Load into the simulation': 'Charger dans la simulation',
      'Account': 'Compte', 'Welcome': 'Bienvenue', 'Username': 'Nom d’utilisateur', 'Password': 'Mot de passe', 'Create an account': 'Créer un compte', 'Create account': 'Créer le compte', 'Student': 'Élève', 'Teacher': 'Enseignant', 'Full name': 'Nom complet', 'Your class': 'Ta classe', 'Subjects you teach': 'Matières enseignées', 'School': 'École', 'optional': 'facultatif',
      'letters and numbers, no email needed': 'lettres et chiffres, pas besoin d’e-mail', 'at least 6 characters': 'au moins 6 caractères',
      'Create a free account as a student or a teacher. Students see the formulas for their class, every earlier class and the next class. Teachers create classes, build lessons, write new formulas and review modules.': 'Crée un compte gratuit d’élève ou d’enseignant. Les élèves voient les formules de leur classe, de toutes les classes précédentes et de la classe suivante. Les enseignants créent des classes, préparent des leçons, écrivent de nouvelles formules et relisent les modules.',
      'My learning': 'Mon apprentissage', 'Hello': 'Bonjour', 'You can open formulas for': 'Tu peux ouvrir les formules de', 'Open my formulas': 'Ouvrir mes formules', 'Ask the tutor': 'Demander au tuteur', 'Sign out': 'Se déconnecter',
      'Join a class': 'Rejoindre une classe', 'Join': 'Rejoindre', 'Joined': 'Inscrit à', 'Change my class': 'Changer de classe', 'Save': 'Enregistrer', 'Lessons from my teachers': 'Leçons de mes enseignants', 'My progress': 'Mes progrès', 'No lessons yet.': 'Pas encore de leçon.', 'due': 'pour le',
      'You have not joined a class yet. Ask your teacher for the class code.': 'Tu n’as pas encore rejoint de classe. Demande le code à ton enseignant.', 'Formulas practised correctly': 'Formules réussies',
      'Teacher dashboard': 'Tableau de bord enseignant', 'Lesson builder': 'Créateur de leçons', 'Create a formula': 'Créer une formule', 'Review modules': 'Relire les modules', 'Create a class': 'Créer une classe', 'Create': 'Créer', 'Class progress': 'Progrès de la classe', 'My lessons': 'Mes leçons', 'No classes yet.': 'Pas encore de classe.', 'Delete': 'Supprimer', 'Build one': 'En créer une',
      'Class created. Share this code with your students:': 'Classe créée. Partage ce code avec tes élèves :', 'students': 'élèves', 'code': 'code', 'Done': 'Réussies',
      'Create classes and share the code with students, follow their progress, build lessons from any formula, write new formulas and review modules.': 'Crée des classes et partage le code, suis les progrès, prépare des leçons, écris des formules et relis les modules.',
      'Find formulas': 'Chercher des formules', 'Lesson': 'Leçon', 'Title': 'Titre', 'Class': 'Classe', 'Due date': 'Date limite', 'Notes for students': 'Notes pour les élèves', 'Formulas in this lesson': 'Formules de la leçon', 'Save and assign': 'Enregistrer et attribuer', 'All classes': 'Toutes les classes', 'Back to dashboard': 'Retour au tableau de bord',
      'Subject': 'Matière', 'Topic': 'Thème', 'Variables (inputs)': 'Variables (entrées)', 'Symbol': 'Symbole', 'Name': 'Nom', 'Unit': 'Unité', 'Start': 'Départ', 'Add a variable': 'Ajouter une variable', 'Result name': 'Nom du résultat', 'Result unit': 'Unité du résultat', 'Test the calculation': 'Tester le calcul', 'Save for review': 'Envoyer en relecture', 'My formulas': 'Mes formules',
      'approved': 'approuvé', 'changes requested': 'corrections demandées', 'awaiting review': 'en attente de relecture', 'not reviewed yet': 'pas encore relu', 'Approve': 'Approuver', 'Request changes': 'Demander des corrections', 'Approve module': 'Approuver le module', 'Translations': 'Traductions', 'Modules': 'Modules', 'Search': 'Rechercher', 'Any status': 'Tous les statuts',
      'Formula and units are correct': 'Formule et unités correctes', 'Slider ranges and examples are realistic': 'Valeurs et exemples réalistes', 'Language suits the class level': 'Langue adaptée au niveau', 'Real-life examples are accurate for Rwanda': 'Exemples exacts pour le Rwanda', 'Safety advice is correct': 'Consignes de sécurité correctes', 'Practice answers are correct': 'Réponses des exercices correctes',
      'Awaiting teacher review': 'En attente de relecture par un enseignant', 'Reviewed by': 'Relu par', 'teacher': 'enseignant', 'teachers': 'enseignants', 'Changes requested by a reviewer': 'Corrections demandées par un relecteur',
      'Real-life projects': 'Projets de la vie réelle', 'Make it': 'Fabriquer', 'What you made': 'Ce que tu as fabriqué', 'Safety': 'Sécurité', 'My projects': 'Mes projets', 'Record reading': 'Noter la mesure', 'Results table': 'Tableau des résultats', 'Graph': 'Graphique', 'Method': 'Méthode',
      'AI tutor': 'Tuteur', 'Ask': 'Demander', 'draft translation': 'traduction provisoire',
    },
    rw: {
      'Formulas': 'Formule', 'Chemistry lab': 'Laboratwari ya shimi', 'Physics lab': 'Laboratwari ya fizike', 'Games': 'Imikino', '◐ Theme': '◐ Ibara', 'Sign in': 'Injira',
      'All formulas': 'Formule zose', 'Choose your class': 'Hitamo umwaka wawe', 'All': 'Zose', 'All subjects': 'Amasomo yose', 'Chemistry': 'Shimi', 'Physics': 'Fizike', 'Computing, AI & Mathematics': 'Ikoranabuhanga, AI n’imibare',
      'Understand': 'Sobanukirwa', 'Predict': 'Teganya', 'Practice': 'Imyitozo', 'Game': 'Umukino', 'No-lab practical': 'Igerageza nta laboratwari', 'Real life': 'Mu buzima busanzwe',
      'Pause': 'Hagarika', 'Play': 'Komeza', 'Reset values': 'Subiza uko byari', 'Present': 'Erekana', 'New question': 'Ikibazo gishya', 'Show worked solution': 'Erekana igisubizo kibaze', 'Show the answer': 'Erekana igisubizo', 'Check': 'Genzura',
      'With your numbers': 'Ukoresheje imibare yawe', 'Previous': 'Ibibanza', 'Next': 'Ibikurikira', 'Try a real-life problem': 'Gerageza ikibazo cyo mu buzima', 'Load into the simulation': 'Shyira mu igerageza',
      'Account': 'Konti', 'Welcome': 'Murakaza neza', 'Username': 'Izina ukoresha', 'Password': 'Ijambo ry’ibanga', 'Create an account': 'Fungura konti', 'Create account': 'Fungura konti', 'Student': 'Umunyeshuri', 'Teacher': 'Mwarimu', 'Full name': 'Amazina yose', 'Your class': 'Umwaka wawe', 'Subjects you teach': 'Amasomo wigisha', 'School': 'Ishuri', 'optional': 'si ngombwa',
      'letters and numbers, no email needed': 'inyuguti n’imibare, nta imeyili ikenewe', 'at least 6 characters': 'nibura inyuguti 6',
      'Create a free account as a student or a teacher. Students see the formulas for their class, every earlier class and the next class. Teachers create classes, build lessons, write new formulas and review modules.': 'Fungura konti y’ubuntu nk’umunyeshuri cyangwa mwarimu. Abanyeshuri babona formule z’umwaka wabo, iy’imyaka yose yabanje n’ukurikiraho. Abarimu bashyiraho amashuri, bategura amasomo, bandika formule nshya kandi bagenzura amasomo.',
      'My learning': 'Amasomo yanjye', 'Hello': 'Muraho', 'You can open formulas for': 'Ushobora gufungura formule za', 'Open my formulas': 'Fungura formule zanjye', 'Ask the tutor': 'Baza umwarimu wa AI', 'Sign out': 'Sohoka',
      'Join a class': 'Injira mu ishuri', 'Join': 'Injira', 'Joined': 'Winjiye muri', 'Change my class': 'Hindura umwaka', 'Save': 'Bika', 'Lessons from my teachers': 'Amasomo yatanzwe n’abarimu', 'My progress': 'Aho ngeze', 'No lessons yet.': 'Nta somo rirahari.', 'due': 'bitarenze',
      'You have not joined a class yet. Ask your teacher for the class code.': 'Ntabwo urinjira mu ishuri. Saba mwarimu kode y’ishuri.', 'Formulas practised correctly': 'Formule wakoze neza',
      'Teacher dashboard': 'Urubuga rwa mwarimu', 'Lesson builder': 'Gutegura isomo', 'Create a formula': 'Kora formule', 'Review modules': 'Genzura amasomo', 'Create a class': 'Shyiraho ishuri', 'Create': 'Kora', 'Class progress': 'Aho ishuri rigeze', 'My lessons': 'Amasomo yanjye', 'No classes yet.': 'Nta shuri rirahari.', 'Delete': 'Siba', 'Build one': 'Tegura rimwe',
      'Class created. Share this code with your students:': 'Ishuri ryashyizweho. Ha abanyeshuri iyi kode:', 'students': 'abanyeshuri', 'code': 'kode', 'Done': 'Byakozwe',
      'Create classes and share the code with students, follow their progress, build lessons from any formula, write new formulas and review modules.': 'Shyiraho amashuri, uhe abanyeshuri kode, ukurikirane aho bageze, utegure amasomo, wandike formule nshya kandi ugenzure amasomo.',
      'Find formulas': 'Shakisha formule', 'Lesson': 'Isomo', 'Title': 'Umutwe', 'Class': 'Ishuri', 'Due date': 'Itariki ntarengwa', 'Notes for students': 'Ibisobanuro ku banyeshuri', 'Formulas in this lesson': 'Formule ziri muri iri somo', 'Save and assign': 'Bika kandi utange', 'All classes': 'Imyaka yose', 'Back to dashboard': 'Subira ku rubuga',
      'Subject': 'Isomo', 'Topic': 'Ingingo', 'Variables (inputs)': 'Ibihinduka (ibyinjizwa)', 'Symbol': 'Ikimenyetso', 'Name': 'Izina', 'Unit': 'Igipimo', 'Start': 'Gutangira', 'Add a variable': 'Ongeraho igihinduka', 'Result name': 'Izina ry’igisubizo', 'Result unit': 'Igipimo cy’igisubizo', 'Test the calculation': 'Gerageza ibarura', 'Save for review': 'Bika kugira ngo bigenzurwe', 'My formulas': 'Formule zanjye',
      'approved': 'byemejwe', 'changes requested': 'hasabwe gukosora', 'awaiting review': 'bitegereje igenzura', 'not reviewed yet': 'ntibiragenzurwa', 'Approve': 'Emeza', 'Request changes': 'Saba gukosora', 'Approve module': 'Emeza isomo', 'Translations': 'Ubusobanuro mu zindi ndimi', 'Modules': 'Amasomo', 'Search': 'Shakisha', 'Any status': 'Uko byaba bimeze kose',
      'Formula and units are correct': 'Formule n’ibipimo ni byo', 'Slider ranges and examples are realistic': 'Imibare n’ingero birumvikana', 'Language suits the class level': 'Ururimi rujyanye n’urwego', 'Real-life examples are accurate for Rwanda': 'Ingero ni ukuri ku Rwanda', 'Safety advice is correct': 'Inama z’umutekano ni zo', 'Practice answers are correct': 'Ibisubizo by’imyitozo ni byo',
      'Awaiting teacher review': 'Bitegereje igenzura rya mwarimu', 'Reviewed by': 'Byagenzuwe na', 'teacher': 'mwarimu', 'teachers': 'abarimu', 'Changes requested by a reviewer': 'Umugenzuzi yasabye gukosora',
      'Real-life projects': 'Imishinga yo mu buzima', 'Make it': 'Bikore', 'What you made': 'Ibyo wakoze', 'Safety': 'Umutekano', 'My projects': 'Imishinga yanjye', 'Record reading': 'Andika igipimo', 'Results table': 'Imbonerahamwe y’ibisubizo', 'Graph': 'Igishushanyo', 'Method': 'Uburyo',
      'AI tutor': 'Umwarimu wa AI', 'Ask': 'Baza', 'draft translation': 'ubusobanuro bw’agateganyo',
    },
  };
  const KEY = 'chp:lang';
  let lang = 'en'; try { lang = localStorage.getItem(KEY) || 'en'; } catch (e) { /* ignore */ }
  CHP.lang = () => lang;
  CHP.t = (k) => (lang !== 'en' && D[lang] && D[lang][k]) || k;
  CHP.addTr = (lg, o) => { D[lg] = Object.assign(D[lg] || {}, o); };

  /* teacher-reviewed module translations */
  let TR = [];
  CHP.tm = (m, lg, field) => { const r = TR.find((t) => t.module_id === m.id && t.lang === lg && t.field === field); if (r) return r.value; const d = CHP.TRDRAFT && CHP.TRDRAFT[m.id] && CHP.TRDRAFT[m.id][lg]; return d ? d[field === 'title' ? 0 : 1] : ''; };
  const tmRow = (m, field) => { const r = TR.find((t) => t.module_id === m.id && t.lang === lang && t.field === field); if (r) return r; const d = CHP.TRDRAFT && CHP.TRDRAFT[m.id] && CHP.TRDRAFT[m.id][lang]; return d ? { value: d[field === 'title' ? 0 : 1], status: 'draft' } : null; };
  CHP.reloadTranslations = async () => { try { await CHP.db.ready; TR = await CHP.db.translations(); } catch (e) { TR = []; } apply(); };

  /* translate visible interface text in place (keeps the English so you can switch back) */
  const ORIG = new WeakMap();
  function apply(root) {
    document.documentElement.lang = lang === 'rw' ? 'rw' : lang;
    const w = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentNode && /^(SCRIPT|STYLE|TEXTAREA|CODE)$/.test(n.parentNode.nodeName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
    let n; while ((n = w.nextNode())) {
      const en = ORIG.has(n) ? ORIG.get(n) : n.nodeValue; let key = en.trim(); if (!key || key.length > 400) continue;
      let tr = lang !== 'en' && D[lang] && D[lang][key];
      // also translate labels that carry an icon or arrow, e.g. "⏳ Awaiting teacher review", "← Previous", "Next →"
      if (!tr && lang !== 'en' && D[lang]) { const mm = key.match(/^([^A-Za-zÀ-ÿ]*)(.*?)([^A-Za-zÀ-ÿ.?!)]*)$/); if (mm && mm[2] && D[lang][mm[2]]) { tr = mm[1] + D[lang][mm[2]] + mm[3]; } }
      if (tr) { if (!ORIG.has(n)) ORIG.set(n, en); n.nodeValue = en.replace(key, tr); } else if (ORIG.has(n) && lang === 'en') n.nodeValue = ORIG.get(n);
    }
    (root || document).querySelectorAll && (root || document).querySelectorAll('input[placeholder]').forEach((el) => { const en = el.dataset.enPh || el.placeholder; el.dataset.enPh = en; el.placeholder = lang !== 'en' && D[lang] && D[lang][en] ? D[lang][en] : en; });
    if (lang !== 'en') document.querySelectorAll('.card[data-open]').forEach((c) => { const id = c.dataset.open, mm = CHP.modules.find((x) => x.id === id), h3 = c.querySelector('h3'); if (!mm || !h3) return; const r = tmRow(mm, 'title'); if (!h3.dataset.en) h3.dataset.en = h3.textContent; h3.textContent = r ? r.value : h3.dataset.en; });
    else document.querySelectorAll('.card h3[data-en]').forEach((h3) => (h3.textContent = h3.dataset.en));
    // module page: reviewed title / summary translation
    const h = document.querySelector('.mhead h1'), m = CHP.currentModule;
    const sm = document.getElementById('msum'); if (sm && m) { const r2 = tmRow(m, 'summary'); if (!sm.dataset.en) sm.dataset.en = sm.innerHTML; sm.innerHTML = lang !== 'en' && r2 ? r2.value : sm.dataset.en; }
    if (h && m) { const r = tmRow(m, 'title'); if (!h.dataset.en) h.dataset.en = h.textContent; h.textContent = lang !== 'en' && r ? r.value : h.dataset.en; let tag = document.getElementById('trtag'); if (lang !== 'en' && r && r.status !== 'approved') { if (!tag) { tag = document.createElement('small'); tag.id = 'trtag'; tag.className = 'trtag'; h.after(tag); } tag.textContent = CHP.t('draft translation'); } else if (tag) tag.remove(); }
  }
  let pend = false;
  const mo = new MutationObserver(() => { if (pend || lang === 'en') return; pend = true; requestAnimationFrame(() => { pend = false; mo.disconnect(); apply(); mo.observe(document.body, { childList: true, subtree: true }); }); });
  function setLang(l) { lang = l; try { localStorage.setItem(KEY, l); } catch (e) { /* ignore */ } mo.disconnect(); apply(); if (l !== 'en') mo.observe(document.body, { childList: true, subtree: true }); }
  CHP.setLang = setLang;
  document.addEventListener('DOMContentLoaded', init); if (document.readyState !== 'loading') setTimeout(init, 0);
  let inited = false;
  function init() {
    if (inited) return; inited = true;
    const sel = document.getElementById('langsel'); if (sel) { sel.value = lang; sel.addEventListener('change', () => setLang(sel.value)); }
    setLang(lang); CHP.reloadTranslations();
  }
})();
