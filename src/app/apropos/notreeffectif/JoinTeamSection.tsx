import Image from "next/image";
import Link from "next/link";

export const JoinTeamSection = () => {
  return (
    <div className="w-full bg-[var(--papo-background)] text-white">
      <section
        aria-labelledby="join-team-title"
        className="relative overflow-hidden py-16 sm:py-20 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/4 h-80 w-80 -translate-y-1/2 rounded-full bg-[var(--papo-green)]/10 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-2 shadow-2xl">
                <Image
                  src="/images/herosections/notreeffectif.jpg"
                  alt="Équipe PAPO Incubator au travail"
                  width={1200}
                  height={800}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-72 w-full rounded-2xl object-cover sm:h-96"
                />
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-gray-300">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--papo-green)]" />
                <span>Membres de l&apos;équipe</span>
              </div>

              <h2
                id="join-team-title"
                className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-tight"
              >
                Rejoignez notre équipe d&apos;experts
              </h2>

              <p className="text-sm leading-relaxed text-gray-300 sm:text-base">
                Rejoignez notre équipe d&apos;experts et mettez vos compétences à
                profit dans un environnement collaboratif où l&apos;innovation,
                la croissance professionnelle et des responsabilités
                significatives contribuent à créer un succès commercial durable.
              </p>

              <ul className="space-y-3 pt-1">
                <li className="flex items-center gap-3 text-sm font-semibold text-white">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 shrink-0 text-[var(--papo-green)]"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Opportunités de carrière axées sur la croissance</span>
                </li>
                <li className="flex items-center gap-3 text-sm font-semibold text-white">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 shrink-0 text-[var(--papo-green)]"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Culture de soutien et de collaboration</span>
                </li>
              </ul>

              <div className="pt-2">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-4 rounded-full border border-[var(--papo-green)]/40 bg-white/[0.03] py-2 pr-2 pl-6 text-sm font-semibold text-white transition hover:border-[var(--papo-green)] hover:bg-[var(--papo-green)]/10"
                >
                  <span>Rejoindre notre équipe</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--papo-green)] text-[var(--papo-background)] transition group-hover:translate-x-0.5">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5"
                    >
                      <polyline points="13 17 18 12 13 7" />
                      <polyline points="6 17 11 12 6 7" />
                    </svg>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="newsletter-banner-title"
        className="w-full border-t-4 border-[var(--papo-green)] bg-[var(--papo-orange)] py-10 text-[var(--papo-background)] sm:py-12"
      >
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="flex items-start gap-4 sm:items-center">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--papo-background)]/10 text-[var(--papo-background)]">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path d="M12 22c1.1 0 2-.9 2-2h-4a2 2 0 0 0 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
              </svg>
            </div>
            <div>
              <h3
                id="newsletter-banner-title"
                className="text-xl font-bold tracking-tight text-[var(--papo-background)] sm:text-2xl"
              >
                Abonnez-vous à notre newsletter
              </h3>
              <p className="mt-1 text-xs font-medium text-[var(--papo-background)]/80 sm:text-sm">
                Inscrivez-vous à notre newsletter pour plus d&apos;actualités sur
                le conseil !
              </p>
            </div>
          </div>

          <div className="w-full max-w-md">
            <div className="flex items-center rounded-full bg-[var(--papo-background)] p-1.5 shadow-lg">
              <label htmlFor="team-newsletter-email" className="sr-only">
                Entrez votre e-mail
              </label>
              <input
                id="team-newsletter-email"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="Entrez votre e-mail"
                className="w-full bg-transparent px-5 py-2.5 text-sm text-white outline-none placeholder:text-gray-400"
              />
              <button
                type="button"
                aria-label="Inscription à la newsletter bientôt disponible"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--papo-orange)] text-[var(--papo-background)] transition hover:brightness-110 active:scale-95"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                >
                  <path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default JoinTeamSection;
