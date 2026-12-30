"use client";
import { useEffect, useState } from "react";
import SearchHelpActions from "./SearchHelpActions";

type SearchTab = "search" | "help";

export default function SearchNavbarPanel({
  onClose,
}: {
  onClose: () => void;
}) {
  const [activeTab, setActiveTab] = useState<SearchTab>("search");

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
      className="fixed inset-0 z-[100] flex w-full flex-col items-center justify-end bg-white/10 lg:justify-center"
    >
      <div className="rounded-3xl border border-white/20 w-screen lg:w-180 bg-[var(--papo-background)] flex flex-col items-center">
        <div className="p-4 flex items-center justify-between w-full gap-4">
          <div className="w-[calc(100%-40px)] rounded-full border-white/20 border text-white flex items-center justify-center p-1">
            {(["search", "help"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                aria-pressed={activeTab === tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full w-full flex gap-2 justify-center items-center px-4 py-1 ${
                  activeTab === tab
                    ? "bg-[var(--papo-orange)] text-white"
                    : "bg-transparent text-gray-200"
                }`}
              >
                {tab === "search" ? (
                  <svg
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    height="24px"
                    width="24px"
                    fill="currentColor"
                  >
                    <path d="M19.6,21l-6.3-6.3q-0.75,0.6-1.72,0.95T9.5,16q-2.72,0-4.61-1.89Q3,12.23 3,9.5Q3,6.77 4.89,4.89T9.5,3t4.61,1.89T16,9.5q0,1.1-0.35,2.07T14.7,13.3L21,19.6L19.6,21ZM9.5,14q1.88,0 3.19-1.31T14,9.5T12.69,6.31T9.5,5T6.31,6.31T5,9.5t1.31,3.19T9.5,14Z" />
                  </svg>
                ) : (
                  <svg
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    height="24px"
                    width="24px"
                    fill="currentColor"
                  >
                    <path d="M4,21V16q0-0.83 0.59-1.41T6,14H18q0.82,0 1.41,0.59T20,16v5H4Zm5-8q-2.07,0-3.54-1.46T4,8T5.46,4.46T9,3h6q2.07,0 3.54,1.46Q20,5.93 20,8t-1.46,3.54T15,13H9ZM6,19H18V16H6v3Zm3-8h6q1.25,0 2.13-0.88T18,8T17.13,5.88T15,5H9Q7.75,5 6.88,5.88T6,8t0.88,2.13T9,11ZM9.71,8.71Q10,8.42 10,8q0-0.43-0.29-0.71T9,7Q8.58,7 8.29,7.29T8,8Q8,8.42 8.29,8.71Q8.58,9 9,9Q9.43,9 9.71,8.71Zm6,0Q16,8.42 16,8q0-0.43-0.29-0.71T15,7T14.29,7.29T14,8q0,0.42 0.29,0.71T15,9t0.71-0.29ZM12,19ZM12,8Z" />
                  </svg>
                )}
                <span>{tab === "search" ? "search" : "besoin d'aide?"}</span>
              </button>
            ))}
          </div>
          <svg
            onClick={onClose}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            height="24px"
            width="24px"
            fill="var(--papo-palette-e3e3e3)"
          >
            <path d="M6.4,19L5,17.6L10.6,12L5,6.4L6.4,5L12,10.6L17.6,5L19,6.4L13.4,12L19,17.6L17.6,19L12,13.4L6.4,19Z" />
          </svg>
        </div>
        {activeTab === "search" && (
          <div className="w-full p-4 flex flex-col gap-4">
            <div className="w-full flex items-center gap-2">
              <svg
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                height="24px"
                width="24px"
                fill="var(--papo-palette-e3e3e3)"
              >
                <path d="M19.6,21l-6.3-6.3q-0.75,0.6-1.72,0.95T9.5,16q-2.72,0-4.61-1.89Q3,12.23 3,9.5Q3,6.77 4.89,4.89T9.5,3t4.61,1.89T16,9.5q0,1.1-0.35,2.07T14.7,13.3L21,19.6L19.6,21ZM9.5,14q1.88,0 3.19-1.31T14,9.5T12.69,6.31T9.5,5T6.31,6.31T5,9.5t1.31,3.19T9.5,14Z" />
              </svg>
              <input
                type="search"
                aria-label="Rechercher"
                placeholder="Rechercher..."
                className="w-full border-0 bg-transparent text-white outline-none placeholder:text-white/50"
              />
            </div>
            <button
              type="button"
              onClick={() => setActiveTab("help")}
              className="border border-white/10 rounded-xl bg-[var(--papo-orange)]/10 px-4 py-2 w-full text-white flex gap-2 items-center justify-start"
            >
              {/* <Logo/> */}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="var(--papo-orange)"><path d="M12,22q-0.65,0-1.17-0.31T10,20.85q-0.82,0-1.41-0.59Q8,19.68 8,18.85V15.3q-1.47-0.97-2.36-2.57T4.75,9.25q0-3.03 2.11-5.14T12,2t5.14,2.11t2.11,5.14q0,1.92-0.89,3.5T16,15.3v3.55q0,0.82-0.59,1.41T14,20.85q-0.3,0.52-0.82,0.84T12,22Zm-2-3.15h4v-0.9H10v0.9Zm0-1.9h4V16H10v0.95ZM9.8,14h1.45V11.3L9.05,9.1L10.1,8.05L12,9.95l1.9-1.9L14.95,9.1l-2.2,2.2V14H14.2q1.35-0.65 2.2-1.91q0.85-1.26 0.85-2.84q0-2.2-1.52-3.73T12,4T8.28,5.52T6.75,9.25q0,1.57 0.85,2.84T9.8,14ZM12,9.95ZM12,9Z"/></svg>
              <span className="">besoin d&apos;aide?</span>
            </button>
          </div>
        )}
        {activeTab === "help" && (
          <div className="w-full p-4">
            <SearchHelpActions />
          </div>
        )}
      </div>
    </div>
  );
}
