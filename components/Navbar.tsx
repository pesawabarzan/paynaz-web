// components/Navbar.tsx
import Link from "next/link";

const links = [
  { href: "/products", label: "محصولات" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "ارتباط" },
];

export default function Navbar() {
  return (
    <header className="py-5 flex items-center justify-between">
      <Link href="/" className="text-xl font-bold">Paynaz</Link>
      <nav className="flex items-center gap-5 text-sm">
        {links.map(l => (
          <Link key={l.href} href={l.href} className="hover:opacity-80 transition-opacity">
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
