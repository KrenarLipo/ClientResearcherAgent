import { Inter, Instrument_Serif } from "next/font/google";
import type { Locale } from "@/i18n";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { siteGraph } from "@/lib/schema";
import "@/app/globals.css";

export const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter" });
export const serif = Instrument_Serif({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif-display",
});

/** The <html> document for one language. Each language has its own root layout. */
export function SiteShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} className={`${inter.variable} ${serif.variable}`}>
      <body className="font-sans">
        <JsonLd data={siteGraph(locale)} />
        <Header locale={locale} />
        <main>{children}</main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
