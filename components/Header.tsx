"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Cross, Phone } from "./Icons";
import { NAV, PRIMARY_PHONE, ROUTES, telHref } from "@/lib/site";

export default function Header() {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const overHero = pathname === "/";

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const dark = overHero && !scrolled && !open;
  const isActive = (n: { href: string; match?: string }) => {
    const target = n.match ?? n.href;
    return target === "/" ? pathname === "/" : pathname.startsWith(target);
  };

  return (
    <>
      <header className={`site-header ${dark ? "is-dark" : "is-light"} ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <div className="wrap header-row">
          <Link href={ROUTES.pillar} className="brand" aria-label="MS39">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="16" cy="16" r="13" />
                <circle cx="16" cy="16" r="8" opacity=".6" />
                <circle cx="16" cy="16" r="3.2" fill="currentColor" stroke="none" />
              </svg>
            </span>
            <span className="brand-text">
              <strong>MS39</strong>
            </span>
          </Link>

          <nav aria-label="Primary" className="nav-desktop">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} aria-current={isActive(n) ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <a className="header-phone" href={telHref(PRIMARY_PHONE)} aria-label={`Call ${PRIMARY_PHONE}`}>
              <Phone width={18} height={18} />
            </a>
            <Link href={ROUTES.book} className="btn btn-primary btn-sm header-cta" aria-current={pathname.startsWith(ROUTES.book) ? "page" : undefined}>
              Book Consultation
            </Link>
            <button
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <Cross /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-nav" className={`mobile-nav ${open ? "open" : ""}`} hidden={!open}>
        <nav aria-label="Mobile primary">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={isActive(n) ? "page" : undefined} onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
          <Link href={ROUTES.book} className="btn btn-primary btn-block" onClick={() => setOpen(false)}>
            Book Consultation
          </Link>
        </nav>
        <p className="mobile-nav-note">
          MS-39 Guided Femto LASIK is available at our Rawalpindi and Islamabad branches.
        </p>
      </div>
    </>
  );
}
