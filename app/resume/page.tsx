import type { Metadata } from "next";
import Link from "next/link";
import { resumeMedia } from "@/content/media";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { mediaUrl, publicFileExists } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Résumé",
};

export default function ResumePage() {
  const pdf = publicFileExists(resumeMedia.src);

  return (
    <>
      <h1 className="page-title">Résumé</h1>
      <p className="lede">
        {site.name}. Computer science, {site.school}. {site.location} area.
      </p>
      <section className="prose">
        <h2>Selected work</h2>
        <ul className="contact-list">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link href={`/work/${project.slug}`}>
                {project.title}
                {project.status === "in-progress" ? " — In progress" : ""}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <ul className="contact-list">
        <li>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </li>
        <li>
          <a href={site.linkedin} rel="noopener noreferrer">
            {site.linkedinLabel}
          </a>
        </li>
        {pdf ? (
          <li>
            <a href={mediaUrl(resumeMedia.src)} download>
              {resumeMedia.label}
            </a>
          </li>
        ) : null}
      </ul>
    </>
  );
}
