import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import Reveal from "@/components/Reveal";
import { ArrowRight, Check, Phone, Pin, WhatsApp } from "@/components/Icons";
import { buildMetadata } from "@/lib/seo";
import { getBranch, HOSPITAL, SITE_URL, telHref, WHATSAPP_DEFAULT_TEXT, whatsappHref } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Eye Clinics Using SCHWIND MS-39 Technology Worldwide",
  description:
    "Explore eye clinics using SCHWIND MS-39 diagnostic technology across Pakistan, Australia, the United Kingdom, and the United States, including Amanat Eye Hospital in Rawalpindi and Islamabad.",
  path: "/locations/",
});

type AddressItem = {
  label?: string;
  text: string;
  href?: string;
  contact?: string;
  whatsapp?: string;
};

type Clinic = {
  name: string;
  addresses: AddressItem[];
  note?: string;
  website: string;
  websiteLabel: string;
  featured?: boolean;
};

const rawalpindi = getBranch("rawalpindi");
const islamabad = getBranch("islamabad");

const countries: { id: string; country: string; clinics: Clinic[] }[] = [
  {
    id: "pakistan",
    country: "Pakistan",
    clinics: [
      {
        name: "Amanat Eye Hospital – Dr Aamir Asrar",
        featured: true,
        addresses: [
          {
            label: "Rawalpindi Branch",
            text: "10-D Mayo Road, Civil Lines, Rawalpindi 46000, Pakistan",
            href: "/locations/rawalpindi/",
            contact: rawalpindi?.phones[0],
            whatsapp: rawalpindi?.whatsapp,
          },
          {
            label: "Islamabad Branch",
            text: "2nd Floor, Razia Sharif Plaza, Jinnah Avenue, Blue Area, G-7/3, Islamabad 44000, Pakistan",
            href: "/locations/islamabad/",
            contact: islamabad?.phones[0],
            whatsapp: islamabad?.whatsapp,
          },
        ],
        note: "Both branch pages list MS-39 Guided Femto LASIK as an available service.",
        website: "https://amanathospital.com/",
        websiteLabel: "amanathospital.com",
      },
    ],
  },
  {
    id: "australia",
    country: "Australia",
    clinics: [
      {
        name: "Eagle Eye Surgeons – Dr Erica Darian-Smith",
        addresses: [{ text: "Suite 1, 357–359 Military Road, Mosman NSW 2088, Australia" }],
        website: "https://eagleeyesurgeons.com.au/eye-surgery-diagnostic-tools/",
        websiteLabel: "eagleeyesurgeons.com.au",
      },
      {
        name: "Dr Nick Andrew, Southport, Queensland",
        addresses: [{ text: "Southport, Queensland, Australia" }],
        website: "https://mivision.com.au/2025/09/ultimate-ms39-osiris-surgery-suite/",
        websiteLabel: "mivision.com.au",
      },
    ],
  },
  {
    id: "united-kingdom",
    country: "United Kingdom",
    clinics: [
      {
        name: "Nuffield Health Bristol Hospital – Mr Kieren Darcy",
        addresses: [{ text: "3 Clifton Hill, Clifton, Bristol BS8 1BN, United Kingdom" }],
        website: "https://www.nuffieldhealth.com/consultants/mr-kieren-darcy",
        websiteLabel: "nuffieldhealth.com",
      },
      {
        name: "Eye Clinic London – Mr Samer Hamada",
        addresses: [{ text: "7 Devonshire Street, London W1W 5DY, United Kingdom" }],
        website: "https://www.hansoninstruments.co.uk/blog/2025/one-device-many-possibilities-mr-samer-hamada-shares-why-ms39-central-his-clinical",
        websiteLabel: "hansoninstruments.co.uk",
      },
    ],
  },
  {
    id: "united-states",
    country: "United States",
    clinics: [
      {
        name: "Parkhurst NuVision – Dr Gregory Parkhurst",
        addresses: [{ text: "9725 Datapoint Drive, Suite 106, San Antonio, TX 78229, USA" }],
        website: "https://sanantonio-lasik.com/od-news/tech-update-introducing-the-ms-39-anterior-segment-oct/",
        websiteLabel: "sanantonio-lasik.com",
      },
    ],
  },
];

