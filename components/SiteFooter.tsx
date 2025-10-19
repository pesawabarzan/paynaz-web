// components/SiteFooter.tsx
import { Instagram } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="border-t border-black/5 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between text-sm text-[#6B7280]">
        <span>© {new Date().getFullYear()} Sandale Paynaz</span>
        <a
          href="https://www.instagram.com/sandale.paynaz/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 hover:text-[#1F2937]"
        >
          <Instagram size={16} /> دنبال‌مان کنید
        </a>
      </div>
    </footer>
  );
}
