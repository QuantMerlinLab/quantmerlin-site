"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type SubItem = { label: string; href: string; soon?: boolean };
type NavItem = { label: string; href: string; children?: SubItem[] };

// Menu principal : modifiez ici les libellés, les liens et les sous-rubriques
const NAV_ITEMS: NavItem[] = [
  {
    label: "Accueil",
    href: "/",
  },
  {
    label: "À propos",
    href: "/about",
    children: [
      { label: "Présentation", href: "/about" },
      { label: "Version Exclusive — livre blanc", href: "/version-exclusive" },
    ],
  },
  {
    label: "Expertises",
    href: "/#expertises",
    children: [
      { label: "Quantitative Finance", href: "/trading-algorithmique" },
      { label: "Financial Risk", href: "/risk-management" },
      { label: "Model Validation", href: "/#expertises", soon: true },
      { label: "AI & Machine Learning", href: "/financial-ai" },
      { label: "Data Analytics", href: "/#expertises", soon: true },
    ],
  },
  {
    label: "Services",
    href: "/services",
  },
  {
    label: "Recherche & Projets",
    href: "/research",
    children: [
      { label: "Quantitative Research", href: "/research" },
      { label: "Stratégies de trading", href: "/research/strategies" },
      { label: "Bibliothèque de modèles", href: "/research", soon: true },
      { label: "Capital Lab", href: "/capital-lab" },
      { label: "Research Papers", href: "/books" },
      { label: "QuantMerlinLab — GitHub Projects", href: "https://github.com/QuantMerlinLab" },
    ],
  },
  {
    label: "Academy",
    href: "/academy",
    children: [
      { label: "Initiation à la cryptomonnaie", href: "/academy/crypto" },
      { label: "Marchés financiers", href: "/academy", soon: true },
      { label: "Économétrie", href: "/academy", soon: true },
      { label: "Trading Forex", href: "/academy/forex" },
      { label: "CFD", href: "/academy", soon: true },
      { label: "Futures", href: "/academy", soon: true },
      { label: "Options : européennes et américaines", href: "/academy", soon: true },
      { label: "Bourse : indices et matières premières", href: "/academy", soon: true },
      { label: "Vidéos éducatives", href: "/videos/academie" },
    ],
  },
  {
    label: "Risk Insights",
    href: "/Analyse",
    children: [
      { label: "Analyses de marché", href: "/Analyse" },
      { label: "Les grandes crises financières", href: "/videos" },
    ],
  },
  {
    label: "Contact",
    href: "/contact",
    children: [
      { label: "Nous contacter", href: "/contact" },
    ],
  },
];

// Lien de sous-rubrique : <a> dans un nouvel onglet pour les adresses externes (http…), <Link> sinon
function MenuLink({ sub, className, onClick }: { sub: SubItem; className: string; onClick?: () => void }) {
  if (/^https?:\/\//.test(sub.href)) {
    return (
      <a href={sub.href} target="_blank" rel="noopener noreferrer" onClick={onClick} className={className}>
        <span>
          {sub.label}
          <span aria-hidden="true" className="ml-1 opacity-60">↗</span>
          <span className="sr-only"> (nouvel onglet)</span>
        </span>
        {sub.soon && <SoonTag />}
      </a>
    );
  }
  return (
    <Link href={sub.href} onClick={onClick} className={className}>
      {sub.label}
      {sub.soon && <SoonTag />}
    </Link>
  );
}

function SoonTag() {
  return (
    <span className="ml-2 shrink-0 rounded-full bg-[#D6AC54]/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#B8892E]">
      Bientôt
    </span>
  );
}

