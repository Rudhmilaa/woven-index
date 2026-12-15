import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>{site.name}</p>
      <ul>
        <li>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </li>
        <li>
          <a href={site.linkedin} rel="noopener noreferrer">
            {site.linkedinLabel}
          </a>
        </li>
      </ul>
    </footer>
  );
}
