import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

// Accès personnels des élèves (formation Forex).
// Un jeton = e-mail + date de fin + signature. La signature est calculée avec QMA_ACCESS_KEY :
// sans cette clé, personne ne peut fabriquer ni prolonger un jeton.
// Changer QMA_ACCESS_KEY dans Vercel annule d'un coup tous les accès élèves en cours.

export const COOKIE_ELEVE = "qma_eleve";
export const COOKIE_PROPRIETAIRE = "qma_access";
const COURS = "forex-01";

const b64 = (s: string) => Buffer.from(s, "utf8").toString("base64url");
const deb64 = (s: string) => Buffer.from(s, "base64url").toString("utf8");

function signer(email: string, fin: number, secret: string) {
  return createHmac("sha256", secret).update(`${COURS}|${email}|${fin}`).digest("base64url");
}

function egal(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function estProprietaire(valeurCookie: string | undefined) {
  const cle = process.env.QMA_ACCESS_KEY;
  return Boolean(cle && valeurCookie && egal(valeurCookie, cle));
}

export function creerJeton(email: string, jours: number) {
  const secret = process.env.QMA_ACCESS_KEY;
  if (!secret) throw new Error("QMA_ACCESS_KEY manquante");
  const propre = email.trim().toLowerCase();
  const fin = Math.floor(Date.now() / 1000) + Math.round(jours * 86400);
  return { jeton: `${b64(propre)}.${fin}.${signer(propre, fin, secret)}`, fin: new Date(fin * 1000) };
}

// Renvoie l'e-mail et la date de fin si le jeton est authentique et encore valable, sinon null.
export function lireJeton(jeton: string | undefined | null) {
  const secret = process.env.QMA_ACCESS_KEY;
  if (!secret || !jeton) return null;
  const morceaux = jeton.split(".");
  if (morceaux.length !== 3) return null;
  const [e, f, sig] = morceaux;
  const fin = Number(f);
  if (!Number.isInteger(fin) || fin * 1000 < Date.now()) return null;
  let email: string;
  try {
    email = deb64(e);
  } catch {
    return null;
  }
  if (!egal(sig, signer(email, fin, secret))) return null;
  return { email, fin: new Date(fin * 1000) };
}

export const dateFr = (d: Date) =>
  d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Douala" });
