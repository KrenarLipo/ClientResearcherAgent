// 404 page for any URL that matches no route. The site has two root layouts
// (English and Albanian), so this page brings its own <html>, styles and fonts.
import type { Metadata } from "next";
import Link from "next/link";
import { inter, serif } from "@/views/SiteShell";
import { LogoMark } from "@/components/Logo";
import { ui } from "@/content/ui";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 | Alice Blade",
  description: ui.en.notFound.title,
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable}`}>
      <body className="font-sans">
        <main className="flex min-h-screen items-center bg-ink text-paper">
          <div className="container-x">
            <LogoMark className="h-12 w-12 text-paper" />
            <p className="eyebrow mt-10 text-copper-light">404</p>
            <h1 className="mt-5 font-serif text-5xl md:text-6xl">{ui.en.notFound.title}</h1>
            <p className="mt-3 font-serif text-2xl text-paper/60" lang="sq">
              {ui.sq.notFound.title}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/" className="btn-primary">
                {ui.en.notFound.back}
              </Link>
              <Link href="/sq" hrefLang="sq" lang="sq" className="btn-outline-light">
                {ui.sq.notFound.back}
              </Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
