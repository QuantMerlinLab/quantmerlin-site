import Link from "next/link";

export const metadata = {
  title: "Stratégies de trading | QuantMerlin Research",
  description: "Projets de recherche quantitative sur les stratégies de trading : méthodologie, code Python original, backtests et analyse des risques.",
};

const PROJETS = [
  {
    href: "/research/strategies/fx-carry-trade",
    marche: "Forex · USD/JPY",
    titre: "FX Carry Trade",
    sousTitre: "Performance, Risk and Market Regimes",
    resume: "Le portage USD/JPY résiste-t-il aux coûts, aux crises et aux débouclages brutaux ? Trois stratégies comparées, dont une conditionnée aux régimes de marché.",
    statut: "En développement",
    prix: "99 900 FCFA",
  },
];

export default function StrategiesPage() {
  return (
    <div className="min-h-screen bg-[#EEF4FA] text-[#0B1F3A]">
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <p className="mb-5 inline-flex rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-[#163A6B]">QuantMerlin Research · Recherche quantitative</p>
        <h1 className="mb-5 text-4xl font-black md:text-6xl">Stratégies de trading</h1>
        <p className="max-w-3xl text-lg text-[#163A6B]">
          Des projets de recherche documentés et reproductibles : fondements économiques, modèles statistiques,
          backtests et analyse approfondie des risques. Pas des signaux de trading.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PROJETS.map((p) => (
            <Link key={p.href} href={p.href} className="group flex flex-col rounded-3xl border border-[#274B7A] bg-[#0B1F3A] p-7 text-white transition hover:-translate-y-0.5 hover:shadow-xl">
              <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="rounded-full bg-white/10 px-3 py-1">{p.marche}</span>
                <span className="rounded-full bg-[#D6AC54]/20 px-3 py-1 text-[#D6AC54]">{p.statut}</span>
              </div>
              <h2 className="text-3xl font-black">{p.titre}</h2>
              <p className="mt-1 font-semibold text-[#D6AC54]">{p.sousTitre}</p>
              <p className="mt-4 flex-1 text-white/85">{p.resume}</p>
              <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4">
                <span className="text-xl font-black">{p.prix}</span>
                <span className="font-semibold text-[#D6AC54] group-hover:underline">Découvrir le projet →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
