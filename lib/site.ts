export type Branch = {
  slug: "rawalpindi" | "islamabad" | "lahore" | "peshawar";
  city: string;
  address: string;
  phones: string[];
  /** MS-39 Guided Femto LASIK availability — Rawalpindi and Islamabad ONLY. */
  ms39: boolean;
  mapQuery: string;
};

const VERCEL_HOST = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (VERCEL_HOST ? (VERCEL_HOST.startsWith("http") ? VERCEL_HOST : `https://${VERCEL_HOST}`) : "http://localhost:3000")
).replace(/\/$/, "");
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "92518439993";
export const HOSPITAL = "Amanat Eye Hospital";
export const PRIMARY_PHONE = "+92 51 843 9993";

export const BRANCHES: Branch[] = [
  {
    slug: "rawalpindi",
    city: "Rawalpindi",
    address: "10-D Mayo Road, Civil Lines, Rawalpindi",
    phones: ["+92 51 843 9993"],
    ms39: true,
    mapQuery: "Amanat Eye Hospital, 10-D Mayo Road, Civil Lines, Rawalpindi",
  },
  {
    slug: "islamabad",
    city: "Islamabad",
    address: "2nd Floor, Razia Sharif Plaza, Jinnah Avenue, Blue Area, G-7/3, Islamabad",
    phones: ["+92 51 843 8021", "+92 51 843 9993"],
    ms39: true,
    mapQuery: "Amanat Eye Hospital, Razia Sharif Plaza, Jinnah Avenue, Blue Area, Islamabad",
  },
  {
    slug: "lahore",
    city: "Lahore",
    address: "Main Boulevard, Near First Women Bank, 78-B-E/1, Gulberg III, Lahore",
    phones: ["+92 42 35754208"],
    ms39: false,
    mapQuery: "Amanat Eye Hospital, Main Boulevard, Near First Women Bank, Gulberg III, Lahore",
  },
  {
    slug: "peshawar",
    city: "Peshawar",
    address: "Liberty Mall, University Road, Tatkal, Peshawar",
    phones: ["0300 0515873"],
    ms39: false,
    mapQuery: "Amanat Eye Hospital, Liberty Mall, University Road, Peshawar",
  },
];

export const MS39_BRANCHES = BRANCHES.filter((b) => b.ms39);

export const getBranch = (slug: string) => BRANCHES.find((b) => b.slug === slug);

/** "0300 0515873" -> "tel:+923000515873" ; "+92 51 843 9993" -> "tel:+92518439993" */
export function telHref(phone: string) {
  const digits = phone.replace(/[^\d+]/g, "");
  return `tel:${digits.startsWith("+") ? digits : "+92" + digits.replace(/^0/, "")}`;
}

export function whatsappHref(text?: string) {
  const q = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${WHATSAPP_NUMBER}${q}`;
}

export const ROUTES = {
  pillar: "/ms39-guided-femto-lasik/",
  screening: "/candidacy-and-screening/",
  cost: "/cost-and-financing/",
  locations: "/locations/rawalpindi/",
  book: "/book-consultation/",
} as const;

export const NAV = [
  { href: ROUTES.pillar, label: "MS-39 Technology" },
  { href: ROUTES.screening, label: "Candidacy & Screening" },
  { href: ROUTES.cost, label: "Cost & Financing" },
  { href: ROUTES.locations, label: "Locations", match: "/locations/" },
];

export const WHATSAPP_DEFAULT_TEXT =
  "Hello Amanat Eye Hospital, I would like to book an MS-39 Guided Femto LASIK eye assessment.";
