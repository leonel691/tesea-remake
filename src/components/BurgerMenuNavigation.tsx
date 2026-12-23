"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { onglets } from "../data/onglets";

export default function BurgerMenuNavigation({
  onClose,
}: {
  onClose: () => void;
}) {
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);

  return (
    <ul className="flex flex-col divide-y divide-gray-300/10 border-b border-gray-300/10 px-1">
      {onglets.map((onglet) => (
        <li key={onglet.id}>
          {"children" in onglet ? (
            <>
              <button
                type="button"
                aria-expanded={expandedMenu === onglet.id}
                onClick={() =>
                  setExpandedMenu(
                    expandedMenu === onglet.id ? null : onglet.id,
                  )
                }
                className="flex w-full items-center gap-2 py-3 text-left"
              >
                <onglet.icon aria-hidden="true" className="h-5 w-5 shrink-0" />
                <span className="flex-1 text-sm font-medium text-white">
                  {onglet.label}
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-5 w-5 shrink-0 transition-transform ${
                    expandedMenu === onglet.id ? "rotate-180" : ""
                  }`}
                />
              </button>
              {expandedMenu === onglet.id && (
                <ul className="grid gap-2 pb-3">
                  {onglet.children.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/3 p-2"
                      >
                        <Image
                          src={item.image}
                          alt=""
                          width={80}
                          height={48}
                          className="h-12 w-20 shrink-0 rounded-md object-cover"
                        />
                        <span className="min-w-0">
                          <span className="block text-sm font-medium text-white">
                            {item.titre}
                          </span>
                          <span className="mt-0.5 block text-xs leading-relaxed text-gray-400">
                            {item.description}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </>
          ) : (
            <Link
              href={onglet.href}
              onClick={onClose}
              className="flex items-center gap-2 py-3 text-sm font-medium text-white"
            >
              <onglet.icon aria-hidden="true" className="h-5 w-5 shrink-0" />
              {onglet.label}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
