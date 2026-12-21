// Interface text in both languages: buttons, labels, headings and page copy
// that is not part of the pillars, services or FAQ lists.
//
// In strings, *word* is shown in copper italics (headings) or in bold (body text).

import type { Locale } from "@/i18n";

const en = {
  site: {
    roles: ["Digital Marketing", "Influencer & Content", "AI Lead Generation"],
    tagline: "Content that gets seen. AI that does the work. Marketing that brings clients.",
    description:
      "Alice Blade offers digital marketing, influencer marketing and AI lead generation for businesses in Tirana, Albania and beyond that want more customers.",
    // Service area: keep this wording identical everywhere (and on the Google Business Profile).
    serviceArea: "Tirana, Albania",
    location: "Based in Tirana, Albania · Remote projects welcome",
  },
  nav: [
    { label: "Influencer", path: "/work/content-creation" },
    { label: "AI Agents", path: "/work/ai-agents" },
    { label: "Marketing", path: "/work/marketing" },
    { label: "AI Lead Agent", path: "/ai-lead-generation" },
    { label: "Services", path: "/services" },
    { label: "About", path: "/about" },
  ],
  /** Extra footer links that are not in the main menu. */
  footerExtra: [{ label: "Digital marketing agency in Tirana", path: "/work/marketing" }] as { label: string; path: string }[],
  /** Sentence with a link to the local marketing page (Albanian only). */
  marketingLink: {
    before: "Looking for a ",
    anchor: "digital marketing agency in Tirana",
    after: " that handles social media, ads and reporting? See what's included, what you get in the first 30 days and how pricing works.",
  } as { before: string; anchor: string; after: string } | null,
  common: {
    contact: "Contact",
    bookCall: "Book a free call",
    email: "Email",
    phone: "Phone",
    home: "Home",
    logoLabel: "home",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mainNav: "Main",
    mobileNav: "Mobile",
    switchLabel: "Shqip",
    switchAria: "Shiko këtë faqe në shqip",
    explore: "Explore",
    getInTouch: "Get in touch",
    rights: "All rights reserved.",
    viewProjects: "View projects",
    showPhoto: "Show photo",
    faqEyebrow: "FAQ",
    faqTitle: "Common questions",
  },
  slides: [
    "Alice Blade, content creator and AI agent developer",
    "Alice Blade in a grey blazer in her studio",
    "Alice Blade in profile, wearing a grey blazer",
    "Alice Blade standing in her office",
  ],
  cta: {
    eyebrow: "Work with Alice",
    title: "Let's bring you more customers.",
    text: "Tell me about your business and what you want to achieve. The first call is free, and you'll leave with clear next steps either way.",
    orCall: "Or call",
  },
  reviews: { eyebrow: "Client reviews", title: "What clients say", outOf: "out of 5 stars" },
  home: {
    seeWork: "See my work",
    nowBuilding: "Now building",
    nowBuildingName: "Client Researcher Agent",
    workEyebrow: "What I do",
    workTitle: "Three skills. *One goal:* more customers for you.",
    workHint: "Hover over an area to see the details. Click to see the projects.",
    aboutEyebrow: "About Alice",
    aboutTitle: "Creative enough to make people stop scrolling. Technical enough to automate what comes next.",
    aboutText:
      "Most businesses hire a content creator, a developer and a marketer, then spend their time making them work together. I do all three from Tirana, Albania, so your content, your tools and your campaigns are built as one system with one purpose: bringing you customers.",
    aboutImageAlt: "Alice Blade, content creator and AI agent developer based in Tirana, wearing a grey suit",
    aboutLink: "More about me",
    servicesEyebrow: "Services",
    servicesTitle: "How we can work together",
    allServices: "All services & process",
    seeExamples: "See examples",
    step: "Step",
    faqTitle: "Questions, answered",
  },
  about: {
    eyebrow: "About",
    title: "Hi, I'm Alice. I help businesses *get found* and *get chosen*.",
    lead: "I work where creativity meets technology: making content people want to watch, and building AI that turns that attention into real conversations with customers.",
    paragraphs: [
      "As a content creator, I know what makes someone stop scrolling. As an AI agent developer, I build tools that take repetitive work off your plate, from researching potential clients to drafting the first message. As a marketer, I connect the two into campaigns that are measured on one thing: new customers.",
      "Most businesses juggle a content creator, a developer and an agency, and spend their time making them work together. With me, it is one person, one plan and one system, so nothing gets lost in between.",
      "I am based in *Tirana, Albania*. I meet businesses in Tirana in person, and work remotely with clients in the rest of Albania and abroad, with calls scheduled around their time zone.",
      "My current project is the *Client Researcher Agent*, part of the Appamora business suite. It finds potential customers by business type, studies their online presence, and prepares personalised outreach ready to send.",
    ],
    imageAlts: [
      "Portrait of Alice Blade, content creator, AI agent developer and marketing strategist",
      "Alice Blade in profile, wearing a grey blazer",
      "Alice Blade standing in a grey suit in her studio",
    ],
    valuesTitle: "How I work",
    values: [
      {
        title: "Results over vanity",
        text: "Likes are nice. Customers pay the bills. Every piece of work is measured on what it brings to your business.",
      },
      {
        title: "Clear and honest",
        text: "Plain language, fixed proposals and regular reports. You always know what is happening and why.",
      },
      {
        title: "Built to last",
        text: "Content systems, AI agents and campaigns that keep working after the launch, and that your team can run.",
      },
    ],
    whoEyebrow: "Who I work with",
    whoTitle: "Businesses that want more customers, not more busywork",
    whoText:
      "My clients are usually small and medium-sized businesses without a full marketing team. They need someone who can plan the content, build the tools and run the campaigns, and explain every step in plain language.",
    audiences: [
      {
        title: "Local businesses in Tirana",
        text: "Shops, clinics, restaurants, studios and agencies that want to be found online and turn followers into paying customers. We can meet in person and film on location.",
      },
      {
        title: "Founders & personal brands",
        text: "Experts and business owners whose knowledge should bring in clients, through consistent content and a clear online presence.",
      },
      {
        title: "Small teams elsewhere",
        text: "Companies in the rest of Albania and abroad that need content, an AI agent or a campaign, run remotely with regular calls.",
      },
    ],
  },
  services: {
    eyebrow: "Services",
    title: "Content, AI agents and marketing, built to work together.",
    text: "Pick one service or combine them. Every engagement starts with a free call and a fixed proposal.",
    price: "Price",
    processEyebrow: "Process",
    processTitle: "How a project runs",
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's talk about your next customers.",
    text: "The first call is free and there is no obligation. Based in Tirana, Albania, and available for remote projects. Tell me where you are now and where you want to be.",
    emailSubject: "Free discovery call",
    writeMe: "Write to me →",
    callMe: "Call me →",
    bookOnline: "Book online",
    pickTime: "Pick a time for your free call",
    openCalendar: "Open the calendar →",
    follow: "Follow",
    serviceArea: "Service area",
    serviceAreaNote: "In-person meetings in Tirana. Remote projects welcome across Albania and abroad.",
    callTitle: "What happens on the free call",
    callText:
      "The discovery call takes about 30 minutes, by phone or video, or in person in Tirana. We talk about your business, your customers and what you want to achieve in the next few months. I ask what you have tried so far and share first ideas on where content, an AI agent or marketing could help most. There is no sales pitch and no obligation: you leave with clear next steps either way.",
    nextTitle: "What happens next",
    steps: [
      "Send a short message about your business and your goal.",
      "I reply within one working day to schedule a free 30-minute call.",
      "You receive a clear proposal with scope, timeline and price.",
    ],
    asideTitle: "To get the most from our first call",
    asideIntro: "Include a few lines about:",
    prep: [
      "What your business does and who your customers are",
      "What you want help with: content, an AI agent, marketing, or all three",
      "Your goal for the next 3–6 months",
      "Your timeline and rough budget",
    ],
    responseLabel: "Response time",
    responseValue: "Within one working day",
  },
  work: {
    allWork: "← All work",
    whoEyebrow: "Who it's for",
    problemsTitle: "Problems this solves",
    howEyebrow: "How it works",
    howTitle: "From first call to results",
    projectsEyebrow: "Selected projects",
    projectsTitle: "Recent work",
    caseTitle: "Case studies are being prepared.",
    caseText: (area: string) =>
      `Detailed write-ups of recent ${area.toLowerCase()} work will be published here soon. Ask for examples on a free call.`,
    result: "Result:",
    exploreMore: "Explore more",
  },
  notFound: { title: "This page doesn't exist.", back: "Back to home" },
};

