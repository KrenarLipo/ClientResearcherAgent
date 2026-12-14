import { HomeView, homeMetadata } from "@/views/HomeView";

export const metadata = homeMetadata("sq");

export default function Page() {
  return <HomeView locale="sq" />;
}
