import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import { breadcrumbJsonLd } from "@/lib/seo";

export default function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  const all = [{ name: "MS-39 Guided Femto LASIK", path: "/ms39-guided-femto-lasik/" }, ...items.filter((i) => i.path !== "/ms39-guided-femto-lasik/")];
  // The pillar is the site root; avoid duplicating when we are on the pillar itself
  const crumbs = items.length === 1 && items[0].path === "/ms39-guided-femto-lasik/" ? items : all;
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      <ol>
        {crumbs.map((c, i) => (
          <li key={c.path}>
            {i < crumbs.length - 1 ? (
              <Link href={c.path}>{c.name}</Link>
            ) : (
              <span aria-current="page">{c.name}</span>
            )}
          </li>
        ))}
      </ol>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(crumbs)) }}
      />
    </nav>
  );
}

export { SITE_URL };
