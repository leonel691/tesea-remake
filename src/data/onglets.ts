import type { LucideIcon } from "lucide-react";
import { Briefcase, Home, Info, Mail, Newspaper } from "lucide-react";

export type MenuPage = {
  id: string;
  titre: string;
  description: string;
  href: string;
  image: string;
};

type LinkTab = {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
};

type DropdownTab = {
  id: string;
  label: string;
  section: string;
  icon: LucideIcon;
  children: MenuPage[];
};

export type NavigationTab = LinkTab | DropdownTab;

export const entreprisePages: MenuPage[] = [
  {
    id: "qui-sommes-nous",
    titre: "Qui sommes-nous",
    description: "Une équipe produit et tech orientée Impact.",
    href: "/apropos/quisommesnous",
    image: "/images/herosections/quisommesnous.jpg",
  },
  {
    id: "notre-effectif",
    titre: "Notre Effectif",
    description: "Organigramme et équipe dirigeante.",
    href: "/apropos/notreeffectif",
    image: "/images/herosections/notreeffectif.jpg",
  },
  {
    id: "partenariats",
    titre: "Partenariats",
    description: "Collaboration durable avec nos partenaires.",
    href: "/apropos/quisommesnous#ecosystem",
    image: "/images/herosections/partenariat.jpg",
  },
  {
    id: "vision",
    titre: "Vision",
    description: "Innovation responsable au service des organisations.",
    href: "/apropos/quisommesnous#philosophie",
    image: "/images/herosections/vision.jpeg",
  },
  {
    id: "les-incubes",
    titre: "Les incubés",
    description: "Découvrez les talents et compétences formés.",
    href: "/apropos/lesincubes",
    image: "/images/herosections/incubé.jpg",
  },
  {
    id: "nos-realisations",
    titre: "Nos Réalisations",
    description: "Découvrez les projets concrets livrés.",
    href: "/apropos/nosrealisations",
    image: "/images/herosections/realisation.jpg",
  },
  {
    id: "actualites-blog",
    titre: "Actualités & Blog",
    description: "Dernières annonces et articles.",
    href: "/actualites",
    image: "/images/herosections/actualité.jpg",
  },
];

export const polesPages: MenuPage[] = [
  {
    id: "pole-01",
    titre: "Pôle 01 • Innovation",
    description:
      "Solutions informatiques, analyse de données, API & intégrations, IA.",
    href: "/poles/pole1",
    image: "/images/herosections/poles/innovation-pole1.jpg",
  },
  {
    id: "pole-02",
    titre: "Pôle 02 • Talents",
    description:
      "Direction talents, matching profils, réseau d'experts, formation.",
    href: "/poles/pole2",
    image: "/images/herosections/poles/talent-pole2.jpg",
  },
  {
    id: "pole-03",
    titre: "Pôle 03 • Incubation",
    description:
      "Accompagnement, idéation & cadrage, prototypage rapide, hébergement.",
    href: "/poles/pole3",
    image: "/images/herosections/poles/incubation-pole3.jpg",
  },
  {
    id: "pole-04",
    titre: "Pôle 04 • Solutions",
    description:
      "Développement web & mobile, maintenance évolutive, orientation pro.",
    href: "/poles/pole4",
    image: "/images/herosections/poles/solution-pole4.jpg",
  },
];

export const onglets: NavigationTab[] = [
  { id: "accueil", label: "Accueil", href: "/", icon: Home },
  {
    id: "apropos",
    label: "À propos",
    section: "À PROPOS",
    icon: Info,
    children: entreprisePages,
  },
  {
    id: "nos_poles",
    label: "Nos pôles",
    section: "PÔLES D'EXPERTISE",
    icon: Briefcase,
    children: polesPages,
  },
  { id: "actualité", label: "Actualité", href: "/actualites", icon: Newspaper },
  { id: "contact", label: "Contact", href: "/contact", icon: Mail },
];
