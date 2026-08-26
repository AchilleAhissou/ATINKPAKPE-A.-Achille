/* =============================================================================
   ui.js — Libellés de l'interface (navigation, boutons, titres de sections).
   Modifiez ce fichier uniquement pour changer le vocabulaire du site.
   Votre contenu personnel se trouve dans data/profile.js.
   ========================================================================== */

const UI = {
  nav: {
    axes:       { fr: "Positionnement", en: "Positioning" },
    about:      { fr: "À propos",       en: "About" },
    journey:    { fr: "Parcours",       en: "Journey" },
    experience: { fr: "Expériences",    en: "Experience" },
    projects:   { fr: "Projets",        en: "Projects" },
    skills:     { fr: "Compétences",    en: "Skills" },
    interests:  { fr: "Recherche",      en: "Research" },
    scholarship:{ fr: "Profil bourse",  en: "Scholarship" },
    impact:     { fr: "Impact",         en: "Impact" },
    contact:    { fr: "Contact",        en: "Contact" }
  },

  sections: {
    axes: {
      eyebrow: { fr: "Positionnement", en: "Positioning" },
      title:   { fr: "Trois axes, un seul métier", en: "Three axes, one line of work" },
      lead: {
        fr: "Un profil pluridisciplinaire n'est utile que s'il converge. Les miens convergent vers une chaîne unique : produire une information fiable, la rendre utilisable, et la placer là où une décision se prend.",
        en: "A multidisciplinary profile is only useful if it converges. Mine converge on a single chain: produce reliable information, make it usable, and put it where a decision is made."
      }
    },
    about:      { eyebrow: { fr: "À propos", en: "About" }, title: { fr: "Qui je suis", en: "Who I am" } },
    journey:    { eyebrow: { fr: "Parcours", en: "Journey" }, title: { fr: "Comment j'en suis arrivé là", en: "How I got here" },
                  lead: { fr: "Chronologie de la formation, des stages et des réalisations.", en: "A chronology of studies, internships and milestones." } },
    experience: { eyebrow: { fr: "Expériences", en: "Experience" }, title: { fr: "Ce que j'ai fait, et où", en: "What I have done, and where" },
                  lead: { fr: "Chaque poste est rattaché à l'axe qu'il a nourri.", en: "Each role is tagged with the axis it fed." } },
    education:  { eyebrow: { fr: "Formation", en: "Education" }, title: { fr: "Deux licences complémentaires", en: "Two complementary degrees" } },
    projects:   { eyebrow: { fr: "Projets", en: "Projects" }, title: { fr: "Travaux et réalisations", en: "Work and outputs" },
                  lead: { fr: "Chaque fiche décrit le problème, la contribution et ce qui en a été appris.", en: "Each entry states the problem, the contribution and what was learned." } },
    skills:     { eyebrow: { fr: "Compétences", en: "Skills" }, title: { fr: "Outils et méthodes", en: "Tools and methods" },
                  lead: { fr: "Aucun pourcentage : seulement des outils réellement utilisés, et un niveau lorsqu'il est assumé.", en: "No percentages: only tools genuinely used, with a level stated where it can be defended." } },
    academic:   { eyebrow: { fr: "Intérêts académiques", en: "Academic interests" }, title: { fr: "Ce que je veux étudier", en: "What I want to study" } },
    research:   { eyebrow: { fr: "Recherche", en: "Research" }, title: { fr: "Questions que je veux traiter", en: "Questions I want to work on" } },
    achievements:{ eyebrow: { fr: "Réalisations", en: "Achievements" }, title: { fr: "Ce qui est vérifiable", en: "What can be verified" } },
    engagement: { eyebrow: { fr: "Engagement", en: "Engagement" }, title: { fr: "En dehors du bureau", en: "Outside the office" } },
    scholarship:{ eyebrow: { fr: "Profil bourse", en: "Scholarship profile" }, title: { fr: "Dossier de candidature en une page", en: "The application file on one page" } },
    impact:     { eyebrow: { fr: "Impact", en: "Impact" }, title: { fr: "L'écart que je veux réduire", en: "The gap I want to narrow" } },
    documents:  { eyebrow: { fr: "Documents", en: "Documents" }, title: { fr: "Pièces du dossier", en: "Supporting documents" },
                  lead: { fr: "Les documents contenant des données personnelles ne sont pas publiés en ligne.", en: "Documents containing personal data are not published online." } },
    contact:    { eyebrow: { fr: "Contact", en: "Contact" }, title: { fr: "Prendre contact", en: "Get in touch" } }
  },

  labels: {
    exploreJourney:  { fr: "Découvrir mon parcours", en: "Explore my journey" },
    downloadCv:      { fr: "Télécharger le CV",       en: "Download CV" },
    scholarshipCta:  { fr: "Profil bourse",           en: "Scholarship profile" },
    all:             { fr: "Tout",                    en: "All" },
    viewProject:     { fr: "Voir le projet",          en: "View project" },
    details:         { fr: "Détails",                 en: "Details" },
    close:           { fr: "Fermer",                  en: "Close" },
    context:         { fr: "Contexte",                en: "Context" },
    problem:         { fr: "Problème",                en: "Problem" },
    objective:       { fr: "Objectif",                en: "Objective" },
    contribution:    { fr: "Ma contribution",         en: "My contribution" },
    tools:           { fr: "Outils",                  en: "Tools" },
    skillsUsed:      { fr: "Compétences mobilisées",  en: "Skills applied" },
    results:         { fr: "Résultats",               en: "Results" },
    challenges:      { fr: "Difficultés",             en: "Challenges" },
    learned:         { fr: "Ce que j'en ai appris",   en: "What I learned" },
    potentialImpact: { fr: "Impact potentiel",        en: "Potential impact" },
    missions:        { fr: "Missions",                en: "Responsibilities" },
    languages:       { fr: "Langues",                 en: "Languages" },
    availableRequest:{ fr: "Sur demande",             en: "Available on request" },
    comingSoon:      { fr: "À venir",                 en: "Coming soon" },
    download:        { fr: "Télécharger",             en: "Download" },
    email:           { fr: "Email",                   en: "Email" },
    location:        { fr: "Localisation",            en: "Location" },
    theme:           { fr: "Changer de thème",        en: "Toggle theme" },
    language:        { fr: "Changer de langue",       en: "Switch language" },
    menu:            { fr: "Menu",                    en: "Menu" },
    noPublications:  { fr: "Aucune publication pour le moment.", en: "No publications yet." },
    filterAxis:      { fr: "Filtrer par axe",         en: "Filter by axis" },
    photoPlaceholder:{ fr: "Photo professionnelle à ajouter", en: "Professional photo to be added" },
    backToTop:       { fr: "Haut de page",            en: "Back to top" },
    lastUpdate:      { fr: "Mis à jour",              en: "Updated" },
    audienceIntro:   { fr: "Vous êtes…",              en: "You are…" },
    convergence:     { fr: "De la donnée à la décision", en: "From data to decision" }
  },

  levels: {
    beginner:     { fr: "Débutant",      en: "Beginner" },
    intermediate: { fr: "Intermédiaire", en: "Intermediate" },
    advanced:     { fr: "Avancé",        en: "Advanced" }
  },

  footer: {
    note: {
      fr: "Portfolio académique et professionnel. Les documents personnels ne sont pas publiés publiquement.",
      en: "Academic and professional portfolio. Personal documents are not published publicly."
    }
  }
};
