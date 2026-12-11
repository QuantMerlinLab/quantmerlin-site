import Link from "next/link";

export const metadata = {
  title: "FX Carry Trade : Performance, Risk and Market Regimes | QuantMerlin Research",
  description: "Projet de recherche quantitative sur le portage USD/JPY (2010–2026) : backtests, VaR, Expected Shortfall, stress tests et filtre de régime de marché.",
};

// Tarif et statut : à modifier ici uniquement
const PRIX = "99 900 FCFA";
const PRIX_EUR = "152 €"; // parité fixe 1 EUR = 655,957 FCFA
const DISPONIBLE = false; // passer à true quand tous les livrables sont validés

const FICHE = [
  ["Marché", "Foreign Exchange"],
  ["Paire", "USD/JPY"],
  ["Période", "2010–2026"],
  ["Environnement", "Python"],
  ["Catégorie", "Quantitative Trading"],
];

const ETAPES = [
  "Collecte des données historiques USD/JPY",
  "Collecte des taux d’intérêt américains et japonais",
  "Contrôle de la qualité des données",
  "Construction de la stratégie de carry trade",
  "Backtesting historique",
  "Comparaison avec une exposition directionnelle USD/JPY",
  "Analyse des performances",
  "Analyse des risques extrêmes",
  "Détection des régimes de marché",
  "Carry trade avec filtre de régime",
  "Comparaison des stratégies",
  "Conclusions et limites",
];

const CRISES = [
  ["2010–2012", "Crise des dettes souveraines européennes"],
  ["2015–2016", "Ralentissement économique chinois"],
  ["2020", "Crise de la COVID-19"],
  ["2022–2023", "Resserrement monétaire américain"],
  ["Août 2024", "Débouclage du carry trade sur le yen"],
  ["2025–2026", "Évolution des politiques monétaires américaine et japonaise"],
];

const STRATEGIES = [
  ["A", "Traditional Carry Trade", "Exploitation du différentiel de taux d’intérêt entre le dollar et le yen."],
  ["B", "Volatility-Adjusted Carry Trade", "Taille des positions ajustée en fonction de la volatilité observée."],
  ["C", "Regime-Aware Carry Trade", "Exposition activée ou réduite selon le régime de marché détecté (modèles à changement de régime)."],
];

const INDICATEURS = [
  "Rendement cumulé et annualisé", "Volatilité annualisée", "Ratios de Sharpe, Sortino et Calmar", "Maximum Drawdown",
  "Value at Risk (VaR)", "Expected Shortfall (ES)", "Skewness et kurtosis", "Coûts de transaction et de financement",
  "Stress testing", "Risque de débouclage brutal (carry trade unwind)",
];

const ACCES: [string, boolean][] = [
  ["Présentation du projet", true],
  ["Problématique de recherche", true],
  ["Résumé scientifique (abstract)", true],
  ["Aperçu de quelques graphiques", true],
  ["Méthodologie détaillée", false],
  ["Code Python complet", false],
  ["Résultats du backtesting", false],
  ["Analyse des risques", false],
  ["Dashboard interactif", false],
  ["Rapport PDF téléchargeable", false],
];

const LIVRABLES = [
  "Rapport de recherche quantitative complet",
  "Code source Python original",
  "Modèles mathématiques et méthodologie",
  "Données historiques et traitement des données",
  "Backtesting des trois stratégies",
  "VaR, Expected Shortfall et drawdown",
  "Détection des régimes de marché",
  "Stress testing et analyse des crises",
  "Dashboard interactif",
  "Documentation technique",
];

const titreSection = "mb-6 text-2xl font-black md:text-3xl";
const carte = "rounded-3xl border border-slate-200 bg-white p-6 sm:p-8";

