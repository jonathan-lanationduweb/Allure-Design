# Critères de recette

Statut : ✅ vérifié · ⏳ à faire en v2/v3 · ❌ écart ouvert

## Maquette v0.1 (contrôles faits le 30/11/2026, Chromium de l’aperçu intégré)

| Critère | Statut | Détail |
| --- | --- | --- |
| Aucun débordement horizontal à 360, 390, 768, 1024, 1440 px (11 pages) | ✅ | Contrôle automatique par iframes. Seules les branches décoratives dépassent, rognées par leur bandeau. |
| Un seul H1 par page | ✅ | 11/11 |
| Toutes les images ont un `alt` (vide pour le décor) | ✅ | |
| Contrastes texte ≥ 4,5:1 | ✅ | Texte 14,4:1 · secondaire 7,0:1 · olive 6,5:1 · erreur 6,9:1 · pied 7,7:1 |
| Mobile : titre, actions puis image principale en premier | ✅ | L’arche apparaît en bas du premier écran à 390 × 844 |
| Menu mobile : `aria-expanded`, Échap, retour du focus | ✅ | |
| Avant/après au clavier, `aria-valuetext` | ✅ | `input range` natif. Sans JS, les deux vues s’affichent côte à côte. |
| Devis : erreurs par champ, résumé focalisé, états succès / erreur / indisponible | ✅ | Bandeau « Maquette : aucune donnée envoyée » |
| Voile : première visite, ≤ 450 ms, non bloquant, absent sans JS et en mouvement réduit | ✅ (code) | Vérification visuelle à refaire dans un navigateur au premier plan |
| Aucun CSS ou JS en ligne dans les gabarits | ✅ | Seule exception : `etat.js`, externe et bloquant, qui pose les classes avant le premier rendu |
| Lien d’évitement, focus visible | ✅ | |
| Safari, Firefox, Edge, iOS, Android | ⏳ | v2 |
| Zoom à 200 % et 400 % | ⏳ | v2 |

## Préproduction v0.2

- Navigateurs : Chrome, Safari, Firefox, Edge (dernières versions), iOS Safari et Android Chrome sur appareils réels.
- Largeurs : 360, 390, 768, 1024, 1440 px. Zoom texte à 200 %, reflow à 320 px.
- Accessibilité : parcours clavier complet de l’accueil à la confirmation du devis, lecteur d’écran (VoiceOver et NVDA) sur le menu, la FAQ, l’avant/après et le formulaire, `prefers-reduced-motion`, `prefers-reduced-transparency`.
- Liens : aucun lien cassé (script de vérification), 404 servie avec le statut 404.
- Lighthouse, mobile et desktop, sur chaque gabarit indexable, en environnement d’audit **indexable** distinct de la préproduction protégée :
  - SEO = 100 (objectif)
  - Accessibilité ≥ 95, complétée par une revue manuelle
  - Bonnes pratiques ≥ 95
  - Performance ≥ 90 sur mobile, LCP < 2,5 s, CLS < 0,1, INP < 200 ms (mesure de terrain après lancement)
  - Rapports datés avec la version de Lighthouse et l’URL testée, rangés dans `docs/rapports/`.

## Mise en ligne v1.0.0

- Les 86 lignes de `docs/data/redirections.csv` donnent le statut attendu, chacune en un seul saut.
- HTTPS, HSTS, sitemap valide et soumis dans Search Console, `robots.txt` revu, plus de `noindex`.
- Données structurées `LocalBusiness` (uniquement avec les coordonnées validées) et `Article`, validées dans le test des résultats enrichis.
- Devis : envoi réel reçu sur la boîte de test puis sur la boîte de production, SPF/DKIM/DMARC alignés, demandes conservées en base.
- Point de sauvegarde avant bascule et procédure de retour arrière testée.
