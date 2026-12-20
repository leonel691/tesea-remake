"use client";
import { useEffect } from "react";
import { ChevronsUpDown, Globe } from "lucide-react";
import BurgerMenuNavigation from "./BurgerMenuNavigation";

export default function BurgerMenuPanel({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
        e.stopPropagation();
      }}
      className="bg-white/10 w-screen h-full z-10 inset-0 absolute flex flex-col items-center justify-end"
    >
      <div className="rounded-3xl border border-white/20 w-screen bg-[#070a14] flex flex-col items-center">
        <div className="p-4 flex flex-col w-full gap-4 text-white">
          <div className="flex justify-between px-1">
            {/* <Logo /> */}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#F28837"><path d="M12,22q-0.65,0-1.17-0.31T10,20.85q-0.82,0-1.41-0.59Q8,19.68 8,18.85V15.3q-1.47-0.97-2.36-2.57T4.75,9.25q0-3.03 2.11-5.14T12,2t5.14,2.11t2.11,5.14q0,1.92-0.89,3.5T16,15.3v3.55q0,0.82-0.59,1.41T14,20.85q-0.3,0.52-0.82,0.84T12,22Zm-2-3.15h4v-0.9H10v0.9Zm0-1.9h4V16H10v0.95ZM9.8,14h1.45V11.3L9.05,9.1L10.1,8.05L12,9.95l1.9-1.9L14.95,9.1l-2.2,2.2V14H14.2q1.35-0.65 2.2-1.91q0.85-1.26 0.85-2.84q0-2.2-1.52-3.73T12,4T8.28,5.52T6.75,9.25q0,1.57 0.85,2.84T9.8,14ZM12,9.95ZM12,9Z"/></svg>
            {/* les trois points du milieu */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              height="24px"
              width="24px"
              fill="#868484"
            >
              <path d="M6,14q-0.82,0-1.41-0.59T4,12t0.59-1.41T6,10q0.83,0 1.41,0.59Q8,11.18 8,12T7.41,13.41T6,14Zm6,0q-0.82,0-1.41-0.59T10,12t0.59-1.41T12,10t1.41,0.59Q14,11.18 14,12t-0.59,1.41T12,14Zm6,0q-0.82,0-1.41-0.59T16,12t0.59-1.41T18,10t1.41,0.59Q20,11.18 20,12t-0.59,1.41T18,14Z" />
            </svg>
            {/* l'icone exit */}
            <svg
              onClick={onClose}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              height="24px"
              width="24px"
              fill="#e3e3e3"
            >
              <path d="M6.4,19L5,17.6L10.6,12L5,6.4L6.4,5L12,10.6L17.6,5L19,6.4L13.4,12L19,17.6L17.6,19L12,13.4L6.4,19Z" />
            </svg>
          </div>
          <BurgerMenuNavigation onClose={onClose} />
          <div className="flex justify-between px-1 text-gray-400/90">
            <Globe aria-hidden="true" className="h-5 w-5 shrink-0" />
            <span className="">Francais</span>
            <ChevronsUpDown aria-hidden="true" className="h-5 w-5 shrink-0" />
          </div>
        </div>
      </div>
    </div>
  );
}
