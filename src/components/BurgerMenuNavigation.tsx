import Link from "next/link";
import { onglets } from "../data/onglets.js";

export default function BurgerMenuNavigation({
  onClose,
}: {
  onClose: () => void;
}) {
  return (
    <ul className="flex flex-col divide-y divide-gray-300/10 border-b border-gray-300/10 px-1">
      {onglets.map(({ id, label, href, icon: Icon, iconMore: IconMore }) => (
        <li key={id}>
          <div className="flex items-center gap-2 py-3">
            <Icon className="h-5 w-5 shrink-0" />
            <div className="flex-1 text-left text-sm font-medium text-white">
              {href ? (
                <Link href={href} onClick={onClose}>
                  {label}
                </Link>
              ) : (
                <span>{label}</span>
              )}
            </div>
            {IconMore && (
              <IconMore aria-hidden="true" className="h-5 w-5 shrink-0" />
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
