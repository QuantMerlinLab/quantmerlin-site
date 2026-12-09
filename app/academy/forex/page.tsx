"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/* ============================================================
   QuantMerlin Academy — Trading Forex — Module 01
   À placer dans : app/academy/forex/page.tsx
   PDF du module : public/pdf/QMA_Forex_Module_01_Premium_2026.pdf
   ============================================================ */

const PDF_MODULE = "/pdf/QMA_Forex_Module_01_Premium_2026.pdf";

const th = "px-3 py-2 text-left font-semibold";
const td = "px-3 py-2 align-top";

function Table({ head, rows, note }: { head: string[]; rows: ReactNode[][]; note?: string }) {
  return (
    <figure className="my-4">
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-sm">
          <thead className="bg-[#EEF4FA] text-[#0B1F3A]">
            <tr>{head.map((h) => <th key={h} scope="col" className={th}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-slate-200">
                {r.map((c, j) => <td key={j} className={td}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <figcaption className="mt-2 text-xs text-slate-500">{note}</figcaption>}
    </figure>
  );
}

function Box({ title, children, tone = "blue" }: { title: string; children: ReactNode; tone?: "blue" | "gold" }) {
  const c = tone === "gold" ? "border-[#D6AC54] bg-[#FBF6EA]" : "border-[#163A6B] bg-blue-50";
  return (
    <div className={`my-4 rounded-xl border-l-4 p-4 ${c}`}>
      <p className="font-bold text-[#0B1F3A]">{title}</p>
      <div className="mt-1 text-slate-700">{children}</div>
    </div>
  );
}

const H = ({ children }: { children: ReactNode }) => <h4 className="mt-8 text-lg font-bold text-[#0B1F3A]">{children}</h4>;


/* ---------------- Applications interactives ---------------- */

const fmt = (n: number, d = 2) =>
  Number.isFinite(n) ? n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d }) : "—";
const num = (v: string) => parseFloat(v.replace(/\s/g, "").replace(",", "."));

// Cours indicatifs BEAC du 08/12/2026 (XAF pour 1 unité de devise)
const BEAC: Record<string, { achat: number; vente: number; nom: string }> = {
  EUR: { achat: 655.957, vente: 655.957, nom: "Euro" },
  USD: { achat: 600.625, vente: 605.7911, nom: "Dollar américain" },
  GBP: { achat: 779.9959, vente: 787.901, nom: "Livre sterling" },
  CAD: { achat: 421.1636, vente: 425.4266, nom: "Dollar canadien" },
  JPY: { achat: 3.7422, vente: 3.78, nom: "Yen japonais" },
  CNY: { achat: 89.9227, vente: 90.8815, nom: "Yuan chinois" },
};

const field = "w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-[#0B1F3A] outline-none focus:border-[#163A6B] focus:ring-2 focus:ring-[#163A6B]/20";
const lab = "mb-1 block text-sm font-semibold text-[#163A6B]";

function AppCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="my-6 rounded-2xl border-2 border-[#D6AC54]/60 bg-white p-5 shadow-sm">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B8892E]">Application interactive</p>
      <h5 className="mt-1 text-lg font-extrabold text-[#0B1F3A]">{title}</h5>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Result({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`rounded-xl px-4 py-3 ${strong ? "bg-[#0B1F3A] text-white" : "bg-[#EEF4FA] text-[#0B1F3A]"}`}>
      <p className={`text-xs ${strong ? "text-[#D6AC54]" : "text-[#163A6B]"}`}>{label}</p>
      <p className="mt-0.5 text-xl font-black tabular-nums">{value}</p>
    </div>
  );
}

