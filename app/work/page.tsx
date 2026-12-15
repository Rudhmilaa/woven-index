import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
};

export default function WorkPage() {
  return (
    <>
      <h1 className="page-title">Work</h1>
      <ul className="work-list">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link href={`/work/${project.slug}`}>
              <span className="work-title">{project.title}</span>
              <span className={project.status === "in-progress" ? "status" : "kicker"}>
                {project.status === "in-progress" ? "In progress" : project.kicker}
              </span>
            </Link>
            {project.summary ? <p className="work-summary">{project.summary}</p> : null}
          </li>
        ))}
      </ul>
    </>
  );
}
