// app/layout.tsx
import "./globals.css";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

export const metadata = {
  title: "Sandale Paynaz",
  description: "صندل‌های مینیمال و لوکس",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="min-h-screen bg-[#F7F2EC] text-[#1F2937]">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
