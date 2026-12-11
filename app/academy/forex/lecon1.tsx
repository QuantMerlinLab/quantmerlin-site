"use client";

// Leçon 1 : en accès libre (aperçu)
import { Table, Box, H, Sub, ArchitectureForex, type Section } from "./ui";

export const LECON1: Section = {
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
  };
