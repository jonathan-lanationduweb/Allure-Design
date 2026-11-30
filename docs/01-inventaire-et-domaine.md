# Inventaire de l’existant, domaine et hébergement

Relevé du 30 novembre 2026, fait de l’extérieur sans accès administrateur : requêtes HTTP publiques, API REST WordPress publique et DNS. À confirmer avec l’export complet et les accès.

## WordPress actuel

| Élément | Constat |
| --- | --- |
| Version | WordPress 7.1.5 (balise `generator`) |
| Thème / constructeur | Kubio (classes `kubio-*` dans le HTML) |
| Extensions repérées | Site Kit by Google 1.192.0. Le type `rm_content_editor` suggère Rank Math, à confirmer. |
| Serveur | Apache 2.4.58 (Ubuntu), IP 195.154.191.6 |
| Contenus | **8 pages** et **71 articles**, détail dans [`data/inventaire-wordpress.csv`](data/inventaire-wordpress.csv) |
| Catégories | « savoir-faire d’Allure Design » (71 articles), « Non classé » (vide) |
| Permaliens des articles | `/savoir-faire-dallure-design/{slug}/` (catégorie dans l’URL) |
| Type « Réalisations » | Aucun. `/realisation-projet/` est une simple page. |
| Mentions légales | **Aucune page publiée.** Il existe CGU, CGV et politique de confidentialité. |

### Pages publiées

| URL | Titre |
| --- | --- |
| `/` | Accueil |
| `/renovation-amenagement-interieur/` | Nos services |
| `/realisation-projet/` | Réalisations |
| `/blog/` | Blog (Astuces et conseils) |
| `/demander-un-devis/` | Demander un devis |
| `/conditions-generales-de-vente-cgv/` | CGV |
| `/conditions-generales-dutilisation-cgu/` | CGU |
| `/politique-de-confidentialite/` | Politique de confidentialité |

### Points SEO à corriger dès maintenant

1. **Sitemap cassé.** `robots.txt` déclare `/sitemap_index.xml`, qui répond **404**. `/wp-sitemap.xml` et `/sitemap.xml` redirigent en 301 vers cette URL en 404. Google n’a donc aucun sitemap valide. On peut le corriger sur le site actuel avant la refonte.
2. **`robots.txt` trop large.** La règle `Disallow: /*?` bloque toute URL avec paramètre. Le blocage de `/wp-json/` est sans effet sur l’indexation. À revoir lors de la bascule.
3. Le titre de plusieurs articles anciens commence par « Allure Design : … ». À harmoniser en v3, sans changer les URL.

## Domaine, DNS et messagerie

| Contrôle | Résultat |
| --- | --- |
| Domaine | `allure-design.com`, actif. La migration se fait sur ce domaine. |
| Serveurs DNS | `ns0.online.net`, `ns1.online.net` (Scaleway Dedibox / Online). Registrar à confirmer avec les accès. |
| A `@` et `www` | 195.154.191.6 |
| AAAA | aucun |
| Redirections | `http://` et l’apex redirigent en 301 vers `https://www.allure-design.com/` |
| Certificat | Let’s Encrypt, valide jusqu’au 2 février 2027. Certificat **mutualisé** (CN `admin.medecin-sport.com`, 38 noms dont d’autres sites clients). Le serveur héberge donc d’autres sites. |
| Sous-domaines vus dans le certificat | `gescom.`, `gescoma.`, `gescomo.allure-design.com` : outil de gestion à **ne pas toucher** lors de la bascule. |
| MX | `smtp.google.com` (Google Workspace) |
| SPF | **absent** |
| DMARC | **absent** |
| DKIM | non vérifiable sans le sélecteur |
| TXT | vérification Google Search Console présente |

**Effet sur le devis :** sans SPF, DKIM et DMARC, les e-mails envoyés par le site risquent d’arriver en spam ou d’être rejetés. Avant la v3, il faut ajouter un enregistrement SPF qui autorise Google Workspace et le service d’envoi retenu, activer DKIM dans Google Workspace et publier un DMARC en `p=none`, puis le durcir.

Aucun nouveau nom de domaine n’est proposé : la base de travail est la migration sur le domaine actuel.

## Accès et données à obtenir

| Élément | Auprès de | Bloquant pour |
| --- | --- | --- |
| Logo maître (SVG ou AI) et couleurs | Entreprise | Validation couleurs (v1) |
| Coordonnées officielles : adresse, téléphone, e-mail | Entreprise | Pied de page, devis, données structurées (v1) |
| Photos de chantiers autorisées, avec crédits et accord des clients | Entreprise | Réalisations (v2) |
| Informations par chantier : lieu, surface, durée, interventions | Entreprise | Fiches projet (v2) |
| Texte des mentions légales (SIRET, directeur de publication, hébergeur) | Entreprise | Publication (v3) |
| Paragraphe Plomberie validé | Entreprise | Page Services (v2) |
| Export intégral WordPress : base, `wp-content/uploads`, thème, extensions | Hébergement | Préproduction (v3) |
| Accès registrar et console DNS Online/Scaleway | Propriétaire | SPF/DMARC, bascule (v3) |
| Accès SSH/SFTP et panneau d’hébergement | Propriétaire | Préproduction, déploiement (v3) |
| Destinataire(s) des devis et service d’envoi (SMTP Google Workspace ou service transactionnel) | Entreprise | Formulaire (v3) |
| Accès Search Console et Analytics (Site Kit) | Propriétaire | Suivi de migration (v3) |
| Licence et export Floral, si ce parcours est retenu | Propriétaire | Choix de piste (v1) |

Les coordonnées affichées dans la maquette (45 rue des Boulets, 75011 Paris · +33 6 61 48 62 67 · contact@allure-design.com) viennent du document de textes et portent la mention « À confirmer ». D’après ce document, les CGV publiques indiquent une adresse et un numéro différents.
