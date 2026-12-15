import Link from "next/link";

/** The "A" mark: a clean A whose crossbar is a slanted copper blade. */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" fill="none">
      <rect x="0.75" y="0.75" width="38.5" height="38.5" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
      <path d="M10 32 L20 8 L30 32" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square" strokeLinejoin="miter" />
      <path d="M6 27 L34 19" stroke="#b4472a" strokeWidth="2.6" strokeLinecap="square" />
    </svg>
  );
}

export function Logo({ tone = "dark", href = "/", label = "home" }: { tone?: "dark" | "light"; href?: string; label?: string }) {
  const color = tone === "light" ? "text-paper" : "text-ink";
  return (
    <Link href={href} className={`group flex shrink-0 items-center gap-3 whitespace-nowrap ${color}`}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="text-[0.95rem] font-semibold tracking-[0.32em]">ALICE BLADE</span>
        <span className="mt-1 text-[0.6rem] font-medium tracking-[0.28em] opacity-60">CONTENT · AI · MARKETING</span>
      </span>
      <span className="sr-only"> — {label}</span>
    </Link>
  );
}
