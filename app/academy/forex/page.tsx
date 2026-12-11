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


/* ---------------- Compléments : sous-titres, formules, schémas ---------------- */

const Sub = ({ children }: { children: ReactNode }) => <h5 className="mt-6 text-base font-bold text-[#163A6B]">{children}</h5>;

function Formula({ children }: { children: ReactNode }) {
  return (
    <div className="my-4 overflow-x-auto rounded-xl border border-slate-200 bg-white px-5 py-4 text-center font-serif text-lg text-[#0B1F3A]">
      {children}
    </div>
  );
}

function Node({ children, tone = "navy" }: { children: ReactNode; tone?: "navy" | "gold" | "light" }) {
  const c = tone === "gold" ? "border-[#D6AC54] bg-[#FBF6EA] text-[#0B1F3A]" : tone === "light" ? "border-slate-200 bg-white text-[#0B1F3A]" : "border-[#274B7A] bg-[#0B1F3A] text-white";
  return <div className={`rounded-xl border px-3 py-2 text-center text-sm font-semibold ${c}`}>{children}</div>;
}

function Schema({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure className="my-5 rounded-2xl border border-slate-200 bg-[#EEF4FA] p-5">
      {children}
      <figcaption className="mt-4 text-xs text-slate-500">{caption}</figcaption>
    </figure>
  );
}

const Down = () => <p aria-hidden="true" className="my-1 text-center text-lg text-[#D6AC54]">↕</p>;

function ArchitectureForex() {
  return (
    <Schema caption="Architecture simplifiée du marché Forex. Les relations entre les acteurs ne suivent pas nécessairement une hiérarchie unique.">
      <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#163A6B]">Cœur du marché</p>
      <div className="grid gap-2 sm:grid-cols-3">
        <Node>Banques centrales</Node>
        <Node>Banques commerciales et d’investissement</Node>
        <Node>Fournisseurs de liquidité</Node>
      </div>
      <Down />
      <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#163A6B]">Accès au marché</p>
      <div className="grid gap-2 sm:grid-cols-3">
        <Node tone="gold">Prime brokers</Node>
        <Node tone="gold">ECN et plateformes électroniques</Node>
        <Node tone="gold">Brokers</Node>
      </div>
      <Down />
      <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#163A6B]">Utilisateurs finaux</p>
      <div className="grid gap-2 sm:grid-cols-3">
        <Node tone="light">Entreprises</Node>
        <Node tone="light">Fonds d’investissement</Node>
        <Node tone="light">Particuliers</Node>
      </div>
      <div className="mt-4 rounded-xl border-2 border-dashed border-[#163A6B]/40 px-3 py-2 text-center text-sm text-[#163A6B]">
        En appui de l’ensemble : <strong>infrastructures de règlement</strong> (ex. CLS) et <strong>chambres de compensation</strong> (CCP)
      </div>
    </Schema>
  );
}

