/**
 * WILL YOU? Joaillerie — configuration centrale
 * ---------------------------------------------
 * Tous les chemins d'images, textes et cartes de bagues sont ici.
 * Pour changer une photo ou un texte, il suffit de modifier ce fichier.
 */

const base = import.meta.env.BASE_URL; // './' en production, '/' en dev
const asset = (path) => `${base}assets/${path}`;

/* -------------------------------------------------------------------------- */
/* MARQUE                                                                      */
/* -------------------------------------------------------------------------- */
// Le logo est rendu en code (components/BrandLogo.jsx) : « WILL YOU » en Jost
// (équivalent libre de Futura) avec le dégradé or du logo fourni, et le « ? »-bague
// redessiné en SVG. Fichier SVG du « ? » seul : public/assets/logo/will-you-mark.svg
export const BRAND = {
  name: 'WILL YOU?',
  wordmark: 'WILL YOU',
  baseline: 'Joaillerie',
  alt: 'WILL YOU? Joaillerie',
};

export const NAV_LINKS = [{ label: 'Collection', href: '#collection' }];

/* -------------------------------------------------------------------------- */
/* INTRO (sans bouton : le logo apparaît, puis l'écran se lève)                   */
/* -------------------------------------------------------------------------- */
export const INTRO = {
  everyVisit: true, // l'intro s'affiche à chaque chargement (false = une fois par session)
  sessionKey: 'willyou:intro-vue',
  holdSeconds: 1, // temps d'affichage du logo avant que l'écran se lève
};

/* -------------------------------------------------------------------------- */
/* LES TROIS SCÈNES                                                            */
/* -------------------------------------------------------------------------- */
// La scène 1 reçoit son texte en HTML ; la scène 2 porte déjà son texte (« Yes »).
// Présentées en défilement horizontal, au format 16:9 d'origine (rien n'est coupé).
// `caption` (optionnel) : texte HTML dans le style de la référence
// (sans-serif fine espacée + script), posé sur la photo.
// Petit titre au-dessus des photos en défilement horizontal (affiché sur mobile et tablette,
// où les photos 16:9 laissent de la place). Texte éditorial provisoire.
export const STORY_TITLE = { lead: 'Trois instants,', script: 'une seule histoire.' };

export const SCENES = [
  {
    id: 'will-you',
    src: asset('images/scene-1-will-you.webp'),
    srcSmall: asset('images/scene-1-will-you-960.webp'),
    width: 1672,
    height: 941,
    alt: 'Écrin en velours ouvert sur une bague solitaire en or',
    // Texte HTML posé sur la photo (zone libre à gauche)
    caption: {
      placement: 'left',
      lead: 'will',
      script: 'you?',
      text: 'Une bague précieuse pour une histoire unique.',
      cta: { label: 'Découvrir la collection', href: '#collection' },
    },
  },
  {
    id: 'yes',
    src: asset('images/scene-2-yes.webp'),
    srcSmall: asset('images/scene-2-yes-960.webp'),
    width: 1672,
    height: 941,
    alt: 'Main portant la bague devant un miroir doré, avec l’inscription « Yes »',
  },
  {
    id: 'ensemble',
    src: asset('images/scene-3-ensemble.webp'),
    srcSmall: asset('images/scene-3-ensemble-960.webp'),
    width: 1672,
    height: 941,
    alt: 'Mains d’un couple qui se tiennent, alliance en or et bague solitaire',
    caption: { placement: 'top', lead: 'L’éclat d’un', script: 'amour éternel.' },
  },
];

/* -------------------------------------------------------------------------- */
/* SECTION ANIMÉE — transition entre l'histoire et la collection               */
/* -------------------------------------------------------------------------- */
// Les lignes s'allument mot à mot au scroll ; `script: true` = ligne en script (Allison).
// Texte éditorial provisoire, modifiable ici.
export const MOMENT = {
  lines: [
    { text: 'Une question.' },
    { text: 'Un regard.' },
    { text: 'un oui pour toujours.', script: true },
  ],
  // Photos flottantes (vignettes de la collection)
  floating: [
    { src: asset('images/carte-goutte.webp'), alt: '' },
    { src: asset('images/carte-solitaire-rond.webp'), alt: '' },
    { src: asset('images/carte-fleur.webp'), alt: '' },
    { src: asset('images/carte-poire-aureole.webp'), alt: '' },
  ],
};

/* -------------------------------------------------------------------------- */
/* COLLECTION — cartes                                                         */
/* -------------------------------------------------------------------------- */
export const COLLECTION = {
  lead: 'Chaque histoire commence',
  script: 'par un éclat.',
};

