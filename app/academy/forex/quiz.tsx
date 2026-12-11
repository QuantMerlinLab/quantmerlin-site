"use client";

// Quiz final : logique interactive uniquement (sélection, score, corrigé).
// Les questions et les réponses sont dans quiz-questions.tsx (module serveur) et arrivent par la prop
// « questions » : ce fichier public ne contient aucun contenu réservé.
import { useState, type ReactNode } from "react";

/* ---------------- Quiz ---------------- */

export type Question = { titre: string; q: ReactNode; o: string[]; c: number[]; multi?: boolean; e: ReactNode };

const LETTRES = ["A", "B", "C", "D"];

function appreciation(score: number) {
  if (score === 10) return "Excellent";
  if (score === 9) return "Très bien";
  if (score === 8) return "Bien – module validé";
  if (score >= 6) return "Connaissances à consolider";
  if (score >= 4) return "Insuffisant";
  return "Module à reprendre";
}

export default function Quiz({ questions: QUESTIONS }: { questions: Question[] }) {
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

