import Link from "next/link";
import { BRANCHES, HOSPITAL, PRIMARY_PHONE, ROUTES, telHref, whatsappHref, WHATSAPP_DEFAULT_TEXT } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <p className="footer-title">{HOSPITAL}</p>
          <p className="footer-lede">Detailed eye assessment before every glasses removal recommendation.</p>
          <div className="footer-contact">
            <a href={telHref(PRIMARY_PHONE)}>Call {PRIMARY_PHONE}</a>
            <a href={whatsappHref(WHATSAPP_DEFAULT_TEXT)} target="_blank" rel="noopener noreferrer">
              WhatsApp the hospital
            </a>
            <Link href={ROUTES.book}>Book an eye assessment</Link>
          </div>
        </div>

        <nav aria-label="Footer" className="footer-col">
          <h2>Explore</h2>
          <ul>
            <li><Link href={ROUTES.pillar}>MS-39 Technology</Link></li>
            <li><Link href={ROUTES.screening}>Candidacy &amp; Screening</Link></li>
            <li><Link href={ROUTES.cost}>Cost &amp; Financing</Link></li>
            <li><Link href={ROUTES.locations}>Locations</Link></li>
            <li><Link href={ROUTES.book}>Book Consultation</Link></li>
          </ul>
        </nav>

        <div className="footer-col footer-branches">
          <h2>Branches</h2>
          <ul>
            {BRANCHES.map((b) => (
              <li key={b.slug}>
                <Link href={`/locations/${b.slug}/`}>
                  {b.city}
                  {b.ms39 && <span className="tag-ms39">MS-39</span>}
                </Link>
                <span className="footer-addr">{b.address}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap footer-legal">
        <p>
          MS-39 Guided Femto LASIK is currently available only at the Rawalpindi and Islamabad branches. Suitability for
          any glasses removal procedure is determined only after a professional ophthalmological assessment. Outcomes and
          recovery vary between individuals.
        </p>
        <p>© {new Date().getFullYear()} {HOSPITAL}. All rights reserved.</p>
      </div>
    </footer>
  );
}
