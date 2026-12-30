import Link from "next/link";
import Image from "next/image";
import Navbar from "./Navbar";
import Footer from "./Footer";
import type { PoleContent } from "../data/poles-content";
import { polesContent } from "../data/poles-content";

export default function PolePageLayout({ pole }: { pole: PoleContent }) {
  const otherPoles = polesContent.filter((item) => item.slug !== pole.slug);

  return (
    <div className="min-h-screen bg-[var(--papo-background)] text-white">
      <Navbar />
      <section className="relative w-full overflow-hidden border-b border-white/10 pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full blur-3xl"
          style={{ backgroundColor: `${pole.accent}1A` }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -bottom-24 h-104 w-120 rounded-full blur-3xl"
          style={{ backgroundColor: `${pole.accent}14` }}
        />

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-7">
            <nav
              aria-label="Fil d'Ariane"
              className="text-xs font-semibold tracking-[0.2em] uppercase"
            >
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <li>
                  <Link
                    href="/"
                    className="text-gray-400 transition-colors hover:text-white"
                  >
                    Accueil
                  </Link>
                </li>
                <li aria-hidden="true" className="text-gray-600">
                  /
                </li>
                <li className="text-gray-400">Nos pôles</li>
                <li aria-hidden="true" className="text-gray-600">
                  /
                </li>
                <li style={{ color: pole.accent }} aria-current="page">
                  Pôle {pole.number}
                </li>
              </ol>
            </nav>

            <p
              className="text-xs font-bold uppercase tracking-[0.22em]"
              style={{ color: pole.accent }}
            >
              Pôle {pole.number} • {pole.name}
            </p>
            <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
              {pole.titre}
            </h1>
            <p className="max-w-xl text-base leading-7 text-gray-300">
              {pole.intro}
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[var(--papo-ink)] transition hover:brightness-95"
              style={{ backgroundColor: pole.accent }}
            >
              Parler à ce pôle
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/3 p-2">
              <Image
                fill
                src={pole.image}
                alt=""
                className="rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
          Ce que nous faisons
        </p>
        <h2 className="max-w-2xl text-3xl font-bold tracking-tight">
          {pole.description}
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {pole.services.map((service) => (
            <article
              key={service.titre}
              className="rounded-2xl border border-white/10 bg-white/3 p-6"
            >
              <h3 className="text-lg font-semibold">{service.titre}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-400">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-[var(--papo-palette-0b0f1c)]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-bold tracking-tight">Notre méthode</h2>
            <p className="mt-4 text-sm leading-6 text-gray-400">
              Un parcours clair, de la compréhension du besoin jusqu’à la mise
              en œuvre, avec des livrables à chaque étape.
            </p>
          </div>
          <ol className="lg:col-span-7 space-y-4">
            {pole.approach.map((step, index) => (
              <li
                key={step}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[var(--papo-surface-raised)] p-5"
              >
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-[var(--papo-ink)]"
                  style={{ backgroundColor: pole.accent }}
                >
                  {index + 1}
                </span>
                <p className="pt-1 text-sm font-medium text-gray-200">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="mb-8 text-2xl font-bold">Les autres pôles</h2>
        <div className="grid gap-5 sm:grid-cols-3">
          {otherPoles.map((item) => (
            <Link
              key={item.slug}
              href={`/poles/${item.slug}`}
              className="rounded-2xl border border-white/10 bg-white/3 p-5 transition hover:border-[var(--papo-green)]/50"
            >
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-gray-500">
                Pôle {item.number}
              </p>
              <h3 className="mt-2 text-lg font-semibold">{item.titre}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-400">
                {item.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
