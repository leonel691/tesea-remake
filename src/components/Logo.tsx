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
        <div className="absolute -inset-1 bg-linear-to-r from-papo-orange to-papo-navy rounded-xl blur-sm opacity-70 group-hover:opacity-100 transition duration-300"></div>
        <Image
          src="/images/logo/logo.jpeg"
          alt="PAPO"
          width={44}
          height={44}
          className="relative w-11 h-11 rounded-xl object-cover shadow-lg border border-papo-orange/40 bg-[#0A0E1A]"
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
