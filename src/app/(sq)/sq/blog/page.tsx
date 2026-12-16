import { BlogIndexView, blogIndexMetadata } from "@/views/BlogViews";

export const metadata = blogIndexMetadata();

export default function Page() {
  return <BlogIndexView />;
}
