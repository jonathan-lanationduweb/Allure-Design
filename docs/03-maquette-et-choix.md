# Maquette : choix de design et contraintes

## v0.3 (30/11/2026) : identité fournie et retour « trop IA »

Éléments reçus : le logo maître (monogramme AD sous un toit, JPEG 2000 px) et la planche « Une identité sobre, ancrée dans la matière ». Retour sur la v0.2 : le rendu fait encore « trop IA ». Décisions du propriétaire : pas de licence Floral, donc une version proche mais redessinée ; titres qui mélangent les deux pistes ; uniquement de vraies photos.

| Sujet | v0.3 |
| --- | --- |
| Déroulé de l’accueil | Calqué sur le rythme de la variante n° 1 de Floral : titre centré avec une image en ligne, grande photo, manifeste centré, duo image et texte, grille de 4 cartes, section « mission » sur fond pierre (l’équipe), FAQ, conseils, grand bandeau photo d’appel, pied de page avec appel. Mise en page et code originaux. |
| Logo | Monogramme vectorisé depuis le JPEG (`prototype/assets/logo/`), en vert et en ivoire. À remplacer par le fichier maître vectoriel. |
| Couleurs | Celles de la planche : vert #24301A, ivoire #F6F2EA, pierre #E5DDCF, sauge #A8B09A, taupe #736B5C, charbon #272923. Le taupe est assombri en #655E50 sur le fond pierre (3,9:1, puis 4,8:1). |
| Typographie | Instrument Sans seule. H1 d’ouverture en capitales (modèle), titres de section en phrase (planche), repères et menu en petites capitales espacées. |
| Ce qui faisait « IA » | Supprimé : pilules, pastilles fuchsia, badges jaunes, étiquettes posées sur les photos, symboles décoratifs, rendus 3D et images générées. Les boutons sont rectangulaires avec une flèche ↗, comme sur la planche, et les séparateurs sont des filets fins. |
| Photos | 24 vraies photos Pexels choisies pour la matière (parquet, moulures, chantier, ombres végétales, fleurs séchées). Crédits dans `docs/data/credits-photos.csv`. Discrète mention « Illustration » sur chacune. |
| Avant / après | Paire de démonstration (chantier puis pièce terminée), **pas du même angle** : une vraie paire est à fournir. |

## v0.2 (30/11/2026) : refonte après retour « pas fan »

Retour reçu sur la v0.1 : illustrations « cheap », trop sage, couleurs et typo hors sujet, mise en page générique. Direction demandée : **plus proche de Floral**.

