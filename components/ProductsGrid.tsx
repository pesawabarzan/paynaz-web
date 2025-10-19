"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Instagram, ArrowLeft } from "lucide-react";

export default function ProductsGrid({ data }: { data: {id:number;name:string;price:string;img:string}[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {data.map(p => (
        <motion.article key={p.id} initial={{opacity:0,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
          transition={{duration:0.4}}
          className="group rounded-3xl overflow-hidden bg-white shadow-sm ring-1 ring-black/5 hover:shadow-xl hover:-translate-y-1 transition">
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
              <a href="https://www.instagram.com/sandale.paynaz/" target="_blank" rel="noopener noreferrer"
                 className="inline-flex items-center gap-2 text-sm rounded-xl border border-black/10 px-3 py-2 hover:bg-black/5">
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
  );
}
