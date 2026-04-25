import Link from "next/link";

interface MathConnectionBoxProps {
  text?: string;
  linkHref?: string;
  linkLabel?: string;
}

export function MathConnectionBox({
  text = "The concepts in this module connect to several mathematical foundations. Explore the underlying math when you're ready — it's optional but deepens your understanding significantly.",
  linkHref = "/math",
  linkLabel = "Explore Math Foundations →",
}: MathConnectionBoxProps) {
  return (
    <div className="math-connection">
      <div className="mb-2 text-sm font-semibold text-accent">
        📐 The Math Behind This
      </div>
      <p className="mb-3 text-[15px] leading-relaxed text-text-secondary">
        {text}
      </p>
      <Link href={linkHref} className="text-sm font-semibold text-accent no-underline hover:underline">
        {linkLabel}
      </Link>
    </div>
  );
}
