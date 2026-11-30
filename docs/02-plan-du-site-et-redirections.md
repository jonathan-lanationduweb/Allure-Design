# Plan du site et redirections

## Arborescence

```text
/                                         Accueil                         front-page
├── /renovation-amenagement-interieur/    Nos services                    page-services
│     #renovation-complete #modernisation #bureaux-commerces #parquet #peinture-electricite
├── /realisation-projet/                  Réalisations (archive)          archive-realisation
│   └── /realisation-projet/{projet}/     Fiche réalisation               single-realisation
├── /blog/                                Astuces et conseils             home
│   └── /savoir-faire-dallure-design/{article}/   71 articles             single
├── /demander-un-devis/                   Demander un devis               page-devis
├── /mentions-legales/                    à créer                         page
├── /politique-de-confidentialite/                                        page
├── /conditions-generales-dutilisation-cgu/                               page
├── /conditions-generales-de-vente-cgv/                                   page
└── 404                                                                   404
```

Navigation principale : Accueil · Nos services · Réalisations · Astuces et conseils · Demander un devis (bouton).

## Règles de migration

- **Toutes les URL publiques sont conservées.** Pages et articles gardent leur permalien, y compris la catégorie dans l’URL des articles.
- Le type de contenu Réalisations utilise la base `/realisation-projet/`, ce qui conserve l’URL de la page actuelle pour l’archive. La page WordPress actuelle doit être dépubliée ou renommée au moment de l’activation, sinon elle entre en conflit avec l’archive. À tester en préproduction.
- Toute URL modifiée renvoie en 301 vers sa page correspondante, **en un seul saut**.
- Canonical auto-référente, titre et description uniques par page (repris du document de textes).

## Tableau des redirections

Le fichier complet [`data/redirections.csv`](data/redirections.csv) compte 86 lignes : 79 URL conservées (200) et les cas ci-dessous.

| Source | Cible | Attendu | Note |
| --- | --- | --- | --- |
| `/sitemap_index.xml` | `/wp-sitemap.xml` (ou sitemap de l’extension SEO) | 301 | Aujourd’hui 404 alors que `robots.txt` la déclare |
| `/sitemap.xml` | même cible | 301 | Aujourd’hui deux sauts, puis 404 |
| `/category/savoir-faire-dallure-design/` | `/blog/` | 301 | Seule catégorie. À confirmer avec Search Console. |
| `/category/non-classe/` | `/blog/` | 301 | Catégorie vide |
| `http://` et apex | `https://www.allure-design.com/…` | 301 | Déjà en place, à revérifier après bascule |
| `/mentions-legales/` | — | 200 | Page à créer |

À compléter avec l’export : médias et pièces jointes indexés (`/?attachment_id=`), pages Kubio éventuelles non publiées, et URL relevées dans Search Console (pages avec impressions sur 16 mois).
