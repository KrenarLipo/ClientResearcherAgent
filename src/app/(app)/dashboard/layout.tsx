import { requireUser } from "@/lib/auth";
import { AccountShell } from "@/components/app/AccountShell";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return <AccountShell user={user}>{children}</AccountShell>;
}
