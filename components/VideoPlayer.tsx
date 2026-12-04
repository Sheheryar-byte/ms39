"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "./Icons";

type Props = {
  /** base name in /public/media, e.g. "hero" -> hero.mp4, hero-mobile.mp4, hero-poster.jpg */
  name: "hero" | "mapping" | "femto" | "excimer";
  label: string;
  priority?: boolean;
  className?: string;
  /** hide or reposition the play/pause control */
  controlsClassName?: string;
};

/** Only one cinematic video plays at a time: the most recently visible wins. */
let activeVideo: HTMLVideoElement | null = null;

export default function VideoPlayer({ name, label, priority, className = "", controlsClassName = "" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | undefined>();
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const userPausedRef = useRef(false);
  userPausedRef.current = userPaused;

  const resolveUrl = () => {
    const small = window.matchMedia("(max-width: 760px)").matches;
    return `/media/${name}${small ? "-mobile" : ""}.mp4`;
  };

  // choose source once, respecting data-saver, reduced motion and viewport
  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const conn = (navigator as unknown as { connection?: { saveData?: boolean } }).connection;
    const isReduced = rm.matches;
    const isSaveData = Boolean(conn?.saveData);
    setReduced(isReduced);
    const onRm = () => setReduced(rm.matches);
    rm.addEventListener("change", onRm);

    if (isSaveData) {
      setUserPaused(true);
    }

    // Do not auto-download video stream when reduced-motion or Data Saver is active; wait for Play click.
    if (isReduced || isSaveData) {
      return () => rm.removeEventListener("change", onRm);
    }

    const url = resolveUrl();
    if (priority) {
      setSrc(url);
      return () => rm.removeEventListener("change", onRm);
    }

    const el = ref.current;
    if (!el) return () => rm.removeEventListener("change", onRm);

    const near = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSrc(url);
          near.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    near.observe(el);

    return () => {
      near.disconnect();
      rm.removeEventListener("change", onRm);
    };
  }, [name, priority]);

  // play when in view, pause otherwise
  useEffect(() => {
    const el = ref.current;
    if (!el || !src) return;
    if (el.readyState >= 2) setReady(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        const v = ref.current;
        if (!v) return;
        const wantPlay = entry.isIntersecting && entry.intersectionRatio >= 0.25 && !reduced && !userPausedRef.current;
        if (wantPlay) {
          if (activeVideo && activeVideo !== v) activeVideo.pause();
          activeVideo = v;
          v.play().catch(() => undefined);
        } else if (!entry.isIntersecting) {
          v.pause();
        }
      },
      { threshold: [0, 0.25, 0.5] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [src, reduced]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      setUserPaused(false);
      if (!src) {
        const url = resolveUrl();
        setSrc(url);
        v.src = url;
      }
      if (activeVideo && activeVideo !== v) activeVideo.pause();
      activeVideo = v;
      v.play().catch(() => undefined);
    } else {
      setUserPaused(true);
      v.pause();
    }
  };

  return (
    <div className={`vp ${className}`}>
      <img
        className="vp-poster"
        src={`/media/${name}-poster.jpg`}
        srcSet={`/media/${name}-poster-mobile.jpg 720w, /media/${name}-poster.jpg 1600w`}
        sizes="(max-width: 760px) 100vw, 100vw"
        alt=""
        width={1600}
        height={900}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        {...(priority ? { fetchPriority: "high" as const } : {})}
      />
      <video
        ref={ref}
        className={`vp-video ${ready ? "is-ready" : ""}`}
        src={src}
        muted
        loop
        playsInline
        preload={priority ? "auto" : "metadata"}
        aria-label={label}
        tabIndex={-1}
        disablePictureInPicture
        onLoadedData={() => setReady(true)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className={`vp-toggle ${controlsClassName}`}
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? `Pause animation: ${label}` : `Play animation: ${label}`}
      >
        {playing ? <Pause width={16} height={16} /> : <Play width={16} height={16} />}
      </button>
    </div>
  );
}
