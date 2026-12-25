# 🌐 Prince Simbi — Portfolio Officiel

Mon espace public est organisé en plusieurs pages indépendantes : accueil, à propos, projets,
compétences, mentalité, ambitions, journal et contact.

## 🚀 Déploiement sur Vercel
1. Allez sur [vercel.com](https://vercel.com) et connectez votre compte GitHub (`PrinceSimbi-oss`)
2. Cliquez **Add New → Project** et importez `prince-simbi-portfolio`
3. Cliquez **Deploy** — aucune configuration nécessaire (site statique HTML/CSS/JS)

## ✏️ Ajouter un projet
Ouvrez `js/projects.js`, copiez un bloc dans `PROJECTS`, modifiez le titre, la description,
les technologies et les liens (`downloadUrl`, `codeUrl`). La page `projets.html` se met à jour automatiquement.
Les compétences sont affichées dans `competences.html` et les entrées du journal dans `journal.html`.

## 🛠️ Structure
- `index.html` — accueil
- `a-propos.html` — présentation
- `projets.html` — projets
- `competences.html` — compétences
- `mentalite.html` — principes et philosophie
- `ambitions.html` — objectifs et parcours
- `journal.html` — journal d'apprentissage
- `contact.html` — formulaire et coordonnées
- `css/style.css` — design (thème sombre violet/cyan, animations)
- `js/projects.js` — ⚙️ données : projets, compétences, journal
- `js/main.js` — interactions partagées entre les pages
- `vercel.json` — configuration de déploiement

© Prince Simbi — Tous droits réservés.
