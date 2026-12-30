"use client";

export default function BurgerMenu({
  onClick,
}: {
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Ouvrir le menu"
      className="relative z-20 flex h-11 w-11 touch-manipulation items-center justify-center"
    >
      <svg
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        height="24"
        width="24"
        fill="var(--papo-palette-e3e3e3)"
      >
        <path d="M3,18V16H21v2H3Zm0-5V11H21v2H3ZM3,8V6H21V8H3Z" />
      </svg>
    </button>
  );
}