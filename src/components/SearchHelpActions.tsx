"use client";
import Link from "next/link";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import {
  Briefcase,
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Globe,
  GraduationCap,
  Handshake,
  LayoutDashboard,
  MessageCircle,
  Smartphone,
  ShoppingCart,
  Rocket,
  Share2,
  Upload,
  Users,
  X,
} from "lucide-react";

const actions = [
  { label: "Demander un stage", icon: Briefcase, prompt: "Présentez votre parcours et le stage que vous recherchez." },
  { label: "Lancer un projet", icon: Rocket, prompt: "Décrivez votre idée et l’accompagnement dont vous avez besoin." },
  { label: "Formation", icon: GraduationCap, prompt: "Précisez la formation qui vous intéresse et vos disponibilités." },
  { label: "Demander un talent", icon: Users, prompt: "Décrivez le profil ou les compétences que vous recherchez." },
  { label: "Parler à un expert", icon: MessageCircle, prompt: "Expliquez le sujet sur lequel vous souhaitez échanger." },
];

type HelpAction = (typeof actions)[number];
type InternshipType = "academic" | "professional";
type PaymentMethod = "MTN Mobile Money" | "Orange Money" | "";
type ProjectPackageId = "consultation" | "incubation";

const trainingPrograms = [
  "Bootcamp Fullstack Developer (React/Node)",
  "Masterclass Data & IA",
  "Formation DevOps & Cloud (AWS/Docker)",
  "Bootcamp UI/UX Designer",
];

const trainingLevels = [
  "Débutant complet",
  "J'ai quelques bases",
  "Développeur junior cherchant à se perfectionner",
];

const trainingDurations = [
  { duration: "1 mois", price: "75 000" },
  { duration: "3 mois", price: "200 000" },
  { duration: "6 mois", price: "350 000" },
];

const talentRoles = [
  "Développeur Frontend",
  "Développeur Backend",
  "Développeur Fullstack",
  "UI/UX Designer",
  "Data Scientist / Analyst",
  "Autre profil",
];

const expertDomains = [
  "Expertise Technique (Code, Architecture)",
  "Stratégie Business / Go-To-Market",
  "Conseil Juridique / Légal",
  "Croissance et Marketing",
  "Autre",
];

const expertAvailabilityOptions = [
  "Urgent (dans les 24h)",
  "Dans la semaine",
  "Dans le mois",
];

const projectSolutions = [
  { title: "Site Web Vitrine", description: "Présentez votre activité avec élégance", icon: Globe },
  { title: "E-Commerce", description: "Vendez vos produits en ligne", icon: ShoppingCart },
  { title: "Application Web", description: "Outil métier sur-mesure (SaaS)", icon: LayoutDashboard },
  { title: "Application Mobile", description: "iOS & Android natifs ou cross-platform", icon: Smartphone },
];

const projectBudgets = [
  { title: "< 500 000 FCFA", description: "Projet starter" },
  { title: "500k – 2M FCFA", description: "MVP complet" },
  { title: "2M – 5M FCFA", description: "Plateforme avancée" },
  { title: "5M FCFA +", description: "Entreprise / Scale" },
];

const projectTimelines = [
  { title: "Urgent", description: "< 4 semaines" },
  { title: "1 – 3 mois", description: "MVP itératif" },
  { title: "3 – 6 mois", description: "Livraison complète" },
  { title: "Flexible", description: "Pas de contrainte" },
];

const projectPackages: Record<ProjectPackageId, {
  id: ProjectPackageId;
  title: string;
  paymentTitle: string;
  description: string;
  price: string;
}> = {
  consultation: {
    id: "consultation",
    title: "Consultation & Cadrage",
    paymentTitle: "Consultation Initiale",
    description: "Session initiale d'étude et faisabilité",
    price: "1 000",
  },
  incubation: {
    id: "incubation",
    title: "Pack Incubation",
    paymentTitle: "Pack Incubation",
    description: "Accompagnement complet & incubation",
    price: "250 000",
  },
};

const internshipTypes: Array<{
  id: InternshipType;
  title: string;
  subtitle: string;
  description: string;
  benefit: string;
}> = [
  {
    id: "academic",
    title: "Stage Académique",
    subtitle: "VALIDATION DE MÉMOIRE ET SOUTENANCE",
    description: "Pour étudiants (BTS, Licence, Master, Ingénieur). Validation de mémoire, rapport de stage et soutenance avec encadrement garanti.",
    benefit: "Placement en structure garanti par PAPO",
  },
  {
    id: "professional",
    title: "Stage Professionnel",
    subtitle: "ACQUÉRIR UNE EXPÉRIENCE PRATIQUE EN VUE D'UN EMPLOI",
    description: "Pour diplômés, juniors ou reconversions. Immersion pratique en entreprise sur des projets réels et accélération de carrière.",
    benefit: "Projets concrets & mentorat technique",
  },
];

const academicDegreeOptions = [
  "BTS Informatique (Génie Logiciel / Réseaux & Sécurité)",
  "Licence Professionnelle / Bachelor Informatique",
  "Master 1 Informatique & Systèmes d'Information",
  "Master 2 / DESS Informatique & Ingénierie Logicielle",
  "Cycle Ingénieur Informatique / Télécoms",
  "Doctorat / PhD Informatique & IA",
];

const academicLevelOptions = [
  "Bac+1 / 1ère Année",
  "Bac+2 / BTS / DUT / DEUG",
  "Bac+3 / Licence / Bachelor",
  "Bac+4 / Master 1",
  "Bac+5 / Master 2 / DESS",
  "Cycle Ingénieur",
  "Doctorat / PhD",
];

const academicObjectiveOptions = [
  "Rédaction de mémoire & Soutenance publique",
  "Rapport de stage pour validation de diplôme",
  "Projet de Fin d'Études (PFE) & Soutenance",
  "Validation de crédits académiques / Semestre pratique",
  "Immersion pré-professionnelle & validation académique",
];

const inputClass =
  "mt-2 w-full rounded-xl border border-white/10 bg-white/4 px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[var(--papo-green)] focus:ring-1 focus:ring-[var(--papo-green)]";
const errorClass = "mt-1.5 text-xs text-red-400";

