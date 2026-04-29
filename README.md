# Martin — Courtage immobilier

Site Martin (landing + parcours de création de dossier).

## Stack

- HTML / CSS / JSX statique.
- React 18 + ReactDOM chargés via CDN (UMD).
- Babel Standalone pour la compilation JSX dans le navigateur.
- Pas de build, pas de bundler, pas de `node_modules`.

Déploiement = copier les fichiers du repo sur n'importe quel serveur HTTP (XAMPP, Nginx, Apache, S3 + CloudFront, GitHub Pages…).

## Structure

```
.
├── index.html           Landing publique
├── dossier.html         Parcours « Créer mon dossier » (10 étapes)
├── assets/              Images publiques (logo, …)
└── src/
    ├── styles/
    │   ├── styles.css   Styles partagés (landing + dossier)
    │   └── dossier.css  Styles spécifiques au parcours dossier
    ├── shared/
    │   └── icons.jsx    Composant <StepIcon /> partagé
    ├── landing/
    │   ├── simulator.jsx
    │   ├── sections1.jsx (Header, Hero, Stats, Manifesto, HowItWorks)
    │   └── sections2.jsx (Savings, Features, Banks, Testimonials, Reassure, FAQ, FinalCTA, Footer)
    └── dossier/
        ├── core.jsx     State engine, calculs, datasets, persistence
        ├── shell.jsx    TopBar, Stepper, Dashboard, FooterNav, Welcome, SuccessOverlay
        ├── steps-1to3.jsx (Identité, Co-emprunteur, Bien)
        ├── steps-4to6.jsx (Foyer, Profession, Charges, Banque & Patrimoine)
        └── steps-7to9.jsx (Quiz, Documents, Récapitulatif)
```

## Lancer en local

Ouvrir `http://localhost/2026-zelian-martin/index.html` via XAMPP, ou n'importe quel serveur statique :

```bash
# Python
python -m http.server 8080
```

Puis http://localhost:8080/index.html

> Le simple double-clic sur `index.html` (protocole `file://`) ne fonctionne pas — les `<script type="text/babel" src="…">` exigent HTTP.

## Données utilisateur

Le parcours dossier persiste son état en `localStorage` (clé définie dans `src/dossier/core.jsx` — `STORAGE_KEY`). Aucune donnée ne quitte le navigateur. Aucun appel réseau sortant en dehors des CDN React/Babel et Google Fonts.

## Numéro ORIAS

Centralisé dans `index.html` (`ORIAS_NUMBER`). À mettre à jour à un seul endroit.
