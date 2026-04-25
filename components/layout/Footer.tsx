import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="container-wide flex flex-wrap justify-between gap-12 text-sm text-text-secondary">
        <div>
          <div className="mb-2 font-display text-xl text-text">AI Atlas</div>
          <p>A structured path to understanding artificial intelligence.</p>
        </div>

        <div className="flex flex-wrap gap-12">
          <div className="flex flex-col gap-2">
            <div className="mb-1 font-semibold text-text">Learn</div>
            <Link href="/tracks/beginner" className="text-text-secondary no-underline hover:text-text">Beginner Track</Link>
            <Link href="/tracks/intermediate" className="text-text-secondary no-underline hover:text-text">Intermediate Track</Link>
            <Link href="/tracks/advanced" className="text-text-secondary no-underline hover:text-text">Advanced Track</Link>
          </div>
          <div className="flex flex-col gap-2">
            <div className="mb-1 font-semibold text-text">Explore</div>
            <Link href="/math" className="text-text-secondary no-underline hover:text-text">Math Foundations</Link>
            <Link href="/library" className="text-text-secondary no-underline hover:text-text">Paper Library</Link>
            <Link href="/glossary" className="text-text-secondary no-underline hover:text-text">Glossary</Link>
            <Link href="/guides" className="text-text-secondary no-underline hover:text-text">Guides</Link>
          </div>
          <div className="flex flex-col gap-2">
            <div className="mb-1 font-semibold text-text">Account</div>
            <Link href="/dashboard" className="text-text-secondary no-underline hover:text-text">Dashboard</Link>
            <Link href="/resources" className="text-text-secondary no-underline hover:text-text">Resources</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
