export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: "Formations" | "Incubation" | "Tech & Innovation" | "Événements";
  readTime: string;
  author: string;
  image: string;
  featured?: boolean;
  tags: string[];
  content: {
    heading: string;
    paragraphs: string[];
  }[];
  authorBio?: string;
}

export const articles: Article[] = [
  {
    id: "1",
    slug: "ceremonie-officielle-remise-attestations-incubes-papo",
    title: "Cérémonie officielle de remise des attestations aux incubés de PAPO",
    excerpt:
      "Une étape marquante franchie avec succès : retour en images sur la cérémonie de remise des attestations aux porteurs de projets ayant complété leur parcours d'incubation au sein de notre programme.",
    category: "Formations",
    readTime: "3 min",
    author: "Équipe PAPO",
    image: "/images/blog/ceremonie-attestations.jpg",
    featured: true,
    tags: ["Incubation", "Entrepreneuriat", "Attestations"],
    content: [
      {
        heading: "Une étape importante dans le parcours d’incubation",
        paragraphs: [
          "La cérémonie officielle de remise des attestations marque l’aboutissement du parcours d’incubation des porteurs de projets concernés. C’est l’occasion de revenir sur le chemin parcouru et de mettre en lumière leur engagement.",
          "Cette reconnaissance souligne la fin d’une étape de leur parcours au sein du programme PAPO. Elle accompagne les incubés dans la valorisation du travail réalisé autour de leurs projets.",
        ],
      },
      {
        heading: "Poursuivre le développement des projets",
        paragraphs: [
          "La remise des attestations ouvre également une nouvelle phase : celle de la suite du parcours entrepreneurial. Les porteurs de projets peuvent s’appuyer sur l’expérience acquise pendant l’incubation pour continuer à faire évoluer leurs initiatives.",
          "PAPO félicite les incubés pour cette étape franchie et leur souhaite plein succès pour la suite.",
        ],
      },
    ],
  },
  {
    id: "2",
    slug: "lancement-bootcamps-2026-fullstack-ia",
    title: "Lancement des Bootcamps 2026 : Formez-vous aux métiers du Fullstack et de l'IA",
    excerpt:
      "PAPO ouvre les inscriptions pour sa nouvelle cohorte intensive de formation pratique aux technologies modernes du web et de l'intelligence artificielle.",
    category: "Formations",
    readTime: "4 min",
    author: "Service Admission",
    image: "/images/blog/bootcamps-2026.jpg",
    tags: ["Formation", "Fullstack", "Intelligence artificielle"],
    content: [
      {
        heading: "Une nouvelle cohorte dédiée aux métiers du numérique",
        paragraphs: [
          "PAPO ouvre les inscriptions à ses Bootcamps 2026, une nouvelle cohorte de formation intensive consacrée au développement Fullstack et à l’intelligence artificielle.",
          "Le programme met l’accent sur une approche pratique des technologies du web et de l’IA. Il s’adresse aux personnes qui souhaitent se former à ces domaines et développer des compétences directement liées à leur mise en œuvre.",
        ],
      },
      {
        heading: "Comment rejoindre les Bootcamps",
        paragraphs: [
          "Les personnes intéressées peuvent se renseigner auprès du Service Admission pour connaître les modalités d’inscription et les prochaines étapes.",
          "Les informations relatives au calendrier, aux prérequis et au déroulement de la cohorte sont à confirmer auprès de l’équipe avant toute publication définitive.",
        ],
      },
    ],
  },
  {
    id: "3",
    slug: "incubation-papo-5-nouvelles-startups-studio",
    title: "Incubation PAPO : 5 nouvelles startups intègrent notre studio de projets",
    excerpt:
      "Découvrez les 5 pépites sélectionnées pour la cohorte d'incubation PAPO, allant de la FinTech à l'AgriTech et la logistique connectée.",
    category: "Incubation",
    readTime: "3 min",
    author: "Équipe Direction PAPO",
    image: "/images/blog/incubation-startups.jpg",
    tags: ["Incubation", "Startups", "FinTech", "AgriTech"],
    content: [
      {
        heading: "Cinq projets rejoignent le studio",
        paragraphs: [
          "La nouvelle cohorte d’incubation de PAPO accueille cinq startups sélectionnées pour intégrer le studio de projets. Leurs initiatives couvrent plusieurs domaines, notamment la FinTech, l’AgriTech et la logistique connectée.",
          "Cette diversité rassemble des porteurs de projets aux ambitions différentes autour d’un même objectif : faire progresser leurs solutions et structurer leur démarche entrepreneuriale.",
        ],
      },
      {
        heading: "Un parcours pour faire avancer les idées",
        paragraphs: [
          "L’entrée en incubation constitue une étape de travail pour les équipes retenues. Le studio leur offre un cadre pour approfondir leurs projets et avancer dans leur développement.",
          "Les détails sur les startups de cette cohorte et leurs solutions pourront être présentés au fil de leur parcours.",
        ],
      },
    ],
  },
  {
    id: "4",
    slug: "architecture-cloud-securite-disponibilite",
    title: "Architecture Cloud & Sécurité : Comment PAPO garantit 99.9% de disponibilité",
    excerpt:
      "Retour d'expérience technique sur nos choix d'infrastructures résilientes, la conteneurisation et notre supervision proactive.",
    category: "Tech & Innovation",
    readTime: "5 min",
    author: "Ingénierie PAPO",
    image: "/images/blog/architecture-cloud.jpg",
    tags: ["Cloud", "Sécurité", "Disponibilité", "Ingénierie"],
    content: [
      {
        heading: "Penser la disponibilité dès la conception",
        paragraphs: [
          "Dans cet article, l’équipe d’ingénierie de PAPO partage son retour d’expérience sur les choix d’infrastructure et les pratiques qui contribuent à la résilience des services. L’objectif annoncé est de garantir une disponibilité de 99,9 %.",
          "La conteneurisation et la supervision proactive font partie des sujets abordés. Ces approches s’inscrivent dans une réflexion plus large sur la continuité de service et la capacité à repérer les incidents.",
        ],
      },
      {
        heading: "Sécurité et suivi des services",
        paragraphs: [
          "La disponibilité ne se limite pas à l’infrastructure : elle dépend aussi du suivi régulier des systèmes et de l’attention portée à leur sécurité.",
          "Ce retour d’expérience présente les axes retenus par PAPO. Les détails techniques et les indicateurs associés sont à compléter et à valider par l’équipe d’ingénierie avant publication.",
        ],
      },
    ],
  },
  {
    id: "5",
    slug: "hackathon-papo-innovation-day-48h",
    title: "Hackathon PAPO Innovation Day : Retour sur 48h de création intense",
    excerpt:
      "Plus de 60 développeurs, designers et porteurs d'idées se sont réunis le weekend dernier pour prototyper les solutions de demain.",
    category: "Événements",
    readTime: "3 min",
    author: "Pôle Communication",
    image: "/images/blog/hackathon-day.jpg",
    tags: ["Hackathon", "Innovation", "Prototypage", "Événement"],
    content: [
      {
        heading: "48 heures pour imaginer et prototyper",
        paragraphs: [
          "Plus de 60 développeurs, designers et porteurs d’idées se sont réunis lors du PAPO Innovation Day pour 48 heures de création. Pendant le hackathon, les participants ont travaillé à la réalisation de prototypes de solutions.",
          "L’événement a rassemblé des profils complémentaires autour d’un temps de conception et d’expérimentation. Cette collaboration a permis aux équipes de transformer des idées en premières propositions concrètes.",
        ],
      },
      {
        heading: "Un temps fort pour l’innovation",
        paragraphs: [
          "Le PAPO Innovation Day met l’accent sur le travail collectif et le passage de l’idée au prototype. Il offre aux participants un espace pour explorer des pistes de solution et confronter leurs approches.",
          "Les projets et les suites données aux prototypes pourront être présentés dans un prochain retour sur l’événement.",
        ],
      },
    ],
  },
];
