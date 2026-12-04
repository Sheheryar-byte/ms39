import Link from "next/link";
import type { Metadata } from "next";
import VideoPlayer from "@/components/VideoPlayer";
import Reveal from "@/components/Reveal";
import JourneyTimeline from "@/components/JourneyTimeline";
import { BookCta, ButtonLink, ContactActions } from "@/components/Cta";
import { EpitheliumMap, OctSection, ScanRings, TopographyDiagram } from "@/components/Diagrams";
import { ArrowDown, Check, Pin, Play } from "@/components/Icons";
import { buildMetadata } from "@/lib/seo";
import { BRANCHES, HOSPITAL, ROUTES, SITE_URL, telHref } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "MS-39 Guided Femto LASIK Glasses Removal Surgery in Pakistan",
  description:
    "MS-39 Guided Femto LASIK combines advanced 3D corneal mapping with Femtosecond and excimer laser technology. Available in Pakistan at Amanat Eye Hospital, Rawalpindi and Islamabad.",
  path: "/ms39-guided-femto-lasik/",
});

const compare = {
  cols: ["MS-39 Guided Femto LASIK", "Standard Femto LASIK", "SMILE", "PRK"],
  rows: [
    ["Pre-Op Mapping", "3D OCT + Placido + Epithelial Mapping", "Standard Topography", "Standard Topography", "Standard Topography"],
    ["Surgical Method", "Thin corneal flap + Excimer laser", "Thin corneal flap + Excimer laser", "Keyhole lenticule extraction (Flapless)", "Surface epithelial removal (Flapless)"],
    ["Visual Recovery", "24–48 hours", "24–48 hours", "2–4 days", "5–7 days"],
    ["Best Suited For", "Custom precision & detailed corneal analysis", "Regular corneas with moderate prescriptions", "Active lifestyles / mild dry eye tendency", "Thinner corneas"],
  ],
};

const stories = [
  {
    name: "Merium Pervaiz",
    role: "Influencer",
    body: "After years of wearing glasses with a -2.75 prescription, Merium Pervaiz wanted to be glasses-free. She chose Amanat Eye Hospital for pain-free laser eye surgery for vision correction.",
    cta: "Hear her experience in her own words.",
    url: "https://www.youtube.com/watch?v=RXXv1f33lww",
  },
  {
    name: "Mahnoor Shauket",
    role: "Actress & Content Creator",
    body: "Having worn glasses since Grade 5, Mahnoor Shauket, known for her role in Naurez, was ready to consider life without them. She visited Amanat Eye Hospital for an MS-39 Guided Femto LASIK assessment to find out if she was a suitable candidate. Follow her journey as she takes the first step towards glasses-free vision.",
    cta: "Watch Mahnoor’s glasses-removal journey.",
    url: "https://www.youtube.com/shorts/cuVB0DrZ7fo",
  },
  {
    name: "Khurram Shehzad",
    role: "MS-39 Guided Femto LASIK",
    body: "When exploring glasses-removal options, Khurram Shehzad chose Amanat Eye Hospital, placing his trust in its advanced technology and the expertise of Dr. Aamir Asrar. After undergoing MS-39 Guided Femto LASIK, he shares his experience and why he chose Amanat.",
    cta: "Hear Khurram’s experience in his own words.",
    url: "https://www.youtube.com/shorts/4TodQMBSLbo",
  },
  {
    name: "Yusma Akhund",
    role: "Content Creator",
    body: "After wearing glasses for 13 years, the first thing the Yusma did every morning was reach for them. That changed after choosing MS-39 Guided Femto LASIK at Amanat Eye Hospital. Now, waking up to a new day feels different without having to search for glasses.",
    cta: "Hear the patient's story in their own words.",
    url: "https://www.youtube.com/watch?v=FFwz0e69668",
  },
  {
    name: "Happy Patient",
    role: "Patient Story",
    body: "The glasses that had been stuck to our patient's eyes for ten years were gone in just ten minutes. He chose glasses removal laser eye surgery at Amanat Eye Hospital while visiting home for Eid holidays. We made sure to keep him updated on the process before and after surgery, and conducted multiple tests to ensure accuracy.",
    cta: "Watch our patient’s journey to clear vision",
    url: "https://www.youtube.com/shorts/1r0EV2zk3ww",
  },
  {
    name: "Usama Fayyaz from Germany",
    role: "Procedure: MS-39 Guided Femto LASIK",
    body: "After wearing glasses for over 10 years, Usama travelled all the way from Berlin, Germany, to Amanat Eye Hospital's Rawalpindi branch to undergo vision correction with Dr. Aamir Asrar. Hear why he chose Amanat Eye Hospital and how his journey to clearer vision became a reality.",
    cta: "Watch Usama’s journey to clear vision",
    url: "https://www.youtube.com/watch?v=_C4SKfusWFc",
  },
  {
    name: "Azka Malik",
    role: "Content Creator",
    body: "With a prescription of -5.75, Azka had relied on glasses for clear vision in both her personal and professional life. Looking for a long-term solution, she chose MS-39 Guided Femto LASIK at Amanat Eye Hospital under the care of Dr. Aamir Asrar.",
    cta: "Watch Azka share her journey.",
    url: "https://www.youtube.com/watch?v=W90aX5nEZcY",
  },
];

