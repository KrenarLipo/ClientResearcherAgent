import { requireAdmin } from "@/lib/auth";
import { AccountShell } from "@/components/app/AccountShell";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireAdmin();
  return <AccountShell user={user}>{children}</AccountShell>;
}
