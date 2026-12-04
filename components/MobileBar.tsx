"use client";

import { Phone, WhatsApp } from "./Icons";
import { PRIMARY_PHONE, telHref, whatsappHref, WHATSAPP_DEFAULT_TEXT } from "@/lib/site";

/** Mobile-only persistent conversion bar. */
export default function MobileBar() {
  return (
    <div className="mobile-bar" role="region" aria-label="Quick contact">
      <a className="btn btn-primary" href={whatsappHref(WHATSAPP_DEFAULT_TEXT)} target="_blank" rel="noopener noreferrer">
        Book Assessment
      </a>
      <a className="mb-icon" href={telHref(PRIMARY_PHONE)} aria-label={`Call ${PRIMARY_PHONE}`}>
        <Phone />
      </a>
      <a className="mb-icon" href={whatsappHref(WHATSAPP_DEFAULT_TEXT)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp the hospital">
        <WhatsApp />
      </a>
    </div>
  );
}
