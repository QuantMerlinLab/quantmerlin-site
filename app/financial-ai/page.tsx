export const metadata = {
  title: "IA financière | QuantMerlin Analytics",
  description: "L’intelligence artificielle appliquée à l’analyse des marchés et à la décision financière, avec méthode et esprit critique.",
};

export default function Page() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0B1F3A]">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1F3A] to-[#163A6B] text-white">
        <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#D6AC54] sm:text-sm">
            QuantMerlin Analytics
          </p>
          <h1 className="mb-6 text-4xl font-black leading-tight sm:text-5xl md:text-6xl">IA financière</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-white/90">L’intelligence artificielle appliquée à l’analyse des marchés et à la décision financière, avec méthode et esprit critique.</p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
          <span className="inline-block rounded-full bg-[#EEF4FA] px-4 py-2 text-sm font-semibold text-[#163A6B]">
            Bientôt disponible
          </span>
          <p className="mx-auto mt-5 max-w-xl text-[#374151]">
            Cette rubrique est en préparation. En attendant, découvrez nos formations.
          </p>
          <a
            href="/academy"
            className="mt-8 inline-block rounded-2xl bg-[#163A6B] px-6 py-3 font-bold text-white transition hover:bg-[#0B1F3A]"
          >
            Explorer nos formations
          </a>
        </div>
      </section>
    </main>
  );
}
