import { LocalServiceView, localServiceMetadata } from "@/views/LocalServiceView";

export const metadata = localServiceMetadata("marketing");

export default function Page() {
  return <LocalServiceView serviceKey="marketing" />;
}
