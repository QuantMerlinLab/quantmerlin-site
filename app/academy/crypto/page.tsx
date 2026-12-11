"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import VideoLecon from "@/components/VideoLecon";
import SousVideoIntro from "@/components/SousVideoIntro";

export default function CryptoCoursePage() {
  const [active, setActive] = useState<string | null>(null);
  const readerHeading = useRef<HTMLHeadingElement>(null);
  const programHeading = useRef<HTMLHeadingElement>(null);
  const programNav = useRef<HTMLElement>(null);
  const section = active && active !== "quiz" ? moduleOneContent[active] : undefined;
  const currentIndex = moduleOneSections.findIndex((item) => item.id === active);
  // Début de leçon (1.1, 2.1, 3.1…) : titre de la leçon + vidéo d'introduction
  const lessonNumber = section && active ? Number(active.split(".")[0]) : null;
  const isLessonStart = section !== undefined && active?.endsWith(".1") === true;
  const lessonTitle = lessonNumber ? courseModules[0].lessons[lessonNumber - 1]?.title : undefined;
  const lessonVideo = lessonNumber ? lessonVideos[lessonNumber] : undefined;

  useEffect(() => {
    if (active) {
      readerHeading.current?.focus();
    }
  }, [active]);

  return (
    <div className="min-h-screen bg-[#EEF4FA] text-[#0B1F3A]">
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <p className="mb-6 inline-flex rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-[#163A6B]">
          QuantMerlin Academy
        </p>

        <h1 className="mb-6 text-4xl font-black md:text-6xl">
          Initiation à la <span className="text-[#163A6B]">Cryptomonnaie</span>
        </h1>

        <p className="mb-8 max-w-3xl text-lg text-[#163A6B] md:text-xl">
          Le guide du débutant pour comprendre Bitcoin et la blockchain,
          utiliser un portefeuille et évaluer les risques d’une opération
          sur les cryptoactifs.
        </p>

        <dl className="flex flex-wrap gap-4">
          {[
            ["Prix", coursePrice],
            ["Modules", courseModules.length],
            ["Niveau", "Débutant"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-2xl border border-[#274B7A] bg-[#102B5C] px-6 py-4 text-white"
            >
              <dt className="text-sm text-white/90">{label}</dt>
              <dd className="text-2xl font-black md:text-3xl">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section
        aria-labelledby="programme"
        className="border-t border-slate-200 bg-white py-16 md:py-24"
      >
        <div className={active ? "mx-auto max-w-7xl px-6" : "mx-auto max-w-5xl px-6"}>
          <header className="mb-10 text-center">
            <h2 id="programme" ref={programHeading} tabIndex={-1} className="mb-4 text-3xl font-black md:text-5xl">
              Programme de la formation
            </h2>
            <p className="text-lg text-[#374151]">
              Ouvrez un module pour consulter ses leçons et son évaluation.
            </p>
          </header>

          <div className={active ? "grid items-start gap-6 lg:grid-cols-[minmax(16rem,21rem)_minmax(0,1fr)]" : ""}>
            <nav ref={programNav} aria-label="Programme détaillé" className="min-w-0 space-y-4">
              {courseModules.map((module, moduleIndex) => (
                <details
                  key={module.title}
                  className="group rounded-3xl border border-[#274B7A] bg-[#0B1F3A] text-[#EEF4FA]"
                >
                  <summary onClick={(event) => {
                              if (moduleIndex === 0) {
                                event.preventDefault();

                                const details = event.currentTarget.closest("details");
                                if (details) {
                                  details.open = true;
                                }

                                setActive("module-1-intro");
                              }
                            }}className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-3xl px-5 py-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#163A6B] sm:px-8 [&::-webkit-details-marker]:hidden">
                    <span className={active ? "text-base font-bold" : "text-lg font-bold sm:text-2xl"}>
                      Module {moduleIndex + 1} — {module.title}
                      {module.premium && (
                        <span className="ml-2 inline-block rounded-full bg-white/10 px-2.5 py-1 align-middle text-xs font-semibold">
                          Premium
                        </span>
                      )}
                    </span>
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-lg transition-transform group-open:rotate-180"
                    >
                      ▾
                    </span>
                  </summary>

                  <div className="border-t border-white/15 px-5 pb-6 pt-5 sm:px-8">
                  {moduleIndex === 0 && !active && (
                      <figure className="mx-auto mb-6 max-w-3xl">
                        <figcaption className="mb-3 font-semibold">
                          Introduction au module 1
                        </figcaption>

                        <div className="overflow-hidden rounded-xl">
                          <VideoLecon
                            titre="Introduction au module 1"
                            video="/videos/module-1-introduction.mp4"
                            apercu="/images/couverture_initiation_cryptomonnaie.jpg"
                            sousTitres="/videos/module1-introduction.fr.vtt"
                            chapitres="/videos/module1-introduction.chapitres.vtt"
                          />
                        </div>

                      </figure>
                    )}
                    <div className="space-y-6">
                      {module.lessons.map((lesson, lessonIndex) => (
                        <div key={lesson.title}>
                          <h3 className="mb-2 text-lg font-semibold">
                            Leçon {lessonIndex + 1} — {lesson.title}
                          </h3>
                          <ul className="space-y-2 text-white/90">
                            {lesson.topics.map((topic, topicIndex) => (
                              <li key={topic}>
                                {moduleIndex === 0 ? (
                                  <button
                                    type="button"
                                    aria-current={active === `${lessonIndex + 1}.${topicIndex + 1}` ? "true" : undefined}
                                    onClick={() => setActive(`${lessonIndex + 1}.${topicIndex + 1}`)}
                                    className="flex w-full items-start gap-3 rounded-lg px-2 py-2 text-left hover:bg-white/10 aria-[current=true]:bg-white/20 aria-[current=true]:text-white"
                                  >
                                    <span className="shrink-0 font-semibold tabular-nums text-blue-200">
                                      {lessonIndex + 1}.{topicIndex + 1}
                                    </span>
                                    <span>{topic}</span>
                                  </button>
                                ) : (
                                  <span className="flex gap-3">
                                    <span className="shrink-0 font-semibold tabular-nums text-blue-200">
                                      {lessonIndex + 1}.{topicIndex + 1}
                                    </span>
                                    {topic}
                                  </span>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 rounded-2xl bg-white/10 px-4 py-3">
                      <h3 className="font-bold">
                        {module.finalAssessment
                          ? "Évaluation finale"
                          : "Évaluation du module"}
                      </h3>
                      <p className="mt-1 text-white/90">{module.assessment}</p>
                      {moduleIndex === 0 && (
                        <button
                          type="button"
                          aria-current={active === "quiz" ? "true" : undefined}
                          onClick={() => setActive("quiz")}
                          className="mt-3 rounded-lg bg-white px-3 py-2 font-semibold text-[#163A6B] hover:bg-blue-100 aria-[current=true]:bg-blue-200"
                        >
                          Ouvrir le quiz du module 1
                        </button>
                      )}
                    </div>
                  </div>
                </details>
              ))}
            </nav>

            <article hidden={!active} className="min-w-0 rounded-3xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-8">
              <button
                type="button"
                className="mb-4 cursor-pointer rounded-md px-3 py-2 text-sm font-semibold text-[#163A6B] underline underline-offset-4 transition-colors hover:bg-blue-50 hover:text-[#0B1F3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163A6B]"
                onClick={() => {
                  programNav.current
                    ?.querySelectorAll<HTMLDetailsElement>("details[open]")
                    .forEach((moduleDetails) => {
                      moduleDetails.open = false;
                    });

                  setActive(null);
                }}
              >
                Revenir au programme
              </button>
              <p className="mb-2 text-sm font-semibold text-[#163A6B]">
                Module 1{section && ` · Leçon ${active?.split(".")[0]}`}
              </p>
              <h3 ref={readerHeading} tabIndex={-1} className="scroll-mt-6 text-2xl font-black sm:text-3xl">
                  {active === "module-1-intro"
                    ? "Introduction au module 1"
                    : isLessonStart
                      ? `Leçon ${lessonNumber} — ${lessonTitle}`
                      : section
                      ? `${active} ${section.title}`
                      : "Quiz de fin de module"}
              </h3>

              {active === "module-1-intro" && (
                <>
                  <div className="mt-6 overflow-hidden rounded-xl">
                    <VideoLecon
                      titre="Introduction au module 1"
                      video="/videos/module-1-introduction.mp4"
                      apercu="/images/couverture_initiation_cryptomonnaie.jpg"
                      sousTitres="/videos/module1-introduction.fr.vtt"
                      chapitres="/videos/module1-introduction.chapitres.vtt"
                    />
                  </div>
                  <SousVideoIntro onCommencer={() => setActive("1.1")} />
                </>
              )}

              {section && (
                <>
                  {isLessonStart && (
                    <>
                      {lessonVideo && (
                        <div className="mt-6 overflow-hidden rounded-xl">
                          <VideoLecon
                            key={`lecon-${lessonNumber}`}
                            titre={`Leçon ${lessonNumber} — ${lessonTitle}`}
                            video={lessonVideo.video}
                            apercu="/images/couverture_initiation_cryptomonnaie.jpg"
                            sousTitres={lessonVideo.sousTitres}
                            chapitres={lessonVideo.chapitres}
                          />
                        </div>
                      )}
                      <h4 className="mt-8 text-xl font-bold text-[#0B1F3A] sm:text-2xl">
                        {active} {section.title}
                      </h4>
                    </>
                  )}
                  <p className="mt-3 text-sm text-slate-700">
                    <strong>Objectif de la leçon.</strong> {section.objective}
                  </p>
                  <div className="mt-6 space-y-4 leading-relaxed">{section.body}</div>
                  <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-200 pt-5">
                    {currentIndex > 0 && (
                      <button type="button" className={readerButton} onClick={() => setActive(moduleOneSections[currentIndex - 1].id)}>
                        Sous-titre précédent
                      </button>
                    )}
                    <button
                      type="button"
                      className={readerButton}
                      onClick={() => setActive(moduleOneSections[currentIndex + 1]?.id ?? "quiz")}
                    >
                      {currentIndex + 1 === moduleOneSections.length ? "Passer au quiz" : "Sous-titre suivant"}
                    </button>
                  </div>
                </>
              )}
              <div hidden={active !== "quiz"}>
                <ModuleOneQuiz />
              </div>
            </article>
          </div>

          <section
            aria-labelledby="inscription"
            className="mt-12 rounded-3xl border border-slate-200 bg-[#EEF4FA] p-6 text-center sm:p-10"
          >
            <h2 id="inscription" className="mb-4 text-3xl font-black">
              Débloquer la formation
            </h2>
            <p className="mx-auto mb-5 max-w-xl text-[#374151]">
              Chaque paiement donne 30 jours d’accès. À la fin de cette période,
              l’accès au cours expire. Vous pouvez le réactiver avec un nouveau paiement.
            </p>
            <p className="mb-5 text-3xl font-black text-[#163A6B]">{coursePrice}</p>
            <a
              href="/academy/crypto/inscription"
              className="inline-block rounded-2xl bg-[#163A6B] px-8 py-3 font-bold text-white transition hover:bg-[#0B1F3A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#163A6B]"
            >
              Débloquer la formation
            </a>
            
          </section>

          <section
            aria-labelledby="avantages"
            className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8"
          >
            <h2 id="avantages" className="mb-6 text-center text-2xl font-bold">
              Pourquoi cette formation ?
            </h2>
            <ul className="grid gap-4 text-[#374151] sm:grid-cols-2">
              {[
                "Accessible aux débutants",
                "Exercices pratiques avec corrigés",
                "Certificat de réussite QuantMerlin Academy",
              ].map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <span aria-hidden="true" className="font-bold text-[#163A6B]">
                    ✓
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </section>
    </div>
  );
}

const courseModules = [
  {
    title: "Comprendre et évaluer un cryptoactif",
    lessons: [
      {
        title: "Actif, réseau et portefeuille",
        topics: [
          "Qu’est-ce qu’un cryptoactif ?",
          "Bitcoin et son actif natif",
          "Les jetons et leurs usages",
          "Le rôle du portefeuille",
        ],
      },
      {
        title: "Payer, afficher un prix et conserver de la valeur",
        topics: [
          "Les trois fonctions de la monnaie",
          "Une facture en FCFA réglée en BTC",
          "Les satoshis et la divisibilité du bitcoin",
        ],
      },
      {
        title: "Prix, capitalisation et liquidité",
        topics: [
          "Prix unitaire et capitalisation",
          "Liquidité et prix d’exécution",
          "Évaluation du projet et évolution de l’offre",
        ],
      },
      {
        title: "Stablecoins et risque de perte de parité",
        topics: [
          "La parité et les mécanismes de stabilisation",
          "Risque de change et perte de parité",
        ],
      },
    ],
    assessment:
      "Quiz corrigé et mises en situation sur la capitalisation, la liquidité et les stablecoins.",
  },
  {
    title: "Comprendre ce que le réseau vérifie",
    lessons: [
      {
        title: "Cryptographie et signature",
        topics: [
          "Le chiffrement et la confidentialité",
          "Le hachage et les empreintes numériques",
          "Clé privée, clé publique et signature numérique",
        ],
      },
      {
        title: "Du paiement aux confirmations",
        topics: [
          "Préparer, signer et diffuser une transaction",
          "Vérifier une transaction et l’inclure dans un bloc",
          "Comment les blocs sont reliés et pourquoi des branches temporaires apparaissent",
          "Lire les confirmations dans un explorateur de blockchain",
        ],
      },
      {
        title: "Bitcoin et Ethereum",
        topics: [
          "La preuve de travail sur Bitcoin et le rôle des mineurs",
          "La preuve d’enjeu sur Ethereum et le rôle des validateurs",
          "Comparer les deux mécanismes de consensus",
        ],
      },
      {
        title: "Contrats intelligents et oracles",
        topics: [
          "Les règles exécutées par un contrat intelligent",
          "Le rôle des oracles et les risques liés aux données externes",
          "Qui peut modifier un contrat et sous quelles conditions ?",
        ],
      },
      {
        title: "Droits d’accès et applications",
        topics: [
          "Consulter, soumettre et valider des opérations",
          "Réseaux publics, réseaux à accès autorisé et architectures hybrides",
          "Cas pratique d’une attestation d’assurance et limites liées aux données",
        ],
      },
      {
        title: "Paiement transfrontalier et délai réel",
        topics: [
          "Les étapes d’un paiement transfrontalier",
          "Comparer le coût total, le montant net et le délai",
          "Cas pratique d’un transfert du Canada vers Yaoundé",
        ],
      },
    ],
    assessment:
      "Quiz corrigé sur les confirmations, le consensus, les contrats intelligents et le coût d’un transfert.",
  },
  {
    title: "Comprendre qui contrôle les fonds",
    lessons: [
      {
        title: "Adresse, clés et garde",
        topics: [
          "L’adresse de réception",
          "Les clés et l’autorisation d’un transfert",
          "La garde par un prestataire et l’autogarde",
        ],
      },
      {
        title: "Portefeuilles et sauvegarde",
        topics: [
          "Les portefeuilles logiciels et matériels",
          "La signature à chaud et à froid",
          "Le code PIN, la phrase de récupération et la phrase secrète additionnelle",
          "La restauration d’un portefeuille compatible",
        ],
      },
      {
        title: "Perte, divulgation et suspension des retraits",
        topics: [
          "Téléphone perdu et sauvegarde disponible",
          "Faux support et demande de phrase de récupération",
          "Retraits suspendus sur une plateforme",
        ],
      },
    ],
    assessment:
      "Mises en situation corrigées pour identifier qui peut transférer les fonds et de quoi dépend la récupération.",
  },
  {
    title: "Comparer les plateformes et simuler un transfert",
    premium: true,
    lessons: [
      {
        title: "Comparer les services d’échange",
        topics: [
          "Plateformes centralisées (CEX) et échanges décentralisés (DEX)",
          "Garde des fonds, conditions de retrait et recours",
          "Frais, liquidité et prix d’exécution",
          "Comparer deux offres à l’aide d’une grille en FCFA",
        ],
      },
      {
        title: "Préparer un transfert fictif",
        topics: [
          "Vérifier l’actif et le réseau pris en charge par le destinataire",
          "Vérifier l’adresse et le mémo si le service l’exige",
          "Calculer les frais, vérifier le minimum et estimer le montant reçu",
          "Choisir entre deux réseaux proposés pour le même actif",
        ],
      },
      {
        title: "Interpréter le résultat d’un transfert",
        topics: [
          "Retrouver la transaction dans un explorateur",
          "Distinguer la confirmation sur la blockchain du crédit du dépôt",
          "Identifier les causes possibles d’un dépôt non crédité",
        ],
      },
    ],
    assessment:
      "Simulation corrigée d’un transfert, du choix du réseau à la vérification du dépôt.",
  },
  {
    title: "Sécuriser ses opérations et reconnaître les arnaques",
    premium: true,
    lessons: [
      {
        title: "Protéger ses comptes et ses accès",
        topics: [
          "Mot de passe unique et authentification à deux facteurs",
          "Vérifier le site, l’application et le canal de support",
          "Contrôler les appareils connectés et les autorisations accordées",
        ],
      },
      {
        title: "Reconnaître les fraudes courantes",
        topics: [
          "Hameçonnage, faux support et usurpation d’identité",
          "Promesses de rendement garanti, faux airdrops et faux projets",
          "Pression à agir vite et manipulation sur les réseaux sociaux",
        ],
      },
      {
        title: "Réagir à un incident",
        topics: [
          "Compte compromis ou phrase de récupération divulguée",
          "Opération suspecte ou transfert envoyé vers une mauvaise destination",
          "Conserver les preuves et signaler l’incident",
        ],
      },
    ],
    assessment:
      "Trois scénarios corrigés pour repérer une fraude et choisir la première action à entreprendre.",
  },
  {
    title: "Suivre le marché et ses avoirs",
    premium: true,
    lessons: [
      {
        title: "Lire les données de marché",
        topics: [
          "Prix, volume, capitalisation et offre en circulation",
          "Agrégateurs de données, plateformes d’échange et explorateurs",
          "Comparer deux cotations du même actif",
        ],
      },
      {
        title: "Lire un graphique de prix",
        topics: [
          "Paire de cotation, devise de référence et unité de temps",
          "Prix d’ouverture, de clôture, plus haut et plus bas",
          "Variations de prix, volume et limites des indicateurs de sentiment",
        ],
      },
      {
        title: "Suivre un portefeuille en FCFA",
        topics: [
          "Regrouper les positions détenues sur plusieurs comptes",
          "Enregistrer les achats, ventes, frais, apports et retraits",
          "Distinguer variation de la valeur du portefeuille et performance",
        ],
      },
    ],
    assessment:
      "Lire une fiche de marché et expliquer la variation d’un portefeuille fictif après un apport.",
  },
  {
    title: "Investir, trader et gérer son exposition",
    premium: true,
    lessons: [
      {
        title: "Choisir une approche selon son objectif",
        topics: [
          "Horizon de placement, objectif et capacité à supporter une perte",
          "Investissement de long terme et trading de court terme",
          "Achat au comptant, effet de levier et risque de liquidation",
        ],
      },
      {
        title: "Comprendre l’investissement périodique (DCA)",
        topics: [
          "Acheter un montant fixe à intervalles réguliers",
          "Calculer la quantité accumulée et le prix moyen d’achat",
          "Comparer un achat unique et des achats périodiques sur plusieurs scénarios",
        ],
      },
      {
        title: "Mesurer les risques d’une position",
        topics: [
          "Volatilité, baisse depuis un sommet et perte en capital",
          "Taille de position, concentration et diversification",
          "Effet des frais et des écarts de prix sur le résultat net",
        ],
      },
    ],
    assessment:
      "Comparer deux approches à budget identique dans un scénario chiffré en FCFA.",
  },
  {
    title: "Comprendre la finance décentralisée et le staking",
    premium: true,
    lessons: [
      {
        title: "Échanger sur un protocole décentralisé",
        topics: [
          "Portefeuille, contrat intelligent et autorisations de dépense",
          "Pools de liquidité et tenue de marché automatisée (AMM)",
          "Frais réseau, impact sur le prix et écart à l’exécution",
        ],
      },
      {
        title: "Comprendre le prêt et l’emprunt en DeFi",
        topics: [
          "Dépôt, emprunt, garantie et taux d’intérêt",
          "Seuil de liquidation et rôle des oracles",
          "Risques liés au contrat, au protocole et aux actifs utilisés",
        ],
      },
      {
        title: "Comprendre le staking et ses récompenses",
        topics: [
          "Validation du réseau, mise en jeu et délégation",
          "Récompenses, délais de retrait et pénalités selon le protocole",
          "Distinguer les récompenses du staking des intérêts d’un prêt",
        ],
      },
    ],
    assessment:
      "Comparer un échange, un prêt et une opération de staking en identifiant le mécanisme et les risques de chacun.",
  },
  {
    title: "Comprendre les NFT et les droits associés",
    premium: true,
    lessons: [
      {
        title: "Identifier ce qu’un NFT représente",
        topics: [
          "Fongibilité et identification d’un jeton",
          "Jeton, métadonnées et fichier associé",
          "Détention du jeton, licence d’utilisation et droits d’auteur",
        ],
      },
      {
        title: "Examiner les usages et les revenus possibles",
        topics: [
          "Art, musique, jeux et droits d’accès",
          "Prix de vente, frais, produit net et redevances éventuelles",
          "Cas fictifs de la musique et de l’immobilier — qui doit verser quoi et à quelles conditions ?",
        ],
      },
      {
        title: "Évaluer une collection et sa place de marché",
        topics: [
          "Vérifier l’émetteur, le contrat et la collection",
          "Comparer le prix affiché, les ventes réalisées et les possibilités de revente",
          "Vérifier les frais, les conditions de vente et la disponibilité du fichier",
        ],
      },
    ],
    assessment:
      "Analyser une fiche de vente fictive et déterminer les droits accordés à l’acheteur à partir des conditions fournies.",
  },
  {
    title: "Vérifier le cadre applicable et mettre les acquis en pratique",
    premium: true,
    lessons: [
      {
        title: "Vérifier les règles selon le pays et l’opération",
        topics: [
          "Identifier la juridiction, le service et l’opération concernés",
          "Vérifier le statut du prestataire et les restrictions applicables",
          "Consulter les sources officielles et dater les informations",
        ],
      },
      {
        title: "Organiser le suivi fiscal et documentaire",
        topics: [
          "Tenir un registre des achats, ventes, échanges et frais",
          "Conserver les justificatifs et la contre-valeur en monnaie locale",
          "Identifier les opérations à examiner selon les règles fiscales applicables",
        ],
      },
      {
        title: "Étude de cas intégrée",
        topics: [
          "Comparer deux offres fictives d’achat en FCFA, dont une offre entre particuliers (P2P)",
          "Choisir un mode de garde et simuler un transfert",
          "Vérifier le résultat et consigner l’opération dans un registre",
        ],
      },
    ],
    assessment:
      "Cas pratique corrigé qui réunit la comparaison des coûts, le choix du mode de garde, la vérification du transfert et la traçabilité de l’opération.",
    finalAssessment: true,
  },
];

const coursePrice = "14 900 FCFA / 30 jours";

// Vidéos d'introduction des leçons du module 1.
// Une leçon sans vidéo s'affiche normalement, sans lecteur vide.
// Pour en ajouter une, décommentez ou copiez une ligne et adaptez les noms de fichiers.
const lessonVideos: Record<number, { video: string; sousTitres?: string; chapitres?: string }> = {
  // 1: {
  //   video: "/videos/lecon-1-introduction.mp4",
  //   sousTitres: "/videos/lecon-1-introduction.fr.vtt",
  //   chapitres: "/videos/lecon-1-introduction.chapitres.vtt",
  // },
};

const moduleOneSections = courseModules[0].lessons.flatMap((lesson, lessonIndex) =>
  lesson.topics.map((title, topicIndex) => ({
    id: `${lessonIndex + 1}.${topicIndex + 1}`,
    title,
  })),
);

const moduleOneContent: Record<string, { title: string; objective: string; body: ReactNode }> = {
  "1.1": {
    title: "Qu’est-ce qu’un cryptoactif ?",
    objective: "Apprendre à distinguer ce que vous détenez, le réseau sur lequel les transactions sont enregistrées et le portefeuille utilisé pour recevoir ou envoyer vos cryptoactifs.",
    body: (
      <>
        <p>{"Un "}<strong>{"cryptoactif"}</strong>{" est une unité numérique dont la détention et les transferts peuvent être suivis sur un registre utilisant la cryptographie. Le mot couvre plusieurs types d’actifs. Certains servent au paiement des frais d’un réseau. D’autres donnent accès à un service, permettent de participer à des votes ou identifient un objet de collection."}</p>
      </>
    ),
  },
  "1.2": {
    title: "Bitcoin et son actif natif",
    objective: "Apprendre à distinguer ce que vous détenez, le réseau sur lequel les transactions sont enregistrées et le portefeuille utilisé pour recevoir ou envoyer vos cryptoactifs.",
    body: (
      <>
        <p>{"Dans le cas de "}<strong>{"Bitcoin"}</strong>{", le réseau est l’ensemble des participants et des logiciels qui relaient et vérifient les opérations selon des règles communes. Le "}<strong>{"bitcoin"}</strong>{", abrégé "}<strong>{"BTC"}</strong>{", est l’actif natif de ce réseau. Le livre blanc de Satoshi Nakamoto a été diffusé en octobre 2008. Le premier bloc du réseau a été créé en janvier 2009. "}<a className="font-medium text-[#163A6B] underline break-words" href="https://bitcoin.org/en/bitcoin-paper" target="_blank" rel="noopener noreferrer">{"Livre blanc de Bitcoin"}</a>{" · "}<a className="font-medium text-[#163A6B] underline break-words" href="https://curriculum.myfirstbitcoin.org/programs/bitcoin-diploma/en/student-guide/module/2/" target="_blank" rel="noopener noreferrer">{"Chronologie de Bitcoin"}</a></p>
      </>
    ),
  },
  "1.3": {
    title: "Les jetons et leurs usages",
    objective: "Apprendre à distinguer ce que vous détenez, le réseau sur lequel les transactions sont enregistrées et le portefeuille utilisé pour recevoir ou envoyer vos cryptoactifs.",
    body: (
      <>
        <p>{"Un "}<strong>{"jeton"}</strong>{" peut être créé sur un réseau existant. Par exemple, sur Ethereum, l’ether (ETH) est l’actif natif. Un projet peut y émettre un jeton avec ses propres règles. Un jeton utilitaire peut donner accès à un service. Un jeton de gouvernance peut conférer un droit de vote selon les règles du projet. Un NFT est un jeton identifiable individuellement. Pour savoir ce que son détenteur peut faire avec l’œuvre associée, il faut examiner la licence ou les conditions du projet. "}<a className="font-medium text-[#163A6B] underline break-words" href="https://ethereum.org/developers/docs/standards/tokens/" target="_blank" rel="noopener noreferrer">{"Documentation Ethereum sur les jetons"}</a></p>
      </>
    ),
  },
  "1.4": {
    title: "Le rôle du portefeuille",
    objective: "Apprendre à distinguer ce que vous détenez, le réseau sur lequel les transactions sont enregistrées et le portefeuille utilisé pour recevoir ou envoyer vos cryptoactifs.",
    body: (
      <>
        <p>{"Un "}<strong>{"portefeuille"}</strong>{" vous aide à consulter vos avoirs, à recevoir des fonds et, en autogarde, à signer des transactions à l’aide des clés qu’il gère. Si vous consultez un solde sur une plateforme qui assure la garde, celle-ci contrôle les clés utilisées pour les transferts sur le réseau. Le module 3 reprendra cette distinction en détail. "}<a className="font-medium text-[#163A6B] underline break-words" href="https://developer.bitcoin.org/devguide/wallets.html" target="_blank" rel="noopener noreferrer">{"Documentation sur les portefeuilles Bitcoin"}</a></p>
        <p className="rounded-xl border-l-4 border-[#163A6B] bg-blue-50 p-4"><strong>{"À vous de vérifier."}</strong>{" Une application affiche « Solde BTC ». Le symbole identifie l’actif. Pour comprendre comment vous pourriez le transférer, relevez aussi le réseau proposé pour un retrait et identifiez qui contrôle les clés."}</p>
      </>
    ),
  },
  "2.1": {
    title: "Les trois fonctions de la monnaie",
    objective: "Reconnaître les trois fonctions monétaires dans une situation de paiement.",
    body: (
      <>
        <div className="overflow-x-auto rounded-xl border border-slate-200"><table className="w-full text-sm"><thead className="bg-blue-50"><tr><th scope="col" className="px-3 py-2 text-left">{"Fonction"}</th><th scope="col" className="px-3 py-2 text-left">{"Question à se poser"}</th><th scope="col" className="px-3 py-2 text-left">{"Exemple"}</th></tr></thead><tbody><tr className="border-t border-slate-200"><td className="px-3 py-2 align-top">{"Unité de compte"}</td><td className="px-3 py-2 align-top">{"Dans quelle unité le prix est-il fixé ?"}</td><td className="px-3 py-2 align-top">{"Une facture est libellée à 25 000 FCFA."}</td></tr><tr className="border-t border-slate-200"><td className="px-3 py-2 align-top">{"Moyen de paiement"}</td><td className="px-3 py-2 align-top">{"Quel actif sert à régler la facture ?"}</td><td className="px-3 py-2 align-top">{"Le client envoie la quantité de BTC convenue."}</td></tr><tr className="border-t border-slate-200"><td className="px-3 py-2 align-top">{"Réserve de valeur"}</td><td className="px-3 py-2 align-top">{"Quel pouvoir d’achat la somme conservée aura-t-elle plus tard ?"}</td><td className="px-3 py-2 align-top">{"Le vendeur conserve les BTC et leur contre-valeur varie avec le cours."}</td></tr></tbody></table></div>
      </>
    ),
  },
  "2.2": {
    title: "Une facture en FCFA réglée en BTC",
    objective: "Reconnaître les trois fonctions monétaires dans une situation de paiement.",
    body: (
      <>
        <p>{"Supposons que le vendeur facture "}<strong>{"25 000 FCFA"}</strong>{" et reçoit une fraction de bitcoin qui vaut précisément cette somme au moment du paiement. Si le cours du BTC en FCFA baisse ensuite de "}<strong>{"10 %"}</strong>{", la quantité de BTC détenue reste la même et sa contre-valeur passe à "}<strong>{"22 500 FCFA"}</strong>{", hors frais. Le vendeur a été payé, puis il a été exposé à la variation du cours en conservant les BTC reçus."}</p>
      </>
    ),
  },
  "2.3": {
    title: "Les satoshis et la divisibilité du bitcoin",
    objective: "Reconnaître les trois fonctions monétaires dans une situation de paiement.",
    body: (
      <>
        <p>{"Un bitcoin se divise en "}<strong>{"100 millions de satoshis"}</strong>{". Par exemple, "}<strong>{"0,0025 BTC = 250 000 satoshis"}</strong>{". Pour convertir une fraction de BTC en FCFA, multipliez-la par le cours d’un BTC exprimé en FCFA au moment retenu. "}<a className="font-medium text-[#163A6B] underline break-words" href="https://developer.bitcoin.org/reference/transactions.html" target="_blank" rel="noopener noreferrer">{"Référence Bitcoin sur les unités de transaction"}</a></p>
        <p className="rounded-xl border-l-4 border-[#163A6B] bg-blue-50 p-4"><strong>{"À vous de vérifier."}</strong>{" Si le prestataire préfère recevoir exactement 25 000 FCFA de contre-valeur, l’heure du cours retenu et la personne qui paie les frais font partie des conditions à clarifier."}</p>
      </>
    ),
  },
  "3.1": {
    title: "Prix unitaire et capitalisation",
    objective: "Utiliser trois mesures de marché pour répondre à trois questions différentes.",
    body: (
      <>
        <p>{"Le "}<strong>{"prix unitaire"}</strong>{" indique la valeur de marché attribuée à une unité. La "}<strong>{"capitalisation"}</strong>{" mesure la valeur de marché estimée de l’ensemble des unités en circulation. On la calcule en multipliant le prix de référence par l’offre en circulation du même actif. Les agrégateurs peuvent utiliser plusieurs marchés pour établir ce prix. "}<a className="font-medium text-[#163A6B] underline break-words" href="https://www.coingecko.com/en/methodology" target="_blank" rel="noopener noreferrer">{"Méthodologie CoinGecko"}</a></p>
        <div className="overflow-x-auto rounded-xl border border-slate-200"><table className="w-full text-sm"><thead className="bg-blue-50"><tr><th scope="col" className="px-3 py-2 text-left">{"Actif fictif"}</th><th scope="col" className="px-3 py-2 text-left">{"Prix unitaire"}</th><th scope="col" className="px-3 py-2 text-left">{"Offre en circulation"}</th><th scope="col" className="px-3 py-2 text-left">{"Capitalisation"}</th></tr></thead><tbody><tr className="border-t border-slate-200"><td className="px-3 py-2 align-top">{"Jeton A"}</td><td className="px-3 py-2 align-top">{"100 FCFA"}</td><td className="px-3 py-2 align-top">{"100 millions"}</td><td className="px-3 py-2 align-top">{"10 milliards FCFA"}</td></tr><tr className="border-t border-slate-200"><td className="px-3 py-2 align-top">{"Jeton B"}</td><td className="px-3 py-2 align-top">{"1 000 FCFA"}</td><td className="px-3 py-2 align-top">{"1 million"}</td><td className="px-3 py-2 align-top">{"1 milliard FCFA"}</td></tr></tbody></table></div>
        <p>{"Le prix unitaire de A est dix fois plus faible que celui de B. Sa capitalisation est pourtant dix fois plus élevée. La comparaison indique la taille relative mesurée à cet instant. Pour comprendre le potentiel du projet, il faut examiner son usage, la demande et l’évolution possible de l’offre."}</p>
      </>
    ),
  },
  "3.2": {
    title: "Liquidité et prix d’exécution",
    objective: "Utiliser trois mesures de marché pour répondre à trois questions différentes.",
    body: (
      <>
        <p>{"La "}<strong>{"liquidité"}</strong>{" désigne la facilité avec laquelle vous pouvez acheter ou vendre une quantité donnée sans déplacer fortement le prix. Supposons que vous vendiez 10 000 unités. Vous trouvez des acheteurs pour 2 000 unités à 100 FCFA et pour les 8 000 suivantes à 90 FCFA. Vous recevez "}<strong>{"920 000 FCFA avant frais"}</strong>{", soit "}<strong>{"92 FCFA par unité en moyenne"}</strong>{". Le cours de 100 FCFA correspond au meilleur prix disponible dans ce scénario, avec une quantité limitée à ce niveau."}</p>
      </>
    ),
  },
  "3.3": {
    title: "Évaluation du projet et évolution de l’offre",
    objective: "Utiliser trois mesures de marché pour répondre à trois questions différentes.",
    body: (
      <>
        <p>{"Pour étudier le projet, relevez le problème qu’il vise, le rôle du jeton et ce que l’équipe a déjà livré. Le livre blanc et la feuille de route servent à repérer les engagements. Cherchez ensuite des preuves observables, comme un produit accessible ou des données d’usage dont vous comprenez la mesure. Vérifiez aussi qui détient les jetons et quand les unités bloquées pourront entrer en circulation. Si 10 millions d’unités rejoignent une offre en circulation de 20 millions, celle-ci augmente de "}<strong>{"50 %"}</strong>{". L’effet sur le prix dépend notamment de la demande et de la quantité effectivement mise en vente."}</p>
      </>
    ),
  },
  "4.1": {
    title: "La parité et les mécanismes de stabilisation",
    objective: "Expliquer pourquoi un stablecoin qui vise 1 dollar peut varier en dollars et en FCFA.",
    body: (
      <>
        <p>{"Un "}<strong>{"stablecoin"}</strong>{" est un cryptoactif conçu pour suivre une valeur de référence, par exemple le dollar américain. La "}<strong>{"parité"}</strong>{" est la valeur visée. Le prix réellement négocié peut s’en écarter. Selon le modèle, la stabilisation peut s’appuyer sur des réserves financières, sur des garanties en cryptoactifs ou sur des mécanismes qui ajustent l’offre. Lorsqu’un mécanisme de rachat existe, les conditions d’accès, les délais et les coûts influencent son utilité. "}<a className="font-medium text-[#163A6B] underline break-words" href="https://www.bis.org/publ/arpdf/ar2026e.pdf" target="_blank" rel="noopener noreferrer">{"Banque des règlements internationaux, rapport économique annuel 2026"}</a></p>
      </>
    ),
  },
  "4.2": {
    title: "Risque de change et perte de parité",
    objective: "Expliquer pourquoi un stablecoin qui vise 1 dollar peut varier en dollars et en FCFA.",
    body: (
      <>
        <div className="overflow-x-auto rounded-xl border border-slate-200"><table className="w-full text-sm"><thead className="bg-blue-50"><tr><th scope="col" className="px-3 py-2 text-left">{"Situation fictive pour 100 jetons"}</th><th scope="col" className="px-3 py-2 text-left">{"Prix d’un jeton"}</th><th scope="col" className="px-3 py-2 text-left">{"Taux USD/FCFA"}</th><th scope="col" className="px-3 py-2 text-left">{"Contre-valeur hors frais"}</th></tr></thead><tbody><tr className="border-t border-slate-200"><td className="px-3 py-2 align-top">{"Situation de départ"}</td><td className="px-3 py-2 align-top">{"1,00 USD"}</td><td className="px-3 py-2 align-top">{"600 FCFA"}</td><td className="px-3 py-2 align-top">{"60 000 FCFA"}</td></tr><tr className="border-t border-slate-200"><td className="px-3 py-2 align-top">{"La parité tient et le dollar baisse"}</td><td className="px-3 py-2 align-top">{"1,00 USD"}</td><td className="px-3 py-2 align-top">{"570 FCFA"}</td><td className="px-3 py-2 align-top">{"57 000 FCFA"}</td></tr><tr className="border-t border-slate-200"><td className="px-3 py-2 align-top">{"Le jeton décroche et le dollar reste stable"}</td><td className="px-3 py-2 align-top">{"0,96 USD"}</td><td className="px-3 py-2 align-top">{"600 FCFA"}</td><td className="px-3 py-2 align-top">{"57 600 FCFA"}</td></tr></tbody></table></div>
        <p>{"Dans la deuxième ligne, la perte de contre-valeur vient du "}<strong>{"taux de change"}</strong>{". Dans la troisième, elle vient du "}<strong>{"décrochage du jeton"}</strong>{". Les deux mouvements peuvent se produire en même temps. Pour analyser un stablecoin, identifiez sa cible, le mécanisme qui cherche à la maintenir, les conditions d’un éventuel rachat et le marché sur lequel vous observez son prix."}</p>
      </>
    ),
  },
};

const quizExplanations = [
  "BTC est le symbole de l’actif natif du réseau Bitcoin.",
  "Les règles du projet précisent qui peut voter et sur quelles décisions.",
  "Le FCFA fixe le montant dû. Le BTC sert à le régler.",
  "0,0025 × 100 000 000 = 250 000.",
  "100 × 100 millions = 10 milliards FCFA.",
  "Le prix obtenu dépend des ordres disponibles et de la taille de la vente.",
  "Un service auquel on peut accéder et qu’on peut tester offre une preuve directe de son fonctionnement dans les conditions testées.",
  "100 × 1 × 570 = 57 000 FCFA. Le prix du jeton en dollars est resté à sa cible."
];

const readerButton =
  "rounded-xl bg-[#163A6B] px-4 py-2.5 font-semibold text-white hover:bg-[#0B1F3A] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-700";

const moduleOneQuestions = [
  {
    prompt: "Que désigne BTC ?",
    options: ["Le portefeuille", "L’actif natif de Bitcoin", "Un jeton émis sur Ethereum"],
    correct: 1,
  },
  {
    prompt: "Quel élément permet de déterminer si un jeton donne un droit de vote ?",
    options: [
      "Son prix unitaire",
      "Le nombre de plateformes qui le cotent",
      "Les règles de gouvernance du projet",
    ],
    correct: 2,
  },
  {
    prompt: "Une facture de 25 000 FCFA est payée en BTC. Quels sont l’unité de compte et le moyen de paiement ?",
    options: [
      "FCFA pour l’unité de compte, BTC pour le paiement",
      "BTC pour l’unité de compte, FCFA pour le paiement",
      "BTC pour l’unité de compte et le paiement",
    ],
    correct: 0,
  },
  {
    prompt: "Combien de satoshis représentent 0,0025 BTC ?",
    options: ["25 000 satoshis", "250 000 satoshis", "2 500 000 satoshis"],
    correct: 1,
  },
  {
    prompt: "Un jeton vaut 100 FCFA et 100 millions d’unités circulent. Quelle est sa capitalisation ?",
    options: ["100 millions FCFA", "1 milliard FCFA", "10 milliards FCFA"],
    correct: 2,
  },
  {
    prompt: "Une capitalisation élevée garantit que vous pourrez vendre une quantité importante au prix affiché.",
    options: ["Vrai", "Faux"],
    correct: 1,
  },
  {
    prompt: "Un projet annonce qu’un service est déjà fonctionnel. Quel élément permet le mieux de vérifier cette affirmation ?",
    options: [
      "Un lien vers le service et une démonstration reproductible",
      "Un objectif de prix publié par l’équipe",
      "Une hausse du nombre d’abonnés",
    ],
    correct: 0,
  },
  {
    prompt: "Vous détenez 100 stablecoins qui cotent toujours 1 USD. Le taux passe de 600 à 570 FCFA par dollar. Quels sont la nouvelle contre-valeur et le risque observé ?",
    options: [
      "57 000 FCFA et perte de parité",
      "60 000 FCFA et risque de change",
      "57 000 FCFA et risque de change",
    ],
    correct: 2,
  },
];

function ModuleOneQuiz() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const questionButtons = useRef<Array<HTMLButtonElement | null>>([]);
  const resultHeading = useRef<HTMLHeadingElement>(null);
  const answeredCount = Object.keys(answers).length;
  const total = moduleOneQuestions.length;

  useEffect(() => {
    if (submitted) {
      resultHeading.current?.focus();
    }
  }, [submitted]);

  function selectAnswer(questionIndex: number, answerIndex: number) {
    setAnswers((previous) => ({ ...previous, [questionIndex]: answerIndex }));
    setOpenQuestion(null);
    questionButtons.current[questionIndex]?.focus();
  }

  function restartQuiz() {
    setAnswers({});
    setSubmitted(false);
    setOpenQuestion(0);
    questionButtons.current[0]?.focus();
  }

  return (
    <div className="mt-5 space-y-5">
      <p className="text-slate-700">
        Choisissez une réponse par question. Vous pouvez la modifier avant de
        valider votre quiz.
      </p>
      <p aria-live="polite" className="font-semibold text-[#163A6B]">
        {answeredCount} / {total} questions répondues
      </p>

      <ol className="space-y-3">
        {moduleOneQuestions.map((question, index) => {
          const expanded = openQuestion === index;
          const selected = answers[index];
          return (
            <li key={question.prompt} className="rounded-2xl border border-slate-200 bg-white">
              <button
                type="button"
                ref={(node) => { questionButtons.current[index] = node; }}
                aria-expanded={expanded}
                aria-controls={`module-one-options-${index}`}
                onClick={() => setOpenQuestion(expanded ? null : index)}
                className="flex w-full justify-between gap-3 rounded-2xl p-4 text-left hover:bg-blue-50"
              >
                <span>
                  <span className="block font-semibold">{index + 1}. {question.prompt}</span>
                  {selected !== undefined && (
                    <span className="mt-1 block text-sm text-slate-700">
                      Réponse choisie — {question.options[selected]}
                    </span>
                  )}
                </span>
                <span aria-hidden="true">{expanded ? "−" : "+"}</span>
              </button>
              <ul id={`module-one-options-${index}`} hidden={!expanded} className="space-y-2 px-4 pb-4">
                {question.options.map((option, optionIndex) => (
                  <li key={option}>
                    <button
                      type="button"
                      disabled={submitted}
                      aria-pressed={selected === optionIndex}
                      onClick={() => selectAnswer(index, optionIndex)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-left hover:bg-blue-50 aria-pressed:border-blue-800 aria-pressed:bg-blue-100 disabled:cursor-default"
                    >
                      {option}
                    </button>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>

      {submitted ? (
        <section aria-labelledby="module-one-result" className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
          <h4 id="module-one-result" ref={resultHeading} tabIndex={-1} className="text-xl font-bold">
            Corrigé expliqué — {moduleOneQuestions.filter((question, index) => answers[index] === question.correct).length} / {total}
          </h4>
          <ol className="space-y-4">
            {moduleOneQuestions.map((question, index) => (
              <li key={question.prompt} className="border-t border-slate-200 pt-3">
                <p className="font-semibold">
                  Question {index + 1} — {answers[index] === question.correct ? "Correct" : "À revoir"}
                </p>
                <p>Bonne réponse — {question.options[question.correct]}</p>
                <p className="text-slate-700">{quizExplanations[index]}</p>
              </li>
            ))}
          </ol>
          <button type="button" className={readerButton} onClick={restartQuiz}>
            Refaire le quiz
          </button>
        </section>
      ) : (
        <button
          type="button"
          className={readerButton}
          disabled={answeredCount !== total}
          onClick={() => {
            if (answeredCount === total) {
              setOpenQuestion(null);
              setSubmitted(true);
            }
          }}
        >
          Valider et voir le corrigé
        </button>
      )}
    </div>
  );
}
