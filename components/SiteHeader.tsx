"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";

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
      { label: "Livre blanc", href: "/version-exclusive" },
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
      { label: "Model Library", href: "/research", soon: true },
      { label: "Interactive Dashboards", href: "/dashboards" },
      { label: "Capital Lab", href: "/capital-lab" },
      { label: "Research Papers", href: "/books" },
      { label: "GitHub", href: "https://github.com/QuantMerlinLab" },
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
      { label: "Options", href: "/academy", soon: true },
      { label: "Bourse", href: "/academy", soon: true },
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

function SearchIcon({ className }: { className: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );
}

/* ---------- Recherche sur le site ---------- */

type SearchEntry = { titre: string; href: string; rubrique: string; motsCles: string[]; soon?: boolean };

// Pages supplémentaires de l'index de recherche.
// N'ajoutez ici que des titres et des mots-clés : jamais de texte de leçon ni de quiz.
const PAGES_RECHERCHE: SearchEntry[] = [
  { titre: "Formation Forex", href: "/academy/forex", rubrique: "Academy", motsCles: ["forex", "change", "devises", "BEAC", "FCFA"] },
  { titre: "Formation crypto", href: "/academy/crypto", rubrique: "Academy", motsCles: ["bitcoin", "blockchain", "cryptomonnaie"] },
  { titre: "FX Carry Trade", href: "/research/strategies/fx-carry-trade", rubrique: "Recherche & Projets", motsCles: ["carry", "portage", "USD/JPY", "VaR", "régimes"] },
  { titre: "Interactive Dashboards", href: "/dashboards", rubrique: "Recherche & Projets", motsCles: ["dashboard", "tableau de bord", "VaR", "risque", "simulation"] },
  { titre: "Services", href: "/services", rubrique: "Services", motsCles: ["services", "accompagnement"] },
  { titre: "À propos", href: "/about", rubrique: "À propos", motsCles: ["présentation", "qui sommes-nous"] },
  { titre: "Épisode 1 — La Tulipomanie de 1637", href: "/videos/tulipomanie-1637", rubrique: "Risk Insights", motsCles: ["tulipomanie", "tulipe", "1637", "bulle spéculative", "crise financière", "épisode 1"] },
  { titre: "Livre blanc", href: "/version-exclusive", rubrique: "À propos", motsCles: ["livre blanc", "version exclusive"] },
];

