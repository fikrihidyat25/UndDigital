"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const navLinks = [
  { href: "#fitur", label: "Fitur" },
  { href: "#desain-tematik", label: "Desain Tematik" },
  { href: "#harga-paket", label: "Harga Paket" },
  { href: "#galeri", label: "Galeri" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-900/5 bg-[#FDFBF7]/95 backdrop-blur-md">
      <nav className="section-container flex items-center justify-between gap-3 py-3 sm:py-4">
        <Link href="/" className="min-w-0 shrink-0">
          <span className="font-[family-name:var(--font-great-vibes)] text-2xl text-emerald-deep sm:text-3xl lg:text-4xl">
            E-Undang
          </span>
          <span className="font-serif text-xs font-semibold tracking-wide text-gold sm:text-sm">
            .co
          </span>
        </Link>

        <ul className="hidden items-center gap-6 xl:flex xl:gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="whitespace-nowrap text-sm font-medium text-[#5c656d] transition-colors hover:text-emerald"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="#harga-paket"
          className="hidden shrink-0 rounded-full border-2 border-[#d4af37] bg-emerald px-4 py-2 text-xs font-semibold text-white shadow-[0_4px_14px_rgba(20,107,82,0.35)] transition-all hover:bg-emerald-light sm:px-5 sm:py-2.5 sm:text-sm xl:inline-flex"
        >
          <span className="hidden 2xl:inline">Buat Undangan Sekarang</span>
          <span className="2xl:hidden">Buat Undangan</span>
        </Link>

        <button
          type="button"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald/10 xl:hidden"
          onClick={() => setOpen(!open)}
        >
          <svg className="h-5 w-5 text-emerald-deep" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-emerald-900/5 bg-[#FDFBF7] px-4 py-4 sm:px-6 xl:hidden">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-[#2c3338] active:bg-emerald/5"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="#harga-paket"
                className="block rounded-full border-2 border-[#d4af37] bg-emerald px-6 py-3.5 text-center text-sm font-semibold text-white"
                onClick={() => setOpen(false)}
              >
                Buat Undangan Sekarang
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
