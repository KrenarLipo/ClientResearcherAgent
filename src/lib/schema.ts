// Structured data (JSON-LD) for search engines.
// Only include information that is true and visible on the site.

import { site } from "@/content/site";
import { plans } from "@/content/plans";
import { ui } from "@/content/ui";
import type { Pillar } from "@/content/pillars";
import type { Service } from "@/content/services";
import type { Faq } from "@/content/faq";
import { localePath, type Locale } from "@/i18n";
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
  { "@type": "City", name: site.areaServed.city },
  { "@type": "Country", name: site.areaServed.country },
];

const knowsAbout = [
  "Digital marketing",
  "Social media marketing",
  "Influencer marketing",
  "Content creation",
  "AI lead generation",
  "AI agent development",
  "Customer research",
];

const sameAs = site.socials.map((s) => s.href);

const url = (locale: Locale, path: string) => absoluteUrl(localePath(locale, path));

/** Business, person and website: rendered once in the root layout on every page. */
export function siteGraph(locale: Locale) {
  const t = ui[locale];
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
        description: t.site.description,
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
        url: url(locale, "/about"),
        image: `${site.url}/images/alice-portrait.jpg`,
        jobTitle: t.site.roles.join(", "),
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
        inLanguage: ["en", "sq"],
        publisher: { "@id": ids.business },
      },
    ],
  };
}

export function breadcrumbs(locale: Locale, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: ui[locale].common.home, path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: url(locale, item.path),
    })),
  };
}

export function webPage(locale: Locale, type: "AboutPage" | "ContactPage", path: string, name: string) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    url: url(locale, path),
    name,
    inLanguage: locale,
    isPartOf: { "@id": ids.website },
    about: { "@id": type === "AboutPage" ? ids.person : ids.business },
  };
}

export function serviceList(locale: Locale, services: Service[]) {
  return services.map((s) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    serviceType: s.serviceType,
    description: s.summary,
    url: url(locale, `/work/${s.pillar}`),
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

export function projectWorks(locale: Locale, pillar: Pillar) {
  return pillar.projects.map((p) => ({
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    description: p.summary,
    url: url(locale, `/work/${pillar.slug}`),
    inLanguage: locale,
    genre: pillar.title,
    keywords: p.tags.join(", "),
    creator: { "@id": ids.person },
    ...(p.status && { creativeWorkStatus: p.status }),
  }));
}

/** The Client Researcher Agent as a software product (no price or rating until they exist). */
export function softwareApp(
  locale: Locale,
  path: string,
  name: string,
  description: string,
  planNames: { id: string; name: string }[],
) {
  const planName = (id: string) => planNames.find((p) => p.id === id)?.name ?? id;
  const offers = [
    { "@type": "Offer", name: planName("free"), price: plans.free.priceUsd, priceCurrency: "USD", url: `${url(locale, path)}#plans` },
    {
      "@type": "Offer",
      name: planName("pro"),
      price: plans.pro.priceUsd,
      priceCurrency: "USD",
      url: `${url(locale, path)}#plans`,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: plans.pro.priceUsd,
        priceCurrency: "USD",
        unitCode: "MON",
        referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
      },
    },
  ];
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    url: url(locale, path),
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "AI lead generation",
    operatingSystem: "Web",
    inLanguage: locale,
    publisher: { "@id": ids.business },
    offers,
  };
}

/** One local service page (Albanian service pages), linked to the business (a LocalBusiness). */
export function localService(locale: Locale, path: string, name: string, serviceType: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    url: url(locale, path),
    inLanguage: locale,
    provider: { "@id": ids.business },
    areaServed,
  };
}

/** A blog article, written by Alice Blade and published by the business. */
export function article(
  locale: Locale,
  path: string,
  post: { title: string; description: string; datePublished: string; dateModified: string; image: string },
) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: `${site.url}${post.image}`,
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    inLanguage: locale,
    url: url(locale, path),
    mainEntityOfPage: url(locale, path),
    author: { "@type": "Person", "@id": ids.person, name: site.name, url: url(locale, "/about") },
    publisher: { "@id": ids.business },
  };
}
