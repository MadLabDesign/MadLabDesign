// Colour tokens. Use these instead of hard-coding hex values in components.
export const colors = {
  // Brand
  primary: '#ec008c',
  /** Pink as TEXT or icons: darker in Day so it passes contrast on white */
  primaryText: 'var(--c-primary-text)',
  /** Pink as a FILL behind white text (4.5:1 or better) */
  primarySolid: '#d4007f',
  primaryTint: 'rgba(236, 0, 140, 0.6)',
  primaryFade: 'rgba(236, 0, 140, 0)',

  // Button pinks (all keep white text at 4.5:1 or better)
  buttonBorder: '#d4007f',
  button: '#d4007f',
  buttonFocus: '#e0108a',
  buttonHover: '#c4006f',
  buttonActive: '#a80061',

  // Surfaces
  // The surface/text tokens below switch between Night and Day (see themes.css).
  // Names describe the Night look: "black" is the page surface, "white" the text.
  black: 'var(--c-black)',
  codeBackground: 'var(--c-code-bg)',
  secondary: 'var(--c-border)', // borders and muted UI
  darkPrimary: '#3d444b',

  // Text
  white: 'var(--c-white)',
  /** Always white: text that sits on the pink brand colour */
  onPrimary: '#FFFFFF',
  whiteLight: 'var(--c-white-light)',
  whiteBody: 'var(--c-white-body)',
  whiteFaint: 'var(--c-white-faint)',
  whiteWash: 'var(--c-white-wash)',
  grayMid: '#4a4a4a',
  grayLight: 'var(--c-gray-light)',
  slate: '#34495e',

  // Feedback
  feedbackError: '#ff7875',
  feedbackSuccess: '#95de64',

  // Shadows
  shadowSoft: 'rgba(41, 41, 41, 0.2)',

  // Pill tab control
  pillShadow: 'rgba(170, 180, 189, 0.21)',
  pillBorder: '#dae2e7',
};

export type ColorName = keyof typeof colors;
