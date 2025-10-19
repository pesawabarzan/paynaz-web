import { Instagram, Phone, MapPin } from "lucide-react";

export const metadata = { title: "ارتباط | Sandale Paynaz" };

export default function ContactPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#F7F2EC] text-[#1F2937]">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="rounded-3xl bg-white p-6 ring-1 ring-black/5 shadow-sm">
            <h1 className="font-extrabold text-2xl mb-4">سفارش و پشتیبانی</h1>
            <div className="space-y-3 text-[#1F2937]/80">
              <a href="https://www.instagram.com/sandale.paynaz/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:underline">
                <Instagram size={18} /> دایرکت اینستاگرام
              </a>
              <a href="tel:+989000000000" className="flex items-center gap-2 hover:underline">
                <Phone size={18} /> 0900 000 0000
              </a>
              <div className="flex items-center gap-2">
                <MapPin size={18} /> ارسال به سراسر ایران
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-[#FFFDF8]/60 p-6 ring-1 ring-black/5">
            <h2 className="font-extrabold text-xl mb-4">نکات نگهداری</h2>
            <ul className="list-disc pr-5 text-[#1F2937]/80 leading-8">
              <li>در جعبه‌اش نگه‌داری کنید.</li>
              <li>در صورت خیس شدن با پارچه خشک کنید.</li>
              <li>هر از گاهی واکس بی‌رنگ بزنید.</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
