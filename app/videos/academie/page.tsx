import Link from "next/link";
import VideoLecon from "@/components/VideoLecon";

export const metadata = {
  title: "Vidéos de l’Académie | QuantMerlin Analytics",
  description: "Les vidéos des cours de la QuantMerlin Academy, à regarder directement.",
};

// Ajoutez ici chaque nouvelle vidéo de cours (les fichiers vont dans public/videos)
const VIDEOS = [
  {
    cours: "Initiation à la Cryptomonnaie",
    titre: "Introduction au module 1",
    video: "/videos/module-1-introduction.mp4",
    sousTitres: "/videos/module1-introduction.fr.vtt",
    chapitres: "/videos/module1-introduction.chapitres.vtt",
    lienCours: "/academy/crypto",
  },
];

const A_VENIR = [
  "Leçon 1 — Actif, réseau et portefeuille",
  "Leçon 2 — Payer, afficher un prix et conserver de la valeur",
  "Leçon 3 — Prix, capitalisation et liquidité",
  "Leçon 4 — Stablecoins et risque de perte de parité",
];

export default function VideosAcademiePage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0B1F3A]">
      <section className="bg-gradient-to-br from-[#0B1F3A] to-[#163A6B] text-white">
        <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#D6AC54] sm:text-sm">QuantMerlin Academy</p>
          <h1 className="text-4xl font-black leading-tight sm:text-5xl">Vidéos de l’Académie</h1>
        </div>
      </section>

      <section className="mx-auto max-w-5xl space-y-12 px-6 py-14">
        {VIDEOS.map((v) => (
          <article key={v.video}>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#163A6B]">{v.cours}</p>
            <h2 className="mb-5 mt-1 text-2xl font-black sm:text-3xl">{v.titre}</h2>
            <div className="overflow-hidden rounded-xl">
              <VideoLecon
                titre={v.titre}
                video={v.video}
                apercu="/images/couverture_initiation_cryptomonnaie.jpg"
                sousTitres={v.sousTitres}
                chapitres={v.chapitres}
              />
            </div>
            <Link
              href={v.lienCours}
              className="mt-5 inline-block rounded-2xl bg-[#163A6B] px-6 py-3 font-bold text-white transition hover:bg-[#0B1F3A]"
            >
              Voir le cours complet →
            </Link>
          </article>
        ))}

        <div className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
          <h2 className="text-xl font-extrabold">Prochaines vidéos</h2>
          <ul className="mt-4 space-y-3">
            {A_VENIR.map((t) => (
              <li key={t} className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3 last:border-0">
                <span className="text-[#374151]">{t}</span>
                <span className="shrink-0 rounded-full bg-[#D6AC54]/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#B8892E]">
                  Bientôt
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
