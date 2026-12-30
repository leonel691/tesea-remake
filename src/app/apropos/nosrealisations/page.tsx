import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import EntrepriseSubpageLayout from "../../../components/EntrepriseSubpageLayout";

export default function NosRealisationsPage() {
  return (
    <EntrepriseSubpageLayout
      title="Nos Réalisations"
      description="Découvrez les projets concrétisés par notre équipe et nos partenaires."
      breadcrumbSection="Réalisations"
      eyebrow="Réalisations"
      ctaLabel="Parlons de votre projet"
      heroImage="/images/herosections/realisation.jpg"
      heroImageAlt="Réalisations de PAPO"
    >
      <section
        aria-labelledby="projects-heading"
        className="px-4 py-16 sm:px-6 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--papo-orange)]">
              Nos projets
            </p>
            <h2
              id="projects-heading"
              className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
            >
              Des idées concrétisées.
            </h2>
          </div>

          <article className="flex max-w-md flex-col overflow-hidden rounded-3xl border border-white/10 bg-[var(--papo-surface-raised)]">
            <div className="relative mx-5 mt-5 aspect-[16/10] overflow-hidden rounded-2xl bg-[var(--papo-palette-0d1721)]">
              <Image
                src="/takymed-project.svg"
                alt="Aperçu illustré de l’application TakyMed et de ses rappels de médicaments"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col items-start p-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--papo-orange)]">
                Application web et mobile
              </p>
              <h3 className="mt-3 text-2xl font-bold sm:text-3xl">TakyMed</h3>
              <p className="mt-2 text-sm text-gray-400">Client : Takymed</p>
              <p className="mt-5 flex-1 text-sm leading-6 text-gray-300 sm:text-base">
                TAKYMED veille sur vos prises de médicaments : rappels par SMS,
                WhatsApp, appel ou notification, au bon moment, où que vous
                soyez.
              </p>
              <Link
                href="https://takymed.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--papo-green)] px-5 py-3 text-sm font-bold text-[var(--papo-ink)] transition hover:brightness-95"
              >
                Voir le projet
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </article>
        </div>
      </section>
    </EntrepriseSubpageLayout>
  );
}
