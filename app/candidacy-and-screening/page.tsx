import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Breadcrumbs from "@/components/Breadcrumbs";
import { BookCta, ContactActions } from "@/components/Cta";
import { EpitheliumMap, OctSection, TopographyDiagram } from "@/components/Diagrams";
import { buildMetadata } from "@/lib/seo";
import { HOSPITAL, ROUTES, SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Who Is a Candidate for MS-39 Guided Femto LASIK? Candidacy & Screening",
  description:
    "Learn who may be suitable for MS-39 Guided Femto LASIK, who may not, and which clinical tests and MS-39 scans evaluate corneal suitability.",
  path: "/candidacy-and-screening/",
});

const ideal = [
  "Are 18 years or older.",
  "Have had a stable glasses prescription for at least 12 months.",
  "Have myopia, hyperopia or astigmatism within treatable limits.",
  "Have sufficient corneal thickness and a regular corneal shape.",
  "Have healthy eyes with no underlying condition that could affect surgery.",
  "Have realistic expectations about the results.",
];

const notSuitable = [
  ["Keratoconus", "A condition that causes the cornea to become thin and irregular."],
  ["Thin or Irregular Corneas", "Insufficient corneal thickness or structural irregularities can increase surgical risks."],
  ["Severe Dry Eye", "An unstable tear film can affect healing and visual quality."],
  ["Glaucoma or Cataracts", "These conditions require careful evaluation before considering laser surgery."],
  ["Active Eye Infection", "Surgery must be postponed until the infection has cleared."],
  ["Uncontrolled Diabetes or Autoimmune Conditions", "These can affect healing and recovery."],
  ["Pregnancy or Breastfeeding", "Hormonal changes can affect your prescription. Surgery is generally postponed until your vision stabilises."],
];

const tests = [
  ["Consultation and Medical History", "Your ophthalmologist reviews your medical history, previous eye conditions, medications and current glasses prescription."],
  ["Refraction and Visual Acuity", "These tests measure your eyesight and identify the degree of myopia, hyperopia or astigmatism. Cycloplegic refraction may also be performed when needed."],
  ["Slit-Lamp Examination", "Your doctor examines the front structures of your eyes, including the cornea, iris and lens."],
  ["Retinal Examination", "The back of your eyes is examined to identify retinal conditions that may affect surgical suitability."],
  ["Dry Eye and Tear Film Assessment", "Your tear film is evaluated for dryness and instability. This helps identify problems that may affect recovery."],
  ["Pupil Size and Intraocular Pressure", "Your pupil measurements and eye pressure are checked as part of the overall assessment."],
  ["Advanced Corneal Imaging", "Specialised diagnostic equipment helps assess your corneal thickness, shape, elevation and structural characteristics."],
];

const scans = [
  ["Corneal Thickness (Pachymetry)", "Measures the thickness of your cornea at different points.", "thick"],
  ["Anterior and Posterior Elevation", "Examines the front and back surfaces of your cornea.", "elev"],
  ["Corneal Shape and Regularity", "Identifies structural irregularities and suspicious patterns.", "shape"],
  ["Early Signs of Corneal Ectasia", "Helps detect signs of possible corneal weakness.", "ectasia"],
  ["Epithelial Mapping", "Examines the thickness of the corneal surface layer.", "epi"],
];

const alternatives = [
  ["PRK", "A surface laser procedure that does not involve creating a corneal flap."],
  ["SMILE", "A laser procedure that removes a small piece of corneal tissue through a small incision."],
  ["ICL", "An implantable contact lens placed inside the eye."],
  ["Glasses or Contact Lenses", "Non-surgical options for managing your eyesight."],
];

