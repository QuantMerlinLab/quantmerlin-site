"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { label: "ACCUEIL", href: "/" },
  { label: "ACADÉMIE", href: "/academy" },
  { label: "LIVRES", href: "/books" },
  { label: "RECHERCHE", href: "/research" },
  { label: "CAPITAL LAB", href: "/capital-lab" },
  { label: "À PROPOS", href: "/about" },
  { label: "CONTACT", href: "/contact" },
];

function SearchField({ className = "" }: { className?: string }) {
  return (
    <div className={`relative w-full ${className}`}>
      <input
        type="text"
        placeholder="Rechercher une analyse..."
        className="w-full rounded-full border border-slate-300 bg-white py-2 pl-12 pr-4 text-sm text-[#0B1F3A] outline-none transition focus:border-[#163A6B] focus:ring-2 focus:ring-[#163A6B]/20"
      />
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    </div>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  // Empêche la page de défiler derrière le menu ouvert
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6">
        <Link href="/" className="flex items-center gap-4" onClick={() => setOpen(false)}>
          <img src="/logo/logo1.svg" alt="QuantMerlin Analytics" className="h-12 w-auto" />
        </Link>

        {/* Recherche : grands écrans */}
        <div className="mx-8 hidden max-w-md flex-1 lg:flex">
          <SearchField />
        </div>

        {/* Navigation : très grands écrans */}
        <nav className="hidden items-center gap-6 text-sm font-medium xl:flex">
          {NAV_ITEMS.map((item) => (
            <Link key={item.label} href={item.href} className="text-[#0B1F3A] transition duration-200 hover:text-[#163A6B]">
              {item.label}
            </Link>
          ))}
          <div className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#163A6B] text-sm font-bold text-white transition hover:bg-[#0B1F3A]">
            👤
          </div>
        </nav>

        {/* Bouton menu : téléphones, tablettes et petits portables */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1F3A] text-white transition hover:bg-[#163A6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163A6B] xl:hidden"
        >
          <span className="relative block h-4 w-5" aria-hidden="true">
            <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300 ${open ? "top-[7px] rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-[7px] h-0.5 w-5 rounded bg-current transition-opacity duration-200 ${open ? "opacity-0" : "opacity-100"}`} />
            <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300 ${open ? "top-[7px] -rotate-45" : "top-[14px]"}`} />
          </span>
        </button>
      </div>

      {/* Panneau du menu mobile */}
      <div
        id="menu-mobile"
        hidden={!open}
        className="border-t border-[#163A6B] bg-gradient-to-b from-[#0B1F3A] to-[#102B5C] xl:hidden"
      >
        <div className="mx-auto max-h-[calc(100vh-4.5rem)] max-w-7xl overflow-y-auto px-4 pb-8 pt-5 sm:px-6">
          <SearchField className="lg:hidden" />
          <nav className="mt-5 flex flex-col" aria-label="Menu principal">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-white/10 py-4 text-base font-semibold tracking-wide text-white transition hover:text-[#D6AC54]"
              >
                {item.label}
                <span aria-hidden="true" className="text-[#D6AC54]">→</span>
              </Link>
            ))}
          </nav>
          <Link
            href="/version-exclusive"
            onClick={() => setOpen(false)}
            className="mt-6 block rounded-2xl bg-[#D6AC54] px-6 py-3 text-center font-bold text-[#0B1F3A] transition hover:bg-[#E6C277]"
          >
            📘 Recevoir la Version Exclusive
          </Link>
        </div>
      </div>
    </header>
  );
}
