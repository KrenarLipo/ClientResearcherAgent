import { LeadAgentView, leadAgentMetadata } from "@/views/LeadAgentView";

export const metadata = leadAgentMetadata("sq");

export default function Page() {
  return <LeadAgentView locale="sq" />;
}
