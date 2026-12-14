import { pillarSlugs } from "@/content";
import { WorkView, workMetadata } from "@/views/WorkView";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return pillarSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  return workMetadata("sq", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <WorkView locale="sq" slug={(await params).slug} />;
}
