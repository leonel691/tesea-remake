import Link from "next/link";
import HeroBackgroundImage from "../../../components/HeroBackgroundImage";

export const TeamHero = () => {
  return (
    <section
      aria-labelledby="team-hero-title"
      className="relative w-full overflow-hidden border-b border-white/10 bg-[var(--papo-background)] py-28 text-white sm:py-32 lg:py-44"
    >
      <HeroBackgroundImage
        src="/images/herosections/notreeffectif.jpg"
        alt="Membres de l'équipe PAPO"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[var(--papo-green)]/10 blur-3xl"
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
              <li aria-hidden="true" className="text-[var(--papo-green)]">
                •
              </li>
              <li className="text-[var(--papo-green)]" aria-current="page">
                NOTRE ÉQUIPE
              </li>
            </ol>
          </nav>

          <h1
            id="team-hero-title"
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Notre <span className="text-[var(--papo-green)]">Équipe</span>
          </h1>
        </div>
      </div>
    </section>
  );
};

export default TeamHero;
