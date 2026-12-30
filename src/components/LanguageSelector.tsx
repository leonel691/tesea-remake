"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ChevronDown, Globe } from "lucide-react";

type Language = "FR" | "EN";

const LANGUAGE_STORAGE_KEY = "te-sea-language";
const LANGUAGE_EVENT = "te-sea:language-change";

function getLanguageSnapshot(): Language {
  const storedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  return storedLanguage === "EN" ? "EN" : "FR";
}

function subscribeToLanguage(callback: () => void) {
  const syncLanguage = () => callback();
  window.addEventListener(LANGUAGE_EVENT, syncLanguage);
  window.addEventListener("storage", syncLanguage);
  return () => {
    window.removeEventListener(LANGUAGE_EVENT, syncLanguage);
    window.removeEventListener("storage", syncLanguage);
  };
}

export default function LanguageSelector({ dropUp = false }: { dropUp?: boolean }) {
  const language = useSyncExternalStore(
    subscribeToLanguage,
    getLanguageSnapshot,
    () => "FR",
  );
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
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-gray-200 transition-colors hover:border-white/20 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--papo-green)]"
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
          className={`absolute right-0 z-60 min-w-32 overflow-hidden rounded-xl border border-white/10 bg-[var(--papo-surface-raised)] p-1.5 shadow-xl shadow-black/30 ${
            dropUp ? "bottom-full mb-2" : "top-full mt-2"
          }`}
        >
          {(["FR", "EN"] as const).map((option) => (
            <button
              key={option}
              type="button"
              role="option"
              aria-selected={language === option}
              onClick={() => {
                window.localStorage.setItem(LANGUAGE_STORAGE_KEY, option);
                window.dispatchEvent(
                  new CustomEvent(LANGUAGE_EVENT, { detail: option }),
                );
                setIsOpen(false);
              }}
              className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                language === option
                  ? "bg-[var(--papo-green)]/15 text-[var(--papo-green)]"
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
