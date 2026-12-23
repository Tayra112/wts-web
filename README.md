# Welcome to Sart — site web

Site statique pour l'ASBL **Welcome to Sart** (Comité des Fêtes de Sart-Messire-Guillaume).

- **Stack :** [Astro](https://astro.build) (site statique)
- **Édition non-tech :** [Decap CMS](/admin/) (interface d'admin avec formulaires)
- **Inscriptions :** lien/embed **Tally** (recommandé : limite de places max + synchro auto vers Google Sheets / Drive) ou Google Forms
- **Hébergement cible :** serveur du comité (fichiers statiques) — une démo est aussi déployable sur GitHub Pages

## Démarrer en local

Prérequis : Node.js (>= 18).

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:4321/wts-web/

### Tester l'admin (édition non-tech) en local

Dans un **second terminal** :

```bash
npx decap-server
```

Puis ouvrir http://localhost:4321/wts-web/admin/

> L'admin local modifie directement les fichiers du dossier `src/content/events/` (pas besoin d'auth GitHub en local).

## Modifier le contenu (sans code)

- **Événements :** via `/admin/` → “Événements”, ou en éditant les fichiers Markdown dans `src/content/events/`.
- **Pages fixes :** `src/pages/` (contact, bénévoles, sponsors…).
- **Images / logos :** `public/images/` (les logos sont dans `public/images/` ; les photos uploadées via l'admin vont dans `public/images/uploads/`).

### Ajouter un événement

1. `/admin/` → Événements → “Nouvel événement”
2. Remplir titre, date, lieu, résumé, contenu, photo
3. Mettre le **lien d'inscription** (Tally) dans “Lien d'inscription”
4. (Optionnel) coller le lien d'embed Tally (`https://tally.so/embed/…`) pour intégrer le formulaire dans la page
5. Publier

## Inscriptions (Tally + Google Sheets)

1. Créer le formulaire sur https://tally.so
2. Activer la **limite de réponses / places max** (par formulaire ou par option)
3. Connecter Tally à **Google Sheets** → les réponses remplissent automatiquement un tableau dans le Drive
4. Copier le lien du formulaire dans le champ “Lien d'inscription” de l'événement (et l'embed si souhaité)

> Google Forms fonctionne aussi (embed/lien) ; le quota max automatique est plus limité qu'avec Tally.

## Déploiement

### GitHub Pages (démo)

Un workflow est fourni : `.github/workflows/deploy.yml`.

1. Pousser le repo sur GitHub (branche `main`)
2. Dans **Settings → Pages → Source**, choisir **GitHub Actions**
3. Le site sera publié sur `https://tayra112.github.io/wts-web/`

### Serveur du comité (production, recommandé)

Le site est **statique** : après `npm run build`, le dossier `dist/` contient des fichiers HTML/CSS/JS à déposer sur n'importe quel hébergement web (comme le site actuel).

```bash
npm run build
# déposer le contenu de dist/ sur le serveur
```

Pour que l'admin `/admin/` fonctionne en production, il faut configurer le `backend` dans `public/admin/config.yml` (git-gateway / GitHub OAuth) et le brancher au dépôt. À faire lors de la mise en place serveur (quand l'accès sera disponible).

## Structure

- `src/content/events/*.md` — les événements (une fiche = un fichier)
- `src/pages/` — pages du site
- `src/layouts/BaseLayout.astro` — gabarit (header/footer)
- `src/styles/global.css` — styles
- `public/images/` — logos et images
- `src/pages/admin.astro` — page d'édition Decap CMS (`/wts-web/admin/`)
- `public/admin/config.yml` — configuration Decap CMS

## À faire avant mise en production

- [ ] Remplacer les photos placeholder par les vraies photos
- [ ] Remplacer le lien Tally de démo par les vrais formulaires
- [ ] Compléter les mentions légales (n° BCE, siège social)
- [ ] Vérifier les textes de chaque événement
- [ ] Brancher le domaine `welcometosart.be` sur l'hébergement final
- [ ] Configurer l'auth de l'admin `/admin/` pour la production
