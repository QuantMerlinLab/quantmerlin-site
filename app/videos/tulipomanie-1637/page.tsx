import type { Metadata } from "next";
import Link from "next/link";
import EpisodePlayer from "@/components/EpisodePlayer";
import { tulipomanie1637 } from "@/lib/episodes/tulipomanie-1637";

const ep = tulipomanie1637;
const TITRE = `Épisode ${ep.number} — ${ep.title} : ${ep.subtitle.toLowerCase()}`;
// Adresse complète : le site n'a pas de metadataBase, les aperçus de partage exigent une URL absolue
const COUVERTURE = `https://www.quantmerlinanalytics.com${ep.thumbnail}`;

export const metadata: Metadata = {
  title: `${ep.title} | Les grandes crises financières | QuantMerlin Analytics`,
  description: ep.description,
  openGraph: {
    title: TITRE,
    description: ep.description,
    url: `https://www.quantmerlinanalytics.com/videos/${ep.slug}`,
    siteName: "QuantMerlin Analytics",
    locale: "fr_CM",
    type: "video.episode",
    images: [{ url: COUVERTURE, width: 1920, height: 1080, alt: `${ep.series} — ${TITRE}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITRE,
    description: ep.description,
    images: [COUVERTURE],
  },
};

export default function TulipomaniePage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0B1F3A]">
      {/* Fil d'Ariane */}
      <nav aria-label="Fil d’Ariane" className="bg-[#0B1F3A] text-sm text-white/70">
        <ol className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-6 pt-6">
          <li>
            <Link href="/Analyse" className="transition hover:text-[#D6AC54]">Risk Insights</Link>
          </li>
          <li aria-hidden="true">›</li>
          <li>
            <Link href="/videos" className="transition hover:text-[#D6AC54]">Les grandes crises financières</Link>
          </li>
          <li aria-hidden="true">›</li>
          <li aria-current="page" className="font-semibold text-white">Épisode {ep.number}</li>
        </ol>
      </nav>

      <EpisodePlayer episode={ep} />

      <div className="mx-auto max-w-5xl px-6 pb-16">
        <Link
          href="/videos"
          className="inline-block rounded-2xl border-2 border-[#163A6B] px-6 py-3 font-bold text-[#163A6B] transition hover:bg-[#163A6B] hover:text-white"
        >
          ← Tous les épisodes
        </Link>
      </div>
    </main>
  );
}
