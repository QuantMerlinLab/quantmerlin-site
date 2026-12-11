import { cookies, headers } from "next/headers";
import { notFound } from "next/navigation";
import { COOKIE_PROPRIETAIRE, creerJeton, dateFr, estProprietaire } from "@/lib/acces-eleves";

// Page privée : visible uniquement avec l'accès propriétaire. Pour tout autre visiteur, elle n'existe pas (404).
export const metadata = { title: "Accès élèves — Forex", robots: { index: false, follow: false } };

const champ = "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-[#0B1F3A]";

export default async function AccesElevesPage({ searchParams }: { searchParams: Promise<{ email?: string; jours?: string }> }) {
  const proprietaire = estProprietaire((await cookies()).get(COOKIE_PROPRIETAIRE)?.value);
  if (!proprietaire) notFound();

  const { email = "", jours = "30" } = await searchParams;
  const nbJours = Math.min(Math.max(Number(jours) || 30, 1), 365);
  const emailValide = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  let lien = "";
  let fin = "";
  if (emailValide) {
    const h = await headers();
    const hote = h.get("host") ?? "www.quantmerlinanalytics.com";
    const proto = hote.startsWith("localhost") ? "http" : "https";
    const res = creerJeton(email, nbJours);
    lien = `${proto}://${hote}/acces?jeton=${res.jeton}`;
    fin = dateFr(res.fin);
  }
  const message = lien
    ? `Bonjour,\n\nMerci pour votre paiement. Voici votre accès personnel à la formation Forex (Module 01) de QuantMerlin Academy, valable jusqu’au ${fin} :\n\n${lien}\n\nCliquez sur le lien depuis l’appareil sur lequel vous suivrez le cours. Ce lien est personnel : merci de ne pas le partager.\n\nBonne formation,\nMerlin — QuantMerlin Analytics`
    : "";

  return (
    <div className="min-h-screen bg-[#EEF4FA] text-[#0B1F3A]">
      <section className="mx-auto max-w-3xl px-6 py-16">
        <p className="mb-4 inline-flex rounded-full bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-[#D6AC54]">Page privée · propriétaire</p>
        <h1 className="mb-3 text-4xl font-black">Créer un accès élève</h1>
        <p className="mb-8 text-slate-700">Après avoir vérifié un paiement, saisissez l’e-mail de l’élève. Le site génère son lien personnel ; envoyez-le-lui par e-mail ou WhatsApp.</p>

        <form method="get" className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6">
          <label className="block">
            <span className="mb-1 block font-semibold">E-mail de l’élève</span>
            <input name="email" type="email" required defaultValue={email} className={champ} placeholder="eleve@exemple.com" />
          </label>
          <label className="block">
            <span className="mb-1 block font-semibold">Durée (jours)</span>
            <input name="jours" type="number" min={1} max={365} defaultValue={nbJours} className={champ} />
          </label>
          <button type="submit" className="rounded-2xl bg-[#D6AC54] px-6 py-3 font-bold text-[#0B1F3A] hover:bg-[#E6C277]">Générer le lien</button>
        </form>

        {email && !emailValide && <p className="mt-6 font-semibold text-red-700">Adresse e-mail invalide.</p>}

        {lien && (
          <div className="mt-8 space-y-6 rounded-3xl border-2 border-[#D6AC54] bg-white p-6">
            <div>
              <p className="font-bold">Lien pour {email.trim().toLowerCase()} — valable jusqu’au {fin}</p>
              <p className="mt-2 select-all break-all rounded-xl bg-slate-100 p-3 font-mono text-sm">{lien}</p>
              <p className="mt-1 text-sm text-slate-600">Un clic sur le lien le sélectionne entièrement ; copiez-le avec Ctrl + C.</p>
            </div>
            <div>
              <p className="font-bold">Message prêt à envoyer</p>
              <pre className="mt-2 select-all whitespace-pre-wrap rounded-xl bg-slate-100 p-3 text-sm">{message}</pre>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="rounded-2xl bg-[#0B1F3A] px-5 py-3 font-semibold text-white">Envoyer par WhatsApp</a>
              <a href={`mailto:${encodeURIComponent(email.trim())}?subject=${encodeURIComponent("Votre accès à la formation Forex — QuantMerlin Academy")}&body=${encodeURIComponent(message)}`} className="rounded-2xl border border-[#0B1F3A] px-5 py-3 font-semibold">Ouvrir dans ma messagerie</a>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
