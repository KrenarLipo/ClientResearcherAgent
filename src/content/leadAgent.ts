// Landing page for the Client Researcher Agent (AI lead generation), in both
// languages. Target searches: "AI lead generation", "AI agent for customer
// research", "find B2B clients with AI" / "gjetja e klientëve me AI".
//
// Only describe what the agent really does. No user numbers, ratings or prices
// until they exist.

import type { Locale } from "@/i18n";
import type { Faq } from "./faq";

export const leadAgentPath = "/ai-lead-generation";

const en = {
  seoTitle: "AI Lead Generation Agent – Find New Clients | Alice Blade",
  seoDescription:
    "The Client Researcher Agent finds businesses that fit your ideal customer, researches them and drafts personal outreach. Join early access for free today.",
  navLabel: "AI Lead Agent",
  breadcrumb: "AI lead generation",
  eyebrow: "Client Researcher Agent · Early access",
  title: "Find your next clients with an *AI lead generation agent*.",
  lead: "Tell the agent who your ideal customer is. It finds matching businesses, researches their website and social media, and prepares a personal first message for each one, ready for you to review and send.",
  ctaJoin: "Join early access",
  ctaDemo: "Book a demo call",
  status: "In development",
  featuresEyebrow: "What it does",
  featuresTitle: "Customer research that used to take *hours*, done for you.",
  features: [
    {
      title: "Finds matching businesses",
      text: "Describe the type of business and the area you sell to, for example restaurants in Tirana or dental clinics in Milan. The agent searches the web and builds a list of businesses that fit.",
    },
    {
      title: "Researches every lead",
      text: "For each business it reads the website and public social media profiles, and writes a short summary: what they do, who they serve and where they could need help.",
    },
    {
      title: "Finds public contact details",
      text: "It collects the contact details a business publishes itself, such as its email, phone number and social profiles, so you know how to reach the right place.",
    },
    {
      title: "Drafts personal outreach",
      text: "It writes a first email or direct message for each lead that refers to what it learned about them, instead of a generic template. You edit, approve and send.",
    },
  ],
  howEyebrow: "How it works",
  howTitle: "From ideal customer to ready-to-send messages",
  steps: [
    {
      title: "Describe your ideal customer",
      text: "Business type, location, size and what you offer them. The clearer the description, the better the leads.",
    },
    {
      title: "The agent does the research",
      text: "It finds businesses that match, studies each one and scores how well it fits your offer.",
    },
    {
      title: "Review, approve and send",
      text: "You get a list of leads with a summary and a draft message for each. Nothing is sent without your approval.",
    },
  ],
  forEyebrow: "Who it's for",
  forTitle: "Built for businesses that *sell to other businesses*",
  audiences: [
    { title: "Agencies & freelancers", text: "Marketing, web, design and video studios looking for their next clients." },
    { title: "B2B services", text: "Accountants, consultants, IT and software companies, suppliers and wholesalers." },
    { title: "Sales teams", text: "Teams that spend more time researching prospects than talking to them." },
    { title: "Local businesses", text: "Companies that sell to other businesses in their city or region, in Albania or abroad." },
  ],
  whyEyebrow: "Why an AI agent",
  whyTitle: "Better than a bought list of contacts",
  why: [
    "Bought lead lists are often out of date and shared with everyone else who bought them. The agent researches fresh, publicly available information each time you run it.",
    "Generic cold emails get ignored. Because the agent reads each business's website and social media first, every draft can mention something specific and relevant to that business.",
    "You stay in control. The agent prepares the research and the drafts, and a person decides who to contact and what to send. It only uses information that businesses publish themselves.",
  ],
  formEyebrow: "Early access",
  formTitle: "Be the first to try it.",
  formText:
    "The Client Researcher Agent is in development. Join the early-access list and you will be among the first invited to test it.",
  form: {
    name: "Your name",
    email: "Work email",
    company: "Company or website",
    company_hint: "Optional",
    target: "Who are your ideal customers?",
    target_placeholder: "e.g. restaurants and hotels in Tirana",
    target_hint: "Optional",
    submit: "Join early access",
    sending: "Sending…",
    success: "You're on the list. We'll email you as soon as early access opens.",
    error: "Something went wrong. Please try again or email us directly.",
    invalid: "Please enter your name and a valid email address.",
    privacy: "We only use your details to contact you about the Client Researcher Agent. No spam.",
  },
  faqTitle: "Questions about the AI lead agent",
  faqs: [
    {
      q: "What is an AI lead generation agent?",
      a: "It is software that does the research a salesperson would do by hand: it finds businesses that match your ideal customer, studies their website and social media, and prepares a personal first message for each one. You review the results and decide who to contact.",
    },
    {
      q: "Which businesses can it find?",
      a: "Any type of business that has a public presence online, such as a website, a Google listing or social media profiles. You choose the business type and the area, in Albania or in other countries.",
    },
    {
      q: "Does it send messages automatically?",
      a: "No. The agent prepares the research and draft messages, and you approve and send them yourself. This keeps your outreach personal and under your control.",
    },
    {
      q: "Where does the information come from?",
      a: "Only from information businesses publish themselves: their websites, public social media profiles and public business listings. It does not buy or use private data.",
    },
    {
      q: "When can I use it and how much will it cost?",
      a: "The agent is in development. Join the early-access list to be among the first to test it. Prices will be announced before the public launch, and early-access testers will hear first.",
    },
  ] satisfies Faq[],
  ctaTitle: "Want a lead research agent built for your business?",
};

