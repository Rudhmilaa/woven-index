import type { Metadata } from "next";
import { portraitMedia } from "@/content/media";
import { site } from "@/content/site";
import { mediaUrl, publicFileExists } from "@/lib/assets";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  const portrait = publicFileExists(portraitMedia.src);

  return (
    <>
      <h1 className="page-title">About</h1>
      <div className={portrait ? "about-layout has-portrait" : "about-layout"}>
        {portrait ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="portrait"
            src={mediaUrl(portraitMedia.src)}
            alt={portraitMedia.alt}
          />
        ) : null}
        <div>
          {site.about.map((paragraph) => (
            <p className="lede" key={paragraph}>
              {paragraph}
            </p>
          ))}
          <ul className="contact-list">
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <a href={site.linkedin} rel="noopener noreferrer">
                {site.linkedinLabel}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
