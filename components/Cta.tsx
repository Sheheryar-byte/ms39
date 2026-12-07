import Link from "next/link";
import { ArrowRight, Phone, WhatsApp } from "./Icons";
import { PRIMARY_PHONE, telHref, whatsappHref, WHATSAPP_DEFAULT_TEXT } from "@/lib/site";

type Variant = "primary" | "ghost" | "light" | "dark-ghost";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = true,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Link href={href} className={`btn btn-${variant} ${className}`}>
      <span>{children}</span>
      {arrow && <ArrowRight width={18} height={18} />}
    </Link>
  );
}

export function ContactActions({ dark = false, phone = PRIMARY_PHONE }: { dark?: boolean; phone?: string }) {
  return (
    <div className="contact-actions">
      <a className={`btn ${dark ? "btn-dark-ghost" : "btn-ghost"}`} href={telHref(phone)}>
        <Phone width={18} height={18} />
        <span>Call {phone}</span>
      </a>
      <a
        className={`btn ${dark ? "btn-dark-ghost" : "btn-ghost"}`}
        href={whatsappHref(WHATSAPP_DEFAULT_TEXT)}
        target="_blank"
        rel="noopener noreferrer"
      >
        <WhatsApp width={18} height={18} />
        <span>WhatsApp us</span>
      </a>
    </div>
  );
}

export const BookCta = ({
  children = "Book Your Eye Assessment",
  variant = "primary" as Variant,
  phone,
}: {
  children?: React.ReactNode;
  variant?: Variant;
  phone?: string;
}) => (
  <a className={`btn btn-${variant}`} href={whatsappHref(WHATSAPP_DEFAULT_TEXT, phone)} target="_blank" rel="noopener noreferrer">
    <span>{children}</span>
    <ArrowRight width={18} height={18} />
  </a>
);