function ReglementT2() {
  const etapes = [
    { j: "J", t: "Transaction", d: "Le taux de change est fixé." },
    { j: "J+1", t: "Jour ouvré", d: "Confirmation et préparation des paiements." },
    { j: "J+2", t: "Règlement", d: "Livraison effective des deux devises." },
  ];
  return (
    <Schema caption="Exemple de règlement Spot en l’absence de jours fériés. Certaines paires suivent des conventions différentes.">
      <div className="grid gap-3 sm:grid-cols-3">
        {etapes.map((e, i) => (
          <div key={e.j} className="relative rounded-xl border border-slate-200 bg-white p-4 text-center">
            <p className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full text-sm font-black ${i === 2 ? "bg-[#D6AC54] text-[#0B1F3A]" : "bg-[#0B1F3A] text-white"}`}>{e.j}</p>
            <p className="mt-2 font-bold text-[#0B1F3A]">{e.t}</p>
            <p className="text-sm text-slate-600">{e.d}</p>
          </div>
        ))}
      </div>
    </Schema>
  );
}

function OtcVsCcp() {
  return (
    <Schema caption="Marché de gré à gré bilatéral et compensation centrale : schéma simplifié.">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="mb-3 text-center font-bold text-[#0B1F3A]">Marché OTC bilatéral</p>
          <div className="flex items-center justify-center gap-3">
            <Node>Banque A</Node>
            <span aria-hidden="true" className="text-xl text-[#D6AC54]">⇄</span>
            <Node>Banque B</Node>
          </div>
          <p className="mt-3 text-center text-sm text-slate-600">Relation directe entre les contreparties.</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="mb-3 text-center font-bold text-[#0B1F3A]">Compensation centrale</p>
          <div className="flex items-center justify-center gap-2">
            <Node>Acheteur</Node>
            <span aria-hidden="true" className="text-xl text-[#D6AC54]">⇄</span>
            <Node tone="gold">CCP</Node>
            <span aria-hidden="true" className="text-xl text-[#D6AC54]">⇄</span>
            <Node>Vendeur</Node>
          </div>
          <p className="mt-3 text-center text-sm text-slate-600">Interposition d’une contrepartie centrale.</p>
        </div>
      </div>
    </Schema>
  );
}

function ChaineDesRisques() {
  const etapes = [
    ["Annonce économique inattendue", "Choc d’information"],
    ["Forte variation du taux de change", "Risque de marché"],
    ["Écarts achat-vente qui s’élargissent", "Risque de liquidité"],
    ["Appels de marge sur les positions à levier", "Risque de levier"],
    ["Ventes forcées et besoin urgent de fonds", "Risque de financement"],
    ["Pertes qui se propagent à d’autres acteurs", "Risque systémique"],
  ];
  return (
    <Schema caption="Exemple d’enchaînement des risques sur le marché Forex (scénario pédagogique).">
      <ol className="space-y-1">
        {etapes.map(([quoi, risque], i) => (
          <li key={quoi}>
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0B1F3A] text-xs font-bold text-[#D6AC54]">{i + 1}</span>
              <span className="flex-1 text-sm font-semibold text-[#0B1F3A]">{quoi}</span>
              <span className="shrink-0 rounded-full bg-[#D6AC54]/20 px-2.5 py-0.5 text-xs font-bold text-[#B8892E]">{risque}</span>
            </div>
            {i < etapes.length - 1 && <p aria-hidden="true" className="text-center text-[#D6AC54]">↓</p>}
          </li>
        ))}
      </ol>
    </Schema>
  );
}

/* ---------------- Compléments : simulateurs ---------------- */

function SimCouverture() {
  const [facture, setFacture] = useState("50000");
  const [garanti, setGaranti] = useState("610");
  const [taux, setTaux] = useState(650);
  const f = num(facture), g = num(garanti);
  const sans = f * taux, avec = f * g, ecart = sans - avec;
  return (
    <AppCard title="Couverture du risque de change">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block"><span className={lab}>Facture en USD</span><input className={field} inputMode="decimal" value={facture} onChange={(e) => setFacture(e.target.value)} /></label>
        <label className="block"><span className={lab}>Taux garanti par la banque (FCFA/USD)</span><input className={field} inputMode="decimal" value={garanti} onChange={(e) => setGaranti(e.target.value)} /></label>
      </div>
      <label className="mt-4 block"><span className={lab}>Taux à l’échéance : <strong className="tabular-nums">{taux} FCFA/USD</strong></span>
        <input type="range" min={500} max={750} step={5} value={taux} onChange={(e) => setTaux(parseInt(e.target.value))} className="w-full accent-[#163A6B]" />
        <span className="flex justify-between text-xs text-slate-500"><span>500</span><span>750</span></span>
      </label>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <Result label="Sans couverture" value={`${fmt(sans, 0)} FCFA`} />
        <Result label="Avec couverture" value={`${fmt(avec, 0)} FCFA`} />
        <Result strong label={ecart >= 0 ? "Économie grâce à la couverture" : "Coût d’opportunité de la couverture"} value={`${fmt(Math.abs(ecart), 0)} FCFA`} />
      </div>
      <p className="mt-3 text-xs text-slate-500">Hypothèses pédagogiques hors frais bancaires et conditions réglementaires. Quand le dollar baisse, la couverture fait payer plus que le marché : c’est le prix de la certitude.</p>
    </AppCard>
  );
}

function SimRendementInternational() {
  const [capital, setCapital] = useState("1000000");
  const [actif, setActif] = useState(10);
  const [devise, setDevise] = useState(-15);
  const c = num(capital);
  const total = (1 + actif / 100) * (1 + devise / 100) - 1;
  return (
    <AppCard title="Simulateur de rendement international">
      <label className="block"><span className={lab}>Investissement initial (FCFA)</span><input className={field} inputMode="decimal" value={capital} onChange={(e) => setCapital(e.target.value)} /></label>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block"><span className={lab}>Rendement de l’actif : <strong className="tabular-nums">{actif > 0 ? "+" : ""}{actif} %</strong></span>
          <input type="range" min={-50} max={50} step={1} value={actif} onChange={(e) => setActif(parseInt(e.target.value))} className="w-full accent-[#163A6B]" />
        </label>
        <label className="block"><span className={lab}>Variation de la devise étrangère : <strong className="tabular-nums">{devise > 0 ? "+" : ""}{devise} %</strong></span>
          <input type="range" min={-50} max={50} step={1} value={devise} onChange={(e) => setDevise(parseInt(e.target.value))} className="w-full accent-[#163A6B]" />
        </label>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <Result label="Rendement total en FCFA" value={`${total > 0 ? "+" : ""}${fmt(total * 100)} %`} />
        <Result label={total >= 0 ? "Gain" : "Perte"} value={`${fmt(Math.abs(c * total), 0)} FCFA`} />
        <Result strong label="Capital final" value={`${fmt(c * (1 + total), 0)} FCFA`} />
      </div>
      <p className="mt-3 text-xs text-slate-500">R total = (1 + R actif) × (1 + R devise) − 1. Simulation hors frais, fiscalité et couverture.</p>
    </AppCard>
  );
}

function SimLevier() {
  const [capital, setCapital] = useState("100000");
  const [levier, setLevier] = useState(100);
  const [variation, setVariation] = useState(-0.5);
  const c = num(capital);
  const expo = c * levier, pnl = expo * (variation / 100), reste = c + pnl;
  return (
    <AppCard title="Simulateur d’effet de levier">
      <label className="block"><span className={lab}>Capital initial (FCFA)</span><input className={field} inputMode="decimal" value={capital} onChange={(e) => setCapital(e.target.value)} /></label>
      <p className={`${lab} mt-4`}>Effet de levier</p>
      <div className="flex flex-wrap gap-2">
        {[1, 10, 30, 100].map((l) => (
          <button key={l} type="button" aria-pressed={levier === l} onClick={() => setLevier(l)}
            className={`rounded-xl border px-4 py-2 font-semibold transition ${levier === l ? "border-[#0B1F3A] bg-[#0B1F3A] text-white" : "border-slate-300 bg-white text-[#0B1F3A] hover:bg-[#EEF4FA]"}`}>
            1:{l}
          </button>
        ))}
      </div>
      <label className="mt-4 block"><span className={lab}>Variation du prix : <strong className="tabular-nums">{variation > 0 ? "+" : ""}{fmt(variation, 1)} %</strong></span>
        <input type="range" min={-5} max={5} step={0.1} value={variation} onChange={(e) => setVariation(Math.round(parseFloat(e.target.value) * 10) / 10)} className="w-full accent-[#163A6B]" />
      </label>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <Result label="Exposition financière" value={`${fmt(expo, 0)} FCFA`} />
        <Result label="Gain ou perte théorique" value={`${pnl > 0 ? "+" : ""}${fmt(pnl, 0)} FCFA`} />
        <Result strong label="Capital restant théorique" value={`${fmt(Math.max(reste, 0), 0)} FCFA`} />
      </div>
      {reste <= 0 && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">Le capital est entièrement perdu : en pratique, la position aurait été liquidée avant.</p>}
      <p className="mt-3 text-xs text-slate-500">Exposition = capital mobilisé × levier. Simulation simplifiée hors frais, spread, financement et liquidation automatique.</p>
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
        <Sub>Le Forex, un pilier de l’économie mondiale</Sub>
        <p>Le Forex ne se limite pas à un marché sur lequel les traders cherchent à réaliser des bénéfices. Il constitue une infrastructure essentielle au fonctionnement de l’économie mondiale.</p>
        <p className="mt-3">Les échanges de devises facilitent le commerce international, les investissements à l’étranger, les transferts internationaux d’argent, le financement des entreprises et la gestion des réserves des banques centrales. Toute activité économique transfrontalière impliquant différentes monnaies peut générer un besoin de conversion et une exposition au risque de change.</p>
        <p className="mt-3">Le Forex est ainsi au cœur de la circulation internationale des capitaux.</p>
        <H>1.2 Échanger des devises au quotidien</H>
        <p>Un voyageur camerounais achète des euros avant son départ pour Paris. Un importateur de Douala achète des dollars pour régler son fournisseur. Un exportateur recevant des dollars peut les convertir en FCFA pour payer ses salariés. Chaque opération implique <strong>deux devises</strong>.</p>
        <Table
          head={["Situation", "Opération financière"]}
          rows={[
            ["Un étudiant camerounais poursuit ses études au Canada", "Conversion de FCFA en dollars canadiens"],
            ["Un importateur de Douala commande des marchandises en Chine", "Paiement en yuans ou en dollars américains"],
            ["Un exportateur camerounais de cacao reçoit un paiement en dollars", "Conversion de dollars en FCFA"],
            ["Un membre de la diaspora envoie de l’argent à sa famille", "Transfert international et conversion monétaire"],
            ["Un investisseur camerounais achète des actions américaines", "Investissement dans des actifs libellés en dollars"],
            ["Une entreprise camerounaise emprunte auprès d’une banque étrangère", "Financement et remboursement en devises"],
          ]}
        />
        <p>Ces opérations montrent que le marché des changes concerne aussi bien les ménages que les entreprises, les investisseurs et les institutions financières.</p>
        <H>1.3 Pourquoi échange-t-on des devises ?</H>
        <p>On échange des devises pour régler des opérations internationales, financer des activités, gérer des liquidités, couvrir des risques ou rechercher un gain sur les variations de cours. La spéculation n’est donc pas la seule motivation.</p>
        <Table
          head={["Motivation", "Explication"]}
          rows={[
            [<>Commerce international <em>(International Trade)</em></>, "Régler des achats ou recevoir des paiements en devises étrangères."],
            [<>Investissement <em>(Investment)</em></>, "Acquérir des actifs financiers ou économiques à l’étranger."],
            [<>Couverture <em>(Hedging)</em></>, "Réduire l’exposition aux fluctuations défavorables des devises."],
            [<>Spéculation <em>(Speculation)</em></>, "Chercher à tirer profit des variations des taux de change."],
            [<>Financement <em>(Funding)</em></>, "Obtenir les devises nécessaires au financement d’activités économiques."],
            [<>Arbitrage <em>(Arbitrage)</em></>, "Exploiter des incohérences de prix entre différents marchés ou instruments."],
          ]}
        />
        <Box title="À retenir">Tous les participants au marché Forex ne cherchent pas à réaliser un bénéfice sur les fluctuations des devises. Certains cherchent avant tout à protéger leur patrimoine, leur trésorerie ou leur activité économique.</Box>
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
        <Sub>Les autres acteurs et infrastructures</Sub>
        <Table
          head={["Acteur", "Rôle"]}
          rows={[
            ["Banques commerciales et d’investissement", "Exécution des transactions, financement et fourniture de liquidité."],
            [<>Fournisseurs de liquidité <em>(Liquidity Providers)</em></>, "Proposition de cotations permettant l’achat et la vente de devises."],
            ["Prime brokers", "Accès des investisseurs institutionnels à plusieurs contreparties et sources de liquidité."],
            ["Fonds d’investissement", "Gestion des portefeuilles internationaux et des expositions monétaires."],
            [<>Chambres de compensation <em>(CCP)</em></>, "Gestion du risque de contrepartie pour les instruments compensés centralement."],
            ["Infrastructures de règlement", "Sécurisation du règlement des transactions financières."],
          ]}
        />
        <ArchitectureForex />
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
        <Sub>Les principaux facteurs qui influencent les taux de change</Sub>
        <Table
          head={["Facteur", "Influence potentielle"]}
          rows={[
            ["Taux d’intérêt", "Attractivité des placements financiers dans une devise."],
            ["Inflation", "Évolution du pouvoir d’achat de la monnaie."],
            ["Croissance économique", "Perspectives d’investissement et confiance des investisseurs."],
            ["Balance courante", "Offre et demande de devises liées aux transactions internationales."],
            ["Politique monétaire", "Décisions et orientations des banques centrales."],
            ["Stabilité politique", "Confiance des investisseurs nationaux et étrangers."],
            ["Prix des matières premières", "Revenus des économies exportatrices."],
            ["Flux de capitaux", "Entrées et sorties de capitaux internationaux."],
            ["Sentiment du marché", "Appétit ou aversion des investisseurs pour le risque."],
          ]}
        />
        <p>Une hausse des taux d’intérêt ne provoque pas nécessairement une appréciation de la devise concernée : les marchés peuvent l’avoir anticipée avant son annonce officielle.</p>
        <Box title="Principe fondamental" tone="gold">Les marchés réagissent souvent à l’écart entre les anticipations des investisseurs et les événements effectivement observés.</Box>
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
        <Sub>Les trois formes du risque de change</Sub>
        <div className="my-4 grid gap-3 md:grid-cols-3">
          {[
            ["A. Risque de transaction", "Transaction Exposure", "Perte possible due à une variation du taux de change entre la conclusion d’une opération et son règlement.", "Un importateur de Douala doit régler une facture en dollars dans trois mois : une appréciation du dollar augmente le montant à payer en FCFA."],
            ["B. Risque de conversion comptable", "Translation Exposure", "Risque lié à la conversion des états financiers d’une entité étrangère dans la monnaie de présentation du groupe.", "Une entreprise camerounaise possède une filiale au Nigeria : une dépréciation du naira réduit la valeur comptable en FCFA de ses actifs et de ses résultats."],
            ["C. Risque économique", "Economic Exposure", "Effet des fluctuations monétaires sur la compétitivité, la rentabilité et les flux financiers futurs d’une entreprise.", "La dépréciation de la monnaie d’un pays concurrent rend ses produits moins chers et peut faire perdre des parts de marché à une entreprise camerounaise."],
          ].map(([t, en, d, ex]) => (
            <div key={t} className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="font-bold text-[#0B1F3A]">{t}</p>
              <p className="text-xs italic text-slate-500">{en}</p>
              <p className="mt-2 text-sm text-slate-700">{d}</p>
              <p className="mt-2 rounded-lg bg-[#EEF4FA] p-2 text-sm text-[#163A6B]"><strong>Exemple.</strong> {ex}</p>
            </div>
          ))}
        </div>
        <Sub>Introduction à la couverture du risque de change</Sub>
        <p>Une entreprise exposée aux fluctuations des devises peut utiliser des instruments financiers pour réduire son incertitude. Supposons qu’un importateur de Douala doive payer <strong>50 000 USD dans trois mois</strong>. Sa banque lui propose de fixer dès aujourd’hui un taux de <strong>610 FCFA pour un dollar</strong>.</p>
        <Table
          head={["Taux USD/XAF à l’échéance", "Sans couverture", "Avec couverture"]}
          rows={[["550", "27 500 000 FCFA", "30 500 000 FCFA"], ["600", "30 000 000 FCFA", "30 500 000 FCFA"], ["610", "30 500 000 FCFA", "30 500 000 FCFA"], ["650", "32 500 000 FCFA", "30 500 000 FCFA"], ["700", "35 000 000 FCFA", "30 500 000 FCFA"]]}
        />
        <SimCouverture />
        <Box title="Principe de gestion des risques" tone="gold">La couverture ne vise pas nécessairement à maximiser le profit. Elle permet avant tout de réduire l’incertitude, de maîtriser les dépenses et de protéger la rentabilité.</Box>
        <Sub>Le double risque des investissements internationaux</Sub>
        <p>Lorsqu’un investisseur achète un actif libellé dans une devise étrangère, sa performance dépend de deux éléments : la variation de la valeur de l’actif, et la variation de la valeur de la devise. Le rendement exprimé dans sa monnaie est :</p>
        <Formula>R<sub>total</sub> = (1 + R<sub>actif</sub>) × (1 + R<sub>devise</sub>) − 1</Formula>
        <Box title="Application numérique">Un investisseur camerounais place 1 000 000 FCFA en actions américaines. Les actions progressent de 10 %, mais le dollar se déprécie de 15 % face au FCFA : R<sub>total</sub> = (1 + 0,10) × (1 − 0,15) − 1 = <strong>−6,5 %</strong>. Malgré la hausse des actions, il perd <strong>65 000 FCFA</strong>.</Box>
        <SimRendementInternational />
        <Box title="À retenir" tone="gold">Une bonne performance sur un marché étranger ne garantit pas une bonne performance dans sa monnaie nationale.</Box>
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
          head={["Instrument", "Définition"]}
          rows={[
            ["Spot", "Échange de devises au taux actuel du marché."],
            ["Forward", "Engagement d’échanger des devises à une date future, à un taux convenu aujourd’hui."],
            ["Currency futures", "Contrat à terme standardisé sur devises, négocié sur un marché organisé."],
            ["FX swap", "Échange de devises suivi d’une opération inverse à une date convenue."],
            ["Currency swap", "Échange de flux financiers libellés dans différentes devises, généralement sur une durée plus longue."],
            ["FX option", "Droit, sans obligation, d’acheter ou de vendre une devise selon des conditions prédéfinies."],
            [<>NDF <em>(Non-Deliverable Forward)</em></>, "Contrat à terme réglé par différence, sans livraison de la devise sous-jacente."],
            [<>CFD <em>(Contract for Difference)</em></>, "Contrat donnant une exposition aux variations de prix sans détenir directement les devises."],
          ]}
          note="Ce tableau présente les principaux instruments accessibles sur différents segments du marché. Il ne constitue pas une ventilation statistique du volume mondial publiée par la BRI."
        />
        <p>Ces instruments servent notamment au financement, à la couverture et à la prise de positions. Le chiffre global ne correspond donc pas uniquement à des achats et ventes au comptant.</p>
        <Sub>Le règlement des transactions Spot</Sub>
        <p>Le terme <em>Spot</em> désigne une transaction dont le taux est fixé au moment de sa conclusion. La livraison effective des devises n’intervient pourtant pas forcément tout de suite : pour de nombreuses paires, le règlement a lieu deux jours ouvrés après la transaction. Cette convention s’appelle <strong>T+2</strong>.</p>
        <ReglementT2 />
        <Sub>Le taux Forward n’est pas une prévision</Sub>
        <p>Un taux de change à terme ne prédit pas le futur taux de change. Il dépend notamment du taux Spot, du différentiel de taux d’intérêt entre les deux devises, de l’échéance et des conditions de marché. Un contrat Forward sert surtout à fixer à l’avance les conditions financières d’une transaction future.</p>
        <H>3.4 La place des traders particuliers</H>
        <p>Un particulier passe généralement par un intermédiaire. Selon le produit, il peut obtenir des devises ou négocier un dérivé lié à leur cours, par exemple un CFD. Dans ce dernier cas, il ne détient pas nécessairement les monnaies sous-jacentes. Les transactions des particuliers ne représentent qu’une fraction du volume mondial.</p>
        <Sub>Trader une devise ne signifie pas nécessairement la posséder</Sub>
        <p>Lors d’une conversion auprès d’une banque, un particulier reçoit réellement la devise achetée. En revanche, en ouvrant une position sur une plateforme de CFD Forex, il prend une exposition financière aux variations du taux, sans recevoir les devises.</p>
        <Table
          head={["Caractéristique", "Conversion réelle", "CFD Forex"]}
          rows={[
            ["Acquisition de devises", "Oui", "Non"],
            ["Objectif", "Paiement, voyage, investissement", "Exposition aux fluctuations"],
            ["Effet de levier", "Généralement absent", "Souvent proposé"],
            ["Livraison des devises", "Oui", "Non"],
            ["Risque de liquidation forcée lié à la marge", "Généralement absent", "Possible"],
          ]}
        />
        <p>Avant d’engager son capital, il faut donc identifier précisément la nature du produit négocié.</p>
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
        <Sub>Marché de gré à gré et marché organisé</Sub>
        <OtcVsCcp />
        <p>Le Forex fonctionne principalement de gré à gré (OTC) : les transactions sont conclues directement entre institutions financières ou via des plateformes électroniques. Les contrats Futures sur devises, eux, se négocient sur des marchés organisés et font intervenir une chambre de compensation. Celle-ci réduit le risque de contrepartie bilatéral, sans supprimer tous les risques financiers.</p>
        <Sub>La fragmentation du marché</Sub>
        <p>Comme il n’existe pas de carnet d’ordres mondial unique, plusieurs fournisseurs de liquidité peuvent proposer des prix légèrement différents pour une même paire au même instant.</p>
        <Table
          head={["Fournisseur", "Prix d’achat (Bid)", "Prix de vente (Ask)"]}
          rows={[["Banque A", "1,08500", "1,08512"], ["Banque B", <strong key="b">1,08502</strong>, "1,08514"], ["Banque C", "1,08498", <strong key="c">1,08510</strong>]]}
          note="Cotations EUR/USD simultanées fictives."
        />
        <p>Le meilleur Bid est ici 1,08502 (le plus élevé) et le meilleur Ask 1,08510 (le plus bas), sous réserve que ces cotations soient effectivement accessibles. Cette fragmentation explique pourquoi deux brokers peuvent afficher des prix légèrement différents au même moment.</p>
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
        <Sub>Les réseaux électroniques de négociation</Sub>
        <p>Les <strong>ECN</strong> (<em>Electronic Communication Networks</em>) connectent différents intervenants et donnent accès à plusieurs sources de liquidité. L’électronisation du Forex a favorisé l’automatisation, la rapidité d’exécution et la concurrence entre fournisseurs de prix. Mais les systèmes automatisés ont leurs propres risques :</p>
        <ul className="mt-3 grid list-disc gap-1 pl-5 text-slate-700 sm:grid-cols-2">
          <li>données financières incorrectes ;</li>
          <li>erreurs de programmation ;</li>
          <li>défaillances informatiques ;</li>
          <li>problèmes de connexion ;</li>
          <li>modèles de décision inadaptés ;</li>
          <li>exécution involontaire de transactions.</li>
        </ul>
        <p className="mt-3">L’automatisation ne supprime donc pas la nécessité de contrôler les opérations et de gérer les risques.</p>
        <H>4.5 Opportunités et risques</H>
        <Box title="À retenir" tone="gold">Les annonces économiques, les heures creuses et la réouverture après le week-end peuvent entraîner des écarts de prix importants. Le levier amplifie les pertes comme les gains. Vérifiez les frais, les horaires, le produit et le statut de votre intermédiaire avant toute décision.</Box>
        <Sub>Les principaux risques associés au Forex</Sub>
        <Table
          head={["Risque", "Description"]}
          rows={[
            [<>Risque de marché <em>(Market Risk)</em></>, "Variation défavorable des taux de change."],
            [<>Risque de liquidité <em>(Liquidity Risk)</em></>, "Difficulté à exécuter une transaction au prix souhaité."],
            [<>Risque de contrepartie <em>(Counterparty Risk)</em></>, "Incapacité d’une contrepartie à respecter ses engagements."],
            [<>Risque de règlement <em>(Settlement Risk)</em></>, "Livraison d’une devise sans réception de la devise attendue."],
            [<>Risque politique <em>(Political Risk)</em></>, "Pertes liées aux décisions politiques, restrictions monétaires ou contrôles de capitaux."],
            [<>Risque opérationnel <em>(Operational Risk)</em></>, "Défaillance humaine, technique ou organisationnelle."],
            [<>Risque de modèle <em>(Model Risk)</em></>, "Utilisation d’un modèle financier incorrect ou inadapté."],
            [<>Risque de financement <em>(Funding Risk)</em></>, "Incapacité à mobiliser les fonds nécessaires au respect des engagements."],
            [<>Risque de levier <em>(Leverage Risk)</em></>, "Amplification des pertes par l’effet de levier."],
            [<>Risque de concentration <em>(Concentration Risk)</em></>, "Exposition excessive à une devise ou à un facteur de risque commun."],
            [<>Risque de base <em>(Basis Risk)</em></>, "Compensation imparfaite des pertes par un instrument de couverture."],
            [<>Risque systémique <em>(Systemic Risk)</em></>, "Propagation des difficultés financières à d’autres institutions ou marchés."],
          ]}
        />
        <Sub>Étude de cas historique : la faillite de la banque Herstatt (1974)</Sub>
        <p>Une transaction Forex implique généralement deux paiements dans des monnaies différentes. En raison des fuseaux horaires et des mécanismes de règlement, ces paiements ne sont pas toujours simultanés. La faillite de la banque allemande Herstatt, en 1974, a montré le danger qu’une institution livre une devise sans recevoir celle attendue en échange : c’est le <strong>risque Herstatt</strong>.</p>
        <p className="mt-3">Des infrastructures comme <strong>CLS</strong> (<em>Continuous Linked Settlement</em>) réduisent aujourd’hui ce risque grâce au paiement contre paiement (<em>Payment versus Payment</em>). Toutes les devises et toutes les transactions n’en bénéficient cependant pas.</p>
        <Sub>Introduction à l’effet de levier</Sub>
        <p>L’effet de levier permet de prendre une exposition financière supérieure au capital mobilisé. Il amplifie aussi bien les gains que les pertes.</p>
        <Formula>Exposition = Capital mobilisé × Levier</Formula>
        <SimLevier />
        <Sub>L’interconnexion des risques financiers</Sub>
        <p>Les risques ne se matérialisent pas toujours indépendamment les uns des autres : un événement peut déclencher une succession de risques et amplifier les pertes.</p>
        <ChaineDesRisques />
        <Box title="Principe QuantMerlin Academy" tone="gold">Une gestion efficace des risques ne consiste pas seulement à identifier les risques un par un. Elle consiste aussi à comprendre leurs interactions et à anticiper leurs conséquences.</Box>
      </>
    ),
  },
];

/* ---------------- Quiz ---------------- */

type Question = { titre: string; q: ReactNode; o: string[]; c: number[]; multi?: boolean; e: ReactNode };

const QUESTIONS: Question[] = [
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

const LETTRES = ["A", "B", "C", "D"];

function appreciation(score: number) {
  if (score === 10) return "Excellent";
  if (score === 9) return "Très bien";
  if (score === 8) return "Bien – module validé";
  if (score >= 6) return "Connaissances à consolider";
  if (score >= 4) return "Insuffisant";
  return "Module à reprendre";
}

function Quiz() {
  const [answers, setAnswers] = useState<Record<number, number[]>>({});
  const [done, setDone] = useState(false);
  const total = QUESTIONS.length;
  const answered = QUESTIONS.filter((_, i) => (answers[i]?.length ?? 0) > 0).length;
  const correct = (i: number) => {
    const a = [...(answers[i] ?? [])].sort().join(",");
    return a === [...QUESTIONS[i].c].sort().join(",");
  };
  const score = QUESTIONS.filter((_, i) => correct(i)).length;

  const choose = (i: number, j: number) =>
    setAnswers((prev) => {
      const cur = prev[i] ?? [];
      if (!QUESTIONS[i].multi) return { ...prev, [i]: [j] };
      return { ...prev, [i]: cur.includes(j) ? cur.filter((x) => x !== j) : [...cur, j] };
    });

  return (
    <div className="mt-5 space-y-5">
      <div className="flex flex-wrap gap-2 text-sm">
        {["10 questions", "Durée indicative : 15 min", "1 point par question", "Seuil de validation : 8/10"].map((t) => (
          <span key={t} className="rounded-full bg-[#EEF4FA] px-3 py-1 font-semibold text-[#163A6B]">{t}</span>
        ))}
      </div>
      <p className="text-slate-700">Répondez aux dix questions : le score et le corrigé détaillé s’affichent après validation.</p>
      <ol className="space-y-4">
        {QUESTIONS.map((q, i) => (
          <li key={q.titre} className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#B8892E]">Question {i + 1} – {q.titre}</p>
            <p className="mt-1 font-semibold">{q.q}</p>
            {q.multi && <p className="mt-1 text-sm italic text-slate-500">Plusieurs réponses possibles.</p>}
            <div className="mt-3 grid gap-2">
              {q.o.map((opt, j) => {
                const chosen = (answers[i] ?? []).includes(j);
                const good = done && q.c.includes(j);
                const bad = done && chosen && !q.c.includes(j);
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={done}
                    aria-pressed={chosen}
                    onClick={() => choose(i, j)}
                    className={`flex items-start gap-3 rounded-xl border px-3 py-2 text-left text-sm transition ${good ? "border-emerald-600 bg-emerald-50" : bad ? "border-red-500 bg-red-50" : chosen ? "border-[#163A6B] bg-blue-100" : "border-slate-200 hover:bg-blue-50"}`}
                  >
                    <span className={`flex h-6 w-6 shrink-0 items-center justify-center ${q.multi ? "rounded-md" : "rounded-full"} border text-xs font-bold ${chosen ? "border-[#163A6B] bg-[#163A6B] text-white" : "border-slate-300 text-slate-500"}`}>
                      {q.o.length === 2 ? (j === 0 ? "V" : "F") : LETTRES[j]}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
            {done && (
              <div className="mt-3 rounded-xl bg-[#F8FAFC] p-3 text-sm text-slate-700">
                <p className="mb-1 font-bold">{correct(i) ? "✓ Correct." : "✗ À revoir."} Réponse : {q.c.map((k) => (q.o.length === 2 ? q.o[k] : LETTRES[k])).join(", ")}</p>
                {q.e}
              </div>
            )}
          </li>
        ))}
      </ol>
      {done ? (
        <div className={`rounded-2xl border-2 p-5 ${score >= 8 ? "border-emerald-500 bg-emerald-50" : "border-[#D6AC54] bg-[#FBF6EA]"}`}>
          <p className="text-2xl font-black">Score : {score} / {total} ({score * 10} %)</p>
          <p className="mt-1 font-semibold text-slate-700">{appreciation(score)}{score >= 8 ? " ✓" : " — seuil de validation : 8/10"}</p>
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
        <p className="mb-8 max-w-3xl text-lg text-[#163A6B] md:text-xl">Module 01 · Des fondamentaux du marché des changes à la gestion avancée des risques financiers.</p>
        <dl className="flex flex-wrap gap-4">
          {[["Leçons", "4"], ["Quiz", "10 questions"], ["Niveau", "Débutant"]].map(([l, v]) => (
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
