"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ROUTES } from "@/lib/site";

const STEPS = [
  {
    title: "Initial Eye Assessment",
    body: "Your prescription, vision and overall eye health are evaluated.",
    link: { href: `${ROUTES.screening}#tests`, label: "Read more about the screening tests" },
  },
  {
    title: "Advanced Corneal Scans",
    body: "MS-39 and other diagnostic technologies examine your cornea and its structure to create a 3D scan.",
  },
  {
    title: "Surgical Planning",
    body: "Your surgeon reviews your results and determines whether Femto LASIK is suitable.",
  },
  {
    title: "Femto LASIK Procedure",
    body: "The Femtosecond laser creates a corneal flap, followed by excimer laser treatment to reshape the cornea.",
  },
  {
    title: "Post-Surgery Assessment",
    body: "Your recovery and visual progress are monitored through follow-up appointments.",
  },
];

export default function JourneyTimeline() {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const items = Array.from(list.children) as HTMLElement[];
      const vh = window.innerHeight;
      const line = vh * 0.55;
      let a = 0;
      items.forEach((it, i) => {
        if (it.getBoundingClientRect().top < line) a = i;
      });
      setActive(a);
      const r = list.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (line - r.top) / r.height));
      setProgress(p);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="journey">
      <div className="journey-aside">
        <div className="journey-sticky">
          <p className="eyebrow">Step {active + 1} of 5</p>
          <p className="journey-now" aria-hidden="true">
            {String(active + 1).padStart(2, "0")}
          </p>
          <p className="journey-now-title" aria-hidden="true">{STEPS[active].title}</p>
        </div>
      </div>
      <ol className="journey-list" ref={listRef} style={{ ["--p" as string]: progress }}>
        {STEPS.map((s, i) => (
          <li key={s.title} className={i <= active ? "is-reached" : ""} aria-current={i === active ? "step" : undefined}>
            <span className="j-node" aria-hidden="true" />
            <span className="j-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            {s.link && (
              <Link className="text-link" href={s.link.href}>
                {s.link.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