// Ignore les accents et les majuscules
function normaliser(texte: string) {
  return texte.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

// Index construit à partir du menu (rubriques et sous-rubriques) et des pages supplémentaires
const INDEX_RECHERCHE: SearchEntry[] = (() => {
  const entrees: SearchEntry[] = [];
  for (const item of NAV_ITEMS) {
    entrees.push({ titre: item.label, href: item.href, rubrique: "Rubrique principale", motsCles: [] });
    for (const sub of item.children ?? []) {
      entrees.push({ titre: sub.label, href: sub.href, rubrique: item.label, motsCles: [], soon: sub.soon });
    }
  }
  // Pages supplémentaires : complètent une entrée du menu au même titre et même lien, sinon s'ajoutent
  for (const page of PAGES_RECHERCHE) {
    const existante = entrees.find((e) => e.href === page.href && normaliser(e.titre) === normaliser(page.titre));
    if (existante) existante.motsCles.push(...page.motsCles);
    else entrees.push({ ...page, motsCles: [...page.motsCles] });
  }
  return entrees;
})();

const INDEX_NORMALISE = INDEX_RECHERCHE.map((entree) => ({
  entree,
  titre: normaliser(entree.titre),
  texte: normaliser([entree.titre, entree.rubrique, ...entree.motsCles].join(" ")),
}));

function rechercher(requete: string): SearchEntry[] {
  const mots = normaliser(requete).split(/\s+/).filter(Boolean);
  if (mots.length === 0) return [];
  return INDEX_NORMALISE.filter((e) => mots.every((m) => e.texte.includes(m)))
    .map((e) => ({ e, score: e.titre.startsWith(mots[0]) ? 0 : e.titre.includes(mots[0]) ? 1 : 2 }))
    .sort((a, b) => a.score - b.score)
    .map(({ e }) => e.entree);
}

const estExterne = (href: string) => /^https?:\/\//.test(href);

function SearchDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [requete, setRequete] = useState("");
  const [actif, setActif] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const resultats = useMemo(() => rechercher(requete), [requete]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    setActif(0);
  }, [requete]);

  useEffect(() => {
    document.getElementById(`recherche-resultat-${actif}`)?.scrollIntoView({ block: "nearest" });
  }, [actif]);

  const ouvrir = (entree: SearchEntry) => {
    onClose();
    if (estExterne(entree.href)) window.open(entree.href, "_blank", "noopener,noreferrer");
    else router.push(entree.href);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown" && resultats.length > 0) {
      e.preventDefault();
      setActif((i) => (i + 1) % resultats.length);
    } else if (e.key === "ArrowUp" && resultats.length > 0) {
      e.preventDefault();
      setActif((i) => (i - 1 + resultats.length) % resultats.length);
    } else if (e.key === "Enter" && e.target === inputRef.current && resultats[actif]) {
      e.preventDefault();
      ouvrir(resultats[actif]);
    } else if (e.key === "Tab" && dialogRef.current) {
      // Garde le focus dans la fenêtre
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>("input, button, [href]:not([tabindex='-1'])");
      const premier = focusables[0];
      const dernier = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === premier) {
        e.preventDefault();
        dernier.focus();
      } else if (!e.shiftKey && document.activeElement === dernier) {
        e.preventDefault();
        premier.focus();
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center bg-[#0B1F3A]/60 px-4 pt-[12vh] backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Rechercher sur le site"
        onKeyDown={onKeyDown}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4">
          <SearchIcon className="h-5 w-5 shrink-0 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            value={requete}
            onChange={(e) => setRequete(e.target.value)}
            placeholder="Rechercher sur le site…"
            aria-label="Rechercher sur le site"
            role="combobox"
            aria-expanded={resultats.length > 0}
            aria-controls="recherche-resultats"
            aria-autocomplete="list"
            aria-activedescendant={resultats.length > 0 ? `recherche-resultat-${actif}` : undefined}
            autoComplete="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent py-4 text-base text-[#0B1F3A] outline-none placeholder:text-slate-400"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la recherche"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-2xl leading-none text-slate-500 transition hover:bg-[#EEF4FA] hover:text-[#0B1F3A]"
          >
            ×
          </button>
        </div>

        {requete.trim() !== "" && (
          <div className="max-h-[60vh] overflow-y-auto p-2">
            {resultats.length > 0 ? (
              <ul id="recherche-resultats" role="listbox" aria-label="Résultats de la recherche">
                {resultats.map((entree, i) => {
                  const classe = `flex items-center justify-between gap-3 rounded-xl px-4 py-3 transition ${
                    i === actif ? "bg-[#EEF4FA] text-[#163A6B]" : "text-[#0B1F3A] hover:bg-slate-50"
                  }`;
                  const contenu = (
                    <>
                      <span className="min-w-0">
                        <span className="block font-semibold">
                          {entree.titre}
                          {estExterne(entree.href) && (
                            <>
                              <span aria-hidden="true" className="ml-1 opacity-60">↗</span>
                              <span className="sr-only"> (nouvel onglet)</span>
                            </>
                          )}
                        </span>
                        <span className="block text-xs text-slate-500">{entree.rubrique}</span>
                      </span>
                      {entree.soon && <SoonTag />}
                    </>
                  );
                  return (
                    <li
                      key={`${entree.href}-${entree.titre}`}
                      id={`recherche-resultat-${i}`}
                      role="option"
                      aria-selected={i === actif}
                      onMouseEnter={() => setActif(i)}
                    >
                      {estExterne(entree.href) ? (
                        <a href={entree.href} target="_blank" rel="noopener noreferrer" tabIndex={-1} onClick={onClose} className={classe}>
                          {contenu}
                        </a>
                      ) : (
                        <Link href={entree.href} tabIndex={-1} onClick={onClose} className={classe}>
                          {contenu}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="px-4 py-6 text-center text-sm text-slate-600" role="status">
                Aucun résultat — essayez un autre mot ou{" "}
                <Link href="/contact" onClick={onClose} className="font-semibold text-[#163A6B] underline underline-offset-2 hover:text-[#B8892E]">
                  contactez-nous
                </Link>
              </p>
            )}
          </div>
        )}

        <div className="hidden border-t border-slate-200 px-4 py-2 text-xs text-slate-500 sm:block">
          ↑ ↓ pour naviguer · Entrée pour ouvrir · Échap pour fermer
        </div>
      </div>
    </div>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const focusAvantRecherche = useRef<HTMLElement | null>(null);

  useEffect(() => {
    document.body.style.overflow = open || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, searchOpen]);

  const close = () => {
    setOpen(false);
    setOpenGroup(null);
  };

  const ouvrirRecherche = () => {
    focusAvantRecherche.current = document.activeElement as HTMLElement | null;
    close();
    setSearchOpen(true);
  };

  const fermerRecherche = () => {
    setSearchOpen(false);
    // Rend le focus à l'élément qui avait ouvert la recherche (s'il est encore visible)
    const precedent = focusAvantRecherche.current;
    requestAnimationFrame(() => {
      if (precedent && precedent.isConnected && precedent.offsetParent !== null) precedent.focus();
    });
  };

  // Ctrl + K (ou Cmd + K sur Mac) ouvre la recherche
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (!searchOpen) {
          focusAvantRecherche.current = document.activeElement as HTMLElement | null;
          setOpen(false);
          setOpenGroup(null);
          setSearchOpen(true);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen]);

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
            <button
              type="button"
              onClick={ouvrirRecherche}
              aria-label="Rechercher sur le site (Ctrl + K)"
              title="Rechercher (Ctrl + K)"
              aria-haspopup="dialog"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-[#163A6B] transition hover:bg-[#EEF4FA]"
            >
              <SearchIcon className="h-5 w-5" />
            </button>
            <Link href="/sign-in" className="whitespace-nowrap rounded-lg px-3 py-2 text-[#163A6B] transition hover:bg-[#EEF4FA]">
              Sign in
            </Link>
            <Link href="/sign-up" className="whitespace-nowrap rounded-xl bg-[#0B1F3A] px-4 py-2 text-white transition hover:bg-[#163A6B]">
              Sign up
            </Link>
          </div>
        </nav>

        {/* Loupe et bouton menu : téléphones, tablettes et petits portables */}
        <div className="flex items-center gap-2 min-[1360px]:hidden">
        <button
          type="button"
          onClick={ouvrirRecherche}
          aria-label="Rechercher sur le site"
          aria-haspopup="dialog"
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-[#163A6B] transition hover:bg-[#EEF4FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163A6B]"
        >
          <SearchIcon className="h-5 w-5" />
        </button>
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
      </div>

      {searchOpen && <SearchDialog onClose={fermerRecherche} />}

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
          <button
            type="button"
            onClick={ouvrirRecherche}
            aria-haspopup="dialog"
            className="relative flex w-full items-center rounded-full border border-slate-300 bg-white py-2 pl-12 pr-4 text-left text-sm text-slate-400 transition hover:border-[#163A6B]"
          >
            <SearchIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            Rechercher sur le site…
          </button>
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
