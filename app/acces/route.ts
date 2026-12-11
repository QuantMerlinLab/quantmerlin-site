import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_ELEVE, lireJeton } from "@/lib/acces-eleves";

// Accès élève :
//   /acces?jeton=…            → lien personnel envoyé à un élève ; ouvre le module jusqu'à la date de fin
// Accès propriétaire :
//   /acces?cle=VOTRE_CLE      → mémorise l'accès dans ce navigateur pendant 30 jours
//   /acces?sortir=1           → retire l'accès de ce navigateur
// La clé est définie dans la variable d'environnement QMA_ACCESS_KEY (Vercel et .env.local).
const PAR_DEFAUT = "/academy/forex";

// N'accepte qu'une destination sur ce même site. On ne se contente pas de tester le texte
// (« commence par / ») : les navigateurs lisent « /\exemple.com » comme « //exemple.com »,
// c'est-à-dire un autre site. On résout donc l'adresse complète et on compare son origine
// (protocole + domaine + port) avec celle de la requête.
function destinationSure(suite: string | null, req: NextRequest): URL {
  const defaut = new URL(PAR_DEFAUT, req.url);
  if (!suite) return defaut;
  try {
    const url = new URL(suite, req.url);
    return url.origin === req.nextUrl.origin ? url : defaut;
  } catch {
    return defaut;
  }
}

export function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const res = NextResponse.redirect(destinationSure(params.get("suite"), req));

  if (params.has("sortir")) {
    res.cookies.delete("qma_access");
    res.cookies.delete(COOKIE_ELEVE);
    return res;
  }

  const jeton = params.get("jeton");
  if (jeton) {
    const acces = lireJeton(jeton);
    if (acces) {
      res.cookies.set(COOKIE_ELEVE, jeton, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        expires: acces.fin,
      });
    }
    return res;
  }

  const cle = params.get("cle");
  const attendue = process.env.QMA_ACCESS_KEY;
  if (cle && attendue && cle === attendue) {
    res.cookies.set("qma_access", cle, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
  }
  return res;
}
