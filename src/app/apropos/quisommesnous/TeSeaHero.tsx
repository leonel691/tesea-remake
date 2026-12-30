import HeroBackgroundImage from "../../../components/HeroBackgroundImage";

export const TeSeaHero = () => {
  return (
    <section
      aria-labelledby="tesea-hero-title"
      className="relative w-full overflow-hidden bg-[var(--papo-background)] pt-16 pb-28 text-white sm:pt-20 sm:pb-32 lg:pt-24 lg:pb-36"
    >
      <HeroBackgroundImage
        src="/images/herosections/quisommesnous.jpg"
        alt="À propos de PAPO"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[var(--papo-orange)]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-10 h-80 w-80 -translate-y-1/2 rounded-full bg-[var(--papo-orange)]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            <h1
              id="tesea-hero-title"
              className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:leading-[1.15]"
            >
              PAPO •{" "}
              <span className="text-[var(--papo-orange)]">
                Protéger, innover, co-créer
              </span>
            </h1>

            <p className="max-w-xl text-base font-semibold leading-snug text-gray-100 sm:text-lg">
              Bâtissons un havre de résilience et de souveraineté numérique pour
              vos projets informatiques.
            </p>

            <div className="max-w-2xl space-y-3.5 text-xs leading-relaxed text-gray-300 sm:text-sm">
              <p>
                L&apos;écosystème d&apos;incubation{" "}
                <strong className="font-semibold text-white">PAPO</strong>{" "}
                réunit gouvernance des données, architecture cloud souveraine,
                intelligence artificielle et ingénierie logicielle avancée.
              </p>
              <p>
                De la stratégie au déploiement en production, nos 4 pôles
                d&apos;expertise accompagnent entreprises et startups pour
                transformer chaque vision technologique en un produit
                performant, scalable et rentable.
              </p>
            </div>

            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-2 text-xs font-semibold text-gray-200 sm:text-[13px]">
              <li className="flex items-center gap-2">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 shrink-0 text-[var(--papo-orange)]"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>4 Pôles d&apos;Expertise</span>
              </li>
              <li className="flex items-center gap-2">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 shrink-0 text-[var(--papo-orange)]"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Souveraineté &amp; Sécurité 100%</span>
              </li>
              <li className="flex items-center gap-2">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 shrink-0 text-[var(--papo-orange)]"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Accélération Agile MVP</span>
              </li>
            </ul>
          </div>

          <div className="flex justify-center lg:col-span-4 lg:justify-end">
            <svg
              aria-hidden="true"
              viewBox="0 0 240 260"
              fill="none"
              className="h-52 w-52 sm:h-64 sm:w-64"
            >
              <path
                d="M95 235 C65 185, 65 120, 88 75 C105 120, 108 180, 95 235 Z"
                fill="var(--papo-palette-2563eb)"
              />
              <path
                d="M88 75 L94 235"
                stroke="var(--papo-palette-93c5fd)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M112 232 C105 165, 118 85, 148 30 C156 90, 142 170, 112 232 Z"
                fill="var(--papo-orange)"
              />
              <path
                d="M148 30 L112 232"
                stroke="var(--papo-palette-fed7aa)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M128 232 C135 170, 155 100, 185 50 C182 110, 162 180, 128 232 Z"
                fill="var(--papo-palette-fbbf24)"
              />
              <path
                d="M185 50 L128 232"
                stroke="var(--papo-palette-fef3c7)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M142 234 C162 185, 188 135, 212 95 C202 150, 176 198, 142 234 Z"
                fill="var(--papo-palette-34d399)"
              />
              <path
                d="M212 95 L142 234"
                stroke="var(--papo-palette-a7f3d0)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M148 25 L151 33 L159 36 L151 39 L148 47 L145 39 L137 36 L145 33 Z"
                fill="var(--papo-orange)"
              />
            </svg>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 w-full overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          className="h-10 w-full sm:h-14"
        >
          <path
            d="M0,25 C360,55 720,5 1080,32 C1260,45 1380,35 1440,28 L1440,70 L0,70 Z"
            fill="var(--papo-orange)"
            fillOpacity="0.22"
          />
          <path
            d="M0,45 C400,65 850,25 1440,52 L1440,70 L0,70 Z"
            fill="var(--papo-surface)"
          />
        </svg>
      </div>
    </section>
  );
};

export default TeSeaHero;
