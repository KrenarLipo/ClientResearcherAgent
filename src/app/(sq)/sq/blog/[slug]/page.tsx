import { ArticleView, articleMetadata, blogSlugs } from "@/views/BlogViews";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return blogSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  return articleMetadata((await params).slug);
}

export default async function Page({ params }: Props) {
  return <ArticleView slug={(await params).slug} />;
}