| Sujet | v0.1 | v0.2 |
| --- | --- | --- |
| Référence | Floral comme simple ambiance | **Variante d’accueil n° 1 de Floral** (relevée sur la démo officielle floral-wcopilot.webflow.io) : titre centré en capitales avec photos en pilule insérées, grande photo arrondie dessous. Elle met le titre, le devis et la photo dans le premier écran. Composition et code réécrits, rien n’est copié du template. |
| Couleurs | Ivoire et olive provisoires | **Prélevées sur le logo maître** (rose #FB0676, wordmark noir) : blanc, poudre #FBF1F4, encre #1D1B1C, fuchsia foncé #D4005F pour les boutons (5,3:1), prune #2A1620 pour le bandeau devis. |
| Typographie | Instrument Serif + DM Sans | **Instrument Sans seule**, titres en capitales serrées, dans l’esprit d’Uncut Sans (police de Floral). |
| Images | Illustrations vectorielles maison | **Vraies photos** : 15 photos Pexels (licence Pexels, usage libre) et 1 photo Kaboompics déjà utilisées par le site actuel, re-téléchargées en haute définition depuis Pexels. S’y ajoutent 3 images du site actuel (avant/après boutique, haussmannien, immeubles) dont l’origine est à vérifier. Déclinées en WebP 640, 1200 et 2000 px avec `srcset`. Toutes étiquetées « Photo d’ambiance ». |
| Logo | Wordmark texte provisoire | Logo réel du site actuel (PNG 240 px, fond transparent). **Le fichier vectoriel reste à obtenir.** |
| Composants | Filets fins, boutons rectangulaires | Boutons pilules avec pastille fléchée, navigation en pastilles, cartes et panneaux arrondis à 24 px, FAQ en pilules, pied de page avec grande signature. |

Les sections ci-dessous décrivent la v0.1. Les principes de mouvement, les contraintes Kubio et Floral, les blocs éditables et les skills restent valables.

## Piste présentée : originale, inspirée de Floral

Aucune licence ni aucun export Floral n’a été fourni. La maquette est donc une **création originale Allure Design**. Elle ne reprend ni le code, ni les images, ni les compositions du template. Floral sert seulement de référence d’ambiance : grands titres serif, rythme d’images aéré, transitions discrètes.

**Variante d’accueil.** Je n’ai pas pu comparer les trois variantes d’accueil de Floral sur la démo officielle sans accès à la licence et aux fichiers. Le premier écran retenu répond au critère du brief : titre et deux actions (devis en premier), grande photo en arche et gros plan matière. À confronter aux trois variantes si le parcours sous licence est choisi.

**Si Floral est acheté :** la licence Webflow couvre l’usage sur Webflow. Avant d’en reprendre la typographie, les compositions ou les animations dans un thème WordPress, il faut vérifier par écrit que la licence autorise l’export et la réutilisation hors Webflow. Les fichiers sources du template restent hors du dépôt (voir `.gitignore`).

## Direction artistique : « Un intérieur en détail »

- **Composition.** Une vue large installe la pièce, un gros plan matière prolonge la visite, une branche ou une ombre végétale en bord de cadre apporte le motif floral. Le floral reste réservé aux cadrages et aux détails.
- **Couleurs provisoires.** Ivoire `#F6F2EA`, anthracite `#22211F`, olive `#535944`. Tous les textes atteignent au moins 6,5:1 de contraste (AA et AAA pour le texte courant). L’olive clair `#C9CDB8` sert seulement au décor. Les accents bleu et corail vus sur l’ancien site sont à confirmer dans le logo source.
- **Typographie.** Instrument Serif pour les titres, DM Sans pour le texte, le menu et les formulaires. Les deux polices sont sous licence SIL OFL et couvrent les accents français. En maquette, elles sont chargées depuis Google Fonts. En production, elles seront auto-hébergées pour éviter tout appel tiers (RGPD) et gagner une requête.
- **Visuels.** Ce sont des **illustrations vectorielles d’ambiance**, étiquetées « Visuel d’ambiance » sur chaque image, faute de photos validées et de clé d’API pour une banque d’images. Recadrages prévus : 3:2, 4:5, 3:4, 16:9 et arche.

## Mouvements

| Mouvement | Réglage | Comportement |
| --- | --- | --- |
| Dévoilement du cadre photo | 500 ms, `clip-path` de bas en haut, léger dézoom de l’image | Déclenché à l’entrée dans l’écran. Les cadres déjà visibles sont dévoilés tout de suite. |
| Légende | 260 ms, fondu et léger glissement | Démarre à 60 % du dévoilement |
| Menu | 180 ms, opacité et translation | Échap ferme le menu et rend le focus au bouton. Le menu se ferme aussi au passage sur ordinateur. |
| Voile de chargement | sortie dès que le DOM et l’image principale sont prêts, 450 ms maximum, aucun minimum | Première visite de la session uniquement. `pointer-events: none`, aucun piège de focus. Masqué par défaut en CSS, il n’existe donc pas sans JavaScript. Absent avec « réduire les animations ». Une animation CSS le retire à 450 ms même si le script échoue. |

Avec `prefers-reduced-motion`, toutes les durées passent à 0 et les cadres sont affichés d’emblée. Le voile sera retiré en production s’il dégrade le LCP mesuré en v2.

Lors des tests, l’aperçu intégré était masqué. Le navigateur y fige les transitions et les observateurs, ce qui a révélé une vraie fragilité : le dévoilement dépendait d’un `requestAnimationFrame`. Il a été rendu robuste : dévoilement immédiat des cadres visibles et filet de sécurité au chargement.

## Contraintes de l’existant (Kubio)

- Les pages Kubio stockent leur mise en page dans des blocs propriétaires (`kubio/*`). Après désactivation de Kubio, ces blocs s’affichent en « bloc non pris en charge ». **Les pages seront donc reconstruites** dans le thème à blocs. On n’en reprend que le texte.
- Les **71 articles** sont *a priori* en blocs natifs ou en HTML classique. Ils seront conservés tels quels, avec un contrôle de rendu sur un échantillon en préproduction.
- Il faudra récupérer et réimporter les styles globaux Kubio (couleurs, polices) s’ils servent de référence, puis les retirer.

## Blocs éditables (futur WordPress)

| Zone | Éditable par le gestionnaire | Verrouillé |
| --- | --- | --- |
| En-tête | liens du menu | structure, logo |
| Premier écran | titre, texte, boutons, image principale, gros plan | grille |
| Prestations | intitulés et textes | numérotation, mise en page |
| Réalisations sélectionnées | choix des 3 projets (case « mise en avant » dans la fiche) | requête |
| Équipe, FAQ, appel au devis | textes, image | mise en page |
| Pied de page | coordonnées, liens légaux | structure |
| Fiche réalisation | titre, lieu, surface, durée, prestation liée, interventions, photos, avant/après, case « photos non autorisées » | gabarit |

## Skills utilisés

| Skill demandé | Trouvé | Usage |
| --- | --- | --- |
| Apple | `apple-design` (dossier utilisateur `~/.claude/skills`) | Appliqué : retour visuel à l’appui, interruptibilité (aucun blocage pendant les transitions), symétrie ouverture/fermeture du menu, approche négative sur les grands titres, mouvement réduit en fondu, `prefers-reduced-transparency` sur l’en-tête. |
| Find | `find-skills` (dossier utilisateur) | Pas lancé pour installer quoi que ce soit. Parmi les skills déjà installés, ceux qui servent la suite : `lndw-wordpress-core` (back-office WordPress), `design:accessibility-review` (recette a11y), `unslop` (relecture DA), `web-search` (sources), `wordpress-publish`. |
| ECC | **introuvable** : aucun skill ni plugin nommé ECC ou « everything-claude-code » dans `~/.claude/skills`, `installed_plugins.json` ou les marketplaces connues | Travail poursuivi sans. |
