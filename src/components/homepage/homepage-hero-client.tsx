"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { HomepageHero } from "@/types/content";
import styles from "./homepage-hero.module.css";

type HeroImage = Readonly<{
  src: string;
  width: number;
  height: number;
  alt: string | null;
  isPlaceholder: boolean;
}>;

type HeroVideo = Readonly<{
  src: string;
  mimeType: string;
}>;

type HomepageHeroClientProps = Readonly<{
  content: HomepageHero;
  video: HeroVideo | null;
  mobileVideo: HeroVideo | null;
  poster: HeroImage | null;
  mobilePoster: HeroImage | null;
  fallbackImage: HeroImage | null;
  reducedMotionImage: HeroImage | null;
}>;

type MotionPreferences = Readonly<{
  ready: boolean;
  reducedMotion: boolean;
  reducedData: boolean;
}>;

export function HomepageHeroClient({
  content,
  fallbackImage,
  mobilePoster,
  mobileVideo,
  poster,
  reducedMotionImage,
  video,
}: HomepageHeroClientProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [preferences, setPreferences] = useState<MotionPreferences>({
    ready: false,
    reducedMotion: false,
    reducedData: false,
  });
  const [activeHeadlineIndex, setActiveHeadlineIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasVideoFrame, setHasVideoFrame] = useState(false);
  const [mediaFailed, setMediaFailed] = useState(false);
  const [playbackBlocked, setPlaybackBlocked] = useState(false);

  const autoPlay = Boolean(
    video &&
      preferences.ready &&
      !preferences.reducedMotion &&
      !preferences.reducedData &&
      !mediaFailed,
  );
  const canRenderVideo = Boolean(
    video &&
      preferences.ready &&
      !preferences.reducedMotion &&
      !mediaFailed,
  );
  const visibleFallback = preferences.reducedMotion
    ? reducedMotionImage ?? poster ?? fallbackImage
    : poster ?? fallbackImage;
  const activeHeadline =
    content.headlineStates[activeHeadlineIndex] ?? content.headlineStates[0];

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const reducedDataQuery = window.matchMedia(
      "(prefers-reduced-data: reduce)",
    );

    const updatePreferences = () => {
      const reducedMotion = reducedMotionQuery.matches;
      setPreferences({
        ready: true,
        reducedMotion,
        reducedData: reducedDataQuery.matches || hasSaveDataPreference(),
      });
      if (reducedMotion) {
        setActiveHeadlineIndex(0);
      }
    };

    updatePreferences();
    reducedMotionQuery.addEventListener("change", updatePreferences);
    reducedDataQuery.addEventListener("change", updatePreferences);

    return () => {
      reducedMotionQuery.removeEventListener("change", updatePreferences);
      reducedDataQuery.removeEventListener("change", updatePreferences);
    };
  }, []);

  useEffect(() => {
    if (!autoPlay) {
      return;
    }

    const playRequest = videoRef.current?.play();
    playRequest?.catch(() => {
      setPlaybackBlocked(true);
    });
  }, [autoPlay]);

  const syncHeadline = useCallback(
    (element: HTMLVideoElement) => {
      if (preferences.reducedMotion || content.headlineStates.length === 0) {
        return;
      }

      setActiveHeadlineIndex(
        getHeadlineIndex(element.currentTime, element.duration, content),
      );
    },
    [content, preferences.reducedMotion],
  );

  const handlePlaybackToggle = () => {
    const element = videoRef.current;
    if (!element) {
      return;
    }

    if (element.paused) {
      element.play().catch(() => {
        setPlaybackBlocked(true);
      });
      return;
    }

    element.pause();
  };

  const handlePlaybackFailure = () => {
    setMediaFailed(true);
    setIsPlaying(false);
    setHasVideoFrame(false);
    setActiveHeadlineIndex(0);
  };

  return (
    <section
      aria-labelledby="homepage-hero-title"
      className={styles.hero}
      data-placeholder-media={Boolean(
        visibleFallback?.isPlaceholder && !hasVideoFrame,
      )}
      data-testid="homepage-hero"
    >
      <div aria-hidden="true" className={styles.media}>
        {visibleFallback ? (
          <picture className={styles.poster}>
            {mobilePoster ? (
              <source
                media="(max-width: 47.999rem)"
                srcSet={mobilePoster.src}
              />
            ) : null}
            <Image
              alt=""
              className={styles.posterImage}
              fill
              fetchPriority={video ? "auto" : "high"}
              sizes="100vw"
              src={visibleFallback.src}
            />
          </picture>
        ) : null}
        {canRenderVideo && video ? (
          <video
            aria-hidden="true"
            autoPlay={autoPlay}
            className={styles.video}
            data-visible={hasVideoFrame}
            loop
            muted
            onEnded={() => setActiveHeadlineIndex(0)}
            onError={handlePlaybackFailure}
            onLoadedMetadata={(event) => syncHeadline(event.currentTarget)}
            onPause={() => setIsPlaying(false)}
            onPlaying={() => {
              setIsPlaying(true);
              setHasVideoFrame(true);
              setPlaybackBlocked(false);
            }}
            onSeeking={(event) => syncHeadline(event.currentTarget)}
            onStalled={() => setIsPlaying(false)}
            onTimeUpdate={(event) => syncHeadline(event.currentTarget)}
            onWaiting={() => setIsPlaying(false)}
            playsInline
            poster={poster?.src}
            preload="none"
            ref={videoRef}
            tabIndex={-1}
          >
            {mobileVideo ? (
              <source
                media="(max-width: 47.999rem)"
                src={mobileVideo.src}
                type={mobileVideo.mimeType}
              />
            ) : null}
            <source src={video.src} type={video.mimeType} />
          </video>
        ) : null}
        <div className={styles.overlay} />
      </div>

      <div className={styles.content}>
        <div className={styles.copy}>
          {activeHeadline ? (
            <h1
              className={styles.headline}
              id="homepage-hero-title"
              key={activeHeadline.id}
              style={{
                animationDuration: `${content.timing.transitionDurationMilliseconds}ms`,
              }}
            >
              {activeHeadline.text}
            </h1>
          ) : null}
          <p className={styles.supportingCopy}>{content.supportingCopy}</p>
          <div className={styles.actions}>
            <Link className={styles.primaryAction} href={content.primaryAction.href}>
              {content.primaryAction.label}
            </Link>
            <Link
              className={styles.secondaryAction}
              href={content.secondaryAction.href}
            >
              {content.secondaryAction.label}
              <svg
                aria-hidden="true"
                className={styles.secondaryActionIcon}
                viewBox="0 0 16 16"
              >
                <path d="M2 8h11m-4-4 4 4-4 4" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {!hasVideoFrame && visibleFallback?.isPlaceholder ? (
        <p className={styles.mediaNotice}>
          {visibleFallback.alt ?? "Temporary hero media placeholder"}
        </p>
      ) : null}

      {canRenderVideo && video ? (
        <button
          aria-label={getMotionControlLabel(isPlaying, playbackBlocked)}
          className={styles.motionControl}
          onClick={handlePlaybackToggle}
          type="button"
        >
          <span aria-hidden="true" className={styles.motionIcon}>
            <svg viewBox="0 0 16 16">
              {isPlaying ? (
                <path d="M5 3v10m6-10v10" />
              ) : (
                <path d="m5 3 8 5-8 5z" />
              )}
            </svg>
          </span>
          {getMotionControlLabel(isPlaying, playbackBlocked)}
        </button>
      ) : null}
    </section>
  );
}

