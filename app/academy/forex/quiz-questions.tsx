// Questions, réponses et corrigés du quiz final : réservés aux inscrits.
// Module serveur : ce contenu n’apparaît dans aucun fichier JavaScript public.
// Il n’est transmis au navigateur, via les props de <Quiz>, que pour un accès vérifié (voir page.tsx).
import "server-only";
import { Formula } from "./ui";
import type { Question } from "./quiz";

export const QUESTIONS: Question[] = [
  {
    titre: "Le rôle du marché Forex",
    q: "Quel est le rôle économique fondamental du marché Forex ?",
    o: ["Financer exclusivement les banques centrales.", "Faciliter les échanges de devises et les opérations financières internationales.", "Garantir la rentabilité des investissements internationaux.", "Maintenir tous les taux de change à un niveau fixe."],
    c: [1],
    e: <p>Le Forex facilite les échanges de devises nécessaires au commerce international, aux investissements, aux transferts d’argent et au financement des activités économiques.</p>,
  },
  {
    titre: "Conversion monétaire",
    q: "Un voyageur camerounais souhaite obtenir 1 000 euros. Sachant que 1 EUR = 655,957 XAF, combien doit-il mobiliser hors frais bancaires ?",
    o: ["650 000 FCFA", "665 957 FCFA", "655 957 FCFA", "600 000 FCFA"],
    c: [2],
    e: <><p>La parité officielle est de 655,957 FCFA pour un euro.</p><Formula>M = 1 000 × 655,957 = <strong>655 957 FCFA</strong></Formula><p>Les frais et commissions de change peuvent augmenter le montant effectivement payé.</p></>,
  },
  {
    titre: "Les motivations des intervenants",
    q: "Parmi les opérations suivantes, lesquelles constituent des motivations économiques ou financières pour intervenir sur le marché Forex ?",
    o: ["Régler une facture internationale en devises.", "Couvrir une exposition au risque de change.", "Garantir un rendement positif sans risque.", "Investir dans des actifs libellés en devises étrangères."],
    c: [0, 1, 3],
    multi: true,
    e: <p>Le commerce international, la couverture du risque de change et les investissements internationaux sont des motivations légitimes. En revanche, aucun rendement positif sans risque n’est garanti.</p>,
  },
  {
    titre: "L’organisation du marché Forex",
    q: "Le marché Forex possède un carnet d’ordres mondial unique qui centralise toutes les transactions sur devises.",
    o: ["Vrai", "Faux"],
    c: [1],
    e: <p>Le Forex est principalement un marché décentralisé, de gré à gré (OTC). Il existe plusieurs fournisseurs de liquidité et plateformes, mais aucun carnet d’ordres mondial unique.</p>,
  },
  {
    titre: "Le risque de transaction",
    q: "Un importateur de Douala doit payer 50 000 USD dans trois mois. À la commande, 1 USD = 600 FCFA ; au règlement, 1 USD = 650 FCFA. Quel est le surcoût sans couverture ?",
    o: ["500 000 FCFA", "1 500 000 FCFA", "3 250 000 FCFA", "2 500 000 FCFA"],
    c: [3],
    e: <><Formula>M₀ = 50 000 × 600 = 30 000 000 FCFA<br />M₁ = 50 000 × 650 = 32 500 000 FCFA<br />ΔM = M₁ − M₀ = <strong>2 500 000 FCFA</strong></Formula><p>Cette situation illustre le <strong>risque de transaction</strong>.</p></>,
  },
  {
    titre: "La couverture du risque de change",
    q: "Quel instrument permet à une entreprise de s’engager aujourd’hui à acheter des devises dans trois mois, à un taux fixé à l’avance ?",
    o: ["Un contrat Forward", "Une transaction Spot", "Une option d’achat de devises", "Un CFD Forex"],
    c: [0],
    e: <p>Un contrat Forward fixe aujourd’hui le taux applicable à une transaction future. L’entreprise réduit ainsi l’incertitude liée aux fluctuations et maîtrise ses dépenses futures. Une option donne un droit, pas un engagement.</p>,
  },
  {
    titre: "Le règlement des transactions Spot",
    q: "Une transaction Spot soumise à la convention T+2 et conclue un lundi est normalement réglée le mercredi, en l’absence de jours fériés.",
    o: ["Vrai", "Faux"],
    c: [0],
    e: <><p>T+2 signifie que le règlement intervient deux jours ouvrés après la transaction : lundi (T) conclusion, mardi (T+1), mercredi (T+2) règlement des devises.</p><p className="mt-2">Certaines paires suivent toutefois des conventions différentes.</p></>,
  },
  {
    titre: "Le risque des investissements internationaux",
    q: "Un investisseur camerounais place 1 000 000 FCFA en actions américaines. Après un an, les actions progressent de 20 %, mais le dollar se déprécie de 20 % face au FCFA. Rendement final en FCFA, hors frais et fiscalité ?",
    o: ["0 %", "−4 %", "+4 %", "−20 %"],
    c: [1],
    e: <><Formula>R<sub>total</sub> = (1 + 0,20) × (1 − 0,20) − 1 = 1,20 × 0,80 − 1 = <strong>−4 %</strong><br />C<sub>f</sub> = 1 000 000 × 0,96 = <strong>960 000 FCFA</strong></Formula><p>Malgré la hausse des actions, l’investisseur perd 40 000 FCFA dans sa monnaie nationale.</p></>,
  },
  {
    titre: "L’effet de levier",
    q: "Un trader engage tout son capital de 100 000 FCFA avec un levier de 1:100. Le marché évolue de 0,5 % en sa défaveur. Perte théorique, hors frais et liquidation anticipée ?",
    o: ["500 FCFA", "5 000 FCFA", "50 000 FCFA", "100 000 FCFA"],
    c: [2],
    e: <><Formula>E = 100 000 × 100 = 10 000 000 FCFA<br />P = 10 000 000 × 0,005 = <strong>50 000 FCFA</strong></Formula>
      <div className="my-3 rounded-xl border border-slate-200 bg-white p-4">
        <p className="mb-2 text-sm font-semibold text-[#0B1F3A]">Une variation de −0,5 % fait perdre 50 % du capital</p>
        <div className="flex h-5 overflow-hidden rounded-full">
          <div className="w-1/2 bg-[#163A6B]" title="Capital restant" />
          <div className="w-1/2 bg-red-400" title="Capital perdu" />
        </div>
        <div className="mt-1 flex justify-between text-xs text-slate-600"><span>Capital restant : 50 000 FCFA</span><span>Capital perdu : 50 000 FCFA</span></div>
      </div>
      <p>L’effet de levier amplifie les gains potentiels, mais aussi les pertes potentielles.</p></>,
  },
  {
    titre: "Le risque de règlement",
    q: "Une banque livre des euros à une contrepartie, mais ne reçoit pas les dollars attendus en raison de la défaillance de celle-ci. Quel risque cette situation illustre-t-elle ?",
    o: ["Le risque de marché", "Le risque de conversion comptable", "Le risque de concentration", "Le risque de règlement, ou risque Herstatt"],
    c: [3],
    e: <p>Le risque Herstatt est une forme de risque de règlement : une contrepartie livre une devise sans recevoir celle attendue en retour. La faillite de la banque Herstatt en 1974 l’a mis en évidence. Le paiement contre paiement (<em>Payment versus Payment</em>) réduit ce risque en conditionnant le règlement d’une devise à celui de l’autre.</p>,
  },
];
