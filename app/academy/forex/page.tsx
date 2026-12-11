import { cookies } from "next/headers";
import FullCourse from "./FullCourse";
import PreviewCourse from "./PreviewCourse";

export const metadata = {
  title: "Formation Forex — Module 01 | QuantMerlin Academy",
  description: "Des fondamentaux du marché des changes à la gestion avancée des risques financiers.",
};

// Décidé côté serveur à chaque visite : un visiteur sans accès ne reçoit jamais le contenu des leçons 2 à 4.
export default async function ForexPage() {
  const cle = process.env.QMA_ACCESS_KEY;
  const cookie = (await cookies()).get("qma_access")?.value;
  const proprietaire = Boolean(cle) && cookie === cle;
  const enLocal = process.env.NODE_ENV === "development";

  return proprietaire || enLocal ? <FullCourse proprietaire={proprietaire} /> : <PreviewCourse />;
}
