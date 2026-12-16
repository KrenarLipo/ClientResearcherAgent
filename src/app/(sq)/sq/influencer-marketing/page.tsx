import { LocalServiceView, localServiceMetadata } from "@/views/LocalServiceView";

export const metadata = localServiceMetadata("influencer");

export default function Page() {
  return <LocalServiceView serviceKey="influencer" />;
}
