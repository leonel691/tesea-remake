"use client";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import { articles } from "../../data/articles";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import HeroBackgroundImage from "../../components/HeroBackgroundImage";

const categoryLabels = [
  "Tous",
  "Formations",
  "Incubation",
  "Tech & Innovation",
  "Événements",
] as const;

export default function ActualitesPage() {
  const [activeCategory, setActiveCategory] = useState<string>("Tous");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = categoryLabels.map((label) => ({
    label,
    count:
      label === "Tous"
        ? articles.length
        : articles.filter((article) => article.category === label).length,
  }));

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      activeCategory === "Tous" || article.category === activeCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      query === "" ||
      article.title.toLowerCase().includes(query) ||
      article.excerpt.toLowerCase().includes(query) ||
      article.author.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  const featuredArticle =
    activeCategory === "Tous" && searchQuery.trim() === ""
      ? filteredArticles.find((article) => article.featured)
      : undefined;

  const gridArticles = featuredArticle
    ? filteredArticles.filter((article) => article.id !== featuredArticle.id)
    : filteredArticles;
  return (
    <section className="">
      <Navbar />
      <section
        aria-labelledby="blog-hero-title"
        className="relative w-full overflow-hidden border-b border-white/10 bg-[var(--papo-background)] py-16 sm:py-20 lg:py-30 text-white"
      >
        <HeroBackgroundImage
          src="/images/herosections/actualité.jpg"
          alt="Actualités et articles PAPO"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-72 w-xl -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--papo-orange)]/10 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h1
            id="blog-hero-title"
            className="text-4xl mt-5 font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Blog
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-gray-300 sm:text-lg">
            Découvrez nos dernières actualités, analyses technologiques, retours
            d’expérience et opportunités d’incubation.
          </p>

          <form className="mx-auto mt-8 max-w-lg">
            <div className="flex items-center rounded-full border border-white/10 bg-white/4 p-1.5 shadow-lg transition focus-within:border-[var(--papo-orange)]">
              <label htmlFor="newsletter-email" className="sr-only">
                Votre adresse email
              </label>
              <input
                id="newsletter-email"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="Votre adresse email"
                required
                className="w-full bg-transparent px-5 py-2.5 text-sm text-white outline-none placeholder:text-gray-400 sm:text-base"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-[var(--papo-orange)] px-6 py-2.5 text-sm font-semibold text-[var(--papo-background)] transition hover:bg-[var(--papo-orange-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--papo-orange)]"
              >
                S&apos;inscrire
              </button>
            </div>
          </form>
        </div>
      </section>
      <section
        aria-labelledby="news-section-title"
        className="w-full border-y border-white/5 py-14 sm:py-16 lg:py-20"
      >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <div className="mb-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-[var(--papo-green)] uppercase">
            Le blog PAPO
          </p>
          <h2
            id="news-section-title"
            className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Explorez nos actualités
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-400 sm:text-base">
            Filtrez les articles par catégorie ou recherchez un sujet qui vous
            intéresse.
          </p>
        </div>

        <div className="flex flex-col gap-4 pb-10 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filtrer les articles par catégorie"
            className="flex flex-wrap items-center gap-2.5"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category.label;
              return (
                <button
                  key={category.label}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.label)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-[var(--papo-green)] font-semibold text-[var(--papo-background)]"
                      : "border border-white/10 bg-white/[0.03] text-gray-300 hover:border-[var(--papo-green)]/50 hover:text-[var(--papo-green)]"
                  }`}
                >
                  <span>{category.label}</span>
                  <span
                    className={`text-xs ${
                      isActive ? "text-[var(--papo-background)]/80" : "text-gray-500"
                    }`}
                  >
                    ({category.count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <label htmlFor="blog-search" className="sr-only">
              Rechercher un article
            </label>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-gray-400"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              id="blog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher un article..."
              className="w-full rounded-full border border-white/10 bg-white/[0.03] py-2.5 pr-4 pl-10 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[var(--papo-green)]"
            />
          </div>
        </div>

        {featuredArticle && (
          <article className="mb-14 grid grid-cols-1 items-center gap-8 rounded-3xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-[var(--papo-green)]/40 sm:p-7 lg:grid-cols-12 lg:gap-10">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 lg:col-span-6">
              <picture>
                <Image
                  fill
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="object-cover transition duration-300 hover:scale-105"
                />
              </picture>
            </div>

            <div className="flex flex-col justify-between space-y-5 lg:col-span-6">
              <div className="flex items-center gap-3 text-xs font-semibold tracking-wider uppercase">
                <span className="rounded-md bg-[var(--papo-orange)]/15 px-2.5 py-1 text-[var(--papo-orange)]">
                  {featuredArticle.category}
                </span>
                <span className="text-gray-500">• {featuredArticle.readTime}</span>
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:leading-snug">
                <Link
                  href={`/blog/${featuredArticle.slug}`}
                  className="transition hover:text-[var(--papo-orange)]"
                >
                  {featuredArticle.title}
                </Link>
              </h2>

              <p className="text-sm leading-relaxed text-gray-300 sm:text-base">
                {featuredArticle.excerpt}
              </p>

              <div className="flex items-center justify-between border-t border-white/10 pt-5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--papo-orange)] text-xs font-bold text-[var(--papo-background)]">
                    {featuredArticle.author.charAt(0)}
                  </span>
                  <span className="text-xs font-medium text-gray-300">
                    {featuredArticle.author}
                  </span>
                </div>

                <Link
                  href={`/blog/${featuredArticle.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--papo-orange)] transition hover:text-[var(--papo-green)]"
                >
                  Lire l’article
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </article>
        )}

        <div>
          <div className="mb-8">
            <p className="text-xs font-semibold tracking-[0.2em] text-[var(--papo-green)] uppercase">
              Les publications
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Dernières actualités
            </h2>
          </div>

          {gridArticles.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-12 text-center">
              <p className="text-base text-gray-300">
                Aucun article ne correspond à votre recherche.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("Tous");
                  setSearchQuery("");
                }}
                className="mt-4 rounded-full bg-[var(--papo-orange)] px-5 py-2 text-sm font-semibold text-[var(--papo-background)] transition hover:bg-[var(--papo-orange-hover)]"
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {gridArticles.map((article) => (
                <article
                  key={article.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-[var(--papo-green)]/40"
                >
                  <div>
                    <div className="relative overflow-hidden rounded-2xl border border-white/10">
                      <picture>
                        <Image
                          fill
                          src={article.image}
                          alt={article.title}
                          className="object-cover transition duration-300 group-hover:scale-105"
                        />
                      </picture>
                    </div>

                    <div className="mt-4 flex items-center gap-2.5 text-[11px] font-semibold tracking-wider uppercase">
                      <span className="text-[var(--papo-orange)]">{article.category}</span>
                      <span className="text-gray-500">• {article.readTime}</span>
                    </div>

                    <h3 className="mt-2 text-lg font-semibold leading-snug text-white">
                      <Link
                        href={`/blog/${article.slug}`}
                        className="transition group-hover:text-[var(--papo-orange)]"
                      >
                        {article.title}
                      </Link>
                    </h3>

                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-gray-400">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                    <span className="text-gray-400">{article.author}</span>
                    <Link
                      href={`/blog/${article.slug}`}
                      className="inline-flex items-center gap-1 font-semibold text-[var(--papo-orange)] transition hover:text-[var(--papo-green)]"
                    >
                      Lire
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
      </section>
      <Footer />
    </section>
  );
}
