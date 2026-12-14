/**
 * Renders text where *word* is emphasised: copper italics in headings,
 * bold in body text.
 */
export function Rich({ text, variant = "accent" }: { text: string; variant?: "accent" | "strong" }) {
  return text.split("*").map((part, i) =>
    i % 2 === 0 ? (
      part
    ) : variant === "accent" ? (
      <span key={i} className="italic text-copper-light">
        {part}
      </span>
    ) : (
      <strong key={i}>{part}</strong>
    ),
  );
}
