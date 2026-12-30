import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function MentionsLegalesPage() {
  return (
    <div className="min-h-screen bg-[var(--papo-background)] text-white">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 pb-24 pt-32 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--papo-orange)]">
          Page provisoire
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Mentions légales
        </h1>
        <p className="mt-6 text-base leading-7 text-gray-300">
          Les informations légales officielles de PAPO seront publiées ici
          prochainement. Cette page provisoire ne constitue pas des mentions
          légales complètes.
        </p>
        <Link
          href="/contact"
          className="mt-8 inline-flex rounded-full bg-[var(--papo-green)] px-6 py-3 text-sm font-bold text-[var(--papo-ink)] transition hover:brightness-95"
        >
          Nous contacter
        </Link>
      </main>
      <Footer />
    </div>
  );
}
