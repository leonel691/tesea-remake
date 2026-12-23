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
    href: "/entreprise/qui-sommes-nous",
    image: "/illustrations/qui-sommes-nous.svg",
  },
  {
    id: "notre-effectif",
    titre: "Notre Effectif",
    description: "Organigramme et équipe dirigeante.",
    href: "/entreprise/notre-effectif",
    image: "/illustrations/notre-effectif.svg",
  },
  {
    id: "partenariats",
    titre: "Partenariats",
    description: "Collaboration durable avec nos partenaires.",
    href: "/entreprise/partenariats",
    image: "/illustrations/partenariats.svg",
  },
  {
    id: "vision",
    titre: "Vision",
    description: "Innovation responsable au service des organisations.",
    href: "/entreprise/vision",
    image: "/illustrations/vision.svg",
  },
  {
    id: "les-incubes",
    titre: "Les incubés",
    description: "Découvrez les talents et compétences formés.",
    href: "/entreprise/les-incubes",
    image: "/illustrations/les-incubes.svg",
  },
  {
    id: "nos-realisations",
    titre: "Nos Réalisations",
    description: "Découvrez les projets concrets livrés.",
    href: "/entreprise/nos-realisations",
    image: "/illustrations/nos-realisations.svg",
  },
  {
    id: "actualites-blog",
    titre: "Actualités & Blog",
    description: "Dernières annonces et articles.",
    href: "/entreprise/actualites-blog",
    image: "/illustrations/actualites-blog.svg",
  },
];

export const polesPages: MenuPage[] = [
  {
    id: "pole-01",
    titre: "Pôle 01 • Innovation",
    description:
      "Solutions informatiques, analyse de données, API & intégrations, IA.",
    href: "/poles/innovation",
    image: "/illustrations/innovation.svg",
  },
  {
    id: "pole-02",
    titre: "Pôle 02 • Talents",
    description:
      "Direction talents, matching profils, réseau d'experts, formation.",
    href: "/poles/talents",
    image: "/illustrations/talents.svg",
  },
  {
    id: "pole-03",
    titre: "Pôle 03 • Incubation",
    description:
      "Accompagnement, idéation & cadrage, prototypage rapide, hébergement.",
    href: "/poles/incubation",
    image: "/illustrations/incubation.svg",
  },
  {
    id: "pole-04",
    titre: "Pôle 04 • Solutions",
    description:
      "Développement web & mobile, maintenance évolutive, orientation pro.",
    href: "/poles/solutions",
    image: "/illustrations/solutions.svg",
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
