import { cookies } from "next/headers";
import { COOKIE_ELEVE, COOKIE_PROPRIETAIRE, dateFr, estProprietaire, lireJeton } from "@/lib/acces-eleves";
import FullCourse from "./FullCourse";
import PreviewCourse from "./PreviewCourse";

export const metadata = {
  title: "Formation Forex — Module 01 | QuantMerlin Academy",
  description: "Des fondamentaux du marché des changes à la gestion avancée des risques financiers.",
};

// Décidé côté serveur à chaque visite : un visiteur sans accès ne reçoit jamais le contenu des leçons 2 à 4.
export default async function ForexPage() {
  const jar = await cookies();
  const proprietaire = estProprietaire(jar.get(COOKIE_PROPRIETAIRE)?.value);
  const eleve = lireJeton(jar.get(COOKIE_ELEVE)?.value);
  const enLocal = process.env.NODE_ENV === "development";

  if (proprietaire || eleve || enLocal) {
    return <FullCourse proprietaire={proprietaire} finAcces={!proprietaire && eleve ? dateFr(eleve.fin) : undefined} />;
  }
  return <PreviewCourse />;
}
