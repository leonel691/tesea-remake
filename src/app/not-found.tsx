import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--papo-background)] text-white">
      <Navbar />
      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pb-20 pt-28 sm:px-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--papo-green)]/10 blur-3xl"
        />
        <section className="relative z-10 mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[var(--papo-green)]">
            Erreur 404
          </p>
          <h1 className="mt-5 text-5xl font-bold tracking-tight sm:text-7xl">
            Page introuvable
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-gray-300 sm:text-lg">
            Cette page n’existe pas ou a été déplacée. Vous pouvez revenir à
            l’accueil ou découvrir les membres de notre équipe.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--papo-green)] px-6 py-3 font-semibold text-[var(--papo-background)] transition hover:bg-[var(--papo-green-hover)]"
            >
              <ArrowLeft size={17} aria-hidden="true" />
              Retour à l’accueil
            </Link>
            <Link
              href="/apropos/notreeffectif"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-6 py-3 font-semibold text-white transition hover:border-[var(--papo-green)] hover:text-[var(--papo-green)]"
            >
              Découvrir l’équipe
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
