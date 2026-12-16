import { pillarSlugs } from "@/content";
import { hasLocalizedPath } from "@/i18n";
import { WorkView, workMetadata } from "@/views/WorkView";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

// Marketing and Content have their own Albanian pages (/sq/agjenci-marketingu,
// /sq/influencer-marketing); their old /sq/work/ addresses redirect there.
export function generateStaticParams() {
  return pillarSlugs.filter((slug) => !hasLocalizedPath("sq", `/work/${slug}`)).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  return workMetadata("sq", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <WorkView locale="sq" slug={(await params).slug} />;
}
