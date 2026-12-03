import { ButtonLink } from "@/components/Cta";
import { ROUTES } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="page-head">
      <div className="wrap narrow">
        <p className="eyebrow">404</p>
        <h1 className="display-md">This page could not be found.</h1>
        <p className="lede">Try the MS-39 technology overview or book an eye assessment.</p>
        <div className="btn-row">
          <ButtonLink href={ROUTES.pillar}>MS-39 Technology</ButtonLink>
          <ButtonLink href={ROUTES.book} variant="ghost">Book Consultation</ButtonLink>
        </div>
      </div>
    </section>
  );
}
