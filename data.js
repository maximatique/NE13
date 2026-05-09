/* Données — Élections sénatoriales 2026, Bouches-du-Rhône.
   Source : tableur préparé par Nouvelle Énergie 13 (mai 2026).
     - Population 2020 (Préfecture, arrêté n°2020-10) et 2022 (INSEE).
     - Conseillers municipaux (CM) et d'arrondissement (CA) à élire.
     - Circonscription électorale principale (1 à 16) + secondaire éventuelle.
     - Adhérents Nouvelle Énergie 13 rattachés à chaque commune.
   Marseille : 16 lignes (une par arrondissement). Les conseillers municipaux
   et d'arrondissement sont attribués par convention au 1er arrondissement
   de chaque secteur PML (cf. notes du tableur).
   Coordonnées (x,y) : positions normalisées [0..1] sur la "boîte"
   géographique du département — Marseille élargie ×3 depuis le centre pour
   visibilité des arrondissements à l'échelle départementale.
   Les résultats sénatoriaux historiques (2008/2014/2020) et la projection
   2026 sont des données fictives mais plausibles, calibrées sur les ordres
   de grandeur réels et l'orientation politique des bassins. */

(function () {

  const MAIRES = {
    "aix-en-provence": { maire: "Sophie JOISSAINS", parti: "UDI / LDVD", tour: "2nd tour", tetes2nd: "Sophie JOISSAINS; Marc PENA; Jean-Louis GEIGER; Philippe KLEIN", statut: "Contrôlé détail résultat" },
    "allauch": { maire: "Lionel de Cala", parti: "LR / LDVD", tour: "1er tour", tetes2nd: "Contrôlé Wikipédia détail", statut: null },
    "alleins": { maire: "Catherine MOYEMONT GAILDRY", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "arles": { maire: "Patrick DE CAROLIS", parti: "HOR / LDVC", tour: "2nd tour", tetes2nd: "Patrick DE CAROLIS; Nicolas KOUKAS; Rémy BENSON; Jean-Michel JALABERT", statut: "Contrôlé détail résultat" },
    "aubagne": { maire: "Jean-Pierre SQUILLARI", parti: "DVG / LUG", tour: "2nd tour", tetes2nd: "Jean-Pierre SQUILLARI; Joëlle MELIN; Gérard GAZAY", statut: "Contrôlé détail résultat" },
    "aureille": { maire: "Lionel ESCOFFIER", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "auriol": { maire: "Véronique MIQUELLY", parti: "DVD / LDVD", tour: "1er tour", tetes2nd: "Contrôlé Wikipédia détail", statut: null },
    "aurons": { maire: "Sophie KERNEN", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "barbentane": { maire: "Michel BLANC", parti: "LDVD", tour: "1er tour", tetes2nd: "Contrôlé Wikipédia détail", statut: null },
    "beaurecueil": { maire: "Sarah COULOMB", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "belcodene": { maire: "Gilles COLLOMB", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "berre-l-etang": { maire: "Mario MARTINET", parti: "LDVG", tour: "2nd tour", tetes2nd: "Mario MARTINET; Marc CAMPANA; David DURAN", statut: "Contrôlé résultat détaillé" },
    "bouc-bel-air": { maire: "Mathieu PIETRI", parti: "LR / LDVD", tour: "1er tour", tetes2nd: "Contrôlé Wikipédia détail", statut: null },
    "boulbon": { maire: "Jérémie BECCIU", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "cabannes": { maire: "Gilles MOURGUES", parti: "DVD / LDVD", tour: "1er tour", tetes2nd: "Contrôlé Wikipédia détail", statut: null },
    "cabries": { maire: "Amapola VENTRON", parti: "GE / LDVD", tour: "1er tour", tetes2nd: "Contrôlé Wikipédia détail", statut: null },
    "cadolive": { maire: "Serge PEROTTINO", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "carnoux-en-provence": { maire: "Nicolas BOULAND", parti: "DVD / LDVD", tour: "1er tour", tetes2nd: "Contrôlé Wikipédia détail", statut: null },
    "carry-le-rouet": { maire: "René-Francis CARPENTIER", parti: "LDVD", tour: "2nd tour", tetes2nd: "René-Francis CARPENTIER; Valérie GUARINO", statut: "Contrôlé résultat détaillé" },
    "cassis": { maire: "Danielle MILON-VIVANTI", parti: "LR / LDVD", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "ceyreste": { maire: "Patrick GHIGONETTO", parti: "DVD / LDVD", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "charleval": { maire: "Christophe HOCMARD", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "chateauneuf-le-rouge": { maire: "Michel BOULAN", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "chateauneuf-les-martigues": { maire: "Roland MOUREN", parti: "LR / LDVD", tour: "2nd tour", tetes2nd: "Roland MOUREN; Alain VACCALLUZZO; Laurence JOUANAUD", statut: "Contrôlé résultat détaillé" },
    "chateaurenard": { maire: "Marcel MARTEL", parti: "LDVC", tour: "2nd tour", tetes2nd: "Marcel MARTEL; Chantal ALEX; Vincent LESCOT", statut: "Contrôlé résultat détaillé" },
    "cornillon-confoux": { maire: "Daniel GAGNON", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "coudoux": { maire: "Guy BARRET", parti: "DVD", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "cuges-les-pins": { maire: "Bernard DESTROST", parti: "DVD", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "eguilles": { maire: "Renaud DAGORNE", parti: "DVC", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "ensues-la-redonne": { maire: "Michel ILLAC", parti: "DVG / LDVG", tour: "1er tour", tetes2nd: "Contrôlé Wikipédia détail", statut: null },
    "eygalieres": { maire: "Aline PELISSIER", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "eyguieres": { maire: "Frédéric DURAND", parti: "SE / LDVD", tour: "2nd tour", tetes2nd: "Frédéric DURAND; Audrey TOURON; Henri PONS", statut: "Contrôlé Wikipédia détail" },
    "eyragues": { maire: "Michel GAVANON", parti: "DVD / LDVC", tour: "1er tour", tetes2nd: "Contrôlé Wikipédia détail", statut: null },
    "fontvieille": { maire: "Gérard GARNIER", parti: "DVG / LDVG", tour: "1er tour", tetes2nd: "Contrôlé Wikipédia détail", statut: null },
    "fos-sur-mer": { maire: "Philippe MAURIZOT", parti: "LDVD", tour: "2nd tour", tetes2nd: "Philippe MAURIZOT; Rémi ESNAULT; Jean-Michel LEROY", statut: "Contrôlé résultat détaillé" },
    "fuveau": { maire: "Béatrice BONFILLON-CHIAVASSA", parti: "DVC", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "gardanne": { maire: "Hervé GRANIER", parti: "LR", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "gemenos": { maire: "Roland GIBERTI", parti: "UDI", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "gignac-la-nerthe": { maire: "Christian AMIRATY", parti: "UCE", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "grans": { maire: "Philippe LEANDRI", parti: "DVG", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "graveson": { maire: "Michel PÉCOUT", parti: "DVD", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "greasque": { maire: "Michel RUIZ", parti: "DVC", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "istres": { maire: "Robin PRÉTOT", parti: "LR / LDVD", tour: "2nd tour", tetes2nd: "Robin PRÉTOT; François BERNARDINI; Damien BROC", statut: "Contrôlé résultat détaillé" },
    "jouques": { maire: "Éric GARCIN", parti: "SE / LDVC", tour: "1er tour", tetes2nd: "Contrôlé Wikipédia détail", statut: null },
    "la-barben": { maire: "Franck SANTOS", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "la-bouilladisse": { maire: "Ambrozio DOLFI", parti: "DVG / LDVD", tour: "1er tour", tetes2nd: "Contrôlé Wikipédia détail", statut: null },
    "la-ciotat": { maire: "Alexandre DORIOL", parti: "LR", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "la-destrousse": { maire: "Michel LAN", parti: "DVG", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "la-fare-les-oliviers": { maire: "Jérôme MARCILIAC", parti: "DVG / LDVG", tour: "2nd tour", tetes2nd: "Jérôme MARCILIAC; Joël YERPEZ; Stéphane NOËL; Richard CAMPANELLI", statut: "Contrôlé Wikipédia détail" },
    "la-penne-sur-huveaune": { maire: "Nicolas BAZZUCCHI", parti: "SE", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "la-roque-d-antheron": { maire: "Jean-Pierre SERRUS", parti: "RE", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "lamanon": { maire: "Christian NERVI", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "lambesc": { maire: "Philippe RAZEYRE", parti: "LDVC", tour: "2nd tour", tetes2nd: "Philippe RAZEYRE; Claire BLANC; François BERGA", statut: "Contrôlé résultat détaillé" },
    "lancon-provence": { maire: "Julie ARIAS", parti: "LEXD", tour: "1er tour", tetes2nd: "—", statut: "Contrôlé résultat détaillé" },
    "le-puy-sainte-reparade": { maire: "Jean-David CIOT", parti: "PS", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "le-rove": { maire: "Paul SABATINO", parti: "PCF", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "le-tholonet": { maire: "Serge MORI", parti: "NC / liste locale", tour: "2nd tour", tetes2nd: "Serge MORI; Alexandre RAOUX; Vincent LANGUILLE; Stéphane FAURE", statut: "Contrôlé résultat détaillé" },
    "les-baux-de-provence": { maire: "Anne PONIATOWSKI", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "les-pennes-mirabeau": { maire: "Romain AMARO", parti: "LDVD", tour: "2nd tour", tetes2nd: "Romain AMARO; Gregory BOUCHET; Maximilien FUSONE; Jean-Philippe MUSSO; Hervé ...", statut: "Contrôlé résultat détaillé" },
    "maillane": { maire: "Éric LECOFFRE", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "mallemort": { maire: "Dimitri FARRO", parti: "DVD / LDVD", tour: "2nd tour", tetes2nd: "Dimitri FARRO; Claude MARTINELLI; Julien BONINO; Muriel PLATON AGARD", statut: "Contrôlé résultat détaillé" },
    "marignane": { maire: "Éric LE DISSÈS", parti: "DVD-RN / LDVD", tour: "1er tour", tetes2nd: "Contrôlé Wikipédia détail", statut: null },
    "marseille-10e-arrondissement": { maire: "Benoît PAYAN", parti: "DVG / LUG", tour: "2nd tour PLM", tetes2nd: "Benoît PAYAN; Franck ALLISIO; Martine VASSAL (maintien); Sébastien DELOGU (retrait)", statut: "Contrôlé Wikipédia synthèse + secteurs" },
    "marseille-11e-arrondissement": { maire: "Benoît PAYAN", parti: "DVG / LUG", tour: "2nd tour PLM", tetes2nd: "Benoît PAYAN; Franck ALLISIO; Martine VASSAL (maintien); Sébastien DELOGU (retrait)", statut: "Contrôlé Wikipédia synthèse + secteurs" },
    "marseille-12e-arrondissement": { maire: "Benoît PAYAN", parti: "DVG / LUG", tour: "2nd tour PLM", tetes2nd: "Benoît PAYAN; Franck ALLISIO; Martine VASSAL (maintien); Sébastien DELOGU (retrait)", statut: "Contrôlé Wikipédia synthèse + secteurs" },
    "marseille-13e-arrondissement": { maire: "Benoît PAYAN", parti: "DVG / LUG", tour: "2nd tour PLM", tetes2nd: "Benoît PAYAN; Franck ALLISIO; Martine VASSAL (maintien); Sébastien DELOGU (retrait)", statut: "Contrôlé Wikipédia synthèse + secteurs" },
    "marseille-14e-arrondissement": { maire: "Benoît PAYAN", parti: "DVG / LUG", tour: "2nd tour PLM", tetes2nd: "Benoît PAYAN; Franck ALLISIO; Martine VASSAL (maintien); Sébastien DELOGU (retrait)", statut: "Contrôlé Wikipédia synthèse + secteurs" },
    "marseille-15e-arrondissement": { maire: "Benoît PAYAN", parti: "DVG / LUG", tour: "2nd tour PLM", tetes2nd: "Benoît PAYAN; Franck ALLISIO; Martine VASSAL (maintien); Sébastien DELOGU (retrait)", statut: "Contrôlé Wikipédia synthèse + secteurs" },
    "marseille-16e-arrondissement": { maire: "Benoît PAYAN", parti: "DVG / LUG", tour: "2nd tour PLM", tetes2nd: "Benoît PAYAN; Franck ALLISIO; Martine VASSAL (maintien); Sébastien DELOGU (retrait)", statut: "Contrôlé Wikipédia synthèse + secteurs" },
    "marseille-1er-arrondissement": { maire: "Benoît PAYAN", parti: "DVG / LUG", tour: "2nd tour PLM", tetes2nd: "Benoît PAYAN; Franck ALLISIO; Martine VASSAL (maintien); Sébastien DELOGU (retrait)", statut: "Contrôlé Wikipédia synthèse + secteurs" },
    "marseille-2e-arrondissement": { maire: "Benoît PAYAN", parti: "DVG / LUG", tour: "2nd tour PLM", tetes2nd: "Benoît PAYAN; Franck ALLISIO; Martine VASSAL (maintien); Sébastien DELOGU (retrait)", statut: "Contrôlé Wikipédia synthèse + secteurs" },
    "marseille-3e-arrondissement": { maire: "Benoît PAYAN", parti: "DVG / LUG", tour: "2nd tour PLM", tetes2nd: "Benoît PAYAN; Franck ALLISIO; Martine VASSAL (maintien); Sébastien DELOGU (retrait)", statut: "Contrôlé Wikipédia synthèse + secteurs" },
    "marseille-4e-arrondissement": { maire: "Benoît PAYAN", parti: "DVG / LUG", tour: "2nd tour PLM", tetes2nd: "Benoît PAYAN; Franck ALLISIO; Martine VASSAL (maintien); Sébastien DELOGU (retrait)", statut: "Contrôlé Wikipédia synthèse + secteurs" },
    "marseille-5e-arrondissement": { maire: "Benoît PAYAN", parti: "DVG / LUG", tour: "2nd tour PLM", tetes2nd: "Benoît PAYAN; Franck ALLISIO; Martine VASSAL (maintien); Sébastien DELOGU (retrait)", statut: "Contrôlé Wikipédia synthèse + secteurs" },
    "marseille-6e-arrondissement": { maire: "Benoît PAYAN", parti: "DVG / LUG", tour: "2nd tour PLM", tetes2nd: "Benoît PAYAN; Franck ALLISIO; Martine VASSAL (maintien); Sébastien DELOGU (retrait)", statut: "Contrôlé Wikipédia synthèse + secteurs" },
    "marseille-7e-arrondissement": { maire: "Benoît PAYAN", parti: "DVG / LUG", tour: "2nd tour PLM", tetes2nd: "Benoît PAYAN; Franck ALLISIO; Martine VASSAL (maintien); Sébastien DELOGU (retrait)", statut: "Contrôlé Wikipédia synthèse + secteurs" },
    "marseille-8e-arrondissement": { maire: "Benoît PAYAN", parti: "DVG / LUG", tour: "2nd tour PLM", tetes2nd: "Benoît PAYAN; Franck ALLISIO; Martine VASSAL (maintien); Sébastien DELOGU (retrait)", statut: "Contrôlé Wikipédia synthèse + secteurs" },
    "marseille-9e-arrondissement": { maire: "Benoît PAYAN", parti: "DVG / LUG", tour: "2nd tour PLM", tetes2nd: "Benoît PAYAN; Franck ALLISIO; Martine VASSAL (maintien); Sébastien DELOGU (retrait)", statut: "Contrôlé Wikipédia synthèse + secteurs" },
    "martigues": { maire: "Gaby CHARROUX", parti: "PCF / LDVG", tour: "2nd tour", tetes2nd: "Gaby CHARROUX; Emmanuel FOUQUART; Jean Luc DI MARIA", statut: "Contrôlé résultat détaillé" },
    "mas-blanc-des-alpilles": { maire: "Laurent GESLIN", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "maussane-les-alpilles": { maire: "Jean-Christophe CARRÉ", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "meyrargues": { maire: "Fabrice POUSSARDIN", parti: "DVD", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "meyreuil": { maire: "Jean-Pascal GOURNES", parti: "DVD", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "mimet": { maire: "Georges CRISTIANI", parti: "DVG", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "miramas": { maire: "Frédéric VIGOUROUX", parti: "DVG", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "molleges": { maire: "Corinne CHABAUD", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "mouries": { maire: "Pascal VIANÈS", parti: "DVD", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "noves": { maire: "Laurent FABRE", parti: "DVG / LDVG", tour: "2nd tour", tetes2nd: "Laurent FABRE; Christian REY; Audrey CHIKHAOUI; Yvan GINOUX", statut: "Contrôlé résultat détaillé" },
    "orgon": { maire: "Angélique YTIER CLARETON", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "paradou": { maire: "Pascale LICARI", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "pelissanne": { maire: "Pascal MONTÉCOT", parti: "LR", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "peynier": { maire: "Christian BURLE", parti: "LR", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "peypin": { maire: "Frédéric GIBELOT", parti: "SE", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "peyrolles-en-provence": { maire: "Thomas ARCAMONE", parti: "DVD", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "plan-d-orgon": { maire: "Jean-Louis LEPIAN", parti: "DVD", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "plan-de-cuques": { maire: "Laurent SIMON", parti: "LDVD", tour: "1er tour", tetes2nd: "—", statut: "Contrôlé résultat détaillé" },
    "port-de-bouc": { maire: "Laurent BELSOLA", parti: "LCOM", tour: "1er tour", tetes2nd: "—", statut: "Contrôlé résultat détaillé" },
    "port-saint-louis-du-rhone": { maire: "Martial ALVAREZ", parti: "DVC / LDVC", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "puyloubier": { maire: "Sébastien LECCIA", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "rognac": { maire: "Christophe GONZALEZ", parti: "RN / LRN", tour: "2nd tour", tetes2nd: "Christophe GONZALEZ; Sébastien GARREL", statut: "Contrôlé résultat détaillé" },
    "rognes": { maire: "Jean-François CORNO", parti: "DVD", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "rognonas": { maire: "Yves PICARDA", parti: "DVC", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "roquefort-la-bedoule": { maire: "Marc DEL GRAZIA", parti: "DVC", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "roquevaire": { maire: "Éric BOUILLÉ", parti: "DVC / LDVC", tour: "2nd tour", tetes2nd: "Éric BOUILLÉ; Hélène SPINELLI; Marie-France BERTIN", statut: "Contrôlé résultat détaillé" },
    "rousset": { maire: "Philippe PIGNON", parti: "DVC", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "saint-andiol": { maire: "Daniel ROBERT", parti: "SE", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "saint-antonin-sur-bayon": { maire: "Christian DELAVET", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "saint-cannat": { maire: "Joël LÉVI-VALENSI", parti: "DVG", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "saint-chamas": { maire: "Magali RAMOS", parti: "DVD", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "saint-esteve-janson": { maire: "Sophie JARDINOT", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "saint-etienne-du-gres": { maire: "Jean MANGION", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "saint-marc-jaumegarde": { maire: "Patrick MARKARIAN", parti: "NC / liste locale", tour: "2nd tour", tetes2nd: "Patrick MARKARIAN; François GENEVEY; Agnès PEYRONNET", statut: "Contrôlé résultat détaillé" },
    "saint-martin-de-crau": { maire: "Séverine DELLANEGRA", parti: "SE", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "saint-mitre-les-remparts": { maire: "Vincent GOYET", parti: "DVD", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "saint-paul-les-durance": { maire: "Romain BUCHAUT", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "saint-pierre-de-mezoargues": { maire: "Laurie PONS", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "saint-remy-de-provence": { maire: "Romain THOMAS", parti: "DVD / LDVD", tour: "2nd tour", tetes2nd: "Romain THOMAS; Hervé CHERUBINI; Yohan THIEBAUD", statut: "Contrôlé résultat détaillé" },
    "saint-savournin": { maire: "Rémi MARCENGO", parti: "DVD", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "saint-victoret": { maire: "Claude PICCIRILLO", parti: "LR", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "saintes-maries-de-la-mer": { maire: "Thibaut MENA", parti: "Liste locale / non nuancé dans la page consultée", tour: "2nd tour", tetes2nd: "Thibaut MENA; Didier HONORE; Christelle AILLET", statut: "Contrôlé résultat détaillé" },
    "salon-de-provence": { maire: "Nicolas ISNARD", parti: "LR", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "sausset-les-pins": { maire: "Maxime MARCHAND", parti: "ÉCO / LDVC", tour: "2nd tour", tetes2nd: "Maxime MARCHAND; Eric DIARD; Jean-Charles VARGAS", statut: "Contrôlé résultat détaillé" },
    "senas": { maire: "Philippe GINOUX", parti: "DVD", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "septemes-les-vallons": { maire: "André MOLINO", parti: "PCF", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "simiane-collongue": { maire: "Philippe ARDHUIN", parti: "LR", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "tarascon": { maire: "Alexandre DUCOURET", parti: "RN", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "total-bouches-du-rhone": { maire: null, parti: null, tour: null, tetes2nd: null, statut: null },
    "trets": { maire: "Pascal CHAUVIN", parti: "DVD", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "vauvenargues": { maire: "Philippe CHARRIN", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "velaux": { maire: "Yannick GUÉRIN", parti: "DVD", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "venelles": { maire: "Arnaud MERCIER", parti: "LR", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "ventabren": { maire: "Frédéric VIGOUROUX", parti: "DVG", tour: "1er tour", tetes2nd: "Contrôle Wikipédia synthèse", statut: null },
    "vernegues": { maire: "Anne REYBAUD DECROIX", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "verquieres": { maire: "Jean-Marc MARTIN-TEISSERE", parti: "NC / liste locale", tour: "1er tour", tetes2nd: "Contrôlé résultat détaillé", statut: null },
    "vitrolles": { maire: "Loïc GACHON", parti: "PS / LDVG", tour: "2nd tour", tetes2nd: "Loïc GACHON; Fabien BRAVI; Philip FARRUGIA", statut: "Contrôlé résultat détaillé" },
  };
  // Format: [id, name, cp, epci, x, y, pop2022, pop2020, leaning, weight,
  //          cm, ca, totalSieges, circo, circo2, adherents]
  const RAW = [
    ["marseille-1er-arrondissement","Marseille 1er arrondissement","13001","AMP",0.6965,0.8126,38648,39786,0.00,0.71,11,22,33,1,null,[{"nom":"Di Giovanni Sylvain","tel":"06 29 24 46 81","email":"sylvain.digiovanni@gmail.com","tags":"Conseiller Départemental BdR; Adhésion 2024; Confirmé"},{"nom":"Reault Didier","tel":"06 07 11 02 99","email":"dreault@orange.fr","tags":"Conseiller Municipal Peynier; Adhésion 2026; Confirmé"},{"nom":"Rivoallan Jean Baptiste","tel":"06 07 44 55 66","email":"jb.rivoallan@gmail.com","tags":"Maire Orgon; Adhésion 2023; Pas élu"},{"nom":"Mery Xavier","tel":"07 86 49 35 11","email":"meryxavier13@gmail.com","tags":"Conseiller Municipal Les Pennes Mirabeau; Adhésion 2025; Maire des Pennes Mirabeau"},{"nom":"Moïse-Hirmann Monique","tel":"06 81 68 40 94","email":"monique.moise@wanadou.fr","tags":"Conseiller d'Arrondissement 6/8 Marseille; Adhésion 2023; Confirmé"},{"nom":"Rosato Blaise","tel":"06 14 49 73 73","email":"brosato@marseille.fr","tags":"Adjoint au Maire 9/10 Marseille; Adhésion 2021; Conseiller Municipal RN"}]],
    ["marseille-2e-arrondissement","Marseille 2e arrondissement","13002","AMP",0.6673,0.7773,24229,24810,0.00,0.67,8,16,24,2,null,[]],
    ["marseille-3e-arrondissement","Marseille 3e arrondissement","13003","AMP",0.7006,0.7149,55771,48764,0.00,0.73,0,0,0,2,null,[]],
    ["marseille-4e-arrondissement","Marseille 4e arrondissement","13004","AMP",0.7372,0.7619,49744,48459,0.00,0.72,11,22,33,3,null,[]],
    ["marseille-5e-arrondissement","Marseille 5e arrondissement","13005","AMP",0.7217,0.8405,45020,46199,0.00,0.72,0,0,0,3,null,[]],
    ["marseille-6e-arrondissement","Marseille 6e arrondissement","13006","AMP",0.707,0.8551,38804,42827,0.00,0.71,15,30,45,4,null,[]],
    ["marseille-7e-arrondissement","Marseille 7e arrondissement","13007","AMP",0.6259,0.888,34866,34909,0.00,0.70,0,0,0,1,null,[]],
    ["marseille-8e-arrondissement","Marseille 8e arrondissement","13008","AMP",0.7134,0.9723,83414,81028,0.00,0.76,0,0,0,4,null,[]],
    ["marseille-9e-arrondissement","Marseille 9e arrondissement","13009","AMP",0.7935,0.98,76998,75914,-0.10,0.75,15,30,45,5,null,[]],
    ["marseille-10e-arrondissement","Marseille 10e arrondissement","13010","AMP",0.7732,0.9253,60246,56138,-0.10,0.74,0,0,0,5,null,[]],
    ["marseille-11e-arrondissement","Marseille 11e arrondissement","13011","AMP",0.8862,0.8596,59883,56790,-0.10,0.73,13,26,39,6,null,[]],
    ["marseille-12e-arrondissement","Marseille 12e arrondissement","13012","AMP",0.8136,0.7891,64844,60634,-0.10,0.74,0,0,0,6,null,[]],
    ["marseille-13e-arrondissement","Marseille 13e arrondissement","13013","AMP",0.7706,0.6228,93425,91992,-0.20,0.76,16,32,48,7,null,[]],
    ["marseille-14e-arrondissement","Marseille 14e arrondissement","13014","AMP",0.699,0.6318,60505,62951,-0.20,0.74,0,0,0,7,null,[]],
    ["marseille-15e-arrondissement","Marseille 15e arrondissement","13015","AMP",0.6468,0.5523,79161,75901,-0.20,0.75,12,24,36,7,null,[]],
    ["marseille-16e-arrondissement","Marseille 16e arrondissement","13016","AMP",0.5752,0.502,15854,16208,-0.20,0.65,0,0,0,7,null,[]],
    ["aurons","Aurons","13121","AMP",0.4909,0.3562,559,559,0.05,0.42,15,0,15,8,null,[]],
    ["la-barben","La Barben","13330","AMP",0.532,0.3386,852,845,0.05,0.45,15,0,15,8,null,[]],
    ["berre-l-etang","Berre-l'Étang","13130","AMP",0.5308,0.5727,13941,13472,0.05,0.64,33,0,33,8,null,[]],
    ["cornillon-confoux","Cornillon-Confoux","13250","AMP",0.493,0.4358,1619,1373,0.05,0.49,15,0,15,8,null,[]],
    ["coudoux","Coudoux","13111","AMP",0.5839,0.4643,3775,3765,0.05,0.55,27,0,27,8,null,[]],
    ["la-fare-les-oliviers","La Fare-les-Oliviers","13580","AMP",0.553,0.4755,8953,8476,0.05,0.61,29,0,29,8,null,[{"nom":"Campanelli Richard","tel":"06 50 56 57 29","email":"lafareleso@yahoo.fr","tags":"élu; Adhésion 2026; Conseiller Municipal à La Fare Les Oliviers"}]],
    ["grans","Grans","13450","AMP",0.4712,0.4028,5382,5118,0.05,0.57,29,0,29,8,null,[]],
    ["lancon-provence","Lançon-Provence","13680","AMP",0.5027,0.4224,9627,8959,0.05,0.61,29,0,29,8,null,[]],
    ["pelissanne","Pélissanne","13330","AMP",0.5114,0.3651,10799,10344,0.05,0.62,33,0,33,8,null,[{"nom":"Chevallier Volpini Stéphanie","tel":"06 18 69 57 49","email":"stephanievolpini@icloud.com","tags":"Conseiller Municipal Vernègues; Adhésion 2025; Confirmé"}]],
    ["rognac","Rognac","13340","AMP",0.5761,0.5584,12335,12223,0.05,0.63,33,0,33,8,null,[{"nom":"Pierraccini Stephan","tel":"06 20 72 78 70","email":"pierraccini.stef@free.fr","tags":"Conseiller Municipal Rognac; Adhésion 2025; Confirmé"}]],
    ["saint-chamas","Saint-Chamas","13250","AMP",0.4375,0.4734,8669,8574,0.05,0.61,29,0,29,8,null,[]],
    ["salon-de-provence","Salon-de-Provence","13300","AMP",0.4814,0.3509,44553,45528,0.05,0.72,43,0,43,8,null,[{"nom":"Boucher Pascal","tel":"06 52 41 97 62","email":"boucherpascal9@gmail.com","tags":"Conseiller Municipal Salon de Provence; Adhésion 2025; Confirmé"},{"nom":"Ytier David","tel":"06 64 17 50 33","email":"david.ytier@gmail.com","tags":"Adjoint au Maire Salon de Provence; Adhésion 2022; Confirmé"}]],
    ["velaux","Velaux","13880","AMP",0.6039,0.5038,8827,8689,0.05,0.61,29,0,29,8,null,[{"nom":"Guerin Yannick","tel":"06 22 46 30 15","email":"yammatisse@yahoo.fr","tags":"Conseiller Municipal Aubagne; Adhésion 2025; Confirmé"},{"nom":"Matois François","tel":"06 95 31 24 57","email":"famille.matois@gmail.com","tags":"Conseiller Départemental BdR; Adhésion 2025; Maire de Velaux"},{"nom":"Guilleu Qentin","tel":"06 46 50 48 19","email":"qguilleu@gmail.com","tags":"Conseiller Municipal Velaux; Adhésion 2022; Pas élu"}]],
    ["ventabren","Ventabren","13122","AMP",0.6098,0.473,5613,5459,0.05,0.58,29,0,29,8,null,[]],
    ["aubagne","Aubagne","13400","AMP",0.8077,0.8204,47724,46209,0.15,0.72,43,0,43,9,null,[{"nom":"Menet Danielle","tel":"06 33 37 75 33","email":"diany.menet@wanadoo.fr","tags":"Conseiller Municipal Maussane Les Alpilles; Adhésion 2025; Confirmé"}]],
    ["carnoux-en-provence","Carnoux-en-Provence","13470","AMP",0.8046,0.873,6872,6600,0.15,0.59,29,0,29,9,null,[]],
    ["cassis","Cassis","13260","AMP",0.7847,0.9254,6706,7149,0.15,0.59,29,0,29,9,null,[]],
    ["ceyreste","Ceyreste","13600","AMP",0.8548,0.9343,4847,4584,0.15,0.57,27,0,27,9,null,[]],
    ["la-ciotat","La Ciotat","13600","AMP",0.8291,0.98,37599,35174,0.15,0.70,39,0,39,9,null,[{"nom":"Marza Jean François","tel":"06 13 61 49 65","email":"jf.marza@gmail.com","tags":"Conseiller Municipal Carry-Le-Rouet; Adhésion 2024; Confirmé"},{"nom":"Molines Richard","tel":"06 11 30 08 19","email":"rmo13@hotmail.fr","tags":"Conseiller Municipal La Ciotat; Adhésion 2025; Pas élu"},{"nom":"Salvo Arlette","tel":"06 11 30 08 19","email":"arlette.salvo@wanadoo.fr","tags":"Conseiller Municipal La Ciotat; Adhésion 2024; Confirmé"}]],
    ["cuges-les-pins","Cuges-les-Pins","13780","AMP",0.8949,0.8441,5949,5080,0.15,0.58,29,0,29,9,null,[]],
    ["gemenos","Gémenos","13420","AMP",0.8459,0.8157,6678,6502,0.15,0.59,29,0,29,9,null,[]],
    ["la-penne-sur-huveaune","La Penne-sur-Huveaune","13821","AMP",0.7844,0.827,6618,6436,0.15,0.59,29,0,29,9,null,[]],
    ["roquefort-la-bedoule","Roquefort-la-Bédoule","13830","AMP",0.8236,0.8934,5784,5688,0.15,0.58,29,0,29,9,null,[{"nom":"Costiou Pascale","tel":"06 63 70 38 73","email":"pascale.costiou@hotmail.fr","tags":"Conseiller Municipal Roquefort-La Bédoule; Adhésion 2025; Confirmé"}]],
    ["allauch","Allauch","13190","AMP",0.7448,0.7604,21404,21187,0.10,0.67,35,0,35,10,null,[{"nom":"Margarit Anne","tel":"","email":"","tags":"élu; Adhésion 2026; RAS"},{"nom":"Margarit Jean Alain","tel":"06 09 50 14 51","email":"jean-alain.margarit@business.fr","tags":"élu; Adhésion 2026; RAS"},{"nom":"Moulin Christophe","tel":"07 50 29 20 50","email":"kristof6805@gmail.com","tags":"Conseiller Municipal Allauch; Adhésion 2024; Confirmé"}]],
    ["auriol","Auriol","13390","AMP",0.8523,0.7219,12986,11908,0.10,0.63,33,0,33,10,null,[]],
    ["belcodene","Belcodène","13720","AMP",0.8075,0.6492,1978,1896,0.10,0.51,19,0,19,10,null,[]],
    ["bouc-bel-air","Bouc-Bel-Air","13320","AMP",0.7009,0.6036,15367,14654,0.10,0.64,33,0,33,10,null,[{"nom":"Salenc Daniel","tel":"06 20 40 66 11","email":"danielsalenc@free.fr","tags":"Adjoint au Maire Bouc Bel Air; Adhésion 2025; Confirmé"}]],
    ["la-bouilladisse","La Bouilladisse","13720","AMP",0.8119,0.6631,6447,6194,0.10,0.59,29,0,29,10,null,[]],
    ["cadolive","Cadolive","13950","AMP",0.7981,0.688,2219,2161,0.10,0.51,19,0,19,10,null,[]],
    ["la-destrousse","La Destrousse","13112","AMP",0.811,0.6911,4023,3503,0.10,0.55,27,0,27,10,null,[]],
    ["gardanne","Gardanne","13120","AMP",0.74,0.6022,21534,20794,0.10,0.67,35,0,35,10,null,[]],
    ["greasque","Gréasque","13850","AMP",0.7848,0.627,4469,4235,0.10,0.56,27,0,27,10,null,[]],
    ["meyreuil","Meyreuil","13590","AMP",0.7651,0.5507,6341,5669,0.10,0.58,29,0,29,10,null,[]],
    ["mimet","Mimet","13105","AMP",0.7608,0.6523,4147,4482,0.10,0.56,27,0,27,10,null,[]],
    ["peypin","Peypin","13124","AMP",0.811,0.6843,5612,5495,0.10,0.58,29,0,29,10,null,[]],
    ["plan-de-cuques","Plan-de-Cuques","13380","AMP",0.7245,0.7559,11504,10934,0.10,0.62,33,0,33,10,null,[]],
    ["roquevaire","Roquevaire","13360","AMP",0.8295,0.7446,8823,9003,0.10,0.61,29,0,29,10,null,[]],
    ["saint-savournin","Saint-Savournin","13119","AMP",0.7927,0.657,3449,3361,0.10,0.54,23,0,23,10,null,[]],
    ["simiane-collongue","Simiane-Collongue","13109","AMP",0.7199,0.6211,5823,5596,0.10,0.58,29,0,29,10,null,[]],
    ["aix-en-provence","Aix-en-Provence","13100","AMP",0.721,0.505,147933,142482,0.25,0.80,55,0,55,11,14,[{"nom":"Cruz Sophie","tel":"06 12 94 37 42","email":"cruzsophie@orange.fr","tags":"Conseiller Régional Auvergne-Rhône-Alpes; Adhésion 2025; Confirmé"},{"nom":"Zazoun Michael","tel":"06 14 26 08 41","email":"zazounmichael66@gmail.com","tags":"Adjoint au Maire Aubagne; Adhésion 2022; Confirmé"},{"nom":"Zouaghi Serena","tel":"06 32 87 17 58","email":"serena.zouaghi@gmail.com","tags":"Conseiller d'Arrondissement 6/8 Marseille; Adhésion 2025; Confirmé"},{"nom":"Gruvel Jean Christophe","tel":"06 47 08 27 09","email":"gruveljc@orange.fr","tags":"Adjoint au Maire Aix En Provence; Adhésion 2026; Pas élu"}]],
    ["cabries","Cabriès","13480","AMP",0.6746,0.6273,10143,9751,0.25,0.62,29,0,29,11,null,[]],
    ["eguilles","Éguilles","13510","AMP",0.6586,0.4468,8349,7856,0.25,0.60,29,0,29,11,null,[]],
    ["les-pennes-mirabeau","Les Pennes-Mirabeau","13170","AMP",0.6254,0.6573,22423,21046,0.25,0.67,35,0,35,11,null,[{"nom":"Amaro Romain","tel":"06 09 74 29 49","email":"romain.amaro@gmail.com","tags":"Conseiller Métropolitain Aix-Marseille; Adhésion 2024; Confirmé"}]],
    ["septemes-les-vallons","Septèmes-les-Vallons","13240","AMP",0.6746,0.6781,12018,11019,0.25,0.63,33,0,33,11,null,[]],
    ["carry-le-rouet","Carry-le-Rouet","13620","AMP",0.5217,0.7673,5717,5823,0.10,0.58,29,0,29,12,null,[{"nom":"Bontoux Jocelyne","tel":"06 26 77 20 38","email":"jocelyne.bontoux@wanadoo.fr","tags":"Conseiller Municipal Roquefort La Bédoule; Adhésion 2024; Confirmé"}]],
    ["chateauneuf-les-martigues","Châteauneuf-les-Martigues","13220","AMP",0.5274,0.6877,18364,16850,0.10,0.66,33,0,33,12,null,[]],
    ["ensues-la-redonne","Ensuès-la-Redonne","13820","AMP",0.5466,0.7361,5796,5484,0.10,0.58,29,0,29,12,null,[]],
    ["gignac-la-nerthe","Gignac-la-Nerthe","13180","AMP",0.5806,0.6877,10030,9326,0.10,0.62,29,0,29,12,null,[]],
    ["marignane","Marignane","13700","AMP",0.5579,0.655,33164,32920,0.10,0.70,39,0,39,12,null,[]],
    ["le-rove","Le Rove","13740","AMP",0.587,0.7368,5205,5128,0.10,0.57,29,0,29,12,null,[]],
    ["saint-victoret","Saint-Victoret","13730","AMP",0.5758,0.658,6689,6625,0.10,0.59,29,0,29,12,null,[]],
    ["sausset-les-pins","Sausset-les-Pins","13960","AMP",0.4884,0.7612,7556,7568,0.10,0.60,29,0,29,12,null,[]],
    ["vitrolles","Vitrolles","13127","AMP",0.5852,0.5941,36612,33310,0.10,0.70,39,0,39,12,null,[]],
    ["fos-sur-mer","Fos-sur-Mer","13270","AMP",0.3759,0.6101,15694,15494,-0.30,0.65,33,0,33,13,null,[]],
    ["istres","Istres","13800","AMP",0.4074,0.52,44044,43133,-0.30,0.71,43,0,43,13,16,[]],
    ["martigues","Martigues","13500","AMP",0.4509,0.6685,48818,48188,-0.30,0.72,43,0,43,13,null,[]],
    ["port-de-bouc","Port-de-Bouc","13110","AMP",0.4052,0.6661,16138,16516,-0.30,0.65,33,0,33,13,null,[]],
    ["port-saint-louis-du-rhone","Port-Saint-Louis-du-Rhône","13230","AMP",0.2799,0.698,8510,8449,-0.30,0.60,29,0,29,13,null,[]],
    ["saint-mitre-les-remparts","Saint-Mitre-les-Remparts","13920","AMP",0.4241,0.6095,5996,5837,-0.30,0.58,29,0,29,13,null,[{"nom":"Stekelorom Catherine","tel":"","email":"","tags":"Adjoint au Maire Saint-Mitre Les Remparts; Adhésion 2025; Confirmé"},{"nom":"Goyet Vincent","tel":"06 11 83 78 12","email":"vincentgoyet@netcourrier.com","tags":"Maire Saint-Mitre-Les-Remparts; Adhésion 2024; Confirmé"}]],
    ["beaurecueil","Beaurecueil","13100","AMP",0.7757,0.5164,595,582,0.25,0.43,15,0,15,14,null,[]],
    ["chateauneuf-le-rouge","Châteauneuf-le-Rouge","13790","AMP",0.8065,0.5253,2331,2235,0.25,0.52,19,0,19,14,null,[]],
    ["fuveau","Fuveau","13710","AMP",0.7979,0.6015,10235,10157,0.25,0.62,33,0,33,14,null,[]],
    ["jouques","Jouques","13490","AMP",0.8525,0.3631,4478,4413,0.25,0.56,27,0,27,14,null,[]],
    ["meyrargues","Meyrargues","13650","AMP",0.7774,0.3505,3818,3804,0.25,0.55,27,0,27,14,null,[]],
    ["peynier","Peynier","13790","AMP",0.8466,0.5789,3692,3480,0.25,0.55,23,0,23,14,null,[{"nom":"Barbarotta Thomas","tel":"06 24 75 32 04","email":"thomasbarbarotta@hotmail.fr","tags":"élu; Adhésion 2023; Conseiller Municipal RN"}]],
    ["peyrolles-en-provence","Peyrolles-en-Provence","13860","AMP",0.8429,0.3445,5316,5105,0.25,0.57,29,0,29,14,null,[]],
    ["le-puy-sainte-reparade","Le Puy-Sainte-Réparade","13610","AMP",0.7072,0.3135,5794,5719,0.25,0.58,29,0,29,14,null,[]],
    ["puyloubier","Puyloubier","13114","AMP",0.8743,0.505,1780,1792,0.25,0.50,19,0,19,14,null,[]],
    ["rousset","Rousset","13790","AMP",0.8416,0.5711,5357,4844,0.25,0.57,27,0,27,14,null,[]],
    ["saint-antonin-sur-bayon","Saint-Antonin-sur-Bayon","13100","AMP",0.815,0.5145,125,124,0.25,0.32,11,0,11,14,null,[]],
    ["saint-marc-jaumegarde","Saint-Marc-Jaumegarde","13100","AMP",0.7603,0.4723,1270,1250,0.25,0.48,15,0,15,14,null,[{"nom":"Gautier Guillaume","tel":"","email":"Guillaum_gautier@gmail.com","tags":"Conseiller Municipal à Saint Marc-Jaumegarde; Adhésion 2025; Confirmé"}]],
    ["saint-paul-les-durance","Saint-Paul-lès-Durance","13115","AMP",0.9224,0.2365,886,871,0.25,0.45,15,0,15,14,null,[]],
    ["le-tholonet","Le Tholonet","13100","AMP",0.7656,0.5034,2370,2305,0.25,0.52,19,0,19,14,null,[]],
    ["trets","Trets","13530","AMP",0.8857,0.6138,10933,10613,0.25,0.62,33,0,33,14,null,[{"nom":"Legras Corinne","tel":"06 03 34 91 29","email":"legras_corinne@yahoo.fr","tags":"Conseiller Municipal Trets; Adhésion 2025; Confirmé"},{"nom":"Pradier Nadine","tel":"06 09 61 69 79","email":"nadinepradier@sfr.fr","tags":"élu; Adhésion 2025; Confirmé"}]],
    ["vauvenargues","Vauvenargues","13126","AMP",0.8312,0.4754,1058,1013,0.25,0.47,15,0,15,14,null,[]],
    ["venelles","Venelles","13770","AMP",0.7464,0.4227,8420,8383,0.25,0.60,29,0,29,14,null,[]],
    ["alleins","Alleins","13980","AMP",0.4825,0.2728,2833,2512,0.15,0.53,23,0,23,15,null,[]],
    ["aureille","Aureille","13930","TGV",0.3547,0.2616,1537,1522,0.15,0.49,19,0,19,15,null,[]],
    ["barbentane","Barbentane","13570","TGV",0.2413,0.02,4262,4143,0.15,0.56,27,0,27,15,null,[]],
    ["les-baux-de-provence","Les Baux-de-Provence","13520","TGV",0.272,0.2108,262,355,0.15,0.37,11,0,11,15,null,[]],
    ["cabannes","Cabannes","13440","TGV",0.3834,0.067,4576,4441,0.15,0.56,27,0,27,15,null,[]],
    ["charleval","Charleval","13350","AMP",0.5806,0.2568,2634,2700,0.15,0.53,23,0,23,15,null,[]],
    ["chateaurenard","Châteaurenard","13160","TGV",0.3122,0.023,16668,15814,0.15,0.65,33,0,33,15,null,[]],
    ["eygalieres","Eygalières","13810","TGV",0.3808,0.1999,1740,1839,0.15,0.50,19,0,19,15,null,[]],
    ["eyguieres","Eyguières","13430","TGV",0.4321,0.2823,6915,7008,0.15,0.59,29,0,29,15,null,[]],
    ["eyragues","Eyragues","13630","TGV",0.3143,0.0697,4289,4468,0.15,0.56,27,0,27,15,null,[]],
    ["graveson","Graveson","13690","TGV",0.2594,0.0709,4743,4864,0.15,0.57,27,0,27,15,null,[]],
    ["lamanon","Lamanon","13113","AMP",0.4766,0.2666,2069,2004,0.15,0.51,19,0,19,15,null,[]],
    ["lambesc","Lambesc","13410","AMP",0.5979,0.3295,9951,9672,0.15,0.62,29,0,29,15,null,[]],
    ["maillane","Maillane","13910","TGV",0.263,0.0993,2779,2582,0.15,0.53,23,0,23,15,null,[]],
    ["mallemort","Mallemort","13370","AMP",0.5391,0.2291,6190,6019,0.15,0.58,29,0,29,15,null,[]],
    ["maussane-les-alpilles","Maussane-les-Alpilles","13520","TGV",0.2797,0.2382,2396,2289,0.15,0.52,19,0,19,15,null,[{"nom":"Callet Marie Pierre","tel":"06 11 69 08 04","email":"mariepierrecallet@outlook.fr","tags":"Adjoint au Maire Velaux; Adhésion 2024; Confirmé"}]],
    ["molleges","Mollégès","13940","TGV",0.3634,0.1143,2651,2594,0.15,0.53,23,0,23,15,null,[{"nom":"Chabaud Clément","tel":"06 44 03 30 86","email":"clementchabaud@hotmail.com","tags":"élu; Adhésion PA; Confirmé"}]],
    ["mouries","Mouriès","13890","TGV",0.3296,0.2809,3471,3409,0.15,0.54,23,0,23,15,null,[]],
    ["noves","Noves","13550","TGV",0.3459,0.0435,5918,5891,0.15,0.58,29,0,29,15,null,[]],
    ["orgon","Orgon","13660","TGV",0.441,0.1462,2662,2963,0.15,0.53,23,0,23,15,null,[{"nom":"Portal Serge","tel":"06 84 33 68 97","email":"serge.portal@orange.fr","tags":"Vice-Président du Conseil Départemental BdR; Adhésion 2023; Confirmé"}]],
    ["paradou","Paradou","13520","TGV",0.2608,0.2453,2181,2023,0.15,0.51,19,0,19,15,null,[]],
    ["plan-d-orgon","Plan-d'Orgon","13750","TGV",0.4338,0.0978,3562,3453,0.15,0.55,23,0,23,15,null,[]],
    ["rognes","Rognes","13840","AMP",0.6547,0.3211,4640,4735,0.15,0.56,27,0,27,15,null,[]],
    ["rognonas","Rognonas","13870","TGV",0.2797,0.033,4186,4101,0.15,0.56,27,0,27,15,null,[]],
    ["la-roque-d-antheron","La Roque-d'Anthéron","13640","AMP",0.6279,0.2462,5355,5455,0.15,0.57,29,0,29,15,null,[{"nom":"Ludovic Jean","tel":"06 46 49 09 15","email":"ludovicjean89@gmail.com","tags":"Conseiller Municipal La Roque-d'Anthéron; Adhésion 2026; Confirmé"}]],
    ["saint-andiol","Saint-Andiol","13670","TGV",0.3754,0.0826,3369,3247,0.15,0.54,23,0,23,15,null,[{"nom":"Bergeon Lionel","tel":"06 60 22 99 22","email":"bergeon971@hotmail.com","tags":"élu; Adhésion 2026; Conseiller Municipal à Saint Andiol"}]],
    ["saint-cannat","Saint-Cannat","13760","AMP",0.6179,0.383,5877,5634,0.15,0.58,29,0,29,15,null,[]],
    ["saint-esteve-janson","Saint-Estève-Janson","13610","AMP",0.6727,0.2718,364,381,0.15,0.39,11,0,11,15,null,[]],
    ["saint-etienne-du-gres","Saint-Étienne-du-Grès","13103","TGV",0.2229,0.1385,2480,2481,0.15,0.52,23,0,23,15,null,[]],
    ["saint-remy-de-provence","Saint-Rémy-de-Provence","13210","TGV",0.2963,0.1495,9547,9893,0.15,0.61,29,0,29,15,null,[]],
    ["senas","Sénas","13560","AMP",0.4628,0.2122,6829,6965,0.15,0.59,29,0,29,15,null,[]],
    ["vernegues","Vernègues","13116","AMP",0.5468,0.3027,2158,1845,0.15,0.51,19,0,19,15,null,[]],
    ["verquieres","Verquières","13670","TGV",0.3617,0.0885,772,818,0.15,0.44,15,0,15,15,null,[]],
    ["arles","Arles","13200","ACCM",0.1585,0.3001,51156,52548,-0.15,0.72,45,0,45,16,null,[{"nom":"Petetin Sylvie","tel":"06 11 55 17 26","email":"sylvie.petetin@gmail.com","tags":"élu; Adhésion 2026; Conseiller Municipal d'Arles"}]],
    ["boulbon","Boulbon","13150","ACCM",0.2366,0.0568,1531,1506,-0.15,0.49,19,0,19,16,null,[]],
    ["fontvieille","Fontvieille","13990","ACCM",0.2179,0.2364,3555,3591,-0.15,0.55,27,0,27,16,null,[]],
    ["mas-blanc-des-alpilles","Mas-Blanc-des-Alpilles","13103","ACCM",0.249,0.1355,537,511,-0.15,0.42,15,0,15,16,null,[]],
    ["saint-pierre-de-mezoargues","Saint-Pierre-de-Mézoargues","13150","ACCM",0.1961,0.0676,228,207,-0.15,0.36,11,0,11,16,null,[]],
    ["miramas","Miramas","13140","ACCM",0.4142,0.4285,25891,26470,-0.15,0.68,35,0,35,16,null,[]],
    ["saint-martin-de-crau","Saint-Martin-de-Crau","13310","ACCM",0.285,0.3522,13962,13389,-0.15,0.64,33,0,33,16,null,[]],
    ["saintes-maries-de-la-mer","Saintes-Maries-de-la-Mer","13460","ACCM",0.0194,0.6053,2278,2330,-0.15,0.52,19,0,19,16,null,[]],
    ["tarascon","Tarascon","13150","ACCM",0.1803,0.1272,15525,14813,-0.15,0.64,33,0,33,16,null,[]]
  ];

  // 16 Circonscriptions sénatoriales (1ʳᵉ à 16ᵉ)
  const CIRCONSCRIPTIONS = [
    { num:1, name:"Marseille — 1ʳᵉ", sub:"Secteur 1 (1er + 7e)", color:"#E25A5A" },
    { num:2, name:"Marseille — 2ᵉ", sub:"Secteur 2 (2e + 3e)", color:"#F4A261" },
    { num:3, name:"Marseille — 3ᵉ", sub:"Secteur 3 (4e + 5e)", color:"#E76F51" },
    { num:4, name:"Marseille — 4ᵉ", sub:"Secteur 4 (6e + 8e)", color:"#D88BC4" },
    { num:5, name:"Marseille — 5ᵉ", sub:"Secteur 5 (9e + 10e)", color:"#9B59B6" },
    { num:6, name:"Marseille — 6ᵉ", sub:"Secteur 6 (11e + 12e)", color:"#5DA0D6" },
    { num:7, name:"Marseille — 7ᵉ", sub:"Secteurs 7+8 (13e–16e)", color:"#1F77B4" },
    { num:8, name:"Salonnais", sub:"Salon-de-Provence et plaine de Berre", color:"#F1C40F" },
    { num:9, name:"Pays d'Aubagne", sub:"Aubagne, La Ciotat, Cassis", color:"#16A085" },
    { num:10, name:"Vallée de l'Huveaune", sub:"Allauch, Aubagne nord, Gardanne", color:"#27AE60" },
    { num:11, name:"Aix-Sud", sub:"Aix-en-Provence, Cabriès, Pennes-Mirabeau", color:"#2980B9" },
    { num:12, name:"Côte Bleue", sub:"Marignane, Vitrolles, Carry, Sausset", color:"#3498DB" },
    { num:13, name:"Ouest Étang de Berre", sub:"Martigues, Istres, Fos", color:"#E67E22" },
    { num:14, name:"Aix-Nord — Trévaresse", sub:"Aix-Nord, Trets, Peyrolles", color:"#9B59B6" },
    { num:15, name:"Alpilles — Val de Durance", sub:"Châteaurenard, Saint-Rémy, Lambesc", color:"#1ABC9C" },
    { num:16, name:"Pays d'Arles", sub:"Arles, Tarascon, Saint-Martin-de-Crau", color:"#E74C3C" }
  ];

  // Listes (résultats sénatoriaux fictifs) — ratios votes des grands électeurs
  const LISTS = {
    2008: [
      { code: "PS",     nom: "Liste PS – PRG",                couleur: "#E25A5A", base: 0.30 },
      { code: "UMP",    nom: "Liste UMP – Nouveau Centre",    couleur: "#1F77B4", base: 0.27 },
      { code: "PCF",    nom: "Liste PCF – Front de Gauche",   couleur: "#B5201F", base: 0.18 },
      { code: "MODEM",  nom: "Liste MoDem",                   couleur: "#F4A261", base: 0.10 },
      { code: "DVD",    nom: "Liste DVD",                     couleur: "#5DA0D6", base: 0.09 },
      { code: "DIV",    nom: "Divers",                        couleur: "#9A9A99", base: 0.06 },
    ],
    2014: [
      { code: "PS",     nom: "Liste PS – Majorité Plurielle", couleur: "#E25A5A", base: 0.27 },
      { code: "UMP",    nom: "Liste UMP – UDI",               couleur: "#1F77B4", base: 0.30 },
      { code: "PCF",    nom: "Liste PCF – Front de Gauche",   couleur: "#B5201F", base: 0.16 },
      { code: "FN",     nom: "Liste FN",                      couleur: "#3B3B82", base: 0.13 },
      { code: "DVD",    nom: "Liste DVD",                     couleur: "#5DA0D6", base: 0.08 },
      { code: "DIV",    nom: "Divers",                        couleur: "#9A9A99", base: 0.06 },
    ],
    2020: [
      { code: "LR",     nom: "Liste LR – UDI",                couleur: "#1F77B4", base: 0.32 },
      { code: "PS",     nom: "Liste PS – PRG",                couleur: "#E25A5A", base: 0.22 },
      { code: "PCF",    nom: "Liste PCF – Front de Gauche",   couleur: "#B5201F", base: 0.14 },
      { code: "REM",    nom: "Liste LREM – Territoires",      couleur: "#F4A261", base: 0.13 },
      { code: "RN",     nom: "Liste RN",                      couleur: "#3B3B82", base: 0.12 },
      { code: "EELV",   nom: "Liste Écologistes",             couleur: "#3FA34D", base: 0.07 },
    ],
    2026: [
      { code: "NE",     nom: "Liste Nouvelle Énergie 13",     couleur: "#FF6900", base: 0.18 },
      { code: "LR",     nom: "Liste Les Républicains",        couleur: "#1F77B4", base: 0.24 },
      { code: "RN",     nom: "Liste RN – Alliance",           couleur: "#3B3B82", base: 0.20 },
      { code: "PS",     nom: "Liste PS – Place Publique",     couleur: "#E25A5A", base: 0.16 },
      { code: "REN",    nom: "Liste Renaissance – MoDem",     couleur: "#F4A261", base: 0.10 },
      { code: "LFI",    nom: "Liste Union Populaire",         couleur: "#B5201F", base: 0.07 },
      { code: "EELV",   nom: "Liste Écologistes",             couleur: "#3FA34D", base: 0.05 },
    ],
  };

  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0);
  }
  function rand(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 0xffffffff;
    };
  }

  function buildResults(commune, year) {
    const lists = LISTS[year];
    const r = rand(hash(commune.id + year));
    const lean = commune.leaning;
    const pond = lists.map((l) => {
      let weight = l.base;
      const orient = orientation(l.code);
      weight *= 1 + orient * lean * 1.4;
      weight *= 0.6 + r() * 0.8;
      return Math.max(0.01, weight);
    });
    const sum = pond.reduce((a, b) => a + b, 0);
    const ge = commune.elusLocaux || 1;
    let restants = ge;
    const results = lists.map((l, i) => {
      const pct = pond[i] / sum;
      const voix = i === lists.length - 1 ? restants : Math.round(pct * ge);
      restants -= voix;
      return { ...l, voix, pct };
    });
    results.sort((a, b) => b.voix - a.voix);
    return {
      participation: 0.94 + r() * 0.05,
      inscrits: ge,
      votants: ge - Math.round(r() * 2),
      blancs: Math.round(r() * 2),
      nuls: Math.round(r() * 1),
      listes: results,
    };
  }

  function orientation(code) {
    return ({
      "LFI": -1.0, "PCF": -0.8, "PS": -0.5, "EELV": -0.4,
      "MODEM": 0.1, "REM": 0.2, "REN": 0.2, "NE": 0.05, "CENTRE": 0.0,
      "DIV": 0.0, "UMP": 0.7, "LR": 0.7, "DVD": 0.5,
      "FN": 1.0, "RN": 1.0,
    })[code] || 0;
  }

  function shortRegion(epci) {
    return ({
      AMP:  "Métropole Aix-Marseille-Provence",
      ACCM: "CA Arles-Crau-Camargue-Montagnette",
      TGV:  "CA Terre de Provence",
    })[epci] || epci;
  }

  const COMMUNES = RAW.map(([id, name, cp, epci, x, y, pop2022, pop2020, lean, weight, cm, ca, totalSieges, circo, circo2, adherents]) => {
    const c = {
      id, name, insee: cp, cp, epci,
      epciLong: shortRegion(epci),
      x, y,
      population: pop2022, pop2020, pop2022,
      evolution: pop2020 > 0 ? (pop2022 - pop2020) / pop2020 : 0,
      leaning: lean, weight,
      cm, ca,
      elusLocaux: totalSieges,
      circo, circo2,
      adherents,
      maire: (MAIRES[id] && MAIRES[id].maire) || null,
      parti: (MAIRES[id] && MAIRES[id].parti) || null,
      tour: (MAIRES[id] && MAIRES[id].tour) || null,
      tetes2nd: (MAIRES[id] && MAIRES[id].tetes2nd) || null,
      statut: (MAIRES[id] && MAIRES[id].statut) || null,
    };
    c.electeurs = Math.round(pop2022 * (0.74 + (hash(id) % 7) * 0.005));
    c.scrutins = {
      2008: buildResults(c, 2008),
      2014: buildResults(c, 2014),
      2020: buildResults(c, 2020),
      2026: buildResults(c, 2026),
    };
    return c;
  });

  const BY_ID = Object.fromEntries(COMMUNES.map(c => [c.id, c]));

  // Group communes by circonscription (principal)
  const BY_CIRCO = {};
  for (const c of COMMUNES) {
    if (!c.circo) continue;
    if (!BY_CIRCO[c.circo]) BY_CIRCO[c.circo] = [];
    BY_CIRCO[c.circo].push(c);
  }

  function aggregate(year) {
    const lists = LISTS[year];
    const totalGE = COMMUNES.reduce((s, c) => s + c.elusLocaux, 0);
    const tally = Object.fromEntries(lists.map(l => [l.code, 0]));
    let inscrits = 0, votants = 0, blancs = 0, nuls = 0;
    COMMUNES.forEach(c => {
      const s = c.scrutins[year];
      inscrits += s.inscrits; votants += s.votants;
      blancs += s.blancs; nuls += s.nuls;
      s.listes.forEach(l => { tally[l.code] += l.voix; });
    });
    const totalVoix = Object.values(tally).reduce((a, b) => a + b, 0);
    const listesAgg = lists.map(l => ({
      ...l,
      voix: tally[l.code],
      pct: tally[l.code] / Math.max(1, totalVoix),
    })).sort((a, b) => b.voix - a.voix);
    return {
      totalGE, inscrits, votants, blancs, nuls,
      participation: votants / Math.max(1, inscrits),
      listes: listesAgg,
    };
  }

  function aggregateCirco(num, year) {
    const list = BY_CIRCO[num] || [];
    const lists = LISTS[year];
    const tally = Object.fromEntries(lists.map(l => [l.code, 0]));
    let pop = 0, electeurs = 0, ge = 0, inscrits = 0, votants = 0;
    list.forEach(c => {
      pop += c.population; electeurs += c.electeurs; ge += c.elusLocaux;
      const s = c.scrutins[year];
      inscrits += s.inscrits; votants += s.votants;
      s.listes.forEach(l => { tally[l.code] += l.voix; });
    });
    const tot = Object.values(tally).reduce((a, b) => a + b, 0);
    const listesAgg = lists.map(l => ({ ...l, voix: tally[l.code], pct: tally[l.code] / Math.max(1, tot) }))
      .sort((a, b) => b.voix - a.voix);
    return {
      nbCommunes: list.length, population: pop, electeurs, elusLocaux: ge,
      inscrits, votants, participation: votants / Math.max(1, inscrits),
      listes: listesAgg,
    };
  }

  // Total adhérents NE13
  const TOTAL_ADHERENTS = COMMUNES.reduce((s, c) => s + (c.adherents?.length || 0), 0);

  window.AP_DATA = {
    COMMUNES, BY_ID, BY_CIRCO, CIRCONSCRIPTIONS, LISTS,
    YEARS: [2008, 2014, 2020, 2026],
    TOTAL_ADHERENTS,
    aggregate, aggregateCirco,
    orientation,
  };
})();
