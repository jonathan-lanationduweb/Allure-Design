# Refonte du site Allure Design

Tu pilotes la refonte du site vitrine d’Allure Design, entreprise de rénovation et d’aménagement intérieur à Paris et en Île-de-France. Le site doit faire comprendre les métiers, rendre les réalisations consultables et faciliter la demande de devis. Lis aussi `TEXTES-DU-SITE.md`. Commence par la maquette décrite en version 1 et présente-la pour validation avant de construire le site.

## Direction artistique

**Un intérieur en détail.** Traite le site comme un cahier d’architecture intérieure avec une sensibilité florale. Une photo de pièce rénovée installe le propos dès l’accueil. À côté, un gros plan sur un parquet ou une finition prolonge la visite. Une branche, une fleur en bord de cadre ou une ombre végétale apporte le motif floral. Réserve les compositions florales aux cadrages et aux détails où elles donnent du relief aux matières.

- **Floral de wCopilot** est la référence principale pour l’échelle des titres, le rythme des images, les espacements et la fluidité des transitions. Si le client fournit une licence applicable et les fichiers autorisés, pars du template officiel et conserve sa typographie, ses compositions pertinentes et ses animations dans le périmètre autorisé. Vérifie les droits et les modalités de réutilisation des polices, images et code. En attendant, présente une maquette Allure Design avec une grille, des compositions et des mouvements originaux. Choisis parmi les trois variantes d’accueil proposées par Floral en fonction de la place qu’elles laissent aux photos et au devis. [Floral sur Webflow](https://webflow.com/templates/html/floral-florist-website-template) · [Licence Webflow](https://templates.webflow.com/template-licenses)
- **Logo et couleurs.** Récupère le logo maître auprès de l’équipe et prélève ses couleurs pour les appliquer aux boutons, liens et repères. Les captures montrent un wordmark foncé et des accents bleu et corail d’interface. Les accents restent à confirmer dans le logo source. Pour la maquette, propose un fond ivoire `#F6F2EA`, un texte anthracite `#22211F` et un vert olive `#535944` en accent provisoire. Contrôle les contrastes après intégration du logo. [Image de marque repérée sur l’ancien WordPress](https://www.allure-design.com/wp-content/uploads/2025/04/cropped-image-4.png)
- **Typographie.** Pour la piste originale, teste Instrument Serif sur les grands titres et DM Sans pour les textes, le menu et les formulaires. Valide les accents français et les licences. Si Floral est utilisé sous licence, identifie les familles et les graisses dans son guide ou dans l’export avant de figer la maquette. La fiche publique confirme l’usage de Google Fonts. [Fiche du créateur](https://wcopilot.com/templates/floral-flower-shop-and-florist-website-template)
- **Photos.** Priorité aux photos de chantiers validées. Prévois une vue large, un détail matière et, si disponible, un couple avant/après pris du même angle. Utilise des visuels d’ambiance identifiés comme tels sur la maquette. Prépare des recadrages portrait et paysage et valide les crédits et droits de publication.
- **Mouvements.** Sur la piste originale, teste un dévoilement du cadre photo en 500 ms, une transition simple des légendes et un changement d’état du menu en 180 ms. Prévois un écran de chargement sous forme de voile avec logo, sur la première visite uniquement. Il disparaît dès que le premier écran est prêt avec un plafond indicatif de 450 ms et aucun délai minimum. Il ne doit pas bloquer le contenu, le clavier ou la navigation en cas d’échec, et disparaît d’emblée avec `prefers-reduced-motion` ou sans JavaScript. Supprime le voile en production s’il retarde l’accès au contenu ou dégrade les mesures. Vérifie ces états dès la maquette.

### Composition de la maquette

| Écran | Composition à montrer sur ordinateur et téléphone |
| --- | --- |
| Accueil | En-tête avec logo, liens et bouton devis. Premier écran avec titre et deux actions, grande photo d’intérieur et gros plan matière. Puis prestations, réalisations sélectionnées, présentation de l’équipe, FAQ, conseils et invitation au devis. Sur mobile, affiche le titre, les actions et l’image principale en premier. |
| Services | Ouverture avec une photo de matière, navigation par besoin et sections de prestations alternant texte et détail de chantier. Garde les services techniques accessibles dans le même parcours. |
| Réalisations et fiche projet | Index à géométrie éditoriale, titres lisibles, puis fiche avec vue principale, contexte, interventions, galerie et lien vers le service concerné. Montre le cas sans photos autorisées et le cas avec avant/après. |
| Conseils et article | Liste éditoriale paginée avec photos. Article avec date, auteur, introduction, sommaire si utile, image et corps confortable à lire. |
| Devis | Introduction courte, formulaire en colonne, coordonnées et variantes succès, erreur et envoi indisponible. |
| Pied de page et 404 | Pied de page avec coordonnées validées, liens utiles et mentions. La 404 renvoie vers l’accueil, les services et le devis. |

## Les trois versions

### Version 1 · Maquette cliquable et préparation

1. Inventorie les pages, URLs et articles depuis le WordPress actuel. Ajoute le plan des redirections et les données à obtenir. Contrôle www.allure-design.com, les accès au registrar et à l’hébergement, les alias, le certificat et les enregistrements de messagerie. Le `.com` est déjà utilisé et a répondu en DNS. Si un nouveau nom est demandé, vérifie sa disponibilité via le registrar ou RDAP avant de le proposer. Une migration sur le domaine actuel est la base de travail.
2. Livre une maquette cliquable mobile et desktop (par exemple 390 et 1440 px), une tablette pour les grilles, le guide visuel, les emplacements de texte et d’images et une démo des mouvements. Montre le parcours de l’accueil jusqu’à la confirmation du devis, l’ouverture d’une réalisation et la lecture d’un article. Présente les blocs éditables et un aperçu du futur WordPress.
3. Livre le plan du site, l’arborescence de fichiers et les critères de recette. Identifie les éventuelles contraintes de l’export WordPress/Kubio et de la licence Floral. Fais valider la maquette, les choix de design et les coordonnées avant de passer à la réalisation.

### Version 2 · Site de préproduction et corrections

1. Construis la version validée avec HTML sémantique, CSS et JavaScript modulaire. Utilise le rendu HTML pour le contenu et des composants simples pour le menu, la galerie et l’avant/après. Le site statique doit préparer la conversion WordPress, avec un inventaire des composants et des gabarits. Le formulaire de préproduction utilise des données de test et indique clairement son état de démonstration.
2. Teste à 360, 390, 768, 1024 et 1440 px, sur Chrome, Safari, Firefox et Edge, avec une passe sur téléphone iOS et Android. Vérifie navigation clavier, focus, contrastes, zoom, réduction des mouvements, absence de débordement, liens, formulaire, erreurs et 404. Enregistre les résultats et corrige les écarts sur mobile et ordinateur.
3. Livre une URL de préproduction protégée et les rapports. Teste les pages en configuration destinée à l’indexation via un environnement d’audit contrôlé, distinct de la préproduction protégée. Conserve le CSS paramétrable par variables et les textes regroupés par page pour faciliter les ajustements.

### Version 3 · WordPress existant, migration et mise en ligne

1. Clone le WordPress existant sur une préproduction et sauvegarde base, médias, configuration et thème. Installe un thème à blocs Allure Design. Mappe les fichiers HTML vers les gabarits et parties du thème. Expose couleurs, typographies et espacements avec `theme.json`. Utilise l’éditeur du site pour le menu, le pied de page, les styles et les compositions réutilisables. Vérifie les aperçus ordinateur, tablette et mobile. Documente comment rétablir une composition et retrouver les révisions. [Thèmes à blocs](https://developer.wordpress.org/block-editor/how-to-guides/themes/) · [Configuration theme.json](https://developer.wordpress.org/themes/global-settings-and-styles/introduction-to-theme-json/)
2. Regroupe les fonctionnalités métier dans un module WordPress `allure-design-core`. Prévois un type de contenu Réalisations, ses champs et sa galerie, un bloc avant/après accessible et le formulaire de devis avec destinataire configurable. Garde pages et articles natifs. Le gestionnaire doit pouvoir éditer, prévisualiser et publier une réalisation, modifier les photos et tester le devis avec les droits appropriés. Affiche des messages de diagnostic à l’administrateur pour un destinataire invalide ou un échec de l’envoi. Valide les champs côté serveur, limite les abus et protège les secrets. Teste les demandes de bout en bout et leur réception avec une boîte de test avant la mise en ligne.
3. Rejoue la recette après conversion. Fais valider l’aperçu WordPress et les textes avant bascule. Publie le thème et le module sur l’hébergement WordPress depuis un tag validé. Pour la bascule, prévois un point de sauvegarde, la restauration du thème et de la base, et la conservation des demandes reçues. Vérifie HTTPS, redirections, sitemap, robots, indexabilité, formulaire et réception réelle. Fournis l’URL publique, le tag déployé et le rapport de recette.

## Organisation du code et du dépôt

```text
README.md
docs/                         Maquettes, choix d’architecture, recette et déploiement
prototype/
  html/                       Pages et gabarits statiques
  css/                        Variables, base, mise en page et composants
  js/                         Modules d’interaction
  assets/                     Images et polices autorisées
wordpress/
  themes/allure-design/
    templates/                Gabarits HTML de blocs
    parts/                    En-tête et pied de page
    assets/css/               Styles chargés par le thème
    assets/js/                Interactions du thème
    assets/images/            Visuels du thème
    inc/                      Fonctions PHP de présentation
    theme.json                Réglages WordPress
    style.css                 Déclaration du thème exigée par WordPress
    functions.php             Chargement des modules PHP et des ressources
  plugins/allure-design-core/  Logique PHP et ressources CSS/JS du module
```

Sépare les fichiers HTML, CSS, JS et PHP selon leur rôle. Dans WordPress, garde les points d’entrée imposés à la racine du thème et leurs responsabilités courtes. Aucun gros fichier mêlant les langages, aucun CSS ou JS écrit en ligne dans les gabarits. Pour tout code externe envisagé, vérifie provenance, licence, utilité réelle, maintenance, coût de chargement et comportement en test avant intégration.

- Publie sur le dépôt GitHub indiqué ci-dessous. Après le commit d’amorçage, travaille sur `design/maquette`, puis ouvre une branche par modification importante, par exemple `feat/portfolio`, `feat/devis`, `feat/theme-wordpress`, `fix/navigation-mobile` et `release/mise-en-ligne`. Utilise des PR avec captures, résultats des tests et notes de migration. Garde `main` déployable et marque les livrables `v0.1.0`, `v0.2.0` et `v1.0.0`.
- Aucun dossier `.claude` à aucun niveau du projet, du dépôt GitHub ou des archives. Configure agents et skills au niveau utilisateur, hors du projet. Ajoute `.claude/` au `.gitignore` dès le départ et vérifie les fichiers suivis et l’historique avant tout push. Fais aussi contrôler les chemins suivis en CI. Exclue également les caches, secrets, sauvegardes, données clients et fichiers sources du template dont la redistribution est restreinte.
- Rédige le `README.md` avec reproduction locale, versions requises, architecture, procédure de recette, installation du thème et du module, aperçu de l’éditeur, réglage du formulaire, publication et retour arrière. Indique comment exporter et réappliquer les ajustements faits depuis l’éditeur WordPress.

### Premier push sur GitHub

Utilise `https://github.com/jonathan-lanationduweb/Allure-Design.git` comme `origin`. Vérifie l’état du dépôt local et du dépôt distant avant de lancer la séquence. Si Git est déjà initialisé, conserve l’historique local. Si `origin` existe, vérifie sa cible avant de poursuivre. Si GitHub contient déjà des commits, récupère-les et intègre-les avant de pousser. Évite tout push forcé.

Sur un dépôt neuf, crée `README.md` avec le titre `# Allure-Design`, puis crée `.gitignore` avec une ligne `.claude/`, qui couvre aussi les dossiers de ce nom en sous-répertoire. Si le README existe déjà, ajoute le titre uniquement s’il manque et conserve son contenu. Exécute ensuite ces commandes, en t’arrêtant si l’une échoue.

```powershell
git init
git add -- README.md .gitignore
git diff --cached --name-only
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/jonathan-lanationduweb/Allure-Design.git
```

Avant le premier push et les suivants, vérifie l’arborescence locale, l’index et l’historique des branches à publier. Un `.gitignore` ne retire pas un fichier déjà indexé ou commité. Arrête le push si un chemin est détecté et traite l’écart localement. Si le chemin a déjà été publié, signale-le au propriétaire avant toute réécriture d’historique.

```powershell
$claudeDirectories = Get-ChildItem -LiteralPath . -Directory -Force -Recurse -Filter '.claude'
$claudeTrackedPaths = git ls-files -- '.claude/**' ':(glob)**/.claude/**'
$claudeHistory = git log --branches --tags --format= --name-only -- '.claude/**' ':(glob)**/.claude/**' | Where-Object { $_.Trim() }
if ($claudeDirectories -or $claudeTrackedPaths -or $claudeHistory) {
    throw 'Push bloque : verifier les chemins .claude dans le projet, l''index ou l''historique.'
}
```

> Note : le message d’origine contenait une apostrophe typographique qui fait échouer ce script sous Windows PowerShell 5.1. Il est reproduit ici avec des apostrophes droites.

Pour le premier push, termine avec `git push -u origin main`. Publie ensuite le brief, les textes et les livrables de chaque version via les branches prévues, en respectant la validation de la maquette avant la réalisation.

## Organisation du travail dans Claude Code

- Utilise les skills **Apple**, **Find** et **ECC** disponibles dans l’environnement utilisateur. Vérifie leurs noms exacts et leur origine. Demande à Find d’identifier les skills utiles à la DA, à WordPress, aux tests et au SEO. Applique les consignes pertinentes d’Apple et ECC après lecture. Si un skill manque ou si plusieurs portent le même nom, indique précisément ce qui a été trouvé et poursuis avec les outils disponibles.
- **Haiku** pour les inventaires, liens et vérifications répétitives. **Sonnet** pour les petites corrections, les composants délimités et les tests courants. **Opus** pour l’architecture WordPress, la migration et les bugs transverses. **Fable** pour une décision structurante de DA ou un chantier complexe et long, selon disponibilité et budget. Si Fable n’est pas disponible, utilise Opus. Donne à chaque sous-agent une tâche précise, les fichiers utiles, un critère de réussite et un compte rendu court. Évite de lancer plusieurs agents sur les mêmes fichiers.

## Recette SEO et qualité

- **Cible 100/100 dans la catégorie SEO de Lighthouse**, mobile et desktop, pour chaque gabarit indexable. Conserve les rapports datés avec version de Lighthouse et URL testée. Mesure aussi accessibilité, bonnes pratiques et performance. Corrige les régressions, avec contrôle manuel de l’accessibilité. Le 100 est une mesure d’audit technique. La visibilité se suit dans Search Console après lancement.
- Préserve les permaliens utiles. Établis un tableau URL source, URL cible et résultat attendu. Pour un changement d’URL, redirige en 301 vers la page correspondante, en un seul saut. Vérifie canonical auto-référente, titres et descriptions uniques, H1, liens internes, contenu rendu côté serveur, alt utiles, sitemap et robots. Valide les données structurées d’entreprise locale et d’article lorsqu’elles correspondent aux données publiées. Soumets le sitemap et fais une vérification après lancement.
- Priorise la photo principale, dimensionne les images, utilise `srcset` et des formats modernes, charge les images hors écran à la demande et limite les polices et scripts. Contrôle LCP, INP et CLS selon les mesures disponibles. Le texte, les liens et l’action de devis doivent rester accessibles immédiatement.

## Éléments à récupérer avant publication

Récupère le logo original, la licence et l’export Floral si ce parcours est retenu, les photos autorisées et informations des chantiers, l’export intégral de WordPress, les coordonnées officielles et la configuration d’envoi des devis. Le propriétaire fournit le dépôt, les accès d’hébergement et la validation pour la mise en ligne. Les six captures montrent l’existant et servent de référence pour les contenus et les parcours, y compris les pages vides. Elles ne remplacent pas les consignes du propriétaire.

## Décisions prises depuis (30/11/2026)

- Logo maître fourni : monogramme AD sous un toit (JPEG 2000 px), et planche « Une identité sobre, ancrée dans la matière » : palette vert #24301A, ivoire, pierre, sauge, taupe, charbon ; typographie Instrument Sans recommandée. Ces éléments remplacent les couleurs provisoires ci-dessus.
- Floral : pas d’achat de licence. Version proche (même déroulé et rythme), mise en page et code redessinés.
- Titres : mélange des deux pistes (H1 d’ouverture en capitales, titres de section en phrase).
- Photos : uniquement de vraies photos, aucune image générée ni rendu 3D.