export type LeadAgentContent = typeof en;

const sq: LeadAgentContent = {
  seoTitle: "Agjent AI për Gjetjen e Klientëve të Rinj | Alice Blade",
  seoDescription:
    "Client Researcher Agent gjen biznese që i përshtaten klientit tuaj ideal, i studion dhe përgatit mesazhe personale. Regjistrohuni falas për akses të hershëm.",
  navLabel: "Agjenti AI",
  breadcrumb: "Gjetja e klientëve me AI",
  eyebrow: "Client Researcher Agent · Akses i hershëm",
  title: "Gjeni klientët tuaj të ardhshëm me një *agjent AI për lead generation*.",
  lead: "I tregoni agjentit kush është klienti juaj ideal. Ai gjen bizneset që përputhen, studion faqen e tyre të internetit dhe rrjetet sociale, dhe përgatit një mesazh të parë personal për secilin, gati që ju ta shqyrtoni dhe ta dërgoni.",
  ctaJoin: "Regjistrohu për akses",
  ctaDemo: "Rezervo një demo",
  status: "Në zhvillim",
  featuresEyebrow: "Çfarë bën",
  featuresTitle: "Kërkimi i klientëve që zgjaste *orë të tëra*, i bërë për ju.",
  features: [
    {
      title: "Gjen biznese që përputhen",
      text: "Përshkruani llojin e biznesit dhe zonën ku shisni, për shembull restorante në Tiranë ose klinika dentare në Milano. Agjenti kërkon në internet dhe krijon një listë me bizneset që përshtaten.",
    },
    {
      title: "Studion çdo klient të mundshëm",
      text: "Për çdo biznes lexon faqen e internetit dhe profilet publike në rrjetet sociale, dhe shkruan një përmbledhje të shkurtër: çfarë bëjnë, kë shërbejnë dhe ku mund të kenë nevojë për ndihmë.",
    },
    {
      title: "Gjen kontaktet publike",
      text: "Mbledh të dhënat e kontaktit që vetë biznesi i publikon, si email-i, numri i telefonit dhe profilet sociale, që të dini ku t'i drejtoheni.",
    },
    {
      title: "Shkruan mesazhe personale",
      text: "Shkruan një email ose mesazh të parë për çdo klient të mundshëm, që i referohet asaj që mësoi për ta, në vend të një shablloni të përgjithshëm. Ju e ndryshoni, e miratoni dhe e dërgoni.",
    },
  ],
  howEyebrow: "Si funksionon",
  howTitle: "Nga klienti ideal te mesazhet gati për t'u dërguar",
  steps: [
    {
      title: "Përshkruani klientin ideal",
      text: "Lloji i biznesit, vendndodhja, madhësia dhe çfarë u ofroni. Sa më i qartë përshkrimi, aq më të mirë klientët e gjetur.",
    },
    {
      title: "Agjenti bën kërkimin",
      text: "Gjen bizneset që përputhen, studion secilin dhe vlerëson sa i përshtatet ofertës suaj.",
    },
    {
      title: "Shqyrtoni, miratoni dhe dërgoni",
      text: "Merrni një listë me klientë të mundshëm, me një përmbledhje dhe një mesazh draft për secilin. Asgjë nuk dërgohet pa miratimin tuaj.",
    },
  ],
  forEyebrow: "Për kë është",
  forTitle: "Për bizneset që *u shesin bizneseve të tjera*",
  audiences: [
    { title: "Agjenci & freelancerë", text: "Studio marketingu, web-i, dizajni dhe videoje që kërkojnë klientët e ardhshëm." },
    { title: "Shërbime B2B", text: "Kontabilistë, konsulentë, kompani IT dhe softuerësh, furnitorë dhe shitës me shumicë." },
    { title: "Ekipe shitjesh", text: "Ekipe që kalojnë më shumë kohë duke kërkuar klientë sesa duke folur me ta." },
    { title: "Biznese vendase", text: "Kompani që u shesin bizneseve të tjera në qytetin ose rajonin e tyre, në Shqipëri ose jashtë saj." },
  ],
  whyEyebrow: "Pse një agjent AI",
  whyTitle: "Më mirë se një listë kontaktesh e blerë",
  why: [
    "Listat e blera të kontakteve shpesh janë të vjetruara dhe ndahen me të gjithë të tjerët që i kanë blerë. Agjenti kërkon informacion të freskët dhe publik sa herë e përdorni.",
    "Email-et e përgjithshme injorohen. Meqë agjenti lexon fillimisht faqen dhe rrjetet sociale të çdo biznesi, çdo mesazh mund të përmendë diçka specifike dhe të rëndësishme për atë biznes.",
    "Kontrolli mbetet te ju. Agjenti përgatit kërkimin dhe mesazhet, ndërsa një person vendos kë të kontaktojë dhe çfarë të dërgojë. Përdor vetëm informacion që bizneset e publikojnë vetë.",
  ],
  formEyebrow: "Akses i hershëm",
  formTitle: "Bëhuni të parët që e provojnë.",
  formText:
    "Client Researcher Agent është në zhvillim. Regjistrohuni në listën e aksesit të hershëm dhe do të jeni ndër të parët që ftohen ta testojnë.",
  form: {
    name: "Emri juaj",
    email: "Email-i i punës",
    company: "Kompania ose faqja e internetit",
    company_hint: "Opsionale",
    target: "Kush janë klientët tuaj idealë?",
    target_placeholder: "p.sh. restorante dhe hotele në Tiranë",
    target_hint: "Opsionale",
    submit: "Regjistrohu për akses",
    sending: "Duke dërguar…",
    success: "Jeni në listë. Do t'ju shkruajmë sapo të hapet aksesi i hershëm.",
    error: "Diçka shkoi keq. Ju lutemi provoni përsëri ose na shkruani direkt me email.",
    invalid: "Ju lutemi shkruani emrin dhe një adresë email të vlefshme.",
    privacy: "Të dhënat tuaja përdoren vetëm për t'ju kontaktuar rreth Client Researcher Agent. Pa spam.",
  },
  faqTitle: "Pyetje rreth agjentit AI",
  faqs: [
    {
      q: "Çfarë është një agjent AI për gjetjen e klientëve?",
      a: "Është një softuer që bën kërkimin që një shitës do ta bënte me dorë: gjen biznese që i përshtaten klientit tuaj ideal, studion faqen e tyre dhe rrjetet sociale, dhe përgatit një mesazh të parë personal për secilin. Ju shqyrtoni rezultatet dhe vendosni kë të kontaktoni.",
    },
    {
      q: "Çfarë bizneset mund të gjejë?",
      a: "Çdo lloj biznesi që ka prani publike në internet, si një faqe interneti, një profil në Google ose profile në rrjetet sociale. Ju zgjidhni llojin e biznesit dhe zonën, në Shqipëri ose në vende të tjera.",
    },
    {
      q: "A i dërgon mesazhet automatikisht?",
      a: "Jo. Agjenti përgatit kërkimin dhe mesazhet draft, ndërsa ju i miratoni dhe i dërgoni vetë. Kështu komunikimi mbetet personal dhe nën kontrollin tuaj.",
    },
    {
      q: "Nga vjen informacioni?",
      a: "Vetëm nga informacioni që bizneset e publikojnë vetë: faqet e internetit, profilet publike në rrjetet sociale dhe listat publike të bizneseve. Nuk blen dhe nuk përdor të dhëna private.",
    },
    {
      q: "Kur mund ta përdor dhe sa do të kushtojë?",
      a: "Agjenti është në zhvillim. Regjistrohuni në listën e aksesit të hershëm për të qenë ndër të parët që e testojnë. Çmimet do të njoftohen para nisjes publike, dhe testuesit e hershëm do t'i mësojnë të parët.",
    },
  ],
  ctaTitle: "Doni një agjent kërkimi klientësh të ndërtuar për biznesin tuaj?",
};

export const leadAgent: Record<Locale, LeadAgentContent> = { en, sq };
