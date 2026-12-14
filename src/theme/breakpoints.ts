// Breakpoints and media query helpers.
export const breakpoints = {
  tablet: 768,
};

export const media = {
  /** 768px and wider */
  tabletUp: `@media screen and (min-width: ${breakpoints.tablet}px)`,
  /** 768px and narrower */
  tabletDown: `@media screen and (max-width: ${breakpoints.tablet}px)`,
  /** Phones: up to 767px */
  mobile: `@media screen and (max-width: ${breakpoints.tablet - 1}px)`,
};
