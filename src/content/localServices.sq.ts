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
  includes: { title: string; text: string }[];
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
      "Agjenci marketingu në Tiranë për biznese që duan më shumë klientë: strategji, marketing në rrjete sociale, reklama në Meta dhe TikTok, dhe raporte të qarta.",
    eyebrow: "Marketing dixhital · Tiranë",
    title: "Agjenci marketingu në Tiranë për *marketing dixhital* që sjell klientë",
    lead: "Strategji, rrjete sociale, reklama me pagesë dhe faqe që shesin, të lidhura në një sistem të vetëm. Për biznese në Tiranë dhe në gjithë Shqipërinë që duan klientë, jo vetëm pëlqime.",
    image: "/images/topics/marketing.jpg",
    imageAlt: "Tavolinë marketingu me tablet që tregon një grafik rritjeje, një moodboard fushate dhe një skicë funneli shitjesh",
    introTitle: "Çfarë do të thotë marketing dixhital për biznesin tuaj",
    intro: [
      "Shumë biznese në Shqipëri e nisin marketingun dixhital me një post të sponsorizuar herë pas here dhe me shpresën se diçka do të ndodhë. Ndonjëherë funksionon, por zakonisht askush nuk e di pse, dhe paratë për reklama shpenzohen pa një plan.",
      "Një agjenci marketingu duhet t'ju japë të kundërtën: një plan të qartë, mesazhe që u flasin klientëve tuaj të vërtetë dhe shifra që tregojnë sa klientë sjell çdo kanal. Puna jonë fillon nga pyetja më e thjeshtë: kush janë klientët tuaj dhe ku i gjejmë? Vetëm pastaj zgjedhim platformat, formatet dhe buxhetin.",
    ],
    includesTitle: "Çfarë përfshin shërbimi",
    includes: [
      {
        title: "Strategji dhe pozicionim",
        text: "Përcaktojmë klientin ideal, çfarë ju dallon nga konkurrentët dhe mesazhin kryesor. Ky është baza për çdo post, reklamë dhe faqe.",
      },
      {
        title: "Marketing në rrjete sociale",
        text: "Plan mujor për Instagram, Facebook, TikTok dhe LinkedIn, me formate që funksionojnë për tregun shqiptar: video të shkurtra, karusele dhe histori.",
      },
      {
        title: "Reklama me pagesë",
        text: "Fushata në Meta (Facebook dhe Instagram), TikTok dhe Google, me audienca të ndërtuara mbi klientët tuaj dhe teste të vazhdueshme të reklamave.",
      },
      {
        title: "Faqe uljeje dhe funnel shitjesh",
        text: "Faqe të thjeshta që e kthejnë vizitorin në kontakt: një ofertë e qartë, një formular ose një buton për WhatsApp, dhe ndjekje me email.",
      },
      {
        title: "Email marketing",
        text: "Sekuenca automatike për klientët e rinj dhe për ata që nuk kanë blerë ende, që biseda të mos humbasë pas kontaktit të parë.",
      },
      {
        title: "Raporte të qarta",
        text: "Një raport i thjeshtë çdo muaj: sa kushtoi, sa kontakte erdhën, nga cili kanal dhe çfarë ndryshojmë muajin tjetër.",
      },
    ],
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
