/* ==========================================================================
   Asset registry

   Every file inside the project's `Assets/` folder is discovered at build
   time. Components ask for an asset by its path relative to `Assets/`
   (e.g. 'images/hero/hero-couple.webp'). If the file is not there yet, the
   component renders an elegant placeholder instead — no broken links, no
   404s. To integrate a real asset, drop it in at the documented path.
   ========================================================================== */

const files = import.meta.glob(
  '/Assets/**/*.{jpg,jpeg,png,webp,avif,svg,gif,mp3,mpeg,m4a,ogg,wav}',
  { eager: true, query: '?url', import: 'default' },
);

const registry = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.replace(/^\/Assets\//, ''), url]),
);

/** Strip extension so an asset can be supplied as .webp / .jpg / .png etc. */
const stem = (p) => p.replace(/\.[a-z0-9]+$/i, '').toLowerCase();

const byStem = Object.fromEntries(Object.entries(registry).map(([p, url]) => [stem(p), url]));

/**
 * Resolve an asset URL. The extension in `path` is a preference only —
 * any supported extension with the same name will match.
 * @returns {string|null}
 */
export function asset(path) {
  return registry[path] ?? byStem[stem(path)] ?? null;
}

/**
 * Central list of every asset slot the site uses. Keep in sync with ASSET-REQUIREMENTS.md
 * NOTE: the generated files currently all live in Assets/images/opening/ (except the
 * couple portraits and gallery photos), so several slots below point there even though
 * they belong to other sections. The section each one serves is noted alongside.
 */
export const ASSETS = {
  ganesha: 'images/opening/ganesha-blessing.png',
  doorLeft: 'images/opening/kerala-door-left.webp',
  doorRight: 'images/opening/kerala-door-right.webp',
  openingBackdrop: 'images/opening/opening-backdrop.webp',
  waxSeal: 'images/opening/wax-seal.png',
  envelopePaper: 'images/opening/envelope-paper.webp',

  heroCouple: 'images/hero/hero-couple.webp',
  heroCoupleMobile: 'images/hero/hero-couple-mobile.webp',
  heroForeground: 'images/opening/hero-foreground-lotus.png', // not used: removed from the hero on request
  // Optional layered hero (enables the staged entrance: lake first, then boat & couple)
  heroScene: 'images/hero/hero-scene.webp',
  heroSceneMobile: 'images/hero/hero-scene-mobile.webp',
  heroBoat: 'images/opening/hero-couple-boat.png',
  // Coconut trees (transparent): three for the foreground, three for the distance
  heroPalmsFront: ['01', '02', '03'].map((n) => `images/hero/coconut-palm-${n}.png`),
  // the same palms split into layers so the crown can sway while the trunk stays still
  heroPalmLayers: ['01', '02', '03'].map((n) => ['back', 'trunk', 'front'].map((l) => `images/hero/coconut-palm-${n}-${l}.png`)),
  heroPalmsBack: ['01', '02', '03'].map((n) => `images/hero/coconut-background-${n}.png`),
  heroBoatMobile: 'images/hero/hero-couple-boat-mobile.png',

  groomPortrait: 'images/couple/groom-portrait.webp',
  bridePortrait: 'images/couple/bride-portrait.webp',

  countdownBackdrop: 'images/countdown/countdown-backdrop.webp',

  eventMehendi: 'images/opening/event-mehendi.webp',
  eventHaldiSangeet: 'images/opening/event-haldi-sangeet.webp',
  eventMuhurtham: 'images/opening/event-muhurtham.webp',
  eventReception: 'images/opening/event-reception.webp',

  ceremonyMandapam: 'images/opening/ceremony-mandapam.webp',

  venuePhoto: 'images/opening/venue-exterior.webp',

  // The five photographs shown in the gallery (the other files stay in Assets, unused)
  gallery: ['01', '02', '03', '04', '06'].map((n) => `images/gallery/gallery-${n}.webp`),

  // Background music (the file as supplied; plays only when a guest presses a music button)
  music: 'audio/Jiya Jale.mp3.mpeg',
};
