/* Interface translations (draft) for the Step by step guide, real-life projects, homework and translation review. */
(function () {
  'use strict';
  if (!CHP.addTr) return;
  const E = [
    // guide
    ['Step by step', 'Pas à pas', 'Intambwe ku yindi'],
    ['Learn this formula step by step: start from a real situation, find the numbers, understand every character, then solve it yourself.', 'Apprends cette formule pas à pas : pars d’une situation réelle, trouve les nombres, comprends chaque caractère, puis résous toi-même.', 'Iga iyi formule intambwe ku yindi: tangira ku kibazo cyo mu buzima, ushake imibare, usobanukirwe buri kimenyetso, hanyuma ubikemure wenyine.'],
    ['The situation', 'La situation', 'Ikibazo'], ['The numbers', 'Les nombres', 'Imibare'], ['Why it matters here', 'Pourquoi c’est utile ici', 'Impamvu bifite akamaro hano'],
    ['Understand every character', 'Comprendre chaque caractère', 'Sobanukirwa buri kimenyetso'], ['Your task: solve it step by step', 'Ta tâche : résous pas à pas', 'Umukoro wawe: bikemure intambwe ku yindi'],
    ['What you should understand', 'Ce que tu dois comprendre', 'Ibyo ugomba gusobanukirwa'], ['Practise on your own', 'Entraîne-toi seul', 'Iyitoze wenyine'],
    ['Before using any formula, answer three questions', 'Avant d’utiliser une formule, réponds à trois questions', 'Mbere yo gukoresha formule iyo ari yo yose, subiza ibibazo bitatu'],
    ['What problem am I trying to solve?', 'Quel problème est-ce que je cherche à résoudre ?', 'Ni ikihe kibazo ndimo gukemura?'],
    ['What does each letter or symbol represent?', 'Que représente chaque lettre ou symbole ?', 'Buri nyuguti cyangwa ikimenyetso gisobanura iki?'],
    ['Why is this the correct formula for this problem?', 'Pourquoi est-ce la bonne formule pour ce problème ?', 'Kuki iyi ari yo formule ikwiye kuri iki kibazo?'],
    ['When you can answer these, you understand the formula instead of just memorising it.', 'Si tu sais y répondre, tu comprends la formule au lieu de seulement la mémoriser.', 'Iyo ushobora kubisubiza, uba usobanukiwe formule aho kuyifata mu mutwe gusa.'],
    ['Character', 'Caractère', 'Ikimenyetso'], ['Say it as', 'Se lit', 'Bivugwa'], ['What it means', 'Ce que cela signifie', 'Icyo bisobanura'], ['In our example', 'Dans notre exemple', 'Mu rugero rwacu'],
    ['What we know', 'Ce que l’on sait', 'Ibyo tuzi'], ['Value', 'Valeur', 'Agaciro'], ['What we want', 'Ce que l’on cherche', 'Ibyo dushaka'], ['See the pattern', 'Observe la tendance', 'Reba uko bihinduka'],
    ['The formula is:', 'La formule est :', 'Formule ni:'], ['In plain words:', 'En mots simples :', 'Mu magambo yoroshye:'], ['Picture it:', 'Imagine :', 'Bitekereze utya:'],
    ['How to use this formula every time:', 'Comment utiliser cette formule à chaque fois :', 'Uko ukoresha iyi formule buri gihe:'], ['Watch out:', 'Attention :', 'Witondere:'],
    ['Before calculating, say the situation, the numbers, the formula and the meaning of every symbol.', 'Avant de calculer, dis la situation, les nombres, la formule et le sens de chaque symbole.', 'Mbere yo kubara, vuga ikibazo, imibare, formule n’icyo buri kimenyetso gisobanura.'],
    ['Show the answer and working', 'Voir la réponse et le calcul', 'Erekana igisubizo n’uko cyabonetse'], ['Show the answer', 'Voir la réponse', 'Erekana igisubizo'], ['Check', 'Vérifier', 'Genzura'],
    ['Show this example in the simulation', 'Montrer cet exemple dans la simulation', 'Erekana uru rugero mu igerageza'],
    ['Give the answer with its unit and check that it is sensible for the situation.', 'Donne la réponse avec son unité et vérifie qu’elle est réaliste.', 'Tanga igisubizo n’igipimo cyacyo, urebe ko cyumvikana.'],
    ['Follow the order of operations: brackets first, then powers and roots, then × and ÷, then + and −.', 'Respecte l’ordre des opérations : parenthèses, puis puissances et racines, puis × et ÷, puis + et −.', 'Kurikiza uko ibikorwa bikurikirana: udukubo mbere, hanyuma inshuro n’imizi, hanyuma × na ÷, hanyuma + na −.'],
    ['equals', 'égale', 'bingana na'], ['plus', 'plus', 'wongeyeho'], ['minus', 'moins', 'ukuyemo'], ['times', 'fois', 'gukuba'], ['divided by', 'divisé par', 'kugabanya na'], ['square root of', 'racine carrée de', 'umuzi wa kare wa'],
    ['open bracket', 'parenthèse ouvrante', 'gufungura agakubo'], ['close bracket', 'parenthèse fermante', 'gufunga agakubo'], ['per cent', 'pour cent', 'ijanisha'], ['over (divided by)', 'sur (divisé par)', 'hejuru ya (kugabanya na)'], ['and', 'et', 'na'],
    ['Equals sign: the left side has the same value as the right side. The answer you want is usually on the left.', 'Signe égal : le côté gauche a la même valeur que le côté droit. La réponse cherchée est souvent à gauche.', 'Ikimenyetso bingana: uruhande rw’ibumoso rufite agaciro kamwe n’urw’iburyo. Igisubizo gishakwa gikunze kuba ibumoso.'],
    ['Addition: put the two amounts together.', 'Addition : rassemble les deux quantités.', 'Guteranya: shyira hamwe ingano zombi.'],
    ['Subtraction: take the second amount away from the first.', 'Soustraction : enlève la deuxième quantité de la première.', 'Gukuramo: kuramo ingano ya kabiri kuri iya mbere.'],
    ['Multiplication: repeat the amount that many times.', 'Multiplication : répète la quantité autant de fois.', 'Gukuba: subiramo ingano inshuro zingana zityo.'],
    ['Division: share the first amount into the number of parts given by the second.', 'Division : partage la première quantité en autant de parts que la deuxième.', 'Kugabanya: gabanya ingano ya mbere mo ibice bingana n’iya kabiri.'],
    ['Brackets: work out what is inside first, before anything else.', 'Parenthèses : calcule d’abord ce qui est à l’intérieur.', 'Udukubo: banza ubare ibiri imbere.'],
    ['End of the bracket. Everything inside is worked out first.', 'Fin de la parenthèse. Tout ce qui est dedans se calcule d’abord.', 'Iherezo ry’agakubo. Ibiri imbere byose bibarwa mbere.'],
    ['Fraction bar: divide the top part by the bottom part.', 'Barre de fraction : divise le haut par le bas.', 'Umurongo w’igice: gabanya igice cyo hejuru n’icyo hasi.'],
    ['A comma separates two formulas that are used together.', 'Une virgule sépare deux formules utilisées ensemble.', 'Akitso gatandukanya formule ebyiri zikoreshwa hamwe.'],
    ['Square root: the number that, multiplied by itself, gives the number underneath. √9 = 3 because 3 × 3 = 9.', 'Racine carrée : le nombre qui, multiplié par lui-même, donne le nombre dessous. √9 = 3 car 3 × 3 = 9.', 'Umuzi wa kare: umubare ukubwe ubwawo utanga umubare uri munsi. √9 = 3 kuko 3 × 3 = 9.'],
    ['Pi: a fixed number, about 3.142. It is the circumference of any circle divided by its diameter.', 'Pi : un nombre fixe, environ 3,142 : le périmètre d’un cercle divisé par son diamètre.', 'Pi: umubare udahinduka, hafi 3,142: umuzenguruko w’uruziga ugabanyijwe n’umurambararo.'],
    ['Per cent: out of 100. 25 % means 25 out of every 100.', 'Pour cent : sur 100. 25 % veut dire 25 sur 100.', 'Ijanisha: kuri 100. 25 % bivuga 25 kuri buri 100.'],
    ['A fixed number that is always the same in this formula.', 'Un nombre fixe, toujours le même dans cette formule.', 'Umubare udahinduka muri iyi formule.'],
    // projects
    ['Make something real', 'Fabrique quelque chose de réel', 'Kora ikintu nyacyo'], ['Your goal:', 'Ton objectif :', 'Intego yawe:'], ['Target:', 'Cible :', 'Intego:'], ['Skills you build:', 'Compétences développées :', 'Ubumenyi wubaka:'],
    ['🔮 Predict first: how well will your plan work?', '🔮 Prédis d’abord : ton plan va-t-il bien marcher ?', '🔮 Banza uteganye: gahunda yawe izagenda ite?'], ['— choose —', '— choisir —', '— hitamo —'],
    ['Needs work (under 50)', 'À améliorer (moins de 50)', 'Hakenewe kunoza (munsi ya 50)'], ['Good (50–79)', 'Bien (50–79)', 'Byiza (50–79)'], ['Excellent (80+)', 'Excellent (80+)', 'Byiza cyane (80+)'],
    ['▶ Make it', '▶ Fabriquer', '▶ Bikore'], ['Change the plan and try again', 'Change le plan et réessaie', 'Hindura gahunda wongere ugerageze'], ['Why it matters in real life', 'Pourquoi c’est important', 'Impamvu bifite akamaro mu buzima'],
    ['You need', 'Il te faut', 'Ukeneye'], ['Do it for real at home or school', 'Fais-le pour de vrai à la maison ou à l’école', 'Bikore by’ukuri mu rugo cyangwa ku ishuri'], ['The science behind it', 'La science derrière', 'Siyansi iri inyuma yabyo'],
    ['Open the formulas this project uses:', 'Ouvre les formules utilisées par ce projet :', 'Fungura formule uyu mushinga ukoresha:'], ['Think like a scientist', 'Pense comme un scientifique', 'Tekereza nk’umuhanga'],
    ['1. What did you change, and what happened?', '1. Qu’as-tu changé et que s’est-il passé ?', '1. Wahinduye iki, kandi byagenze bite?'], ['3. How would you make it better in real life?', '3. Comment l’améliorer dans la vraie vie ?', '3. Wabinoza ute mu buzima nyabwo?'],
    ['Your name (for the report)', 'Ton nom (pour le rapport)', 'Izina ryawe (kuri raporo)'], ['Save to my projects', 'Enregistrer dans mes projets', 'Bika mu mishinga yanjye'], ['Download project report', 'Télécharger le rapport', 'Kuramo raporo y’umushinga'],
    ['📤 Submit to my teacher', '📤 Envoyer à mon enseignant', '📤 Ohereza kwa mwarimu'], ['Planning', 'Planification', 'Gutegura'], ['Finished ✓', 'Terminé ✓', 'Byarangiye ✓'],
    ['All classes', 'Toutes les classes', 'Amashuri yose'], ['Search', 'Rechercher', 'Shakisha'], ['Class', 'Classe', 'Ishuri'],
    // homework
    ['Homework and projects', 'Devoirs et projets', 'Imikoro n’imishinga'], ['My homework', 'Mes devoirs', 'Imikoro yanjye'], ['Set new work', 'Donner un nouveau travail', 'Tanga umukoro mushya'],
    ['Type of work', 'Type de travail', 'Ubwoko bw’umukoro'], ['Instructions for students', 'Consignes pour les élèves', 'Amabwiriza ku banyeshuri'], ['Questions per formula', 'Questions par formule', 'Ibibazo kuri buri formule'],
    ['Find a project', 'Chercher un projet', 'Shakisha umushinga'], ['Nothing chosen yet.', 'Rien de choisi pour l’instant.', 'Nta kirahitwamo.'], ['Assign to the class', 'Donner à la classe', 'Ha ishuri uyu mukoro'],
    ['Work I have set', 'Travaux donnés', 'Imikoro natanze'], ['No homework or projects yet.', 'Pas encore de devoirs ni de projets.', 'Nta mukoro cyangwa umushinga uratangwa.'], ['See submissions', 'Voir les rendus', 'Reba ibyoherejwe'],
    ['Submissions', 'Rendus', 'Ibyoherejwe'], ['Start', 'Commencer', 'Tangira'], ['Close', 'Fermer', 'Funga'], ['Review', 'Revoir', 'Subiramo'], ['submitted', 'rendus', 'byoherejwe'],
    ['Your teacher says', 'Ton enseignant dit', 'Mwarimu wawe avuga'], ['Start this project', 'Commencer ce projet', 'Tangira uyu mushinga'], ['Do it again', 'Recommencer', 'Ongera ubikore'],
    ['Study this formula first (Step by step tab)', 'Étudie d’abord cette formule (onglet Pas à pas)', 'Banza wige iyi formule (Intambwe ku yindi)'], ['Your answer', 'Ta réponse', 'Igisubizo cyawe'],
    ['In your own words: what does each letter in the formula stand for, and why is this the right formula?', 'Avec tes mots : que représente chaque lettre et pourquoi est-ce la bonne formule ?', 'Mu magambo yawe: buri nyuguti muri formule isobanura iki, kandi kuki ari yo formule ikwiye?'],
    ['Submit my answers', 'Envoyer mes réponses', 'Ohereza ibisubizo byanjye'], ['Submit again', 'Renvoyer', 'Ongera wohereze'], ['Correct answer', 'Bonne réponse', 'Igisubizo nyacyo'], ['See the working', 'Voir le calcul', 'Reba uko byabazwe'],
    ['Homework: practice questions', 'Devoir : questions d’entraînement', 'Umukoro: ibibazo by’imyitozo'], ['Real-life project', 'Projet de la vie réelle', 'Umushinga wo mu buzima'],
    // translation review
    ['Translation review', 'Relecture des traductions', 'Kugenzura ubusobanuro'], ['Language', 'Langue', 'Ururimi'], ['Show', 'Afficher', 'Erekana'], ['Only drafts still to check', 'Seulement les brouillons à vérifier', 'Iby’agateganyo bitaragenzurwa gusa'],
    ['Save as draft', 'Enregistrer comme brouillon', 'Bika nk’iby’agateganyo'], ['Approve all on this page', 'Tout approuver sur cette page', 'Emeza byose biri kuri uru rupapuro'], ['Summary', 'Résumé', 'Incamake'],
  ];
  const fr = {}, rw = {}; E.forEach(([en, a, b]) => { fr[en] = a; rw[en] = b; });
  CHP.addTr('fr', fr); CHP.addTr('rw', rw);
})();
