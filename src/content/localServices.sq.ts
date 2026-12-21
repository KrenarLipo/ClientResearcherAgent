// Albanian local service pages. They are the Albanian versions of the English
// work pages (see localizedPaths in src/i18n.ts):
//   /work/marketing         ↔ /sq/agjenci-marketingu
//   /work/content-creation  ↔ /sq/influencer-marketing
//
// Target searches: "agjenci marketingu", "marketing dixhital",
// "influencer marketing", "influencer shqiptare". No invented results or clients.

import type { Faq } from "./faq";

export type LocalService = {
  /** Shared (English) path; the Albanian address comes from localePath(). */
  path: string;
  serviceName: string;
  serviceType: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  title: string;
  lead: string;
  image: string;
  imageAlt: string;
  introTitle: string;
  intro: string[];
  includesTitle: string;
  includes: { title: string; text: string; example?: string }[];
  /** Optional extra sections (used by the marketing page). */
  audience?: { title: string; items: { title: string; text: string }[] };
  first30?: { title: string; intro: string; items: { time: string; title: string; text: string }[] };
  pricing?: { title: string; paragraphs: string[] };
  proof?: { title: string; intro: string; items: { label: string; title: string; text: string; path: string; lang?: "en" }[] };
  processTitle: string;
  process: { title: string; time: string; text: string }[];
  resultsTitle: string;
  results: string[];
  faqTitle: string;
  faqs: Faq[];
  englishLink: string;
  related: { label: string; path: string };
  ctaTitle: string;
};