export default function FxCarryTradePage() {
  return (
    <div className="min-h-screen bg-[#EEF4FA] text-[#0B1F3A]">
      <section className="bg-[#0B1F3A] text-white">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-[#D6AC54]">QUANTMERLIN RESEARCH · STRATÉGIES DE TRADING</p>
          <h1 className="text-4xl font-black md:text-6xl">FX Carry Trade</h1>
          <p className="mt-3 text-xl font-semibold text-[#D6AC54] md:text-2xl">Performance, Risk and Market Regimes</p>
          <p className="mt-4 max-w-3xl text-lg text-white/85">Analyse quantitative de la stratégie de portage USD/JPY.</p>
          <dl className="mt-10 flex flex-wrap gap-3">
            {FICHE.map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-white/15 bg-white/5 px-5 py-3">
                <dt className="text-xs text-white/70">{k}</dt>
                <dd className="font-bold">{v}</dd>
              </div>
            ))}
            <div className="rounded-2xl border border-[#D6AC54]/60 bg-[#D6AC54]/10 px-5 py-3">
              <dt className="text-xs text-white/70">Statut</dt>
              <dd className="font-bold text-[#D6AC54]">{DISPONIBLE ? "Disponible" : "En développement"}</dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-14 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="min-w-0 space-y-8">
          <section className={carte}>
            <h2 className={titreSection}>Objectif de la recherche</h2>
            <p className="leading-relaxed text-slate-700">
              Déterminer dans quelle mesure une stratégie consistant à emprunter dans une devise à faible taux d’intérêt,
              comme le yen japonais, pour investir dans une devise mieux rémunérée, comme le dollar américain sur certaines
              périodes, peut générer une performance durable une fois pris en compte les risques et les coûts.
            </p>
          </section>

          <section className={carte}>
            <h2 className={titreSection}>Trois stratégies comparées</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {STRATEGIES.map(([l, t, d]) => (
                <div key={l} className="rounded-2xl bg-[#EEF4FA] p-5">
                  <p className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1F3A] font-black text-[#D6AC54]">{l}</p>
                  <h3 className="mt-3 font-bold">{t}</h3>
                  <p className="mt-2 text-sm text-slate-700">{d}</p>
                </div>
              ))}
            </div>
          </section>

          <section className={carte}>
            <h2 className={titreSection}>Démarche de recherche</h2>
            <ol className="grid gap-3 sm:grid-cols-2">
              {ETAPES.map((e, i) => (
                <li key={e} className="flex items-start gap-3">
                  <span className="shrink-0 font-black tabular-nums text-[#D6AC54]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-slate-700">{e}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className={carte}>
            <h2 className={titreSection}>Périodes de crise étudiées</h2>
            <table className="w-full text-left text-sm">
              <tbody>
                {CRISES.map(([p, ev]) => (
                  <tr key={p} className="border-t border-slate-200">
                    <th className="whitespace-nowrap py-3 pr-4 font-bold">{p}</th>
                    <td className="py-3 text-slate-700">{ev}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className={carte}>
            <h2 className={titreSection}>Indicateurs de performance et de risque</h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {INDICATEURS.map((x) => (
                <li key={x} className="flex gap-2 text-slate-700"><span className="font-bold text-[#163A6B]">•</span>{x}</li>
              ))}
            </ul>
          </section>

          <section className={carte}>
            <h2 className={titreSection}>Accès gratuit et accès complet</h2>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-slate-500"><th className="pb-2">Contenu</th><th className="pb-2 text-center">Gratuit</th><th className="pb-2 text-center">Complet</th></tr>
              </thead>
              <tbody>
                {ACCES.map(([c, libre]) => (
                  <tr key={c} className="border-t border-slate-200">
                    <td className="py-2.5">{c}</td>
                    <td className="py-2.5 text-center font-bold text-[#163A6B]">{libre ? "✓" : "—"}</td>
                    <td className="py-2.5 text-center font-bold text-[#163A6B]">✓</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <p className="text-sm text-slate-600">
            Projet de recherche original de QuantMerlin Analytics. Tous les résultats seront recalculés et validés avant
            publication. Les performances passées ne préjugent pas des performances futures ; ce projet ne constitue pas un
            conseil en investissement.
          </p>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-3xl border-2 border-[#D6AC54] bg-[#0B1F3A] p-7 text-white">
            <p className="text-sm text-white/70">Accès complet au projet</p>
            <p className="mt-1 text-4xl font-black text-[#D6AC54]">{PRIX}</p>
            <p className="text-sm text-white/70">soit {PRIX_EUR} · paiement unique</p>
            <ul className="mt-6 space-y-2 text-sm">
              {LIVRABLES.map((l) => (
                <li key={l} className="flex items-start gap-2"><span className="font-bold text-[#D6AC54]">✓</span><span className="text-white/90">{l}</span></li>
              ))}
            </ul>
            {DISPONIBLE ? (
              <Link href="/contact" className="mt-7 block rounded-2xl bg-[#D6AC54] px-5 py-3 text-center font-bold text-[#0B1F3A] hover:bg-[#E6C277]">Déverrouiller le projet</Link>
            ) : (
              <a href="mailto:contact@quantmerlinanalytics.com?subject=FX%20Carry%20Trade%20%E2%80%94%20pr%C3%A9venez-moi%20du%20lancement" className="mt-7 block rounded-2xl bg-[#D6AC54] px-5 py-3 text-center font-bold text-[#0B1F3A] hover:bg-[#E6C277]">
                Être prévenu du lancement
              </a>
            )}
            <p className="mt-4 text-center text-xs text-white/60">Accès permanent · Licence d’utilisation personnelle, sans droit de redistribution</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
