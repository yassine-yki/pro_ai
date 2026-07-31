"use client";

import Link from "next/link";
import { useLanguage } from "@/components/i18n/LanguageProvider";

interface MathConnectionBoxProps {
  text?: string;
  linkHref?: string;
  linkLabel?: string;
}

export function MathConnectionBox({
  text,
  linkHref = "/math",
  linkLabel,
}: MathConnectionBoxProps) {
  const { locale } = useLanguage();
  const fr = locale === "fr";
  const resolvedText = text ?? (fr
    ? "Les notions de ce module s’appuient sur plusieurs fondements mathématiques. Explorez-les lorsque vous êtes prêt : cette étape reste facultative, mais elle approfondit nettement la compréhension."
    : "The concepts in this module connect to several mathematical foundations. Explore the underlying math when you're ready — it's optional but deepens your understanding significantly.");
  const resolvedLabel = linkLabel ?? (fr ? "Explorer les fondements mathématiques →" : "Explore Math Foundations →");
  return (
    <div className="math-connection">
      <div className="mb-2 text-sm font-semibold text-accent">
        📐 {fr ? "Les mathématiques sous-jacentes" : "The Math Behind This"}
      </div>
      <p className="mb-3 text-[15px] leading-relaxed text-text-secondary">
        {resolvedText}
      </p>
      <Link href={linkHref} className="text-sm font-semibold text-accent no-underline hover:underline">
        {resolvedLabel}
      </Link>
    </div>
  );
}
