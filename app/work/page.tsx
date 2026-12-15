import type { Metadata } from "next";
import Link from "next/link";
import { externalUrl } from "@/lib/links";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
};

export default function WorkPage() {
  return (
    <>
      <h1 className="page-title">Work</h1>
      <ul className="work-list">
        {projects.map((project) => {
          const demo = externalUrl(project.demoUrl);
          const repo = externalUrl(project.repoUrl);
          return (
            <li key={project.slug}>
              <Link href={`/work/${project.slug}`}>
                <span className="work-title">{project.title}</span>
                <span className={project.status === "in-progress" ? "status" : "kicker"}>
                  {project.status === "in-progress" ? "In progress" : project.kicker}
                </span>
              </Link>
              {(project.summary || demo || repo) && (
                <p className="work-summary">
                  {project.summary}
                  {demo && (
                    <>
                      {" "}
                      <a className="text-link" href={demo} aria-label={`Try the ${project.title} live demo`}>
                        Try live demo
                      </a>
                    </>
                  )}
                  {repo && (
                    <>
                      {demo ? " · " : " "}
                      <a className="text-link" href={repo} aria-label={`${project.title} on GitHub`}>
                        GitHub
                      </a>
                    </>
                  )}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}
