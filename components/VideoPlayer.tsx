"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  /** base name in /public/media, e.g. "hero" -> hero.mp4, hero-mobile.mp4, hero-poster.jpg */
  name: "hero" | "mapping" | "femto" | "excimer";
  label: string;
  priority?: boolean;
  className?: string;
};

export default function VideoPlayer({ name, label, priority, className = "" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const visibleRef = useRef(Boolean(priority));
  const [src, setSrc] = useState<string | undefined>();
  const [ready, setReady] = useState(false);

  const resolveUrl = () => {
    const small = window.matchMedia("(max-width: 760px)").matches;
    return `/media/${name}${small ? "-mobile" : ""}.mp4`;
  };

  useEffect(() => {
    const url = resolveUrl();
    if (priority) {
      setSrc(url);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const near = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSrc(url);
          near.disconnect();
        }
      },
      { rootMargin: "900px 0px" }
    );
    near.observe(el);

    return () => near.disconnect();
  }, [name, priority]);

  // Play cleanly on loop when visible in viewport; pause off-screen
  useEffect(() => {
    const el = ref.current;
    if (!el || !src) return;
    if (el.readyState >= 2) setReady(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        const v = ref.current;
        if (!v) return;
        visibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          v.muted = true;
          v.loop = true;
          v.play().catch(() => undefined);
        } else {
          v.pause();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [src]);

  return (
    <div className={`vp ${className}`}>
      <img
        className="vp-poster"
        src={`/media/${name}-poster.jpg`}
        srcSet={`/media/${name}-poster-mobile.jpg 720w, /media/${name}-poster.jpg 1600w`}
        sizes="100vw"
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
        autoPlay
        muted
        loop
        playsInline
        preload={priority ? "auto" : "metadata"}
        aria-label={label}
        tabIndex={-1}
        disablePictureInPicture
        onLoadedData={(e) => {
          setReady(true);
          if (visibleRef.current) e.currentTarget.play().catch(() => undefined);
        }}
        onCanPlay={(e) => {
          if (visibleRef.current) e.currentTarget.play().catch(() => undefined);
        }}
        onEnded={(e) => {
          const v = e.currentTarget;
          v.currentTime = 0;
          v.play().catch(() => undefined);
        }}
      />
    </div>
  );
}