/* 1. Convertisseur FCFA ↔ devise */
function Convertisseur() {
  const [devise, setDevise] = useState("EUR");
  const [sens, setSens] = useState<"achat" | "vente">("achat");
  const [montant, setMontant] = useState("500000");
  const [frais, setFrais] = useState("5000");
  const [taux, setTaux] = useState(String(BEAC.EUR.vente).replace(".", ","));

  // Le cours se met à jour quand on change de devise ou de sens, mais reste modifiable
  useEffect(() => {
    const c = BEAC[devise];
    setTaux(String(sens === "achat" ? c.vente : c.achat).replace(".", ","));
  }, [devise, sens]);

  const m = num(montant), f = num(frais) || 0, t = num(taux);
  const brut = sens === "achat" ? m / t : m * t;
  const net = sens === "achat" ? (m - f) / t : m * t - f;

  return (
    <AppCard title="Convertisseur FCFA ↔ devise">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block"><span className={lab}>Opération</span>
          <select className={field} value={sens} onChange={(e) => setSens(e.target.value as "achat" | "vente")}>
            <option value="achat">J’achète une devise avec des FCFA</option>
            <option value="vente">Je vends une devise contre des FCFA</option>
          </select>
        </label>
        <label className="block"><span className={lab}>Devise</span>
          <select className={field} value={devise} onChange={(e) => setDevise(e.target.value)}>
            {Object.entries(BEAC).map(([k, v]) => <option key={k} value={k}>{k} — {v.nom}</option>)}
          </select>
        </label>
        <label className="block"><span className={lab}>{sens === "achat" ? "Montant en FCFA" : `Montant en ${devise}`}</span>
          <input className={field} inputMode="decimal" value={montant} onChange={(e) => setMontant(e.target.value)} />
        </label>
        <label className="block"><span className={lab}>Cours appliqué (FCFA pour 1 {devise})</span>
          <input className={field} inputMode="decimal" value={taux} onChange={(e) => setTaux(e.target.value)} />
        </label>
        <label className="block sm:col-span-2"><span className={lab}>Commission en FCFA (facultatif)</span>
          <input className={field} inputMode="decimal" value={frais} onChange={(e) => setFrais(e.target.value)} />
        </label>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Result label="Résultat hors frais" value={sens === "achat" ? `${fmt(brut)} ${devise}` : `${fmt(brut, 0)} FCFA`} />
        <Result strong label="Résultat après commission" value={sens === "achat" ? `${fmt(net)} ${devise}` : `${fmt(net, 0)} FCFA`} />
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Cours proposés : BEAC, 08/12/2026, au cours vendeur pour un achat de devise et au cours acheteur pour une vente. Vous pouvez saisir le cours de votre banque ou de votre bureau de change. Calcul : {sens === "achat" ? "(FCFA − commission) ÷ cours" : "montant × cours − commission"}.
      </p>
    </AppCard>
  );
}

/* 2. USD/XAF selon EUR/USD */
function ParitePlay() {
  const [eurusd, setEurusd] = useState(1.1);
  const [facture, setFacture] = useState("10000");
  const usdxaf = 655.957 / eurusd;
  const f = num(facture);
  return (
    <AppCard title="Le dollar en FCFA selon EUR/USD">
      <label className="block"><span className={lab}>EUR/USD : <strong className="tabular-nums">{fmt(eurusd, 2)}</strong></span>
        <input type="range" min={0.8} max={1.5} step={0.01} value={eurusd} onChange={(e) => setEurusd(parseFloat(e.target.value))} className="w-full accent-[#163A6B]" />
      </label>
      <label className="mt-4 block"><span className={lab}>Facture en USD</span>
        <input className={field} inputMode="decimal" value={facture} onChange={(e) => setFacture(e.target.value)} />
      </label>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Result label="1 USD en FCFA (théorique)" value={`${fmt(usdxaf)} FCFA`} />
        <Result strong label="Coût de la facture" value={`${fmt(f * usdxaf, 0)} FCFA`} />
      </div>
      <p className="mt-3 text-xs text-slate-500">USD/XAF = 655,957 ÷ EUR/USD. La parité EUR/XAF reste fixe ; seul EUR/USD varie. Hors frais et marges des intermédiaires.</p>
    </AppCard>
  );
}

