# Portfolio académique & professionnel

Site personnel bilingue (EN/FR) conçu pour accompagner des candidatures à des
Masters internationaux et à des bourses d'études.

Aucune dépendance, aucune étape de compilation : HTML, CSS et JavaScript
natifs. Il se déploie tel quel sur GitHub Pages, Netlify ou Vercel.

---

## 1. Lancer le site en local

**Option A — le plus simple**
Double-cliquez sur `index.html`. Le site s'ouvre dans votre navigateur.

**Option B — avec un petit serveur (recommandé)**
Certaines fonctions de navigateur se comportent mieux via `http://` que via
`file://`.

```bash
cd portfolio
python3 -m http.server 8000
# puis ouvrez http://localhost:8000
```

Avec Node.js installé, l'équivalent est `npx serve .`.

---

## 2. Personnaliser le contenu

**Vous n'avez besoin de modifier qu'un seul fichier : `data/profile.js`.**

Il contient tout votre contenu, en français (`fr`) et en anglais (`en`) :

| Section du fichier    | Ce qu'elle contient |
|-----------------------|---------------------|
| `meta`                | Nom, initiales, email, LinkedIn, lien du CV, photo |
| `axes`                | Les trois axes du positionnement — le cœur du site |
| `hero`                | La phrase d'accroche de la page d'accueil |
| `about`               | Présentation personnelle et chiffres clés |
| `education`           | Les deux licences |
| `experience`          | Stages et postes |
| `projects`            | Fiches projets (12 rubriques par projet) |
| `skills` / `languages`| Compétences par catégorie |
| `journey`             | La chronologie |
| `engagement`          | Vie associative et sportive |
| `academicInterests`   | Domaines d'étude visés |
| `researchInterests`   | Questions de recherche, publications |
| `achievements`        | Réalisations vérifiables |
| `scholarship`         | La synthèse destinée aux jurys de bourses |
| `impact`              | La vision d'impact |
| `documents`           | Pièces du dossier et leur statut d'accès |

Le vocabulaire de l'interface (titres de sections, libellés de boutons) se
trouve dans `data/ui.js`. Vous n'avez normalement pas à y toucher.

### Ajouter un élément

Chaque liste fonctionne pareil : copiez un bloc `{ … }` existant, collez-le,
modifiez les valeurs. Pour ajouter un projet, dupliquez un objet de
`projects`. Pour ajouter une étape au parcours, dupliquez un objet de
`journey`.

### Les champs à remplir

Le contenu livré ne contient **aucune information inventée**. Deux marqueurs
signalent ce qui vous attend :

- `[À COMPLÉTER]` — l'information manque, il faut l'ajouter.
- `[À CONFIRMER]` — une formulation est proposée mais doit être vérifiée
  avant d'être montrée à un jury.

Cherchez ces marqueurs dans `data/profile.js` (Ctrl+F) et traitez-les tous
avant de publier. Un portfolio contenant encore des crochets est plus
dommageable qu'un portfolio plus court.

### Les axes

Chaque expérience, projet et compétence porte un champ `axis` valant
`"stat"`, `"data"` ou `"mgmt"`. C'est ce qui donne au site sa couleur et sa
cohérence : un visiteur comprend en un coup d'œil que la polyvalence du
profil est organisée, pas dispersée. Si vous ajoutez un élément, pensez à
lui attribuer un axe.

---

## 3. Ajouter vos fichiers

| Fichier | Emplacement | Remarque |
|---------|-------------|----------|
| Photo professionnelle | `assets/img/photo.jpg` | Format portrait (4:5), 800×1000 px suffit |
| CV en PDF | `assets/docs/CV.pdf` | Le bouton « Télécharger le CV » pointe déjà ici |
| Image de partage | `assets/img/og-cover.png` | 1200×630 px, s'affiche quand le lien est partagé |

Ne déposez **jamais** dans ce dossier vos relevés de notes, diplômes ou
attestations : tout ce qui est poussé sur GitHub devient public. Ces pièces
restent en statut `"request"` dans `data/profile.js` et s'affichent comme
« Sur demande ».

---

## 4. Référencement (SEO)

Ouvrez `index.html` et remplacez partout :

- `[VOTRE NOM]` par votre nom complet ;
- `https://votre-nom.github.io/portfolio/` par l'URL réelle du site.

Les balises `<title>`, `<meta name="description">`, Open Graph et les données
structurées `schema.org/Person` sont déjà en place. Elles permettent au site
de sortir quand quelqu'un cherche votre nom — ce que font systématiquement
les comités d'admission.

---

## 5. Publier sur GitHub Pages

```bash
cd portfolio
git init
git add .
git commit -m "Portfolio initial"
git branch -M main
git remote add origin https://github.com/VOTRE-COMPTE/portfolio.git
git push -u origin main
```

Puis, sur GitHub : **Settings → Pages → Source : Deploy from a branch →
Branch : `main` / `root` → Save**.

Le site est en ligne après une à deux minutes sur
`https://VOTRE-COMPTE.github.io/portfolio/`.

Pour une URL plus courte du type `https://VOTRE-COMPTE.github.io/`, nommez le
dépôt `VOTRE-COMPTE.github.io`.

Le fichier `.nojekyll` est déjà présent : il évite que GitHub ignore certains
fichiers.

---

## 6. Structure du projet

```
portfolio/
├── index.html              Structure de la page, SEO, données structurées
├── .nojekyll               Pour GitHub Pages
├── README.md
├── data/
│   ├── profile.js          ← VOTRE CONTENU (le seul fichier à modifier)
│   └── ui.js               Libellés de l'interface
└── assets/
    ├── css/styles.css      Identité visuelle : tokens, thèmes, composants
    ├── js/app.js           Rendu des sections et interactions
    ├── img/                Photo, image de partage
    └── docs/               CV public uniquement
```

---

## 7. Ce qui est prévu

- Bilingue anglais / français, l'anglais par défaut, bascule en un clic.
- Thème clair et thème sombre, mémorisés d'une visite à l'autre.
- Responsive du mobile au grand écran.
- Navigation clavier, contrastes WCAG AA, `prefers-reduced-motion` respecté,
  lien d'évitement, structure sémantique.
- Feuille de style d'impression : `Ctrl+P` produit une version papier propre.
- Aucune dépendance externe hors les deux polices Google Fonts.

---

## 8. Passer à Next.js plus tard

Le fichier `data/profile.js` est un objet JavaScript pur. Pour migrer vers
Next.js, React ou Astro, renommez-le `profile.ts`, ajoutez `export default` et
réutilisez-le tel quel : seul le rendu change, votre contenu est déjà séparé.
