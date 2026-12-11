// Leçons 2 à 4 : réservées aux inscrits.
// Module serveur : le texte n'est jamais compilé dans un fichier JavaScript public.
// Il n'est envoyé au navigateur que lorsque page.tsx affiche FullCourse (accès vérifié).
// « server-only » fait échouer le build si ce fichier est importé par erreur côté client.
import "server-only";
import { Table, Box, H, Sub, Formula, Convertisseur, ParitePlay, RisqueImportateur, ReglementT2, OtcVsCcp, ChaineDesRisques, SimCouverture, SimRendementInternational, SimLevier, type Section } from "./ui";

export const LECONS_2_4: Section[] = [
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
