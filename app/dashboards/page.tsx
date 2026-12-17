export const metadata = {
  title: "Interactive Dashboards | QuantMerlin Research",
  description:
    "Applications interactives d’aide à la décision : risque de marché, risque de crédit, risque systémique, liquidité, stress tests et intelligence artificielle.",
};

type Statut = "En développement" | "Planifié";

// Statut à mettre à jour ici, dashboard par dashboard. Les liens (href) s'ajoutent quand une application est en ligne.
const DASHBOARDS: { nom: string; domaine: string; resume: string; statut: Statut; projet?: string }[] = [
  {
    nom: "Multi-Asset Market Risk Dashboard",
    domaine: "Market Risk",
    resume: "VaR et Expected Shortfall d’un portefeuille multi-actifs, comparaison de quatre méthodes et backtesting des dépassements.",
    statut: "En développement",
    projet: "Projet 001 — VaR et ES multi-actifs",
  },
  {
    nom: "Corporate Credit Risk Dashboard",
    domaine: "Credit Risk",
    resume: "Modèle structurel de Merton : distance au défaut et probabilité de défaut à partir de la valeur des actifs.",
    statut: "Planifié",
    projet: "Projet 002 — Corporate Credit Risk Modeling",
  },
  {
    nom: "Global Banking Network Dashboard",
    domaine: "Systemic Risk",
    resume: "Interconnexions bancaires, institutions systémiques et canaux de propagation des chocs.",
    statut: "Planifié",
  },
  {
    nom: "Liquidity Risk Dashboard",
    domaine: "Liquidity Risk",
    resume: "Besoins de financement, horizons de survie et coussins de liquidité sous stress.",
    statut: "Planifié",
  },
  {
    nom: "Financial Contagion Simulator",
    domaine: "Stress Testing",
    resume: "Simulation de chocs et de leur diffusion entre institutions, marchés et secteurs.",
    statut: "Planifié",
  },
  {
    nom: "Portfolio Optimization Dashboard",
    domaine: "Portfolio Management",
    resume: "Allocation sous contraintes, frontière efficiente et contribution de chaque actif au risque.",
    statut: "Planifié",
  },
  {
    nom: "Fraud Detection Dashboard",
    domaine: "AI & Machine Learning",
    resume: "Détection de transactions suspectes sur données déséquilibrées, avec arbitrage précision-rappel.",
    statut: "Planifié",
  },
  {
    nom: "Integrated Risk Monitoring Dashboard",
    domaine: "Enterprise Risk Management",
    resume: "Vue consolidée des risques, seuils d’alerte et indicateurs avancés.",
    statut: "Planifié",
  },
];

const PANNEAUX = [
  ["A", "Executive Overview", "Indicateurs clés et synthèse des risques"],
  ["B", "Historical Analysis", "Évolution historique des indicateurs"],
  ["C", "Risk Analytics", "Mesures quantitatives des risques"],
  ["D", "Scenario & Stress Testing", "Chocs, scénarios extrêmes et analyses what-if"],
  ["E", "Model Validation", "Backtesting et tests statistiques"],
  ["F", "Risk Insights", "Interprétation et pistes d’atténuation"],
];

const PRINCIPES = [
  "Indicateurs avancés et retardés distingués",
  "Seuils d’alerte justifiés",
  "Attribution du risque par facteur",
  "Limites et incertitudes des modèles affichées",
  "Méthodologie, formules et références accessibles",
  "Export de rapports",
];

export default function DashboardsPage() {
  return (
    <div className="min-h-screen bg-[#EEF4FA] text-[#0B1F3A]">
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <p className="mb-5 inline-flex rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-[#163A6B]">
          QuantMerlin Research · Recherche &amp; Projets
        </p>
        <h1 className="mb-5 text-4xl font-black md:text-6xl">Interactive Dashboards</h1>
        <p className="max-w-3xl text-lg text-[#163A6B]">
          Nos projets de recherche deviennent des applications interactives d’aide à la décision : mesurer le risque,
          tester des scénarios, valider les modèles et comprendre leurs limites.
        </p>

        <h2 className="mt-14 mb-6 text-2xl font-black md:text-3xl">Nos applications</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {DASHBOARDS.map((d) => (
            <article key={d.nom} className="flex flex-col rounded-3xl border border-[#274B7A] bg-[#0B1F3A] p-7 text-white">
              <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="rounded-full bg-white/10 px-3 py-1">{d.domaine}</span>
                <span
                  className={`rounded-full px-3 py-1 ${
                    d.statut === "En développement" ? "bg-[#D6AC54] text-[#0B1F3A]" : "bg-[#D6AC54]/20 text-[#D6AC54]"
                  }`}
                >
                  {d.statut}
                </span>
              </div>
              <h3 className="text-2xl font-black">{d.nom}</h3>
              <p className="mt-3 flex-1 text-white/85">{d.resume}</p>
              {d.projet && <p className="mt-4 text-sm text-[#D6AC54]">Projet associé : {d.projet}</p>}
              <div className="mt-6 flex flex-wrap gap-3 border-t border-white/15 pt-5 text-sm font-semibold">
                {["Launch Dashboard", "Methodology", "Research Project"].map((b) => (
                  <span key={b} aria-disabled="true" className="cursor-not-allowed rounded-full border border-white/20 px-4 py-2 text-white/50">
                    {b}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <h2 className="mt-16 mb-3 text-2xl font-black md:text-3xl">Une architecture commune</h2>
        <p className="mb-6 max-w-3xl text-[#163A6B]">
          Chaque dashboard suit le même standard, accompagné d’un guide d’utilisation et d’une méthodologie détaillée.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PANNEAUX.map(([l, t, d]) => (
            <div key={l} className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1F3A] font-black text-[#D6AC54]">{l}</p>
              <h3 className="mt-3 font-bold">Panel {l} — {t}</h3>
              <p className="mt-1 text-sm text-slate-700">{d}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="mb-4 text-xl font-black">Nos principes</h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {PRINCIPES.map((p) => (
              <li key={p} className="flex gap-2 text-slate-700">
                <span className="font-bold text-[#D6AC54]">✓</span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-10 text-sm text-slate-600">
          Applications éducatives et analytiques. Elles ne constituent pas un conseil en investissement. Les résultats
          seront publiés après validation.
        </p>
      </section>
    </div>
  );
}
