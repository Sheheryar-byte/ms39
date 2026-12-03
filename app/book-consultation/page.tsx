import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import BookingForm from "@/components/BookingForm";
import { ContactActions } from "@/components/Cta";
import { Info } from "@/components/Icons";
import { buildMetadata } from "@/lib/seo";
import { HOSPITAL, MS39_BRANCHES, PRIMARY_PHONE } from "@/lib/site";
import Link from "next/link";

export const metadata: Metadata = buildMetadata({
  title: "Book an MS-39 Guided Femto LASIK Eye Assessment",
  description:
    "Request an MS-39 Guided Femto LASIK consultation at Amanat Eye Hospital, Rawalpindi or Islamabad. Call, WhatsApp or send an appointment request.",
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
              <h2 className="mini-h">Prefer to talk?</h2>
              <p>Call or WhatsApp {HOSPITAL} to schedule your assessment.</p>
              <ContactActions phone={PRIMARY_PHONE} />
            </div>
          </div>
          <div className="book-card">
            <h2 className="mini-h">Appointment request</h2>
            <p className="fine">Submitting this form sends a request only. An appointment is confirmed when our team contacts you.</p>
            <BookingForm />
          </div>
        </div>
      </div>
    </section>
  );
}
