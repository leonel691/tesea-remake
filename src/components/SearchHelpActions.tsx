import {
  Briefcase,
  GraduationCap,
  MessageCircle,
  Rocket,
  Users,
} from "lucide-react";

const actions = [
  { label: "Demander un stage", icon: Briefcase },
  { label: "Lancer un projet", icon: Rocket },
  { label: "Formation", icon: GraduationCap },
  { label: "Demander un talent", icon: Users },
  { label: "Parler à un expert", icon: MessageCircle },
];

export default function SearchHelpActions() {
  return (
    <ul className="w-full space-y-2">
      {actions.map(({ label, icon: Icon }) => (
        <li
          key={label}
          className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white"
        >
          <Icon
            aria-hidden="true"
            className="h-5 w-5 shrink-0 text-[#F28837]"
          />
          <span>{label}</span>
        </li>
      ))}
    </ul>
  );
}
