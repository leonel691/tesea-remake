
import type { LucideIcon } from "lucide-react";
import { Globe, Users, Cloud, Code2 } from "lucide-react";

type PoleCard = {
  id: string;
  href: string;
  titre: string;
  description: string;
  icon: LucideIcon;
  iconStyle: string;
  cardBg: string;
  titleColor: string;
  descColor: string;
  btnBg: string;
};

export const poles: PoleCard[] = [
  {
    id: "innovation",
    href: "/poles/pole1",
    titre: "Innovation & solution informatique",
    description:
      "Solutions informatiques responsables et innovantes : analyse, structuration de l’information et décision data-driven.",
    icon: Globe,
    iconStyle: "bg-[#070a14]/80 text-[#8AE856]",
    cardBg: "bg-gray-200",
    titleColor: "text-[#111827]",
    descColor: "text-[#6B7280]",
    btnBg: "bg-gray-200 text-[#111827] hover:bg-gray-200",
  },
  {
    id: "talent",
    href: "/poles/pole2",
    titre: "Direction Talent & placement",
    description:
      "Mise en relation, recrutement et placement de talents qualifiés selon les besoins techniques et métiers des entreprises.",
    icon: Users,
    iconStyle: "bg-[#070a14]/80 text-[#F28837]",
    cardBg: "bg-[#8AE856]",
    titleColor: "text-[#111827]",
    descColor: "text-[#1F2937]/85",
    btnBg: "bg-[#8AE856] text-[#111827] hover:brightness-95",
  },
  {
    id: "incubateur",
    href: "/poles/pole3",
    titre: "Incubateur de projets",
    description:
      "Accompagnement des idées vers des projets viables : cadrage, prototypage, validation marché et lancement.",
    icon: Cloud,
    iconStyle: "bg-sky-400/15 text-sky-400",
    cardBg: "bg-[#101C2C] border border-white/10",
    titleColor: "text-white",
    descColor: "text-gray-300",
    btnBg: "bg-[#101C2C] text-white border border-white/10 hover:bg-[#1a2c44]",
  },
  {
    id: "soln",
    href: "/poles/pole4",
    titre: "Direct-Développement (Soln)",
    description:
      "Conception et livraison directe de solutions digitales : développement web/mobile, intégration et maintenance.",
    icon: Code2,
    iconStyle: "bg-[#070a14]/80 text-white",
    cardBg: "bg-[#F28837]",
    titleColor: "text-white",
    descColor: "text-white/90",
    btnBg: "bg-[#F28837] text-white hover:brightness-95",
  },
];
