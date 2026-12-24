import Image from "next/image";
import type { ImageProps } from "next/image";
import type { CSSProperties, ReactNode } from "react";

export type MediaRatio = "video" | "landscape" | "portrait" | "square";
export type MediaFit = "cover" | "contain";

type MediaFrameBaseProps = Readonly<{
  caption?: ReactNode;
  ratio?: MediaRatio;
  fit?: MediaFit;
  className?: string;
}>;

export type ImageMediaFrameProps = MediaFrameBaseProps &
  Readonly<{
    kind: "image";
    src: ImageProps["src"];
    alt: string;
    sizes?: string;
    preload?: boolean;
    objectPosition?: CSSProperties["objectPosition"];
    mediaClassName?: string;
  }>;

export type VideoTextTrack = Readonly<{
  src: string;
  srcLang: string;
  label: string;
  kind?: "captions" | "subtitles";
  default?: boolean;
}>;

export type VideoMediaFrameProps = MediaFrameBaseProps &
  Readonly<{
    kind: "video";
    src: string;
    label: string;
    poster?: string;
    controls?: boolean;
    muted?: boolean;
    loop?: boolean;
    tracks?: readonly VideoTextTrack[];
    mediaClassName?: string;
  }>;

export type MediaFrameProps = ImageMediaFrameProps | VideoMediaFrameProps;

const ratioClasses: Record<MediaRatio, string> = {
  video: "aspect-video",
  landscape: "aspect-[4/3]",
  portrait: "aspect-[3/4]",
  square: "aspect-square",
};

const fitClasses: Record<MediaFit, string> = {
  cover: "object-cover",
  contain: "object-contain",
};

export function MediaFrame(props: MediaFrameProps) {
  const classes = ["m-0 w-full", props.className]
    .filter(Boolean)
    .join(" ");

  return (
    <figure className={classes}>
      <div
        className={`relative w-full overflow-hidden rounded-panel bg-surface-tertiary ${ratioClasses[props.ratio ?? "video"]}`}
      >
        {props.kind === "video" ? (
          <video
            aria-label={props.label}
            className={`h-full w-full ${fitClasses[props.fit ?? "cover"]} ${props.mediaClassName ?? ""}`}
            controls={props.controls ?? true}
            loop={props.loop}
            muted={props.muted}
            playsInline
            poster={props.poster}
            preload="metadata"
            src={props.src}
          >
            {props.tracks?.map((track) => (
              <track
                default={track.default}
                key={`${track.srcLang}-${track.src}`}
                kind={track.kind ?? "captions"}
                label={track.label}
                src={track.src}
                srcLang={track.srcLang}
              />
            ))}
          </video>
        ) : (
          <Image
            alt={props.alt}
            className={`${fitClasses[props.fit ?? "cover"]} ${props.mediaClassName ?? ""}`}
            fill
            preload={props.preload ?? false}
            sizes={props.sizes ?? "(max-width: 48rem) 100vw, 78rem"}
            src={props.src}
            style={{ objectPosition: props.objectPosition ?? "center" }}
          />
        )}
      </div>
      {props.caption ? (
        <figcaption className="mt-3 text-supporting text-text-secondary">
          {props.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