function getMotionControlLabel(isPlaying: boolean, playbackBlocked: boolean) {
  if (isPlaying) {
    return "Pause background video";
  }

  return playbackBlocked ? "Try background video again" : "Play background video";
}

function getHeadlineIndex(
  currentTime: number,
  mediaDuration: number,
  content: HomepageHero,
): number {
  const totalTimeline = content.timing.headlineDistributionSeconds.reduce(
    (total, seconds) => total + seconds,
    0,
  );
  const duration =
    Number.isFinite(mediaDuration) && mediaDuration > 0
      ? mediaDuration
      : content.loopDurationSeconds;
  const wrappedTime = ((currentTime % duration) + duration) % duration;
  const normalizedTime = (wrappedTime / duration) * totalTimeline;

  let segmentEnd = 0;
  for (
    let index = 0;
    index < content.timing.headlineDistributionSeconds.length;
    index += 1
  ) {
    segmentEnd += content.timing.headlineDistributionSeconds[index];
    if (normalizedTime < segmentEnd) {
      return Math.min(index, content.headlineStates.length - 1);
    }
  }

  return Math.max(0, content.headlineStates.length - 1);
}

function hasSaveDataPreference(): boolean {
  if (!("connection" in navigator)) {
    return false;
  }

  const connection: unknown = navigator.connection;
  return (
    typeof connection === "object" &&
    connection !== null &&
    "saveData" in connection &&
    connection.saveData === true
  );
}
