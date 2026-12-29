"use client";
import Link from "next/link";
import { useState } from "react";
import {
  Globe,
  ChevronsUpDown,
  Send,
  Users,
} from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  const [langue, setLangue] = useState("FR");

  return (
    <footer className="w-full bg-[#070a14] text-white border-t border-white/10 pt-16 pb-12 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-14 border-b border-white/5">
          <div className="flex flex-col gap-3 max-w-sm">
            <Logo />

            <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed">
              PAPO : Smart FinTech &amp; Wallet
            </p>
          </div>

          <div className="relative inline-flex items-center self-start sm:self-center">
            <Globe className="w-4 h-4 text-gray-400 absolute left-3 pointer-events-none" />
            <select
              value={langue}
              onChange={(e) => setLangue(e.target.value)}
              aria-label="Choisir la langue"
              className="appearance-none bg-white/5 border border-white/10 hover:border-white/20 rounded-full pl-9 pr-8 py-1.5 text-xs font-semibold text-gray-200 focus:outline-none focus:border-[#8AE856] cursor-pointer transition-colors"
            >
              <option value="FR" className="bg-[#101C2C] text-white">
                FR
              </option>
              <option value="EN" className="bg-[#101C2C] text-white">
                EN
              </option>
            </select>
            <ChevronsUpDown className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 pointer-events-none" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 py-14">
          <div className="flex flex-col gap-3">
            <h3 className="text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-1">
              Information générale
            </h3>
            <Link
              href="#qui-sommes-nous"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[#8AE856] transition-colors"
            >
              Qui sommes-nous ?
            </Link>
            <Link
              href="/contact"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[#8AE856] transition-colors"
            >
              Contact &amp; Démo
            </Link>
            <Link
              href="#notre-effectif"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[#8AE856] transition-colors"
            >
              Notre Effectif
            </Link>
            <Link
              href="#nos-incubes"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[#8AE856] transition-colors"
            >
              Nos Incubés
            </Link>
            <Link
              href="#mentions-legales"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[#8AE856] transition-colors"
            >
              Mentions légales
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-1">
              Nos Formulaires
            </h3>
            <Link
              href="#demande-projet"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[#8AE856] transition-colors"
            >
              Demande de Projet
            </Link>
            <Link
              href="#candidature-stage"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[#8AE856] transition-colors"
            >
              Candidature de Stage
            </Link>
            <Link
              href="#inscription-formation"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[#8AE856] transition-colors"
            >
              Inscription Formation
            </Link>
            <Link
              href="#consultation-expert"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[#8AE856] transition-colors"
            >
              Consultation Expert
            </Link>
            <Link
              href="#recruter-talent"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[#8AE856] transition-colors"
            >
              Recruter un Talent
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-1">
              Pôles d&apos;expertise
            </h3>
            <Link
              href="/poles/pole1"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[#8AE856] transition-colors"
            >
              Innovation IT &amp; Data Analysis
            </Link>
            <Link
              href="/poles/pole2"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[#8AE856] transition-colors"
            >
              Gestion des Talents &amp; Placement
            </Link>
            <Link
              href="/poles/pole3"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[#8AE856] transition-colors"
            >
              Incubation &amp; Accompagnement Startup
            </Link>
            <Link
              href="/poles/pole4"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[#8AE856] transition-colors"
            >
              Développement Software &amp; Mobile
            </Link>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-xs text-gray-500">
            Copyright ©PAPO 2026 • Tous droits réservés
          </p>

          <div className="flex items-center gap-4 text-gray-400">
            <Link
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="hover:text-[#8AE856] transition-colors"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v1.8H7v3.1h2.8v8h3.7Z" />
              </svg>
            </Link>
            <Link
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X (Twitter)"
              className="hover:text-[#8AE856] transition-colors"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.6 22H2.4l7.3-8.4L1.8 2h6.5l4.5 6.8L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" />
              </svg>
            </Link>
            <Link
              href="https://t.me"
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
              className="hover:text-[#8AE856] transition-colors"
            >
              <Send className="w-4 h-4" />
            </Link>
            <Link
              href="#communaute"
              aria-label="Communauté PAPO"
              className="hover:text-[#8AE856] transition-colors"
            >
              <Users className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
