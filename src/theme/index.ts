import { colors } from './colors';
import { fonts } from './typography';
import { breakpoints, media } from './breakpoints';
import { space, layout, motion } from './layout';

import { css } from 'styled-components';

/**
 * Keeps the Night colours inside a section that sits on a dark photo or
 * gradient, even while the rest of the site is in Day mode.
 */
export const nightScope = css`
  --c-black: #000000;
  --c-white: #ffffff;
  --c-white-light: rgba(255, 255, 255, 0.4);
  --c-white-body: rgba(255, 255, 255, 0.78);
  --c-white-faint: rgba(255, 255, 255, 0.15);
  --c-white-wash: rgba(255, 255, 255, 0.08);
  color: #ffffff;
`;

export { colors, fonts, breakpoints, media, space, layout, motion };

/** The object handed to styled-components' ThemeProvider (props.theme). */
export const theme = {
  colors,
  fonts,
  breakpoints,
  media,
  space,
  layout,
  motion,
};

export type Theme = typeof theme;
