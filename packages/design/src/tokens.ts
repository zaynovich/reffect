/**
 * Diamotion design tokens: the single source of truth.
 * `src/theme.css` is generated from this file (`pnpm --filter @diamotion/design build`).
 * Use these values from TypeScript where CSS variables are not reachable
 * (canvas drawing in the engine, Motion animations, tests).
 */

export const color = {
  // Page background across the product (a near-black with a slight violet tint).
  // The studio keeps bg/panel below; on the site, bg is the card surface above this canvas.
  canvas: '#08060A', // the app's base colour; bg, panel and raised are lighter steps of it

  // Neutral UI (dark-first). Names match the brand document.
  bg: '#110F14', // cards and sections on the canvas
  panel: '#17141B', // panels, menus and timeline
  raised: '#25212B', // hover / selected surfaces
  line: 'rgb(255 255 255 / 0.10)', // hairline borders
  lineStrong: 'rgb(255 255 255 / 0.18)',

  fg: '#FFFFFF', // primary text
  fgMuted: '#D4D4D4', // Neutral-300: secondary text and icons
  fgSubtle: '#A3A3A3', // Neutral-400: hints, disabled

  // Brand accents: small touches only, never large backgrounds.
  cyan: '#00C2FF',
  amber: '#FFC200',
  crimson: '#FF002C',
  green: '#00FF2C',

  // Text placed on top of a brand color (see README for contrast notes).
  onCyan: '#171717',
  onAmber: '#171717',
  onGreen: '#171717',
  onCrimson: '#FFFFFF',

  logoCore: '#FFFFFF', // the middle of the mark
  logoAmber: '#FFA000', // the top piece of the tinted mark: deeper than amber, so it holds on white
  focus: '#00C2FF', // focus rings and selected marks

  white: '#FFFFFF',
  black: '#000000',
} as const;

/** Light theme: the same semantic names, only the ones that change. Brand accents stay. */
export const light: Partial<Record<keyof typeof color, string>> = {
  canvas: '#FFFFFF',
  bg: '#F7F6F9',
  panel: '#F4F3F6',
  raised: '#E8E6EC',
  line: 'rgb(8 6 10 / 0.10)',
  lineStrong: 'rgb(8 6 10 / 0.18)',
  fg: '#08060A',
  fgMuted: '#45424C',
  fgSubtle: '#6B6872',
  logoCore: '#08060A', // the dark base colour, so the middle stays visible on white
  focus: '#0077A8', // cyan is too faint for a ring on white
};

/** Signal system from the brand document, applied to the timeline. */
export const track = {
  audio: color.cyan,
  text: color.amber,
  effect: color.crimson,
  video: color.fgSubtle, // not defined in the brand document yet: neutral for now
} as const;

export const radius = {
  sm: '8px', // sections, clips and compact controls in the studio
  md: '10px',
  lg: '16px',
  xl: '24px',
} as const;

// Inter for the interface, Noto for serif headlines and other scripts. Inter comes first; what it lacks (Arabic,
// Hebrew, Devanagari, CJK) falls to that script's face, then Noto Sans, then the system.
const sans = (...script: string[]) => ['"Inter Variable"', ...script.map((s) => `"${s}"`), '"Noto Sans Variable"', 'system-ui, "Segoe UI", Tahoma, sans-serif'].join(', ');
const serif = (...script: string[]) => ['"Noto Serif Variable"', ...script.map((s) => `"${s}"`), 'Georgia, serif'].join(', ');

export const font = {
  sans: sans('Noto Sans Arabic Variable'),
  serif: serif('Noto Naskh Arabic Variable'),
  mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
} as const;

/** Chinese, Japanese and Korean share code points but draw them differently, so each language names its own face first. */
export const fontByLang = {
  hi: { sans: sans('Noto Sans Devanagari Variable'), serif: serif('Noto Serif Devanagari Variable') },
  he: { sans: sans('Noto Sans Hebrew Variable'), serif: serif('Noto Serif Hebrew Variable') },
  ja: { sans: sans('Noto Sans JP Variable'), serif: serif('Noto Serif JP Variable') },
  ko: { sans: sans('Noto Sans KR Variable'), serif: serif('Noto Serif KR Variable') },
  zh: { sans: sans('Noto Sans SC Variable'), serif: serif('Noto Serif SC Variable') },
} as const;

export const motion = {
  /** Seconds: the unit Motion (the animation library) expects. */
  duration: { fast: 0.12, base: 0.2, slow: 0.36 },
  /** Cubic-bezier control points, usable by Motion directly. */
  ease: {
    standard: [0.2, 0, 0, 1],
    enter: [0, 0, 0.2, 1],
    exit: [0.4, 0, 1, 1],
  },
  spring: { type: 'spring', stiffness: 400, damping: 32 },
} as const;
