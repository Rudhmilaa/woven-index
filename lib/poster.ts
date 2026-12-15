import {
  frame,
  motifGeometry,
  motifPlacements,
  type MotifGeometry,
} from "@/content/loom";

function drawMotif(geometry: MotifGeometry): string {
  const lines = geometry.lines
    .map(
      ([x1, y1, x2, y2]) =>
        `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" vector-effect="non-scaling-stroke"/>`,
    )
    .join("");

  const accent = geometry.accent
    ? `<rect x="${geometry.accent[0]}" y="${geometry.accent[1]}" width="${geometry.accent[2]}" height="${geometry.accent[3]}" fill="#8c3a2f" stroke="none"/>`
    : "";

  const joint = geometry.joint
    ? `<rect x="${geometry.joint[0]}" y="${geometry.joint[1]}" width="${geometry.joint[2]}" height="${geometry.joint[3]}" fill="none" vector-effect="non-scaling-stroke"/>`
    : "";

  return `${lines}${joint}${accent}`;
}

function gridLines(): string {
  const parts: string[] = [];

  for (let x = 0; x <= frame.width; x += 40) {
    const strong = x % 160 === 0;
    const color = strong ? "rgba(27,35,64,0.3)" : "rgba(27,35,64,0.13)";
    const width = strong ? 1.25 : 1;
    parts.push(
      `<line x1="${x}" y1="0" x2="${x}" y2="${frame.height}" stroke="${color}" stroke-width="${width}"/>`,
    );
  }

  for (let y = 0; y <= frame.height; y += 40) {
    const strong = y % 160 === 0;
    const color = strong ? "rgba(27,35,64,0.3)" : "rgba(27,35,64,0.13)";
    const width = strong ? 1.25 : 1;
    parts.push(
      `<line x1="0" y1="${y}" x2="${frame.width}" y2="${y}" stroke="${color}" stroke-width="${width}"/>`,
    );
  }

  return parts.join("");
}

/** Overhead grid poster. Motif coordinates match content/loom.ts. */
export function buildPosterSvg(): string {
  const motifs = motifPlacements
    .map((placement) => {
      const geometry = motifGeometry[placement.slug];
      const scale = placement.size / 100;
      return `<g transform="translate(${placement.x} ${placement.y}) scale(${scale})" fill="none" stroke="#1b2340" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter">${drawMotif(geometry)}</g>`;
    })
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${frame.width} ${frame.height}" width="${frame.width}" height="${frame.height}" role="img">
  <rect width="${frame.width}" height="${frame.height}" fill="#efe8dc"/>
  ${gridLines()}
  ${motifs}
  <rect x="0.5" y="0.5" width="${frame.width - 1}" height="${frame.height - 1}" fill="none" stroke="#1b2340" stroke-width="1"/>
</svg>
`;
}
