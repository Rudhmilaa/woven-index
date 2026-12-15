import Link from "next/link";
import { motifBox, motifPlacements } from "@/content/loom";
import { getProject } from "@/content/projects";
import { MotifShape } from "@/components/motif-shape";
import { WeaveFrame } from "@/components/weave-frame";

function MotifLink({
  slug,
  className,
}: {
  slug: (typeof motifPlacements)[number]["slug"];
  className?: string;
}) {
  const placement = motifPlacements.find((item) => item.slug === slug);
  const project = getProject(slug);
  if (!placement || !project) return null;

  const box = motifBox(placement);

  return (
    <Link
      href={`/work/${project.slug}`}
      className={className ? `motif-link ${className}` : "motif-link"}
      style={
        {
          "--x": `${box.left}%`,
          "--y": `${box.top}%`,
          "--w": `${box.width}%`,
          "--h": `${box.height}%`,
        } as React.CSSProperties
      }
    >
      <span className="motif-mark">
        <MotifShape slug={project.slug} />
      </span>
      <span className="motif-label">
        <span className="motif-title">{project.title}</span>
        {project.status === "in-progress" ? (
          <span className="motif-note">In progress</span>
        ) : (
          <span className="motif-note">{project.kicker}</span>
        )}
      </span>
    </Link>
  );
}

export function Loom() {
  return (
    <div className="loom">
      <WeaveFrame video>
        <nav className="loom-overlay" aria-label="Projects">
          {motifPlacements.map((placement) => (
            <MotifLink key={placement.slug} slug={placement.slug} />
          ))}
        </nav>
      </WeaveFrame>
      <nav className="loom-list" aria-label="Projects">
        {motifPlacements.map((placement) => (
          <MotifLink
            key={placement.slug}
            slug={placement.slug}
            className="motif-link-list"
          />
        ))}
      </nav>
    </div>
  );
}
