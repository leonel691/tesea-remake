export interface Talent {
  id: string;
  name: string;
  role: string;
  city: string;
  pole: string;
  category: "Stagiaires" | "Formations" | "Développeurs" | "Designers & UX";
  status: "À l'écoute" | "Disponible";
  experience: string;
  extraStat?: string;
  testimonial: string;
  skills: string[];
  extraSkillsCount?: number;
  avatar: string;
  linkedinUrl: string;
  githubUrl: string;
}

export const talents: Talent[] = [
  {
    id: "1",
    name: "Toukem Maguy",
    role: "Data IA",
    city: "Douala",
    pole: "Pôle 02 - Ingénierie",
    category: "Développeurs",
    status: "À l'écoute",
    experience: "4 ans d'exp.",
    testimonial:
      "Grâce à mon incubation chez Te-Sea, j'ai développé des compétences techniques et une vraie rigueur de travail. Cette expérience m'a ouvert la voie vers la data, où je construis aujourd'hui ma carrière d'ingénieur en data science et IA.",
    skills: ["Python", "PostgreSQL", "Data Science", "PowerBI"],
    extraSkillsCount: 1,
    avatar: "/images/talents/toukem-maguy.jpg",
    linkedinUrl: "#",
    githubUrl: "#",
  },
  {
    id: "2",
    name: "Claira",
    role: "Design UI/UX",
    city: "Yaoundé",
    pole: "Pôle 02 - Ingénierie",
    category: "Designers & UX",
    status: "Disponible",
    experience: "4 ans d'exp.",
    extraStat: "1000$",
    testimonial: "Magnifique",
    skills: ["React", "Node.js", "UI/UX Figma"],
    avatar: "/images/talents/claira.jpg",
    linkedinUrl: "#",
    githubUrl: "#",
  },
  {
    id: "3",
    name: "Jordan",
    role: "Fullstack Developer",
    city: "Yaoundé",
    pole: "Pôle 02 - Ingénierie",
    category: "Développeurs",
    status: "Disponible",
    experience: "3 ans d'exp.",
    testimonial:
      "Te-Sea m'a permis de développer mes compétences sur des projets réels, ce qui m'a bien aidé par la suite en entreprise. Travailler sur des projets concrets alors qu'on est encore étudiant aide à se projeter et à être bien préparé pour le monde l'emploi. Je recommande vivement cela pour tous.",
    skills: ["TypeScript", "Python", "PostgreSQL", "React"],
    avatar: "/images/talents/jordan.jpg",
    linkedinUrl: "#",
    githubUrl: "#",
  },
  {
    id: "4",
    name: "Ouandji fabrice",
    role: "Data & AI Engineer",
    city: "Yaoundé",
    pole: "Pôle 02 - Ingénierie",
    category: "Formations",
    status: "Disponible",
    experience: "2 ans d'exp.",
    testimonial:
      "Tout a commencé chez Te-Sea : ma première expérience professionnelle, en niveau 2. J'y ai découvert le développement en conditions réelles, en particulier avec Laravel. Aujourd'hui encore, je reviens de temps en temps y contribuer à un ou deux projets, avec le même plaisir.",
    skills: ["Python", "Data Science", "Laravel"],
    avatar: "/images/talents/ouandji-fabrice.jpg",
    linkedinUrl: "#",
    githubUrl: "#",
  },
  {
    id: "5",
    name: "ALIYATOU RACHID Oumou Tourab",
    role: "Graphics Designer & Full stack Développer",
    city: "Yaoundé",
    pole: "Pôle 02 - Ingénierie",
    category: "Designers & UX",
    status: "À l'écoute",
    experience: "2 ans d'exp.",
    testimonial:
      "Mon passage chez Te-Sea a été une expérience extrêmement enrichissante. J'y ai conçu le UI/UX design de plusieurs applications, dont ChantierConnect, de la recherche utilisateur jusqu'aux maquettes finales, en passant par le prototypage. Sous l'encadrement de M. Aboubakar et de Mme Chelia, j'ai pu élever mon niveau d'exigence et concrétiser ma vision créative dans un cadre à la fois rigoureux et bienveillant. Cet accompagnement a transformé ma façon de concevoir des produits : plus centrée sur l'utilisateur et plus orientée impact. Je recommande Te-Sea sans hésitation.",
    skills: ["React", "Node.js", "TypeScript", "UI/UX Figma"],
    extraSkillsCount: 5,
    avatar: "/images/talents/aliyatou-rachid.jpg",
    linkedinUrl: "#",
    githubUrl: "#",
  },
  {
    id: "6",
    name: "Gaëtan Lagrange BAGZE NGONGANG",
    role: "Fullstack Developer",
    city: "Yaoundé",
    pole: "Pôle 02 - Ingénierie",
    category: "Stagiaires",
    status: "À l'écoute",
    experience: "5 ans d'exp.",
    testimonial:
      "Durant mon incubation à Te-Sea Incubator j'ai acquis des compétences dans le monde du développement d'applications web et mobile dans un écosystème attrayant. Ce qui m'a permis d'avoir des opportunités dans le monde professionnel et d'avoir un carnet d'adresses important. Je conseille Te-Sea Incubator à toute personne voulant se faire former et acquérir des compétences dans le milieu de la technologie.",
    skills: ["UI/UX Figma", "React", ".NET", "Sql Server"],
    extraSkillsCount: 1,
    avatar: "/images/talents/gaetan-lagrange.jpg",
    linkedinUrl: "#",
    githubUrl: "#",
  },
];
