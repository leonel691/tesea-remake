"use client";

import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link
      className="flex items-center gap-3.5 group"
      href="/"
    >
      <div className="relative">
        <div className="absolute -inset-1"></div>
        <Image
          src="/images/logo/logo.jpeg"
          alt="PAPO"
          width={44}
          height={44}
          className="relative w-11 h-11 rounded-sm"
        />
      </div>
      <div className="flex flex-col">
        <span className="text-2xl font-black tracking-tight text-white leading-none">
          PAPO
        </span>
        <span className="text-[10px] text-gray-400 font-medium tracking-wider uppercase mt-1">
          Smart FinTech &amp; Wallet
        </span>
      </div>
    </Link>
  );
}
