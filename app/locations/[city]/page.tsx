import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import Reveal from "@/components/Reveal";
import { BookCta, ButtonLink } from "@/components/Cta";
import { Check, Phone, Pin, WhatsApp, Info } from "@/components/Icons";
import { buildMetadata } from "@/lib/seo";
import { BRANCHES, getBranch, HOSPITAL, MS39_BRANCHES, ROUTES, SITE_URL, telHref, whatsappHref } from "@/lib/site";

export function generateStaticParams() {
  return BRANCHES.map((b) => ({ city: b.slug }));
}

export function generateMetadata({ params }: { params: { city: string } }): Metadata {
  const b = getBranch(params.city);
  if (!b) return {};
  return buildMetadata({
    title: b.ms39
      ? `${HOSPITAL} ${b.city} — MS-39 Guided Femto LASIK`
      : `${HOSPITAL} ${b.city} — Branch Details`,
    description: b.ms39
      ? `Visit ${HOSPITAL} in ${b.city} for an MS-39 Guided Femto LASIK eye assessment. Address, phone numbers and directions.`
      : `${HOSPITAL} ${b.city}: address, phone and directions. MS-39 Guided Femto LASIK is available only at our Rawalpindi and Islamabad branches.`,
    path: `/locations/${b.slug}/`,
  });
}

export default function LocationPage({ params }: { params: { city: string } }) {
  const b = getBranch(params.city);
  if (!b) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Hospital",
    name: `${HOSPITAL} — ${b.city}`,
    url: `${SITE_URL}/locations/${b.slug}/`,
    telephone: b.phones[0],
    address: { "@type": "PostalAddress", streetAddress: b.address, addressLocality: b.city, addressCountry: "PK" },
    medicalSpecialty: "Ophthalmology",
  };
  const mapSrc = `https://www.google.com/maps/embed?origin=mfe&pb=!1m2!2m1!1s${encodeURIComponent(b.mapQuery)}`;
  const dirHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(b.mapQuery)}`;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="page-head" aria-labelledby="h1">
        <div className="wrap">
          <Breadcrumbs items={[{ name: "Locations", path: "/locations/" }, { name: `${b.city} Branch`, path: `/locations/${b.slug}/` }]} />
          <nav className="city-tabs" aria-label="Choose a branch">
            <Link href="/locations/">All Locations</Link>
            {BRANCHES.map((x) => (
              <Link key={x.slug} href={`/locations/${x.slug}/`} aria-current={x.slug === b.slug ? "page" : undefined}>
                {x.city}
              </Link>
            ))}
          </nav>
          <div className="loc-hero">
            <div>
              <p className="eyebrow">{HOSPITAL}</p>
              <h1 id="h1" className="display-lg">{b.city}</h1>
              <span className={b.ms39 ? "badge badge-on" : "badge"}>
                {b.ms39 ? <><Check width={14} height={14} /> MS-39 Guided Femto LASIK available</> : "MS-39 Guided Femto LASIK not offered at this branch"}
              </span>
            </div>
            <div className="loc-card">
              <div className="loc-line"><Pin width={20} height={20} /><address>{b.address}</address></div>
              <p className="loc-line"><Phone width={20} height={20} /><span>
                {b.phones.map((p, i) => (<span key={p}>{i > 0 && " | "}<a href={telHref(p)}>{p}</a></span>))}
              </span></p>
              {b.whatsapp && (
                <p className="loc-line">
                  <WhatsApp width={20} height={20} />
                  <span>
                    WhatsApp:{" "}
                    <a
                      href={whatsappHref(`Hello Amanat Eye Hospital, I would like to book an assessment at the ${b.city} branch.`, b.whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {b.whatsapp}
                    </a>
                  </span>
                </p>
              )}
              <div className="btn-row">
                {b.ms39 ? (
                  <BookCta phone={b.whatsapp}>Book Your Eye Assessment</BookCta>
                ) : (
                  <a className="btn btn-primary" href={telHref(b.phones[0])}><Phone width={18} height={18} /><span>Call this branch</span></a>
                )}
                <a className="btn btn-ghost" href={dirHref} target="_blank" rel="noopener noreferrer"><Pin width={18} height={18} /><span>Get directions</span></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec-paper" aria-labelledby="avail-h2">
        <div className="wrap two-col">
          <Reveal>
            <h2 id="avail-h2" className="display-md">{b.ms39 ? "MS-39 Guided Femto LASIK at this branch" : "MS-39 Guided Femto LASIK availability"}</h2>
          </Reveal>
          <Reveal delay={100}>
            {b.ms39 ? (
              <>
                <p className="lede">Your eye assessment at our {b.city} branch includes detailed 3D corneal imaging. Your surgeon then determines whether MS-39 Guided Femto LASIK is suitable for you.</p>
                <div className="btn-row">
                  <BookCta phone={b.whatsapp}>Book Your Eye Assessment</BookCta>
                  <ButtonLink href={ROUTES.pillar} variant="ghost">About MS-39 Technology</ButtonLink>
                </div>
                <p className="fine">Contact us by call or <a className="text-link" href={whatsappHref(`Hello Amanat Eye Hospital, I would like to book an assessment at the ${b.city} branch.`, b.whatsapp)} target="_blank" rel="noopener noreferrer">WhatsApp</a> to arrange your visit.</p>
              </>
            ) : (
              <>
                <p className="notice notice-info"><Info width={20} height={20} /><span><strong>Important note:</strong> MS-39 Guided Femto LASIK is currently available only at our Rawalpindi and Islamabad branches. Please contact our team to book your assessment at either location.</span></p>
                <div className="btn-row">
                  {MS39_BRANCHES.map((m) => (<ButtonLink key={m.slug} href={`/locations/${m.slug}/`} variant="ghost">{m.city} branch</ButtonLink>))}
                  <BookCta>Book Your Eye Assessment</BookCta>
                </div>
              </>
            )}
          </Reveal>
        </div>
      </section>

      <section className="sec sec-cool map-sec" aria-labelledby="map-h2">
        <div className="wrap">
          <h2 id="map-h2" className="display-md">Directions &amp; map</h2>
          <div className="map-frame">
            <div className="map-fallback" aria-hidden="true">
              <Pin width={24} height={24} />
              <strong>{HOSPITAL} — {b.city}</strong>
              <span>{b.address}</span>
            </div>
            <iframe title={`Map showing ${HOSPITAL} ${b.city}`} src={mapSrc} referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <p className="fine">{b.address}. <a className="text-link" href={dirHref} target="_blank" rel="noopener noreferrer">Open directions in Google Maps</a></p>
        </div>
      </section>

      <section className="sec sec-clinical" aria-labelledby="other-h2">
        <div className="wrap">
          <h2 id="other-h2" className="display-md">Other Amanat Eye Hospital branches</h2>
          <ul className="branch-list">
            {BRANCHES.filter((x) => x.slug !== b.slug).map((x) => (
              <li key={x.slug} className={x.ms39 ? "is-ms39" : ""}>
                <h3><Link href={`/locations/${x.slug}/`}>{x.city}</Link></h3>
                <p>{x.address}</p>
                <span className={x.ms39 ? "badge badge-on" : "badge"}>{x.ms39 ? <><Check width={14} height={14} /> MS-39 available</> : "MS-39 not offered"}</span>
              </li>
            ))}
          </ul>
          <p className="fine">Related: <Link className="text-link" href={ROUTES.screening}>Candidacy &amp; Screening</Link> · <Link className="text-link" href={ROUTES.cost}>Cost &amp; Financing</Link></p>
        </div>
      </section>
    </>
  );
}
