import Image from "next/image";
import Link from "next/link";

export const TeamHero = () => {
  return (
    <section
      aria-labelledby="team-hero-title"
      className="relative w-full overflow-hidden border-b border-white/10 bg-[#070a14] py-28 text-white sm:py-32 lg:py-44"
    >
      <div className="absolute inset-y-0 right-0 w-full lg:w-[65%]">
        <Image
          src="/images/team-hero.jpg"
          alt="Membres de l'équipe Te-Sea en réunion"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 65vw"
          className="object-cover object-center grayscale opacity-60"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#070a14] via-[#070a14]/85 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#070a14] via-transparent to-[#070a14]/40 lg:hidden"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#8AE856]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl space-y-3">
          <nav
            aria-label="Fil d'Ariane"
            className="text-[11px] font-semibold tracking-[0.2em] uppercase"
          >
            <ol className="flex items-center space-x-2.5">
              <li>
                <Link
                  href="/#top"
                  className="text-gray-300 transition-colors hover:text-white"
                >
                  ACCUEIL
                </Link>
              </li>
              <li aria-hidden="true" className="text-[#8AE856]">
                •
              </li>
              <li className="text-[#8AE856]" aria-current="page">
                NOTRE ÉQUIPE
              </li>
            </ol>
          </nav>

          <h1
            id="team-hero-title"
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Notre <span className="text-[#8AE856]">Équipe</span>
          </h1>
        </div>
      </div>
    </section>
  );
};

export default TeamHero;
