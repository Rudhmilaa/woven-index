import { DemoPlayer } from "@/components/demo-player";
import Link from "next/link";
import { motifBox, motifPlacements } from "@/content/loom";
import type { Project } from "@/content/projects";
import { mediaUrl, publicFileExists } from "@/lib/assets";
import { externalUrl } from "@/lib/links";
import { Cascade } from "@/components/cascade";
import { WeaveFrame } from "@/components/weave-frame";

export function CaseStudy({ project }: { project: Project }) {
  const placement = motifPlacements.find((item) => item.slug === project.slug);
  const box = placement ? motifBox(placement) : null;
  const media = project.media.filter((item) => publicFileExists(item.src));
  const clips = media.filter((item) => item.kind === "video");
  const stills = media.filter((item) => item.kind === "image");
  const asset = (path?: string) => path && publicFileExists(path) ? mediaUrl(path) : undefined;
  const demo = externalUrl(project.demoUrl);
  const repo = externalUrl(project.repoUrl);
  const links = [
    demo ? { href: demo, label: "Run live demo" } : null,
    repo ? { href: repo, label: "GitHub" } : null,
  ].filter((item): item is { href: string; label: string } => item !== null);

  return (
    <article className="study">
      <p className="back-row">
        <Link href="/work">Work</Link>
      </p>
      {!clips.length && (
        <WeaveFrame>
          {box ? (
            <span
              className="motif-pin"
              style={{
                left: `${box.left}%`,
                top: `${box.top}%`,
                width: `${box.width}%`,
                height: `${box.height}%`,
              }}
              aria-hidden="true"
            />
          ) : null}
        </WeaveFrame>
      )}
      <div className={clips.length ? "demo-intro" : undefined}>
        <div>
          <header className="study-header">
            {project.status === "in-progress" ? (
              <p className="status">In progress</p>
            ) : project.kicker ? (
              <p className="kicker">{project.kicker}</p>
            ) : null}
            <h1 className="page-title">{project.title}</h1>
            {project.summary ? <p className="lede">{project.summary}</p> : null}
          </header>
          {links.length > 0 ? (
            <ul className="link-row">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} rel="noopener noreferrer">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
          {demo && (
            <p className="demo-note">The server may take a moment to wake up. Demo data is temporary.</p>
          )}
        </div>
        {clips.map((clip) => (
          <DemoPlayer
            key={clip.src}
            src={mediaUrl(clip.src)}
            poster={asset(clip.poster)}
            mobile={asset(clip.mobile)}
            portrait={asset(clip.portrait)}
            description={clip.alt}
          />
        ))}
      </div>
      {project.sections.map((section) => (
        <section key={section.heading} className="prose">
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}
      {project.cascade ? <Cascade /> : null}
      {stills.length > 0 && (
        <div className="study-media">
          {stills.map((item) => (
            <figure key={item.src}>
              <a href={mediaUrl(item.src)} target="_blank" rel="noopener noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={mediaUrl(item.src)} alt={item.alt} loading="lazy" />
                <span>View full size ↗</span>
              </a>
              <figcaption>{item.alt}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </article>
  );
}
