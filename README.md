# WILL YOU? Joaillerie — site vitrine

React 18 · Vite · Tailwind CSS 3 · GSAP 3 + ScrollTrigger. Polices auto-hébergées via @fontsource :
**Jost** (« will », JOAILLERIE), **Allura** (« You » du logo), **Poppins Light** espacée et **Allison** pour tous les textes du site, dans le style de la référence « L’éclat d’un / amour éternel. ».

## Lancer le projet

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # génère dist/ (déployable tel quel, à la racine ou dans un sous-dossier)
npm run preview   # sert le build localement
```

Node 18 ou plus récent.

## Structure de la page

1. **Intro** : sur fond ivoire, le logo apparaît doucement, puis l'écran se lève pour révéler la page (environ 3,5 s, sans bouton). Un clic ou une touche la passe. Elle s'affiche à chaque chargement (`INTRO.everyVisit: true`, ou `false` pour une fois par session). En mouvement réduit, affichage bref puis fondu.
2. **Scène 1** : l'écrin en velours ouvert, avec « will / you? » écrit en HTML sur la photo, une phrase et un petit bouton « Découvrir la collection ».
3. **Scène 2 « Yes »** : la main devant le miroir.
4. **Scène 3** : les mains du couple, avec la légende « L’éclat d’un / amour éternel. ».
5. **Section animée** : la section reste à l'écran pendant le défilement. Le « ? »-bague se dessine, la phrase « Une question. Un regard. *un oui pour toujours.* » s'allume mot à mot, et quatre photos de bagues flottent autour à des vitesses différentes. Le texte se modifie dans `MOMENT` (config).
6. **Collection** : 5 bagues en petites cartes. Un clic sur une carte ouvre la **fiche de la bague** en plein écran : grande photo d'origine, nom, taille, description et bouton « Commander ». On passe d'une bague à l'autre avec les flèches (boutons ou clavier). Chaque fiche a son lien direct (`#bague-goutte`, `#bague-eclat`…). Le bouton « Commander » ouvre une fenêtre de commande compacte, sans défilement interne (nom, téléphone, taille, message, avec vérification des champs) (5 colonnes sur ordinateur, 3 sur tablette, 2 sur mobile), avec une apparition douce.
7. **L'écrin** : la photo de l'emballage (sac, écrins, carte, pochette), qui se dévoile depuis le centre au défilement. Titre provisoire : « Offerte dans son écrin, / comme une promesse. » (`PACKAGING` dans la config).
8. **Pied de page** minimal.

**Présentation des scènes (défilement horizontal)** : la section reste fixe sous l'en-tête, et le défilement vertical fait glisser les trois photos de droite à gauche. Chaque photo garde son format 16:9 (« Yes » n'est jamais coupé), avec une légère parallaxe et un léger zoom à l'arrivée. Un compteur (01 / 03) et un trait de progression accompagnent le défilement. Sur mobile et tablette, un petit titre « Trois instants, / une seule histoire. » s'affiche au-dessus (`STORY_TITLE`). En mouvement réduit, les photos se font glisser à la main.

## Fichiers

```
src/
  config/site.js          ← textes, images, scènes, cartes
  App.jsx
  components/
    IntroScreen.jsx       ← intro logo, sans bouton
    Header.jsx            ← logo + lien Collection
    StoryHorizontal.jsx   ← les 3 scènes en défilement horizontal (+ légendes)
    MomentSection.jsx     ← section animée (mot à mot + photos flottantes)
    CollectionCards.jsx   ← cartes des bagues
    RingDetail.jsx        ← fiche plein écran d'une bague
    OrderModal.jsx        ← fenêtre de commande
    PackagingSection.jsx  ← section écrin / emballage
    BrandLogo.jsx         ← logo « will You ? » en code (texte + « ? »-bague SVG)
    Footer.jsx
public/assets/images/     ← scene-1/2/3, carte-* (vignettes), fiche-* (photos des fiches), ecrin-emballage
public/assets/logo/       ← will-you-mark.svg (« ? »-bague, favicon)
```

Pour ajouter une scène ou une carte, il suffit d'ajouter une entrée dans `SCENES` ou `RINGS` (fichier `src/config/site.js`).

## À renseigner : commandes

Chaque carte a un bouton **Commander**. Renseignez au moins un moyen dans `src/config/site.js` → `ORDER` :

- `whatsapp: '212600000000'` (format international, chiffres uniquement) : le bouton ouvre WhatsApp avec un message pré-rempli citant la bague (prioritaire) ;
- `email: 'contact@domaine.com'` : le bouton ouvre un e-mail pré-rempli.

À l'envoi, WhatsApp ou l'e-mail s'ouvre avec la commande complète (bague, nom, téléphone, taille, message). Tant que les deux valent `null`, la fenêtre affiche un récapitulatif de la demande et précise que l'envoi en ligne sera bientôt activé : aucun envoi n'est simulé.

## À savoir

- **Logo** : reproduit en code d'après l'image fournie : « will » en Jost Light, « You » en Allura (équivalent libre le plus proche), « ? »-bague redessiné en SVG, dégradé or. Si vous avez le fichier vectoriel officiel (SVG/AI) et les polices exactes, remplacez-les dans `BrandLogo.jsx`.
- **Contenus** : les noms des bagues (Poire auréolée, Promesse, Goutte, Éclat, Pétale) sont provisoires. Aucun prix, caratage ni certification n'est indiqué.
- **Accessibilité** : textes alternatifs sur toutes les photos, titre principal pour les lecteurs d'écran, lien d'évitement, `prefers-reduced-motion` respecté, aucun défilement horizontal, animations GSAP nettoyées au démontage.