export default function LocationsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: "Eye Clinics Using SCHWIND MS-39 Technology Worldwide",
    url: `${SITE_URL}/locations/`,
    about: "Global eye clinics utilising SCHWIND MS-39 diagnostic corneal mapping technology",
    publisher: { "@type": "Hospital", name: HOSPITAL },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="page-head" aria-labelledby="h1">
        <div className="wrap">
          <Breadcrumbs items={[{ name: "Locations", path: "/locations/" }]} />
          <p className="eyebrow">Global &amp; local locations</p>
          <h1 id="h1" className="display-lg">Eye Clinics Using SCHWIND MS-39 Technology Worldwide</h1>
          <p className="lede">
            Reference centres and clinics using SCHWIND MS-39 corneal diagnostic imaging across Pakistan, Australia, the United Kingdom, and the United States.
          </p>
          <nav className="city-tabs country-tabs" aria-label="Jump to country">
            {countries.map((c) => (
              <a key={c.id} href={`#${c.id}`}>
                {c.country}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="sec sec-paper" aria-label="Clinics by country">
        <div className="wrap country-groups">
          {countries.map((group, idx) => (
            <div key={group.id} id={group.id} className="country-group">
              <Reveal className="country-aside">
                <div className="country-sticky">
                  <span className="country-idx" aria-hidden="true">{String(idx + 1).padStart(2, "0")}</span>
                  <h2 className="display-md">{group.country}</h2>
                </div>
              </Reveal>
              <div className="clinic-cards">
                {group.clinics.map((clinic) => (
                  <Reveal as="article" key={clinic.name} className={`clinic-card ${clinic.featured ? "is-featured" : ""}`}>
                    <div className="clinic-head">
                      <h3>{clinic.name}</h3>
                      {clinic.featured && (
                        <span className="badge badge-on">
                          <Check width={14} height={14} /> MS-39 in Pakistan
                        </span>
                      )}
                    </div>

                    <ul className="clinic-addresses">
                      {clinic.addresses.map((addr) => (
                        <li key={addr.text}>
                          <Pin width={18} height={18} />
                          <div>
                            {addr.label && (
                              <strong className="clinic-branch-label">
                                {addr.href ? <Link href={addr.href}>{addr.label}</Link> : addr.label}
                              </strong>
                            )}
                            <span>{addr.text}</span>
                            {(addr.contact || addr.whatsapp) && (
                              <span className="clinic-branch-meta">
                                {addr.contact && (
                                  <span className="clinic-contact-item">
                                    <Phone width={15} height={15} />
                                    <span>
                                      Contact: <a href={telHref(addr.contact)}>{addr.contact}</a>
                                    </span>
                                  </span>
                                )}
                                {addr.whatsapp && (
                                  <span className="clinic-contact-item">
                                    <WhatsApp width={15} height={15} />
                                    <span>
                                      WhatsApp:{" "}
                                      <a
                                        href={whatsappHref(WHATSAPP_DEFAULT_TEXT, addr.whatsapp)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                      >
                                        {addr.whatsapp}
                                      </a>
                                    </span>
                                  </span>
                                )}
                              </span>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>

                    {clinic.note && <p className="clinic-note">{clinic.note}</p>}

                    <div className="clinic-foot">
                      <a
                        className="story-link clinic-web-link"
                        href={clinic.website}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>{clinic.featured ? `Websites: ${clinic.websiteLabel}` : `Website: ${clinic.websiteLabel}`}</span>
                        <ArrowRight width={14} height={14} />
                      </a>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

    </>
  );
}
