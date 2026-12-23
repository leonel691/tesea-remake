"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Globe } from "lucide-react";

export default function LanguageSelector() {
  const [language, setLanguage] = useState("FR");
  const [isOpen, setIsOpen] = useState(false);
  const selectorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!selectorRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  return (
    <div ref={selectorRef} className="relative inline-flex">
      <button
        type="button"
        aria-label="Choisir la langue"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-gray-200 transition-colors hover:border-white/20 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8AE856]"
      >
        <Globe aria-hidden="true" className="h-4 w-4 text-gray-400" />
        {language}
        <ChevronDown
          aria-hidden="true"
          className={`h-3.5 w-3.5 text-gray-400 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      {isOpen && (
        <div
          role="listbox"
          aria-label="Langues disponibles"
          className="absolute right-0 top-full z-[60] mt-2 min-w-32 overflow-hidden rounded-xl border border-white/10 bg-[#101C2C] p-1.5 shadow-xl shadow-black/30"
        >
          {["FR", "EN"].map((option) => (
            <button
              key={option}
              type="button"
              role="option"
              aria-selected={language === option}
              onClick={() => {
                setLanguage(option);
                setIsOpen(false);
              }}
              className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                language === option
                  ? "bg-[#8AE856]/15 text-[#8AE856]"
                  : "text-gray-200 hover:bg-white/10"
              }`}
            >
              {option === "FR" ? "Français" : "English"}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
