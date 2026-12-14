import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { meta } from "@/content/meta";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Reviews } from "@/components/Reviews";
import { ContactCta } from "@/components/ContactCta";
import { site } from "@/content/site";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs, webPage } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({ path: "/about", ...meta.about });

// TODO(bio): replace the introduction below with Alice's real bio when it is ready
// (background, how she started, notable work). Keep the Tirana paragraph.

const audiences = [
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
];

const values = [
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
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[webPage("AboutPage", "/about", meta.about.title), breadcrumbs([{ name: "About", path: "/about" }])]} />
      <PageHero
        eyebrow="About"
        title={
          <>
            Hi, I&apos;m Alice. I help businesses <span className="italic text-copper-light">get found</span> and{" "}
            <span className="italic text-copper-light">get chosen</span>.
          </>
        }
      />

      <section className="py-16 md:py-32">
        <div className="container-x grid gap-10 md:grid-cols-[1fr_1.3fr] md:gap-16">
          <div className="grid grid-cols-2 gap-4 self-start">
            <div className="relative col-span-2 aspect-[4/5] overflow-hidden">
              <Image
                src="/images/alice-portrait.jpg"
                alt="Portrait of Alice Blade, content creator, AI agent developer and marketing strategist"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image src="/images/alice-profile.jpg" alt="Alice Blade in profile, wearing a grey blazer" fill sizes="20vw" className="object-cover" />
            </div>
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="/images/alice-studio-full.jpg"
                alt="Alice Blade standing in a grey suit in her studio"
                fill
                sizes="20vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="space-y-6 text-base leading-relaxed text-ink/80 sm:text-lg">
            <p className="font-serif text-[1.75rem] leading-snug text-ink sm:text-3xl">
              I work where creativity meets technology: making content people want to watch, and building AI that turns
              that attention into real conversations with customers.
            </p>
            <p>
              As a content creator, I know what makes someone stop scrolling. As an AI agent developer, I build tools that
              take repetitive work off your plate, from researching potential clients to drafting the first message. As a
              marketer, I connect the two into campaigns that are measured on one thing: new customers.
            </p>
            <p>
              Most businesses juggle a content creator, a developer and an agency, and spend their time making them work
              together. With me, it is one person, one plan and one system, so nothing gets lost in between.
            </p>
            <p>
              I am based in <strong>{site.serviceArea}</strong>. I meet businesses in Tirana in person, and work remotely
              with clients in the rest of Albania and abroad, with calls scheduled around their time zone.
            </p>
            <p>
              My current project is the <strong>Client Researcher Agent</strong>, part of the Appamora business suite. It
              finds potential customers by business type, studies their online presence, and prepares personalised outreach
              ready to send.
            </p>

            <div className="grid gap-8 border-t border-line pt-10 sm:grid-cols-3">
              {values.map((v) => (
                <div key={v.title}>
                  <h3 className="text-base font-semibold text-ink">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper-deep py-16 md:py-28">
        <div className="container-x">
          <p className="eyebrow text-copper">Who I work with</p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight md:text-5xl">
            Businesses that want more customers, not more busywork
          </h2>
          <p className="mt-6 max-w-2xl leading-relaxed text-ink/70">
            My clients are usually small and medium-sized businesses without a full marketing team. They need someone who
            can plan the content, build the tools and run the campaigns, and explain every step in plain language.
          </p>
          <div className="mt-10 grid gap-6 md:mt-14 md:grid-cols-3">
            {audiences.map((a) => (
              <div key={a.title} className="border border-line bg-paper p-6 sm:p-8">
                <h3 className="font-serif text-2xl">{a.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/70">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Reviews />
      <ContactCta />
    </>
  );
}
