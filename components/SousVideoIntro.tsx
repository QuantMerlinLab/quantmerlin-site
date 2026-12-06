'use client';

/**
 * Bloc placé sous la vidéo d'introduction du module 1
 * QuantMerlin Academy — couleurs : bleu nuit, blanc, gris, or
 *
 * À placer dans : components/SousVideoIntro.tsx
 *
 * Utilisation (juste sous <VideoLecon … />) :
 *   <SousVideoIntro
 *     onCommencer={() => setActive("ID-DE-LA-LECON-1-1")}
 *     pdf="/pdf/NOM-EXACT-DU-FICHIER.pdf"
 *   />
 */

type Props = {
  /** Action du bouton « Commencer la leçon 1.1 » */
  onCommencer?: () => void;
  /** Chemin du PDF dans public/ (sans PDF : la carte affiche « Bientôt disponible ») */
  pdf?: string;
  pdfTitre?: string;
  pdfDescription?: string;
};

const OBJECTIFS = [
  'Distinguer le cryptoactif, le réseau qui le fait circuler et le portefeuille qui permet de l’utiliser.',
  'Comprendre comment une facture libellée en FCFA peut être réglée en bitcoin.',
  'Comparer le prix unitaire, la capitalisation et la liquidité d’un jeton.',
  'Repérer deux situations qui peuvent faire varier la valeur d’un stablecoin en francs CFA.',
];

const TRANSCRIPTION = [
  'Deux jetons sont affichés à 100 et à 1 000 francs CFA. Lequel représente le plus grand marché ? Et si vous détenez plusieurs milliers d’unités, combien recevrez-vous réellement en les vendant ?',
  'Dans ce module, vous apprendrez d’abord à distinguer le cryptoactif, le réseau qui le fait circuler et le portefeuille qui permet de l’utiliser. Vous verrez ensuite comment une facture peut être libellée en FCFA et réglée en bitcoin. Puis nous comparerons le prix unitaire, la capitalisation et la liquidité. Nous terminerons par les stablecoins, avec deux situations qui peuvent faire varier leur valeur en francs CFA.',
  'À la fin du module, vous saurez quelle question poser avant de tirer une conclusion à partir d’un prix affiché.',
];

export default function SousVideoIntro({
  onCommencer,
  pdf,
  pdfTitre = 'Fiche récapitulative du module 1',
  pdfDescription = 'Les points clés et les tableaux du module, à imprimer ou à garder sur votre téléphone.',
}: Props) {
  return (
    <div className="mt-8 space-y-6">
      {/* 1. Passer à la suite */}
      <div className="flex flex-col gap-4 rounded-2xl bg-gradient-to-r from-[#0b1a3a] to-[#1b3a6b] p-6 text-white shadow-lg sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d6ac54]">
            Étape suivante
          </p>
          <p className="mt-1 text-lg font-bold">
            Leçon 1 — Actif, réseau et portefeuille
          </p>
          <p className="mt-0.5 text-[15px] font-medium text-white">1.1 Qu’est-ce qu’un cryptoactif ?</p>
        </div>
        <button
          type="button"
          onClick={onCommencer}
          className="shrink-0 rounded-xl bg-[#d6ac54] px-6 py-3 font-bold text-[#0b1a3a] transition hover:bg-[#e6c277] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#d6ac54]/40"
        >
          Commencer la leçon 1.1 →
        </button>
      </div>

      {/* 2. Objectifs du module */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-xl font-extrabold text-[#0b1a33]">
          Ce que vous saurez faire à la fin du module
        </h3>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {OBJECTIFS.map((objectif) => (
            <li key={objectif} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0b1a3a] text-xs font-bold text-[#d6ac54]"
              >
                ✓
              </span>
              <span className="text-[15px] leading-relaxed text-slate-700">{objectif}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 rounded-xl border-l-4 border-[#d6ac54] bg-slate-50 px-5 py-4">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#1b3a6b]">
            La question clé du module
          </p>
          <p className="mt-1 text-slate-800">
            Quelle question poser avant de tirer une conclusion à partir d’un prix affiché ?
          </p>
        </div>
      </section>

      <div className={`grid items-start gap-6 lg:grid-cols-[1fr_1.4fr]`}>
        {/* 3. Ressource à télécharger */}
        {(
          <section className="flex flex-col rounded-2xl bg-gradient-to-br from-[#0b1a3a] to-[#1b3a6b] p-6 text-white shadow-lg">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#d6ac54]/15 text-2xl"
              >
                📘
              </span>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d6ac54]">
                Ressource du module
              </p>
            </div>
            <h3 className="mt-4 text-lg font-bold">{pdfTitre}</h3>
            <p className="mt-1 flex-1 text-sm text-white/90">{pdfDescription}</p>
            {pdf ? (
              <a
                href={pdf}
                download
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl border border-[#d6ac54] px-5 py-2.5 font-semibold text-[#d6ac54] transition hover:bg-[#d6ac54] hover:text-[#0b1a3a]"
              >
                Télécharger le PDF ↓
              </a>
            ) : (
              <span className="mt-5 inline-flex items-center justify-center rounded-xl bg-white/10 px-5 py-2.5 font-semibold text-white/80">
                Bientôt disponible
              </span>
            )}
          </section>
        )}

        {/* 4. Transcription */}
        <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
              <div>
                <h3 className="text-lg font-bold text-[#0b1a33]">Transcription de la vidéo</h3>
                <p className="text-sm text-slate-500">
                  Pour lire à votre rythme ou suivre sans le son.
                </p>
              </div>
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0b1a3a] text-[#d6ac54] transition group-open:rotate-180"
              >
                ▾
              </span>
            </summary>
            <div className="mt-5 space-y-4 border-t border-slate-200 pt-5 text-[15px] leading-relaxed text-slate-700">
              {TRANSCRIPTION.map((paragraphe) => (
                <p key={paragraphe}>{paragraphe}</p>
              ))}
            </div>
          </details>
        </section>
      </div>
    </div>
  );
}