// Noms et descriptions : contenus éditoriaux provisoires.
// image = vignette 4:5 de la carte ; detail = photo d'origine pour la fiche (cadrage `position`).
// Aucun prix, caratage ou certification n'est indiqué volontairement.
export const RINGS = [
  {
    id: 'poire-aureole',
    description: 'Une ligne fine. Un éclat singulier.',
    detail: { src: asset('images/fiche-poire-aureole.webp'), width: 736, height: 736, position: '50% 50%' },
    name: 'Poire auréolée',
    cut: 'Diamant poire, entourage pavé',
    image: { src: asset('images/carte-poire-aureole.webp'), alt: 'Bague au diamant taille poire entouré d’un halo de petits diamants' },
  },
  {
    id: 'promesse',
    description: 'Un éclat central souligné de détails lumineux.',
    detail: { src: asset('images/fiche-coussin-pave.webp'), width: 1400, height: 788, position: '30% 50%' },
    name: 'Promesse',
    cut: 'Diamant coussin, anneau pavé',
    image: { src: asset('images/carte-coussin-pave.webp'), alt: 'Bague au diamant taille coussin sur anneau pavé, posée sur un satin ivoire' },
  },
  {
    id: 'goutte',
    description: 'Une silhouette délicate, une lumière singulière.',
    detail: { src: asset('images/fiche-goutte.webp'), width: 1400, height: 788, position: '30% 50%' },
    name: 'Goutte',
    cut: 'Diamant poire, or jaune',
    image: { src: asset('images/carte-goutte.webp'), alt: 'Bague en or jaune au diamant taille poire, posée sur un satin ivoire' },
  },
  {
    id: 'eclat',
    description: 'La simplicité d’un solitaire, la présence d’un éclat.',
    detail: { src: asset('images/fiche-solitaire-rond.webp'), width: 1400, height: 788, position: '32% 50%' },
    name: 'Éclat',
    cut: 'Solitaire rond',
    image: { src: asset('images/carte-solitaire-rond.webp'), alt: 'Bague solitaire au diamant rond, posée sur un satin ivoire' },
  },
  {
    id: 'petale',
    description: 'Un éclat posé au cœur d’une fleur.',
    detail: { src: asset('images/fiche-fleur.webp'), width: 1400, height: 788, position: '50% 50%' },
    name: 'Pétale',
    cut: 'Diamant coussin, cœur de fleur',
    image: { src: asset('images/carte-fleur.webp'), alt: 'Bague au diamant taille coussin posée au cœur d’une fleur rose' },
  },
];

/* -------------------------------------------------------------------------- */
/* DERNIÈRE SECTION — l'écrin (emballage)                                      */
/* -------------------------------------------------------------------------- */
// Titre éditorial provisoire, modifiable ici.
export const PACKAGING = {
  lead: 'Offerte dans son écrin,',
  script: 'comme une promesse.',
  image: {
    src: asset('images/ecrin-emballage.webp'),
    srcSmall: asset('images/ecrin-emballage-960.webp'),
    width: 1672,
    height: 941,
    alt: 'Emballages WILL YOU? Joaillerie : sac, écrins à tiroir dont un ouvert sur une bague solitaire, carte et pochette en suédine',
  },
};

/* -------------------------------------------------------------------------- */
/* COMMANDE — bouton « Commander » des cartes                                  */
/* -------------------------------------------------------------------------- */
// ⚠️ À RENSEIGNER : au moins un des deux moyens de commande.
// - whatsapp : numéro au format international, chiffres uniquement (ex. '212600000000')
// - email    : adresse de la maison
// Le bouton ouvre une fenêtre de commande (nom, téléphone, taille, message).
// À l'envoi : WhatsApp (prioritaire) ou e-mail avec la commande pré-remplie.
// Tant que les deux valent null : récapitulatif de la demande, sans simuler d'envoi.
export const ORDER = {
  whatsapp: null,
  email: null,
  label: 'Commander',
  message: (ringName) => `Bonjour, je souhaite commander la bague « ${ringName} » de WILL YOU? Joaillerie.`,
  pending: 'L’envoi en ligne sera activé très prochainement. Votre demande est prête : la maison vous recontactera dès l’ouverture des commandes.',
};

/* -------------------------------------------------------------------------- */
/* PIED DE PAGE                                                                */
/* -------------------------------------------------------------------------- */
export const FOOTER = {
  copyright: `© ${new Date().getFullYear()} WILL YOU? Joaillerie`,
};
