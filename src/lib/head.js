import { SITE, ROUTES, pathFor } from "../routes.js";
import { content } from "../content/index.js";

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// JSON dentro <script>: niente "<" letterali, così non si può chiudere il tag.
const safeJson = (o) => JSON.stringify(o).replace(/</g, "\\u003c");

export function renderHead(route) {
  const t = content[route.lang];
  const meta = t.meta[route.page];
  const url = SITE + route.path;
  const alt = route.lang === "it" ? "en" : "it";
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="${route.lang}" href="${url}" />`,
    `<link rel="alternate" hreflang="${alt}" href="${SITE + pathFor(route.page, alt)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${SITE + pathFor(route.page, "it")}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:image" content="${SITE}/assets/og-image.jpg" />`,
    `<meta property="og:locale" content="${route.lang === "it" ? "it_IT" : "en_GB"}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (route.page === "home") {
    const ld = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Stefano Ferraro",
      url,
      description: meta.description,
      jobTitle: "Data Center Trainee",
      address: { "@type": "PostalAddress", addressLocality: "Milano", addressCountry: "IT" },
      alumniOf: { "@type": "EducationalOrganization", name: "ITIS E. Torricelli" },
      knowsAbout: ["Web development", "React", "Shopify", "Networking", "Cisco", "Linux", "Blender", "Three.js"],
      knowsLanguage: ["it", "en"],
      sameAs: [t.contact.linkedinUrl, t.contact.githubUrl],
    };
    tags.push(`<script type="application/ld+json">${safeJson(ld)}</script>`);
  }
  return tags.join("\n    ");
}
// usato da head.js: tutte le rotte esistono per entrambe le lingue
void ROUTES;
