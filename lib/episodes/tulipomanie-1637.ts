// Épisode 1 — La Tulipomanie de 1637 : anatomie d'une bulle spéculative
// Données de la page : chapitres (horodatages en secondes), transcription et références.

export type Chapter = {
  number: number;
  title: string;
  start: number; // secondes
  paragraphs: string[];
};

export type Episode = {
  slug: string;
  series: string;
  number: number;
  title: string;
  subtitle: string;
  date: string;
  youtubeId: string;
  durationSeconds: number;
  thumbnail: string;
  author: string;
  description: string;
  chapters: Chapter[];
  references: string[];
};

export const tulipomanie1637: Episode = {
  slug: "tulipomanie-1637",
  series: "Les Grandes Crises Financières",
  number: 1,
  title: "La Tulipomanie de 1637",
  subtitle: "Anatomie d'une bulle spéculative",
  date: "2026-12-15",
  // Identifiant YouTube : https://youtu.be/bVjTK3tMmsE
  youtubeId: "bVjTK3tMmsE",
  durationSeconds: 929,
  thumbnail: "/episodes/tulipomanie-1637/couverture.jpg",
  author: "Ing. Merlin Kengmo Yonta",
  description:
    "Comment une simple fleur a-t-elle pu devenir un instrument de spéculation ? Analyse de la Tulipomanie sous l'angle de l'ingénierie financière et de la gestion des risques : contrats à livraison future, risques de marché, de liquidité et de contrepartie, signaux d'alerte, stress test de trésorerie et parallèles avec les marchés modernes.",
  chapters: [
  {
    "number": 1,
    "title": "Introduction",
    "start": 0,
    "paragraphs": [
      "Imaginez un monde dans lequel une simple fleur peut valoir autant qu'une maison. Un monde où l'on achète, non pas pour posséder, mais dans l'espoir de revendre toujours plus cher. Nous sommes au XVIIᵉ siècle, dans les Provinces-Unies, au cœur de l'une des économies les plus prospères d'Europe. Une fleur, la tulipe, devient progressivement l'objet d'une spéculation extraordinaire.",
      "Les prix s'envolent. Les promesses de richesse se multiplient. La confiance semble inébranlable. Puis, en février 1637, tout bascule. Les acheteurs se raréfient, les prix s'effondrent, et les engagements financiers deviennent une source de conflits. Comment expliquer un tel emballement spéculatif ? Quels risques les participants ont-ils sous-estimés ? Et quelles leçons pouvons-nous en tirer aujourd'hui ?",
      "QuantMerlin Analytics vous présente... Les Grandes Crises Financières. Épisode premier : La Tulipomanie de 1637, anatomie d'une bulle spéculative."
    ]
  },
  {
    "number": 2,
    "title": "Le contexte historique",
    "start": 63,
    "paragraphs": [
      "Derrière cette histoire se cachent des mécanismes financiers toujours d'actualité : la spéculation, la formation des anticipations, le risque de contrepartie, la concentration des expositions… et l'assèchement de la liquidité. Remontons le temps. Au début du XVIIᵉ siècle, les Provinces-Unies connaissent une prospérité exceptionnelle. C'est le Siècle d'or néerlandais. Le commerce maritime s'étend sur toutes les mers.",
      "Les institutions financières se développent. Les richesses s'accumulent. En 1602, la création de la Compagnie néerlandaise des Indes orientales donne un nouvel élan aux marchés de capitaux. Dans cet environnement favorable, un bien nouveau attire l'attention des élites : la tulipe. Introduite en Europe occidentale au XVIᵉ siècle, notamment depuis l'Empire ottoman, elle devient peu à peu un symbole de prestige, de distinction sociale et de richesse.",
      "Certaines variétés fascinent par leurs stries et leurs contrastes de couleurs. On découvrira bien plus tard que ces motifs étaient dus à un virus. Rareté biologique d'un côté, demande croissante de l'autre : les prix commencent à monter."
    ]
  },
  {
    "number": 3,
    "title": "De la fleur de prestige à l'actif spéculatif",
    "start": 136,
    "paragraphs": [
      "L'une de ces variétés est devenue légendaire : la Semper Augustus. Des pétales blancs traversés de flammes rouges. Sa rareté et son prestige alimentaient des valorisations extraordinaires. Au départ, on recherche les tulipes pour leur beauté, leur rareté, leur valeur ornementale. Puis, progressivement, une partie des acheteurs s'intéresse davantage à leur potentiel de revente qu'à leur possession.",
      "La motivation change de nature. On n'achète plus une tulipe pour la cultiver… mais parce qu'on anticipe qu'un autre acheteur acceptera de la payer plus cher. C'est l'un des mécanismes fondamentaux de la spéculation. La hausse des prix attire de nouveaux participants. Leur arrivée fait encore monter les prix. Et cette nouvelle hausse attire d'autres participants. C'est ce qu'on appelle une boucle de rétroaction positive.",
      "Elle peut conduire à une déconnexion progressive entre le prix de marché d'un actif et sa valeur économique fondamentale… même si cette valeur reste difficile à déterminer avec précision."
    ]
  },
  {
    "number": 4,
    "title": "Les contrats à livraison future",
    "start": 202,
    "paragraphs": [
      "Mais la tulipe pose un problème pratique : elle obéit aux saisons. Les bulbes ne peuvent pas être sortis de terre et livrés à n'importe quel moment de l'année. Pour contourner cette contrainte, les participants concluent des accords de livraison future. Le principe est simple. Le vendeur s'engage à livrer un bulbe à une date ultérieure. L'acheteur s'engage à payer un prix fixé à l'avance.",
      "Livraison et paiement interviennent à l'échéance. Ces accords ressemblent aux contrats à terme de gré à gré d'aujourd'hui, les forwards. Avec une différence majeure : pas de chambre de compensation, pas de garanties financières standardisées, pas de véritable gestion du risque de contrepartie. Prenons un exemple fictif. Un négociant s'engage à acheter un bulbe à 100 florins, livrable dans quelques mois.",
      "Avant la livraison, il trouve un autre acheteur prêt à s'engager à 160 florins. Sur le papier, son bénéfice est de 160 moins 100… soit 60 florins. Un gain de 60 %. Mais ce gain dépend de l'exécution des deux contrats. Le négociant affiche un bénéfice… sans avoir encaissé le moindre florin. Voici une distinction fondamentale en finance : un gain contractuel n'est pas forcément un gain réalisé.",
      "Et un gain réalisé n'est pas toujours de la trésorerie disponible."
    ]
  },
  {
    "number": 5,
    "title": "L'effondrement de février 1637",
    "start": 285,
    "paragraphs": [
      "Début février 1637. Le marché se retourne brutalement. Les ventes ne trouvent plus assez d'acheteurs aux prix attendus. La confiance se détériore. Certains participants commencent à remettre en cause leurs engagements. La dynamique qui alimentait la hausse s'inverse. Ceux qui anticipaient des bénéfices importants font face à des pertes potentielles. Certains cherchent à renégocier leurs contrats.",
      "D'autres refusent de les honorer. Les litiges se multiplient entre vendeurs et acheteurs. Que valent encore ces engagements ? Peut-on en exiger l'exécution ? Le problème n'est plus seulement la baisse des prix. C'est désormais un problème de liquidité, de confiance… et de capacité à honorer ses obligations."
    ]
  },
  {
    "number": 6,
    "title": "Anatomie des risques",
    "start": 334,
    "paragraphs": [
      "La Tulipomanie révèle plusieurs catégories de risques qui sont aujourd'hui au cœur de la gestion des risques financiers. Premier risque : le risque de marché. C'est la possibilité de perdre de l'argent quand les prix évoluent défavorablement. Un participant engagé à payer 100 florins un bulbe qui n'en vaut plus que 30 subit une perte potentielle de 70 florins. Soit 70 % du prix convenu.",
      "Deuxième risque : le risque de liquidité de marché. C'est la difficulté à vendre rapidement sans faire chuter le prix. Un bulbe peut être estimé à 100 florins… mais si personne n'accepte de payer ce montant, cette valorisation ne garantit aucune revente. La valeur affichée et la valeur réalisable peuvent être très éloignées. Troisième risque : le risque de liquidité de financement.",
      "C'est l'incapacité à mobiliser assez de ressources pour payer à l'échéance. Un négociant peut détenir des contrats d'une grande valeur théorique… sans avoir la trésorerie pour régler ses fournisseurs. La richesse sur le papier ne garantit pas la capacité de paiement. Quatrième risque : le risque de contrepartie. Dans un contrat, chacun dépend de la capacité et de la volonté de l'autre à tenir parole.",
      "Si l'acheteur ne paie pas, le vendeur subit la perte. L'effondrement de 1637 a montré à quel point ces relations contractuelles étaient fragiles. Cinquième risque : le risque de concentration. Celui qui a placé une part excessive de son patrimoine dans les tulipes devient particulièrement vulnérable. Sans diversification, le moindre choc est amplifié. Sixième risque : le risque de règlement-livraison.",
      "Il survient quand les obligations d'une transaction ne s'exécutent pas comme prévu. Un vendeur peut livrer son bulbe… sans jamais être payé. Les infrastructures modernes réduisent ce risque grâce au principe de livraison contre paiement. Septième risque : le risque juridique. Les litiges posent la question de la force exécutoire des contrats et du règlement des différends. La solidité juridique d'un contrat fait partie intégrante de la maîtrise des risques.",
      "Enfin, le risque de contagion. Quand des participants sont liés par des engagements, la défaillance de l'un peut fragiliser les autres. Attention toutefois : contagion au sein du marché des tulipes ne veut pas dire crise systémique. Les recherches historiques modernes ne permettent pas d'affirmer que la Tulipomanie a provoqué un effondrement général de l'économie néerlandaise. Ces risques ne se manifestent pas isolément.",
      "Un choc de marché fait baisser les prix. La liquidité s'assèche. Les participants manquent de trésorerie. Certains ne paient plus. Et leurs contreparties sont touchées à leur tour. C'est pourquoi les professionnels privilégient une gestion intégrée des risques. Analyser séparément le marché, le crédit et la liquidité peut conduire à sous-estimer les pertes… lorsque ces risques se combinent."
    ]
  },
  {
    "number": 7,
    "title": "Les signaux d'alerte",
    "start": 511,
    "paragraphs": [
      "L'une des missions essentielles d'un gestionnaire de risques est de repérer les signes de fragilité avant que les pertes ne deviennent irréversibles. Dans un marché comme celui des tulipes, plusieurs signaux méritent l'attention. Une hausse rapide des prix peut trahir un emballement spéculatif. Des achats motivés par la seule revente révèlent une dépendance aux nouveaux acheteurs.",
      "La raréfaction des transactions et l'allongement des délais de revente signalent une liquidité qui se dégrade. Un écart croissant entre prix proposés et prix réellement exécutés montre la fragilité des valorisations. La multiplication des engagements futurs traduit une accumulation des expositions. Les retards de paiement révèlent des tensions de trésorerie. Et les renégociations et les litiges marquent une confiance qui se dégrade.",
      "Précisons-le : il s'agit d'une grille d'analyse rétrospective, et non de mesures relevées en 1637. Mais elle porte un enseignement majeur : la fragilité d'un marché se lit souvent dans sa liquidité… avant d'apparaître dans ses prix."
    ]
  },
  {
    "number": 8,
    "title": "Le test de résistance de trésorerie",
    "start": 576,
    "paragraphs": [
      "Passons à la pratique avec un exemple fictif. Un négociant dispose de 200 florins de trésorerie. Il s'est engagé à acheter des bulbes pour 500 florins. Et il prévoit de les revendre pour 800 florins. En situation normale, son bénéfice attendu est de 800 moins 500… soit 300 florins. Mais que se passe-t-il si le marché s'effondre avant l'échéance ? Sa trésorerie finale se calcule simplement : la trésorerie de départ, plus ce qu'il encaisse réellement, moins ce qu'il doit payer.",
      "Sans choc, il termine avec 500 florins. Si les prix baissent de 25 %, il n'encaisse plus que 600 florins. Il lui reste 300 florins. Avec une baisse de 50 %, il n'en reste plus que 100. Avec une baisse de 80 %, il encaisse 160 florins… et sa trésorerie tombe à moins 140. Il ne peut plus honorer ses engagements. Et si plus personne n'achète, le déficit atteint 300 florins. Où se situe le point de rupture ?",
      "Au moment où la trésorerie finale devient nulle. Le calcul donne un seuil de 62,5 %. Au-delà de cette baisse, le négociant ne peut plus payer l'intégralité de ce qu'il doit. C'est le principe du stress test, aujourd'hui utilisé par toutes les grandes institutions financières pour mesurer leur résistance aux scénarios défavorables."
    ]
  },
  {
    "number": 9,
    "title": "La finance comportementale",
    "start": 659,
    "paragraphs": [
      "La Tulipomanie s'éclaire aussi à la lumière de la finance comportementale. Le comportement moutonnier : acheter parce que les autres achètent. L'excès de confiance : surestimer sa capacité à anticiper le marché. La peur de manquer une opportunité, ce qu'on appelle aujourd'hui le FOMO. Le biais de confirmation : ignorer les informations défavorables. Le biais de récence : croire que les hausses récentes vont continuer.",
      "Et l'aversion aux pertes : refuser de reconnaître une perte. Ces mécanismes psychologiques amplifient les mouvements de marché. Ils nous rappellent que les décisions financières ne reposent pas seulement sur des calculs rationnels… mais aussi sur les émotions, les anticipations et les interactions sociales."
    ]
  },
  {
    "number": 10,
    "title": "Entre histoire et légende",
    "start": 708,
    "paragraphs": [
      "Longtemps, la Tulipomanie a été présentée comme une catastrophe qui aurait ruiné une grande partie de la population néerlandaise. Cette image doit beaucoup à l'écrivain écossais Charles Mackay, qui l'a popularisée au XIXᵉ siècle. Mais les recherches historiques modernes, notamment celles de l'historienne Anne Goldgar, dressent un tableau plus nuancé. La spéculation concernait des réseaux de participants relativement limités.",
      "Et ses conséquences économiques nationales ont sans doute été bien moindres que ne le racontent les récits populaires. Les conséquences les mieux documentées sont ailleurs : des différends contractuels, des relations commerciales abîmées, des réputations atteintes… et une confiance détériorée. Cette distinction est essentielle : il ne faut pas confondre la force pédagogique d'un événement historique avec l'ampleur réelle de ses conséquences économiques."
    ]
  },
  {
    "number": 11,
    "title": "Parallèles avec les marchés modernes",
    "start": 761,
    "paragraphs": [
      "Près de quatre siècles plus tard, les mécanismes de la Tulipomanie restent précieux pour analyser certains épisodes financiers. Le krach boursier de 1929 : spéculation, endettement et retournement des anticipations. La bulle Internet de l'an 2000 : des anticipations de croissance excessives et des valorisations très élevées. La crise des subprimes de 2008 : l'interconnexion des risques de crédit, de levier et de liquidité.",
      "Et les bulles sur les cryptoactifs : FOMO, volatilité, spéculation et fragilité de certains marchés. Ces événements diffèrent profondément par leur réglementation, leurs infrastructures et leurs canaux de transmission. Mais ils partagent souvent les mêmes ingrédients : des anticipations trop optimistes, des scénarios défavorables sous-estimés… et une confiance qui s'effondre très vite."
    ]
  },
  {
    "number": 12,
    "title": "Les sept enseignements",
    "start": 814,
    "paragraphs": [
      "De la Tulipomanie, retenons sept principes. Un : distinguer le prix de la valeur. Un prix qui monte ne signifie pas une valeur qui s'améliore. Deux : surveiller la liquidité. Pouvoir revendre un actif compte autant que sa valorisation. Trois : maîtriser ses engagements. Les obligations futures doivent rester compatibles avec les ressources disponibles. Quatre : diversifier ses expositions.",
      "La concentration amplifie la vulnérabilité aux chocs. Cinq : évaluer ses contreparties. Un contrat ne vaut que s'il peut être exécuté. Six : pratiquer des tests de résistance. Les scénarios extrêmes doivent être envisagés avant de se produire. Sept : analyser les risques ensemble. Leurs interactions peuvent décupler les pertes."
    ]
  },
  {
    "number": 13,
    "title": "Conclusion",
    "start": 863,
    "paragraphs": [
      "La Tulipomanie de 1637 n'est pas seulement l'histoire d'une fleur devenue trop chère. Elle montre comment les anticipations collectives, la spéculation et les engagements financiers peuvent rendre un marché fragile. Elle montre aussi qu'une perte de confiance peut transformer un risque de marché en risque de liquidité… puis en risque de contrepartie. Les instruments financiers évoluent.",
      "Les technologies progressent. Les réglementations se renforcent. Pourtant, certains mécanismes fondamentaux de formation et d'amplification des risques demeurent. La recherche de rendement ne doit jamais faire oublier l'essentiel : préserver son capital… et sa capacité à honorer ses engagements. Car l'objectif de la gestion des risques n'est pas de prédire la prochaine crise. C'est de se préparer à y résister.",
      "Vous retrouverez toutes les références de cet épisode sur le site QuantMerlin Analytics. Dans le prochain épisode : le système de John Law et la bulle du Mississippi. QuantMerlin Analytics. Anticiper le risque et préserver la richesse."
    ]
  }
],
  references: [
  "Goldgar, A. (2007). Tulipmania: Money, Honor, and Knowledge in the Dutch Golden Age. University of Chicago Press.",
  "Garber, P. M. (1989). Tulipmania. Journal of Political Economy, 97(3), 535–560.",
  "Garber, P. M. (2000). Famous First Bubbles: The Fundamentals of Early Manias. MIT Press.",
  "Mackay, C. (1841). Memoirs of Extraordinary Popular Delusions and the Madness of Crowds.",
  "Shiller, R. J. (2015). Irrational Exuberance (3e éd.). Princeton University Press.",
  "Brunnermeier, M. K. & Pedersen, L. H. (2009). Market Liquidity and Funding Liquidity. The Review of Financial Studies, 22(6), 2201–2238.",
  "Minsky, H. P. (1986). Stabilizing an Unstable Economy."
],
};
