"use client";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import { Asterisk } from "lucide-react";
import { poles } from "../data/poles";

export default function Home() {
  return (
    <div className="">
      <Navbar />
      <HeroSection />

      <section className="w-full bg-[#070a14] py-16 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Badge supérieur adapté au fond sombre */}
          <div className="inline-flex items-center gap-1.5 bg-white/5 px-3.5 py-1.5 rounded-full border border-white/10 mb-6">
            <Asterisk className="w-4 h-4 text-[#8AE856] stroke-[2.5]" />
            <span className="text-xs font-semibold text-gray-200">
              Notre écosystème
            </span>
          </div>

          {/* En-tête : Titre blanc et sous-titre gris doux */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <h2 className="text-3xl text-white sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15] max-w-lg">
              Quatre pôles, une synergie gagnante
            </h2>

            <p className="text-sm sm:text-[15px] text-gray-400 leading-relaxed max-w-md lg:pb-1">
              Chaque pôle intervient à une étape clé de votre parcours, en
              synergie avec les autres, pour vous offrir un accompagnement
              complet.
            </p>
          </div>

          {/* Grille Responsive des 4 pôles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {poles.map(
              ({
                id,
                titre,
                description,
                icon: Icon,
                iconStyle,
                cardBg,
                titleColor,
                descColor,
                btnBg,
              }) => (
                <div key={id} className="flex flex-col">
                  {/* Carte principale */}
                  <div
                    className={`${cardBg} rounded-[28px] p-7 sm:p-8 flex-1 flex flex-col min-h-[340px] transition-transform duration-300 hover:-translate-y-1`}
                  >
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${iconStyle}`}
                    >
                      <Icon className="w-6 h-6 stroke-[2]" />
                    </div>

                    <h3
                      className={`text-xl font-bold leading-snug mb-4 ${titleColor}`}
                    >
                      {titre}
                    </h3>

                    <p className={`text-[13.5px] leading-relaxed ${descColor}`}>
                      {description}
                    </p>
                  </div>

                  {/* Bouton pilule détaché */}
                  <div className="mt-3.5">
                    <a
                      href={`#${id}`}
                      className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold transition-all ${btnBg}`}
                    >
                      <span>En savoir plus</span>
                      <span aria-hidden="true" className="text-sm leading-none">
                        »
                      </span>
                    </a>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
