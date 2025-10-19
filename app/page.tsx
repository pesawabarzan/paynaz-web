// app/page.tsx — fixed JSX + no Tailwind custom tokens
'use client'

import { motion } from 'framer-motion'
import { Instagram, Phone, ShoppingBag, ArrowLeft, MapPin } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function Page() {
  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#F7F2EC] text-[#1F2937] selection:bg-[#E6C17D]/40 selection:text-[#1F2937]"
    >


      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#E6C17D]/20 blur-2xl" />
          <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[#8BD3C7]/20 blur-3xl" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h1 data-testid="hero-title" className="text-3xl sm:text-5xl font-extrabold leading-tight">
              سبکِ تابستونیِ لوکس، با{' '}
              <span className="underline decoration-[#E6C17D] underline-offset-8">پاینَز</span>
            </h1>
            <p className="text-[#6B7280] text-base sm:text-lg leading-8">
              دست‌سازه‌های باکیفیت، طراحی مینیمال و راحتیِ تمام‌روز. سفارش مستقیم از اینستاگرام یا واتساپ.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {/* TODO: شماره واتساپ واقعی را جایگزین کنید */}
              <a
                href="https://wa.me/989000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#E6C17D] px-5 py-3 text-sm font-semibold text-[#1F2937] shadow-[0_20px_60px_-20px_rgba(31,41,55,0.18)] hover:translate-y-[-1px] active:translate-y-[0] transition"
              >
                <ShoppingBag size={18} /> سفارش سریع
              </a>
              {/* TODO: شماره تماس واقعی را جایگزین کنید */}
              <a
                href="tel:+989000000000"
                className="inline-flex items-center gap-2 rounded-xl border border-black/10 bg-white px-5 py-3 text-sm text-[#1F2937] hover:bg-black/5"
              >
                <Phone size={18} /> تماس مستقیم
              </a>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-xs text-[#6B7280]">
                ساخت ایران • تضمین راحتی
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-3xl overflow-hidden shadow-[0_20px_60px_-20px_rgba(31,41,55,0.18)]">
              <Image src="/hero-sandal.jpg" alt="صندل چرمی مینیمال" fill className="object-cover" />
            </div>
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 rounded-2xl bg-white/90 backdrop-blur px-5 py-3 shadow-[0_20px_60px_-20px_rgba(31,41,55,0.18)] flex items-center gap-3">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#8BD3C7]/40">🌿</span>
              <span className="text-sm">چرم طبیعی • رنگ سفارشی</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Products */}
      <section id="products" data-testid="products-section" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">محبوب‌ترین‌ها</h2>
            <p className="text-[#6B7280] mt-2">گزیده‌ای از مدل‌های پرفروش. برای سفارش سایز و رنگ در دایرکت پیام دهید.</p>
          </div>
          <a
            href="https://www.instagram.com/sandale.paynaz/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1 text-sm hover:underline"
          >
            مشاهده همه در اینستاگرام <ArrowLeft size={16} />
          </a>
        </div>

        <div data-testid="products-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { id: 1, name: 'مدل لُرین', price: '۱,۹۸۰,۰۰۰', img: '/p1.jpg' },
            { id: 2, name: 'مدل آیوی', price: '۲,۱۵۰,۰۰۰', img: '/p2.jpg' },
            { id: 3, name: 'مدل سِنا', price: '۲,۳۹۰,۰۰۰', img: '/p3.jpg' },
            { id: 4, name: 'مدل لِکس', price: '۱,۸۹۰,۰۰۰', img: '/p4.jpg' },
            { id: 5, name: 'مدل نُوا', price: '۲,۱۰۰,۰۰۰', img: '/p5.jpg' },
            { id: 6, name: 'مدل آورا', price: '۲,۴۹۰,۰۰۰', img: '/p6.jpg' },
          ].map((p) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="group rounded-3xl overflow-hidden bg-white shadow-sm ring-1 ring-black/5 hover:shadow-xl hover:-translate-y-1 transition"
            >
              <div className="relative aspect-square">
                <Image src={p.img} alt={p.name} fill className="object-cover" />
                <div className="absolute left-3 top-3 rounded-full bg-[#FFFDF8]/90 px-3 py-1 text-xs shadow">ارسال سریع</div>
              </div>
              <div className="p-4 sm:p-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold">{p.name}</h3>
                  <span className="text-[#D4A373] font-bold">{p.price} تومان</span>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href="https://www.instagram.com/sandale.paynaz/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm rounded-xl border border-black/10 px-3 py-2 hover:bg-black/5"
                  >
                    <Instagram size={16} /> سفارش از دایرکت
                  </a>
                  <a href="https://wa.me/989000000000" target="_blank" rel="noopener noreferrer" className="text-sm underline hover:no-underline">
                    واتساپ
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-[#FFFDF8]/60 border-y border-black/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold">چرا پاینَز؟</h2>
            <ul className="text-[#1F2937]/80 leading-8 list-disc pr-5">
              <li>راحتی کم‌نظیر با زیره‌های سبک و ضدلغزش</li>
              <li>چرم طبیعی و متریال درجه‌یک</li>
              <li>ساخت دست با کنترل کیفیت دقیق</li>
              <li>سفارشی‌سازی سایز و رنگ</li>
            </ul>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-[0_20px_60px_-20px_rgba(31,41,55,0.18)] ring-1 ring-black/5">
            <blockquote className="text-[#1F2937]/80 italic">
              «به‌معنی واقعی کلمه راحت! من یک روز کامل باهاش راه رفتم و اصلاً خسته نشدم. رنگ کرمشم فوق‌العاده‌ست.»
            </blockquote>
            <div className="mt-4 text-sm text-[#6B7280]">— مشتری تهران</div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="rounded-3xl bg-white p-6 ring-1 ring-black/5 shadow-sm">
            <h3 className="font-extrabold text-xl mb-4">سفارش و پشتیبانی</h3>
            <div className="space-y-3 text-[#1F2937]/80">
              <a href="https://www.instagram.com/sandale.paynaz/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:underline">
                <Instagram size={18} /> دایرکت اینستاگرام
              </a>
              {/* TODO: شماره تماس واقعی را جایگزین کنید */}
              <a href="tel:+989000000000" className="flex items-center gap-2 hover:underline">
                <Phone size={18} /> 0900 000 0000
              </a>
              <div className="flex items-center gap-2">
                <MapPin size={18} /> ارسال به سراسر ایران
              </div>
            </div>
          </div>
          <div className="rounded-3xl bg-[#FFFDF8]/60 p-6 ring-1 ring-black/5">
            <h3 className="font-extrabold text-xl mb-4">نکات نگهداری</h3>
            <ul className="list-disc pr-5 text-[#1F2937]/80 leading-8">
              <li>برای حفظ فرم، در جعبه‌ی خودش نگه‌داری کنید.</li>
              <li>تماس مستقیم با آب را محدود کنید؛ در صورت خیس شدن با پارچه خشک نمایید.</li>
              <li>برای طول عمر بیش‌تر، از واکس بی‌رنگ استفاده کنید.</li>
            </ul>
          </div>
        </div>
      </section>

    </main>
  )
}
