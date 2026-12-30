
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
    iconStyle: "bg-[var(--papo-background)]/80 text-[var(--papo-green)]",
    cardBg: "bg-gray-200",
    titleColor: "text-[var(--papo-ink)]",
    descColor: "text-[var(--papo-palette-6b7280)]",
    btnBg: "bg-gray-200 text-[var(--papo-ink)] hover:bg-gray-200",
  },
  {
    id: "talent",
    href: "/poles/pole2",
    titre: "Direction Talent & placement",
    description:
      "Mise en relation, recrutement et placement de talents qualifiés selon les besoins techniques et métiers des entreprises.",
    icon: Users,
    iconStyle: "bg-[var(--papo-background)]/80 text-[var(--papo-orange)]",
    cardBg: "bg-[var(--papo-green)]",
    titleColor: "text-[var(--papo-ink)]",
    descColor: "text-[var(--papo-palette-1f2937)]/85",
    btnBg: "bg-[var(--papo-green)] text-[var(--papo-ink)] hover:brightness-95",
  },
  {
    id: "incubateur",
    href: "/poles/pole3",
    titre: "Incubateur de projets",
    description:
      "Accompagnement des idées vers des projets viables : cadrage, prototypage, validation marché et lancement.",
    icon: Cloud,
    iconStyle: "bg-sky-400/15 text-sky-400",
    cardBg: "bg-[var(--papo-surface-raised)] border border-white/10",
    titleColor: "text-white",
    descColor: "text-gray-300",
    btnBg: "bg-[var(--papo-surface-raised)] text-white border border-white/10 hover:bg-[var(--papo-palette-1a2c44)]",
  },
  {
    id: "soln",
    href: "/poles/pole4",
    titre: "Direct-Développement (Soln)",
    description:
      "Conception et livraison directe de solutions digitales : développement web/mobile, intégration et maintenance.",
    icon: Code2,
    iconStyle: "bg-[var(--papo-background)]/80 text-white",
    cardBg: "bg-[var(--papo-orange)]",
    titleColor: "text-white",
    descColor: "text-white/90",
    btnBg: "bg-[var(--papo-orange)] text-white hover:brightness-95",
  },
];
