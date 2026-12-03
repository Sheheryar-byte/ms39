import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Breadcrumbs from "@/components/Breadcrumbs";
import { BookCta, ContactActions } from "@/components/Cta";
import { Check } from "@/components/Icons";
import { buildMetadata } from "@/lib/seo";
import { HOSPITAL, ROUTES, SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Cost and Financing for MS-39 Guided Femto LASIK",
  description:
    "Understand what affects the cost of MS-39 Guided Femto LASIK, indicative prices around the world including Pakistan, and how a personalised quote is determined.",
  path: "/cost-and-financing/",
});

const factors = [
  ["Prescription", "The type and complexity of your vision correction needs."],
  ["Pre-operative Screening", "MS-39 corneal imaging and other diagnostic tests."],
  ["Technology and Surgeon Expertise", "The technology used and your surgeon\u2019s experience."],
  ["Follow-up Care", "Post-operative examinations and monitoring."],
];

const worldPrices = [
  {
    country: "Pakistan",
    pkg: "MS-39 / Topography-Guided Femto LASIK",
    perEye: "240,000 PKR to 350,000 PKR",
    bothEyes: "-",
    highlight: true,
  },
  {
    country: "Australia",
    pkg: "All-Inclusive / Custom Femto LASIK",
    perEye: "3500 AUD to 4,250 AUD",
    bothEyes: "7000 AUD to 8500 AUD",
    highlight: false,
  },
  {
    country: "United Kingdom",
    pkg: "MS-39-Guided Femto LASIK",
    perEye: "£2,000 to £3,750",
    bothEyes: "£4,000 to £7,500",
    highlight: false,
  },
  {
    country: "United States",
    pkg: "Custom / Topography-Guided Femto LASIK",
    perEye: "2400 USD to 3500 USD",
    bothEyes: "4800 USD to 7000 USD",
    highlight: false,
  },
];

export default function CostPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: "Cost and Financing for MS-39 Guided Femto LASIK",
    url: `${SITE_URL}/cost-and-financing/`,
    about: "Cost and Financing for MS-39 Guided Femto LASIK at Amanat Eye Hospital",
    publisher: { "@type": "Hospital", name: HOSPITAL },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="page-head page-head-cost" aria-labelledby="h1">
        <div className="wrap">
          <Breadcrumbs items={[{ name: "Cost & Financing", path: "/cost-and-financing/" }]} />
          <div className="cost-hero">
            <div>
              <p className="eyebrow">Cost &amp; financing</p>
              <h1 id="h1" className="display-lg">Cost and Financing for MS-39 Guided Femto&nbsp;LASIK</h1>
            </div>
            <div>
              <p className="lede">
                Getting rid of glasses is an important decision, and understanding the Femto LASIK cost is part of planning your treatment.
              </p>
              <p className="pull">Every patient receives a personalised quote based on their prescription, screening results and treatment requirements.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec-paper" aria-labelledby="f-h2">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2 id="f-h2" className="display-md">What Affects the Cost of Femto LASIK?</h2>
            <p className="lede">Your final MS-39 guided Femto LASIK cost may depend on several factors:</p>
          </Reveal>
          <ol className="factors">
            {factors.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 70}>
                <span className="f-idx" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec sec-cool" aria-labelledby="world-h2">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="eyebrow">International comparison</p>
            <h2 id="world-h2" className="display-lg">Femto LASIK Prices Around the World</h2>
            <p className="lede">
              Femto LASIK prices vary across countries depending on the technology, clinic, surgeon&rsquo;s experience and treatment package. The following table provides an overview of estimated prices across selected international markets, including Pakistan.
            </p>
          </Reveal>
          <div className="table-scroll" role="region" aria-labelledby="world-h2" tabIndex={0}>
            <table className="cmp-table price-table">
              <caption className="sr-only">Estimated Femto LASIK prices across Pakistan, Australia, the United Kingdom and the United States</caption>
              <thead>
                <tr>
                  <th scope="col">Country</th>
                  <th scope="col">Procedure / Package</th>
                  <th scope="col">Per Eye</th>
                  <th scope="col">Both Eyes</th>
                </tr>
              </thead>
              <tbody>
                {worldPrices.map((row) => (
                  <tr key={row.country} className={row.highlight ? "is-hero-row" : ""}>
                    <th scope="row">{row.country}</th>
                    <td data-label="Procedure / Package">{row.pkg}</td>
                    <td data-label="Per Eye">{row.perEye}</td>
                    <td data-label="Both Eyes">{row.bothEyes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="fine">
            <strong>Disclaimer:</strong> All prices are indicative estimates based on third-party market information and are provided for general reference. Actual prices may vary depending on the clinic, technology, surgeon and treatment package.
          </p>
        </div>
      </section>

      <section className="sec final-cta" aria-labelledby="p-h2">
        <div className="wrap narrow center">
          <Reveal>
            <h2 id="p-h2" className="display-md">Understand your eyes before you decide on surgery.</h2>
            <p className="lede">Book an eye assessment to find out whether MS-39 Guided Femto LASIK is suitable for you and receive a personalised quote.</p>
            <div className="btn-row center"><BookCta>Book Your Eye Assessment</BookCta></div>
            <ContactActions />
            <p className="fine"><Check width={14} height={14} /> Related: <Link className="text-link" href={ROUTES.screening}>Candidacy &amp; Screening</Link> · <Link className="text-link" href={ROUTES.pillar}>MS-39 Technology</Link> · <Link className="text-link" href={ROUTES.locations}>Locations</Link></p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