export type Ui = typeof en;

const sq: Ui = {
  site: {
    roles: ["Marketing Dixhital", "Influencer & Përmbajtje", "Klientë të Rinj me AI"],
    tagline: "Përmbajtje që shihet. AI që e bën punën. Marketing që sjell klientë.",
    description:
      "Alice Blade ofron marketing dixhital, influencer marketing dhe gjetjen e klientëve me AI për biznese në Tiranë, Shqipëri dhe më gjerë që duan më shumë klientë.",
    serviceArea: "Tiranë, Shqipëri",
    location: "Me bazë në Tiranë, Shqipëri · Pranoj edhe projekte në distancë",
  },
  nav: [
    { label: "Influencer", path: "/work/content-creation" },
    { label: "Agjentë AI", path: "/work/ai-agents" },
    { label: "Marketing", path: "/work/marketing" },
    { label: "Gjej Klientë", path: "/ai-lead-generation" },
    { label: "Shërbime", path: "/services" },
    { label: "Rreth meje", path: "/about" },
  ],
  footerExtra: [
    { label: "Agjenci marketingu në Tiranë", path: "/work/marketing" },
    { label: "Blog", path: "/blog" },
  ],
  marketingLink: {
    before: "Kërkoni një ",
    anchor: "agjenci marketingu në Tiranë",
    after: " që merret me rrjetet sociale, reklamat dhe raportet? Shihni si punojmë, çfarë merrni në 30 ditët e para dhe si caktohet çmimi.",
  },
  common: {
    contact: "Kontakt",
    bookCall: "Rezervo takim falas",
    email: "Email",
    phone: "Telefon",
    home: "Kryefaqja",
    logoLabel: "kryefaqja",
    openMenu: "Hap menunë",
    closeMenu: "Mbyll menunë",
    mainNav: "Kryesore",
    mobileNav: "Celular",
    switchLabel: "English",
    switchAria: "View this page in English",
    explore: "Eksploro",
    getInTouch: "Më kontaktoni",
    rights: "Të gjitha të drejtat e rezervuara.",
    viewProjects: "Shiko projektet",
    showPhoto: "Shfaq foton",
    faqEyebrow: "Pyetje",
    faqTitle: "Pyetjet më të shpeshta",
  },
  slides: [
    "Alice Blade, krijuese përmbajtjeje dhe zhvilluese agjentësh AI",
    "Alice Blade me xhaketë gri në studion e saj",
    "Alice Blade në profil, me xhaketë gri",
    "Alice Blade në këmbë në zyrën e saj",
  ],
  cta: {
    eyebrow: "Punoni me Alice",
    title: "Le t'ju sjellim më shumë klientë.",
    text: "Më tregoni për biznesin tuaj dhe çfarë doni të arrini. Telefonata e parë është falas, dhe në çdo rast largoheni me hapa të qartë.",
    orCall: "Ose telefononi në",
  },
  reviews: { eyebrow: "Vlerësime nga klientët", title: "Çfarë thonë klientët", outOf: "nga 5 yje" },
  home: {
    seeWork: "Shiko punën time",
    nowBuilding: "Po ndërtoj tani",
    nowBuildingName: "Client Researcher Agent",
    workEyebrow: "Çfarë bëj",
    workTitle: "Tri aftësi. *Një qëllim:* më shumë klientë për ju.",
    workHint: "Kaloni miun mbi një fushë për të parë detajet. Klikoni për të parë projektet.",
    aboutEyebrow: "Rreth Alice",
    aboutTitle: "Aq krijuese sa njerëzit ndalojnë së lëvizuri ekranin. Aq teknike sa të automatizoj atë që vjen më pas.",
    aboutText:
      "Shumica e bizneseve punësojnë një krijues përmbajtjeje, një programues dhe një marketer, e pastaj harxhojnë kohë që t'i bëjnë të punojnë së bashku. Unë i bëj të tria nga Tirana, ndaj përmbajtja, mjetet dhe fushatat tuaja ndërtohen si një sistem i vetëm me një qëllim: t'ju sjellin klientë.",
    aboutImageAlt: "Alice Blade, krijuese përmbajtjeje dhe zhvilluese agjentësh AI në Tiranë, me kostum gri",
    aboutLink: "Më shumë për mua",
    servicesEyebrow: "Shërbime",
    servicesTitle: "Si mund të punojmë bashkë",
    allServices: "Të gjitha shërbimet & procesi",
    seeExamples: "Shiko shembuj",
    step: "Hapi",
    faqTitle: "Pyetje dhe përgjigje",
  },
  about: {
    eyebrow: "Rreth meje",
    title: "Përshëndetje, jam Alice. I ndihmoj bizneset të *gjenden* dhe të *zgjidhen*.",
    lead: "Punoj aty ku kreativiteti takon teknologjinë: krijoj përmbajtje që njerëzit duan ta shohin dhe ndërtoj AI që e kthen atë vëmendje në biseda të vërteta me klientë.",
    paragraphs: [
      "Si krijuese përmbajtjeje, e di çfarë e bën dikë të ndalojë së lëvizuri ekranin. Si zhvilluese agjentësh AI, ndërtoj mjete që ju heqin punën e përsëritur, nga kërkimi i klientëve të mundshëm deri te shkrimi i mesazhit të parë. Si eksperte marketingu, i lidh të dyja në fushata që maten me një gjë: klientë të rinj.",
      "Shumica e bizneseve mbajnë njëkohësisht një krijues përmbajtjeje, një programues dhe një agjenci, dhe harxhojnë kohë që t'i bëjnë të punojnë bashkë. Me mua është një person, një plan dhe një sistem, ndaj asgjë nuk humbet në mes.",
      "Jam me bazë në *Tiranë, Shqipëri*. Bizneset në Tiranë i takoj personalisht, dhe punoj në distancë me klientë në pjesën tjetër të Shqipërisë dhe jashtë saj, me takime në orarin që u përshtatet atyre.",
      "Projekti im aktual është *Client Researcher Agent*, pjesë e paketës së biznesit Appamora. Ai gjen klientë të mundshëm sipas llojit të biznesit, studion praninë e tyre online dhe përgatit mesazhe të personalizuara, gati për t'u dërguar.",
    ],
    imageAlts: [
      "Portret i Alice Blade, krijuese përmbajtjeje, zhvilluese agjentësh AI dhe eksperte marketingu",
      "Alice Blade në profil, me xhaketë gri",
      "Alice Blade në këmbë me kostum gri në studion e saj",
    ],
    valuesTitle: "Si punoj",
    values: [
      {
        title: "Rezultate, jo shifra boshe",
        text: "Pëlqimet janë të bukura. Klientët paguajnë faturat. Çdo punë matet me atë që i sjell biznesit tuaj.",
      },
      {
        title: "Qartë dhe ndershëm",
        text: "Gjuhë e thjeshtë, propozime me çmim fiks dhe raporte të rregullta. E dini gjithmonë çfarë po ndodh dhe pse.",
      },
      {
        title: "Ndërtuar për të zgjatur",
        text: "Sisteme përmbajtjeje, agjentë AI dhe fushata që vazhdojnë të punojnë pas nisjes, dhe që ekipi juaj mund t'i drejtojë.",
      },
    ],
    whoEyebrow: "Me kë punoj",
    whoTitle: "Biznese që duan më shumë klientë, jo më shumë punë të kotë",
    whoText:
      "Klientët e mi zakonisht janë biznese të vogla dhe të mesme pa një ekip të plotë marketingu. Atyre u duhet dikush që planifikon përmbajtjen, ndërton mjetet dhe drejton fushatat, dhe që e shpjegon çdo hap në gjuhë të thjeshtë.",
    audiences: [
      {
        title: "Biznese vendase në Tiranë",
        text: "Dyqane, klinika, restorante, studio dhe agjenci që duan të gjenden online dhe t'i kthejnë ndjekësit në klientë që paguajnë. Mund të takohemi personalisht dhe të filmojmë në vend.",
      },
      {
        title: "Sipërmarrës & brande personale",
        text: "Ekspertë dhe pronarë biznesi, njohuritë e të cilëve duhet të sjellin klientë, përmes përmbajtjes së rregullt dhe një prezence të qartë online.",
      },
      {
        title: "Ekipe të vogla kudo",
        text: "Kompani në pjesën tjetër të Shqipërisë dhe jashtë saj që kanë nevojë për përmbajtje, një agjent AI ose një fushatë, të drejtuar në distancë me takime të rregullta.",
      },
    ],
  },
  services: {
    eyebrow: "Shërbime",
    title: "Përmbajtje, agjentë AI dhe marketing, të ndërtuara për të punuar së bashku.",
    text: "Zgjidhni një shërbim ose kombinojini. Çdo bashkëpunim nis me një telefonatë falas dhe një propozim me çmim fiks.",
    price: "Çmimi",
    processEyebrow: "Procesi",
    processTitle: "Si zhvillohet një projekt",
  },
  contact: {
    eyebrow: "Kontakt",
    title: "Le të flasim për klientët tuaj të ardhshëm.",
    text: "Telefonata e parë është falas dhe pa asnjë detyrim. Me bazë në Tiranë, Shqipëri, dhe e disponueshme për projekte në distancë. Më tregoni ku jeni sot dhe ku doni të arrini.",
    emailSubject: "Telefonatë falas njohjeje",
    writeMe: "Më shkruani →",
    callMe: "Më telefononi →",
    bookOnline: "Rezervim online",
    pickTime: "Zgjidhni një orar për telefonatën falas",
    openCalendar: "Hapni kalendarin →",
    follow: "Më ndiqni",
    serviceArea: "Zona e shërbimit",
    serviceAreaNote: "Takime personale në Tiranë. Projektet në distancë janë të mirëpritura në gjithë Shqipërinë dhe jashtë saj.",
    callTitle: "Çfarë ndodh në telefonatën falas",
    callText:
      "Telefonata e njohjes zgjat rreth 30 minuta, me telefon, video ose personalisht në Tiranë. Flasim për biznesin, klientët dhe atë që doni të arrini në muajt në vijim. Ju pyes çfarë keni provuar deri tani dhe ndaj idetë e para se ku mund të ndihmojë më shumë përmbajtja, një agjent AI ose marketingu. Nuk ka presion shitjeje dhe asnjë detyrim: në çdo rast largoheni me hapa të qartë.",
    nextTitle: "Çfarë ndodh më pas",
    steps: [
      "Dërgoni një mesazh të shkurtër për biznesin dhe objektivin tuaj.",
      "Ju përgjigjem brenda një dite pune për të caktuar një telefonatë falas 30-minutëshe.",
      "Merrni një propozim të qartë me qëllimin, afatin dhe çmimin.",
    ],
    asideTitle: "Për të përfituar sa më shumë nga telefonata e parë",
    asideIntro: "Shkruani disa rreshta për:",
    prep: [
      "Çfarë bën biznesi juaj dhe kush janë klientët tuaj",
      "Për çfarë doni ndihmë: përmbajtje, një agjent AI, marketing ose të tria",
      "Objektivin tuaj për 3–6 muajt e ardhshëm",
      "Afatin dhe buxhetin e përafërt",
    ],
    responseLabel: "Koha e përgjigjes",
    responseValue: "Brenda një dite pune",
  },
  work: {
    allWork: "← Të gjitha punët",
    whoEyebrow: "Për kë është",
    problemsTitle: "Problemet që zgjidh",
    howEyebrow: "Si funksionon",
    howTitle: "Nga telefonata e parë te rezultatet",
    projectsEyebrow: "Projekte të zgjedhura",
    projectsTitle: "Punë të fundit",
    caseTitle: "Rastet e studimit po përgatiten.",
    caseText: () =>
      "Përshkrime të detajuara të punëve të fundit në këtë fushë do të publikohen këtu së shpejti. Kërkoni shembuj gjatë një telefonate falas.",
    result: "Rezultati:",
    exploreMore: "Eksploroni më shumë",
  },
  notFound: { title: "Kjo faqe nuk ekziston.", back: "Kthehu në kryefaqe" },
};

export const ui: Record<Locale, Ui> = { en, sq };
