export default function CryptoInscriptionPage() {
  return (
    <div className="min-h-screen bg-[#EEF4FA] text-[#0B1F3A]">

      <section className="max-w-5xl mx-auto px-6 py-24">

        <div className="text-center mb-12">

          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white border border-slate-200 text-[#163A6B] text-sm mb-6">
            QuantMerlin Academy
          </div>

          <h1 className="text-5xl font-black mb-6">
            Débloquer la formation
          </h1>

          <p className="text-xl text-[#163A6B]">
            Initiation à la Cryptomonnaie
          </p>

        </div>

        <div className="bg-[#0B1F3A] rounded-3xl p-10 border border-[#163A6B]/30">

          <div className="text-center mb-10">

            <p className="text-white/90 mb-2">
              Tarif de la formation
            </p>

            <h2 className="text-5xl sm:text-6xl font-black text-[#EEF4FA]">
              14 900 FCFA
            </h2>

            <p className="mt-1 text-white/70">
              soit environ 25 USD
            </p>

            <p className="mt-2 text-lg font-semibold text-[#EEF4FA]">
              Pour 30 jours d'accès
            </p>

            <p className="mt-4 max-w-xl mx-auto text-white/90">
              Après réception et vérification de votre paiement, nous vous
              contactons par e-mail pour activer votre accès au cours complet,
              valable 30 jours.
            </p>

          </div>

          <div className="space-y-6">

            <div className="bg-[#102B5C] text-white rounded-2xl p-6">

              <h3 className="text-xl font-bold mb-3">
                📱 MTN Mobile Money
              </h3>

              <p className="text-white/90">
                Numéro : +237 678 466 683
              </p>

            </div>

            <div className="bg-[#102B5C] text-white rounded-2xl p-6">

              <h3 className="text-xl font-bold mb-3">
                🟠 Orange Money
              </h3>

              <p className="text-white/90">
                Numéro : +237 656 545 451
              </p>

            </div>

            <div className="bg-[#EEF4FA] rounded-2xl p-6">

              <h3 className="text-xl font-bold mb-3">
                📧 Après paiement
              </h3>

              <p className="text-[#374151] mb-3">
                Envoyez votre preuve de paiement en précisant « Initiation à la cryptomonnaie » et l’adresse e-mail à laquelle recevoir votre accès, à :
              </p>

              <p className="text-[#163A6B] font-bold">
                contact@quantmerlinanalytics.com
              </p>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}