export const metadata = { title: "درباره ما | Sandale Paynaz" };

export default function AboutPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#F7F2EC] text-[#1F2937]">
      <section className="bg-[#FFFDF8]/60 border-b border-black/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <h1 className="text-3xl sm:text-4xl font-extrabold">دربارهٔ ما</h1>
            <p className="text-[#1F2937]/80 leading-8">
              دست‌سازه‌های باکیفیت، طراحی مینیمال و راحتی تمام‌روز؛ سفارشی‌سازی سایز و رنگ.
            </p>
            <ul className="text-[#1F2937]/80 leading-8 list-disc pr-5">
              <li>راحتی کم‌نظیر با زیره‌های سبک و ضدلغزش</li>
              <li>چرم طبیعی و متریال درجه‌یک</li>
              <li>ساخت دست با کنترل کیفیت دقیق</li>
              <li>ارسال به سراسر ایران</li>
            </ul>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-[0_20px_60px_-20px_rgba(31,41,55,0.18)] ring-1 ring-black/5">
            <blockquote className="text-[#1F2937]/80 italic">
              «واقعاً راحت! یک روز کامل پوشیدم و خسته نشدم.»
            </blockquote>
            <div className="mt-4 text-sm text-[#6B7280]">— مشتری تهران</div>
          </div>
        </div>
      </section>
    </main>
  );
}
