import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import { articles } from "@/src/data/articles";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return { title: "Article introuvable | PAPO" };
  }

  return {
    title: `${article.title} | PAPO`,
    description: article.excerpt,
  };
}

export default async function BlogArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const similarArticles = articles
    .filter((item) => item.slug !== article.slug)
    .map((item) => ({
      article: item,
      sharedTags: item.tags.filter((tag) => article.tags.includes(tag)).length,
    }))
    .sort(
      (first, second) =>
        second.sharedTags - first.sharedTags ||
        Number(second.article.category === article.category) -
          Number(first.article.category === article.category),
    )
    .slice(0, 3)
    .map(({ article: item }) => item);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[var(--papo-background)] px-4 pb-20 pt-24 text-white sm:px-6 lg:px-8 lg:pt-28">
        <article className="mx-auto max-w-5xl">
          <Link
            href="/actualites"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-300 transition hover:text-[var(--papo-green)]"
          >
            <span aria-hidden="true">←</span>
            Retour aux actualités
          </Link>

          <header className="mt-8">
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="rounded-full bg-[var(--papo-orange)]/15 px-3 py-1 font-semibold text-[var(--papo-orange)]">
                {article.category}
              </span>
              <span className="text-gray-400">{article.readTime} de lecture</span>
            </div>

            <h1 className="mt-5 max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              {article.title}
            </h1>

            <div className="mt-6 flex items-center gap-3 border-y border-white/10 py-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--papo-orange)] font-bold text-[var(--papo-background)]">
                {article.author.charAt(0)}
              </span>
              <div>
                <p className="text-xs text-gray-400">Publié par</p>
                <p className="font-semibold text-white">{article.author}</p>
                {article.authorBio && (
                  <p className="mt-1 max-w-2xl text-sm leading-relaxed text-gray-400">
                    {article.authorBio}
                  </p>
                )}
              </div>
            </div>
          </header>

          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-3xl border border-white/10">
            <Image
              src={article.image}
              alt={article.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
          </div>

          <div className="mt-8 flex flex-wrap gap-2" aria-label="Tags de l’article">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[var(--papo-green)]/25 bg-[var(--papo-green)]/5 px-3 py-1.5 text-sm text-[var(--papo-palette-b8ef9b)]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mx-auto mt-8 max-w-3xl">
            <p className="text-lg leading-relaxed text-gray-200">
              {article.excerpt}
            </p>

            <div className="mt-8 space-y-8">
              {article.content.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-2xl font-bold tracking-tight text-white">
                    {section.heading}
                  </h2>
                  <div className="mt-3 space-y-4 text-base leading-7 text-gray-300">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </article>

        {similarArticles.length > 0 && (
          <section
            aria-labelledby="similar-articles-title"
            className="mx-auto mt-20 max-w-7xl border-t border-white/10 pt-12"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[var(--papo-green)] uppercase">
              À découvrir aussi
            </p>
            <h2
              id="similar-articles-title"
              className="mt-2 text-3xl font-bold tracking-tight"
            >
              Articles similaires
            </h2>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similarArticles.map((similarArticle) => (
                <article
                  key={similarArticle.slug}
                  className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition hover:border-[var(--papo-green)]/40"
                >
                  <Link
                    href={`/blog/${similarArticle.slug}`}
                    className="group block"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={similarArticle.image}
                        alt={similarArticle.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-semibold text-[var(--papo-orange)]">
                        {similarArticle.category}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold leading-snug text-white transition group-hover:text-[var(--papo-green)]">
                        {similarArticle.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-gray-400">
                        {similarArticle.excerpt}
                      </p>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
