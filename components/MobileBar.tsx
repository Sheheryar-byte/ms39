"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, WhatsApp } from "./Icons";
import { PRIMARY_PHONE, ROUTES, telHref, whatsappHref, WHATSAPP_DEFAULT_TEXT } from "@/lib/site";

/** Mobile-only persistent conversion bar. */
export default function MobileBar() {
  const pathname = usePathname() || "";
  if (pathname.startsWith(ROUTES.book)) return null;
  return (
    <div className="mobile-bar" role="region" aria-label="Quick contact">
      <Link href={ROUTES.book} className="btn btn-primary">
        Book Assessment
      </Link>
      <a className="mb-icon" href={telHref(PRIMARY_PHONE)} aria-label={`Call ${PRIMARY_PHONE}`}>
        <Phone />
      </a>
      <a className="mb-icon" href={whatsappHref(WHATSAPP_DEFAULT_TEXT)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp the hospital">
        <WhatsApp />
      </a>
    </div>
  );
}
