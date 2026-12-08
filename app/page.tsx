import Link from "next/link";

export default function QuantMerlinWebsite() {
  const services = [
    {
      title: 'Recherche quantitative',
      desc: 'Analyses des marchés financiers fondées sur les données, les statistiques et les modèles quantitatifs.'
    },
    {
      title: 'Risques & portefeuille',
      desc: 'Mesurer, modéliser et piloter le risque : volatilité, liquidité, crédit et scénarios de crise.'
    },
    {
      title: 'IA financière',
      desc: 'L’intelligence artificielle appliquée à l’analyse des marchés et à la décision financière.'
    },
    {
      title: 'Trading algorithmique',
      desc: 'Concevoir, tester et encadrer des stratégies systématiques avec une gestion du risque rigoureuse.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#111827] font-sans">

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_top_right,_rgba(250,204,21,0.4),_transparent_40%)]"></div>

        <div className="max-w-7xl mx-auto px-6 py-14 sm:py-24 grid lg:grid-cols-2 gap-10 sm:gap-14 items-center">
          <div>
            <p className="mb-5 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-slate-200 bg-[#EEF4FA] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#163A6B] sm:text-sm">
              Quantitative Finance &amp; Risk Analytics
            </p>

            <h1 className="mb-6 break-words text-4xl font-black leading-tight text-[#0B1F3A] sm:text-5xl md:text-6xl">
              Anticiper le risque et{' '}
              <span className="text-[#163A6B]">préserver la richesse.</span>
            </h1>

            <p className="mb-8 max-w-2xl text-lg leading-relaxed text-[#163A6B]">
              Finance quantitative, modélisation des risques et intelligence artificielle au service de la décision financière.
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

          <div className="bg-white border border-slate-200 rounded-[2rem] p-6 sm:p-10 shadow-lg">
          <h3 className="text-3xl font-bold text-[#0B1F3A] mb-8">
            Notre Mission
          </h3>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <span className="text-3xl">📘</span>
              <p className="font-semibold">
                Formation en Finance Quantitative
              </p>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-3xl">📊</span>
              <p className="font-semibold">
                Recherche et Analyse des Marchés
              </p>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-3xl">⚖️</span>
              <p className="font-semibold">
                Gestion du Risque
              </p>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-3xl">💡</span>
              <p className="font-semibold">
                Intelligence Financière
              </p>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[#163A6B] uppercase tracking-[0.3em] text-sm font-bold mb-4">Nos Expertises</p>

            <h2 className="text-4xl md:text-5xl font-black text-[#0B1F3A] mb-6">
              Une approche moderne de la finance quantitative
            </h2>

            <p className="text-[#374151] max-w-3xl mx-auto text-lg">
              Développez vos compétences financières grâce à des méthodes structurées basées sur les données, les statistiques et les marchés globaux.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-[#0B1F3A] border border-[#163A6B]/30 shadow-lg hover:shadow-xl hover:border-[#163A6B] transition rounded-[2rem] p-8 hover:-translate-y-1 duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#163A6B] border border-[#274B7A] flex items-center justify-center text-white text-2xl mb-6">
                  📈
                </div>

                <h3 className="text-2xl font-black text-white mb-4">{service.title}</h3>
                <p className="text-white leading-relaxed">{service.desc}</p>
              </div>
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