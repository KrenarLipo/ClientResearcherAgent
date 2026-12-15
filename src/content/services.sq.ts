// Albanian version of services.ts.

import type { Service, Step } from "./services";

export const servicesSq: Service[] = [
  {
    title: "Paketë Përmbajtjeje",
    serviceType: "Influencer marketing dhe krijim përmbajtjeje",
    pillar: "content-creation",
    image: "/images/topics/content-creation.jpg",
    imageAlt: "Kamerë, dritë unazore dhe telefon mbi gimbal, gati për të filmuar video të shkurtra për një paketë përmbajtjeje",
    summary: "Një rrjedhë e qëndrueshme përmbajtjeje në stilin e brandit tuaj për rrjetet sociale, e planifikuar dhe e prodhuar për ju.",
    includes: ["Plan mujor përmbajtjeje", "Video të shkurtra", "Përshkrime dhe copywriting", "Kalendar publikimi"],
    price: "Me kërkesë",
  },
  {
    title: "Agjent AI i Personalizuar",
    serviceType: "Gjetja e klientëve me AI dhe zhvillim agjentësh AI",
    pillar: "ai-agents",
    image: "/images/topics/ai-agents.jpg",
    imageAlt: "Laptop që shfaq një rrjet nyjesh të lidhura, që përfaqëson një agjent AI të ndërtuar për një detyrë biznesi",
    summary: "Një agjent AI i ndërtuar rreth një detyre në biznesin tuaj, nga ideja e parë deri te përdorimi i përditshëm.",
    includes: ["Analizë dhe hartëzim i procesit", "Projektim dhe ndërtim i agjentit", "Integrim me mjetet tuaja", "Trajnim dhe dorëzim"],
    price: "Me kërkesë",
  },
  {
    title: "Marketing Rritjeje",
    serviceType: "Marketing dixhital",
    pillar: "marketing",
    image: "/images/topics/marketing.jpg",
    imageAlt: "Tablet me grafik rritjeje pranë një moodboard-i fushate dhe një skice funneli shitjesh për marketing rritjeje",
    summary: "Strategji dhe fushata që sjellin kërkesa dhe klientë, me raportim të qartë çdo muaj.",
    includes: ["Strategji dhe pozicionim", "Fushata reklamash", "Faqe uljeje dhe email", "Raportim mujor"],
    price: "Me kërkesë",
  },
];

export const processSq: Step[] = [
  { step: "01", title: "Telefonata e njohjes", text: "Një telefonatë falas 30-minutëshe për të kuptuar biznesin, klientët dhe objektivat tuaja." },
  { step: "02", title: "Plani", text: "Një propozim i qartë: çfarë do të bëjmë, sa zgjat dhe sa kushton. Pa surpriza." },
  { step: "03", title: "Ndërtim & nisje", text: "Përmbajtja prodhohet, agjentët ndërtohen, fushatat nisin, dhe ju miratoni çdo hap." },
  { step: "04", title: "Matje & përmirësim", text: "Raporte të rregullta për atë që funksionon dhe përmirësim i vazhdueshëm muaj pas muaji." },
];
