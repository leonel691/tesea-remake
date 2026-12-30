"use client";
import { useState, useEffect, useRef } from "react";
import { ChevronDown, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Logo from "./Logo";
import SearchNavbar from "./SearchNavbar";
import SearchNavbarPanel from "./SearchNavbarPanel";
import BurgerMenu from "./BurgerMenu";
import BurgerMenuPanel from "./BurgerMenuPanel"
import LanguageSelector from "./LanguageSelector";
import PillButton from "./PillButton";
import SearchHelpActions from "./SearchHelpActions";
import { onglets } from "../data/onglets";

type HelpInitialAction =
  | "Lancer un projet"
  | "Parler à un expert"
  | "Formation"
  | "Demander un talent"
  | "Demander un stage";

export default function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [helpInitialAction, setHelpInitialAction] =
    useState<HelpInitialAction>();
  const [helpRequestId, setHelpRequestId] = useState(0);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const helpPopoverRef = useRef<HTMLDivElement>(null);
  //   raccourci pour ouvrir le searchpanel ctrl+k
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setActiveDropdown(null);
        setIsHelpOpen(false);
        setIsSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
  const [isBurgerMenuOpen,setIsBurgerMenuOpen]=useState<boolean>(false)
  const navbarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!activeDropdown) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!navbarRef.current?.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [activeDropdown]);

  const activeMenu = onglets.find(
    (onglet) => onglet.id === activeDropdown,
  );

  useEffect(() => {
    if (!isHelpOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!helpPopoverRef.current?.contains(event.target as Node)) {
        setIsHelpOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [isHelpOpen]);

  useEffect(() => {
    const openHelpAction = (action: HelpInitialAction) => {
      setIsSearchOpen(false);
      setActiveDropdown(null);
      setHelpInitialAction(action);
      setHelpRequestId((requestId) => requestId + 1);
      setIsHelpOpen(false);
    };
    const openProjectHelp = () => {
      openHelpAction("Lancer un projet");
    };

    window.addEventListener("te-sea:open-project-help", openProjectHelp);
    const openExpertHelp = () => {
      openHelpAction("Parler à un expert");
    };
    const openTalentHelp = () => {
      openHelpAction("Demander un talent");
    };
    const openTrainingHelp = () => {
      openHelpAction("Formation");
    };
    const openInternshipHelp = () => {
      openHelpAction("Demander un stage");
    };
    window.addEventListener("te-sea:open-expert-help", openExpertHelp);
    window.addEventListener("te-sea:open-talent-help", openTalentHelp);
    window.addEventListener("te-sea:open-training-help", openTrainingHelp);
    window.addEventListener("te-sea:open-internship-help", openInternshipHelp);
    return () => {
      window.removeEventListener("te-sea:open-project-help", openProjectHelp);
      window.removeEventListener("te-sea:open-expert-help", openExpertHelp);
      window.removeEventListener("te-sea:open-talent-help", openTalentHelp);
      window.removeEventListener("te-sea:open-training-help", openTrainingHelp);
      window.removeEventListener("te-sea:open-internship-help", openInternshipHelp);
    };
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-50 h-14 w-full border-b border-white/10 bg-[var(--papo-background)] px-4 lg:h-16 lg:px-6">
      <div
        ref={navbarRef}
        className="relative flex h-full w-full items-center justify-between"
      >
      <div className="flex min-w-0 items-center gap-4 lg:gap-6">
        <Logo />
        <nav
          aria-label="Navigation principale"
          className="hidden items-center ml-4 gap-4 lg:flex xl:gap-5"
        >
          {onglets.map((onglet) =>
            "children" in onglet ? (
              <button
                key={onglet.id}
                type="button"
                aria-expanded={activeDropdown === onglet.id}
                aria-controls={`menu-${onglet.id}`}
                onClick={() =>
                  setActiveDropdown(
                    activeDropdown === onglet.id ? null : onglet.id,
                  )
                }
                className={`flex items-center gap-1 whitespace-nowrap text-sm font-medium transition-colors ${
                  activeDropdown === onglet.id
                    ? "text-[var(--papo-orange)]"
                    : "text-gray-300 hover:text-[var(--papo-orange)]"
                }`}
              >
                {onglet.label}
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 transition-transform ${
                    activeDropdown === onglet.id ? "rotate-180" : ""
                  }`}
                />
              </button>
            ) : (
              <Link
                key={onglet.id}
                href={onglet.href}
                onClick={() => setActiveDropdown(null)}
                className="whitespace-nowrap text-sm font-medium text-gray-300 transition-colors hover:text-[var(--papo-orange)]"
              >
                {onglet.label}
              </Link>
            )
          )}
        </nav>
      </div>
      <div className="ml-auto flex items-center gap-2 lg:ml-0">
        <SearchNavbar
          onClick={() => {
            setActiveDropdown(null);
            setIsHelpOpen(false);
            setIsSearchOpen(true);
          }}
        />
        <div className="hidden lg:flex">
          <LanguageSelector />
        </div>
        {isSearchOpen && (
          <SearchNavbarPanel onClose={() => setIsSearchOpen(false)} />
        )}
        <div className="lg:hidden">
          <BurgerMenu onClick={() => setIsBurgerMenuOpen(true)} />
          {isBurgerMenuOpen && (
            <BurgerMenuPanel onClose={() => setIsBurgerMenuOpen(false)} />
          )}
        </div>
      </div>
      {activeMenu && "children" in activeMenu && (
        <div
          id={`menu-${activeMenu.id}`}
          className="absolute left-1/2 top-full z-50 w-[min(92vw,72rem)] -translate-x-1/2 pt-3"
        >
          <div className="max-h-[calc(100dvh-5rem)] overflow-y-auto rounded-2xl border border-white/10 bg-[var(--papo-background)] p-4 shadow-2xl shadow-black/40 sm:p-5">
            <h2 className="mb-4 text-xs font-bold tracking-[0.18em] text-[var(--papo-orange)]">
              {activeMenu.section}
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {activeMenu.children.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setActiveDropdown(null)}
                  className="group overflow-hidden rounded-xl border border-white/10 bg-white/3 transition-colors hover:border-[var(--papo-green)]/50 hover:bg-white/6"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-[var(--papo-surface-raised)]">
                    <Image
                      fill
                      src={item.image}
                      alt=""
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3">
                    <h3 className="mb-1 text-sm font-semibold text-white group-hover:text-[var(--papo-green)]">
                      {item.titre}
                    </h3>
                    <p className="text-xs leading-relaxed text-gray-400">
                      {item.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
      {!isSearchOpen && (
        <div
          ref={helpPopoverRef}
          className="fixed bottom-5 right-5 z-60"
        >
          <section
            id="help-popover"
            aria-label="Besoin d’aide"
            className={
              isHelpOpen
                ? "absolute bottom-full right-0 mb-3 w-[min(22rem,calc(100vw-2.5rem))] rounded-2xl border border-white/10 bg-[var(--papo-background)] p-4 shadow-2xl shadow-black/40"
                : "contents"
            }
          >
            {isHelpOpen && (
              <div className="mb-3 flex items-center justify-between gap-4">
                <h2 className="text-sm font-semibold text-white">
                  Comment pouvons-nous vous aider ?
                </h2>
                <button
                  type="button"
                  aria-label="Fermer la fenêtre d’aide"
                  onClick={() => setIsHelpOpen(false)}
                  className="rounded-full p-1 text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            )}
            <SearchHelpActions
              key={`${helpInitialAction ?? "menu"}-${helpRequestId}`}
              initialAction={helpInitialAction}
              showActions={isHelpOpen}
              onActionSelect={() => setIsHelpOpen(false)}
            />
          </section>
          <PillButton
            onClick={() => {
              setHelpInitialAction(undefined);
              setIsHelpOpen((open) => !open);
            }}
            expanded={isHelpOpen}
            controls="help-popover"
            className="shadow-lg shadow-black/30"
          />
        </div>
      )}
      </div>
    </div>
  );
}