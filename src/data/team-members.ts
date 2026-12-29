export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  image: string;
  email: string;
  linkedin?: string;
  github?: string;
  isTechLead?: boolean;
  bio: string;
  experience: string;
  stats: [string, string];
  skills: { name: string; proficiency: number }[];
};

const fullstackSkills = [
  { name: "Frontend (React, TS, Next)", proficiency: 90 },
  { name: "Backend & APIs (Node, PostgreSQL)", proficiency: 80 },
  { name: "Architecture & DevOps", proficiency: 90 },
  { name: "Code Quality & Testing", proficiency: 85 },
];

export const teamMembers: TeamMember[] = [
  {
    slug: "aboubakar-nkouandou",
    name: "Aboubakar NKOUANDOU",
    role: "Tech Lead / Lead Developer",
    image: "/images/notreeffectifs/aboubakar-nkouandou.webp",
    email: "aboubakar-nkouandou@te-sea.com",
    isTechLead: true,
    bio: "CTO & Architecte Cloud / DevOps, Aboubakar associe vision stratégique et expertise terrain. Il accompagne la modernisation d’infrastructures, l’automatisation des cycles de livraison et l’adoption de solutions cloud résilientes, sécurisées et évolutives.",
    experience: "10 ans",
    stats: ["6K+", "1K+"],
    skills: fullstackSkills,
  },
  {
    slug: "yan-gongang",
    name: "YAN GONGANG",
    role: "Fullstack Developer",
    image: "/images/notreeffectifs/yan-gongang.webp",
    email: "yan-gongang@te-sea.com",
    bio: "Développeur Fullstack, Yan intervient sur la création d’applications web, du front-end au back-end. Il contribue à réaliser des fonctionnalités adaptées aux besoins des projets.",
    experience: "10 ans",
    stats: ["6K+", "1K+"],
    skills: fullstackSkills,
  },
  {
    slug: "harlette-denebeye",
    name: "Harlette DENEBEYE",
    role: "AI Specialist & Data Scientist",
    image: "/images/notreeffectifs/herlette-denebeye.webp",
    email: "harlette-denebeye@te-sea.com",
    bio: "Spécialiste en intelligence artificielle et data science, Harlette contribue à l’analyse et à la valorisation des données au sein de projets numériques et technologiques.",
    experience: "7 ans",
    stats: ["100+", "90+"],
    skills: [
      { name: "Design", proficiency: 80 },
      { name: "Development", proficiency: 70 },
      { name: "Machine Learning", proficiency: 90 },
      { name: "Machine Learning avec Python", proficiency: 90 },
    ],
  },
  {
    slug: "pafing-djine",
    name: "Pafing DJINE",
    role: "Senior Fullstack Developer",
    image: "/images/notreeffectifs/pafing-djine.webp",
    email: "pafing-djine@te-sea.com",
    bio: "Pafing est développeur Fullstack au sein de PAPO Incubator. Spécialisé dans la conception d’applications web et mobiles, il intervient sur le cycle de développement, de l’architecture des données et des API à l’intégration des interfaces.",
    experience: "3 ans",
    stats: ["6K+", "1K+"],
    skills: [
      { name: "UI/UX Design", proficiency: 90 },
      { name: "REST API / FAST API", proficiency: 90 },
      { name: "NodeJS, TS, Java, Python", proficiency: 90 },
      { name: "Flutter, React Natif", proficiency: 80 },
      { name: "Supabase, Firebase, MongoDB, PostgreSQL", proficiency: 80 },
    ],
  },
  {
    slug: "vianney-kengne",
    name: "Vianney KENGNE",
    role: "Frontend Engineer",
    image: "/images/notreeffectifs/vianney-kegne.webp",
    email: "vianney-kengne@te-sea.com",
    bio: "Frontend Engineer, Vianney contribue à la conception et à l’intégration d’interfaces web adaptées aux besoins des utilisateurs et des projets.",
    experience: "10 ans",
    stats: ["6K+", "1K+"],
    skills: fullstackSkills,
  },
  {
    slug: "ruxel-djeutchou",
    name: "Ruxel DJEUTCHOU",
    role: "Fullstack Developer",
    image: "/images/notreeffectifs/ruxel-djeutchou.webp",
    email: "ruxel-djeutchou@te-sea.com",
    bio: "Ruxel est développeur et ingénieur logiciel au sein de l’équipe technique de PAPO Incubator. Il participe à la conception, au développement et à la maintenance d’applications web et mobiles, ainsi qu’au développement backend et des API.",
    experience: "3 ans",
    stats: ["6K+", "1K+"],
    skills: [
      { name: "Développement Web & Mobile", proficiency: 90 },
      { name: "Développement Backend", proficiency: 90 },
      { name: "APIs et bases de données", proficiency: 80 },
    ],
  },
  {
    slug: "rachelle-momo",
    name: "Rachelle MOMO",
    role: "Brand Designer",
    image: "/images/notreeffectifs/rachelle-momo.webp",
    email: "rachelle-momo@te-sea.com",
    bio: "Brand Designer, Rachelle contribue à la création d’identités visuelles et à la cohérence de l’expérience de marque, en accompagnant les projets de la recherche à la conception.",
    experience: "10 ans",
    stats: ["6K+", "1K+"],
    skills: [
      { name: "UI/UX Design", proficiency: 85 },
      { name: "Prototyping & Wireframing", proficiency: 80 },
      { name: "Design System & Figma", proficiency: 85 },
      { name: "User Research", proficiency: 82 },
    ],
  },
  {
    slug: "ravel-nghomsi",
    name: "Ravel NGHOMSI",
    role: "DevOps & Cloud Engineer",
    image: "/images/notreeffectifs/ravel-nghomsi.webp",
    email: "ravel-nghomsi@te-sea.com",
    bio: "Ingénieur DevOps & Cloud, Ravel contribue à la mise en place d’environnements cloud, à l’automatisation des déploiements et à l’accompagnement des projets numériques.",
    experience: "3 ans",
    stats: ["6K+", "1K+"],
    skills: [
      { name: "Design", proficiency: 80 },
      { name: "Development", proficiency: 90 },
      { name: "Marketing", proficiency: 70 },
      { name: "Business Strategy", proficiency: 85 },
    ],
  },
  {
    slug: "roslyne-chella",
    name: "Roslyne CHELLA",
    role: "Mobile App Developer",
    image: "/images/notreeffectifs/roslyne-chella.webp",
    email: "roslyne-chella@te-sea.com",
    bio: "Roslyne Chella exerce en tant que développeuse au sein de PAPO Incubator. Elle conçoit et développe des solutions numériques et des applications web et mobiles, et participe à l’accompagnement de jeunes développeurs et stagiaires.",
    experience: "4 ans",
    stats: ["10+", "9+"],
    skills: [
      { name: "Design", proficiency: 80 },
      { name: "Development", proficiency: 90 },
      { name: "Marketing", proficiency: 60 },
      { name: "Business Strategy", proficiency: 80 },
    ],
  },
];
