import Image from "next/image";
import Link from "next/link";

const pillars = [
  {
    title: "Entreprise — Mission",
    description:
      "Fournir des solutions pratiques qui favorisent une croissance durable.",
    points: [
      "Solutions stratégiques axées client",
      "Amélioration mesurable",
    ],
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
  {
    title: "Notre — Vision",
    description:
      "Devenir un partenaire mondial de premier plan pour les entreprises modernes.",
    points: [
      "Leadership sur le marché",
      "Excellence de classe mondiale",
    ],
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    title: "Entreprise — Valeurs",
    description:
      "L'intégrité, l'innovation et l'engagement guident tout ce que nous faisons.",
    points: [
      "Amélioration continue",
      "Pratiques éthiques",
    ],
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

export const MissionVisionValuesSection = () => {
  return (
    <section
      aria-labelledby="mission-vision-title"
      className="relative w-full overflow-hidden border-t border-white/10 bg-[#070a14] py-20 text-white sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#8AE856]/30 bg-[#8AE856]/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#8AE856]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8AE856]" />
              <span>Mission et Vision</span>
            </div>

            <h2
              id="mission-vision-title"
              className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-tight"
            >
              Notre mission,{" "}
              <span className="text-[#8AE856]">vision et valeurs</span>
            </h2>

            <p className="max-w-lg text-sm leading-relaxed text-gray-300 sm:text-base">
              Découvrez nos stratégies innovantes qui aident les entreprises à
              améliorer leurs opérations, accroître leur rentabilité et atteindre
              une croissance à long terme dans un monde digital.
            </p>

            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#8AE856] px-7 py-3.5 text-xs font-bold tracking-wider text-[#070a14] uppercase transition hover:bg-[#a3f576] sm:text-sm"
              >
                <span>Nous Contacter</span>
                <span aria-hidden="true">»</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#8AE856]/20 bg-white/[0.03] p-2 shadow-2xl">
              <Image
                src="/images/mission-infrastructure.jpg"
                alt="Infrastructure technique et industrielle Te-Sea"
                width={1200}
                height={800}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-64 w-full rounded-2xl object-cover sm:h-80"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0b1021] p-7 shadow-xl transition hover:border-[#8AE856]/40"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8AE856]/15 text-[#8AE856]">
                  {pillar.icon}
                </div>

                <h3 className="mt-5 text-lg font-bold text-white">
                  {pillar.title}
                </h3>

                <p className="mt-2.5 text-xs leading-relaxed text-gray-400 sm:text-sm">
                  {pillar.description}
                </p>
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-xs font-medium text-gray-200 sm:text-sm">
                {pillar.points.map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4 shrink-0 text-[#8AE856]"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissionVisionValuesSection;
