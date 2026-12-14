import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { meta } from "@/content/meta";
import { LogoMark } from "@/components/Logo";
import { PageHero } from "@/components/PageHero";
import { site } from "@/content/site";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs, webPage } from "@/lib/schema";

const prep = [
  "What your business does and who your customers are",
  "What you want help with: content, an AI agent, marketing, or all three",
  "Your goal for the next 3–6 months",
  "Your timeline and rough budget",
];

export const metadata: Metadata = pageMetadata({ path: "/contact", ...meta.contact });

const steps = [
  "Send a short message about your business and your goal.",
  "I reply within one working day to schedule a free 30-minute call.",
  "You receive a clear proposal with scope, timeline and price.",
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={[webPage("ContactPage", "/contact", meta.contact.title), breadcrumbs([{ name: "Contact", path: "/contact" }])]} />
      <PageHero eyebrow="Contact" title="Let's talk about your next customers.">
        The first call is free and there is no obligation. Based in Tirana, Albania, and available for remote projects.
        Tell me where you are now and where you want to be.
      </PageHero>

      <section className="py-16 md:py-32">
        <div className="container-x grid gap-12 md:grid-cols-[1.2fr_1fr] md:gap-16">
          <div>
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent("Free discovery call")}`}
                className="group border border-line bg-paper p-6 transition-colors hover:border-ink sm:p-8"
              >
                <p className="eyebrow text-copper">Email</p>
                <p className="mt-4 break-all font-serif text-2xl">{site.email}</p>
                <p className="mt-6 text-sm text-ink/60 group-hover:text-ink">Write to me →</p>
              </a>
              <a href={site.phoneHref} className="group border border-line bg-paper p-6 transition-colors hover:border-ink sm:p-8">
                <p className="eyebrow text-copper">Phone</p>
                <p className="mt-4 font-serif text-2xl">{site.phone}</p>
                <p className="mt-6 text-sm text-ink/60 group-hover:text-ink">Call me →</p>
              </a>
            </div>

            {site.bookingUrl && (
              <a
                href={site.bookingUrl}
                className="group mt-4 block border border-line bg-paper p-6 transition-colors hover:border-ink sm:mt-6 sm:p-8"
              >
                <p className="eyebrow text-copper">Book online</p>
                <p className="mt-4 font-serif text-2xl">Pick a time for your free call</p>
                <p className="mt-6 text-sm text-ink/60 group-hover:text-ink">Open the calendar →</p>
              </a>
            )}

            <div className="mt-4 border border-line bg-paper p-6 sm:mt-6 sm:p-8">
              {site.socials.length > 0 && (
                <>
                  <p className="eyebrow text-copper">Follow</p>
                  <ul className="mb-6 mt-4 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
                    {site.socials.map((s) => (
                      <li key={s.label}>
                        <a href={s.href} className="btn-outline-dark w-full px-5! py-2.5! sm:w-auto">
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <p className="eyebrow text-copper">Service area</p>
              <p className="mt-4 font-serif text-2xl">{site.serviceArea}</p>
              <p className="mt-3 text-sm text-ink/60">
                In-person meetings in Tirana. Remote projects welcome across Albania and abroad.
              </p>
            </div>

            <div className="mt-12 md:mt-16">
              <h2 className="font-serif text-3xl">What happens on the free call</h2>
              <p className="mt-6 leading-relaxed text-ink/80">
                The discovery call takes about 30 minutes, by phone or video, or in person in Tirana. We talk about your
                business, your customers and what you want to achieve in the next few months. I ask what you have tried so
                far and share first ideas on where content, an AI agent or marketing could help most. There is no sales
                pitch and no obligation: you leave with clear next steps either way.
              </p>
            </div>

            <div className="mt-12 md:mt-16">
              <h2 className="font-serif text-3xl">What happens next</h2>
              <ol className="mt-8 space-y-6">
                {steps.map((s, i) => (
                  <li key={s} className="flex gap-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-ink font-serif text-lg text-paper">
                      {i + 1}
                    </span>
                    <p className="pt-2 text-ink/80">{s}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <aside className="self-start bg-ink p-6 text-paper sm:p-10 md:p-12">
            <LogoMark className="h-12 w-12 text-paper" />
            <h2 className="mt-8 font-serif text-3xl">To get the most from our first call</h2>
            <p className="mt-3 text-sm text-paper/60">Include a few lines about:</p>
            <ul className="mt-8 space-y-5">
              {prep.map((item) => (
                <li key={item} className="flex items-start gap-4 text-paper/80">
                  <span className="mt-2.5 h-px w-5 shrink-0 bg-copper-light" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-10 border-t border-paper/15 pt-8">
              <p className="eyebrow text-copper-light">Response time</p>
              <p className="mt-2 font-serif text-2xl">Within one working day</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
