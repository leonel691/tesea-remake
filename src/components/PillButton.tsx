"use client";

type PillButtonProps = {
  onClick: () => void;
  className?: string;
  expanded?: boolean;
  controls?: string;
};

export default function PillButton({
  onClick,
  className = "",
  expanded,
  controls,
}: PillButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={expanded}
      aria-controls={controls}
      className={`hidden lg:inline-flex items-center gap-2 rounded-full border border-white/10 bg-[var(--papo-orange)]/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-[var(--papo-orange)]/50 hover:bg-[var(--papo-orange)]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--papo-orange)] ${className}`}
    >
      <svg
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="h-5 w-5 shrink-0 text-[var(--papo-orange)]"
        fill="currentColor"
      >
        <path d="M12,22q-.65,0-1.17-.31T10,20.85q-.82,0-1.41-.59Q8,19.68 8,18.85V15.3q-1.47-.97-2.36-2.57T4.75,9.25q0-3.03 2.11-5.14T12,2t5.14,2.11t2.11,5.14q0,1.92-.89,3.5T16,15.3v3.55q0,.82-.59,1.41T14,20.85q-.3.52-.82.84T12,22Zm-2-3.15h4v-.9H10v.9Zm0-1.9h4V16H10v.95ZM9.8,14h1.45V11.3L9.05,9.1l1.05-1.05L12,9.95l1.9-1.9L14.95,9.1l-2.2,2.2V14h1.45q1.35-.65 2.2-1.91t.85-2.84q0-2.2-1.52-3.73T12,4T8.28,5.52T6.75,9.25q0,1.57.85,2.84T9.8,14ZM12,9.95ZM12,9Z" />
      </svg>
      <span>Besoin d&apos;aide ?</span>
    </button>
  );
}
