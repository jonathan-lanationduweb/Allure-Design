# Allure-Design

Refonte du site vitrine Allure Design.

Site vitrine d’Allure Design, entreprise de rénovation et d’aménagement intérieur à Paris et en Île-de-France.

| Version | Contenu | État |
| --- | --- | --- |
| v0.1.0 | Maquette cliquable (itération v0.3 en cours), inventaire, plan du site, recette | **en validation** |
| v0.2.0 | Site statique de préproduction | à venir |
| v1.0.0 | Thème à blocs et module WordPress, mise en ligne | à venir |

## Voir la maquette

Prérequis : Python 3.9 ou plus récent, sans aucune dépendance.

```sh
python tools/build-prototype.py              # assemble prototype/html/ depuis prototype/src/
python -m http.server 8765 --directory prototype
```

Ouvrir ensuite <http://localhost:8765/html/index.html>. Le bouton « Maquette v0.1 · Écrans », en bas à droite, liste tous les écrans et leurs états. Le guide visuel se trouve sur `html/guide.html`.

L’ouverture directe des fichiers (`file://`) fonctionne aussi, mais il vaut mieux passer par un serveur, plus proche de la production.

## Architecture

```text
README.md
docs/
  01-inventaire-et-domaine.md    Existant WordPress, DNS, messagerie, données à obtenir
  02-plan-du-site-et-redirections.md
  03-maquette-et-choix.md        DA, mouvements, contraintes Floral/Kubio, blocs éditables
  04-recette.md                  Critères de recette v0.1 → v1.0
  data/                          inventaire-wordpress.csv, redirections.csv
prototype/
  src/parts/                     En-tête, pied, barre de maquette  → futurs parts/ du thème
  src/pages/                     Corps de page + métadonnées       → futurs templates/
  html/                          Pages générées (ne pas modifier à la main)
  css/                           variables · base · layout · components · pages
  js/                            Un module par interaction (etat, voile, menu, devoile, avant-apres, devis, maquette)
  assets/                        logo/ (monogramme SVG) · images/photos/ (photos Pexels en WebP)
tools/
  build-prototype.py             Assemblage de la maquette
  verifier-arborescence.sh       Refuse .claude/, secrets et sauvegardes (local + CI)
.github/workflows/verifier.yml
wordpress/                       (v3) themes/allure-design, plugins/allure-design-core
```

Règles : HTML, CSS, JS et PHP séparés. Aucun style ou script en ligne dans les gabarits. Tous les réglages visuels passent par les variables de `css/variables.css`, qui deviendront `theme.json`.

## Modifier la maquette

- **Textes** : `prototype/src/pages/<page>.html` (l’en-tête de commentaire porte le titre SEO, la description et l’URL cible), puis relancer `build-prototype.py`.
- **Couleurs, typographie, espacements, durées** : `prototype/css/variables.css`.
- **Image** : raccourci `{{photo nom=piece-arches forme=bandeau alt="…" legende="…" tailles="…"}}` (formes `paysage`, `portrait`, `haut`, `carre`, `large`, `bandeau` ; drapeaux `principale`, `fixe`) et `{{pilule nom=…}}` pour la petite photo insérée dans un titre. Les photos sont dans `prototype/assets/images/photos/` (WebP 640/1200/2000, crédits dans `docs/data/credits-photos.csv`).

## Branches et livrables

Travail sur `design/maquette`, puis une branche par modification importante (`feat/portfolio`, `feat/devis`, `feat/theme-wordpress`, `fix/navigation-mobile`, `release/mise-en-ligne`). Chaque PR contient des captures, les résultats des tests et des notes de migration. `main` reste toujours déployable. Les livrables sont tagués `v0.1.0`, `v0.2.0` et `v1.0.0`.

Avant chaque intégration :

```sh
sh tools/verifier-arborescence.sh
```

Aucun dossier `.claude` dans le projet : agents et skills se configurent au niveau utilisateur.

## Sections à compléter en v2 et v3

Installation du thème et du module, aperçu dans l’éditeur du site, réglage du destinataire du formulaire, export et réapplication des ajustements faits dans l’éditeur (Outils → Exporter le thème, ou extension Create Block Theme), publication depuis un tag, retour arrière.
