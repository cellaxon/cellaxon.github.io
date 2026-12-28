import type { HavenHelpLanguage } from "../haven-help/content";

// Natural size of each screenshot, and how many image pixels make up one pixel on the page. The small
// parts of a screen are shown denser, so that their text is about as large as in the wide ones. A
// screenshot may exist in one language only.
type Shot = Partial<Record<HavenHelpLanguage, readonly [width: number, height: number]>> & { density?: number };

const shots = {
  "by-name": { en: [1280, 880], ko: [1280, 974] },
  "check": { en: [1280, 896], ko: [1280, 988] },
  "connected": { en: [1280, 892], ko: [1280, 910] },
  "connection-plan": { en: [1280, 1017], ko: [1280, 974] },
  "disconnect": { en: [1280, 998], ko: [1280, 962] },
  "everyone": { en: [1280, 1980], ko: [1280, 1974] },
  "faces-off": { en: [1280, 880], ko: [1280, 810] },
  "faces-on": { en: [1280, 680], ko: [1280, 680] },
  "folder-access": { en: [1280, 857], ko: [1280, 892] },
  "hello": { en: [1280, 784], ko: [1280, 672] },
  "install-plan": { en: [1280, 1077], ko: [1280, 830] },
  "memory-new-chat": { en: [1280, 730], ko: [1280, 760] },
  "new-bot": { en: [880, 795], ko: [880, 795], density: 1.5 },
  "new-bot-button": { en: [560, 381], ko: [560, 381], density: 1.5 },
  "new-chat": { en: [840, 232], ko: [840, 232], density: 1.5 },
  "panel": { en: [608, 548], ko: [608, 548], density: 1.5 },
  "panel-call": { en: [1960, 1240], ko: [1960, 1240] },
  "panel-name": { en: [1280, 547], ko: [1280, 662] },
  "plugin-card": { en: [574, 643], ko: [574, 643], density: 1.5 },
  "plugin-buttons": { en: [424, 92], ko: [424, 92], density: 1.5 },
  "plugin-title": { en: [544, 180], ko: [544, 180], density: 1.5 },
  "remember": { en: [1280, 1088], ko: [1280, 947] },
  "room-greeting": { en: [1280, 602], ko: [1280, 602] },
  "world-done": { en: [1280, 883] },
  "world-question": { en: [1280, 887], ko: [1280, 816] },
  "world-room": { en: [1280, 976] },
} satisfies Record<string, Shot>;

/** The screenshots that exist in a language. */
export type ShotName<L extends HavenHelpLanguage> = {
  [Name in keyof typeof shots]: (typeof shots)[Name] extends Record<L, unknown> ? Name : never;
}[keyof typeof shots];

const SMALL_WIDTHS = [640, 960];

/** File names and sizes of a screenshot, with the smaller files for narrow screens. */
export function screenshot<L extends HavenHelpLanguage>(name: ShotName<L>, language: L) {
  const shot: Shot = shots[name];
  const [width, height] = shot[language]!;
  const density = shot.density ?? 1;
  const base = `/assets/products/seogo/${name}-${language}`;
  const small = SMALL_WIDTHS.filter((value) => value < width * 0.85);
  const shown = Math.min(Math.round(width / density), 860);
  return {
    src: `${base}.webp`,
    width: Math.round(width / density),
    height: Math.round(height / density),
    srcSet: small.length ? [...small.map((value) => `${base}-${value}.webp ${value}w`), `${base}.webp ${width}w`].join(", ") : undefined,
    sizes: small.length ? `(max-width: ${shown + 100}px) calc(100vw - 72px), ${shown}px` : undefined,
  };
}
