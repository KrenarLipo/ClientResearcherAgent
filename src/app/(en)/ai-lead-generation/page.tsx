import { LeadAgentView, leadAgentMetadata } from "@/views/LeadAgentView";

export const metadata = leadAgentMetadata("en");

export default function Page() {
  return <LeadAgentView locale="en" />;
}
