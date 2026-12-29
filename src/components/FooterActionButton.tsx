"use client";

import type { ReactNode } from "react";

type FooterAction =
  | "project"
  | "internship"
  | "training"
  | "expert"
  | "talent";

const actionEvents: Record<FooterAction, string> = {
  project: "te-sea:open-project-help",
  internship: "te-sea:open-internship-help",
  training: "te-sea:open-training-help",
  expert: "te-sea:open-expert-help",
  talent: "te-sea:open-talent-help",
};

export default function FooterActionButton({
  action,
  children,
  className,
}: {
  action: FooterAction;
  children: ReactNode;
  className: string;
}) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(actionEvents[action]))}
      className={`${className} text-left`}
    >
      {children}
    </button>
  );
}
