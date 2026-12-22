import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";

export default function HeroSection() {
  const elements = [
    "150+ projets livrés",
    "Experts locaux & diaspora",
    "Présence en Afrique",
  ];
  return (
    <section className="border-b relative min-h-[calc(100svh-3.5rem)] mt-14 px-4 pb-56 pt-16 text-white sm:px-6 sm:pt-20 lg:px-8 lg:pt-28">
      <div className="w-full flex flex-col items-center">
        <h1 className="text-5xl text-center font-semibold sm:text-6xl lg:text-7xl">
          Naviguez vers
          <span className="mt-1 font-normal block text-[#F28837]">
            l&apos;excellence
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-lg text-gray-300 text-center sm:text-xl">
          Plongez dans un écosystème numérique où l&apos;innovation rencontre la
          performance.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="flex items-center justify-center gap-2 rounded-full border border-[#F28837] px-2 py-3 font-semibold text-white transition hover:bg-[#F28837] sm:min-w-52"
          >
            Découvrez nos services
          </Link>
          <Link
            href="/contact"
            className="flex items-center group hover:text-[#F28837] hover:bg-white justify-center gap-2 rounded-full bg-[#F28837] px-3 py-3 font-semibold text-white transition sm:min-w-52"
          >
            Prendre rendez vous
            <ArrowRight
              aria-hidden="true"
              className="h-6 w-6 p-[0.2rem] group-hover:text-white rounded-full group-hover:bg-[#F28837] text-white"
            />
          </Link>
        </div>

        <div className="w-full mt-8">
          <div className="flex  flex-wrap justify-center gap-x-4 gap-y-3 text-sm font-medium text-[#7b818c]">
            {elements.map((texte, index) => (
              <div key={index} className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 stroke-[2.2]" />
                  <span>{texte}</span>
                </span>

                {index < elements.length - 1 && (
                  <span
                    className="w-1 h-1 rounded-full bg-gray-300 mx-4"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <Link
        href="/contact"
        className="absolute bottom-0 left-1/2 z-9 w-screen -translate-x-1/2 bg-[#9AE654] text-[#14200c]"
      >
        <span className="mx-auto flex w-full max-w-7xl flex-col gap-4 p-4 sm:p-6 lg:flex-row lg:items-center lg:gap-8 lg:p-8">
          <span className="flex items-center gap-4 sm:gap-6">
            <Image
              src="/announcement-visual.svg"
              alt="Illustration d'une fusée qui décolle"
              width={160}
              height={160}
              className="h-28 w-28 shrink-0 rounded-2xl object-cover sm:h-36 sm:w-36"
            />
            <span className="flex min-w-0 flex-col gap-2 lg:flex-1">
              <span className="text-lg font-bold leading-tight sm:text-2xl lg:text-3xl">
                Votre prochaine idée peut aller loin.
              </span>
              <span className="text-sm leading-5 text-[#31501e] sm:text-base sm:leading-6">
                Faites équipe avec Te-Sea Incubator pour trouver les talents,
                les conseils et l’accompagnement qu’il vous faut.
              </span>
            </span>
          </span>
          <span className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#14200c] px-5 py-3 text-center font-semibold text-white transition-colors hover:bg-[#263b19] lg:w-auto lg:shrink-0">
            Parlons de votre projet
            <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0" />
          </span>
        </span>
      </Link>
    </section>
  );
}