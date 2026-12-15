"use client";

import { useSyncExternalStore } from "react";

const query = "(max-width: 600px)";

function subscribe(notify: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

type Props = {
  src: string;
  poster?: string;
  mobile?: string;
  portrait?: string;
  description: string;
};

export function DemoPlayer({ src, poster, mobile, portrait, description }: Props) {
  const narrow = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
  const phone = narrow && mobile;
  const source = phone ? mobile : src;

  return (
    <figure className="demo-player">
      <video
        key={source}
        className={phone ? "portrait-clip" : undefined}
        controls
        playsInline
        preload="metadata"
        poster={phone ? portrait : poster}
        src={source}
        aria-label={description}
      >
        <a href={source}>Open the recording</a>
      </video>
      <figcaption>{description}</figcaption>
    </figure>
  );
}
