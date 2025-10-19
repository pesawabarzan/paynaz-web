// components/SiteHeader.tsx
"use client";

import Link from "next/link";
import { Instagram } from "lucide-react";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-[#FFFDF8]/70 border-b border-black/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#E6C17D]/80 shadow-md">
            <span className="text-sm font-black tracking-widest">SP</span>
          </span>
          <span className="font-extrabold tracking-tight text-lg">صندل پاینَز</span>
          <span className="hidden sm:inline text-[#6B7280] text-sm">Sandale Paynaz</span>
        </div>
        <nav className="flex items-center gap-2 sm:gap-3">
          <Link href="/products" className="px-3 py-2 rounded-full hover:bg-black/5 transition text-sm">محصولات</Link>
          <Link href="/about"    className="px-3 py-2 rounded-full hover:bg-black/5 transition text-sm">درباره ما</Link>
          <Link href="/contact"  className="px-3 py-2 rounded-full hover:bg-black/5 transition text-sm">ارتباط</Link>
          <a
            href="https://www.instagram.com/sandale.paynaz/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#1F2937] text-white px-4 py-2 text-sm hover:opacity-90 active:opacity-80"
          >
            <Instagram size={16} /> اینستاگرام
          </a>
        </nav>
      </div>
    </header>
  );
}
