import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ContactActions } from "@/components/Cta";
import { Check, Info, Phone, Pin } from "@/components/Icons";
import { buildMetadata } from "@/lib/seo";
import { HOSPITAL, MS39_BRANCHES, PRIMARY_PHONE, telHref } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Book an MS-39 Guided Femto LASIK Eye Assessment",
  description:
    "Book an MS-39 Guided Femto LASIK consultation at Amanat Eye Hospital, Rawalpindi or Islamabad. Call or WhatsApp directly to schedule your eye assessment.",
  path: "/book-consultation/",
});

export default function BookPage() {
  return (
    <section className="page-head book" aria-labelledby="h1">
      <div className="wrap">
        <Breadcrumbs items={[{ name: "Book Consultation", path: "/book-consultation/" }]} />
        <div className="book-grid">
          <div className="book-intro">
            <p className="eyebrow">Book consultation</p>
            <h1 id="h1" className="display-lg">Book Your Eye Assessment</h1>
            <p className="lede">
              Find out whether MS-39 Guided Femto LASIK is suitable for your eyes. Your assessment includes a detailed examination before any treatment is recommended.
            </p>
            <p className="notice notice-info">
              <Info width={20} height={20} />
              <span>
                MS-39 Guided Femto LASIK is currently available only at our{" "}
                {MS39_BRANCHES.map((b) => b.city).join(" and ")} branches. For Lahore or Peshawar, please see{" "}
                <Link className="text-link" href="/locations/lahore/">Lahore</Link> and{" "}
                <Link className="text-link" href="/locations/peshawar/">Peshawar</Link> branch details.
              </span>
            </p>
            <div className="prefer">
              <h2 className="mini-h">Schedule by phone or WhatsApp</h2>
              <p>Call or WhatsApp {HOSPITAL} on <a className="text-link" href={telHref(PRIMARY_PHONE)}>{PRIMARY_PHONE}</a> to arrange your consultation.</p>
              <ContactActions phone={PRIMARY_PHONE} />
            </div>
          </div>
          <div className="book-card">
            <h2 className="mini-h">MS-39 Assessment Centres</h2>
            <p className="fine">Contact our Rawalpindi or Islamabad branch directly to book your pre-operative MS-39 eye assessment.</p>
            <ul className="book-branches">
              {MS39_BRANCHES.map((b) => (
                <li key={b.slug}>
                  <div className="book-branch-head">
                    <h3><Link href={`/locations/${b.slug}/`}>{b.city}</Link></h3>
                    <span className="badge badge-on"><Check width={14} height={14} /> MS-39 available</span>
                  </div>
                  <p className="loc-line"><Pin width={18} height={18} /><span>{b.address}</span></p>
                  <p className="loc-line">
                    <Phone width={18} height={18} />
                    <span>
                      {b.phones.map((p, i) => (
                        <span key={p}>{i > 0 && " | "}<a href={telHref(p)}>{p}</a></span>
                      ))}
                    </span>
                  </p>
                  <div className="book-branch-links">
                    <Link className="text-link" href={`/locations/${b.slug}/`}>Branch details &amp; map</Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
