import { pillarSlugs } from "@/content";
import { WorkView, workMetadata } from "@/views/WorkView";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return pillarSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  return workMetadata("en", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <WorkView locale="en" slug={(await params).slug} />;
}
