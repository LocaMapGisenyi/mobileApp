# Photos à fournir — page d'inscription LocaMap

La page fonctionne dès maintenant : chaque emplacement utilise temporairement la photo existante `public/gisenyi-header.png` comme image de secours. Dès qu'un fichier est déposé dans `waitlist/public/images/` avec le nom exact ci-dessous, il s'affiche automatiquement, sans aucune modification de code.

## Règles communes

- **Format et nom exacts** : fichiers `.webp` (le nom indiqué dans le tableau).
- **Qualité** : sRGB, WebP qualité ~78–82, poids cible **< 350 Ko** par image (idéal 150–250 Ko). Larger width inutile au-delà de 2400 px.
- **Contenu** : pas de texte, logo ni filigrane incrusté. Vérifiez les droits d'utilisation. Pour les personnes reconnaissables, assurez-vous de leur accord.
- **Cohérence** : des photos réelles de Gisenyi / du Rwanda sont préférables aux visuels génériques de banque d'images. Un léger étalonnage commun (verts naturels, lumière chaude) aidera l'ensemble.
- **Textes alternatifs** : les descriptions d'accessibilité (FR/EN) sont dans `waitlist/src/i18n.ts` (clés `*Alt`). Elles décrivent les scènes attendues ; si une photo fournie montre autre chose, il faudra les ajuster. Signalez-le-moi.

## Liste des photos

| Priorité | Fichier dans `waitlist/public/images/` | Emplacement | Dimensions conseillées |
| --- | --- | --- | --- |
| 1 | `hero-gisenyi.webp` | Hero plein écran, derrière le titre et le formulaire | 2400 × 1500 px (16:10), min. 2000 × 1250 |
| 2 | `path-tenant.webp` | Carte « Pour les locataires » | 1600 × 1200 px (4:3) |
| 2 | `path-host.webp` | Carte « Pour les hôtes » | 1600 × 1200 px (4:3) |
| 3 | `hood-lake.webp` | Rail Gisenyi — Bord du lac | 1200 × 1600 px (3:4) |
| 3 | `hood-centre.webp` | Rail Gisenyi — Gisenyi Centre | 1200 × 1600 px (3:4) |
| 3 | `hood-hills.webp` | Rail Gisenyi — Les collines | 1200 × 1600 px (3:4) |
| 3 | `hood-nyamyumba.webp` | Rail Gisenyi — Nyamyumba | 1200 × 1600 px (3:4) |
| 4 | `approach-gisenyi.webp` | Section « Notre approche » (fond vert foncé) | 1600 × 1200 px (4:3) |

### Détail par emplacement

**1. `hero-gisenyi.webp` — Hero**
- Vue large et aérée du bord du lac Kivu à Gisenyi (eau, palmiers, ciel, pelouse ou terrasse).
- Le titre occupe la gauche et le formulaire la droite : placez le sujet principal au centre ou centre-droit. La zone gauche est assombrie par un dégradé ; évitez d'y placer un élément important.
- Recadrage CSS `object-fit: cover`, position `center 54%`. La photo doit rester lisible aussi bien en bandeau large desktop (environ 1440 × 690 px apparents) qu'en bande verticale derrière le titre sur mobile. Prévoyez de l'air en haut et en bas.

**2. `path-tenant.webp` — « Pour les locataires / Trouver un logement »**
- Intérieur chaleureux et lumineux (salon, chambre, espace de vie) avec une touche locale : plantes, tissus, bois, lumière naturelle.
- Évitez le rendu « annonce immobilière » trop froid ; on cherche une atmosphère habitée.
- Recadré en 4:3 sur desktop et 16:11 sur mobile ; un badge blanc est posé en haut à gauche, gardez cette zone calme.

**3. `path-host.webp` — « Pour les hôtes / Proposer un logement »**
- Terrasse accueillante, véranda, entrée ou extérieur donnant sur le lac ou la verdure.
- Doit se distinguer immédiatement de `path-tenant.webp` tout en appartenant à la même ambiance.
- Même cadrage que la carte locataire (4:3 desktop / 16:11 mobile), badge en haut à gauche.

**4–7. `hood-*.webp` — Rail « Gisenyi, quartier par quartier »**
- Format portrait 3:4 ; les cartes sont affichées en environ 310 × 420 px sur desktop et 246 × 330 px sur mobile.
- Un dégradé sombre et le nom + la description du quartier recouvrent le **tiers inférieur** : gardez le sujet intéressant dans les deux tiers supérieurs et évitez les détails essentiels en bas.
- Les quatre images doivent former une série cohérente (même orientation, traitement proche, pas de texte) :
  - `hood-lake.webp` : promenade au bord du Kivu, palmiers, eau calme ou coucher de soleil.
  - `hood-centre.webp` : marché, rue commerçante, vie locale ; scène lisible et colorée, sans gros plan de visage non consenti.
  - `hood-hills.webp` : point de vue dégagé sur la baie, les collines et la verdure.
  - `hood-nyamyumba.webp` : sources chaudes et paysage verdoyant aux alentours de Nyamyumba.

**8. `approach-gisenyi.webp` — Section « Notre approche »**
- Vue paisible de la rive du lac Kivu à Gisenyi, dans un esprit calme et confiance.
- Affichée en 4:3 (environ 570 px de large sur desktop, pleine largeur sur mobile), recadrage `center 60%`.
- Un encart blanc « Prix en RWF » recouvre le coin inférieur droit : évitez d'y placer un élément clé.

## Conversion rapide (optionnel)

Avec [cwebp](https://developers.google.com/speed/webp/docs/cwebp) :

```powershell
cwebp -q 80 -resize 2400 0 source.jpg -o hero-gisenyi.webp
cwebp -q 80 -resize 1600 0 source-locataire.jpg -o path-tenant.webp
cwebp -q 80 -resize 1200 0 source-quartier.jpg -o hood-lake.webp
```

Déposez ensuite les fichiers dans `waitlist/public/images/`. Le site les prendra en compte immédiatement en développement (et au prochain déploiement en production).
