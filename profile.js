/* =============================================================================
   profile.js — LE SEUL FICHIER QUE VOUS AVEZ BESOIN DE MODIFIER
   -----------------------------------------------------------------------------
   Tout le contenu du portfolio vit ici, en français (fr) et en anglais (en).
   Aucune information n'a été inventée. Les champs marqués [À COMPLÉTER] ou
   [À CONFIRMER] attendent vos informations réelles.

   Règle des axes : chaque expérience, projet ou compétence porte un `axis`
   parmi "stat", "data", "mgmt". C'est ce qui donne au profil sa cohérence
   et évite l'impression de dispersion.
   ========================================================================== */

const PROFILE = {

  /* --- 1. IDENTITÉ & LIENS ------------------------------------------------ */
  meta: {
    name: "[VOTRE NOM COMPLET]",
    initials: "[XX]",                       // ex : "KA" — sert de logo
    tagline: {
      fr: "Statistique appliquée · Données & numérique · Management de projets",
      en: "Applied Statistics · Data & Digital · Project Management"
    },
    location: { fr: "Parakou, Bénin", en: "Parakou, Benin" },
    email: "[votre.email@exemple.com]",
    linkedin: "[https://www.linkedin.com/in/votre-profil]",
    github: "",                             // laisser "" pour masquer le lien
    phone: "",                              // optionnel, laisser "" pour masquer
    cvUrl: "assets/docs/CV.pdf",            // déposez votre CV à cet emplacement
    siteUrl: "https://votre-nom.github.io/portfolio/",
    photo: "assets/img/photo.jpg",          // [PHOTO PROFESSIONNELLE À AJOUTER]
    availableFrom: {
      fr: "Candidat au Master · Rentrée [À COMPLÉTER]",
      en: "Master's applicant · [À COMPLÉTER] intake"
    }
  },

  /* --- 2. LES TROIS AXES -------------------------------------------------- */
  /* Le cœur du positionnement : un profil pluriel mais orienté vers un seul
     métier — transformer des données en décisions.                          */
  axes: [
    {
      id: "stat",
      code: "01",
      label: { fr: "Statistique & Suivi-évaluation", en: "Statistics & M&E" },
      short: { fr: "Statistique", en: "Statistics" },
      summary: {
        fr: "Concevoir la collecte, apurer, analyser, mesurer ce qui a été fait et ce que cela a produit.",
        en: "Design the collection, clean the data, analyse it, and measure what was done and what it produced."
      },
      detail: {
        fr: "Licence professionnelle en Statistique Appliquée (ENSPD, Université de Parakou). Enquêtes agricoles, questionnaires, apurement de bases, tableaux de suivi d'activités, restitution des résultats.",
        en: "Professional Bachelor in Applied Statistics (ENSPD, University of Parakou). Agricultural surveys, questionnaire design, database cleaning, activity-tracking dashboards, reporting of results."
      }
    },
    {
      id: "data",
      code: "02",
      label: { fr: "Données & transformation numérique", en: "Data & Digital Transformation" },
      short: { fr: "Données & numérique", en: "Data & Digital" },
      summary: {
        fr: "Rendre la donnée utilisable : collecte numérique, bases, automatisation, tableaux de bord.",
        en: "Make data usable: digital collection, databases, automation, dashboards."
      },
      detail: {
        fr: "Outils de collecte numérique (CSPro, KoboToolbox), SQL, Power BI, Google Apps Script. L'objectif n'est pas l'outil mais le temps gagné et la fiabilité obtenue.",
        en: "Digital collection tools (CSPro, KoboToolbox), SQL, Power BI, Google Apps Script. The point is never the tool — it is the time saved and the reliability gained."
      }
    },
    {
      id: "mgmt",
      code: "03",
      label: { fr: "Management, gouvernance & marketing", en: "Management, Governance & Marketing" },
      short: { fr: "Management", en: "Management" },
      summary: {
        fr: "Comprendre l'organisation qui produit la donnée, et celle qui devra décider avec.",
        en: "Understand the organisation that produces the data, and the one that will have to decide with it."
      },
      detail: {
        fr: "Licence professionnelle en Marketing et Management des Organisations (FASEG, Université de Parakou), major de promotion. Analyse et cartographie des risques, audit interne, gestion administrative, communication.",
        en: "Professional Bachelor in Marketing and Organisational Management (FASEG, University of Parakou), top of class. Risk analysis and mapping, internal audit, administrative management, communication."
      }
    }
  ],

  /* --- 3. ACCROCHE DE LA PAGE D'ACCUEIL ----------------------------------- */
  hero: {
    eyebrow: { fr: "Bénin · Profil académique & professionnel", en: "Benin · Academic & professional profile" },
    statement: {
      fr: "Je travaille sur une seule question, sous trois angles : comment une organisation passe-t-elle d'une donnée brute à une décision qui tient ?",
      en: "I work on a single question, from three angles: how does an organisation get from raw data to a decision that holds?"
    },
    support: {
      fr: "Deux licences professionnelles — statistique appliquée et management des organisations — et une pratique de terrain de la collecte, de l'apurement, du suivi-évaluation et de l'analyse des risques dans des institutions publiques béninoises.",
      en: "Two professional bachelor's degrees — applied statistics and organisational management — and hands-on practice of data collection, cleaning, monitoring & evaluation and risk analysis inside Beninese public institutions."
    }
  },

  /* --- 4. À PROPOS -------------------------------------------------------- */
  about: {
    paragraphs: {
      fr: [
        "Je suis un jeune professionnel béninois formé à la fois à la statistique appliquée et au management des organisations. Ces deux formations ne sont pas deux carrières parallèles : elles couvrent les deux extrémités d'une même chaîne. La première m'apprend à produire une information fiable ; la seconde m'apprend pourquoi, dans une organisation réelle, cette information est utilisée — ou ne l'est pas.",
        "En stage à l'Agence Territoriale de Développement Agricole (Pôle 4, Parakou), j'ai travaillé sur la consolidation et l'apurement de données d'enquêtes agricoles, la rédaction des documents de méthodologie et de résultats, et l'évaluation des tableaux de suivi des activités du Pôle. Lors d'un précédent passage dans la même structure, j'ai contribué à l'analyse et à la cartographie des risques ainsi qu'à la rédaction du rapport de cartographie des risques 2026.",
        "Les problèmes qui m'intéressent sont ceux où la donnée existe mais ne circule pas : un tableau de suivi rempli mais jamais lu, une enquête coûteuse dont les résultats arrivent trop tard, un processus encore sur papier alors qu'il pourrait être numérisé. C'est là que se rejoignent mes deux formations.",
        "Je cherche aujourd'hui un Master international qui me permette d'approfondir la méthode — évaluation, analytique, transformation numérique — et de la confronter à d'autres contextes que le mien, avant de la remettre au service du développement au Bénin et en Afrique."
      ],
      en: [
        "I am a young Beninese professional trained in both applied statistics and organisational management. These are not two parallel careers: they cover the two ends of the same chain. The first taught me how to produce reliable information; the second taught me why, inside a real organisation, that information does or does not get used.",
        "During my internship at the Territorial Agency for Agricultural Development (Pole 4, Parakou), I worked on consolidating and cleaning agricultural survey data, drafting methodology and results documents, and reviewing the Pole's activity-tracking dashboards. In an earlier assignment with the same organisation, I contributed to risk analysis and risk mapping, and to drafting the 2026 risk mapping report.",
        "The problems that interest me are those where data exists but does not travel: a monitoring table that is filled in but never read, a costly survey whose results arrive too late, a process still on paper that could be digital. That is exactly where my two degrees meet.",
        "I am now looking for an international Master's programme to deepen the method — evaluation, analytics, digital transformation — test it against contexts other than my own, and bring it back to development work in Benin and across Africa."
      ]
    },
    facts: [
      { label: { fr: "Formation", en: "Education" }, value: { fr: "2 licences professionnelles", en: "2 professional bachelor's degrees" } },
      { label: { fr: "Distinction", en: "Distinction" }, value: { fr: "Major de promotion (FASEG)", en: "Top of class (FASEG)" } },
      { label: { fr: "Langues", en: "Languages" }, value: { fr: "Français (langue maternelle) · Anglais [niveau à confirmer]", en: "French (native) · English [level to confirm]" } },
      { label: { fr: "Basé à", en: "Based in" }, value: { fr: "Parakou, Bénin", en: "Parakou, Benin" } }
    ]
  },

  /* --- 5. FORMATION ------------------------------------------------------- */
  education: [
    {
      axis: "stat",
      degree: { fr: "Licence professionnelle en Statistique Appliquée", en: "Professional Bachelor in Applied Statistics" },
      school: { fr: "École Nationale de la Statistique, de la Planification et de la Démographie (ENSPD)", en: "National School of Statistics, Planning and Demography (ENSPD)" },
      university: { fr: "Université de Parakou, Bénin", en: "University of Parakou, Benin" },
      period: "[À COMPLÉTER — années]",
      grade: { fr: "Mention Bien — 14,88/20", en: "Grade: Bien (Upper Second) — 14.88/20" },
      highlights: {
        fr: [
          "Statistique appliquée, échantillonnage et analyse de données",
          "Conception de questionnaires et collecte de données sur le terrain",
          "Traitement, apurement et interprétation de résultats d'enquête",
          "Initiation aux méthodes d'intelligence artificielle appliquées aux données"
        ],
        en: [
          "Applied statistics, sampling and data analysis",
          "Questionnaire design and field data collection",
          "Processing, cleaning and interpretation of survey results",
          "Introduction to artificial intelligence methods applied to data"
        ]
      }
    },
    {
      axis: "mgmt",
      degree: { fr: "Licence professionnelle en Marketing et Management des Organisations", en: "Professional Bachelor in Marketing and Organisational Management" },
      school: { fr: "Faculté des Sciences Économiques et de Gestion (FASEG)", en: "Faculty of Economics and Management (FASEG)" },
      university: { fr: "Université de Parakou, Bénin", en: "University of Parakou, Benin" },
      period: "[À COMPLÉTER — années]",
      grade: { fr: "Major de promotion — 14,69/20", en: "Top of class — 14.69/20" },
      highlights: {
        fr: [
          "Management et gestion des organisations publiques et privées",
          "Marketing, communication et développement commercial",
          "Fonctionnement des organisations nationales et internationales"
        ],
        en: [
          "Management of public and private organisations",
          "Marketing, communication and business development",
          "How national and international organisations work"
        ]
      }
    }
  ],

  /* --- 6. EXPÉRIENCES ----------------------------------------------------- */
  /* Chaque expérience est rattachée à un axe dominant. Rien n'est inventé :
     seules les activités que vous avez décrites figurent ici.               */
  experience: [
    {
      axis: "stat",
      role: { fr: "Stagiaire — Statistiques, suivi-évaluation et audit interne", en: "Intern — Statistics, Monitoring & Evaluation, Internal Audit" },
      org: { fr: "Agence Territoriale de Développement Agricole (ATDA) — Pôle 4", en: "Territorial Agency for Agricultural Development (ATDA) — Pole 4" },
      place: { fr: "Parakou, Bénin", en: "Parakou, Benin" },
      period: { fr: "Déc. 2025 — Fév. 2026", en: "Dec 2025 — Feb 2026" },
      dates: "2025-12-01 / 2026-02-06",
      context: {
        fr: "Agence publique chargée de la mise en œuvre des politiques de développement agricole sur son pôle territorial.",
        en: "Public agency responsible for implementing agricultural development policy across its territorial pole."
      },
      tasks: {
        fr: [
          "Consolidation et apurement des données issues des enquêtes agricoles",
          "Rédaction des documents de méthodologie et des documents de résultats des enquêtes",
          "Évaluation des tableaux de suivi des activités du Pôle",
          "Archivage et organisation de la documentation"
        ],
        en: [
          "Consolidating and cleaning data from agricultural surveys",
          "Drafting survey methodology documents and results documents",
          "Reviewing the Pole's activity-monitoring tables",
          "Archiving and organising documentation"
        ]
      },
      learned: {
        fr: "Une donnée d'enquête n'a de valeur que si la méthode qui l'a produite est écrite, traçable et relisible par quelqu'un d'autre.",
        en: "Survey data is only worth something if the method that produced it is written down, traceable and readable by someone else."
      }
    },
    {
      axis: "mgmt",
      role: { fr: "Stagiaire — Ressources humaines, secrétariat administratif et audit interne", en: "Intern — Human Resources, Administration and Internal Audit" },
      org: { fr: "Agence Territoriale de Développement Agricole (ATDA) — Pôle 4", en: "Territorial Agency for Agricultural Development (ATDA) — Pole 4" },
      place: { fr: "Parakou, Bénin", en: "Parakou, Benin" },
      period: { fr: "Mai — Août 2025", en: "May — Aug 2025" },
      dates: "2025-05-22 / 2025-08-22",
      context: {
        fr: "Immersion dans les fonctions support d'une agence publique : personnel, courrier, maîtrise des risques.",
        en: "Immersion in the support functions of a public agency: staff, correspondence, risk control."
      },
      tasks: {
        fr: [
          "Classification et mise à jour des dossiers du personnel",
          "Enregistrement du courrier et archivage",
          "Analyse des risques de l'organisation",
          "Cartographie des risques",
          "Participation à la rédaction du rapport de cartographie des risques 2026"
        ],
        en: [
          "Classifying and updating personnel files",
          "Recording incoming correspondence and archiving",
          "Organisational risk analysis",
          "Risk mapping",
          "Contributing to the drafting of the 2026 risk mapping report"
        ]
      },
      learned: {
        fr: "La cartographie des risques m'a montré qu'un risque organisationnel se décrit, se classe et se hiérarchise comme une variable — c'est de l'analyse appliquée à la gouvernance.",
        en: "Risk mapping showed me that an organisational risk can be described, categorised and ranked like a variable — analysis applied to governance."
      }
    },
    {
      axis: "mgmt",
      role: { fr: "Stagiaire académique — Environnement institutionnel et administratif", en: "Academic intern — Institutional and administrative environment" },
      org: { fr: "Direction Départementale des Affaires Intérieures et de la Sécurité Publique (DDAISP) — Borgou-Alibori", en: "Departmental Directorate of Internal Affairs and Public Security (DDAISP) — Borgou-Alibori" },
      place: { fr: "Borgou-Alibori, Bénin", en: "Borgou-Alibori, Benin" },
      period: { fr: "Avr. — Juil. 2025 (3 mois)", en: "Apr — Jul 2025 (3 months)" },
      dates: "2025-04-21 / 2025-07-22",
      context: {
        fr: "Stage académique au sein d'une direction déconcentrée de l'État, au contact des procédures administratives et des circuits de décision publique.",
        en: "Academic internship within a decentralised State directorate, working alongside administrative procedures and public decision-making channels."
      },
      tasks: {
        fr: [
          "[À COMPLÉTER — activités réellement effectuées]",
          "[À COMPLÉTER — services ou unités fréquentés]",
          "[À COMPLÉTER — livrables ou documents produits]"
        ],
        en: [
          "[À COMPLÉTER — tasks actually carried out]",
          "[À COMPLÉTER — departments or units you worked with]",
          "[À COMPLÉTER — outputs or documents produced]"
        ]
      },
      learned: {
        fr: "[À COMPLÉTER — une phrase sur ce que ce stage vous a appris]",
        en: "[À COMPLÉTER — one sentence on what this internship taught you]"
      }
    }
  ],

  /* --- 7. PROJETS --------------------------------------------------------- */
  /* Deux fiches types sont pré-remplies avec la structure demandée.
     Dupliquez le bloc pour chaque projet réel. Ne renseignez `results` que
     si vous disposez de chiffres vérifiables.                               */
  projects: [
    {
      axis: "data",
      category: { fr: "Collecte & numérique", en: "Data collection & digital" },
      title: { fr: "[NOM DU PROJET — collecte numérique de données]", en: "[PROJECT NAME — digital data collection]" },
      year: "[Année]",
      summary: {
        fr: "[Une ou deux phrases : ce que fait le projet et pour qui.]",
        en: "[One or two sentences: what the project does and for whom.]"
      },
      problem: { fr: "[Problème identifié]", en: "[Problem identified]" },
      objective: { fr: "[Objectif visé]", en: "[Objective]" },
      contribution: { fr: "[Votre contribution précise]", en: "[Your specific contribution]" },
      tools: ["KoboToolbox", "CSPro", "Excel"],
      skills: { fr: ["Conception de questionnaire", "Contrôle qualité des données"], en: ["Questionnaire design", "Data quality control"] },
      results: { fr: "[À COMPLÉTER — résultat mesurable, si disponible]", en: "[À COMPLÉTER — measurable result, if available]" },
      challenges: { fr: "[Difficulté rencontrée]", en: "[Challenge faced]" },
      learned: { fr: "[Ce que vous en avez appris]", en: "[What you learned]" },
      impact: { fr: "[Impact potentiel]", en: "[Potential impact]" },
      link: ""
    },
    {
      axis: "data",
      category: { fr: "Automatisation", en: "Automation" },
      title: { fr: "[NOM DU PROJET — automatisation Google Apps Script]", en: "[PROJECT NAME — Google Apps Script automation]" },
      year: "[Année]",
      summary: {
        fr: "[Une ou deux phrases : la tâche automatisée et le temps gagné.]",
        en: "[One or two sentences: the task automated and the time saved.]"
      },
      problem: { fr: "[Problème identifié]", en: "[Problem identified]" },
      objective: { fr: "[Objectif visé]", en: "[Objective]" },
      contribution: { fr: "[Votre contribution précise]", en: "[Your specific contribution]" },
      tools: ["Google Sheets", "Google Apps Script"],
      skills: { fr: ["Automatisation", "Conception d'outils numériques"], en: ["Automation", "Digital tool design"] },
      results: { fr: "[À COMPLÉTER]", en: "[À COMPLÉTER]" },
      challenges: { fr: "[Difficulté rencontrée]", en: "[Challenge faced]" },
      learned: { fr: "[Ce que vous en avez appris]", en: "[What you learned]" },
      impact: { fr: "[Impact potentiel]", en: "[Potential impact]" },
      link: ""
    },
    {
      axis: "stat",
      category: { fr: "Suivi-évaluation", en: "Monitoring & Evaluation" },
      title: { fr: "[NOM DU PROJET — tableau de bord de suivi]", en: "[PROJECT NAME — monitoring dashboard]" },
      year: "[Année]",
      summary: {
        fr: "[Une ou deux phrases : les indicateurs suivis et pour quelle décision.]",
        en: "[One or two sentences: the indicators tracked and for which decision.]"
      },
      problem: { fr: "[Problème identifié]", en: "[Problem identified]" },
      objective: { fr: "[Objectif visé]", en: "[Objective]" },
      contribution: { fr: "[Votre contribution précise]", en: "[Your specific contribution]" },
      tools: ["Power BI", "Excel"],
      skills: { fr: ["Indicateurs", "Visualisation de données"], en: ["Indicator design", "Data visualisation"] },
      results: { fr: "[À COMPLÉTER]", en: "[À COMPLÉTER]" },
      challenges: { fr: "[Difficulté rencontrée]", en: "[Challenge faced]" },
      learned: { fr: "[Ce que vous en avez appris]", en: "[What you learned]" },
      impact: { fr: "[Impact potentiel]", en: "[Potential impact]" },
      link: ""
    },
    {
      axis: "mgmt",
      category: { fr: "Gouvernance & organisations", en: "Governance & organisations" },
      title: { fr: "Cartographie des risques — contribution au rapport 2026", en: "Risk mapping — contribution to the 2026 report" },
      year: "2025",
      summary: {
        fr: "Contribution, dans le cadre d'un stage à l'ATDA Pôle 4, à l'identification, à l'analyse et à la cartographie des risques de l'organisation, puis à la rédaction du rapport de cartographie des risques 2026.",
        en: "As part of an internship at ATDA Pole 4, contributed to identifying, analysing and mapping the organisation's risks, then to drafting the 2026 risk mapping report."
      },
      problem: {
        fr: "Les risques opérationnels et administratifs d'une agence publique doivent être identifiés et hiérarchisés pour être maîtrisés.",
        en: "The operational and administrative risks of a public agency must be identified and ranked before they can be controlled."
      },
      objective: {
        fr: "Produire une cartographie exploitable par la direction et les fonctions d'audit interne.",
        en: "Produce a risk map usable by management and the internal audit function."
      },
      contribution: {
        fr: "Participation à l'analyse des risques, à leur cartographie et à la rédaction du rapport 2026. [À CONFIRMER — préciser votre part exacte dans le travail collectif]",
        en: "Took part in risk analysis, risk mapping and the drafting of the 2026 report. [À CONFIRMER — specify your exact share of the collective work]"
      },
      tools: ["Excel", "Word"],
      skills: { fr: ["Analyse des risques", "Rédaction professionnelle", "Audit interne"], en: ["Risk analysis", "Professional writing", "Internal audit"] },
      results: { fr: "Rapport de cartographie des risques 2026 (contribution).", en: "2026 risk mapping report (contributor)." },
      challenges: { fr: "[À COMPLÉTER]", en: "[À COMPLÉTER]" },
      learned: {
        fr: "Traduire un risque en critères comparables (probabilité, gravité, maîtrise) est un exercice de mesure autant que de management.",
        en: "Turning a risk into comparable criteria (likelihood, severity, control) is as much a measurement exercise as a management one."
      },
      impact: {
        fr: "Une meilleure maîtrise des risques améliore directement la fiabilité de la mise en œuvre des programmes publics.",
        en: "Better risk control directly improves the reliability of public programme delivery."
      },
      link: ""
    }
  ],

  /* --- 8. COMPÉTENCES ----------------------------------------------------- */
  /* Niveaux : "advanced" | "intermediate" | "beginner" | "" (non déclaré)
     Ne déclarez un niveau que si vous l'assumez devant un jury.             */
  skills: [
    {
      axis: "stat",
      group: { fr: "Analyse statistique", en: "Statistical analysis" },
      items: [
        { name: "R / RStudio", level: "" },
        { name: "Stata", level: "" },
        { name: "SPSS", level: "" },
        { name: "Excel", level: "" },
        { name: { fr: "Échantillonnage & analyse d'enquêtes", en: "Sampling & survey analysis" }, level: "" },
        { name: { fr: "Apurement et contrôle qualité des données", en: "Data cleaning & quality control" }, level: "" }
      ]
    },
    {
      axis: "stat",
      group: { fr: "Suivi-évaluation", en: "Monitoring & Evaluation" },
      items: [
        { name: { fr: "Conception de questionnaires", en: "Questionnaire design" }, level: "" },
        { name: { fr: "Tableaux de suivi d'activités", en: "Activity-tracking dashboards" }, level: "" },
        { name: { fr: "Rédaction méthodologique et de rapports de résultats", en: "Methodology notes & results reporting" }, level: "" }
      ]
    },
    {
      axis: "data",
      group: { fr: "Collecte & gestion de données", en: "Data collection & management" },
      items: [
        { name: "KoboToolbox", level: "" },
        { name: "CSPro", level: "" },
        { name: "SQL", level: "" },
        { name: { fr: "Collecte numérique sur terrain", en: "Digital field data collection" }, level: "" }
      ]
    },
    {
      axis: "data",
      group: { fr: "Visualisation & automatisation", en: "Visualisation & automation" },
      items: [
        { name: "Power BI", level: "" },
        { name: "Google Sheets", level: "" },
        { name: "Google Apps Script", level: "" },
        { name: { fr: "Automatisation de tâches répétitives", en: "Automation of repetitive tasks" }, level: "" }
      ]
    },
    {
      axis: "mgmt",
      group: { fr: "Management & gouvernance", en: "Management & governance" },
      items: [
        { name: { fr: "Analyse et cartographie des risques", en: "Risk analysis & mapping" }, level: "" },
        { name: { fr: "Audit interne (exposition)", en: "Internal audit (exposure)" }, level: "" },
        { name: { fr: "Gestion administrative et documentaire", en: "Administrative & records management" }, level: "" },
        { name: { fr: "Gestion de projet", en: "Project management" }, level: "" }
      ]
    },
    {
      axis: "mgmt",
      group: { fr: "Marketing & communication", en: "Marketing & communication" },
      items: [
        { name: { fr: "Marketing des organisations", en: "Organisational marketing" }, level: "" },
        { name: { fr: "Communication professionnelle", en: "Professional communication" }, level: "" },
        { name: { fr: "Animation de communauté", en: "Community management" }, level: "" }
      ]
    }
  ],

  languages: [
    { name: { fr: "Français", en: "French" }, level: { fr: "Langue de travail", en: "Working language" } },
    { name: { fr: "Anglais", en: "English" }, level: { fr: "[Niveau à confirmer — ex. B2 / IELTS à passer]", en: "[Level to confirm — e.g. B2 / IELTS pending]" } },
    { name: { fr: "[Langue locale — à compléter]", en: "[Local language — to complete]" }, level: { fr: "[Niveau]", en: "[Level]" } }
  ],

  /* --- 9. PARCOURS (TIMELINE) --------------------------------------------- */
  journey: [
    {
      axis: "stat",
      year: "[Année]",
      title: { fr: "Licence professionnelle en Statistique Appliquée", en: "Professional Bachelor in Applied Statistics" },
      place: { fr: "ENSPD — Université de Parakou", en: "ENSPD — University of Parakou" },
      text: { fr: "Mention Bien (14,88/20).", en: "Grade: Bien — 14.88/20." },
      kind: "education"
    },
    {
      axis: "mgmt",
      year: "[Année]",
      title: { fr: "Licence professionnelle en Marketing et Management des Organisations", en: "Professional Bachelor in Marketing and Organisational Management" },
      place: { fr: "FASEG — Université de Parakou", en: "FASEG — University of Parakou" },
      text: { fr: "Major de promotion (14,69/20).", en: "Top of class — 14.69/20." },
      kind: "education"
    },
    {
      axis: "mgmt",
      year: "2025",
      title: { fr: "Stage académique — DDAISP Borgou-Alibori", en: "Academic internship — DDAISP Borgou-Alibori" },
      place: { fr: "Avr. — Juil. 2025", en: "Apr — Jul 2025" },
      text: { fr: "Immersion de trois mois dans un environnement institutionnel et administratif.", en: "Three-month immersion in an institutional and administrative environment." },
      kind: "experience"
    },
    {
      axis: "mgmt",
      year: "2025",
      title: { fr: "Stage — RH, administration et audit interne (ATDA Pôle 4)", en: "Internship — HR, administration and internal audit (ATDA Pole 4)" },
      place: { fr: "Mai — Août 2025", en: "May — Aug 2025" },
      text: { fr: "Analyse et cartographie des risques ; contribution au rapport de cartographie des risques 2026.", en: "Risk analysis and mapping; contribution to the 2026 risk mapping report." },
      kind: "experience"
    },
    {
      axis: "stat",
      year: "2025—26",
      title: { fr: "Stage — Statistiques et suivi-évaluation (ATDA Pôle 4)", en: "Internship — Statistics and M&E (ATDA Pole 4)" },
      place: { fr: "Déc. 2025 — Fév. 2026", en: "Dec 2025 — Feb 2026" },
      text: { fr: "Consolidation et apurement de données d'enquêtes agricoles, méthodologie, évaluation des tableaux de suivi.", en: "Consolidating and cleaning agricultural survey data, methodology, review of monitoring tables." },
      kind: "experience"
    },
    {
      axis: "data",
      year: "[Année]",
      title: { fr: "[Nouvelle étape — projet, certification, formation]", en: "[New milestone — project, certification, training]" },
      place: { fr: "[Lieu / organisme]", en: "[Place / organisation]" },
      text: { fr: "Dupliquez ce bloc dans data/profile.js pour ajouter une étape.", en: "Duplicate this block in data/profile.js to add a milestone." },
      kind: "project"
    }
  ],

  /* --- 10. ENGAGEMENT & LEADERSHIP ---------------------------------------- */
  engagement: [
    {
      axis: "mgmt",
      title: { fr: "Karaté — pratique et vie associative", en: "Karate — practice and club life" },
      org: { fr: "[Nom du club / fédération — à compléter]", en: "[Club / federation name — to complete]" },
      period: "[Période]",
      text: {
        fr: "Pratique sportive régulière et participation à la vie du club. La discipline martiale a une contrepartie directe dans le travail statistique : la répétition de la méthode, la correction du détail, la constance sur la durée.",
        en: "Regular practice and involvement in club life. Martial discipline has a direct counterpart in statistical work: repeating the method, correcting the detail, staying consistent over time."
      },
      role: { fr: "[Rôle exact — à confirmer, ne pas surestimer]", en: "[Exact role — to confirm, do not overstate]" }
    },
    {
      axis: "data",
      title: { fr: "Appui technique associatif — informatique, données et organisation", en: "Volunteer technical support — IT, data and organisation" },
      org: { fr: "[Structure associative — à compléter]", en: "[Association — to complete]" },
      period: "[Période]",
      text: {
        fr: "Contributions bénévoles autour de l'informatique, de la statistique, de la planification, du suivi-évaluation, de la communication, de la gestion de données, de la création d'outils et de l'animation de communauté.",
        en: "Volunteer contributions around IT, statistics, planning, monitoring & evaluation, communication, data management, tool building and community management."
      },
      role: { fr: "[Rôle exact — à confirmer]", en: "[Exact role — to confirm]" }
    }
  ],

  /* --- 11. INTÉRÊTS ACADÉMIQUES ------------------------------------------- */
  academicInterests: [
    { axis: "mgmt", name: { fr: "Management de projets internationaux", en: "International Project Management" },
      why: { fr: "Relier la conception d'un projet à sa mise en œuvre réelle dans des environnements contraints.", en: "Connecting project design to actual delivery in resource-constrained environments." } },
    { axis: "stat", name: { fr: "Suivi & évaluation", en: "Monitoring & Evaluation" },
      why: { fr: "C'est le point où la statistique devient une décision de gestion — le cœur de mon expérience à l'ATDA.", en: "The point where statistics becomes a management decision — the core of my ATDA experience." } },
    { axis: "data", name: { fr: "Business & Data Analytics", en: "Business & Data Analytics" },
      why: { fr: "Mettre l'analyse au service d'un arbitrage concret plutôt que d'un rapport de plus.", en: "Putting analysis at the service of a real trade-off rather than one more report." } },
    { axis: "stat", name: { fr: "Statistique appliquée", en: "Applied Statistics" },
      why: { fr: "Ma formation de base : produire une information dont on peut discuter la fiabilité.", en: "My core training: producing information whose reliability can be discussed." } },
    { axis: "data", name: { fr: "Transformation numérique & systèmes d'information", en: "Digital Transformation & Information Systems" },
      why: { fr: "Beaucoup de processus publics restent sur papier alors qu'ils pourraient être fiabilisés et accélérés.", en: "Many public processes remain on paper when they could be made faster and more reliable." } },
    { axis: "mgmt", name: { fr: "Politiques publiques & gouvernance", en: "Public Policy & Governance" },
      why: { fr: "Comprendre les règles et les incitations qui déterminent si une donnée sera utilisée.", en: "Understanding the rules and incentives that decide whether data ever gets used." } },
    { axis: "data", name: { fr: "Ingénierie de l'intelligence artificielle", en: "Artificial Intelligence Engineering" },
      why: { fr: "Prolonger l'analyse statistique par des méthodes d'apprentissage, avec les précautions que cela impose.", en: "Extending statistical analysis with learning methods, with the caution that requires." } },
    { axis: "stat", name: { fr: "Changement climatique & risques de catastrophes", en: "Climate Change & Disaster Risk Management" },
      why: { fr: "L'agriculture béninoise est directement exposée ; la mesure du risque y est une question de développement.", en: "Beninese agriculture is directly exposed; measuring risk there is a development question." } }
  ],

  /* --- 12. INTÉRÊTS DE RECHERCHE ------------------------------------------ */
  researchInterests: {
    intro: {
      fr: "Je n'ai pas encore de publication. Les pistes ci-dessous sont celles que je souhaite explorer dans le cadre d'un mémoire de Master.",
      en: "I have no publications yet. The directions below are those I would like to explore in a Master's thesis."
    },
    items: [
      { axis: "stat", q: { fr: "Qu'est-ce qui fait qu'un système de suivi-évaluation est réellement utilisé par les décideurs qu'il est censé servir ?", en: "What makes a monitoring & evaluation system actually used by the decision-makers it is meant to serve?" } },
      { axis: "data", q: { fr: "Quel effet la collecte numérique a-t-elle sur la qualité et la rapidité des données d'enquête agricole en contexte rural ?", en: "How does digital collection affect the quality and timeliness of agricultural survey data in rural settings?" } },
      { axis: "mgmt", q: { fr: "Comment la cartographie des risques modifie-t-elle concrètement les pratiques d'une agence publique ?", en: "How does risk mapping concretely change the practices of a public agency?" } },
      { axis: "data", q: { fr: "À quelles conditions la digitalisation d'un processus administratif améliore-t-elle le service rendu plutôt que de le déplacer ?", en: "Under what conditions does digitising an administrative process improve the service rather than merely relocate it?" } }
    ],
    publications: []   // ajoutez ici articles, mémoires, communications
  },

  /* --- 13. RÉALISATIONS --------------------------------------------------- */
  achievements: [
    { axis: "mgmt", year: "[Année]", title: { fr: "Major de promotion — Licence Marketing et Management des Organisations", en: "Top of class — Bachelor in Marketing and Organisational Management" },
      detail: { fr: "FASEG, Université de Parakou — 14,69/20.", en: "FASEG, University of Parakou — 14.69/20." } },
    { axis: "stat", year: "[Année]", title: { fr: "Licence professionnelle en Statistique Appliquée, mention Bien", en: "Professional Bachelor in Applied Statistics, grade Bien" },
      detail: { fr: "ENSPD, Université de Parakou — 14,88/20.", en: "ENSPD, University of Parakou — 14.88/20." } },
    { axis: "mgmt", year: "2025", title: { fr: "Contribution au rapport de cartographie des risques 2026", en: "Contributor to the 2026 risk mapping report" },
      detail: { fr: "ATDA Pôle 4, Bénin.", en: "ATDA Pole 4, Benin." } },
    { axis: "data", year: "[Année]", title: { fr: "[Certification — à compléter uniquement si obtenue]", en: "[Certification — add only once actually obtained]" },
      detail: { fr: "[Organisme, date, identifiant de vérification]", en: "[Issuer, date, verification ID]" } }
  ],

  /* --- 14. PROFIL BOURSE -------------------------------------------------- */
  scholarship: {
    intro: {
      fr: "Cette section s'adresse aux jurys de bourses et aux responsables d'admission. Elle rassemble en une page ce qu'ils cherchent habituellement dans un dossier.",
      en: "This section is written for scholarship panels and admissions officers. It gathers on one page what such a file is usually assessed on."
    },
    blocks: [
      {
        key: "background",
        title: { fr: "Parcours académique", en: "Academic background" },
        text: {
          fr: "Deux licences professionnelles obtenues à l'Université de Parakou : Statistique Appliquée (ENSPD, mention Bien, 14,88/20) et Marketing et Management des Organisations (FASEG, major de promotion, 14,69/20). Deux disciplines rarement associées, qui couvrent la production de l'information et son usage organisationnel.",
          en: "Two professional bachelor's degrees from the University of Parakou: Applied Statistics (ENSPD, grade Bien, 14.88/20) and Marketing and Organisational Management (FASEG, top of class, 14.69/20). Two rarely combined disciplines, covering both the production of information and its organisational use."
        }
      },
      {
        key: "goals",
        title: { fr: "Objectifs de carrière", en: "Career goals" },
        text: {
          fr: "Devenir spécialiste de la conception, du suivi et de l'évaluation de projets et de politiques de développement, dans une organisation internationale, une agence de développement, une institution publique ou un cabinet de conseil, en gardant une compétence technique réelle sur les données.",
          en: "To become a specialist in the design, monitoring and evaluation of development projects and policies — in an international organisation, a development agency, a public institution or a consultancy — while keeping genuine technical command of the data."
        }
      },
      {
        key: "why",
        title: { fr: "Pourquoi une formation internationale", en: "Why international education" },
        text: {
          fr: "Les méthodes d'évaluation d'impact, d'analytique et de transformation numérique que je veux maîtriser sont enseignées de manière plus approfondie à l'étranger, et se travaillent mieux au contact d'autres contextes nationaux. Une bourse ne finance pas seulement des cours : elle donne accès à un niveau d'exigence méthodologique et à un réseau professionnel que je ramènerai au Bénin.",
          en: "The impact-evaluation, analytics and digital-transformation methods I want to master are taught in greater depth abroad, and are best learned against other national contexts. A scholarship does not fund coursework alone: it gives access to a level of methodological rigour and a professional network that I intend to bring back to Benin."
        }
      },
      {
        key: "leadership",
        title: { fr: "Leadership & engagement", en: "Leadership & engagement" },
        text: {
          fr: "Engagement associatif et sportif (karaté), contributions bénévoles en informatique, statistique, planification, suivi-évaluation et animation de communauté. [À COMPLÉTER — préciser les responsabilités réellement exercées.]",
          en: "Community and sports involvement (karate), volunteer contributions in IT, statistics, planning, monitoring & evaluation and community management. [À COMPLÉTER — specify the responsibilities actually held.]"
        }
      },
      {
        key: "impact",
        title: { fr: "Retour et impact attendus", en: "Expected return and impact" },
        text: {
          fr: "Contribuer à ce que les décisions publiques et les projets de développement au Bénin s'appuient sur des données produites correctement, disponibles à temps et effectivement lues. Cela passe par la formation d'autres profils, la numérisation de processus et la qualité des dispositifs de suivi-évaluation.",
          en: "To help ensure that public decisions and development projects in Benin rest on data that is properly produced, available on time and actually read. That means training others, digitising processes and improving the quality of monitoring & evaluation systems."
        }
      },
      {
        key: "fit",
        title: { fr: "Programmes visés", en: "Target programmes" },
        text: {
          fr: "Master en management de projets internationaux, business analytics, systèmes d'information, suivi-évaluation des politiques publiques, data analytics/science, gouvernance ou gestion des risques climatiques. [À COMPLÉTER — nommer 3 à 5 programmes précis renforce nettement la crédibilité de cette section.]",
          en: "Master's in international project management, business analytics, information systems, monitoring & evaluation of public policy, data analytics/science, governance or climate risk management. [À COMPLÉTER — naming 3 to 5 specific programmes makes this section markedly more credible.]"
        }
      }
    ]
  },

  /* --- 15. IMPACT --------------------------------------------------------- */
  impact: {
    statement: {
      fr: "Au Bénin, la contrainte n'est pas seulement l'absence de données. C'est souvent l'écart entre la donnée produite et la décision prise. C'est cet écart que je veux réduire.",
      en: "In Benin, the constraint is not only missing data. It is often the gap between the data produced and the decision taken. That gap is what I want to narrow."
    },
    pillars: [
      { axis: "stat", title: { fr: "Décider à partir de faits mesurés", en: "Decide from measured facts" },
        text: { fr: "Renforcer la qualité des enquêtes, des indicateurs et des dispositifs de suivi-évaluation dans les programmes publics et agricoles.", en: "Strengthen the quality of surveys, indicators and M&E systems in public and agricultural programmes." } },
      { axis: "data", title: { fr: "Numériser ce qui ralentit", en: "Digitise what slows things down" },
        text: { fr: "Remplacer les circuits papier et les saisies manuelles par des outils simples, tenables et appropriables localement.", en: "Replace paper trails and manual entry with simple tools that are sustainable and locally owned." } },
      { axis: "mgmt", title: { fr: "Rendre les projets plus efficaces", en: "Make projects work better" },
        text: { fr: "Appliquer la gestion des risques et le suivi de performance aux projets de développement pour réduire les écarts entre prévu et réalisé.", en: "Apply risk management and performance monitoring to development projects to shrink the gap between planned and delivered." } },
      { axis: "mgmt", title: { fr: "Transmettre", en: "Pass it on" },
        text: { fr: "Former des jeunes professionnels béninois aux méthodes de données et d'évaluation — l'impact d'une compétence se multiplie quand elle est partagée.", en: "Train young Beninese professionals in data and evaluation methods — a skill's impact multiplies once it is shared." } }
    ]
  },

  /* --- 16. DOCUMENTS ------------------------------------------------------ */
  /* status : "public" (téléchargeable) | "request" (sur demande) | "soon"    */
  documents: [
    { name: { fr: "CV (PDF)", en: "Résumé / CV (PDF)" }, status: "public", url: "assets/docs/CV.pdf" },
    { name: { fr: "Relevés de notes", en: "Academic transcripts" }, status: "request", url: "" },
    { name: { fr: "Diplômes de licence", en: "Bachelor's degree certificates" }, status: "request", url: "" },
    { name: { fr: "Attestations de stage", en: "Internship certificates" }, status: "request", url: "" },
    { name: { fr: "Lettres de recommandation", en: "Recommendation letters" }, status: "request", url: "" },
    { name: { fr: "Portfolio de projets détaillé", en: "Detailed project portfolio" }, status: "soon", url: "" }
  ],

  /* --- 17. APPELS À L'ACTION ---------------------------------------------- */
  audiences: [
    { key: "universities", label: { fr: "Universités", en: "Universities" },
      cta: { fr: "Explorer mon parcours académique", en: "Explore my academic journey" }, target: "#journey" },
    { key: "recruiters", label: { fr: "Recruteurs", en: "Recruiters" },
      cta: { fr: "Voir mon profil professionnel", en: "View my professional profile" }, target: "#experience" },
    { key: "scholarships", label: { fr: "Organismes de bourses", en: "Scholarship bodies" },
      cta: { fr: "Consulter mon profil bourse", en: "Explore my scholarship profile" }, target: "#scholarship" }
  ]
};
