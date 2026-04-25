"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { DarkModeToggle } from "@/components/ui/DarkModeToggle";
import { SearchButton, SearchDialog } from "@/components/ui/SearchDialog";

const navLinks = [
  { label: "Tracks", href: "/tracks" },
  { label: "Math", href: "/math" },
  { label: "Papers", href: "/library" },
  { label: "Resources", href: "/resources" },
  { label: "Glossary", href: "/glossary" },
  { label: "Guides", href: "/guides" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-border bg-bg/95 backdrop-blur-md">
        <div className="container-wide flex h-[60px] items-center justify-between">
          {/* Logo */}
          <Link href="/" className="font-display text-[22px] text-text no-underline">
            AI Atlas
          </Link>

          {/* Desktop links */}
          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-text-secondary no-underline transition hover:text-text"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <SearchButton />
            <DarkModeToggle />
            <Link
              href="/dashboard"
              className="btn btn-ghost hidden text-sm no-underline sm:inline-flex"
            >
              Dashboard
            </Link>
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-2 text-text md:hidden"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="animate-fade-in fixed inset-0 z-[99] bg-bg p-6 pt-20">
          <button
            onClick={() => setMobileOpen(false)}
            className="absolute right-4 top-4 p-2 text-text"
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-2xl text-text no-underline"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/dashboard"
              onClick={() => setMobileOpen(false)}
              className="font-display text-2xl text-text no-underline"
            >
              Dashboard
            </Link>
          </div>
        </div>
      )}

      {/* Search dialog (rendered once at layout level) */}
      <SearchDialog />
    </>
  );
}
