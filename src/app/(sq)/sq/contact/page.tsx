import { ContactView, contactMetadata } from "@/views/ContactView";

export const metadata = contactMetadata("sq");

export default function Page() {
  return <ContactView locale="sq" />;
}
