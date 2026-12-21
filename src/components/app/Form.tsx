// Small form building blocks for the account area.

export const inputClass =
  "mt-1.5 w-full border border-line bg-paper px-4 py-3 text-ink placeholder:text-ink/40 focus:border-ink focus:outline-none";

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-sm font-medium text-ink/80">
      {label} {hint && <span className="font-normal text-ink/50">({hint})</span>}
      {children}
    </label>
  );
}

export function FormError({ message }: { message?: string | null }) {
  if (!message) return null;
  return (
    <p role="alert" className="border-l-2 border-copper bg-copper/5 px-4 py-3 text-sm text-copper">
      {message}
    </p>
  );
}

export function AuthCard({ title, intro, children }: { title: string; intro?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="container-x py-12 md:py-20">
      <div className="mx-auto max-w-xl border border-line bg-paper p-6 shadow-sm sm:p-10">
        <h1 className="font-serif text-4xl">{title}</h1>
        {intro && <div className="mt-3 leading-relaxed text-ink/70">{intro}</div>}
        <div className="mt-8">{children}</div>
      </div>
    </div>
  );
}
