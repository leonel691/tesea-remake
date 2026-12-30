export type PoleContent = {
  slug: string;
  number: string;
  name: string;
  titre: string;
  description: string;
  intro: string;
  image: string;
  accent: string;
  services: { titre: string; description: string }[];
  approach: string[];
};

export const polesContent: PoleContent[] = [
  {
    slug: "pole1",
    number: "01",
    name: "Innovation",
    titre: "Innovation IT & Data",
    description:
      "Solutions informatiques, analyse de données, API & intégrations, intelligence artificielle.",
    intro:
      "Le pôle Innovation conçoit des systèmes data-driven : collecte, structuration, APIs et modèles d’IA au service des décisions métier.",
    image: "/illustrations/innovation.svg",
    accent: "var(--papo-green)",
    services: [
      {
        titre: "Analyse de données",
        description:
          "Tableaux de bord, indicateurs et pipelines pour transformer vos données en décisions actionnables.",
      },
      {
        titre: "API & intégrations",
        description:
          "Connectez vos outils internes, partenaires et services cloud dans une architecture cohérente.",
      },
      {
        titre: "Intelligence artificielle",
        description:
          "Automatisation, scoring, assistants métier et prototypes IA adaptés à votre contexte.",
      },
      {
        titre: "Innovation responsable",
        description:
          "Des solutions mesurables, maintenables et pensées pour durer, pas uniquement pour impressionner.",
      },
    ],
    approach: [
      "Cadrage du besoin et des sources de données",
      "Prototype rapide et validation métier",
      "Industrialisation, APIs et documentation",
      "Suivi des indicateurs et itérations",
    ],
  },
  {
    slug: "pole2",
    number: "02",
    name: "Talents",
    titre: "Talents & Placement",
    description:
      "Direction talents, matching de profils, réseau d’experts et formation.",
    intro:
      "Le pôle Talents identifie, évalue et place les profils techniques et métier dont vos équipes ont besoin, avec un suivi après intégration.",
    image: "/illustrations/talents.svg",
    accent: "var(--papo-orange)",
    services: [
      {
        titre: "Matching de profils",
        description:
          "Mise en relation précise entre vos besoins et des talents déjà évalués dans notre réseau.",
      },
      {
        titre: "Réseau d’experts",
        description:
          "Accès à des développeurs, data scientists, product owners et formateurs disponibles rapidement.",
      },
      {
        titre: "Recrutement & placement",
        description:
          "Accompagnement du brief jusqu’à l’intégration, avec des critères techniques et humains clairs.",
      },
      {
        titre: "Formation continue",
        description:
          "Montée en compétences ciblée pour vos équipes internes ou les talents que nous plaçons.",
      },
    ],
    approach: [
      "Brief du besoin et des compétences attendues",
      "Shortlist de profils évalués",
      "Entretiens, essais et décision",
      "Suivi d’intégration et ajustements",
    ],
  },
  {
    slug: "pole3",
    number: "03",
    name: "Incubation",
    titre: "Incubation & Accompagnement",
    description:
      "Accompagnement, idéation & cadrage, prototypage rapide, hébergement.",
    intro:
      "Le pôle Incubation accompagne les porteurs d’idées de la validation du problème jusqu’au MVP, avec un cadre méthodologique et un hébergement opérationnel.",
    image: "/illustrations/incubation.svg",
    accent: "var(--papo-palette-38bdf8)",
    services: [
      {
        titre: "Idéation & cadrage",
        description:
          "Clarifiez le problème, le marché, la proposition de valeur et le périmètre du premier produit.",
      },
      {
        titre: "Prototypage rapide",
        description:
          "Passez d’une idée à un prototype testable, pour apprendre avant d’investir trop loin.",
      },
      {
        titre: "Accompagnement startup",
        description:
          "Mentoring produit, technique et go-to-market pour structurer l’exécution semaine après semaine.",
      },
      {
        titre: "Hébergement",
        description:
          "Un environnement de travail, des outils et un réseau pour avancer sans friction.",
      },
    ],
    approach: [
      "Diagnostic de l’idée et du marché",
      "Roadmap MVP en étapes courtes",
      "Construction et tests utilisateurs",
      "Préparation au lancement et au scale",
    ],
  },
  {
    slug: "pole4",
    number: "04",
    name: "Solutions",
    titre: "Solutions logicielles & mobile",
    description:
      "Développement web & mobile, maintenance évolutive, orientation professionnelle.",
    intro:
      "Le pôle Solutions livre des produits digitaux de bout en bout : conception, développement, mise en production et maintenance évolutive.",
    image: "/illustrations/solutions.svg",
    accent: "var(--papo-orange)",
    services: [
      {
        titre: "Développement web",
        description:
          "Applications, plateformes et interfaces robustes, pensées pour l’usage réel et la performance.",
      },
      {
        titre: "Applications mobiles",
        description:
          "Expériences natives ou cross-platform, connectées à vos APIs et à vos process métier.",
      },
      {
        titre: "Maintenance évolutive",
        description:
          "Corrections, évolutions, supervision et amélioration continue après la mise en ligne.",
      },
      {
        titre: "Orientation produit",
        description:
          "Priorisation des fonctionnalités, UX et livraisons alignées sur vos objectifs business.",
      },
    ],
    approach: [
      "Cadrage fonctionnel et technique",
      "Design et architecture de solution",
      "Développement itératif et recette",
      "Mise en production et support",
    ],
  },
];

export function getPoleBySlug(slug: string) {
  return polesContent.find((pole) => pole.slug === slug);
}
