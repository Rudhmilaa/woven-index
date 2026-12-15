/**
 * Shared frame for the poster, the Higgsfield shot, and the motif links.
 * Pixel positions are in a 1200×900 (4:3) field. Percentages derived from
 * these values are what the CSS grid uses, so the overlay cannot drift
 * from the poster. After editing geometry, run `npm run poster`.
 */

export const frame = {
  width: 1200,
  height: 900,
} as const;

export const motifSlugs = ["forewarned", "run-of-show", "forktrace"] as const;

export type MotifSlug = (typeof motifSlugs)[number];

export type MotifPlacement = {
  slug: MotifSlug;
  /** Left edge in frame pixels. */
  x: number;
  /** Top edge in frame pixels. */
  y: number;
  /** Square edge length in frame pixels. */
  size: number;
};

export type MotifGeometry = {
  /** Line segments in a 100×100 motif cell: x1, y1, x2, y2. */
  lines: readonly (readonly [number, number, number, number])[];
  /** Filled accent square: x, y, width, height. Forewarned only. */
  accent?: readonly [number, number, number, number];
  /** Stroked joint square: x, y, width, height. */
  joint?: readonly [number, number, number, number];
};

export const motifPlacements: readonly MotifPlacement[] = [
  { slug: "forewarned", x: 136, y: 72, size: 312 },
  { slug: "run-of-show", x: 708, y: 104, size: 256 },
  { slug: "forktrace", x: 392, y: 408, size: 276 },
];

export const motifGeometry: Record<MotifSlug, MotifGeometry> = {
  forewarned: {
    lines: [
      [46, 8, 54, 8],
      [38, 18, 62, 18],
      [30, 28, 70, 28],
      [18, 38, 82, 38],
      [8, 48, 92, 48],
      [18, 58, 82, 58],
      [30, 68, 70, 68],
      [38, 78, 62, 78],
      [46, 88, 54, 88],
      [50, 8, 50, 88],
    ],
    accent: [48.4, 46.4, 3.2, 3.2],
  },
  "run-of-show": {
    lines: [
      [12, 64, 12, 80],
      [28, 48, 28, 80],
      [44, 24, 44, 80],
      [60, 36, 60, 80],
      [76, 16, 76, 80],
      [92, 52, 92, 80],
      [8, 80, 96, 80],
    ],
  },
  forktrace: {
    lines: [
      [20, 84, 44, 52],
      [44, 52, 44, 28],
      [44, 52, 76, 20],
      [76, 20, 92, 20],
      [44, 52, 76, 76],
      [76, 76, 92, 68],
    ],
    joint: [40, 48, 8, 8],
  },
};

export function isMotifSlug(slug: string): slug is MotifSlug {
  return (motifSlugs as readonly string[]).includes(slug);
}

export function motifBox(placement: MotifPlacement) {
  return {
    left: (placement.x / frame.width) * 100,
    top: (placement.y / frame.height) * 100,
    width: (placement.size / frame.width) * 100,
    height: (placement.size / frame.height) * 100,
  };
}
