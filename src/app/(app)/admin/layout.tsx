import Link from "next/link";
import { requireAdmin } from "@/lib/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="container-x py-10 md:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <p className="eyebrow text-copper">Super-admin</p>
          <p className="mt-2 font-serif text-3xl">Alice Blade control room</p>
        </div>
        <nav aria-label="Super-admin" className="flex gap-5 text-sm font-semibold">
          <Link href="/admin" className="hover:text-copper">
            Users &amp; plans
          </Link>
          <Link href="/admin/potential-clients" className="hover:text-copper">
            Potential clients
          </Link>
        </nav>
      </div>
      <div className="mt-8">{children}</div>
    </div>
  );
}
