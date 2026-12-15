"use client";

import { useEffect, useState } from "react";

type HeroVideoProps = {
  src: string;
  poster: string;
};

/**
 * Mounts only when the visitor has not asked for reduced motion, so the
 * file is not requested for those sessions. The poster image stays in the
 * server HTML either way.
 */
export function HeroVideo({ src, poster }: HeroVideoProps) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(!media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  if (!enabled) return null;

  return (
    <video
      className="weave-video"
      src={src}
      poster={poster}
      muted
      autoPlay
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
    />
  );
}
