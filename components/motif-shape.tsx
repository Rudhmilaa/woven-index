import { motifGeometry, type MotifSlug } from "@/content/loom";

export function MotifShape({ slug }: { slug: MotifSlug }) {
  const geometry = motifGeometry[slug];

  return (
    <svg className="motif-svg" viewBox="0 0 100 100" aria-hidden="true">
      {geometry.lines.map(([x1, y1, x2, y2]) => (
        <line
          key={`${x1}-${y1}-${x2}-${y2}`}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {geometry.joint ? (
        <rect
          x={geometry.joint[0]}
          y={geometry.joint[1]}
          width={geometry.joint[2]}
          height={geometry.joint[3]}
          className="motif-joint"
          vectorEffect="non-scaling-stroke"
        />
      ) : null}
      {geometry.accent ? (
        <rect
          x={geometry.accent[0]}
          y={geometry.accent[1]}
          width={geometry.accent[2]}
          height={geometry.accent[3]}
          className="motif-accent"
        />
      ) : null}
    </svg>
  );
}
