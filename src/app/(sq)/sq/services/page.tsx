import { ServicesView, servicesMetadata } from "@/views/ServicesView";

export const metadata = servicesMetadata("sq");

export default function Page() {
  return <ServicesView locale="sq" />;
}
