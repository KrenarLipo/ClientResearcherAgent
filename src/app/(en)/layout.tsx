import { SiteShell } from "@/views/SiteShell";
import { layoutMetadata } from "@/lib/seo";

export const metadata = layoutMetadata("en");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
