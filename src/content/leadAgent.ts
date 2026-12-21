// Landing page for the Client Researcher Agent (AI lead generation), in both
// languages. Target searches: "AI lead generation", "AI agent for customer
// research", "find B2B clients with AI" / "gjetja e klientëve me AI".
//
// Only describe what the agent really does. No user numbers, ratings or prices
// until they exist.

import type { Locale } from "@/i18n";
import type { Faq } from "./faq";
import { plans, usd } from "./plans";

export const leadAgentPath = "/ai-lead-generation";

const en = {
  seoTitle: "AI Lead Generation Agent – Find New Clients | Alice Blade",
  seoDescription:
    "AI lead generation agent that finds businesses matching your ideal customer, researches each one and drafts personal outreach. Join early access for free.",
  navLabel: "AI Lead Agent",
  breadcrumb: "AI lead generation",
  eyebrow: "Client Researcher Agent · Early access",
  title: "Find your next clients with an *AI lead generation agent*.",
  lead: "Tell the agent who your ideal customer is. It finds matching businesses, researches their website and social media, and prepares a personal first message for each one, ready for you to review and send.",
  ctaJoin: "Join early access",
  ctaDemo: "Book a free call",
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
  howTitle: "How AI lead generation works, step by step",
  steps: [
    {
      title: "Describe your ideal customer",
      text: "Business type, location, size and what you offer them, for example \"restaurants in Tirana without online booking\".",
    },
    {
      title: "The agent finds matching businesses",
      text: "It searches public sources such as Google listings, websites and social media, and builds a list of businesses that fit.",
    },
    {
      title: "It researches each business",
      text: "It reads each website and public social profile and writes a short summary of what the business does and where it could need you.",
    },
    {
      title: "It scores the fit and finds contacts",
      text: "Each lead gets a fit score with a one-line reason, plus the contact details the business publishes itself.",
    },
    {
      title: "You review, approve and send",
      text: "Every lead comes with a personal draft message. You edit what you want and decide who to contact. Nothing is sent without you.",
    },
  ],
  forEyebrow: "Who it's for",
  forTitle: "Built for businesses that *sell to other businesses*",
  audiences: [
    { title: "Small businesses", text: "Owners who sell to other businesses and have no time to search for new clients every week." },
    { title: "Agencies & freelancers", text: "Marketing, web, design and video studios looking for their next clients." },
    { title: "Real estate", text: "Agencies and developers looking for investors, companies relocating staff or local business partners." },
    { title: "B2B services", text: "Accountants, consultants, IT companies, suppliers and wholesalers that sell to other companies." },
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
  faqTitle: "Questions about AI lead generation",
  faqs: [
    {
      q: "What is AI lead generation?",
      a: "AI lead generation means using AI to do the research a salesperson would do by hand: finding businesses that match your ideal customer, studying them and preparing a personal first message. You review the results and decide who to contact.",
    },
    {
      q: "How is it different from buying a lead list?",
      a: "A bought list is a fixed set of contacts that is often out of date and shared with other buyers. The agent researches fresh, public information for your exact criteria every time you run it, and explains why each business fits.",
    },
    {
      q: "Which industries does it work for?",
      a: "Any business that sells to other businesses with a public presence online: agencies, B2B services, suppliers, real estate, software and more. You choose the business type and the area, in Albania or in other countries.",
    },
    {
      q: "Does it send messages automatically?",
      a: "No. The agent prepares the research and draft messages, and you approve and send them yourself. This keeps your outreach personal and under your control.",
    },
    {
      q: "Where does the data come from, and is it allowed?",
      a: "Only from information businesses publish themselves: websites, public social media profiles and public business listings. It does not buy or use private data. You remain responsible for following the email and privacy rules of the country you contact.",
    },
    {
      q: "How much does it cost?",
      a: `There is a free plan for your first month (full research and emails for ${plans.free.leads} potential clients, plus a basic Google Maps list of up to ${plans.free.basicLeads} more), and Pro at ${usd(plans.pro.priceUsd)} per month for up to ${plans.pro.leadsPerMonth} potential clients and ${plans.pro.emailsPerMonth} emails, with extra emails from ${usd(plans.pro.extraEmailFromUsd)} each. For larger volumes there is a custom plan. The agent is in development: join early access to be invited first.`,
    },
  ] satisfies Faq[],
  ctaTitle: "Want a lead research agent built for your business?",
  featuresIntro:
    "The Client Researcher Agent is AI automation for lead generation: it does the slow research part of sales, so you can spend your time talking to the businesses most likely to buy.",
  example: {
    eyebrow: "Example workflow",
    title: "A web agency in Tirana looking for restaurants",
    note: "An illustration of how a search works, not a client case.",
    steps: [
      { label: "You enter", text: "\"Restaurants and cafés in Tirana with no online booking on their website. I offer websites with table reservations.\"" },
      { label: "The agent finds", text: "Restaurants and cafés in Tirana from public listings, each with its website and social media profiles." },
      { label: "It researches", text: "It checks every website for a booking option and reads the Instagram profile, then notes which places post often but still take bookings only by phone." },
      { label: "You receive", text: "A list with a summary and fit score for each place, and a short message that mentions their busy Instagram and offers online booking. You pick who to contact." },
    ],
  },
  deliverables: {
    eyebrow: "What you receive",
    title: "Everything you need to start the conversation",
    items: [
      "A list of businesses that match your ideal customer",
      "Website, location and public contact details for each one",
      "A short summary of what each business does",
      "A fit score with the reason behind it",
      "A personal draft email or direct message for each lead",
      "An export of your research and drafted messages",
    ],
  },
  plans: {
    eyebrow: "Plans",
    title: "Start free. *Upgrade* when it brings you clients.",
    note: `Extra emails on Pro start from ${usd(plans.pro.extraEmailFromUsd)} each; the price rises with the length of the email and the number of follow-ups. Prices in US dollars. Plans open at launch, and early-access members are invited first.`,
    recommended: "Recommended",
    items: [
      {
        id: "free",
        name: "Free",
        price: usd(plans.free.priceUsd),
        period: "first month",
        text: "Try the agent on your own market for your first month, before you pay anything.",
        features: [
          `Full research on up to ${plans.free.leads} potential clients, with summary, fit score and public contacts`,
          `Up to ${plans.free.emails} personal emails drafted`,
          `A basic Google Maps search of up to ${plans.free.basicLeads} more potential clients: name, address, phone, website and rating, without detailed research or emails`,
        ],
        cta: { label: "Join early access", href: "#early-access" },
      },
      {
        id: "pro",
        name: "Pro",
        price: usd(plans.pro.priceUsd),
        period: "/ month",
        text: "For businesses that look for new clients every month.",
        features: [
          `Research up to ${plans.pro.leadsPerMonth} potential clients per month`,
          `Up to ${plans.pro.emailsPerMonth} personal emails per month`,
          `Extra emails from ${usd(plans.pro.extraEmailFromUsd)} each`,
          "Export your research and drafted messages",
        ],
        cta: { label: "Join early access", href: "#early-access" },
      },
      {
        id: "custom",
        name: "Custom",
        price: "On request",
        period: "",
        text: "For larger volumes or a lead research agent built around your own process.",
        features: [
          "Higher search and email volumes",
          "Your own criteria, sources and follow-up rules",
          "Connection to your CRM and email tools",
          "Set up together with you",
        ],
        cta: { label: "Contact us", href: "/contact" },
      },
    ],
  },

  related: {
    title: "Related pages",
    links: [
      { label: "AI agent development for businesses", path: "/work/ai-agents" },
      { label: "Digital marketing services", path: "/work/marketing" },
      { label: "Back to the home page", path: "/" },
    ],
  },
};

export type LeadAgentContent = typeof en;

const sq: LeadAgentContent = {
  seoTitle: "Gjenerim Klientësh me AI – Agjent AI | Alice Blade",
  seoDescription:
    "Gjenerim klientësh me AI: agjenti gjen biznese që i përshtaten klientit tuaj ideal, i studion dhe shkruan mesazhe personale. Regjistrohuni falas për akses.",
  navLabel: "Agjenti AI",
  breadcrumb: "Gjetja e klientëve me AI",
  eyebrow: "Client Researcher Agent · Akses i hershëm",
  title: "Gjenerim klientësh me AI: një *agjent AI për klientë të rinj*.",
  lead: "I tregoni agjentit kush është klienti juaj ideal. Ai gjen bizneset që përputhen, studion faqen e tyre të internetit dhe rrjetet sociale, dhe përgatit një mesazh të parë personal për secilin, gati që ju ta shqyrtoni dhe ta dërgoni.",
  ctaJoin: "Regjistrohu për akses",
  ctaDemo: "Rezervo takim falas",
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
  howTitle: "Si funksionon gjenerimi i klientëve me AI, hap pas hapi",
  steps: [
    {
      title: "Përshkruani klientin ideal",
      text: "Lloji i biznesit, vendndodhja, madhësia dhe çfarë u ofroni, për shembull \"restorante në Tiranë pa rezervim online\".",
    },
    {
      title: "Agjenti gjen bizneset që përputhen",
      text: "Kërkon në burime publike si Google, faqet e internetit dhe rrjetet sociale, dhe krijon një listë me bizneset që përshtaten.",
    },
    {
      title: "Studion çdo biznes",
      text: "Lexon faqen e internetit dhe profilet publike të secilit dhe shkruan një përmbledhje të shkurtër: çfarë bëjnë dhe ku mund t'ju duhen.",
    },
    {
      title: "Vlerëson përputhjen dhe gjen kontaktet",
      text: "Çdo klient i mundshëm merr një vlerësim përputhjeje me një arsye të shkurtër, si dhe kontaktet që vetë biznesi i publikon.",
    },
    {
      title: "Ju shqyrtoni, miratoni dhe dërgoni",
      text: "Çdo klient i mundshëm vjen me një mesazh personal në draft. Ju e ndryshoni dhe vendosni kë të kontaktoni. Asgjë nuk dërgohet pa ju.",
    },
  ],
  forEyebrow: "Për kë është",
  forTitle: "Për bizneset që *u shesin bizneseve të tjera*",
  audiences: [
    { title: "Biznese të vogla", text: "Pronarë që u shesin bizneseve të tjera dhe nuk kanë kohë të kërkojnë klientë të rinj çdo javë." },
    { title: "Agjenci & freelancerë", text: "Studio marketingu, web-i, dizajni dhe videoje që kërkojnë klientët e ardhshëm." },
    { title: "Pasuri të paluajtshme", text: "Agjenci imobiliare dhe ndërtues që kërkojnë investitorë, kompani që sistemojnë stafin ose partnerë biznesi vendas." },
    { title: "Shërbime B2B", text: "Kontabilistë, konsulentë, kompani IT, furnitorë dhe shitës me shumicë që u shesin kompanive të tjera." },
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
  faqTitle: "Pyetje për gjenerimin e klientëve me AI",
  faqs: [
    {
      q: "Çfarë është gjenerimi i klientëve me AI?",
      a: "Është përdorimi i inteligjencës artificiale për kërkimin që një shitës do ta bënte me dorë: gjetja e bizneseve që i përshtaten klientit tuaj ideal, studimi i tyre dhe përgatitja e një mesazhi të parë personal. Ju shqyrtoni rezultatet dhe vendosni kë të kontaktoni.",
    },
    {
      q: "Si ndryshon nga blerja e një liste kontaktesh?",
      a: "Një listë e blerë është një grup i fiksuar kontaktesh, shpesh i vjetruar dhe i ndarë me blerës të tjerë. Agjenti kërkon informacion të freskët dhe publik sipas kritereve tuaja sa herë e përdorni, dhe shpjegon pse çdo biznes përshtatet.",
    },
    {
      q: "Për cilat sektorë funksionon?",
      a: "Për çdo biznes që u shet bizneseve të tjera me prani publike në internet: agjenci, shërbime B2B, furnitorë, pasuri të paluajtshme, softuer dhe më shumë. Ju zgjidhni llojin e biznesit dhe zonën, në Shqipëri ose jashtë saj.",
    },
    {
      q: "A i dërgon mesazhet automatikisht?",
      a: "Jo. Agjenti përgatit kërkimin dhe mesazhet draft, ndërsa ju i miratoni dhe i dërgoni vetë. Kështu komunikimi mbetet personal dhe nën kontrollin tuaj.",
    },
    {
      q: "Nga vjen informacioni dhe a lejohet?",
      a: "Vetëm nga informacioni që bizneset e publikojnë vetë: faqet e internetit, profilet publike në rrjetet sociale dhe listat publike të bizneseve. Nuk blen dhe nuk përdor të dhëna private. Ju mbetet përgjegjësia të respektoni rregullat për email-et dhe privatësinë në vendin ku kontaktoni.",
    },
    {
      q: "Sa kushton?",
      a: `Ka një paketë falas për muajin e parë (kërkim i plotë dhe email-e për ${plans.free.leads} klientë të mundshëm, plus një listë bazë nga Google Maps me deri në ${plans.free.basicLeads} të tjerë), dhe Pro me ${usd(plans.pro.priceUsd)} në muaj për deri në ${plans.pro.leadsPerMonth} klientë të mundshëm dhe ${plans.pro.emailsPerMonth} email-e, me email-e shtesë nga ${usd(plans.pro.extraEmailFromUsd)} secili. Për volume më të mëdha ka një paketë të personalizuar. Agjenti është në zhvillim: regjistrohuni për akses të hershëm që të ftoheni të parët.`,
    },
  ],
  ctaTitle: "Doni një agjent kërkimi klientësh të ndërtuar për biznesin tuaj?",
  featuresIntro:
    "Client Researcher Agent është automatizim me AI për gjenerimin e klientëve: bën pjesën e ngadaltë të kërkimit, që ju ta kaloni kohën duke folur me bizneset që ka më shumë gjasa të blejnë.",
  example: {
    eyebrow: "Shembull pune",
    title: "Një agjenci web-i në Tiranë që kërkon restorante",
    note: "Një ilustrim se si funksionon një kërkim, jo rast i një klienti.",
    steps: [
      { label: "Ju shkruani", text: "\"Restorante dhe kafene në Tiranë pa rezervim online në faqen e tyre. Unë ofroj faqe interneti me rezervim tavolinash.\"" },
      { label: "Agjenti gjen", text: "Restorante dhe kafene në Tiranë nga listat publike, secili me faqen e internetit dhe profilet në rrjetet sociale." },
      { label: "Studion", text: "Kontrollon nëse çdo faqe ka mundësi rezervimi dhe lexon profilin në Instagram, pastaj shënon vendet që postojnë shpesh, por rezervimet i marrin ende vetëm me telefon." },
      { label: "Ju merrni", text: "Një listë me përmbledhje dhe vlerësim për çdo vend, dhe një mesazh të shkurtër që përmend Instagramin e tyre aktiv dhe ofron rezervimin online. Ju zgjidhni kë të kontaktoni." },
    ],
  },
  deliverables: {
    eyebrow: "Çfarë merrni",
    title: "Gjithçka që ju duhet për të nisur bisedën",
    items: [
      "Një listë me biznese që i përshtaten klientit tuaj ideal",
      "Faqen e internetit, vendndodhjen dhe kontaktet publike të secilit",
      "Një përmbledhje të shkurtër se çfarë bën çdo biznes",
      "Një vlerësim përputhjeje me arsyen përkatëse",
      "Një email ose mesazh personal në draft për çdo klient të mundshëm",
      "Eksport i kërkimit dhe i mesazheve për CRM-në tuaj",
    ],
  },
  plans: {
    eyebrow: "Paketat",
    title: "Filloni falas. *Kaloni në Pro* kur ju sjell klientë.",
    note: `Email-et shtesë në Pro fillojnë nga ${usd(plans.pro.extraEmailFromUsd)} secili; çmimi rritet sipas gjatësisë së email-it dhe numrit të mesazheve ndjekëse. Çmimet janë në dollarë amerikanë. Paketat hapen me nisjen, dhe anëtarët e aksesit të hershëm ftohen të parët.`,
    recommended: "E rekomanduar",
    items: [
      {
        id: "free",
        name: "Falas",
        price: usd(plans.free.priceUsd),
        period: "muaji i parë",
        text: "Provojeni agjentin në tregun tuaj gjatë muajit të parë, para se të paguani diçka.",
        features: [
          `Kërkim i plotë për deri në ${plans.free.leads} klientë të mundshëm, me përmbledhje, vlerësim përputhjeje dhe kontakte publike`,
          `Deri në ${plans.free.emails} email-e personale në draft`,
          `Një kërkim bazë në Google Maps për deri në ${plans.free.basicLeads} klientë të tjerë të mundshëm: emri, adresa, telefoni, faqja e internetit dhe vlerësimi, pa kërkim të detajuar dhe pa email-e`,
        ],
        cta: { label: "Regjistrohu për akses", href: "#early-access" },
      },
      {
        id: "pro",
        name: "Pro",
        price: usd(plans.pro.priceUsd),
        period: "/ muaj",
        text: "Për bizneset që kërkojnë klientë të rinj çdo muaj.",
        features: [
          `Kërkim deri në ${plans.pro.leadsPerMonth} klientë të mundshëm në muaj`,
          `Deri në ${plans.pro.emailsPerMonth} email-e personale në muaj`,
          `Email-e shtesë nga ${usd(plans.pro.extraEmailFromUsd)} secili`,
          "Eksport i kërkimit dhe i mesazheve të shkruara",
        ],
        cta: { label: "Regjistrohu për akses", href: "#early-access" },
      },
      {
        id: "custom",
        name: "E personalizuar",
        price: "Me kërkesë",
        period: "",
        text: "Për volume më të mëdha ose një agjent kërkimi klientësh i ndërtuar sipas procesit tuaj.",
        features: [
          "Më shumë kërkime dhe email-e",
          "Kriteret, burimet dhe rregullat tuaja të ndjekjes",
          "Lidhje me CRM-në dhe mjetet tuaja të email-it",
          "Konfigurim së bashku me ju",
        ],
        cta: { label: "Na kontaktoni", href: "/contact" },
      },
    ],
  },

  related: {
    title: "Faqe të lidhura",
    links: [
      { label: "Inteligjenca artificiale për bizneset: 7 mënyra praktike", path: "/blog/inteligjenca-artificiale-per-bizneset" },
      { label: "Zhvillim agjentësh AI për biznese", path: "/work/ai-agents" },
      { label: "Agjenci marketingu dixhital në Tiranë", path: "/work/marketing" },
      { label: "Kthehu në kryefaqe", path: "/" },
    ],
  },
};

export const leadAgent: Record<Locale, LeadAgentContent> = { en, sq };
