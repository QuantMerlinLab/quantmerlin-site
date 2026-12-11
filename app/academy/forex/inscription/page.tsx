import Link from "next/link";

export const metadata = {
  title: "Débloquer la formation Forex | QuantMerlin Academy",
  description: "Accès complet au module Forex 01 : leçons, simulateurs et quiz corrigé.",
};

// Tarif : à modifier ici uniquement
const PRIX = "14 900 FCFA";
const PRIX_USD = "25 USD";
const DUREE = "30 jours";

const INCLUS = [
  "Leçon 2 — Comprendre les taux de change",
  "Leçon 3 — La véritable taille du marché",
  "Leçon 4 — Le fonctionnement mondial du Forex",
  "Simulateurs : couverture, rendement international, effet de levier",
  "Quiz final corrigé (10 questions)",
];

export default function ForexInscriptionPage() {
  return (
    <div className="min-h-screen bg-[#EEF4FA] text-[#0B1F3A]">
      <section className="mx-auto max-w-5xl px-6 py-24">
        <div className="mb-12 text-center">
          <div className="mb-6 inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-[#163A6B]">
            QuantMerlin Academy · Formation Forex
          </div>
          <h1 className="mb-6 text-5xl font-black">Débloquer la formation</h1>
          <p className="text-xl text-[#163A6B]">Comprendre le marché Forex — Module 01</p>
        </div>

        <div className="rounded-3xl border border-[#163A6B]/30 bg-[#0B1F3A] p-6 sm:p-10">
          <div className="mb-10 text-center">
            <p className="mb-2 text-white/90">Tarif de la formation</p>
            <h2 className="text-5xl font-black text-[#D6AC54] sm:text-6xl">{PRIX}</h2>
            <p className="mt-1 text-white/70">soit environ {PRIX_USD}</p>
            <p className="mt-2 text-lg font-semibold text-[#EEF4FA]">Pour {DUREE} d’accès</p>
            <p className="mx-auto mt-4 max-w-xl text-white/90">
              Après réception et vérification de votre paiement, nous vous envoyons par e-mail votre lien
              d’accès personnel au module complet, valable {DUREE}.
            </p>
          </div>

          <div className="mb-8 rounded-2xl bg-white/10 p-6 text-white">
            <h3 className="mb-4 text-xl font-bold">Ce que vous débloquez</h3>
            <ul className="space-y-2">
              {INCLUS.map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span aria-hidden="true" className="font-bold text-[#D6AC54]">✓</span>
                  <span className="text-white/90">{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl bg-[#102B5C] p-6 text-white">
              <h3 className="mb-3 text-xl font-bold">📱 MTN Mobile Money</h3>
              <p className="text-white/90">Numéro : +237 678 466 683</p>
            </div>
            <div className="rounded-2xl bg-[#102B5C] p-6 text-white">
              <h3 className="mb-3 text-xl font-bold">🟠 Orange Money</h3>
              <p className="text-white/90">Numéro : +237 656 545 451</p>
            </div>
            <div className="rounded-2xl bg-[#EEF4FA] p-6">
              <h3 className="mb-3 text-xl font-bold"><span aria-hidden="true">✉</span> Après paiement</h3>
              <p className="mb-3 text-[#374151]">
                Envoyez votre preuve de paiement en précisant « Formation Forex » et l’adresse e-mail à laquelle recevoir votre accès, à :
              </p>
              <p className="font-bold text-[#163A6B]">contact@quantmerlinanalytics.com</p>
            </div>
          </div>
        </div>

        <p className="mt-8 text-center">
          <Link href="/academy/forex" className="font-semibold text-[#163A6B] underline underline-offset-4">
            ← Revenir à l’aperçu gratuit du module
          </Link>
        </p>
      </section>
    </div>
  );
}
