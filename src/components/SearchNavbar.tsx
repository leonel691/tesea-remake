"use client";
import { Command} from "lucide-react"

export default function SearchNavbar({
  onClick,
}: {
  onClick: React.MouseEventHandler<HTMLButtonElement>;
}) {

  return (
      <button
        type="button"
        onClick={onClick}
        aria-label="Ouvrir la recherche"
        className="relative z-20 flex h-11 w-11 touch-manipulation items-center justify-center gap-2 rounded-md border border-white/20 bg-white/10 p-2 transition-all duration-200 hover:border-[var(--papo-orange)] hover:bg-[var(--papo-orange)]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--papo-orange)]"
      >
        <span className="hidden text-[1rem] text-gray-300/80 lg:flex">
          <Command className="w-4" />+k
        </span>
        <svg
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          height="24px"
          width="24px"
          fill="currentColor"
          className="text-gray-200 transition-colors group-hover:text-[var(--papo-orange)] lg:h-4 lg:w-4"
        >
          <path d="M19.6,21l-6.3-6.3q-0.75,0.6-1.72,0.95T9.5,16q-2.72,0-4.61-1.89Q3,12.23 3,9.5Q3,6.77 4.89,4.89T9.5,3t4.61,1.89T16,9.5q0,1.1-0.35,2.07T14.7,13.3L21,19.6L19.6,21ZM9.5,14q1.88,0 3.19-1.31T14,9.5T12.69,6.31T9.5,5T6.31,6.31T5,9.5t1.31,3.19T9.5,14Z" />
        </svg>
      </button>
  );
}