const faqs = [
  {
    q: "What Is MS-39 Guided Femto LASIK, and How Does It Work?",
    a: "MS-39 Guided Femto LASIK combines detailed 3D corneal mapping with Femto LASIK technology. The scans help the surgeon assess the cornea and plan the procedure before reshaping it with lasers.",
  },
  {
    q: "Is the MS-39 a Laser or a Diagnostic Scanner?",
    a: "MS-39 is a diagnostic scanner, not a laser. It uses OCT and Placido imaging to examine the cornea and provide detailed measurements for surgical planning.",
  },
  {
    q: "What Does the MS-39 Actually Measure?",
    a: "MS-39 measures the cornea’s shape, curvature and epithelial thickness. It also provides cross-sectional images of the cornea.",
  },
  {
    q: "Why Does Epithelial Thickness Mapping Matter Before LASIK?",
    a: "Epithelial thickness mapping shows variations in the cornea’s outermost layer. This information helps the surgeon assess corneal health and identify irregularities before surgery.",
  },
  {
    q: "How Is MS-39 Guided Femto LASIK Different from Standard Femto LASIK?",
    a: "Standard Femto LASIK uses diagnostic tests to assess suitability and plan treatment. MS-39 Guided Femto LASIK adds detailed corneal mapping and epithelial thickness measurements to the assessment.",
  },
  {
    q: "Who Is an Ideal Candidate for MS-39 Guided Femto LASIK?",
    a: "Suitable candidates generally have a stable glasses prescription, healthy eyes and adequate corneal thickness. A detailed eye assessment is necessary to determine eligibility.",
  },
  {
    q: "What Prescription Range Can MS-39 Guided Femto LASIK Treat?",
    a: "The treatable prescription range depends on several factors, including corneal thickness, shape and overall eye health. Your surgeon can confirm suitability after reviewing your scans and prescription.",
  },
  {
    q: "Can I Have MS-39 Guided Femto LASIK If I Have Thin Corneas?",
    a: "Thin corneas may affect your suitability for Femto LASIK. The surgeon must assess corneal thickness, structure and other scan results before recommending a procedure.",
  },
  {
    q: "Can Patients with Keratoconus Undergo MS-39 Guided Femto LASIK?",
    a: "Femto LASIK is generally not recommended for patients with keratoconus because the condition affects corneal strength and shape. A specialist assessment is needed to discuss suitable alternatives.",
  },
  {
    q: "How Long Should My Glasses Prescription Be Stable Before Surgery?",
    a: "Your prescription should generally remain stable for at least one year before surgery. Your surgeon will review previous prescriptions and current test results to confirm stability.",
  },
  {
    q: "What Are the Possible Side Effects and Complications of MS-39 Guided Femto LASIK?",
    a: "Possible side effects include dry eyes, light sensitivity, glare, halos and temporary fluctuations in vision. Less common complications can include infection, inflammation or changes in corneal healing.",
  },
  {
    q: "Can MS-39 Guided Femto LASIK Cause Halos, Glare or Night-Vision Problems?",
    a: "Some patients experience halos, glare or difficulty seeing clearly at night during recovery. These symptoms may improve as the eyes heal, but persistent problems should be assessed by your surgeon.",
  },
  {
    q: "How Soon Will My Vision Become Clear After MS-39 Guided Femto LASIK?",
    a: "Many patients notice clearer vision within the first few days. However, temporary blurriness and fluctuations can occur while the eyes heal.",
  },
  {
    q: "How Many Days Off Work Will I Need After Femto LASIK?",
    a: "Many patients return to desk-based work within one or two days, depending on their recovery. Your surgeon will advise when it is safe to resume your usual activities.",
  },
  {
    q: "How Much Does MS-39 Guided Femto LASIK Cost, and What Is Included in the Treatment Package?",
    a: "The cost depends on your prescription, screening results and treatment requirements. Your personalised estimate is provided after assessment and may include diagnostic scans, the procedure and scheduled follow-up visits.",
  },
];