function SearchField({ className = "" }: { className?: string }) {
  return (
    <div className={`relative w-full ${className}`}>
      <input
        type="text"
        placeholder="Rechercher une analyse..."
        className="w-full rounded-full border border-slate-300 bg-white py-2 pl-12 pr-4 text-sm text-[#0B1F3A] outline-none transition focus:border-[#163A6B] focus:ring-2 focus:ring-[#163A6B]/20"
      />
      <svg xmlns="http://www.w3.org/2000/svg" className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    </div>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    setOpenGroup(null);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-2 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center" onClick={close}>
          <img src="/logo/logo-header.png" alt="QuantMerlin Analytics" className="h-[52px] w-auto" />
        </Link>

        {/* Menu ordinateur : sous-rubriques au survol ou au clavier */}
        <nav className="hidden items-center gap-0 text-[13px] font-semibold min-[1360px]:flex" aria-label="Menu principal">
          {NAV_ITEMS.map((item, index) => (
            <div key={item.label} className="group relative">
              <Link
                href={item.href}
                className="flex items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-2 text-[#0B1F3A] transition hover:bg-[#EEF4FA] hover:text-[#163A6B]"
              >
                {item.label}
                {item.children && (
                  <svg className="h-3.5 w-3.5 opacity-60 transition group-hover:rotate-180" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path d="M5.3 7.3a1 1 0 011.4 0L10 10.6l3.3-3.3a1 1 0 111.4 1.4l-4 4a1 1 0 01-1.4 0l-4-4a1 1 0 010-1.4z" />
                  </svg>
                )}
              </Link>
              {item.children && (
                <div className={`invisible absolute ${index >= NAV_ITEMS.length - 2 ? "right-0" : "left-0"} top-full z-50 pt-2 opacity-0 transition duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100`}>
                  <div className="min-w-[16rem] max-w-[22rem] overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                    {item.children.map((sub) => (
                      <MenuLink
                        key={sub.label}
                        sub={sub}
                        className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-[#0B1F3A] transition hover:bg-[#EEF4FA] hover:text-[#163A6B]"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
          <div className="ml-3 flex shrink-0 items-center gap-2 border-l border-slate-200 pl-4">
            <Link href="/sign-in" className="whitespace-nowrap rounded-lg px-3 py-2 text-[#163A6B] transition hover:bg-[#EEF4FA]">
              Sign in
            </Link>
            <Link href="/sign-up" className="whitespace-nowrap rounded-xl bg-[#0B1F3A] px-4 py-2 text-white transition hover:bg-[#163A6B]">
              Sign up
            </Link>
          </div>
        </nav>

        {/* Bouton menu : téléphones, tablettes et petits portables */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1F3A] text-white transition hover:bg-[#163A6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163A6B] min-[1360px]:hidden"
        >
          <span className="relative block h-4 w-5" aria-hidden="true">
            <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300 ${open ? "top-[7px] rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-[7px] h-0.5 w-5 rounded bg-current transition-opacity duration-200 ${open ? "opacity-0" : "opacity-100"}`} />
            <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300 ${open ? "top-[7px] -rotate-45" : "top-[14px]"}`} />
          </span>
        </button>
      </div>

      {/* Panneau du menu mobile */}
      <div id="menu-mobile" hidden={!open} className="border-t border-[#163A6B] bg-gradient-to-b from-[#0B1F3A] to-[#102B5C] min-[1360px]:hidden">
        <div className="mx-auto max-h-[calc(100vh-4.5rem)] max-w-7xl overflow-y-auto px-4 pb-8 pt-5 sm:px-6">
          <div className="mb-4 grid grid-cols-2 gap-3">
            <Link href="/sign-in" onClick={close} className="rounded-xl border border-white/30 px-4 py-2.5 text-center font-semibold text-white transition hover:bg-white/10">
              Sign in
            </Link>
            <Link href="/sign-up" onClick={close} className="rounded-xl bg-white px-4 py-2.5 text-center font-semibold text-[#0B1F3A] transition hover:bg-[#EEF4FA]">
              Sign up
            </Link>
          </div>
          <SearchField />
          <nav className="mt-4 flex flex-col" aria-label="Menu principal">
            {NAV_ITEMS.map((item) => {
              const expanded = openGroup === item.label;
              return (
                <div key={item.label} className="border-b border-white/10">
                  <div className="flex items-center justify-between">
                    <Link href={item.href} onClick={close} className="flex-1 py-4 text-base font-semibold text-white transition hover:text-[#D6AC54]">
                      {item.label}
                    </Link>
                    {item.children ? (
                      <button
                        type="button"
                        onClick={() => setOpenGroup(expanded ? null : item.label)}
                        aria-expanded={expanded}
                        aria-label={`${expanded ? "Masquer" : "Afficher"} les sous-rubriques de ${item.label}`}
                        className="flex h-10 w-10 items-center justify-center rounded-lg text-[#D6AC54] hover:bg-white/10"
                      >
                        <svg className={`h-5 w-5 transition ${expanded ? "rotate-180" : ""}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                          <path d="M5.3 7.3a1 1 0 011.4 0L10 10.6l3.3-3.3a1 1 0 111.4 1.4l-4 4a1 1 0 01-1.4 0l-4-4a1 1 0 010-1.4z" />
                        </svg>
                      </button>
                    ) : (
                      <span aria-hidden="true" className="px-3 text-[#D6AC54]">→</span>
                    )}
                  </div>
                  {item.children && expanded && (
                    <div className="mb-3 ml-1 border-l-2 border-[#D6AC54]/60 pl-4">
                      {item.children.map((sub) => (
                        <MenuLink
                          key={sub.label}
                          sub={sub}
                          onClick={close}
                          className="flex items-center justify-between py-2.5 text-[15px] text-white/85 transition hover:text-[#D6AC54]"
                        />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
          <Link
            href="/version-exclusive"
            onClick={close}
            className="mt-6 block rounded-2xl bg-[#D6AC54] px-6 py-3 text-center font-bold text-[#0B1F3A] transition hover:bg-[#E6C277]"
          >
            📘 Recevoir la Version Exclusive
          </Link>
        </div>
      </div>
    </header>
  );
}