function DropdownField({
  id,
  label,
  value,
  options,
  placeholder,
  isOpen,
  onToggle,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  options: string[];
  placeholder: string;
  isOpen: boolean;
  onToggle: (id: string) => void;
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative mt-2">
      <button
        type="button"
        aria-label={label}
        aria-haspopup="true"
        aria-expanded={isOpen}
        onClick={() => onToggle(id)}
        className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--papo-green)] ${
          isOpen
            ? "border-[var(--papo-green)]/60 bg-[var(--papo-green)]/6"
            : "border-white/10 bg-white/4 hover:border-white/25"
        }`}
      >
        <span className={`min-w-0 flex-1 truncate ${value ? "text-white" : "text-gray-500"}`}>
          {value || placeholder}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-[var(--papo-green)] transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      {isOpen && (
        <div
          className="absolute inset-x-0 top-full z-30 mt-2 max-h-52 overflow-y-auto rounded-2xl border border-[var(--papo-green)]/20 bg-[var(--papo-surface-raised)] p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.55)]"
        >
          {options.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={value === option}
              onClick={() => {
                onChange(option);
                onToggle(id);
              }}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition ${
                value === option
                  ? "bg-[var(--papo-green)]/10 text-[var(--papo-green)]"
                  : "text-gray-200 hover:bg-white/6 hover:text-white"
              }`}
            >
              {option}
              {value === option && <Check aria-hidden="true" className="h-4 w-4" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Navigation({
  onBack,
  nextLabel = "Continuer",
}: {
  onBack: () => void;
  nextLabel?: string;
}) {
  return (
    <div className="mt-6 flex items-center justify-between gap-3">
      <button type="button" onClick={onBack} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm text-gray-200 transition hover:bg-white/5">
        <ChevronLeft className="h-4 w-4" /> Retour
      </button>
      <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-[var(--papo-orange)] px-5 py-3 text-sm font-semibold text-[var(--papo-background)] transition hover:bg-[var(--papo-orange-hover)]">
        {nextLabel} <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}

function paymentMethodClass(method: Exclude<PaymentMethod, "">, selected: boolean) {
  return [
    "rounded-xl border px-3 py-3 text-sm font-semibold transition",
    method === "MTN Mobile Money"
      ? "border-[var(--papo-palette-ffcc00)] bg-[var(--papo-palette-ffcc00)] text-[var(--papo-palette-171717)]"
      : "border-[var(--papo-palette-ff7900)] bg-black text-[var(--papo-palette-ff7900)]",
    selected
      ? "ring-2 ring-white/80 ring-offset-2 ring-offset-[var(--papo-surface)]"
      : "opacity-75 hover:opacity-100",
  ].join(" ");
}

export default function SearchHelpActions({
  initialAction,
  showActions = true,
  onActionSelect,
}: {
  initialAction?: "Lancer un projet" | "Parler à un expert" | "Formation" | "Demander un talent" | "Demander un stage";
  showActions?: boolean;
  onActionSelect?: () => void;
} = {}) {
  const [selectedAction, setSelectedAction] = useState<HelpAction | null>(
    initialAction
      ? actions.find((action) => action.label === initialAction) ?? null
      : null,
  );

  const [step, setStep] = useState(1);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [internshipType, setInternshipType] = useState<InternshipType>("professional");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [request, setRequest] = useState("");
  const [name, setName] = useState("");
  const [specialty, setSpecialty] = useState("Frontend — Vue.js / React / Next.js");
  const [experience, setExperience] = useState("Débutant / Reconversion");
  const [objectives, setObjectives] = useState("");
  const [institution, setInstitution] = useState("");
  const [degree, setDegree] = useState(academicDegreeOptions[0]);
  const [academicLevel, setAcademicLevel] = useState(academicLevelOptions[0]);
  const [academicObjective, setAcademicObjective] = useState(academicObjectiveOptions[0]);
  const [researchTopic, setResearchTopic] = useState("");
  const [city, setCity] = useState("");
  const [sector, setSector] = useState("");
  const [modality, setModality] = useState("Présentiel");
  const [duration, setDuration] = useState("2 mois");
  const [startDate, setStartDate] = useState("");
  const [residence, setResidence] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");
  const [photoName, setPhotoName] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("MTN Mobile Money");
  const [paymentPhone, setPaymentPhone] = useState("");
  const [paymentError, setPaymentError] = useState("");
  const [paymentStatus, setPaymentStatus] = useState<"idle" | "processing" | "awaiting_confirmation" | "success" | "error">("idle");
  const [applicationReference, setApplicationReference] = useState("");
  const [projectSolution, setProjectSolution] = useState("");
  const [projectBudget, setProjectBudget] = useState("");
  const [projectTimeline, setProjectTimeline] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [projectContactName, setProjectContactName] = useState("");
  const [projectContactEmail, setProjectContactEmail] = useState("");
  const [projectContactPhone, setProjectContactPhone] = useState("");
  const [projectPackageId, setProjectPackageId] = useState<ProjectPackageId>("consultation");
  const [trainingProgram, setTrainingProgram] = useState("");
  const [trainingLevel, setTrainingLevel] = useState("");
  const [trainingDuration, setTrainingDuration] = useState("");
  const [trainingContactName, setTrainingContactName] = useState("");
  const [trainingContactEmail, setTrainingContactEmail] = useState("");
  const [trainingContactPhone, setTrainingContactPhone] = useState("");
  const [talentRole, setTalentRole] = useState("");
  const [talentDescription, setTalentDescription] = useState("");
  const [talentContactName, setTalentContactName] = useState("");
  const [talentContactEmail, setTalentContactEmail] = useState("");
  const [talentContactPhone, setTalentContactPhone] = useState("");
  const [expertDomain, setExpertDomain] = useState("");
  const [expertAvailability, setExpertAvailability] = useState("");
  const [expertContactName, setExpertContactName] = useState("");
  const [expertContactEmail, setExpertContactEmail] = useState("");
  const [expertContactPhone, setExpertContactPhone] = useState("");
  const [shareNotice, setShareNotice] = useState("");
  
  const isInternship = selectedAction?.label === "Demander un stage";
  const isProject = selectedAction?.label === "Lancer un projet";
  const isTraining = selectedAction?.label === "Formation";
  const isTalent = selectedAction?.label === "Demander un talent";
  const isExpert = selectedAction?.label === "Parler à un expert";
  const totalSteps = isInternship ? 7 : isProject ? 5 : isTraining || isTalent || isExpert ? 4 : 3;
  const applicationFee = internshipType === "academic" ? "10 000" : "15 000";
  const selectedProjectPackage = projectPackages[projectPackageId];
  const trainingFee = trainingDurations.find((item) => item.duration === trainingDuration)?.price ?? "";

  const resetInternship = () => {
    setStep(1);
    setInternshipType("professional");
    setErrors({});
    setRequest("");
    setName("");
    setSpecialty("Frontend — Vue.js / React / Next.js");
    setExperience("Débutant / Reconversion");
    setObjectives("");
    setInstitution("");
    setDegree(academicDegreeOptions[0]);
    setAcademicLevel(academicLevelOptions[0]);
    setAcademicObjective(academicObjectiveOptions[0]);
    setResearchTopic("");
    setCity("");
    setSector("");
    setModality("Présentiel");
    setDuration("2 mois");
    setStartDate("");
    setResidence("");
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setGender("");
    setPhotoName("");
    setPaymentMethod("MTN Mobile Money");
    setPaymentPhone("");
    setPaymentError("");
    setPaymentStatus("idle");
    setApplicationReference("");
  };

  const resetProject = () => {
    setStep(1);
    setProjectSolution("");
    setProjectBudget("");
    setProjectTimeline("");
    setProjectDescription("");
    setProjectContactName("");
    setProjectContactEmail("");
    setProjectContactPhone("");
    setProjectPackageId("consultation");
    setPaymentMethod("MTN Mobile Money");
    setPaymentPhone("");
    setPaymentError("");
    setPaymentStatus("idle");
    setApplicationReference("");
    setErrors({});
  };

  const resetTraining = () => {
    setStep(1);
    setTrainingProgram("");
    setTrainingLevel("");
    setTrainingDuration("");
    setTrainingContactName("");
    setTrainingContactEmail("");
    setTrainingContactPhone("");
    setPaymentMethod("MTN Mobile Money");
    setPaymentPhone("");
    setPaymentError("");
    setPaymentStatus("idle");
    setApplicationReference("");
    setErrors({});
  };

  const resetTalent = () => {
    setStep(1);
    setTalentRole("");
    setTalentDescription("");
    setTalentContactName("");
    setTalentContactEmail("");
    setTalentContactPhone("");
    setPaymentMethod("MTN Mobile Money");
    setPaymentPhone("");
    setPaymentError("");
    setPaymentStatus("idle");
    setApplicationReference("");
    setErrors({});
  };

  const resetExpert = () => {
    setStep(1);
    setExpertDomain("");
    setExpertAvailability("");
    setExpertContactName("");
    setExpertContactEmail("");
    setExpertContactPhone("");
    setPaymentError("");
    setPaymentStatus("idle");
    setApplicationReference("");
    setErrors({});
  };

  const openModal = (action: HelpAction) => {
    setSelectedAction(action);
    setStep(1);
    setOpenDropdown(null);
    setShareNotice("");
    setErrors({});
    setPaymentStatus("idle");
    setRequest("");
    setName("");
    setEmail("");
    setPaymentError("");
    setPaymentPhone("");
    setPaymentMethod("MTN Mobile Money");
    setApplicationReference("");
    setInternshipType("professional");
    if (action.label === "Demander un stage") resetInternship();
    else if (action.label === "Lancer un projet") resetProject();
    else if (action.label === "Formation") resetTraining();
    else if (action.label === "Demander un talent") resetTalent();
    else if (action.label === "Parler à un expert") resetExpert();
    onActionSelect?.();
  };

  const closeModal = () => {
    setOpenDropdown(null);
    setShareNotice("");
    setSelectedAction(null);
  };

  useEffect(() => {
    if (!selectedAction) return;
    const previousOverflow = document.body.style.overflow;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedAction(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedAction]);

  useEffect(() => {
    if (!shareNotice) return;
    const timeout = window.setTimeout(() => setShareNotice(""), 2400);
    return () => window.clearTimeout(timeout);
  }, [shareNotice]);

  const copyPageUrl = async () => {
    try {
      if (!navigator.clipboard) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(window.location.href);
      setShareNotice("Lien de la page copié dans le presse-papiers.");
    } catch {
      setShareNotice("Impossible de copier le lien. Vérifiez les permissions du navigateur.");
    }
  };

  const goTo = (nextStep: number) => {
    setErrors({});
    setOpenDropdown(null);
    setStep(nextStep);
  };

  const toggleDropdown = (id: string) => {
    setOpenDropdown((current) => current === id ? null : id);
  };

  const validateStep = (fields: Record<string, string>): boolean => {
    const nextErrors: Record<string, string> = {};
    Object.entries(fields).forEach(([key, value]) => {
      if (!value.trim()) nextErrors[key] = "Ce champ est obligatoire.";
    });
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const submitProject = (event: FormEvent) => {
    event.preventDefault();
    const isValid = internshipType === "academic"
      ? validateStep({ institution, degree, academicLevel, academicObjective, researchTopic })
      : validateStep({ specialty, experience });
    if (isValid) goTo(3);
  };

  const submitProjectSolution = (event: FormEvent) => {
    event.preventDefault();
    if (!projectSolution) {
      setErrors({ projectSolution: "Sélectionnez un type de solution." });
      return;
    }
    goTo(2);
  };

  const submitProjectParameters = (event: FormEvent) => {
    event.preventDefault();
    if (validateStep({ projectBudget, projectTimeline })) goTo(3);
  };

  const submitProjectContact = (event: FormEvent) => {
    event.preventDefault();
    if (!validateStep({ projectContactName, projectContactEmail, projectContactPhone })) return;
    if (!/^6\d{8}$/.test(projectContactPhone.replace(/\s/g, ""))) {
      setErrors({ projectContactPhone: "Saisissez un numéro camerounais valide commençant par 6." });
      return;
    }
    goTo(4);
  };

  const handleProjectPayment = () => {
    setPaymentError("");
    if (!paymentPhone.trim()) {
      setPaymentError("Indiquez un numéro pour le paiement.");
      return;
    }
    if (!/^6\d{8}$/.test(paymentPhone.replace(/\s/g, ""))) {
      setPaymentError("Saisissez un numéro camerounais valide commençant par 6.");
      return;
    }
    setPaymentStatus("awaiting_confirmation");
  };

  const confirmProjectPayment = () => {
    setApplicationReference(`TSEA-PROJET-${String(Date.now()).slice(-8)}`);
    setPaymentStatus("success");
    goTo(5);
  };

  const refuseProjectPayment = () => {
    setPaymentError("Le paiement a été refusé ou annulé. Vérifiez votre solde et le numéro, puis réessayez.");
    setPaymentStatus("error");
  };

  const submitTrainingProgram = (event: FormEvent) => {
    event.preventDefault();
    if (validateStep({ trainingProgram, trainingDuration, trainingLevel })) goTo(2);
  };

  const submitTrainingContact = (event: FormEvent) => {
    event.preventDefault();
    if (!validateStep({ trainingContactName, trainingContactEmail, trainingContactPhone })) return;
    if (!/^6\d{8}$/.test(trainingContactPhone.replace(/\s/g, ""))) {
      setErrors({ trainingContactPhone: "Saisissez un numéro camerounais valide commençant par 6." });
      return;
    }
    goTo(3);
  };

  const handleTrainingPayment = () => {
    setPaymentError("");
    if (!paymentPhone.trim()) {
      setPaymentError("Indiquez un numéro pour le paiement.");
      return;
    }
    if (!/^6\d{8}$/.test(paymentPhone.replace(/\s/g, ""))) {
      setPaymentError("Saisissez un numéro camerounais valide commençant par 6.");
      return;
    }
    setPaymentStatus("awaiting_confirmation");
  };

  const confirmTrainingPayment = () => {
    setApplicationReference(`TSEA-FORMATION-${String(Date.now()).slice(-8)}`);
    setPaymentStatus("success");
    goTo(4);
  };

  const refuseTrainingPayment = () => {
    setPaymentError("Le paiement a été refusé ou annulé. Vérifiez votre solde et le numéro, puis réessayez.");
    setPaymentStatus("error");
  };

  const submitTalentProfile = (event: FormEvent) => {
    event.preventDefault();
    if (validateStep({ talentRole, talentDescription })) goTo(2);
  };

  const submitTalentContact = (event: FormEvent) => {
    event.preventDefault();
    if (!validateStep({ talentContactName, talentContactEmail, talentContactPhone })) return;
    if (!/^6\d{8}$/.test(talentContactPhone.replace(/\s/g, ""))) {
      setErrors({ talentContactPhone: "Saisissez un numéro camerounais valide commençant par 6." });
      return;
    }
    goTo(3);
  };

  const handleTalentPayment = () => {
    setPaymentError("");
    if (!paymentPhone.trim()) {
      setPaymentError("Indiquez un numéro pour le paiement.");
      return;
    }
    if (!/^6\d{8}$/.test(paymentPhone.replace(/\s/g, ""))) {
      setPaymentError("Saisissez un numéro camerounais valide commençant par 6.");
      return;
    }
    setPaymentStatus("awaiting_confirmation");
  };

  const confirmTalentPayment = () => {
    setApplicationReference(`TSEA-TALENT-${String(Date.now()).slice(-8)}`);
    setPaymentStatus("success");
    goTo(4);
  };

  const refuseTalentPayment = () => {
    setPaymentError("Le paiement a été refusé ou annulé. Vérifiez votre solde et le numéro, puis réessayez.");
    setPaymentStatus("error");
  };

  const submitExpertRequest = (event: FormEvent) => {
    event.preventDefault();
    if (validateStep({ expertDomain, expertAvailability })) goTo(2);
  };

  const submitExpertContact = (event: FormEvent) => {
    event.preventDefault();
    if (!validateStep({ expertContactName, expertContactEmail, expertContactPhone })) return;
    if (!/^6\d{8}$/.test(expertContactPhone.replace(/\s/g, ""))) {
      setErrors({ expertContactPhone: "Saisissez un numéro camerounais valide commençant par 6." });
      return;
    }
    goTo(3);
  };

  const submitExpertRequestForConfirmation = () => {
    setApplicationReference(`TSEA-EXPERT-${String(Date.now()).slice(-8)}`);
    goTo(4);
  };

  const projectStepTitles = ["Votre Projet", "Paramètres", "Contact & Formule", "Paiement", "Confirmation"];
  const projectStepDescriptions = [
    "Sélectionnez le type de produit numérique que vous souhaitez concevoir.",
    "Précisez vos attentes en termes de budget, de calendrier et de contenu.",
    "Coordonnées & formule souhaitée",
    "Vérifiez le récapitulatif ci-dessus et validez votre règlement pour enregistrer votre projet.",
    "",
  ];
  const trainingStepTitles = ["Votre Programme", "Votre Profil", "Paiement", "Confirmation"];
  const trainingStepDescriptions = [
    "Choisissez la formation qui propulsera votre carrière.",
    "Comment pouvons-nous vous recontacter ?",
    "Réglez les frais d'inscription pour valider définitivement votre dossier de formation.",
    "",
  ];
  const talentStepTitles = ["Profil Recherché", "Vos Coordonnées", "Paiement & Validation", "Confirmation"];
  const talentStepDescriptions = [
    "Quel profil de talent recherchez-vous pour votre projet ?",
    "Comment pouvons-nous vous recontacter ?",
    "Vérifiez les frais applicables selon le barème officiel avant de confirmer la recherche.",
    "",
  ];
  const expertStepTitles = ["Votre domaine", "Coordonnées", "Paiement & Validation", "Confirmation"];
  const expertStepDescriptions = [
    "Sélectionnez le domaine et le moment où vous souhaitez échanger avec un expert.",
    "Comment pouvons-nous vous recontacter ?",
    "Vérifiez le montant de la session de consultation avant de confirmer votre demande.",
    "",
  ];
  const headerTitle = isInternship
    ? step === 2 && internshipType === "academic"
      ? "Projet Académique & Thème"
      : ["Type de Stage", "Projet Professionnel & Métier", "Modalités & Disponibilité", "Vos Coordonnées", "Récapitulatif de votre candidature", "Frais de Dossier & Paiement", "Confirmation du paiement"][step - 1]
    : isProject
      ? projectStepTitles[step - 1]
      : isTraining
        ? trainingStepTitles[step - 1]
        : isTalent
          ? talentStepTitles[step - 1]
          : isExpert
            ? expertStepTitles[step - 1]
      : ["Votre demande", "Vos coordonnées", "Votre demande est prête"][step - 1];

  const panelSubtitle = isInternship
    ? internshipType === "professional"
      ? "Stage Professionnel — Acquérir une expérience pratique en vue d'un emploi"
      : "Stage Académique — Validation de mémoire et soutenance"
    : isProject
      ? "Développement Sur Mesure"
      : isTraining
        ? "Bootcamps & Formations"
        : isTalent
          ? "Recrutement & Talents"
          : isExpert
            ? "Accompagnement Expert"
      : selectedAction?.label ?? "";

  return (
    <>
      {showActions && (
        <ul className="w-full space-y-2">
          {actions.map(({ label, icon: Icon, ...action }) => (
            <li key={label}>
              <button type="button" onClick={() => openModal({ label, icon: Icon, ...action })} className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left text-white transition-colors hover:border-[var(--papo-orange)]/40 hover:bg-white/10">
                <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-[var(--papo-green)]" />
                <span>{label}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {selectedAction && shareNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed left-1/2 top-5 z-120 -translate-x-1/2 rounded-xl border border-white/10 bg-[var(--papo-surface-raised)] px-4 py-3 text-center text-sm text-white shadow-xl"
        >
          {shareNotice}
        </div>
      )}

      {selectedAction && (
        <div className="fixed inset-0 z-100 flex items-start justify-center overflow-y-auto bg-black/75 p-3 backdrop-blur-sm sm:items-center sm:p-4" onClick={(event) => event.target === event.currentTarget && closeModal()}>
          <section role="dialog" aria-modal="true" aria-labelledby="help-form-title" className="relative my-auto grid max-h-[94dvh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-3xl border border-white/10 bg-[var(--papo-surface)] text-white shadow-2xl lg:max-h-[90dvh] lg:grid-cols-12 lg:overflow-hidden">
            <aside className="relative flex min-h-36 flex-col justify-between overflow-hidden border-b border-white/10 bg-[var(--papo-background)] p-6 sm:p-8 lg:col-span-4 lg:min-h-0 lg:border-b-0 lg:border-r">
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full border-28 border-[var(--papo-green)]/10" />
              <div className="relative z-10">
                <div aria-label={`Étape ${step} sur ${totalSteps}`} className="flex items-center gap-1.5">
                  {Array.from({ length: totalSteps }, (_, index) => (
                    <span key={index} className={`h-1.5 rounded-full ${index + 1 === step ? "w-6 bg-[var(--papo-orange)]" : index + 1 < step ? "w-3 bg-[var(--papo-green)]" : "w-3 bg-white/15"}`} />
                  ))}
                </div>
                <p className="mt-6 text-[10px] font-semibold leading-relaxed tracking-[0.14em] text-[var(--papo-green)] uppercase">{panelSubtitle}</p>
                <h2 id="help-form-title" className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">{isInternship || isProject || isTraining || isTalent || isExpert ? headerTitle : selectedAction.label}</h2>
              </div>
            </aside>

            <div className="relative min-h-0 p-5 sm:p-8 lg:col-span-8 lg:overflow-y-auto lg:overscroll-contain">
              <div className="flex items-start justify-between gap-4">
                {isInternship ? (
                  <p className="pt-2 text-sm text-gray-300 sm:text-base">
                    {step === 2 && internshipType === "academic"
                      ? "Présentez votre établissement, votre parcours et votre thème de recherche."
                      : [
                          "Sélectionnez la formule de stage qui correspond à votre situation",
                          "Définissez votre projet professionnel",
                          "Indiquez vos préférences géographiques et votre calendrier",
                          "Ces coordonnées nous permettront de vous contacter",
                          "Veuillez vérifier l’exactitude de vos informations",
                          "Finalisez l’enregistrement de votre candidature",
                          "",
                        ][step - 1]}
                  </p>
                ) : isProject ? (
                  <p className="pt-2 text-sm text-gray-300 sm:text-base">{projectStepDescriptions[step - 1]}</p>
                ) : isTraining ? (
                  <p className="pt-2 text-sm text-gray-300 sm:text-base">{trainingStepDescriptions[step - 1]}</p>
                ) : isTalent ? (
                  <p className="pt-2 text-sm text-gray-300 sm:text-base">{talentStepDescriptions[step - 1]}</p>
                ) : isExpert ? (
                  <p className="pt-2 text-sm text-gray-300 sm:text-base">{expertStepDescriptions[step - 1]}</p>
                ) : <p className="pt-2 text-sm text-gray-300">{selectedAction.prompt}</p>}
                <div className="flex shrink-0 gap-2">
                  <button type="button" aria-label="Partager" onClick={copyPageUrl} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/4 text-gray-300 hover:text-white">
                    <Share2 className="h-4 w-4" />
                  </button>
                  <button type="button" aria-label="Fermer la fenêtre" onClick={closeModal} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/4 text-gray-300 hover:text-white">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {isInternship && step === 1 && (
                <div>
                  <div className="my-6 grid gap-4 sm:grid-cols-2">
                    {internshipTypes.map((type) => (
                      <button key={type.id} type="button" onClick={() => setInternshipType(type.id)} aria-pressed={internshipType === type.id} className={`flex min-h-56 flex-col justify-between rounded-2xl border p-5 text-left transition ${internshipType === type.id ? "border-[var(--papo-green)] bg-[var(--papo-green)]/6 ring-1 ring-[var(--papo-green)]/70" : "border-white/10 bg-white/2 hover:border-[var(--papo-green)]/40"}`}>
                        <div>
                          <div className="flex items-center justify-between">
                            <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${type.id === "professional" ? "bg-[var(--papo-green)]/15 text-[var(--papo-green)]" : "bg-white/6 text-gray-200"}`}>
                              {type.id === "professional" ? <Briefcase className="h-5 w-5" /> : <GraduationCap className="h-5 w-5" />}
                            </span>
                            <span className={`flex h-6 w-6 items-center justify-center rounded-full border ${internshipType === type.id ? "border-[var(--papo-green)] bg-[var(--papo-green)] text-[var(--papo-background)]" : "border-white/25"}`}>
                              {internshipType === type.id && <Check className="h-3.5 w-3.5" />}
                            </span>
                          </div>
                          <h3 className="mt-5 text-base font-bold">{type.title}</h3>
                          <p className="mt-1 text-[10px] font-semibold tracking-wide text-[var(--papo-green)]">{type.subtitle}</p>
                          <p className="mt-2 text-xs leading-relaxed text-gray-400">{type.description}</p>
                        </div>
                        <div className="mt-5 flex gap-2 border-t border-white/10 pt-4 text-xs font-medium text-gray-300">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--papo-green)]" />
                          {type.benefit}
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-end">
                    <button type="button" onClick={() => goTo(2)} className="inline-flex items-center gap-2 rounded-xl bg-[var(--papo-orange)] px-5 py-3 text-sm font-semibold text-[var(--papo-background)] hover:bg-[var(--papo-orange-hover)]">Continuer <ChevronRight className="h-4 w-4" /></button>
                  </div>
                </div>
              )}

              {isProject && step === 1 && (
                <form onSubmit={submitProjectSolution} className="mt-6">
                  <div className="grid gap-3 sm:grid-cols-2">
                    {projectSolutions.map(({ title, description, icon: Icon }) => (
                      <button
                        key={title}
                        type="button"
                        aria-pressed={projectSolution === title}
                        onClick={() => setProjectSolution(title)}
                        className={`flex min-h-32 items-start gap-4 rounded-2xl border p-4 text-left transition ${
                          projectSolution === title
                            ? "border-[var(--papo-green)] bg-[var(--papo-green)]/6 ring-1 ring-[var(--papo-green)]/60"
                            : "border-white/10 bg-white/2 hover:border-[var(--papo-green)]/40"
                        }`}
                      >
                        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                          projectSolution === title ? "bg-[var(--papo-green)]/15 text-[var(--papo-green)]" : "bg-white/6 text-gray-300"
                        }`}>
                          <Icon className="h-5 w-5" />
                        </span>
                        <span>
                          <span className="block font-semibold text-white">{title}</span>
                          <span className="mt-1 block text-xs leading-relaxed text-gray-400">{description}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                  {errors.projectSolution && <p className={errorClass}>{errors.projectSolution}</p>}
                  <div className="mt-6 flex justify-end">
                    <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-[var(--papo-orange)] px-5 py-3 text-sm font-semibold text-[var(--papo-background)]">
                      Suivant <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}

              {isProject && step === 2 && (
                <form onSubmit={submitProjectParameters} className="mt-6 space-y-5">
                  <fieldset>
                    <legend className="text-sm font-medium text-gray-200">Fourchette de budget *</legend>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {projectBudgets.map(({ title, description }) => (
                        <button
                          key={title}
                          type="button"
                          aria-pressed={projectBudget === title}
                          onClick={() => setProjectBudget(title)}
                          className={`rounded-xl border p-4 text-left transition ${
                            projectBudget === title
                              ? "border-[var(--papo-green)] bg-[var(--papo-green)]/6"
                              : "border-white/10 bg-white/2 hover:border-[var(--papo-green)]/40"
                          }`}
                        >
                          <span className={`block text-sm font-semibold ${projectBudget === title ? "text-[var(--papo-green)]" : "text-white"}`}>{title}</span>
                          <span className="mt-1 block text-xs text-gray-400">{description}</span>
                        </button>
                      ))}
                    </div>
                    {errors.projectBudget && <p className={errorClass}>{errors.projectBudget}</p>}
                  </fieldset>

                  <fieldset>
                    <legend className="text-sm font-medium text-gray-200">Délai souhaité *</legend>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {projectTimelines.map(({ title, description }) => (
                        <button
                          key={title}
                          type="button"
                          aria-pressed={projectTimeline === title}
                          onClick={() => setProjectTimeline(title)}
                          className={`rounded-xl border p-4 text-left transition ${
                            projectTimeline === title
                              ? "border-[var(--papo-green)] bg-[var(--papo-green)]/6"
                              : "border-white/10 bg-white/2 hover:border-[var(--papo-green)]/40"
                          }`}
                        >
                          <span className={`block text-sm font-semibold ${projectTimeline === title ? "text-[var(--papo-green)]" : "text-white"}`}>{title}</span>
                          <span className="mt-1 block text-xs text-gray-400">{description}</span>
                        </button>
                      ))}
                    </div>
                    {errors.projectTimeline && <p className={errorClass}>{errors.projectTimeline}</p>}
                  </fieldset>

                  <label className="block text-sm text-gray-300">
                    Description sommaire du besoin
                    <textarea
                      value={projectDescription}
                      onChange={(event) => setProjectDescription(event.target.value)}
                      rows={3}
                      placeholder="Fonctionnalités clés, cible, existant éventuel…"
                      className={`${inputClass} resize-y`}
                    />
                  </label>
                  <Navigation onBack={() => goTo(1)} />
                </form>
              )}

              {isProject && step === 3 && (
                <form onSubmit={submitProjectContact} className="mt-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-sm text-gray-300 sm:col-span-2">
                      Nom complet *
                      <input
                        value={projectContactName}
                        onChange={(event) => setProjectContactName(event.target.value)}
                        autoComplete="name"
                        required
                        placeholder="Jean Dupont"
                        className={inputClass}
                      />
                      {errors.projectContactName && <p className={errorClass}>{errors.projectContactName}</p>}
                    </label>
                    <label className="block text-sm text-gray-300">
                      Email professionnel *
                      <input
                        value={projectContactEmail}
                        onChange={(event) => setProjectContactEmail(event.target.value)}
                        type="email"
                        autoComplete="email"
                        required
                        placeholder="vous@entreprise.com"
                        className={inputClass}
                      />
                      {errors.projectContactEmail && <p className={errorClass}>{errors.projectContactEmail}</p>}
                    </label>
                    <label className="block text-sm text-gray-300">
                      Téléphone *
                      <span className="mt-2 flex rounded-xl border border-white/10 bg-white/4 focus-within:border-[var(--papo-green)]">
                        <span className="border-r border-white/10 px-3 py-3 text-sm text-gray-400">🇨🇲 +237</span>
                        <input
                          value={projectContactPhone}
                          onChange={(event) => setProjectContactPhone(event.target.value)}
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel-national"
                          required
                          placeholder="6XX XXX XXX"
                          className="w-full bg-transparent px-3 py-3 text-sm outline-none"
                        />
                      </span>
                      {errors.projectContactPhone && <p className={errorClass}>{errors.projectContactPhone}</p>}
                    </label>
                  </div>

                  <fieldset className="mt-6">
                    <legend className="text-sm font-medium text-gray-200">Formule de prise en charge *</legend>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {Object.values(projectPackages).map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          aria-pressed={projectPackageId === item.id}
                          onClick={() => setProjectPackageId(item.id)}
                          className={`rounded-2xl border p-4 text-left transition ${
                            projectPackageId === item.id
                              ? "border-[var(--papo-green)] bg-[var(--papo-green)]/6 ring-1 ring-[var(--papo-green)]/40"
                              : "border-white/10 bg-white/2 hover:border-[var(--papo-green)]/40"
                          }`}
                        >
                          <span className={`block text-sm font-semibold ${projectPackageId === item.id ? "text-[var(--papo-green)]" : "text-white"}`}>{item.title}</span>
                          <span className="mt-1 block text-xs leading-relaxed text-gray-400">{item.description}</span>
                          <span className="mt-3 block text-base font-bold text-white">{item.price} XAF</span>
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <Navigation onBack={() => goTo(2)} nextLabel="Étape suivante" />
                </form>
              )}

              {isProject && step === 4 && (
                <div className="mt-6">
                  <div className="rounded-2xl border border-[var(--papo-green)]/20 bg-[var(--papo-green)]/4 p-4 sm:p-5">
                    <h3 className="text-sm font-semibold text-[var(--papo-green)]">Récapitulatif du projet</h3>
                    <dl className="mt-3 space-y-2 text-sm">
                      <div className="flex justify-between gap-4"><dt className="text-gray-400">Solution</dt><dd className="text-right text-white">{projectSolution}</dd></div>
                      <div className="flex justify-between gap-4"><dt className="text-gray-400">Budget &amp; délai</dt><dd className="text-right text-white">{projectBudget} • {projectTimeline}</dd></div>
                      <div className="flex justify-between gap-4"><dt className="text-gray-400">Formule</dt><dd className="text-right text-white">{selectedProjectPackage.title}</dd></div>
                      <div className="flex justify-between gap-4"><dt className="text-gray-400">Contact</dt><dd className="text-right text-white">{projectContactName}</dd></div>
                      {projectDescription && <div className="border-t border-white/10 pt-2"><dt className="text-gray-400">Description</dt><dd className="mt-1 whitespace-pre-wrap text-white">{projectDescription}</dd></div>}
                    </dl>
                  </div>

                  <div className="mt-4 rounded-2xl border border-white/10 bg-white/25 p-5">
                    <p className="text-xs text-gray-400">Frais de dossier / pack</p>
                    <p className="mt-1 text-sm font-medium text-white">{selectedProjectPackage.paymentTitle}</p>
                    <p className="mt-2 text-2xl font-bold text-white">{selectedProjectPackage.price} <span className="text-sm text-gray-400">XAF</span></p>
                    <p className="mt-1 text-xs text-gray-500">Tarif officiel synchronisé avec l&apos;administration</p>
                  </div>

                  <fieldset className="mt-5">
                    <legend className="text-sm text-gray-300">Mode de paiement *</legend>
                    <div className="mt-2 grid grid-cols-2 gap-3">
                      {(["MTN Mobile Money", "Orange Money"] as const).map((method) => (
                        <button
                          key={method}
                          type="button"
                          disabled={paymentStatus === "processing" || paymentStatus === "awaiting_confirmation"}
                          aria-pressed={paymentMethod === method}
                          onClick={() => setPaymentMethod(method)}
                          className={paymentMethodClass(method, paymentMethod === method)}
                        >
                          {method}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <label className="mt-5 block text-sm text-gray-300">
                    Numéro de téléphone de paiement *
                    <span className="mt-2 flex rounded-xl border border-white/10 bg-white/4 focus-within:border-[var(--papo-green)]">
                      <span className="border-r border-white/10 px-3 py-3 text-sm text-gray-400">🇨🇲 +237</span>
                      <input
                        value={paymentPhone}
                        onChange={(event) => {
                          setPaymentPhone(event.target.value);
                          setPaymentError("");
                          if (paymentStatus === "error") setPaymentStatus("idle");
                        }}
                        type="tel"
                        inputMode="tel"
                        placeholder="6XX XXX XXX"
                        disabled={paymentStatus === "processing" || paymentStatus === "awaiting_confirmation"}
                        className="w-full bg-transparent px-3 py-3 text-sm outline-none disabled:opacity-60"
                      />
                    </span>
                  </label>

                  {paymentError && (
                    <p role="alert" className="mt-3 rounded-xl border border-red-400/20 bg-red-400/6 px-4 py-3 text-sm text-red-300">
                      {paymentError}
                    </p>
                  )}
                  {paymentStatus === "awaiting_confirmation" && (
                    <div className="mt-4 rounded-xl border border-[var(--papo-green)]/20 bg-[var(--papo-green)]/4 p-4">
                      <p className="text-sm font-medium text-white">Demande de paiement envoyée</p>
                      <p className="mt-1 text-xs leading-relaxed text-gray-400">
                        En mode démonstration sans API, indiquez le résultat du paiement reçu sur le numéro +237 {paymentPhone}.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <button type="button" onClick={confirmProjectPayment} className="rounded-xl bg-[var(--papo-green)] px-4 py-2.5 text-sm font-semibold text-[var(--papo-background)]">
                          Confirmer le paiement
                        </button>
                        <button type="button" onClick={refuseProjectPayment} className="rounded-xl border border-red-400/30 px-4 py-2.5 text-sm font-medium text-red-300 hover:bg-red-400/6">
                          Paiement refusé ou annulé
                        </button>
                      </div>
                    </div>
                  )}

                  {paymentStatus === "error" && (
                    <button type="button" onClick={() => { setPaymentStatus("idle"); setPaymentError(""); }} className="mt-3 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-gray-200 hover:bg-white/5">
                      Réessayer le paiement
                    </button>
                  )}

                  <div className="mt-6 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setPaymentStatus("idle");
                        setPaymentError("");
                        goTo(3);
                      }}
                      disabled={paymentStatus === "processing"}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm text-gray-200 disabled:opacity-50"
                    >
                      <ChevronLeft className="h-4 w-4" /> Retour
                    </button>
                    {paymentStatus === "idle" && (
                      <button type="button" onClick={handleProjectPayment} className="inline-flex items-center gap-2 rounded-xl bg-[var(--papo-orange)] px-5 py-3 text-sm font-semibold text-[var(--papo-background)]">
                        Valider &amp; Payer {selectedProjectPackage.price} XAF <ChevronRight className="h-4 w-4" />
                      </button>
                    )}
                    {paymentStatus === "processing" && <span className="text-sm text-gray-300">Traitement...</span>}
                  </div>
                </div>
              )}

              {isProject && step === 5 && (
                <div className="mt-8 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--papo-green)]/15 text-[var(--papo-green)]">
                    <Check className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold">Paiement confirmé</h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-400">
                    Votre demande de développement a été enregistrée. La confirmation et les prochaines étapes seront envoyées à{" "}
                    <span className="text-white">{projectContactEmail}</span>.
                  </p>
                  <div className="mt-6 rounded-2xl border border-white/10 bg-white/25 p-4 text-sm">
                    <p className="text-gray-400">Référence du projet</p>
                    <p className="mt-1 font-semibold text-[var(--papo-orange)]">{applicationReference}</p>
                  </div>
                  <button type="button" onClick={closeModal} className="mt-6 rounded-xl bg-[var(--papo-orange)] px-6 py-3 text-sm font-semibold text-[var(--papo-background)]">
                    Terminer
                  </button>
                </div>
              )}

              {isTraining && step === 1 && (
                <form onSubmit={submitTrainingProgram} className="mt-6 space-y-5">
                  <div className="block text-sm text-gray-300">
                    <span>Programme souhaité *</span>
                    <DropdownField
                      id="training-program"
                      label="Programme souhaité"
                      value={trainingProgram}
                      onChange={setTrainingProgram}
                      isOpen={openDropdown === "training-program"}
                      onToggle={toggleDropdown}
                      placeholder="Sélectionner..."
                      options={trainingPrograms}
                    />
                    {errors.trainingProgram && <p className={errorClass}>{errors.trainingProgram}</p>}
                  </div>

                  <fieldset>
                    <legend className="text-sm text-gray-300">Durée &amp; Tarif *</legend>
                    <div className="mt-2 grid gap-3 sm:grid-cols-3">
                      {trainingDurations.map(({ duration: label, price }) => (
                        <button
                          key={label}
                          type="button"
                          aria-pressed={trainingDuration === label}
                          onClick={() => setTrainingDuration(label)}
                          className={`rounded-xl border p-4 text-left transition ${
                            trainingDuration === label
                              ? "border-[var(--papo-green)] bg-[var(--papo-green)]/6"
                              : "border-white/10 bg-white/2 hover:border-[var(--papo-green)]/40"
                          }`}
                        >
                          <span className={`block text-sm font-semibold ${trainingDuration === label ? "text-[var(--papo-green)]" : "text-white"}`}>{label}</span>
                          <span className="mt-1 block text-sm text-gray-300">{price} XAF</span>
                        </button>
                      ))}
                    </div>
                    {errors.trainingDuration && <p className={errorClass}>{errors.trainingDuration}</p>}
                  </fieldset>

                  <div className="block text-sm text-gray-300">
                    <span>Votre niveau actuel *</span>
                    <DropdownField
                      id="training-level"
                      label="Votre niveau actuel"
                      value={trainingLevel}
                      onChange={setTrainingLevel}
                      isOpen={openDropdown === "training-level"}
                      onToggle={toggleDropdown}
                      placeholder="Sélectionner..."
                      options={trainingLevels}
                    />
                    {errors.trainingLevel && <p className={errorClass}>{errors.trainingLevel}</p>}
                  </div>

                  <div className="flex justify-end">
                    <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-[var(--papo-orange)] px-5 py-3 text-sm font-semibold text-[var(--papo-background)]">
                      Suivant <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}

              {isTraining && step === 2 && (
                <form onSubmit={submitTrainingContact} className="mt-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-sm text-gray-300 sm:col-span-2">
                      Nom Complet *
                      <input
                        value={trainingContactName}
                        onChange={(event) => setTrainingContactName(event.target.value)}
                        autoComplete="name"
                        required
                        placeholder="Ex: Jean Kamga"
                        className={inputClass}
                      />
                      {errors.trainingContactName && <p className={errorClass}>{errors.trainingContactName}</p>}
                    </label>
                    <label className="block text-sm text-gray-300">
                      Email *
                      <input
                        value={trainingContactEmail}
                        onChange={(event) => setTrainingContactEmail(event.target.value)}
                        type="email"
                        autoComplete="email"
                        required
                        placeholder="vous@email.com"
                        className={inputClass}
                      />
                      {errors.trainingContactEmail && <p className={errorClass}>{errors.trainingContactEmail}</p>}
                    </label>
                    <label className="block text-sm text-gray-300">
                      Téléphone *
                      <span className="mt-2 flex rounded-xl border border-white/10 bg-white/4 focus-within:border-[var(--papo-green)]">
                        <span className="border-r border-white/10 px-3 py-3 text-sm text-gray-400">🇨🇲</span>
                        <input
                          value={trainingContactPhone}
                          onChange={(event) => setTrainingContactPhone(event.target.value)}
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel-national"
                          required
                          placeholder="6XX XXX XXX"
                          className="w-full bg-transparent px-3 py-3 text-sm outline-none"
                        />
                      </span>
                      {errors.trainingContactPhone && <p className={errorClass}>{errors.trainingContactPhone}</p>}
                    </label>
                  </div>
                  <Navigation onBack={() => goTo(1)} nextLabel="Continuer" />
                </form>
              )}

              {isTraining && step === 3 && (
                <div className="mt-6">
                  <div className="rounded-2xl border border-[var(--papo-green)]/20 bg-[var(--papo-green)]/4 p-4 sm:p-5">
                    <p className="text-xs text-gray-400">Formation</p>
                    <p className="mt-1 font-semibold text-white">{trainingProgram} ({trainingDuration})</p>
                    <p className="mt-4 text-xs text-gray-400">Frais d&apos;inscription au programme choisi (tarif administrable)</p>
                    <p className="mt-1 text-2xl font-bold text-white">{trainingFee} <span className="text-sm text-gray-400">XAF</span></p>
                  </div>

                  <fieldset className="mt-5">
                    <legend className="text-sm text-gray-300">Mode de paiement *</legend>
                    <div className="mt-2 grid grid-cols-2 gap-3">
                      {(["MTN Mobile Money", "Orange Money"] as const).map((method) => (
                        <button
                          key={method}
                          type="button"
                          disabled={paymentStatus === "awaiting_confirmation"}
                          aria-pressed={paymentMethod === method}
                          onClick={() => setPaymentMethod(method)}
                          className={paymentMethodClass(method, paymentMethod === method)}
                        >
                          {method}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <label className="mt-5 block text-sm text-gray-300">
                    Numéro de téléphone de paiement *
                    <span className="mt-2 flex rounded-xl border border-white/10 bg-white/4 focus-within:border-[var(--papo-green)]">
                      <span className="border-r border-white/10 px-3 py-3 text-sm text-gray-400">🇨🇲</span>
                      <input
                        value={paymentPhone}
                        onChange={(event) => {
                          setPaymentPhone(event.target.value);
                          setPaymentError("");
                          if (paymentStatus === "error") setPaymentStatus("idle");
                        }}
                        type="tel"
                        inputMode="tel"
                        placeholder="6XX XXX XXX"
                        disabled={paymentStatus === "awaiting_confirmation"}
                        className="w-full bg-transparent px-3 py-3 text-sm outline-none disabled:opacity-60"
                      />
                    </span>
                  </label>

                  {paymentError && (
                    <p role="alert" className="mt-3 rounded-xl border border-red-400/20 bg-red-400/6 px-4 py-3 text-sm text-red-300">
                      {paymentError}
                    </p>
                  )}
                  {paymentStatus === "awaiting_confirmation" && (
                    <div className="mt-4 rounded-xl border border-[var(--papo-green)]/20 bg-[var(--papo-green)]/4 p-4">
                      <p className="text-sm font-medium text-white">Demande de paiement envoyée</p>
                      <p className="mt-1 text-xs leading-relaxed text-gray-400">
                        En mode démonstration sans API, indiquez le résultat du paiement reçu sur le numéro {paymentPhone}.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <button type="button" onClick={confirmTrainingPayment} className="rounded-xl bg-[var(--papo-green)] px-4 py-2.5 text-sm font-semibold text-[var(--papo-background)]">
                          Confirmer le paiement
                        </button>
                        <button type="button" onClick={refuseTrainingPayment} className="rounded-xl border border-red-400/30 px-4 py-2.5 text-sm font-medium text-red-300 hover:bg-red-400/6">
                          Paiement refusé ou annulé
                        </button>
                      </div>
                    </div>
                  )}
                  {paymentStatus === "error" && (
                    <button type="button" onClick={() => { setPaymentStatus("idle"); setPaymentError(""); }} className="mt-3 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-gray-200 hover:bg-white/5">
                      Réessayer le paiement
                    </button>
                  )}

                  <div className="mt-6 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setPaymentStatus("idle");
                        setPaymentError("");
                        goTo(2);
                      }}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm text-gray-200"
                    >
                      <ChevronLeft className="h-4 w-4" /> Retour
                    </button>
                    {paymentStatus === "idle" && (
                      <button type="button" onClick={handleTrainingPayment} className="inline-flex items-center gap-2 rounded-xl bg-[var(--papo-orange)] px-5 py-3 text-sm font-semibold text-[var(--papo-background)]">
                        Valider &amp; Payer {trainingFee} XAF <ChevronRight className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              )}

              {isTraining && step === 4 && (
                <div className="mt-8 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--papo-green)]/15 text-[var(--papo-green)]">
                    <Check className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold">Paiement confirmé</h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-400">
                    Votre inscription à la formation est enregistrée. La confirmation et les prochaines étapes seront envoyées à{" "}
                    <span className="text-white">{trainingContactEmail}</span>.
                  </p>
                  <div className="mt-6 rounded-2xl border border-white/10 bg-white/25 p-4 text-sm">
                    <p className="text-gray-400">Référence d&apos;inscription</p>
                    <p className="mt-1 font-semibold text-[var(--papo-orange)]">{applicationReference}</p>
                  </div>
                  <button type="button" onClick={closeModal} className="mt-6 rounded-xl bg-[var(--papo-orange)] px-6 py-3 text-sm font-semibold text-[var(--papo-background)]">
                    Terminer
                  </button>
                </div>
              )}

              {isTalent && step === 1 && (
                <form onSubmit={submitTalentProfile} className="mt-6 space-y-5">
                  <div className="block text-sm text-gray-300">
                    <span>Rôle / Fonction *</span>
                    <DropdownField
                      id="talent-role"
                      label="Rôle / Fonction"
                      value={talentRole}
                      onChange={setTalentRole}
                      isOpen={openDropdown === "talent-role"}
                      onToggle={toggleDropdown}
                      placeholder="Sélectionner..."
                      options={talentRoles}
                    />
                    {errors.talentRole && <p className={errorClass}>{errors.talentRole}</p>}
                  </div>
                  <label className="block text-sm text-gray-300">
                    Description du besoin *
                    <textarea
                      value={talentDescription}
                      onChange={(event) => setTalentDescription(event.target.value)}
                      required
                      rows={5}
                      placeholder="Décrivez brièvement le contexte, les technologies et les attentes..."
                      className={`${inputClass} resize-y`}
                    />
                    {errors.talentDescription && <p className={errorClass}>{errors.talentDescription}</p>}
                  </label>
                  <div className="flex justify-end">
                    <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-[var(--papo-orange)] px-5 py-3 text-sm font-semibold text-[var(--papo-background)]">
                      Suivant <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}

              {isTalent && step === 2 && (
                <form onSubmit={submitTalentContact} className="mt-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-sm text-gray-300 sm:col-span-2">
                      Nom Complet / Entreprise *
                      <input
                        value={talentContactName}
                        onChange={(event) => setTalentContactName(event.target.value)}
                        autoComplete="name"
                        required
                        placeholder="Ex: Entreprise XYZ ou Marie Curie"
                        className={inputClass}
                      />
                      {errors.talentContactName && <p className={errorClass}>{errors.talentContactName}</p>}
                    </label>
                    <label className="block text-sm text-gray-300">
                      Email *
                      <input
                        value={talentContactEmail}
                        onChange={(event) => setTalentContactEmail(event.target.value)}
                        type="email"
                        autoComplete="email"
                        required
                        placeholder="contact@entreprise.com"
                        className={inputClass}
                      />
                      {errors.talentContactEmail && <p className={errorClass}>{errors.talentContactEmail}</p>}
                    </label>
                    <label className="block text-sm text-gray-300">
                      Téléphone *
                      <span className="mt-2 flex rounded-xl border border-white/10 bg-white/4 focus-within:border-[var(--papo-green)]">
                        <span className="border-r border-white/10 px-3 py-3 text-sm text-gray-400">🇨🇲 +237</span>
                        <input
                          value={talentContactPhone}
                          onChange={(event) => setTalentContactPhone(event.target.value)}
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel-national"
                          required
                          placeholder="6XX XXX XXX"
                          className="w-full bg-transparent px-3 py-3 text-sm outline-none"
                        />
                      </span>
                      {errors.talentContactPhone && <p className={errorClass}>{errors.talentContactPhone}</p>}
                    </label>
                  </div>
                  <Navigation onBack={() => goTo(1)} nextLabel="Étape suivante" />
                </form>
              )}

              {isTalent && step === 3 && (
                <div className="mt-6">
                  <div className="rounded-2xl border border-[var(--papo-green)]/20 bg-[var(--papo-green)]/4 p-4 sm:p-5">
                    <p className="text-xs text-gray-400">Recherche &amp; Sourcing de Talent</p>
                    <p className="mt-2 text-sm text-gray-300">{talentRole}</p>
                    <p className="mt-4 text-xs text-gray-400">Frais de recherche et mise en relation (tarif administrable)</p>
                    <p className="mt-1 text-2xl font-bold text-white">25 000 <span className="text-sm text-gray-400">XAF</span></p>
                  </div>

                  <fieldset className="mt-5">
                    <legend className="text-sm text-gray-300">Mode de paiement *</legend>
                    <div className="mt-2 grid grid-cols-2 gap-3">
                      {(["MTN Mobile Money", "Orange Money"] as const).map((method) => (
                        <button
                          key={method}
                          type="button"
                          disabled={paymentStatus === "awaiting_confirmation"}
                          aria-pressed={paymentMethod === method}
                          onClick={() => setPaymentMethod(method)}
                          className={paymentMethodClass(method, paymentMethod === method)}
                        >
                          {method}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <label className="mt-5 block text-sm text-gray-300">
                    Numéro de téléphone de paiement *
                    <span className="mt-2 flex rounded-xl border border-white/10 bg-white/4 focus-within:border-[var(--papo-green)]">
                      <span className="border-r border-white/10 px-3 py-3 text-sm text-gray-400">🇨🇲 +237</span>
                      <input
                        value={paymentPhone}
                        onChange={(event) => {
                          setPaymentPhone(event.target.value);
                          setPaymentError("");
                          if (paymentStatus === "error") setPaymentStatus("idle");
                        }}
                        type="tel"
                        inputMode="tel"
                        placeholder="6XX XXX XXX"
                        disabled={paymentStatus === "awaiting_confirmation"}
                        className="w-full bg-transparent px-3 py-3 text-sm outline-none disabled:opacity-60"
                      />
                    </span>
                  </label>

                  {paymentError && (
                    <p role="alert" className="mt-3 rounded-xl border border-red-400/20 bg-red-400/6 px-4 py-3 text-sm text-red-300">
                      {paymentError}
                    </p>
                  )}
                  {paymentStatus === "awaiting_confirmation" && (
                    <div className="mt-4 rounded-xl border border-[var(--papo-green)]/20 bg-[var(--papo-green)]/4 p-4">
                      <p className="text-sm font-medium text-white">Demande de paiement envoyée</p>
                      <p className="mt-1 text-xs leading-relaxed text-gray-400">
                        En mode démonstration sans API, indiquez le résultat du paiement reçu sur le numéro +237 {paymentPhone}.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <button type="button" onClick={confirmTalentPayment} className="rounded-xl bg-[var(--papo-green)] px-4 py-2.5 text-sm font-semibold text-[var(--papo-background)]">
                          Confirmer le paiement
                        </button>
                        <button type="button" onClick={refuseTalentPayment} className="rounded-xl border border-red-400/30 px-4 py-2.5 text-sm font-medium text-red-300 hover:bg-red-400/6">
                          Paiement refusé ou annulé
                        </button>
                      </div>
                    </div>
                  )}
                  {paymentStatus === "error" && (
                    <button type="button" onClick={() => { setPaymentStatus("idle"); setPaymentError(""); }} className="mt-3 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-gray-200 hover:bg-white/5">
                      Réessayer le paiement
                    </button>
                  )}

                  <div className="mt-6 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setPaymentStatus("idle");
                        setPaymentError("");
                        goTo(2);
                      }}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm text-gray-200"
                    >
                      <ChevronLeft className="h-4 w-4" /> Retour
                    </button>
                    {paymentStatus === "idle" && (
                      <button type="button" onClick={handleTalentPayment} className="inline-flex items-center gap-2 rounded-xl bg-[var(--papo-orange)] px-5 py-3 text-sm font-semibold text-[var(--papo-background)]">
                        Valider &amp; Payer 25 000 XAF <ChevronRight className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              )}

              {isTalent && step === 4 && (
                <div className="mt-8 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--papo-green)]/15 text-[var(--papo-green)]">
                    <Check className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold">Paiement confirmé</h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-400">
                    Votre demande de recherche de talent est enregistrée. La confirmation et les prochaines étapes seront envoyées à{" "}
                    <span className="text-white">{talentContactEmail}</span>.
                  </p>
                  <div className="mt-6 rounded-2xl border border-white/10 bg-white/25 p-4 text-sm">
                    <p className="text-gray-400">Référence de recherche</p>
                    <p className="mt-1 font-semibold text-[var(--papo-orange)]">{applicationReference}</p>
                  </div>
                  <button type="button" onClick={closeModal} className="mt-6 rounded-xl bg-[var(--papo-orange)] px-6 py-3 text-sm font-semibold text-[var(--papo-background)]">
                    Terminer
                  </button>
                </div>
              )}

              {isExpert && step === 1 && (
                <form onSubmit={submitExpertRequest} className="mt-6 space-y-5">
                  <div className="block text-sm text-gray-300">
                    <span>Votre domaine *</span>
                    <DropdownField
                      id="expert-domain"
                      label="Votre domaine"
                      value={expertDomain}
                      onChange={setExpertDomain}
                      isOpen={openDropdown === "expert-domain"}
                      onToggle={toggleDropdown}
                      placeholder="Sélectionner..."
                      options={expertDomains}
                    />
                    {errors.expertDomain && <p className={errorClass}>{errors.expertDomain}</p>}
                  </div>

                  <div className="block text-sm text-gray-300">
                    <span>Disponibilité souhaitée *</span>
                    <DropdownField
                      id="expert-availability"
                      label="Disponibilité souhaitée"
                      value={expertAvailability}
                      onChange={setExpertAvailability}
                      isOpen={openDropdown === "expert-availability"}
                      onToggle={toggleDropdown}
                      placeholder="Sélectionner..."
                      options={expertAvailabilityOptions}
                    />
                    {errors.expertAvailability && <p className={errorClass}>{errors.expertAvailability}</p>}
                  </div>

                  <div className="flex justify-end">
                    <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-[var(--papo-orange)] px-5 py-3 text-sm font-semibold text-[var(--papo-background)]">
                      Suivant <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}

              {isExpert && step === 2 && (
                <form onSubmit={submitExpertContact} className="mt-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-sm text-gray-300 sm:col-span-2">
                      Nom Complet *
                      <input
                        value={expertContactName}
                        onChange={(event) => setExpertContactName(event.target.value)}
                        autoComplete="name"
                        required
                        placeholder="Ex: Jean Kamga"
                        className={inputClass}
                      />
                      {errors.expertContactName && <p className={errorClass}>{errors.expertContactName}</p>}
                    </label>
                    <label className="block text-sm text-gray-300">
                      Email *
                      <input
                        value={expertContactEmail}
                        onChange={(event) => setExpertContactEmail(event.target.value)}
                        type="email"
                        autoComplete="email"
                        required
                        placeholder="vous@email.com"
                        className={inputClass}
                      />
                      {errors.expertContactEmail && <p className={errorClass}>{errors.expertContactEmail}</p>}
                    </label>
                    <label className="block text-sm text-gray-300">
                      Téléphone *
                      <span className="mt-2 flex rounded-xl border border-white/10 bg-white/4 focus-within:border-[var(--papo-green)]">
                        <span className="border-r border-white/10 px-3 py-3 text-sm text-gray-400">🇨🇲</span>
                        <input
                          value={expertContactPhone}
                          onChange={(event) => setExpertContactPhone(event.target.value)}
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel-national"
                          required
                          placeholder="6XX XXX XXX"
                          className="w-full bg-transparent px-3 py-3 text-sm outline-none"
                        />
                      </span>
                      {errors.expertContactPhone && <p className={errorClass}>{errors.expertContactPhone}</p>}
                    </label>
                  </div>
                  <Navigation onBack={() => goTo(1)} nextLabel="Étape suivante" />
                </form>
              )}

              {isExpert && step === 3 && (
                <div className="mt-6">
                  <div className="rounded-2xl border border-[var(--papo-green)]/20 bg-[var(--papo-green)]/4 p-4 sm:p-5">
                    <p className="text-xs text-gray-400">Consultation Expert</p>
                    <p className="mt-4 text-xs text-gray-400">Frais de consultation (tarif officiel administrable)</p>
                    <p className="mt-1 text-2xl font-bold text-white">Gratuit <span className="text-sm text-gray-400">(0 XAF)</span></p>
                    <p className="mt-3 text-sm leading-relaxed text-gray-300">
                      Ce service est configuré sans frais obligatoires par l&apos;administration. Vous pouvez soumettre directement votre demande.
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between gap-3">
                    <button type="button" onClick={() => goTo(2)} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm text-gray-200">
                      <ChevronLeft className="h-4 w-4" /> Retour
                    </button>
                    <button type="button" onClick={submitExpertRequestForConfirmation} className="inline-flex items-center gap-2 rounded-xl bg-[var(--papo-orange)] px-5 py-3 text-sm font-semibold text-[var(--papo-background)]">
                      Valider ma demande <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {isExpert && step === 4 && (
                <div className="mt-8 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--papo-green)]/15 text-[var(--papo-green)]">
                    <Check className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold">Demande envoyée !</h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-400">
                    Un expert PAPO prendra contact avec vous très rapidement pour planifier l&apos;échange.
                  </p>
                  <p className="mt-4 text-sm text-gray-300">Référence : <span className="font-semibold text-[var(--papo-green)]">{applicationReference}</span></p>
                  <button type="button" onClick={closeModal} className="mt-6 rounded-xl bg-[var(--papo-orange)] px-6 py-3 text-sm font-semibold text-[var(--papo-background)]">
                    Fermer
                  </button>
                </div>
              )}

              {isInternship && step === 2 && internshipType === "academic" && (
                <form onSubmit={submitProject} className="mt-6 space-y-5">
                  <div className="flex items-start gap-4 rounded-2xl border border-[var(--papo-green)]/20 bg-[var(--papo-green)]/4 p-4 sm:p-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--papo-green)]/15 text-[var(--papo-green)] ring-1 ring-[var(--papo-green)]/30">
                      <Handshake className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-sm font-bold text-gray-100">
                        Engagement &amp; Garantie d&apos;Accueil PAPO
                      </h3>
                      <p className="text-xs leading-relaxed text-gray-400">
                        Vous cherchez une entreprise pour votre stage ?{" "}
                        <span className="font-medium text-gray-200">PAPO</span>{" "}
                        s&apos;engage activement à vous placer au sein d&apos;une
                        structure d&apos;accueil partenaire de premier plan ou à
                        vous intégrer directement dans nos équipes d&apos;incubation
                        pour encadrer techniquement votre projet de mémoire et
                        préparer votre soutenance.
                      </p>
                    </div>
                  </div>

                  <label className="block text-sm text-gray-300">
                    Établissement / École / Université *
                    <input
                      value={institution}
                      onChange={(event) => setInstitution(event.target.value)}
                      required
                      placeholder="Ex: École Polytechnique, Université de Yaoundé 1, IUT, IA-Cameroun..."
                      className={inputClass}
                    />
                    {errors.institution && <p className={errorClass}>{errors.institution}</p>}
                  </label>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="block text-sm text-gray-300">
                      <span>Diplôme visé *</span>
                      <DropdownField
                        id="academic-degree"
                        label="Diplôme visé"
                        value={degree}
                        onChange={setDegree}
                        isOpen={openDropdown === "academic-degree"}
                        onToggle={toggleDropdown}
                        placeholder="Sélectionnez le diplôme..."
                        options={academicDegreeOptions}
                      />
                      {errors.degree && <p className={errorClass}>{errors.degree}</p>}
                    </div>
                    <div className="block text-sm text-gray-300">
                      <span>Niveau d&apos;études *</span>
                      <DropdownField
                        id="academic-level"
                        label="Niveau d’études"
                        value={academicLevel}
                        onChange={setAcademicLevel}
                        isOpen={openDropdown === "academic-level"}
                        onToggle={toggleDropdown}
                        placeholder="Sélectionnez votre niveau..."
                        options={academicLevelOptions}
                      />
                      {errors.academicLevel && <p className={errorClass}>{errors.academicLevel}</p>}
                    </div>
                  </div>

                  <div className="block text-sm text-gray-300">
                    <span>Objectif du stage *</span>
                    <DropdownField
                      id="academic-objective"
                      label="Objectif du stage"
                      value={academicObjective}
                      onChange={setAcademicObjective}
                      isOpen={openDropdown === "academic-objective"}
                      onToggle={toggleDropdown}
                      placeholder="Sélectionnez votre objectif..."
                      options={academicObjectiveOptions}
                    />
                    {errors.academicObjective && <p className={errorClass}>{errors.academicObjective}</p>}
                  </div>

                  <label className="block text-sm text-gray-300">
                    Sujet de recherche / Thème de mémoire *
                    <textarea
                      value={researchTopic}
                      onChange={(event) => setResearchTopic(event.target.value)}
                      required
                      rows={3}
                      placeholder="Décrivez votre sujet de recherche ou votre thème de mémoire..."
                      className={`${inputClass} resize-y`}
                    />
                    {errors.researchTopic && <p className={errorClass}>{errors.researchTopic}</p>}
                  </label>

                  <Navigation onBack={() => goTo(1)} />
                </form>
              )}

              {isInternship && step === 2 && internshipType === "professional" && (
                <form onSubmit={submitProject} className="mt-6 space-y-4">
                  <div className="block text-sm text-gray-300"><span>Domaine d’expertise / Spécialité souhaitée *</span>
                    <DropdownField id="specialty" label="Domaine d’expertise / Spécialité souhaitée" value={specialty} onChange={setSpecialty} isOpen={openDropdown === "specialty"} onToggle={toggleDropdown} placeholder="Choisir une spécialité..." options={["Frontend — Vue.js / React / Next.js", "Backend — Node.js / Python / Java", "Mobile — Flutter / React Native", "UI/UX Design & Prototypage Figma", "Data Science & Intelligence Artificielle", "DevOps, SysAdmin & Cloud Computing", "Marketing Digital, Community Management & SEO", "Gestion de Projet Digital & Product Management"]} />
                    {errors.specialty && <p className={errorClass}>{errors.specialty}</p>}
                  </div>
                  <div className="block text-sm text-gray-300"><span>Niveau d’expérience actuel *</span>
                    <DropdownField id="experience" label="Niveau d’expérience actuel" value={experience} onChange={setExperience} isOpen={openDropdown === "experience"} onToggle={toggleDropdown} placeholder="Sélectionnez votre niveau..." options={["Débutant / Reconversion", "Étudiant / Junior", "Intermédiaire (1–3 ans)", "Confirmé (3 ans et plus)"]} />
                    {errors.experience && <p className={errorClass}>{errors.experience}</p>}
                  </div>
                  <label className="block text-sm text-gray-300">Vos attentes et objectifs pour ce stage
                    <textarea value={objectives} onChange={(event) => setObjectives(event.target.value)} rows={4} placeholder="Quelles compétences souhaitez-vous acquérir ou consolider chez PAPO ?" className={`${inputClass} resize-y`} />
                    {errors.objectives && <p className={errorClass}>{errors.objectives}</p>}
                  </label>
                  <Navigation onBack={() => goTo(1)} />
                </form>
              )}

              {isInternship && step === 3 && (
                <form onSubmit={(event) => {
                  event.preventDefault();
                  if (validateStep({ city, sector, modality, duration, startDate, residence })) goTo(4);
                }} className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="block text-sm text-gray-300"><span>Ville de stage souhaitée *</span>
                    <DropdownField id="city" label="Ville de stage souhaitée" value={city} onChange={setCity} isOpen={openDropdown === "city"} onToggle={toggleDropdown} placeholder="Choisir la ville..." options={["Yaoundé", "Douala"]} />
                    {errors.city && <p className={errorClass}>{errors.city}</p>}
                  </div>
                  <label className="block text-sm text-gray-300">Secteur / Quartier / Zone souhaitée *
                    <input value={sector} onChange={(event) => setSector(event.target.value)} placeholder="Ex: Bastos, Centre-ville, Akwa..." className={inputClass} />
                    {errors.sector && <p className={errorClass}>{errors.sector}</p>}
                  </label>
                  <div className="block text-sm text-gray-300"><span>Modalité de stage souhaitée *</span>
                    <DropdownField id="modality" label="Modalité de stage souhaitée" value={modality} onChange={setModality} isOpen={openDropdown === "modality"} onToggle={toggleDropdown} placeholder="Choisir une modalité..." options={["Présentiel", "Télétravail / À distance (Full Remote)", "Hybride"]} />
                  </div>
                  <div className="block text-sm text-gray-300"><span>Durée souhaitée *</span>
                    <DropdownField id="duration" label="Durée souhaitée" value={duration} onChange={setDuration} isOpen={openDropdown === "duration"} onToggle={toggleDropdown} placeholder="Choisir une durée..." options={["1 mois", "2 mois", "3 mois", "6 mois"]} />
                  </div>
                  <label className="block text-sm text-gray-300">Date de début / Disponibilité *
                    <input type="date" value={startDate} min={new Date().toISOString().split("T")[0]} onChange={(event) => setStartDate(event.target.value)} className={`${inputClass} scheme-dark`} />
                    {errors.startDate && <p className={errorClass}>{errors.startDate}</p>}
                  </label>
                  <label className="block text-sm text-gray-300">Lieu de résidence actuel *
                    <input value={residence} onChange={(event) => setResidence(event.target.value)} placeholder="Ex: Yaoundé (Bastos), Douala (Deido)..." className={inputClass} />
                    {errors.residence && <p className={errorClass}>{errors.residence}</p>}
                  </label>
                  <div className="sm:col-span-2"><Navigation onBack={() => goTo(2)} /></div>
                </form>
              )}

              {isInternship && step === 4 && (
                <form onSubmit={(event) => {
                  event.preventDefault();
                  if (validateStep({ firstName, lastName, email, phone, gender })) goTo(5);
                }} className="mt-5 grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm text-gray-300">Prénom *
                    <input value={firstName} onChange={(event) => setFirstName(event.target.value)} autoComplete="given-name" className={inputClass} />
                    {errors.firstName && <p className={errorClass}>{errors.firstName}</p>}
                  </label>
                  <label className="block text-sm text-gray-300">Nom *
                    <input value={lastName} onChange={(event) => setLastName(event.target.value)} autoComplete="family-name" className={inputClass} />
                    {errors.lastName && <p className={errorClass}>{errors.lastName}</p>}
                  </label>
                  <label className="block text-sm text-gray-300">Adresse Email *
                    <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" placeholder="nom@exemple.com" className={inputClass} />
                    {errors.email && <p className={errorClass}>{errors.email}</p>}
                  </label>
                  <label className="block text-sm text-gray-300">Téléphone *
                    <div className="mt-2 flex rounded-xl border border-white/10 bg-white/4 focus-within:border-[var(--papo-green)]">
                      <span className="border-r border-white/10 px-3 py-3 text-sm text-gray-400">🇨🇲</span>
                      <input value={phone} onChange={(event) => setPhone(event.target.value)} type="tel" inputMode="tel" placeholder="6XX XXX XXX" className="w-full bg-transparent px-3 py-3 text-sm outline-none" />
                    </div>
                    {errors.phone && <p className={errorClass}>{errors.phone}</p>}
                  </label>
                  <div className="block text-sm text-gray-300"><span>Sexe *</span>
                    <DropdownField id="gender" label="Sexe" value={gender} onChange={setGender} isOpen={openDropdown === "gender"} onToggle={toggleDropdown} placeholder="Sélectionnez..." options={["Masculin", "Féminin", "Autre / Je préfère ne pas préciser"]} />
                    {errors.gender && <p className={errorClass}>{errors.gender}</p>}
                  </div>
                  <label className="block text-sm text-gray-300 sm:col-span-2">Photo d’identité ou photo de profil (optionnel)
                    <span className="mt-2 flex h-12.5 items-center gap-3 rounded-xl border border-dashed border-white/15 bg-white/2 px-3 text-xs text-gray-400">
                      <Upload className="h-4 w-4 shrink-0" />
                      <span className="truncate">{photoName || "Aucun fichier choisi"}</span>
                      <input type="file" accept="image/*" onChange={(event: ChangeEvent<HTMLInputElement>) => setPhotoName(event.target.files?.[0]?.name ?? "")} className="absolute h-px w-px opacity-0" />
                    </span>
                  </label>
                  <div className="sm:col-span-2"><Navigation onBack={() => goTo(3)} nextLabel="Vérifier mon récapitulatif" /></div>
                </form>
              )}

              {isInternship && step === 5 && (
                <div className="mt-5">
                  <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/25 px-5 text-sm">
                    {[
                      ["Formule choisie", internshipTypes.find((item) => item.id === internshipType)?.title],
                      ["Frais de dossier", `${applicationFee} XAF`],
                      ...(internshipType === "academic"
                        ? [
                            ["Établissement", institution],
                            ["Diplôme visé", degree],
                            ["Niveau d’études", academicLevel],
                            ["Objectif du stage", academicObjective],
                            ["Sujet de recherche / Thème", researchTopic],
                          ]
                        : [
                            ["Domaine / Spécialité", specialty],
                            ["Niveau d’expérience", experience],
                            ["Objectifs", objectives || "Non renseigné"],
                          ]),
                      ["Ville souhaitée", city],
                      ["Secteur souhaité", sector],
                      ["Modalité", modality],
                      ["Durée", duration],
                      ["Disponibilité", startDate],
                      ["Résidence actuelle", residence],
                      ["Nom complet", `${firstName} ${lastName}`],
                      ["Email", email],
                      ["Téléphone", `+237 ${phone}`],
                      ["Sexe", gender],
                      ["Photo candidat", photoName || "Non fournie"],
                    ].map(([label, value]) => (
                      <div key={label} className="grid grid-cols-[130px_1fr] gap-3 py-3 sm:grid-cols-[180px_1fr]">
                        <span className="text-xs text-gray-500">{label}</span>
                        <span className="text-right text-sm text-gray-200">{value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex items-center justify-between gap-3">
                    <button type="button" onClick={() => goTo(4)} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm text-gray-200"><ChevronLeft className="h-4 w-4" /> Modifier</button>
                    <button type="button" onClick={() => goTo(6)} className="inline-flex items-center gap-2 rounded-xl bg-[var(--papo-orange)] px-5 py-3 text-sm font-semibold text-[var(--papo-background)]">Procéder au paiement <ChevronRight className="h-4 w-4" /></button>
                  </div>
                </div>
              )}

              {isInternship && step === 6 && (
                <div className="mt-5">
                  <div className="rounded-2xl border border-white/10 bg-white/25 p-5">
                    <p className="text-xs text-gray-400">Frais de dossier {internshipType === "academic" ? "Stage Académique" : "Stage Professionnel"}</p>
                    <p className="mt-2 text-2xl font-bold text-white">{applicationFee} <span className="text-sm text-gray-400">XAF</span></p>
                  </div>
                  <fieldset className="mt-5">
                    <legend className="text-sm text-gray-300">Mode de paiement *</legend>
                    <div className="mt-2 grid grid-cols-2 gap-3">
                      {(["MTN Mobile Money", "Orange Money"] as const).map((method) => (
                        <button key={method} type="button" aria-pressed={paymentMethod === method} onClick={() => setPaymentMethod(method)} className={paymentMethodClass(method, paymentMethod === method)}>{method}</button>
                      ))}
                    </div>
                  </fieldset>
                  <label className="mt-5 block text-sm text-gray-300">Numéro de téléphone de paiement *
                    <div className="mt-2 flex rounded-xl border border-white/10 bg-white/4 focus-within:border-[var(--papo-green)]">
                      <span className="border-r border-white/10 px-3 py-3 text-sm text-gray-400">🇨🇲</span>
                      <input value={paymentPhone} onChange={(event) => { setPaymentPhone(event.target.value); setPaymentError(""); }} type="tel" inputMode="tel" placeholder="6XX XXX XXX" className="w-full bg-transparent px-3 py-3 text-sm outline-none" />
                    </div>
                    {paymentError && <p className={errorClass}>{paymentError}</p>}
                    <p className="mt-2 text-xs text-gray-500">Un prompt USSD ou une notification de paiement sera envoyé sur ce numéro.</p>
                  </label>
                  <div className="mt-6 flex items-center justify-between gap-3">
                    <button type="button" onClick={() => goTo(5)} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm text-gray-200"><ChevronLeft className="h-4 w-4" /> Retour</button>
                    <button type="button" disabled={paymentStatus === "processing"} onClick={() => {
                      if (!paymentPhone.trim()) {
                        setPaymentError("Indiquez un numéro pour le paiement.");
                        return;
                      }
                      if (!/^6\d{8}$/.test(paymentPhone.replace(/\s/g, ""))) {
                        setPaymentError("Saisissez un numéro camerounais valide commençant par 6.");
                        return;
                      }
                      setPaymentError("");
                      setPaymentStatus("processing");
                      window.setTimeout(() => {
                        setApplicationReference(`TSEA-STAGE-${String(Date.now()).slice(-8)}`);
                        setPaymentStatus("success");
                        goTo(7);
                      }, 700);
                    }} className="inline-flex items-center gap-2 rounded-xl bg-[var(--papo-orange)] px-5 py-3 text-sm font-semibold text-[var(--papo-background)] disabled:cursor-not-allowed disabled:opacity-60">
                      {paymentStatus === "processing" ? "Traitement..." : `Valider & Payer ${applicationFee} XAF`} <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {isInternship && step === 7 && (
                <div className="mt-8 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--papo-green)]/15 text-[var(--papo-green)]">
                    <Check className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold">Paiement confirmé</h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-400">
                    Votre candidature pour le stage professionnel a été enregistrée. La confirmation et les prochaines étapes seront envoyées à <span className="text-white">{email}</span>.
                  </p>
                  <div className="mt-6 rounded-2xl border border-white/10 bg-white/25 p-4 text-sm">
                    <p className="text-gray-400">Référence de dossier</p>
                    <p className="mt-1 font-semibold text-[var(--papo-orange)]">{applicationReference}</p>
                  </div>
                  <button type="button" onClick={closeModal} className="mt-6 rounded-xl bg-[var(--papo-orange)] px-6 py-3 text-sm font-semibold text-[var(--papo-background)]">Terminer</button>
                </div>
              )}

              {!isInternship && !isProject && !isTraining && !isTalent && !isExpert && step < 3 && (
                <form onSubmit={(event) => {
                  event.preventDefault();
                  setStep(step + 1);
                }} className="mt-6">
                  {step === 1 && (
                    <textarea value={request} onChange={(event) => setRequest(event.target.value)} rows={5} required placeholder="Décrivez votre besoin..." className={`${inputClass} resize-y`} />
                  )}
                  {step === 2 && (
                    <div className="space-y-4">
                      <input value={name} onChange={(event) => setName(event.target.value)} required placeholder="Nom complet" className={inputClass} />
                      <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" required placeholder="Adresse e-mail" className={inputClass} />
                    </div>
                  )}
                  <div className="mt-6 flex justify-end">
                    <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-[var(--papo-orange)] px-5 py-3 text-sm font-semibold text-[var(--papo-background)]">{step === 1 ? "Continuer" : "Vérifier"} <ChevronRight className="h-4 w-4" /></button>
                  </div>
                </form>
              )}

              {!isInternship && !isProject && !isTraining && !isTalent && !isExpert && step === 3 && (
                <div className="mt-6 text-sm">
                  <p className="rounded-2xl border border-white/10 bg-white/5 p-4 text-gray-300"><span className="font-semibold text-[var(--papo-orange)]">{selectedAction.label}</span><br /><br />{request}<br /><br />{name} · {email}</p>
                  <Link href={`mailto:contact@te-sea.com?subject=${encodeURIComponent(selectedAction.label)}&body=${encodeURIComponent(`${request}\n\nNom : ${name}\nE-mail : ${email}`)}`} onClick={closeModal} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[var(--papo-orange)] px-5 py-3 font-semibold text-[var(--papo-background)]"><Check className="h-4 w-4" /> Envoyer par e-mail</Link>
                </div>
              )}
            </div>
          </section>
        </div>
      )}
    </>
  );
}
