import Link from "next/link";

export const metadata = {
  title: "Vidéos | QuantMerlin Analytics",
  description:
    "Les grandes crises financières racontées en vidéo : le récit, puis les risques, les signaux d’alerte et les décisions à préparer.",
};

const EPISODES: { numero: number; titre: string; lieu: string; resume: string; href?: string }[] = [
  {
    numero: 1,
    titre: "La tulipomanie",
    lieu: "Provinces-Unies · 1636–1637",
    resume: "Contrats à terme sur des bulbes, prix qui s’envolent puis s’effondrent : la première bulle spéculative documentée.",
    href: "/videos/tulipomanie-1637",
  },
  {
    numero: 2,
    titre: "John Law et le système de Mississippi",
    lieu: "France · 1716–1720",
    resume: "Papier-monnaie, Compagnie du Mississippi et actions financées par la banque : quand la création monétaire nourrit la bulle.",
  },
  {
    numero: 3,
    titre: "La bulle des mers du Sud",
    lieu: "Londres · 1720",
    resume: "Même Isaac Newton y a perdu une partie de sa fortune : dette publique, actions et achats à crédit.",
  },
];

export default function VideosPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0B1F3A]">
      <section className="bg-gradient-to-br from-[#0B1F3A] to-[#163A6B] text-white">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#D6AC54] sm:text-sm">Série vidéo</p>
          <h1 className="mb-6 text-4xl font-black leading-tight sm:text-5xl md:text-6xl">Les grandes crises financières</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-white/90">
            Chaque épisode raconte une crise, puis en tire les risques, les signaux d’alerte et les décisions qu’un investisseur aurait pu préparer.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {EPISODES.map((ep) => (
            <article key={ep.numero} className="flex flex-col rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
              <span className="w-fit rounded-full bg-[#0B1F3A] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#D6AC54]">
                Épisode {ep.numero}
              </span>
              <h2 className="mt-4 text-2xl font-black">{ep.titre}</h2>
              <p className="mt-1 text-sm font-semibold text-[#163A6B]">{ep.lieu}</p>
              <p className="mt-4 flex-1 leading-relaxed text-[#374151]">{ep.resume}</p>
              {ep.href ? (
                <Link
                  href={ep.href}
                  className="mt-6 inline-block w-fit rounded-xl bg-[#163A6B] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0B1F3A]"
                >
                  Voir l’épisode {ep.numero} →
                </Link>
              ) : (
                <span className="mt-6 inline-block w-fit rounded-xl bg-[#EEF4FA] px-4 py-2 text-sm font-semibold text-[#163A6B]">
                  Vidéo bientôt en ligne ici
                </span>
              )}
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
