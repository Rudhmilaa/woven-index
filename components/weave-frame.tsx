import { ViewTransition } from "react";
import Image from "next/image";
import { heroMedia } from "@/content/media";
import { mediaUrl, publicFileExists } from "@/lib/assets";
import { HeroVideo } from "@/components/hero-video";

type WeaveFrameProps = {
  children?: React.ReactNode;
  /** When true, and the file exists, enhance the poster with the inline clip. */
  video?: boolean;
};

export function WeaveFrame({ children, video = false }: WeaveFrameProps) {
  const videoReady = video && publicFileExists(heroMedia.video);

  return (
    <ViewTransition name="weave-frame" share="morph" default="none">
      <div
        className="weave-frame"
        style={
          {
            "--crop-x": heroMedia.crop.x,
            "--crop-y": heroMedia.crop.y,
            "--crop-scale": String(heroMedia.crop.scale),
          } as React.CSSProperties
        }
      >
        <div className="weave-media">
          <Image
            src={mediaUrl(heroMedia.poster)}
            alt=""
            fill
            priority
            unoptimized
            sizes="(min-width: 1120px) 1120px, 100vw"
          />
          {videoReady ? (
            <HeroVideo src={mediaUrl(heroMedia.video)} poster={mediaUrl(heroMedia.poster)} />
          ) : null}
        </div>
        {children}
      </div>
    </ViewTransition>
  );
}
