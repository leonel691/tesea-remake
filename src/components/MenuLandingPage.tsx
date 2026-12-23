import Image from "next/image";
import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";
import type { MenuPage } from "../data/onglets";

export default function MenuLandingPage({
  page,
  section,
  relatedPages,
}: {
  page: MenuPage;
  section: string;
  relatedPages: MenuPage[];
}) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#070a14] px-4 pb-20 pt-24 text-white sm:px-6 lg:px-12 lg:pt-28">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Fil d’Ariane" className="mb-8 text-sm text-gray-400">
            <Link href="/" className="transition-colors hover:text-white">
              Accueil
            </Link>
            <span aria-hidden="true" className="px-2 text-[#F28837]">
              /
            </span>
            <span>{section}</span>
          </nav>

          <section className="grid items-center gap-8 overflow-hidden rounded-3xl border border-white/10 bg-[#101C2C] lg:grid-cols-2 lg:gap-12">
            <div className="p-6 sm:p-10 lg:p-14">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#F28837]">
                {section}
              </p>
              <h1 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                {page.titre}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-300 sm:text-lg">
                {page.description}
              </p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base">
                Te-Sea accompagne les organisations et les talents avec une
                approche adaptée à leurs besoins, de la réflexion à la mise en
                œuvre.
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#F28837] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#ff9b50]"
              >
                Parlons de votre projet
                <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="relative min-h-64 bg-[#0b0f1c] sm:min-h-80 lg:h-full lg:min-h-[28rem]">
              <Image
                src={page.image}
                alt={`Illustration : ${page.titre}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </section>

          {relatedPages.length > 0 && (
            <section className="mt-16">
              <h2 className="mb-6 text-2xl font-bold sm:text-3xl">
                Découvrir aussi
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {relatedPages.map((relatedPage) => (
                  <Link
                    key={relatedPage.id}
                    href={relatedPage.href}
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-[#8AE856]/50 hover:bg-white/[0.06]"
                  >
                    <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-[#101C2C]">
                      <Image
                        src={relatedPage.image}
                        alt=""
                        fill
                        sizes="80px"
                        className="object-cover transition-transform group-hover:scale-105"
                      />
                    </div>
                    <span className="min-w-0">
                      <span className="block font-semibold text-white group-hover:text-[#8AE856]">
                        {relatedPage.titre}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-gray-400">
                        {relatedPage.description}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
