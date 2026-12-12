import Link from "next/link";

export default function QuantMerlinWebsite() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#111827] font-sans">

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_top_right,_rgba(250,204,21,0.4),_transparent_40%)]"></div>

        <div className="max-w-7xl mx-auto px-6 py-14 sm:py-24 grid lg:grid-cols-2 gap-10 sm:gap-14 items-center">
          <div>
            <p className="mb-5 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-slate-200 bg-[#EEF4FA] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#163A6B] sm:text-sm">
              Quantitative Finance, Risk Analytics &amp; Artificial Intelligence
            </p>

            <h1 className="mb-6 break-words text-4xl font-black leading-tight text-[#0B1F3A] sm:text-5xl md:text-6xl">
              Anticiper le risque et{' '}
              <span className="text-[#163A6B]">préserver la richesse.</span>
            </h1>

            <p className="mb-8 max-w-2xl text-lg leading-relaxed text-[#163A6B]">
              QuantMerlin Analytics est une initiative indépendante spécialisée dans la finance quantitative, la gestion des risques financiers, la validation des modèles, l’intelligence artificielle et l’analyse de données. Notre mission : transformer les données, les modèles mathématiques et les méthodes statistiques en solutions analytiques rigoureuses pour comprendre les marchés, anticiper les risques et éclairer la décision.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/research"
                className="inline-block rounded-2xl bg-[#163A6B] px-6 py-3 font-bold text-white transition hover:bg-[#0B1F3A]"
              >
                Découvrir nos recherches
              </Link>

              <Link
                href="/academy"
                className="inline-block rounded-2xl border-2 border-[#163A6B] px-6 py-3 font-bold text-[#163A6B] transition hover:bg-[#163A6B] hover:text-white"
              >
                Explorer nos formations
              </Link>
            </div>
          </div>

          <div id="expertises" className="scroll-mt-28 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg sm:p-10">
            <h3 className="mb-6 text-3xl font-bold text-[#0B1F3A]">Nos domaines d’expertise</h3>
            <div className="space-y-2">
              {[
                { icon: "📐", titre: "Quantitative Finance", texte: "Financial Engineering · Asset Pricing · Portfolio Optimization · Systematic Trading", href: "/trading-algorithmique" },
                { icon: "⚖️", titre: "Financial Risk", texte: "Market Risk · Credit Risk · Liquidity Risk · Systemic Risk · Stress Testing", href: "/risk-management" },
                { icon: "✅", titre: "Model Validation", texte: "Model Governance · Backtesting · Model Auditing · Statistical Validation" },
                { icon: "🤖", titre: "AI & Machine Learning", texte: "Predictive Modeling · Deep Learning · Financial Forecasting · Responsible AI", href: "/financial-ai" },
                { icon: "📊", titre: "Data Analytics", texte: "Data Engineering · Statistical Analysis · Data Visualization · Business Intelligence" },
              ].map((d) => {
                const contenu = (
                  <>
                    <span className="text-3xl" aria-hidden="true">{d.icon}</span>
                    <span className="flex-1">
                      <span className="block font-semibold text-[#0B1F3A]">{d.titre}</span>
                      <span className="block text-sm text-slate-600">{d.texte}</span>
                    </span>
                  </>
                );
                // Piliers sans page dédiée (Model Validation, Data Analytics) : pas de lien, badge « Bientôt »
                return d.href ? (
                  <Link key={d.titre} href={d.href} className="group flex items-center gap-4 rounded-2xl p-3 transition hover:bg-[#EEF4FA]">
                    {contenu}
                    <span aria-hidden="true" className="text-[#D6AC54] transition group-hover:translate-x-1">→</span>
                  </Link>
                ) : (
                  <div key={d.titre} className="flex items-center gap-4 rounded-2xl p-3">
                    {contenu}
                    <span className="shrink-0 rounded-full bg-[#D6AC54]/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#B8892E]">Bientôt</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* À découvrir */}
      <section className="border-t border-slate-200 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-[#163A6B]">À découvrir</p>
            <h2 className="mb-6 text-3xl font-black text-[#0B1F3A] sm:text-4xl md:text-5xl">Commencez dès aujourd’hui</h2>
            <p className="mx-auto max-w-3xl text-lg text-[#374151]">
              Des formations, des outils interactifs et des analyses pour comprendre les marchés et décider avec méthode.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            {[
              { icon: "₿", tag: "Disponible", titre: "Initiation à la cryptomonnaie", texte: "Comprendre Bitcoin, la blockchain et les risques d’une opération, avec vidéo, sous-titres et quiz.", href: "/academy/crypto" },
              { icon: "💱", tag: "Disponible", titre: "Formation Forex", sous: "Des fondamentaux à la maîtrise des marchés des changes", texte: "Comprendre les marchés des changes, analyser leurs dynamiques, maîtriser les instruments financiers, développer des stratégies de trading et gérer efficacement les risques financiers.", href: "/academy/forex" },
              { icon: "🎬", tag: "Série vidéo", titre: "Les grandes crises financières", texte: "Explorer l’histoire des crises financières, comprendre leurs mécanismes, identifier les signaux d’alerte et tirer les enseignements nécessaires pour mieux anticiper les risques.", href: "/videos" },
              { icon: "📚", tag: "Bientôt", titre: "Bibliothèque de modèles", texte: "86 modèles de finance quantitative, du CAPM au deep learning, expliqués et illustrés.", href: "/research" },
            ].map((c) => (
              <Link
                key={c.titre}
                href={c.href}
                className="group flex flex-col rounded-[2rem] border border-[#163A6B]/30 bg-[#0B1F3A] p-8 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-[#163A6B] hover:shadow-xl"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className={`flex h-16 w-16 items-center justify-center rounded-2xl border border-[#274B7A] bg-[#163A6B] ${c.icon === "₿" ? "text-4xl font-black text-[#D6AC54]" : "text-3xl"}`} aria-hidden="true">{c.icon}</span>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${c.tag === "Bientôt" ? "bg-white/10 text-white/80" : "bg-[#D6AC54] text-[#0B1F3A]"}`}>{c.tag}</span>
                </div>
                <h3 className="mb-3 text-2xl font-black text-white">{c.titre}</h3>
                {c.sous && <p className="mb-3 font-semibold leading-snug text-[#D6AC54]">{c.sous}</p>}
                <p className="flex-1 leading-relaxed text-white/90">{c.texte}</p>
                <span className="mt-6 font-semibold text-[#D6AC54] transition group-hover:translate-x-1">Découvrir →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
<section className="py-24">
  <div className="max-w-5xl mx-auto px-6">
    <div className="bg-[#0B1F3A] border border-[#163A6B]/30 rounded-[2rem] p-10 md:p-14 shadow-2xl text-center">
      <p className="uppercase tracking-[0.3em] text-white text-sm font-bold mb-4">
       Contact & Réseau
      </p>

      <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
        Construisons votre autonomie financière
      </h2>

      <p className="text-white/90 text-lg mb-10 max-w-2xl mx-auto">
        Rejoignez QuantMerlin Analytics pour accéder à des analyses de marché, des formations et une approche quantitative des investissements.
      </p>

      {/* ✅ Grille contact avec gestion du texte long */}
      <div className="grid md:grid-cols-3 gap-6 text-left">
  
  {/* Téléphone */}
  <div className="bg-[#163A6B] p-6 rounded-2xl border border-[#274B7A] min-w-0 flex items-start gap-3">
    <span className="text-white text-xl">📞</span>
    <div>
      <p className="text-gray-400 text-sm">Téléphone</p>
      <h3 className="text-base font-bold break-all text-white">+237 656 545 451</h3>
    </div>
  </div>

  {/* Email */}
  <div className="bg-[#102B5C] p-6 rounded-2xl border border-white/5 min-w-0 flex items-start gap-3">
    <span className="text-white text-xl">✉️</span>
    <div>
      <p className="text-gray-400 text-sm">Email</p>
      <a href="mailto:contact@quantmerlinanalytics.com" className="text-base font-bold break-all text-white hover:underline">
        contact@quantmerlinanalytics.com
      </a>
    </div>
  </div>

  {/* Site Web */}
  <div className="bg-[#102B5C] p-6 rounded-2xl border border-white/5 min-w-0 flex items-start gap-3">
    <span className="text-white text-xl">🌐</span>
    <div>
      <p className="text-white/70 text-sm">Site Web</p>
      <a href="https://quantmerlinanalytics.com" target="_blank" rel="noopener noreferrer" className="text-base font-bold break-all text-white hover:underline">
        quantmerlinanalytics.com
      </a>
    </div>
  </div>
  
</div>
    </div>
  </div>
</section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8 bg-[#0B1F3A] text-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© 2026 QuantMerlin Analytics — Tous droits réservés.</p>

          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-yellow-400 transition">LinkedIn</a>
            <a href="#" className="hover:text-yellow-400 transition">WhatsApp</a>
            <a href="#" className="hover:text-yellow-400 transition">Blog</a>
          </div>
        </div>
      </footer>
    </div>
  );
}