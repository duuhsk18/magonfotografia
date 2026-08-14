"use client";

import { useState } from "react";
import Link from "next/link";

const links = [
  { href: "/portfolio", label: "Portfólio" },
  { href: "/coberturas", label: "Coberturas" },
  { href: "/servicos", label: "Serviços" },
  { href: "/#contato", label: "Contato" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <div className="flex items-center justify-between px-6 py-5 md:px-12">
          <Link
            href="/"
            className="focus-ring pointer-events-auto font-display text-xl text-cream mix-blend-difference"
          >
            MAGON
          </Link>

          {/* Desktop links */}
          <nav className="pointer-events-auto hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="focus-ring micro-label text-cream mix-blend-difference transition hover:opacity-70"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="focus-ring pointer-events-auto micro-label text-cream mix-blend-difference md:hidden"
            aria-label="Abrir menu"
          >
            Menu
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-charcoal md:hidden">
          <div className="flex items-center justify-between px-6 py-5">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="focus-ring font-display text-xl text-cream"
            >
              MAGON
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="focus-ring micro-label text-cream"
              aria-label="Fechar menu"
            >
              Fechar ✕
            </button>
          </div>
          <nav className="flex flex-1 flex-col justify-center gap-2 px-6">
            {[{ href: "/", label: "Início" }, ...links].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="focus-ring font-display text-[13vw] leading-tight text-warm-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
