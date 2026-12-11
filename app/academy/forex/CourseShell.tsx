"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Box, H, Table, type Section } from "./ui";

// Lien du bouton « Débloquer la formation » : à remplacer par la page de paiement de la formation Forex
const INSCRIPTION_URL = "/academy/forex/inscription";


export type Verrou = { id: string; title: string };

export default function CourseShell({ sections, locked = [], quiz = null, proprietaire = false, finAcces }: { sections: Section[]; locked?: Verrou[]; quiz?: ReactNode; proprietaire?: boolean; finAcces?: string }) {
  const SECTIONS = sections;
  const [active, setActive] = useState<string>("intro");
  const heading = useRef<HTMLHeadingElement>(null);
  const index = SECTIONS.findIndex((s) => s.id === active);
  const section = SECTIONS[index];

  useEffect(() => { heading.current?.focus(); }, [active]);

  const navBtn = (id: string, label: ReactNode) => (
    <button
      key={id}
      type="button"
      aria-current={active === id ? "true" : undefined}
      onClick={() => setActive(id)}
      className="flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left hover:bg-white/10 aria-[current=true]:bg-white/20"
    >
      {label}
    </button>
  );
  const btn = "rounded-xl bg-[#163A6B] px-4 py-2.5 font-semibold text-white hover:bg-[#0B1F3A]";

  return (
    <div className="min-h-screen bg-[#EEF4FA] text-[#0B1F3A]">
      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <p className="inline-flex rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-[#163A6B]">QuantMerlin Academy · Formation Forex</p>
          {proprietaire && (
            <a href="/acces?sortir=1" className="inline-flex rounded-full bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-[#D6AC54]" title="Cliquer pour retirer l’accès de ce navigateur">
              Accès propriétaire · se déconnecter
            </a>
          )}
          {proprietaire && (
            <a href="/academy/forex/eleves" className="inline-flex rounded-full border border-[#D6AC54] bg-white px-4 py-2 text-sm font-semibold text-[#0B1F3A]">
              Créer un accès élève →
            </a>
          )}
          {finAcces && (
            <p className="inline-flex rounded-full bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-[#D6AC54]">Accès complet jusqu’au {finAcces}</p>
          )}
        </div>
        <h1 className="mb-5 text-4xl font-black md:text-6xl">Comprendre le <span className="text-[#163A6B]">marché Forex</span></h1>
        <p className="mb-8 max-w-3xl text-lg text-[#163A6B] md:text-xl">Module 01 · Des fondamentaux du marché des changes à la gestion avancée des risques financiers.</p>
        <dl className="flex flex-wrap gap-4">
          {[["Leçons", "4"], ["Quiz", "10 questions"], ["Niveau", "Débutant"]].map(([l, v]) => (
            <div key={l} className="rounded-2xl border border-[#274B7A] bg-[#102B5C] px-6 py-4 text-white">
              <dt className="text-sm text-white/90">{l}</dt>
              <dd className="text-2xl font-black md:text-3xl">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-t border-slate-200 bg-white py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl items-start gap-6 px-6 lg:grid-cols-[minmax(16rem,21rem)_minmax(0,1fr)]">
          <nav aria-label="Programme du module" className="rounded-3xl border border-[#274B7A] bg-[#0B1F3A] p-4 text-[#EEF4FA] lg:sticky lg:top-24">
            <p className="px-3 pb-3 pt-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#D6AC54]">Module 01</p>
            {navBtn("intro", <span>Votre parcours</span>)}
            {SECTIONS.map((s) => navBtn(s.id, <><span className="shrink-0 font-semibold tabular-nums text-blue-200">{s.id}</span><span>{s.title}</span></>))}
            {locked.map((v) => navBtn(v.id, <><span className="shrink-0 font-semibold tabular-nums text-blue-200">{v.id}</span><span className="flex-1">{v.title}</span><span className="shrink-0 whitespace-nowrap rounded-full bg-[#D6AC54]/20 px-2 py-0.5 text-xs font-semibold text-[#D6AC54]"><span aria-hidden="true">🔒 </span>Premium</span></>))}
            {navBtn("quiz", <><span className="flex-1">Quiz de fin de module</span>{!quiz && <span className="shrink-0 whitespace-nowrap rounded-full bg-[#D6AC54]/20 px-2 py-0.5 text-xs font-semibold text-[#D6AC54]"><span aria-hidden="true">🔒 </span>Premium</span>}</>)}
            {navBtn("ressources", <span>Références et vocabulaire</span>)}
          </nav>

          <article className="min-w-0 rounded-3xl border border-slate-200 bg-[#F8FAFC] p-5 leading-relaxed sm:p-8">
            {active === "intro" && (
              <>
                <h2 ref={heading} tabIndex={-1} className="text-2xl font-black sm:text-3xl">Votre parcours</h2>
                <p className="mt-4">Un voyageur de Yaoundé prépare son séjour en France. Un importateur de Douala doit payer une facture en dollars. Tous deux rencontrent le même marché : celui des changes. Pourtant, leurs risques ne sont pas identiques. Pourquoi ?</p>
                <p className="mt-4">À la fin de ce module, vous saurez expliquer le Forex, lire une cotation, convertir des devises, comprendre la parité du franc CFA, mesurer une exposition au risque de change et interpréter les statistiques mondiales.</p>
                <Box title="Méthode de travail">Refaites les calculs, identifiez les hypothèses, puis répondez au quiz sans consulter le corrigé. Les simulations sont fictives sauf les données explicitement datées.</Box>
                <button type="button" className={`mt-4 ${btn}`} onClick={() => setActive("1")}>Commencer la leçon 1 →</button>
              </>
            )}

            {section && (
              <>
                <p className="text-sm font-semibold text-[#163A6B]">Module 01 · {section.lesson}</p>
                <h2 ref={heading} tabIndex={-1} className="mt-1 text-2xl font-black sm:text-3xl">{section.title}</h2>
                <p className="mt-3 text-sm text-slate-700"><strong>Objectif.</strong> {section.objective}</p>
                <div className="mt-2">{section.body}</div>
                <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-200 pt-5">
                  {index > 0 && <button type="button" className={btn} onClick={() => setActive(SECTIONS[index - 1].id)}>← Leçon précédente</button>}
                  <button type="button" className={btn} onClick={() => setActive(SECTIONS[index + 1]?.id ?? locked[0]?.id ?? "quiz")}>
                    {index + 1 < SECTIONS.length || locked.length > 0 ? "Leçon suivante →" : "Passer au quiz →"}
                  </button>
                </div>
              </>
            )}

            {active === "quiz" && quiz && (
              <>
                <h2 ref={heading} tabIndex={-1} className="text-2xl font-black sm:text-3xl">Quiz de fin de module</h2>
                {quiz}
              </>
            )}

            {(locked.some((v) => v.id === active) || (active === "quiz" && !quiz)) && (
              <div className="rounded-2xl border-2 border-[#D6AC54] bg-white p-6 sm:p-8">
                <p className="text-4xl" aria-hidden="true">🔒</p>
                <h2 ref={heading} tabIndex={-1} className="mt-3 text-2xl font-black sm:text-3xl">Contenu réservé aux inscrits</h2>
                <p className="mt-3 text-slate-700">Vous avez découvert l’introduction et la leçon 1. La suite de la formation Forex est réservée aux apprenants inscrits :</p>
                <ul className="mt-4 space-y-2">
                  {[...locked.map((v) => `Leçon ${v.id} — ${v.title}`), "Quiz final corrigé (10 questions)", "Simulateurs : couverture, rendement international, effet de levier"].map((t) => (
                    <li key={t} className="flex items-start gap-3"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0B1F3A] text-xs font-bold text-[#D6AC54]">✓</span><span>{t}</span></li>
                  ))}
                </ul>
                <a href={INSCRIPTION_URL} className="mt-6 inline-block rounded-2xl bg-[#D6AC54] px-6 py-3 font-bold text-[#0B1F3A] transition hover:bg-[#E6C277]">Débloquer la formation →</a>
              </div>
            )}

            {active === "ressources" && (
              <>
                <h2 ref={heading} tabIndex={-1} className="text-2xl font-black sm:text-3xl">Références et vocabulaire</h2>
                <H>Sources institutionnelles</H>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700">
                  <li>BRI — Enquête triennale 2025, résultats définitifs publiés en juin 2026.</li>
                  <li>BRI — <em>Global FX markets when hedging takes centre stage</em>, décembre 2025.</li>
                  <li>BEAC — FAQ sur la parité du FCFA ; cours indicatifs du 8 décembre 2026.</li>
                  <li>Fédération mondiale des bourses — statistiques du premier semestre 2025.</li>
                </ul>
                <H>Vocabulaire essentiel</H>
                <Table
                  head={["Français", "Anglais"]}
                  rows={[["Marché des changes", "Foreign exchange market"], ["Taux de change", "Exchange rate"], ["Risque de change", "Foreign exchange risk"], ["Volume de transactions", "Turnover"], ["Liquidité", "Liquidity"], ["Écart achat-vente", "Bid-ask spread"], ["Couverture", "Hedging"]]}
                />
                <p className="mt-6 font-semibold text-[#163A6B]">Prochain module : les devises négociées sur le Forex.</p>
              </>
            )}
          </article>
        </div>
      </section>
    </div>
  );
}
