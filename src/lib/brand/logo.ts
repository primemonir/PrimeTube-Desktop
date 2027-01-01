/** Flow's badge, in a 24-unit box: the rounded play-button shape and the slanted F inside it. */
export const LOGO_SHAPE_PATH =
  "M21.58 7.16C21.33 6.22 20.59 5.48 19.65 5.23C17.96 4.77 12 4.77 12 4.77C12 4.77 6.04 4.77 4.35 5.23C3.41 5.48 2.67 6.22 2.42 7.16C1.96 8.85 1.96 12.38 1.96 12.38C1.96 12.38 1.96 15.91 2.42 17.6C2.67 18.54 3.41 19.28 4.35 19.53C6.04 19.99 12 19.99 12 19.99C12 19.99 17.96 19.99 19.65 19.53C20.59 19.28 21.33 18.54 21.58 17.6C22.04 15.91 22.04 12.38 22.04 12.38C22.04 12.38 22.04 8.85 21.58 7.16Z";

export const LOGO_GLYPH_PATH = "M8 17V7h4.2c2.4 0 4 1.5 4 3.6S14.6 14.2 12.2 14.2H10.4V17H8Zm2.4-4.8h1.7c1 0 1.7-.6 1.7-1.6S13.1 9 12.1 9h-1.7v3.2Z";

/** Where the shape sits inside the 24-unit box, for drawing the badge flush with its edges. */
export const LOGO_SHAPE_BOUNDS = { x: 1.96, y: 4.77, width: 20.08, height: 15.22 } as const;
