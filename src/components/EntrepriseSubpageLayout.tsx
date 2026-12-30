"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import HeroBackgroundImage from "./HeroBackgroundImage";

export default function EntrepriseSubpageLayout({
  title,
  description,
  children,
  breadcrumbSection = "À propos",
  eyebrow = "À propos de PAPO",
  ctaHref = "/contact",
  ctaLabel = "Parlons de votre projet",
  heroImage,
  heroImageAlt,
}: {
  title: string;
  description: string;
  children: ReactNode;
  breadcrumbSection?: string;
  eyebrow?: string;
  ctaHref?: string;
  ctaLabel?: string;
  heroImage?: string;
  heroImageAlt?: string;
}) {
  return (
    <div className="min-h-screen bg-[var(--papo-background)] text-white">
      <Navbar />
      <main>
        <section className="relative overflow-hidden border-b border-white/10 px-4 pb-14 pt-28 sm:px-6 sm:pb-16 sm:pt-32 lg:px-12 lg:pb-20 lg:pt-36">
          {heroImage && (
            <HeroBackgroundImage
              src={heroImage}
              alt={heroImageAlt ?? ""}
            />
          )}
          <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[var(--papo-green)]/[0.07] blur-3xl" />
          <div className="relative mx-auto max-w-7xl">
            <nav aria-label="Fil d’Ariane" className="mb-8 text-sm text-gray-400">
              <Link href="/" className="transition-colors hover:text-white">Accueil</Link>
              <span aria-hidden="true" className="px-2 text-[var(--papo-orange)]">/</span>
              <span>{breadcrumbSection}</span>
              <span aria-hidden="true" className="px-2 text-[var(--papo-orange)]">/</span>
              <span aria-current="page" className="text-white">{title}</span>
            </nav>
            <div className="max-w-3xl">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-[var(--papo-green)]">{eyebrow}</p>
              <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-gray-300 sm:text-lg sm:leading-8">{description}</p>
              {ctaLabel === "Parlons de votre projet" ? (
                <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(
                      new Event("te-sea:open-project-help"),
                    )
                  }
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--papo-green)] px-6 py-3 text-sm font-bold text-[var(--papo-ink)] transition hover:brightness-95"
                >
                  {ctaLabel}<span aria-hidden="true">→</span>
                </button>
              ) : (
                <Link href={ctaHref} className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--papo-green)] px-6 py-3 text-sm font-bold text-[var(--papo-ink)] transition hover:brightness-95">
                  {ctaLabel}<span aria-hidden="true">→</span>
                </Link>
              )}
            </div>
          </div>
        </section>
        {children}
      </main>
      <Footer />
    </div>
  );
}