export default function PillarPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: "MS-39 Guided Femto LASIK Glasses Removal Surgery in Pakistan",
    url: `${SITE_URL}/ms39-guided-femto-lasik/`,
    about: {
      "@type": "MedicalProcedure",
      name: "MS-39 Guided Femto LASIK",
      procedureType: "SurgicalProcedure",
      description:
        "MS-39 Guided Femto LASIK combines advanced 3D corneal mapping with Femtosecond and excimer laser technology to plan and perform glasses removal surgery.",
    },
    publisher: {
      "@type": "Hospital",
      name: HOSPITAL,
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* 01 — HERO */}
      <section className="hero" aria-labelledby="hero-h1">
        <div className="hero-media">
          <VideoPlayer name="hero" label="Cinematic animation of a human eye being scanned for corneal imaging" priority controlsClassName="vp-toggle-hero" />
          <div className="hero-shade" aria-hidden="true" />
        </div>
        <div className="hero-hud" aria-hidden="true">
          <span className="hud hud-a">OCT</span>
          <span className="hud hud-b">PLACIDO</span>
          <span className="hud hud-c">EPITHELIAL MAP</span>
          <span className="hud-ring" />
        </div>
        <div className="wrap hero-inner">
          <p className="eyebrow eyebrow-light">MS-39 Guided Femto LASIK in Pakistan · Glasses removal surgery</p>
          <h1 id="hero-h1" className="display-xl">
            Know What Your Eyes Need <em>Before</em> You Get Rid of Your Glasses.
          </h1>
          <p className="lede lede-light">
            MS-39 Guided Femto LASIK combines advanced 3D corneal mapping with Femtosecond and excimer laser technology to plan and perform glasses removal surgery.
          </p>
          <div className="btn-row">
            <BookCta>Book Your Eye Assessment</BookCta>
            <ButtonLink href="#technology" variant="dark-ghost" arrow={false}>
              Explore the Technology
            </ButtonLink>
          </div>
          <p className="hero-exclusive">
            <Pin width={16} height={16} />
            <span>
              Available in Pakistan at {HOSPITAL} — <Link href={ROUTES.locations}>Find them</Link>
            </span>
          </p>
        </div>
        <a href="#technology" className="scroll-cue" aria-label="Scroll to the MS-39 technology section">
          <span>Scroll</span>
          <ArrowDown width={16} height={16} />
        </a>
      </section>

      {/* 02 — WHAT IS MS-39 */}
      <section id="technology" className="sec sec-dark mapping" aria-labelledby="what-h2">
        <div className="mapping-stage">
          <VideoPlayer name="mapping" label="3D animation of an eye surrounded by scanning rings, illustrating corneal mapping" />
          <div className="mapping-shade" aria-hidden="true" />
        </div>
        <div className="wrap mapping-grid">
          <Reveal className="mapping-copy">
            <p className="eyebrow eyebrow-light">Redefining laser eye surgery with 3D corneal mapping</p>
            <h2 id="what-h2" className="display-lg">What Is MS-39 Guided Femto LASIK?</h2>
            <p className="lede lede-light">
              MS-39 Guided Femto LASIK combines 3D corneal mapping with Femto LASIK technology. The MS-39 diagnostic system uses Optical Coherence Tomography (OCT) and Placido imaging to examine your cornea&rsquo;s shape, curvature and epithelial thickness.
            </p>
          </Reveal>
          <Reveal as="dl" className="glossary" delay={120}>
            <div><dt>Optical Coherence Tomography (OCT)</dt><dd>Uses light to produce detailed cross-sectional images of the cornea.</dd></div>
            <div><dt>Placido imaging</dt><dd>Reads the cornea&rsquo;s surface from reflected concentric rings.</dd></div>
            <div><dt>Corneal shape &amp; curvature</dt><dd>How the clear front window of the eye is contoured, and how steeply it curves.</dd></div>
            <div><dt>Epithelial thickness</dt><dd>The thickness of the cornea&rsquo;s outermost layer.</dd></div>
          </Reveal>
        </div>
        <div className="wrap">
          <Reveal className="split-note">
            <p className="split-note-kicker">Two parts, two purposes</p>
            <p>
              MS-39 is a <strong>diagnostic</strong> system &mdash; it images your eye and does not treat it. The glasses removal procedure uses two laser technologies:
            </p>
            <ul className="two-lasers">
              <li><span className="chip chip-a">Femtosecond Laser</span> Creates a thin flap in the cornea.</li>
              <li><span className="chip chip-b">SCHWIND AMARIS 1050RS Excimer Laser</span> Reshapes the underlying corneal tissue to correct your glasses prescription.</li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 03 — THREE CAPABILITIES */}
      <section className="sec sec-paper capabilities" aria-labelledby="diff-h2">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="eyebrow">A closer look at your cornea before surgery</p>
            <h2 id="diff-h2" className="display-lg">What Makes MS-39 Guided Femto LASIK Different?</h2>
            <p className="lede">MS-39 provides detailed information about your cornea through three imaging technologies.</p>
          </Reveal>
        </div>

        <div className="cap cap-topo">
          <div className="wrap cap-grid">
            <Reveal className="cap-visual cap-visual-dark"><TopographyDiagram /><span className="figtag">Illustrative diagram</span></Reveal>
            <Reveal className="cap-text" delay={100}>
              <span className="cap-idx">01</span>
              <h3 className="display-sm">Corneal Topography</h3>
              <p>Maps the shape and curvature of your cornea to identify variations across its surface.</p>
            </Reveal>
          </div>
        </div>

        <div className="cap cap-epi">
          <div className="wrap cap-grid cap-grid-rev">
            <Reveal className="cap-visual cap-visual-circle"><EpitheliumMap /><span className="figtag figtag-dark">Illustrative diagram</span></Reveal>
            <Reveal className="cap-text" delay={100}>
              <span className="cap-idx">02</span>
              <h3 className="display-sm">Epithelial Thickness Mapping</h3>
              <p>Measures the thickness of the cornea&rsquo;s outermost layer to identify variations in epithelial thickness.</p>
            </Reveal>
          </div>
        </div>

        <div className="cap cap-oct">
          <div className="wrap cap-grid">
            <Reveal className="cap-visual cap-visual-dark cap-visual-wide"><OctSection /><span className="figtag">Illustrative diagram</span></Reveal>
            <Reveal className="cap-text" delay={100}>
              <span className="cap-idx">03</span>
              <h3 className="display-sm">Anterior Segment OCT</h3>
              <p>Produces detailed cross-sectional images of the cornea, allowing your surgeon to examine its different layers.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 04 — WHY IT MATTERS */}
      <section className="sec sec-cool why" aria-labelledby="why-h2">
        <div className="wrap why-grid">
          <Reveal>
            <p className="eyebrow">For surgical planning</p>
            <h2 id="why-h2" className="display-lg">Why Does This Matter?</h2>
            <p className="lede">
              These measurements provide additional information for surgical planning. Your surgeon considers them alongside your prescription, corneal thickness and overall eye health before recommending Femto LASIK.
            </p>
            <p className="fine">The scans inform your surgeon&rsquo;s judgement; they do not by themselves determine or guarantee any outcome.</p>
          </Reveal>
          <Reveal className="converge" delay={120}>
            <ol aria-label="Information your surgeon considers together">
              <li><b>MS-39 measurements</b><span>Shape, curvature, epithelial thickness, cross-sections</span></li>
              <li><b>Your prescription</b><span>Glasses number and vision</span></li>
              <li><b>Corneal thickness</b><span>Tissue available for treatment</span></li>
              <li><b>Overall eye health</b><span>Structures that may affect surgery</span></li>
            </ol>
            <div className="converge-out"><span>Considered together</span><strong>Your surgeon&rsquo;s recommendation</strong></div>
          </Reveal>
        </div>
      </section>

      {/* 05 — HOW SURGERY WORKS */}
      <section className="sec sec-dark surgery" aria-labelledby="work-h2">
        <div className="wrap">
          <Reveal className="sec-head sec-head-light">
            <p className="eyebrow eyebrow-light">The procedure</p>
            <h2 id="work-h2" className="display-lg">How Does MS-39 Guided Femto LASIK Work?</h2>
            <p className="lede lede-light">Two different lasers, two different jobs &mdash; performed one after the other.</p>
          </Reveal>
        </div>

        <ol className="stages">
          <li className="stage stage-1">
            <div className="stage-media">
              <VideoPlayer name="femto" label="Animation of a femtosecond laser creating a thin flap in the cornea" />
            </div>
            <Reveal className="wrap stage-copy">
              <span className="stage-tag">Stage 1</span>
              <h3 className="display-md">Femtosecond Laser</h3>
              <p>Creates a thin flap in the cornea.</p>
            </Reveal>
          </li>
          <li className="stage-link" aria-hidden="true"><span>then</span></li>
          <li className="stage stage-2">
            <div className="stage-media">
              <VideoPlayer name="excimer" label="Animation of an excimer laser reshaping the corneal tissue beneath the flap" />
            </div>
            <Reveal className="wrap stage-copy">
              <span className="stage-tag stage-tag-b">Stage 2</span>
              <h3 className="display-md">SCHWIND AMARIS 1050RS Excimer Laser</h3>
              <p>Reshapes the underlying corneal tissue to correct your glasses prescription.</p>
            </Reveal>
          </li>
        </ol>
        <div className="wrap"><p className="fine fine-light">Animations are illustrative and simplified. Your surgeon will explain your own treatment plan.</p></div>
      </section>

      {/* 06 — PATIENT JOURNEY */}
      <section className="sec sec-paper" aria-labelledby="journey-h2">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="eyebrow">Your patient journey</p>
            <h2 id="journey-h2" className="display-lg">Five Steps from Assessment to Surgery</h2>
          </Reveal>
          <JourneyTimeline />
        </div>
      </section>

      {/* 07 — COST INTRO */}
      <section className="sec sec-emerald cost-intro" aria-labelledby="cost-h2">
        <ScanRings className="legacy-rings" />
        <div className="wrap cost-intro-grid">
          <Reveal><h2 id="cost-h2" className="display-md">How Much Does MS-39 Guided Femto LASIK Cost?</h2></Reveal>
          <Reveal delay={100}>
            <p className="lede lede-light">
              The cost of Femto LASIK depends on your prescription, diagnostic tests and treatment requirements. Find out what affects the price and what payment options are available.
            </p>
            <div className="btn-row">
              <ButtonLink href={ROUTES.cost}>Learn More About Femto LASIK Cost</ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 08 — RECOVERY */}
      <section className="sec sec-clinical recovery" aria-labelledby="rec-h2">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="eyebrow">After your procedure</p>
            <h2 id="rec-h2" className="display-lg">What Is the Recovery Process Like After MS-39 Guided Femto LASIK?</h2>
            <p className="lede">
              Most patients notice clearer vision within the first few days after Femto LASIK. Mild blurriness, dryness or light sensitivity may occur during the initial recovery period.
            </p>
          </Reveal>
          <ol className="phases">
            <Reveal as="li"><span className="phase-when">First 24 to 48 Hours</span><p>Rest your eyes and avoid rubbing them. Some irritation, watering or blurry vision is normal.</p></Reveal>
            <Reveal as="li" delay={100}><span className="phase-when">First Few Days</span><p>Vision usually starts becoming clearer. You can gradually return to routine activities as advised by your surgeon.</p></Reveal>
            <Reveal as="li" delay={200}><span className="phase-when">Following Weeks</span><p>Your vision continues to stabilise. Attend all scheduled follow-up appointments and use prescribed eye drops.</p></Reveal>
          </ol>
          <p className="callout">Avoid swimming, eye makeup and strenuous activities until your surgeon advises you to resume them.</p>
          <p className="fine">Recovery varies from person to person. Your surgeon will give you personal instructions.</p>
        </div>
      </section>

      {/* 09 — SIDE EFFECTS & MANAGEMENT */}
      <section className="sec sec-cool effects" aria-labelledby="fx-h2">
        <div className="wrap effects-grid">
          <Reveal>
            <p className="eyebrow">Being transparent</p>
            <h2 id="fx-h2" className="display-lg">Common Side Effects After Femto LASIK and How to Manage Them</h2>
            <p className="lede">
              Some patients experience temporary dryness, light sensitivity or blurred vision after Femto LASIK. These effects can usually be managed with proper post-surgery care and follow-up.
            </p>
          </Reveal>
          <div>
            <Reveal as="ul" className="fx-list">
              <li><b>Dry Eyes</b><span>Use prescribed lubricating eye drops to manage dryness.</span></li>
              <li><b>Light Sensitivity</b><span>Wear sunglasses outdoors and avoid harsh lighting if it causes discomfort.</span></li>
              <li><b>Glare and Halos</b><span>These may occur around lights, particularly at night, during recovery.</span></li>
              <li><b>Fluctuating Vision</b><span>Give your eyes time to heal and attend scheduled follow-up appointments.</span></li>
              <li><b>Temporary Discomfort</b><span>Follow your surgeon&rsquo;s instructions and use prescribed medication or drops.</span></li>
            </Reveal>
            <Reveal className="rare" delay={100}>
              <h3>Rare complications</h3>
              <p>Rare complications, such as infection or inflammation, need prompt medical attention. Contact your surgeon if you experience severe pain or sudden changes in vision.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 10 — COMPARISON */}
      <section className="sec sec-paper compare" aria-labelledby="cmp-h2">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="eyebrow">Glasses removal procedures</p>
            <h2 id="cmp-h2" className="display-lg">How Does MS-39 Guided Femto LASIK Differ from Other Glasses Removal Procedures?</h2>
            <p className="lede">An overview of how the procedures compare. The right procedure for you is decided after your assessment.</p>
          </Reveal>
          <div className="table-scroll" role="region" aria-labelledby="cmp-h2" tabIndex={0}>
            <table className="cmp-table">
              <caption className="sr-only">Comparison of MS-39 Guided Femto LASIK, Standard Femto LASIK, SMILE and PRK</caption>
              <thead>
                <tr>
                  <th scope="col"><span className="sr-only">Feature</span></th>
                  {compare.cols.map((c, i) => (
                    <th key={c} scope="col" className={i === 0 ? "is-hero-col" : ""}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compare.rows.map((r) => (
                  <tr key={r[0]}>
                    <th scope="row">{r[0]}</th>
                    {r.slice(1).map((c, i) => (
                      <td key={i} data-label={compare.cols[i]} className={i === 0 ? "is-hero-col" : ""}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="fine">Recovery times are general descriptions and vary between individuals. Please discuss your options with your ophthalmologist.</p>
        </div>
      </section>

      {/* 11 — SUITABILITY + INTERNAL LINKS */}
      <section className="sec sec-dark suit" aria-labelledby="suit-h2">
        <div className="wrap suit-grid">
          <Reveal>
            <p className="eyebrow eyebrow-light">Is it right for you?</p>
            <h2 id="suit-h2" className="display-lg">Who Is a Candidate for MS-39 Guided Femto LASIK?</h2>
            <p className="lede lede-light">
              Getting rid of glasses starts with a thorough eye examination. Your prescription alone cannot determine your suitability for laser surgery. Your corneal thickness, shape and overall eye health matter too.
            </p>
          </Reveal>
          <Reveal as="nav" className="link-stack" delay={100}>
            <Link href={ROUTES.screening}><span>Candidacy &amp; Screening</span><small>Who may qualify, who may not, and the tests we run</small></Link>
            <Link href={ROUTES.cost}><span>Cost &amp; Financing</span><small>What affects the cost and estimated prices around the world</small></Link>
            <Link href={ROUTES.locations}><span>Locations</span><small>Find the branch near you</small></Link>
          </Reveal>
        </div>
      </section>

      {/* 12 — PATIENTS' STORIES */}
      <section className="sec sec-paper stories" aria-labelledby="stories-h2">
        <div className="wrap stories-grid">
          <Reveal className="stories-aside">
            <div className="stories-sticky">
              <p className="eyebrow">Patient experiences</p>
              <h2 id="stories-h2" className="display-lg">Patients&rsquo; Stories</h2>
              <p className="lede">
                Hear directly from patients who visited {HOSPITAL} for glasses removal assessment and MS-39 Guided Femto LASIK.
              </p>
              <p className="fine">Individual experiences and visual outcomes vary from person to person.</p>
            </div>
          </Reveal>
          <ol className="story-list">
            {stories.map((s, i) => (
              <Reveal as="li" key={s.url} delay={i * 40}>
                <span className="story-idx" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <div className="story-body">
                  <div className="story-meta">
                    <h3>{s.name}</h3>
                    <span className="story-role">{s.role}</span>
                  </div>
                  <p>{s.body}</p>
                  <a className="story-link" href={s.url} target="_blank" rel="noopener noreferrer">
                    <Play width={14} height={14} />
                    <span>{s.cta}</span>
                  </a>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 13 — FINAL CTA */}
      <section className="sec final-cta" aria-labelledby="final-h2">
        <ScanRings className="final-rings" />
        <div className="wrap narrow center">
          <Reveal>
            <h2 id="final-h2" className="display-lg">Understand your eyes before you decide on surgery.</h2>
            <p className="lede">Book an eye assessment to find out whether MS-39 Guided Femto LASIK is suitable for you.</p>
            <div className="btn-row center"><BookCta>Book Your Eye Assessment</BookCta></div>
            <ContactActions />
          </Reveal>
        </div>
      </section>

      {/* 14 — LOCATIONS */}
      <section className="sec sec-clinical locs" aria-labelledby="loc-h2">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2 id="loc-h2" className="display-md">Visit Amanat Eye Hospital</h2>
            <p className="lede">Find an Amanat Eye Hospital branch near you for your glasses removal assessment.</p>
          </Reveal>
          <ul className="branch-list">
            {BRANCHES.map((b) => (
              <Reveal as="li" key={b.slug} className={b.ms39 ? "is-ms39" : ""}>
                <h3><Link href={`/locations/${b.slug}/`}>{b.city}</Link></h3>
                <p>{b.address}</p>
                <p className="phones">
                  {b.phones.map((p, i) => (
                    <span key={p}>{i > 0 && " | "}<a href={telHref(p)}>{p}</a></span>
                  ))}
                </p>
                <span className={b.ms39 ? "badge badge-on" : "badge"}>
                  {b.ms39 ? <><Check width={14} height={14} /> MS-39 Guided Femto LASIK available</> : "MS-39 not offered at this branch"}
                </span>
              </Reveal>
            ))}
          </ul>
          <p className="notice"><strong>Important Note:</strong> MS-39 Guided Femto LASIK is currently available only at our Rawalpindi and Islamabad branches. Please contact our team to book your assessment at either location.</p>
          <div className="btn-row"><BookCta>Book Your Eye Assessment</BookCta></div>
        </div>
      </section>

      {/* 15 — FAQS */}
      <section id="faq" className="sec sec-paper faqs" aria-labelledby="faq-h2">
        <div className="wrap faq-grid">
          <Reveal className="faq-aside">
            <div className="faq-sticky">
              <p className="eyebrow">FAQs</p>
              <h2 id="faq-h2" className="display-lg">Frequently Asked Questions</h2>
              <p className="lede">
                Clear answers about MS-39 3D corneal mapping, suitability, safety, recovery, and treatment planning.
              </p>
              <div className="btn-row"><BookCta>Book Your Eye Assessment</BookCta></div>
            </div>
          </Reveal>
          <ol className="faq-list">
            {faqs.map((item, i) => (
              <Reveal as="li" key={item.q} delay={(i % 4) * 35}>
                <details className="faq-item" open={i === 0}>
                  <summary className="faq-q">
                    <span className="faq-idx" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="faq-title">{item.q}</h3>
                    <span className="faq-icon" aria-hidden="true" />
                  </summary>
                  <div className="faq-a">
                    <p>{item.a}</p>
                  </div>
                </details>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