export const localServicesSq: Record<"marketing" | "influencer", LocalService> = {
  marketing: {
    path: "/work/marketing",
    serviceName: "Agjenci marketingu dixhital në Tiranë",
    serviceType: "Marketing dixhital",
    seoTitle: "Agjenci Marketingu Dixhital në Tiranë | Alice Blade",
    seoDescription:
      "Agjenci marketingu në Tiranë për marketing dixhital që sjell klientë: rrjete sociale, reklama në Meta e TikTok, faqe uljeje dhe raporte të qarta çdo muaj.",
    eyebrow: "Marketing dixhital · Tiranë",
    title: "Agjenci marketingu në Tiranë për *marketing dixhital* që sjell klientë",
    lead: "Strategji, rrjete sociale, reklama me pagesë dhe faqe që shesin, të lidhura në një sistem të vetëm. Për biznese në Tiranë dhe në gjithë Shqipërinë që duan klientë, jo vetëm pëlqime.",
    image: "/images/topics/marketing.jpg",
    imageAlt: "Tavolinë marketingu me tablet që tregon një grafik rritjeje, një moodboard fushate dhe një skicë funneli shitjesh",
    introTitle: "Çfarë do të thotë marketing dixhital për biznesin tuaj",
    intro: [
      "Shumë biznese në Shqipëri e nisin marketingun dixhital me një post të sponsorizuar herë pas here dhe me shpresën se diçka do të ndodhë. Ndonjëherë funksionon, por zakonisht askush nuk e di pse, dhe paratë për reklama shpenzohen pa një plan.",
      "Një agjenci marketingu duhet t'ju japë të kundërtën: një plan të qartë, mesazhe që u flasin klientëve tuaj të vërtetë dhe shifra që tregojnë sa klientë sjell çdo kanal. Puna jonë fillon nga pyetja më e thjeshtë: kush janë klientët tuaj dhe ku i gjejmë? Vetëm pastaj zgjedhim platformat, formatet dhe buxhetin.",
      "Nëse po kërkoni një agjensi marketingu në Tiranë, siç e shkruajnë shpesh, kjo faqe ju tregon saktë çfarë bëjmë, si punojmë, çfarë merrni në 30 ditët e para dhe si caktohet çmimi, që të vendosni para se të na telefononi.",
    ],
    includesTitle: "Çfarë përfshin shërbimi",
    includes: [
      {
        title: "Strategji dhe pozicionim",
        text: "Përcaktojmë klientin ideal, çfarë ju dallon nga konkurrentët dhe mesazhin kryesor. Ky është baza për çdo post, reklamë dhe faqe.",
        example: "Shembull: një klinikë estetike që u flet të gjithëve vendos të fokusohet te gratë 30–45 vjeç në Tiranë që kërkojnë trajtime pa operacion.",
      },
      {
        title: "Marketing në rrjete sociale",
        text: "Plan mujor për Instagram, Facebook, TikTok dhe LinkedIn, me formate që funksionojnë për tregun shqiptar: video të shkurtra, karusele dhe histori.",
        example: "Shembull: një restorant poston dy Reels në javë nga kuzhina dhe një karusel me menunë e ditës, në vend të fotove të rastësishme.",
      },
      {
        title: "Reklama me pagesë",
        text: "Fushata në Meta (Facebook dhe Instagram), TikTok dhe Google, me audienca të ndërtuara mbi klientët tuaj dhe teste të vazhdueshme të reklamave.",
        example: "Shembull: një shkollë gjuhësh teston tre reklama për kurset e verës dhe e çon buxhetin te ajo që sjell më shumë regjistrime.",
      },
      {
        title: "Faqe uljeje dhe funnel shitjesh",
        text: "Faqe të thjeshta që e kthejnë vizitorin në kontakt: një ofertë e qartë, një formular ose një buton për WhatsApp, dhe ndjekje me email.",
        example: "Shembull: një agjenci imobiliare krijon një faqe për një projekt të ri banimi, ku vizitori lë numrin për të marrë planimetritë.",
      },
      {
        title: "Email marketing",
        text: "Sekuenca automatike për klientët e rinj dhe për ata që nuk kanë blerë ende, që biseda të mos humbasë pas kontaktit të parë.",
        example: "Shembull: kush shkarkon katalogun e një dyqani mobiljesh merr pas tre ditësh një email me projektet më të kërkuara dhe një ftesë në showroom.",
      },
      {
        title: "Raporte të qarta",
        text: "Një raport i thjeshtë çdo muaj: sa kushtoi, sa kontakte erdhën, nga cili kanal dhe çfarë ndryshojmë muajin tjetër.",
        example: "Shembull: raporti tregon se Instagram sjell kontakte më lirë se Facebook, prandaj muajin tjetër buxheti zhvendoset atje.",
      },
    ],
    audience: {
      title: "Për kë është ky shërbim",
      items: [
        {
          title: "Biznese vendase në Tiranë",
          text: "Restorante, klinika, salone, dyqane dhe shkolla që duan më shumë klientë nga qyteti, jo vetëm më shumë ndjekës.",
        },
        {
          title: "Biznese që u shesin bizneseve të tjera",
          text: "Kompani shërbimesh, furnitorë dhe firma IT që kanë nevojë për kontakte të reja çdo muaj dhe një proces të qartë shitjeje.",
        },
        {
          title: "Pasuri të paluajtshme dhe ndërtim",
          text: "Agjenci dhe ndërtues që duan të gjejnë blerës ose qiramarrës për projekte të reja, në Shqipëri dhe në diasporë.",
        },
        {
          title: "Biznese që kanë provuar pa rezultat",
          text: "Nëse keni paguar për postime të sponsorizuara ose për një agjenci tjetër dhe nuk e dini çfarë solli, fillojmë me një analizë të qartë të asaj që është bërë.",
        },
      ],
    },
    first30: {
      title: "Çfarë merrni në 30 ditët e para",
      intro: "Muaji i parë ka një qëllim: të ndërtojë bazën dhe të nisë testet e para, që nga muaji i dytë të punojmë me të dhëna të vërteta.",
      items: [
        {
          time: "Ditët 1–7",
          title: "Analizë dhe objektiva",
          text: "Një përmbledhje me shkrim e profileve, reklamave të mëparshme dhe tre konkurrentëve kryesorë, plus objektivat e muajit në numra që mund të maten.",
        },
        {
          time: "Ditët 8–14",
          title: "Plani dhe materialet",
          text: "Kalendari i përmbajtjes për muajin, tekstet dhe idetë për video, dhe strukturat e para të fushatave, gati për miratimin tuaj.",
        },
        {
          time: "Ditët 15–21",
          title: "Nisja",
          text: "Publikimet e para dhe fushatat me pagesë nisin. Lidhim matjen e kontakteve, që çdo mesazh, telefonatë ose formular të numërohet.",
        },
        {
          time: "Ditët 22–30",
          title: "Raporti i parë",
          text: "Një raport i shkurtër me shifrat e para, çfarë po funksionon, çfarë ndalojmë dhe plani për muajin e dytë.",
        },
      ],
    },
    pricing: {
      title: "Sa kushton",
      paragraphs: [
        "Puna jonë paguhet me një tarifë fikse mujore, që e shihni të shkruar në propozim para se të filloni. Tarifa varet nga numri i kanaleve, sasia e përmbajtjes dhe nëse ju duhen faqe uljeje ose email marketing.",
        "Buxheti i reklamave është veçmas: e paguani direkt te Meta, TikTok ose Google, nga llogaria e biznesit tuaj, dhe e vendosni ju. Kështu e dini gjithmonë saktë sa shkon për reklama dhe sa për punën tonë.",
        "Pas takimit falas merrni një propozim me çmim të saktë. Pa kontrata të gjata: shumica e bashkëpunimeve vazhdojnë muaj pas muaji.",
      ],
    },
    proof: {
      title: "Puna jonë",
      intro: "Publikojmë vetëm punë të vërtetë, me lejen e klientëve. Studimet e plota të rasteve të marketingut po përgatiten; ndërkohë këtu mund të shihni si punojmë dhe çfarë po ndërtojmë.",
      items: [
        {
          label: "Agjentë AI",
          title: "Client Researcher Agent",
          text: "Agjenti AI që gjen klientë të rinj për bizneset, i studion dhe përgatit mesazhe personale. Po ndërtohet tani dhe do të jetë i disponueshëm në këtë faqe.",
          path: "/work/ai-agents",
        },
        {
          label: "Influencer marketing",
          title: "Si punojmë me influencerët",
          text: "Procesi i plotë i fushatave me influencerë shqiptarë: përzgjedhja, brief-i, publikimi dhe matja e shitjeve.",
          path: "/work/content-creation",
        },
        {
          label: "English",
          title: "Digital marketing projects",
          text: "Faqja në anglisht e shërbimit të marketingut, ku do të publikohen studimet e rasteve sapo të jenë gati.",
          path: "/work/marketing",
          lang: "en",
        },
      ],
    },
    processTitle: "Si punojmë dhe sa zgjat",
    process: [
      {
        title: "Takimi i njohjes",
        time: "Java 1",
        text: "Një telefonatë falas 30-minutëshe. Flasim për biznesin, klientët, çmimet dhe objektivat për muajt në vijim.",
      },
      {
        title: "Analizë dhe plan",
        time: "Javët 1–2",
        text: "Shohim profilet, reklamat e mëparshme dhe konkurrentët, dhe ju dorëzojmë një plan me kanale, buxhet dhe objektiva të matshme.",
      },
      {
        title: "Nisja e fushatave",
        time: "Javët 2–4",
        text: "Përgatisim përmbajtjen, faqet dhe reklamat. Ju miratoni çdo material para se të publikohet.",
      },
      {
        title: "Testim dhe përmirësim",
        time: "Nga muaji 2",
        text: "Krahasojmë reklamat dhe audiencat, ndalojmë ato që nuk sjellin rezultat dhe e çojmë buxhetin aty ku funksionon.",
      },
    ],
    resultsTitle: "Çfarë rezultatesh të prisni",
    results: [
      "Në muajin e parë ndërtohet baza: profile të rregulluara, mesazh i qartë dhe fushatat e para. Kontaktet e para zakonisht vijnë në këtë fazë, por shifrat janë ende të paqëndrueshme.",
      "Në muajin e dytë dhe të tretë fillon optimizimi: dimë cilat reklama dhe cilat audienca sjellin kontakte me koston më të ulët, dhe buxheti përdoret më mirë.",
      "Nuk premtojmë shifra para se të shohim biznesin tuaj. Rezultati varet nga produkti, çmimi, konkurrenca dhe buxheti. Premtojmë transparencë: çdo muaj e dini saktë çfarë ka funksionuar dhe sa ka kushtuar.",
    ],
    faqTitle: "Pyetje për marketingun dixhital",
    faqs: [
      {
        q: "Sa kushton një agjenci marketingu në Tiranë?",
        a: "Varet nga kanalet, sasia e përmbajtjes dhe buxheti i reklamave. Pas takimit falas merrni një propozim me çmim fiks për punën tonë, ndërsa buxheti i reklamave paguhet veçmas dhe e kontrolloni ju.",
      },
      {
        q: "Sa buxhet reklamash më duhet për të filluar?",
        a: "Mund të fillohet me një buxhet të vogël mujor për të testuar mesazhet dhe audiencat. Buxheti rritet vetëm kur shohim se një fushatë sjell kontakte me kosto të arsyeshme.",
      },
      {
        q: "A punoni vetëm me biznese në Tiranë?",
        a: "Jo. Takimet ballë për ballë bëhen në Tiranë, por punojmë me biznese në gjithë Shqipërinë, në Kosovë dhe jashtë vendit, në distancë.",
      },
      {
        q: "Kush e menaxhon llogarinë e reklamave?",
        a: "Llogaria e reklamave mbetet në emrin e biznesit tuaj. Ne marrim akses për ta menaxhuar, kështu që të dhënat dhe historiku mbeten gjithmonë tuajat.",
      },
      {
        q: "Si të zgjedh një agjensi marketingu në Tiranë?",
        a: "Pyesni tre gjëra: kush e zotëron llogarinë e reklamave, çfarë raporti merrni çdo muaj dhe si matet një kontakt. Një agjenci e mirë ju jep akses të plotë, raporte të qarta dhe nuk premton shifra para se të njohë biznesin tuaj.",
      },
      {
        q: "Sa shpejt shihen rezultatet?",
        a: "Kontaktet e para mund të vijnë që në javët e para të fushatave. Rezultate të qëndrueshme zakonisht shihen pas dy deri tre muajsh testimi dhe përmirësimi.",
      },
    ],
    englishLink: "Read this page in English",
    related: { label: "Shihni edhe agjentin AI për gjetjen e klientëve", path: "/ai-lead-generation" },
    ctaTitle: "Doni një plan marketingu për biznesin tuaj?",
  },

  influencer: {
    path: "/work/content-creation",
    serviceName: "Influencer marketing në Tiranë",
    serviceType: "Influencer marketing",
    seoTitle: "Influencer Marketing në Tiranë & Shqipëri | Alice Blade",
    seoDescription:
      "Fushata influencer marketing në Tiranë me influencerë shqiptarë që i përshtaten klientëve tuaj: përzgjedhje, brief, publikim, video UGC dhe matje e shitjeve.",
    eyebrow: "Influencer marketing · Tiranë",
    title: "Influencer marketing në Tiranë me *influencerë shqiptarë* që shesin",
    lead: "Zgjedhim influencerët që ndiqen nga klientët tuaj, jo vetëm ata me më shumë ndjekës. Çdo bashkëpunim ka një brief të qartë, një link ose kod të gjurmueshëm dhe një raport në fund.",
    image: "/images/topics/content-creation.jpg",
    imageAlt: "Studio për krijim përmbajtjeje me kamerë mbi trekëmbësh, dritë unazore dhe telefon mbi gimbal për fushata me influencerë",
    introTitle: "Pse influencer marketing në Shqipëri",
    intro: [
      "Në Shqipëri njerëzit u besojnë rekomandimeve. Një influencer shqiptar që e përdor produktin tuaj në një video të sinqertë mund të bindë më shumë se dhjetë reklama klasike. Problemi është se shumë bashkëpunime bëhen pa plan: zgjidhet dikush me shumë ndjekës, publikohet një post dhe askush nuk e di nëse solli ndonjë shitje.",
      "Ne e trajtojmë influencer marketing si çdo kanal tjetër shitjeje: me një audiencë të qartë, një mesazh të testuar dhe matje. Kështu e dini cili influencer sjell klientë dhe me cilin ia vlen të vazhdoni.",
    ],
    includesTitle: "Çfarë përfshin shërbimi",
    includes: [
      {
        title: "Zgjedhja e influencerëve",
        text: "Kërkojmë krijues, nga mikro-influencerë deri te emra më të njohur, audienca e të cilëve përputhet me klientët tuaj, dhe kontrollojmë angazhimin real të ndjekësve.",
      },
      {
        title: "Brief dhe marrëveshje",
        text: "Një brief i qartë për çdo bashkëpunim: mesazhi, çfarë duhet treguar, afatet dhe të drejtat e përdorimit të videos. Pa keqkuptime në mes.",
      },
      {
        title: "Video UGC për reklama",
        text: "Video autentike nga krijues që mund t'i përdorni edhe në reklamat tuaja në Meta dhe TikTok, ku shpesh funksionojnë më mirë se reklamat e studiuara.",
      },
      {
        title: "Menaxhimi i fushatës",
        text: "Koordinojmë afatet, kontrollojmë materialet para publikimit dhe kujdesemi që postimet të shënohen qartë si bashkëpunim i paguar.",
      },
      {
        title: "Matja e shitjeve",
        text: "Çdo influencer merr një link ose kod zbritjeje të veçantë, që të shihni sa vizita, kontakte dhe shitje solli secili.",
      },
    ],
    processTitle: "Si funksionon një fushatë dhe sa zgjat",
    process: [
      {
        title: "Takimi i njohjes",
        time: "Java 1",
        text: "Flasim për produktin, klientin ideal, buxhetin dhe çfarë doni të arrini: njohje të brandit, kontakte apo shitje direkte.",
      },
      {
        title: "Lista e influencerëve",
        time: "Javët 1–2",
        text: "Ju propozojmë një listë me krijues të përshtatshëm, me arsyet pse secili përputhet me klientët tuaj dhe një vlerësim kostoje.",
      },
      {
        title: "Krijimi dhe publikimi",
        time: "Javët 2–4",
        text: "Influencerët krijojnë përmbajtjen sipas brief-it, ne e kontrollojmë dhe ju e miratoni para publikimit.",
      },
      {
        title: "Raporti dhe hapi tjetër",
        time: "Pas fushatës",
        text: "Merrni një raport me shikimet, klikimet, kodet e përdorura dhe rekomandimin se me kë ia vlen të vazhdoni.",
      },
    ],
    resultsTitle: "Çfarë rezultatesh të prisni",
    results: [
      "Fushata e parë është gjithmonë edhe një test. Mësojmë cilët krijues dhe cilët formate e lëvizin audiencën tuaj, dhe këtë njohuri e përdorim në fushatat e ardhshme.",
      "Rezultati më i mirë zakonisht vjen nga bashkëpunime afatgjata me disa influencerë që funksionojnë, jo nga shumë postime të vetme. Ndjekësit e tyre e shohin produktin disa herë dhe fillojnë t'i besojnë.",
      "Nuk premtojmë numër shitjesh para fushatës. Premtojmë që çdo bashkëpunim të matet, që të dini saktë çfarë ju ktheu çdo lek i investuar.",
    ],
    faqTitle: "Pyetje për influencer marketing",
    faqs: [
      {
        q: "Sa kushton një bashkëpunim me një influencer shqiptar?",
        a: "Çmimi ndryshon shumë sipas krijuesit, platformës dhe numrit të postimeve. Mikro-influencerët zakonisht kushtojnë më pak dhe shpesh kanë angazhim më të lartë. Në propozim i shihni kostot para se të vendosni.",
      },
      {
        q: "Mikro-influencerë apo influencerë të mëdhenj?",
        a: "Për shumicën e bizneseve vendase, disa mikro-influencerë me audiencë të përshtatshme sjellin më shumë besim dhe shitje se një emër i madh. Influencerët e mëdhenj janë më të dobishëm për njohjen e brandit.",
      },
      {
        q: "Si e dini nëse ndjekësit e një influenceri janë realë?",
        a: "Kontrollojmë angazhimin, komentet, rritjen e ndjekësve në kohë dhe nga cilat vende janë ndjekësit. Profilet me ndjekës të blerë ose audiencë jashtë tregut tuaj nuk i propozojmë.",
      },
      {
        q: "A duhet që postimet të shënohen si reklamë?",
        a: "Po. Bashkëpunimet e paguara duhet të shënohen qartë, për shembull me etiketën e partneritetit të paguar në Instagram dhe TikTok. Kjo mbron edhe brandin tuaj edhe besimin e ndjekësve.",
      },
      {
        q: "A mund t'i përdor videot e influencerëve në reklamat e mia?",
        a: "Po, nëse kjo përfshihet në marrëveshje. Ne i negociojmë të drejtat e përdorimit që në fillim, që videot të mund t'i përdorni edhe në reklama me pagesë.",
      },
    ],
    englishLink: "Read this page in English",
    related: { label: "Shihni edhe shërbimin e marketingut dixhital", path: "/work/marketing" },
    ctaTitle: "Doni një fushatë me influencerë shqiptarë?",
  },
};
