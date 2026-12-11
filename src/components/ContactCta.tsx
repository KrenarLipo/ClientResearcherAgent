import Link from "next/link";
import { site } from "@/content/site";
import { LogoMark } from "./Logo";

export function ContactCta({
  title = "Let's bring you more customers.",
  text = "Tell me about your business and what you want to achieve. The first call is free, and you'll leave with clear next steps either way.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-copper/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-x relative flex flex-col items-center py-16 text-center md:py-32">
        <LogoMark className="h-12 w-12 text-paper" />
        <p className="eyebrow mt-8 text-copper-light">Work with Alice</p>
        <h2 className="mt-4 max-w-3xl font-serif text-[2.25rem] leading-tight md:text-6xl">{title}</h2>
        <p className="mt-6 max-w-xl leading-relaxed text-paper/70">{text}</p>
        <div className="mt-8 flex w-full max-w-sm flex-col gap-3 sm:mt-10 sm:w-auto sm:max-w-none sm:flex-row sm:justify-center sm:gap-4">
          <Link href="/contact" className="btn-primary">
            Book a free call
          </Link>
          <a href={`mailto:${site.email}`} className="btn-outline-light">
            {site.email}
          </a>
        </div>
        <p className="mt-6 text-sm text-paper/50">
          Or call{" "}
          <a href={site.phoneHref} className="text-paper/80 underline-offset-4 hover:underline">
            {site.phone}
          </a>
        </p>
      </div>
    </section>
  );
}
