import Link from "next/link";
import { Send, Users } from "lucide-react";
import Logo from "./Logo";
import LanguageSelector from "./LanguageSelector";
import FooterActionButton from "./FooterActionButton";

export default function Footer() {
  return (
    <footer className="w-full bg-[var(--papo-background)] text-white border-t border-white/10 pt-16 pb-12 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-14 border-b border-white/5">
          <div className="flex flex-col gap-3 max-w-sm">
            <Logo />

            <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed">
              PAPO : Smart FinTech &amp; Wallet
            </p>
          </div>

          <div className="self-start sm:self-center">
            <LanguageSelector dropUp />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 py-14">
          <div className="flex flex-col gap-3">
            <h3 className="text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-1">
              Information générale
            </h3>
            <Link
              href="/apropos/quisommesnous"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[var(--papo-green)] transition-colors"
            >
              Qui sommes-nous ?
            </Link>
            <Link
              href="/contact"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[var(--papo-green)] transition-colors"
            >
              Contact &amp; Démo
            </Link>
            <Link
              href="/apropos/notreeffectif"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[var(--papo-green)] transition-colors"
            >
              Notre Effectif
            </Link>
            <Link
              href="/apropos/lesincubes#talents"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[var(--papo-green)] transition-colors"
            >
              Nos Incubés
            </Link>
            <Link
              href="/mentions-legales"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[var(--papo-green)] transition-colors"
            >
              Mentions légales
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-1">
              Nos Formulaires
            </h3>
            <FooterActionButton
              action="project"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[var(--papo-green)] transition-colors"
            >
              Demande de Projet
            </FooterActionButton>
            <FooterActionButton
              action="internship"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[var(--papo-green)] transition-colors"
            >
              Candidature de Stage
            </FooterActionButton>
            <FooterActionButton
              action="training"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[var(--papo-green)] transition-colors"
            >
              Inscription Formation
            </FooterActionButton>
            <FooterActionButton
              action="expert"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[var(--papo-green)] transition-colors"
            >
              Consultation Expert
            </FooterActionButton>
            <FooterActionButton
              action="talent"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[var(--papo-green)] transition-colors"
            >
              Recruter un Talent
            </FooterActionButton>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-1">
              Pôles d&apos;expertise
            </h3>
            <Link
              href="/poles/pole1"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[var(--papo-green)] transition-colors"
            >
              Innovation IT &amp; Data Analysis
            </Link>
            <Link
              href="/poles/pole2"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[var(--papo-green)] transition-colors"
            >
              Gestion des Talents &amp; Placement
            </Link>
            <Link
              href="/poles/pole3"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[var(--papo-green)] transition-colors"
            >
              Incubation &amp; Accompagnement Startup
            </Link>
            <Link
              href="/poles/pole4"
              className="text-xs sm:text-[13px] text-gray-300 hover:text-[var(--papo-green)] transition-colors"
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
              className="hover:text-[var(--papo-green)] transition-colors"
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
              className="hover:text-[var(--papo-green)] transition-colors"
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
              className="hover:text-[var(--papo-green)] transition-colors"
            >
              <Send className="w-4 h-4" />
            </Link>
            <Link
              href="/apropos/lesincubes#talents"
              aria-label="Communauté PAPO"
              className="hover:text-[var(--papo-green)] transition-colors"
            >
              <Users className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
