"use client";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const dishes = ["Gujarati Thali 🍛", "Punjabi Dal Makhani 🫕", "South Indian Meals 🍚", "Jain Options ✅"];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#c2410c] via-[#ea580c] to-[#f97316] pt-16">
      <div className="absolute inset-0 opacity-10">
        {["🍛","🍱","🥘","🍲","🥗"].map((e, i) => (
          <motion.span key={i} className="absolute text-5xl" style={{ top: `${15 + i * 18}%`, left: `${5 + i * 20}%` }}
            animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }} transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut" as const }}
          >{e}</motion.span>
        ))}
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 bg-white/20 border border-white/30 text-white text-sm px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              Now delivering in Ahmedabad & Surat
            </span>
          </motion.div>

          <motion.h1 variants={item} className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            Ghar Jaisa Khana, <br /><span className="text-yellow-200">Seedha WhatsApp Pe</span>
          </motion.h1>

          <motion.p variants={item} className="text-orange-100 text-lg mb-8">
            No app, no commission. Order fresh homestyle food directly on WhatsApp. Delivered hot in 45 minutes. ₹89 onwards.
          </motion.p>

          <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 mb-10">
            <a href="https://wa.me/919876543210?text=Hi%20TiffinBox%2C%20I%20want%20to%20place%20an%20order!" target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25d366] hover:bg-[#20bc5a] text-white px-8 py-4 rounded-full font-bold text-base transition-all shadow-lg">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Order Now on WhatsApp
            </a>
            <a href="#plans" className="flex items-center justify-center bg-white/20 hover:bg-white/30 border border-white/40 text-white px-8 py-4 rounded-full font-bold text-base transition-all backdrop-blur-sm">
              View Meal Plans
            </a>
          </motion.div>

          <motion.div variants={item} className="flex flex-wrap gap-2">
            {dishes.map(d => (
              <span key={d} className="bg-white/15 border border-white/20 text-white text-sm px-3 py-1.5 rounded-full backdrop-blur-sm">{d}</span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" as const }}
          className="hidden md:flex flex-col gap-4">
          <div className="bg-white rounded-3xl p-6 shadow-2xl">
            <div className="text-3xl mb-3">🍱</div>
            <h3 className="font-bold text-slate-800 text-lg mb-1">Today&apos;s Special</h3>
            <p className="text-slate-600 text-sm mb-3">Gujarati Thali — Dal, Sabzi, Roti, Rice, Kadhi, Papad, Pickle</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-[#c2410c]">₹99</span>
              <a href="https://wa.me/919876543210?text=1%20Gujarati%20Thali%20please!" target="_blank" rel="noopener noreferrer"
                className="bg-[#25d366] text-white text-sm px-4 py-2 rounded-full font-bold">Order →</a>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[{label:"Orders Today",val:"85+"},{label:"Happy Customers",val:"2,000+"},{label:"Delivery Time",val:"45 min"}].map(s => (
              <div key={s.label} className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl p-4 text-center text-white">
                <div className="text-xl font-bold">{s.val}</div>
                <div className="text-xs text-orange-100">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60L1440 60L1440 20C1200 50 960 5 720 20C480 35 240 0 0 20L0 60Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