/* 3. Risque de change de l’importateur */
function RisqueImportateur() {
  const [montant, setMontant] = useState("10000");
  const [cours, setCours] = useState("600");
  const [variation, setVariation] = useState(5);
  const [marge, setMarge] = useState("500000");
  const m = num(montant), c = num(cours), mg = num(marge);
  const nouveau = c * (1 + variation / 100);
  const initial = m * c, final = m * nouveau, ecart = final - initial, margeFinale = mg - ecart;
  return (
    <AppCard title="Simulateur de risque de change (importateur)">
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block"><span className={lab}>Facture en devise</span><input className={field} inputMode="decimal" value={montant} onChange={(e) => setMontant(e.target.value)} /></label>
        <label className="block"><span className={lab}>Cours au budget (FCFA)</span><input className={field} inputMode="decimal" value={cours} onChange={(e) => setCours(e.target.value)} /></label>
        <label className="block"><span className={lab}>Marge prévue (FCFA)</span><input className={field} inputMode="decimal" value={marge} onChange={(e) => setMarge(e.target.value)} /></label>
      </div>
      <label className="mt-4 block"><span className={lab}>Variation de la devise au paiement : <strong className="tabular-nums">{variation > 0 ? "+" : ""}{variation} %</strong></span>
        <input type="range" min={-20} max={20} step={1} value={variation} onChange={(e) => setVariation(parseInt(e.target.value))} className="w-full accent-[#163A6B]" />
      </label>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <Result label="Coût au budget" value={`${fmt(initial, 0)} FCFA`} />
        <Result label={ecart >= 0 ? "Surcoût" : "Économie"} value={`${fmt(Math.abs(ecart), 0)} FCFA`} />
        <Result strong label="Marge restante" value={`${fmt(margeFinale, 0)} FCFA`} />
      </div>
      {margeFinale < 0 && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">Attention : à ce niveau de variation, l’opération devient déficitaire.</p>}
      <p className="mt-3 text-xs text-slate-500">Nouveau cours = cours au budget × (1 + variation). Toutes choses égales par ailleurs, hors frais et hors couverture.</p>
    </AppCard>
  );
}

/* ---------------- Contenu des leçons ---------------- */

type Section = { id: string; lesson: string; title: string; objective: string; body: ReactNode };

const SECTIONS: Section[] = [
  {
    id: "1",
    lesson: "Leçon 1",
    title: "Découvrir le marché des changes",
    objective: "Identifier les opérations de change et les motivations des intervenants.",
    body: (
      <>
        <H>1.1 Qu’est-ce que le Forex ?</H>
        <p>Le <strong>Forex</strong> (<em>Foreign Exchange Market</em>, FX) est le marché mondial où s’échangent les monnaies. Il fonctionne principalement <strong>de gré à gré (OTC)</strong>, via des réseaux électroniques reliant des institutions financières, sans bourse centrale unique.</p>
        <H>1.2 Échanger des devises au quotidien</H>
        <p>Un voyageur camerounais achète des euros avant son départ pour Paris. Un importateur de Douala achète des dollars pour régler son fournisseur. Un exportateur recevant des dollars peut les convertir en FCFA pour payer ses salariés. Chaque opération implique <strong>deux devises</strong>.</p>
        <H>1.3 Pourquoi échange-t-on des devises ?</H>
        <p>On échange des devises pour régler des opérations internationales, financer des activités, gérer des liquidités, couvrir des risques ou rechercher un gain sur les variations de cours. La spéculation n’est donc pas la seule motivation.</p>
        <H>1.4 Les principaux acteurs</H>
        <Table
          head={["Acteur", "Rôle"]}
          rows={[
            ["Banques centrales", "Réserves, politique monétaire, interventions éventuelles"],
            ["Banques commerciales", "Change, financement et couverture"],
            ["Entreprises", "Paiements et gestion des expositions"],
            ["Fonds et traders", "Investissement, couverture ou spéculation"],
          ]}
        />
        <Box title="Réflexe QMA" tone="gold">Un gain sur les devises n’est jamais garanti. Les frais, les variations de cours et les conditions d’exécution peuvent transformer une anticipation correcte en résultat défavorable.</Box>
      </>
    ),
  },
  {
    id: "2",
    lesson: "Leçon 2",
    title: "Comprendre les taux de change",
    objective: "Lire une cotation, convertir une somme et interpréter une variation.",
    body: (
      <>
        <H>2.1 Définition du taux de change</H>
        <p>Le taux de change exprime le prix d’une monnaie dans une autre. <strong>EUR/XAF = 655,957</strong> signifie qu’un euro vaut 655,957 francs CFA. EUR est la <strong>devise de base</strong> et XAF la <strong>devise de cotation</strong>. Pour passer de la base à la cotation, on multiplie ; dans le sens inverse, on divise.</p>
        <Box title="Application : voyage de Yaoundé à Paris">Budget : 500 000 XAF. Au taux officiel, 500 000 / 655,957 = <strong>762,25 EUR</strong> environ, avant frais. Si une commission fictive de 5 000 XAF est prélevée sur le budget, il reste 495 000 / 655,957 = <strong>754,62 EUR</strong> environ.</Box>
        <Convertisseur />
        <H>2.2 Appréciation et dépréciation</H>
        <p>Si USD/JPY passe de 150 à 160, un dollar achète davantage de yens : le dollar <strong>s’apprécie</strong> face au yen. Le yen <strong>se déprécie</strong> face au dollar. Une hausse du taux ne signifie pas que les deux monnaies s’apprécient.</p>
        <Table
          head={["Taux USD/JPY au retour", "Conversion de 1 500 JPY", "Résultat vs 10 USD"]}
          rows={[["140", "10,71 USD", "+0,71 USD"], ["150", "10,00 USD", "0"], ["160", "9,38 USD", "−0,62 USD environ"]]}
          note="Exemple fictif : 10 USD convertis initialement à 150 JPY par dollar. Les frais sont ignorés."
        />
        <H>2.3 Régimes fixe et flottant</H>
        <p>Dans un régime fixe, une autorité monétaire maintient une parité définie avec une monnaie de référence. Dans un régime flottant, le cours évolue principalement avec l’offre et la demande. Des régimes intermédiaires existent. Une parité fixe n’exclut pas une modification officielle future.</p>
        <H>2.4 Le franc CFA de la CEMAC</H>
        <p>Le <strong>XAF</strong> est la monnaie du Cameroun, du Congo, du Gabon, du Tchad, de la Centrafrique et de la Guinée équatoriale. Il est émis par la <strong>BEAC</strong>. Il ne faut pas le confondre avec le XOF, utilisé en Afrique de l’Ouest.</p>
        <Box title="Parité officielle : 1 EUR = 655,957 XAF">Le XAF est rattaché à l’euro. Son cours face au dollar varie donc avec EUR/USD. Hors frais : <strong>USD/XAF = 655,957 / EUR/USD</strong>.</Box>
        <Table
          head={["EUR/USD (hypothèse)", "1 USD en XAF", "Facture de 10 000 USD"]}
          rows={[["1,00", "655,96", "6 559 570 XAF"], ["1,10", "596,32", "5 963 245 XAF"], ["1,20", "546,63", "5 466 308 XAF"]]}
        />
        <p>Lorsque l’euro s’apprécie face au dollar, le coût théorique du dollar en XAF diminue, toutes choses égales par ailleurs. La parité EUR/XAF reste inchangée dans ces scénarios.</p>
        <ParitePlay />
        <Box title="Lire les cours de la BEAC">Les cours indicatifs ne constituent pas une promesse d’exécution. Les banques et bureaux de change peuvent appliquer des frais et des conditions propres. Les opérations internationales sont soumises à la réglementation des changes applicable.</Box>
        <H>2.5 Introduction au risque de change</H>
        <p>Un importateur de Douala doit payer <strong>10 000 USD dans trois mois</strong>. Son chiffre d’affaires est en FCFA. Il est exposé à une hausse du dollar : le montant de sa dette en dollars ne change pas, mais sa contre-valeur en FCFA peut augmenter.</p>
        <Table
          head={["Scénario fictif", "USD/XAF", "Coût de la facture"]}
          rows={[["Budget initial", "600", "6 000 000 XAF"], ["Dollar +5 %", "630", "6 300 000 XAF"], ["Dollar −5 %", "570", "5 700 000 XAF"]]}
        />
        <Box title="Impact sur la marge" tone="gold">Une hausse de 5 % du dollar coûte 300 000 XAF supplémentaires. Si la marge prévue était de 500 000 XAF, elle tombe à 200 000 XAF, toutes choses égales par ailleurs. Une couverture à terme peut fixer un cours futur, sous réserve des conditions et coûts du contrat.</Box>
        <RisqueImportateur />
        <H>2.6 Cours indicatifs réels au 8 décembre 2026</H>
        <Table
          head={["Devise / XAF", "Achat", "Vente"]}
          rows={[["EUR", "655,957", "655,957"], ["USD", "600,625", "605,7911"], ["GBP", "779,9959", "787,901"], ["CAD", "421,1636", "425,4266"], ["JPY", "3,7422", "3,7800"], ["CNY", "89,9227", "90,8815"]]}
          note="Source : BEAC, date de valeur 08/12/2026. Achat et vente du point de vue de l’intermédiaire. À titre indicatif, acheter 10 000 USD au cours vendeur affiché coûterait 6 057 911 XAF hors frais."
        />
      </>
    ),
  },
  {
    id: "3",
    lesson: "Leçon 3",
    title: "La véritable taille du marché",
    objective: "Distinguer volume, capitalisation et liquidité.",
    body: (
      <>
        <H>3.1 Les statistiques disponibles en 2026</H>
        <p>L’enquête triennale de la BRI mesure le volume quotidien moyen des transactions de change de gré à gré. En avril 2025, ce volume atteignait environ <strong>9 500 milliards USD</strong>, contre 7 500 milliards en avril 2022, soit une hausse d’environ 27 %. Les résultats définitifs ont été publiés en juin 2026 : il ne s’agit pas d’une mesure des transactions de décembre 2026.</p>
        <H>3.2 Comparaison avec les marchés financiers</H>
        <p>Le marché mondial des actions représentait environ 700 milliards USD par jour au premier semestre 2025, selon la Fédération mondiale des bourses. Le Forex au comptant représentait environ 3 000 milliards USD par jour en avril 2025.</p>
        <div className="my-5 space-y-3 rounded-xl border border-slate-200 bg-white p-5">
          {[["Actions mondiales", 0.7], ["Forex au comptant", 3], ["Forex total", 9.5]].map(([label, v]) => (
            <div key={label as string}>
              <div className="mb-1 flex justify-between text-sm"><span>{label}</span><span className="font-semibold tabular-nums">{String(v).replace(".", ",")}</span></div>
              <div className="h-3 rounded-full bg-slate-100"><div className="h-3 rounded-full bg-gradient-to-r from-[#163A6B] to-[#D6AC54]" style={{ width: `${((v as number) / 9.5) * 100}%` }} /></div>
            </div>
          ))}
          <p className="pt-1 text-xs text-slate-500">Volumes quotidiens, en milliers de milliards USD. Comparaison indicative : périodes et instruments différents.</p>
        </div>
        <Box title="Attention">Le volume est un flux de transactions, pas la richesse détenue sur le marché. Une même devise peut être échangée plusieurs fois dans la journée.</Box>
        <H>3.3 Les différents segments du Forex</H>
        <Table
          head={["Instrument", "Fonction"]}
          rows={[
            ["Spot (comptant)", "Échange au cours convenu aujourd’hui, avec règlement selon les conventions du marché."],
            ["FX swap", "Échange de devises suivi d’un échange inverse convenu à une date future."],
            ["Forward", "Fixation aujourd’hui du taux d’un échange futur."],
            ["Option", "Droit, sans obligation, de réaliser un échange aux conditions prévues."],
            ["Currency swap", "Échanges de flux financiers dans deux monnaies, généralement sur une durée plus longue."],
          ]}
        />
        <p>Ces instruments servent notamment au financement, à la couverture et à la prise de positions. Le chiffre global ne correspond donc pas uniquement à des achats et ventes au comptant.</p>
        <H>3.4 La place des traders particuliers</H>
        <p>Un particulier passe généralement par un intermédiaire. Selon le produit, il peut obtenir des devises ou négocier un dérivé lié à leur cours, par exemple un CFD. Dans ce dernier cas, il ne détient pas nécessairement les monnaies sous-jacentes. Les transactions des particuliers ne représentent qu’une fraction du volume mondial.</p>
        <H>3.5 Taille et liquidité</H>
        <p>La <strong>liquidité</strong> désigne la possibilité de négocier rapidement sans provoquer un déplacement important du prix. Un volume élevé peut favoriser la liquidité, mais celle-ci varie selon les paires, les heures et les événements. Le module 4 approfondira ces mécanismes.</p>
      </>
    ),
  },
  {
    id: "4",
    lesson: "Leçon 4",
    title: "Le fonctionnement mondial du Forex",
    objective: "Comprendre la continuité du marché et les risques liés à son fonctionnement.",
    body: (
      <>
        <H>4.1 Un marché décentralisé</H>
        <p>Les banques et autres institutions négocient via des réseaux électroniques. Les cotations peuvent différer entre intermédiaires ; il n’existe pas un carnet d’ordres mondial unique.</p>
        <H>4.2 Un marché ouvert presque en permanence</H>
        <p>Le Forex fonctionne généralement <strong>24 h/24 et cinq jours par semaine</strong>, du dimanche soir au vendredi soir selon le fuseau horaire. Les horaires exacts dépendent des instruments, des jours fériés et des intermédiaires.</p>
        <H>4.3 Les principales places financières</H>
        <Table
          head={["Région", "Centres principaux"]}
          rows={[["Océanie", "Wellington, Auckland, Sydney"], ["Asie", "Tokyo, Singapour, Hong Kong"], ["Europe", "Londres, Francfort"], ["Amérique du Nord", "New York"]]}
        />
        <p>Les sessions se succèdent et se chevauchent. Le Cameroun est à UTC+1 toute l’année, alors que Londres et New York changent d’heure selon la saison.</p>
        <H>4.4 Le trading algorithmique</H>
        <p>Des programmes analysent des données et transmettent automatiquement des ordres. La vitesse ne supprime ni les erreurs de modèle ni les risques d’exécution.</p>
        <H>4.5 Opportunités et risques</H>
        <Box title="À retenir" tone="gold">Les annonces économiques, les heures creuses et la réouverture après le week-end peuvent entraîner des écarts de prix importants. Le levier amplifie les pertes comme les gains. Vérifiez les frais, les horaires, le produit et le statut de votre intermédiaire avant toute décision.</Box>
      </>
    ),
  },
];

/* ---------------- Quiz ---------------- */

const QUESTIONS = [
  { q: "Le Forex est principalement :", o: ["Une bourse unique", "Un réseau mondial de change", "Un marché d’actions"], c: 1, e: "Le Forex fonctionne principalement de gré à gré." },
  { q: "EUR/XAF = 655,957 signifie :", o: ["1 XAF = 655,957 EUR", "1 EUR = 655,957 XAF", "Un taux d’intérêt"], c: 1, e: "La devise de base est l’euro." },
  { q: "Vrai ou faux : la parité fixe EUR/XAF implique que USD/XAF est également fixe.", o: ["Vrai", "Faux"], c: 1, e: "Le dollar varie face à l’euro, donc face au XAF." },
  { q: "Voyage à Paris : combien d’euros obtient-on théoriquement avec 500 000 XAF, hors frais ?", o: ["655,96 EUR", "762,25 EUR", "1 311,91 EUR"], c: 1, e: "500 000 / 655,957 ≈ 762,25. Le montant net dépend des frais." },
  { q: "Importateur de Douala : une facture de 10 000 USD passe d’un cours de 600 à 630 XAF/USD. Quel est le surcoût ?", o: ["30 000 XAF", "300 000 XAF", "3 000 000 XAF"], c: 1, e: "10 000 × (630 − 600) = 300 000 XAF. Le risque de change affecte le coût des importations." },
  { q: "Le volume de 9 500 milliards USD correspond :", o: ["À la capitalisation du Forex", "Au volume quotidien moyen d’avril 2025", "Aux seuls particuliers"], c: 1, e: "Les données concernent avril 2025 et incluent plusieurs instruments." },
  { q: "Vrai ou faux : le Forex est normalement ouvert sans interruption sept jours sur sept.", o: ["Vrai", "Faux"], c: 1, e: "Le marché fonctionne généralement cinq jours par semaine." },
  { q: "EUR/USD passe de 1,00 à 1,20. Le coût théorique en XAF d’une facture en USD :", o: ["Augmente", "Diminue", "Reste identique"], c: 1, e: "USD/XAF = 655,957 / EUR/USD : le cours théorique passe de 655,96 à 546,63 XAF par USD." },
];

function Quiz() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [done, setDone] = useState(false);
  const total = QUESTIONS.length;
  const answered = Object.keys(answers).length;
  const score = QUESTIONS.filter((q, i) => answers[i] === q.c).length;
  return (
    <div className="mt-5 space-y-5">
      <p className="text-slate-700">8 questions • 1 point par question. Répondez avant de consulter le corrigé.</p>
      <ol className="space-y-4">
        {QUESTIONS.map((q, i) => (
          <li key={q.q} className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="font-semibold">{i + 1}. {q.q}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {q.o.map((opt, j) => {
                const chosen = answers[i] === j;
                const good = done && j === q.c;
                const bad = done && chosen && j !== q.c;
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={done}
                    aria-pressed={chosen}
                    onClick={() => setAnswers((a) => ({ ...a, [i]: j }))}
                    className={`rounded-xl border px-3 py-2 text-left text-sm transition ${good ? "border-emerald-600 bg-emerald-50" : bad ? "border-red-500 bg-red-50" : chosen ? "border-[#163A6B] bg-blue-100" : "border-slate-200 hover:bg-blue-50"}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {done && <p className="mt-3 text-sm text-slate-700"><strong>{answers[i] === q.c ? "Correct." : "À revoir."}</strong> {q.e}</p>}
          </li>
        ))}
      </ol>
      {done ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xl font-bold">Score : {score} / {total}</p>
          <p className="mt-1 text-slate-700">{score >= 7 ? "Acquis solides." : score >= 5 ? "Revoyez les notions mal maîtrisées." : "Reprenez les leçons et refaites le quiz."}</p>
          <button type="button" onClick={() => { setAnswers({}); setDone(false); }} className="mt-4 rounded-xl bg-[#163A6B] px-4 py-2.5 font-semibold text-white hover:bg-[#0B1F3A]">Refaire le quiz</button>
        </div>
      ) : (
        <button type="button" disabled={answered !== total} onClick={() => setDone(true)} className="rounded-xl bg-[#163A6B] px-4 py-2.5 font-semibold text-white hover:bg-[#0B1F3A] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600">
          Valider et voir le corrigé ({answered}/{total})
        </button>
      )}
    </div>
  );
}

/* ---------------- Page ---------------- */

export default function ForexCoursePage() {
  const [active, setActive] = useState<string>("intro");
  const heading = useRef<HTMLHeadingElement>(null);
  const index = SECTIONS.findIndex((s) => s.id === active);
  const section = SECTIONS[index];

  useEffect(() => { heading.current?.focus(); }, [active]);

  const navBtn = (id: string, label: ReactNode) => (
    <button
      key={id}
      type="button"
      aria-current={active === id ? "true" : undefined}
      onClick={() => setActive(id)}
      className="flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left hover:bg-white/10 aria-[current=true]:bg-white/20"
    >
      {label}
    </button>
  );
  const btn = "rounded-xl bg-[#163A6B] px-4 py-2.5 font-semibold text-white hover:bg-[#0B1F3A]";

  return (
    <div className="min-h-screen bg-[#EEF4FA] text-[#0B1F3A]">
      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <p className="mb-5 inline-flex rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-[#163A6B]">QuantMerlin Academy · Formation Forex</p>
        <h1 className="mb-5 text-4xl font-black md:text-6xl">Comprendre le <span className="text-[#163A6B]">marché Forex</span></h1>
        <p className="mb-8 max-w-3xl text-lg text-[#163A6B] md:text-xl">Module 01 · Le guide du débutant — du change quotidien à la gestion du risque.</p>
        <dl className="flex flex-wrap gap-4">
          {[["Leçons", "4"], ["Quiz", "8 questions"], ["Niveau", "Débutant"]].map(([l, v]) => (
            <div key={l} className="rounded-2xl border border-[#274B7A] bg-[#102B5C] px-6 py-4 text-white">
              <dt className="text-sm text-white/90">{l}</dt>
              <dd className="text-2xl font-black md:text-3xl">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-t border-slate-200 bg-white py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl items-start gap-6 px-6 lg:grid-cols-[minmax(16rem,21rem)_minmax(0,1fr)]">
          <nav aria-label="Programme du module" className="rounded-3xl border border-[#274B7A] bg-[#0B1F3A] p-4 text-[#EEF4FA] lg:sticky lg:top-24">
            <p className="px-3 pb-3 pt-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#D6AC54]">Module 01</p>
            {navBtn("intro", <span>Votre parcours</span>)}
            {SECTIONS.map((s) => navBtn(s.id, <><span className="shrink-0 font-semibold tabular-nums text-blue-200">{s.id}</span><span>{s.title}</span></>))}
            {navBtn("quiz", <span>Quiz de fin de module</span>)}
            {navBtn("ressources", <span>Références et vocabulaire</span>)}
            <a href={PDF_MODULE} download className="mt-4 block rounded-xl border border-[#D6AC54] px-4 py-2.5 text-center text-sm font-semibold text-[#D6AC54] transition hover:bg-[#D6AC54] hover:text-[#0B1F3A]">
              Télécharger le module (PDF) ↓
            </a>
          </nav>

          <article className="min-w-0 rounded-3xl border border-slate-200 bg-[#F8FAFC] p-5 leading-relaxed sm:p-8">
            {active === "intro" && (
              <>
                <h2 ref={heading} tabIndex={-1} className="text-2xl font-black sm:text-3xl">Votre parcours</h2>
                <p className="mt-4">Un voyageur de Yaoundé prépare son séjour en France. Un importateur de Douala doit payer une facture en dollars. Tous deux rencontrent le même marché : celui des changes. Pourtant, leurs risques ne sont pas identiques. Pourquoi ?</p>
                <p className="mt-4">À la fin de ce module, vous saurez expliquer le Forex, lire une cotation, convertir des devises, comprendre la parité du franc CFA, mesurer une exposition au risque de change et interpréter les statistiques mondiales.</p>
                <Box title="Méthode de travail">Refaites les calculs, identifiez les hypothèses, puis répondez au quiz sans consulter le corrigé. Les simulations sont fictives sauf les données explicitement datées.</Box>
                <button type="button" className={`mt-4 ${btn}`} onClick={() => setActive("1")}>Commencer la leçon 1 →</button>
              </>
            )}

            {section && (
              <>
                <p className="text-sm font-semibold text-[#163A6B]">Module 01 · {section.lesson}</p>
                <h2 ref={heading} tabIndex={-1} className="mt-1 text-2xl font-black sm:text-3xl">{section.title}</h2>
                <p className="mt-3 text-sm text-slate-700"><strong>Objectif.</strong> {section.objective}</p>
                <div className="mt-2">{section.body}</div>
                <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-200 pt-5">
                  {index > 0 && <button type="button" className={btn} onClick={() => setActive(SECTIONS[index - 1].id)}>← Leçon précédente</button>}
                  <button type="button" className={btn} onClick={() => setActive(SECTIONS[index + 1]?.id ?? "quiz")}>
                    {index + 1 === SECTIONS.length ? "Passer au quiz →" : "Leçon suivante →"}
                  </button>
                </div>
              </>
            )}

            {active === "quiz" && (
              <>
                <h2 ref={heading} tabIndex={-1} className="text-2xl font-black sm:text-3xl">Quiz de fin de module</h2>
                <Quiz />
              </>
            )}

            {active === "ressources" && (
              <>
                <h2 ref={heading} tabIndex={-1} className="text-2xl font-black sm:text-3xl">Références et vocabulaire</h2>
                <H>Sources institutionnelles</H>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700">
                  <li>BRI — Enquête triennale 2025, résultats définitifs publiés en juin 2026.</li>
                  <li>BRI — <em>Global FX markets when hedging takes centre stage</em>, décembre 2025.</li>
                  <li>BEAC — FAQ sur la parité du FCFA ; cours indicatifs du 8 décembre 2026.</li>
                  <li>Fédération mondiale des bourses — statistiques du premier semestre 2025.</li>
                </ul>
                <H>Vocabulaire essentiel</H>
                <Table
                  head={["Français", "Anglais"]}
                  rows={[["Marché des changes", "Foreign exchange market"], ["Taux de change", "Exchange rate"], ["Risque de change", "Foreign exchange risk"], ["Volume de transactions", "Turnover"], ["Liquidité", "Liquidity"], ["Écart achat-vente", "Bid-ask spread"], ["Couverture", "Hedging"]]}
                />
                <p className="mt-6 font-semibold text-[#163A6B]">Prochain module : les devises négociées sur le Forex.</p>
              </>
            )}
          </article>
        </div>
      </section>
    </div>
  );
}
