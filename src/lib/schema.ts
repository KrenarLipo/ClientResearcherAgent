// Structured data (JSON-LD) for search engines.
// Only include information that is true and visible on the site.

import { site } from "@/content/site";
import type { Pillar } from "@/content/pillars";
import type { Service } from "@/content/services";
import type { Faq } from "@/content/faq";
import { absoluteUrl } from "@/lib/seo";

export const ids = {
  business: `${site.url}/#business`,
  person: `${site.url}/#alice`,
  website: `${site.url}/#website`,
};

const address = {
  "@type": "PostalAddress",
  addressLocality: site.city,
  addressCountry: site.countryCode,
};

const areaServed = [
  { "@type": "City", name: site.city },
  { "@type": "Country", name: site.country },
];

const knowsAbout = ["Content creation", "Short-form video", "AI agent development", "Marketing automation", "Growth marketing"];

const sameAs = site.socials.map((s) => s.href);

/** Business, person and website: rendered once in the root layout on every page. */
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": ids.business,
        name: site.name,
        url: absoluteUrl("/"),
        logo: `${site.url}/images/logo.png`,
        image: `${site.url}/images/alice-portrait.jpg`,
        description: site.description,
        telephone: site.phone,
        email: site.email,
        address,
        areaServed,
        founder: { "@id": ids.person },
        knowsAbout,
        ...(sameAs.length > 0 && { sameAs }),
      },
      {
        "@type": "Person",
        "@id": ids.person,
        name: site.name,
        url: absoluteUrl("/about"),
        image: `${site.url}/images/alice-portrait.jpg`,
        jobTitle: site.roles.join(", "),
        worksFor: { "@id": ids.business },
        email: site.email,
        telephone: site.phone,
        address,
        knowsAbout,
        ...(sameAs.length > 0 && { sameAs }),
      },
      {
        "@type": "WebSite",
        "@id": ids.website,
        name: site.name,
        url: absoluteUrl("/"),
        inLanguage: "en",
        publisher: { "@id": ids.business },
      },
    ],
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function webPage(type: "AboutPage" | "ContactPage", path: string, name: string) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    url: absoluteUrl(path),
    name,
    isPartOf: { "@id": ids.website },
    about: { "@id": type === "AboutPage" ? ids.person : ids.business },
  };
}

export function serviceList(services: Service[]) {
  return services.map((s) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    serviceType: s.serviceType,
    description: s.summary,
    url: absoluteUrl(`/work/${s.pillar}`),
    provider: { "@id": ids.business },
    areaServed,
  }));
}

export function faqPage(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function projectWorks(pillar: Pillar) {
  return pillar.projects.map((p) => ({
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    description: p.summary,
    url: absoluteUrl(`/work/${pillar.slug}`),
    genre: pillar.title,
    keywords: p.tags.join(", "),
    creator: { "@id": ids.person },
    ...(p.status && { creativeWorkStatus: p.status }),
  }));
}