export default function CandidacyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: "Who Is a Candidate for MS-39 Guided Femto LASIK?",
    url: `${SITE_URL}/candidacy-and-screening/`,
    about: "MS-39 Guided Femto LASIK Candidacy and Pre-Operative Screening",
    publisher: { "@type": "Hospital", name: HOSPITAL },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="page-head" aria-labelledby="h1">
        <div className="wrap">
          <Breadcrumbs items={[{ name: "Candidacy & Screening", path: "/candidacy-and-screening/" }]} />
          <div className="page-head-grid">
            <div>
              <p className="eyebrow">Candidacy &amp; screening</p>
              <h1 id="h1" className="display-lg">Who Is a Candidate for MS-39 Guided Femto&nbsp;LASIK?</h1>
              <p className="lede">
                Getting rid of glasses starts with a thorough eye examination. Your prescription alone cannot determine your suitability for laser surgery. Your corneal thickness, shape and overall eye health matter too.
              </p>
            </div>
            <div className="page-head-visual" aria-hidden="true"><TopographyDiagram /></div>
          </div>
        </div>
      </section>

      <section className="sec sec-paper" aria-labelledby="ideal-h2">
        <div className="wrap two-col">
          <Reveal>
            <h2 id="ideal-h2" className="display-md">Ideal Candidates for MS-39 Guided Femto LASIK</h2>
            <p className="lede">You may qualify for MS-39 Guided Femto LASIK if you:</p>
          </Reveal>
          <div>
            <Reveal as="ul" className="ticks">
              {ideal.map((t) => <li key={t}>{t}</li>)}
            </Reveal>
            <Reveal className="callout callout-strong" delay={100}>
              <p>However, meeting these conditions does not guarantee eligibility. Your screening results determine whether you can safely undergo surgery.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="sec sec-cool" aria-labelledby="not-h2">
        <div className="wrap two-col">
          <Reveal>
            <h2 id="not-h2" className="display-md">Who May Not Be Suitable for MS-39 Guided Femto LASIK?</h2>
            <p className="lede">Certain eye conditions can increase the risks of laser surgery. Some patients may need treatment or further assessment before proceeding.</p>
            <p className="lede">You may not be suitable for MS-39 Guided Femto LASIK if you have:</p>
          </Reveal>
          <div>
            <Reveal as="dl" className="def-list">
              {notSuitable.map(([t, d]) => (
                <div key={t}><dt>{t}</dt><dd>{d}</dd></div>
              ))}
            </Reveal>
            <Reveal className="callout" delay={100}>
              <p>Having one of these conditions does not automatically rule out every glasses removal procedure. Your ophthalmologist will assess your individual condition and discuss suitable options.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="tests" className="sec sec-paper" aria-labelledby="tests-h2">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="eyebrow">Why a complete eye assessment matters</p>
            <h2 id="tests-h2" className="display-lg">What Tests Are Done Before MS-39 Guided Femto LASIK?</h2>
            <p className="lede">A long list of clinical tests and diagnostic scans helps our ophthalmologists assess your eyesight, corneal structure and overall eye health.</p>
            <p className="lede">The screening process may include:</p>
          </Reveal>
          <ol className="tests">
            {tests.map(([t, d], i) => (
              <Reveal as="li" key={t}>
                <span className="t-num">{String(i + 1).padStart(2, "0")}</span>
                <div><h3>{t}</h3><p>{d}</p></div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec sec-dark scans" aria-labelledby="scan-h2">
        <div className="wrap scans-grid">
          <Reveal>
            <p className="eyebrow eyebrow-light">Advanced corneal imaging</p>
            <h2 id="scan-h2" className="display-lg">What Does the MS-39 Scan Check During Screening?</h2>
            <p className="lede lede-light">A healthy cornea is essential for successful laser surgery. The MS-39 provides detailed corneal imaging to help your surgeon assess its structure.</p>
            <div className="scan-visuals" aria-hidden="true">
              <div className="mini"><OctSection /></div>
              <div className="mini mini-round"><EpitheliumMap /></div>
            </div>
            <p className="fine fine-light">Illustrative diagrams — not patient data.</p>
          </Reveal>
          <div>
            <p className="list-lead">The examination helps evaluate:</p>
            <ul className="scan-list">
              {scans.map(([t, d]) => (
                <Reveal as="li" key={t}><b>{t}</b><span>{d}</span></Reveal>
              ))}
            </ul>
            <Reveal className="scan-note">
              <p>Your surgeon also considers the estimated residual stromal bed. This helps assess how much corneal tissue will remain after laser treatment.</p>
              <p>These findings are considered alongside your other examination results before surgery is recommended.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="sec sec-clinical" aria-labelledby="alt-h2">
        <div className="wrap two-col">
          <Reveal>
            <h2 id="alt-h2" className="display-md">What If You Don&rsquo;t Qualify for MS-39 Guided Femto LASIK?</h2>
            <p className="lede">Not qualifying for MS-39 Guided Femto LASIK does not mean you have to give up on getting rid of glasses. Other procedures may be suitable depending on your prescription and eye condition.</p>
            <p className="lede">Your ophthalmologist may discuss options such as:</p>
          </Reveal>
          <div>
            <Reveal as="dl" className="def-list">
              {alternatives.map(([t, d]) => (<div key={t}><dt>{t}</dt><dd>{d}</dd></div>))}
            </Reveal>
            <Reveal className="callout" delay={100}>
              <p>If dry eye or another temporary condition affects your eligibility, your doctor may recommend treatment and reassessment.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="sec final-cta" aria-labelledby="c-h2">
        <div className="wrap narrow center">
          <Reveal>
            <h2 id="c-h2" className="display-md">Understand your eyes before you decide on surgery.</h2>
            <p className="lede">Book an eye assessment to find out whether MS-39 Guided Femto LASIK is suitable for you.</p>
            <div className="btn-row center"><BookCta>Book Your Eye Assessment</BookCta></div>
            <ContactActions />
            <p className="fine">Related: <Link className="text-link" href={ROUTES.cost}>Cost &amp; Financing</Link> · <Link className="text-link" href={ROUTES.pillar}>MS-39 Technology</Link> · <Link className="text-link" href={ROUTES.locations}>Locations</Link></p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
