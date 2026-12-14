// One entry point for all page content in a given language.

import type { Locale } from "@/i18n";
import { pillarsEn } from "./pillars";
import { pillarsSq } from "./pillars.sq";
import { processEn, servicesEn } from "./services";
import { processSq, servicesSq } from "./services.sq";
import { homeFaqsEn, servicesFaqsEn } from "./faq";
import { homeFaqsSq, servicesFaqsSq } from "./faq.sq";
import { metaEn } from "./meta";
import { metaSq } from "./meta.sq";
import { ui } from "./ui";

const content = {
  en: { pillars: pillarsEn, services: servicesEn, process: processEn, homeFaqs: homeFaqsEn, servicesFaqs: servicesFaqsEn, meta: metaEn },
  sq: { pillars: pillarsSq, services: servicesSq, process: processSq, homeFaqs: homeFaqsSq, servicesFaqs: servicesFaqsSq, meta: metaSq },
};

export function getContent(locale: Locale) {
  return { ...content[locale], t: ui[locale] };
}

export function getPillar(locale: Locale, slug: string) {
  return content[locale].pillars.find((p) => p.slug === slug);
}

export const pillarSlugs = pillarsEn.map((p) => p.slug);
