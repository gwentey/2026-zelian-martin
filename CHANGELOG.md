# Changelog

Toutes les modifications notables de ce projet sont documentées ici.

Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et le projet adhère au [versionnage sémantique](https://semver.org/lang/fr/).

## [Unreleased] — 2026-04-26

### Ajouté

- **Page d'accueil `index.html`** (Landing Martin) — déployée depuis le bundle handoff `Mortgage broker _ Martin-handoff.zip`. Sections : Header, Hero + Simulator, Stats, Manifeste, Comment ça marche, Économies, Features, Banques, Témoignages, Réassurance, FAQ, CTA final, Footer, TweaksPanel.
- **Page `dossier.html`** (Créer mon dossier) — parcours en 9 étapes (Identité, Co-emprunteur, Bien, Famille, Profession, Finances, Quiz, Documents, Récap) avec écrans Welcome et Success, sauvegarde automatique localStorage, dashboard latéral et stepper.
- **Composants JSX partagés** : `tweaks-panel.jsx`, `icons.jsx`, `simulator.jsx`, `sections1.jsx`, `sections2.jsx`.
- **Composants dossier** : `dossier-core.jsx`, `dossier-shell.jsx`, `dossier-steps-1to3.jsx`, `dossier-steps-4to6.jsx`, `dossier-steps-7to9.jsx`.
- **Styles** : `styles.css` (design system Landing) et `dossier.css` (parcours dossier).
- **Assets** : `assets/martin-logo.png`.

### Modifié

- **Navigation inter-pages** : tous les CTA « Simuler mon prêt » et « Créer mon dossier » pointent désormais vers `dossier.html` (URL propre) au lieu de `Cr%C3%A9er%20mon%20dossier.html` (encodage URL du prototype).
- **Bouton « Quitter » du dossier** : pointe vers `index.html` au lieu de `Martin Landing.html`.
- **Footer (`sections2.jsx`)** : ajout d'une mention finale en italique « Fait à Paris, avec une cravate. » sous la ligne `zelian.fr`.

### Stack

- React 18.3.1 + ReactDOM (UMD via unpkg)
- Babel Standalone 7.29.0 pour la compilation JSX in-browser
- Polices Google : Nunito + Inter
- Pas de bundler, pas de build step — servi directement par XAMPP/Apache
