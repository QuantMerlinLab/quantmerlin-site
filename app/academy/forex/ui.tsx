"use client";

// Composants partagés du module Forex 01 (tableaux, encadrés, simulateurs, schémas)

import { useEffect, useState, type ReactNode } from "react";

/* ============================================================
   QuantMerlin Academy — Trading Forex — Module 01
   À placer dans : app/academy/forex/page.tsx
   ============================================================ */


export const th = "px-3 py-2 text-left font-semibold";
export const td = "px-3 py-2 align-top";

export function Table({ head, rows, note }: { head: string[]; rows: ReactNode[][]; note?: string }) {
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

export function Box({ title, children, tone = "blue" }: { title: string; children: ReactNode; tone?: "blue" | "gold" }) {
  const c = tone === "gold" ? "border-[#D6AC54] bg-[#FBF6EA]" : "border-[#163A6B] bg-blue-50";
  return (
    <div className={`my-4 rounded-xl border-l-4 p-4 ${c}`}>
      <p className="font-bold text-[#0B1F3A]">{title}</p>
      <div className="mt-1 text-slate-700">{children}</div>
    </div>
  );
}

export const H = ({ children }: { children: ReactNode }) => <h4 className="mt-8 text-lg font-bold text-[#0B1F3A]">{children}</h4>;


/* ---------------- Applications interactives ---------------- */

export const fmt = (n: number, d = 2) =>
  Number.isFinite(n) ? n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d }) : "—";
export const num = (v: string) => parseFloat(v.replace(/\s/g, "").replace(",", "."));

// Cours indicatifs BEAC du 08/12/2026 (XAF pour 1 unité de devise)
export const BEAC: Record<string, { achat: number; vente: number; nom: string }> = {
  EUR: { achat: 655.957, vente: 655.957, nom: "Euro" },
  USD: { achat: 600.625, vente: 605.7911, nom: "Dollar américain" },
  GBP: { achat: 779.9959, vente: 787.901, nom: "Livre sterling" },
  CAD: { achat: 421.1636, vente: 425.4266, nom: "Dollar canadien" },
  JPY: { achat: 3.7422, vente: 3.78, nom: "Yen japonais" },
  CNY: { achat: 89.9227, vente: 90.8815, nom: "Yuan chinois" },
};

export const field = "w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-[#0B1F3A] outline-none focus:border-[#163A6B] focus:ring-2 focus:ring-[#163A6B]/20";
export const lab = "mb-1 block text-sm font-semibold text-[#163A6B]";

export function AppCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="my-6 rounded-2xl border-2 border-[#D6AC54]/60 bg-white p-5 shadow-sm">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B8892E]">Application interactive</p>
      <h5 className="mt-1 text-lg font-extrabold text-[#0B1F3A]">{title}</h5>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function Result({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`rounded-xl px-4 py-3 ${strong ? "bg-[#0B1F3A] text-white" : "bg-[#EEF4FA] text-[#0B1F3A]"}`}>
      <p className={`text-xs ${strong ? "text-[#D6AC54]" : "text-[#163A6B]"}`}>{label}</p>
      <p className="mt-0.5 text-xl font-black tabular-nums">{value}</p>
    </div>
  );
}

/* 1. Convertisseur FCFA ↔ devise */
export function Convertisseur() {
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
export function ParitePlay() {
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
export function RisqueImportateur() {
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

export const Sub = ({ children }: { children: ReactNode }) => <h5 className="mt-6 text-base font-bold text-[#163A6B]">{children}</h5>;

export function Formula({ children }: { children: ReactNode }) {
  return (
    <div className="my-4 overflow-x-auto rounded-xl border border-slate-200 bg-white px-5 py-4 text-center font-serif text-lg text-[#0B1F3A]">
      {children}
    </div>
  );
}

export function Node({ children, tone = "navy" }: { children: ReactNode; tone?: "navy" | "gold" | "light" }) {
  const c = tone === "gold" ? "border-[#D6AC54] bg-[#FBF6EA] text-[#0B1F3A]" : tone === "light" ? "border-slate-200 bg-white text-[#0B1F3A]" : "border-[#274B7A] bg-[#0B1F3A] text-white";
  return <div className={`rounded-xl border px-3 py-2 text-center text-sm font-semibold ${c}`}>{children}</div>;
}

export function Schema({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure className="my-5 rounded-2xl border border-slate-200 bg-[#EEF4FA] p-5">
      {children}
      <figcaption className="mt-4 text-xs text-slate-500">{caption}</figcaption>
    </figure>
  );
}

export const Down = () => <p aria-hidden="true" className="my-1 text-center text-lg text-[#D6AC54]">↕</p>;

export function ArchitectureForex() {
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
        <Node tone="gold">ECN <span className="font-normal">(réseaux électroniques de négociation)</span> et plateformes</Node>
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
        En appui de l’ensemble : <strong>infrastructures de règlement</strong>, comme CLS (<em>Continuous Linked Settlement</em>, système de règlement simultané des deux devises d’une transaction), et <strong>chambres de compensation</strong> (CCP, contreparties centrales)
      </div>
    </Schema>
  );
}

export function ReglementT2() {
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

export function OtcVsCcp() {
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

export function ChaineDesRisques() {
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

export function SimCouverture() {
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

export function SimRendementInternational() {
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

export function SimLevier() {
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


export type Section = { id: string; lesson: string; title: string; objective: string; body: ReactNode };
