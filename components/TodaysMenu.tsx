"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "Gujarati", "North Indian", "South Indian", "Jain", "Snacks"];

const menuItems = [
  { name: "Gujarati Thali", category: "Gujarati", price: 99, desc: "Dal, Sabzi, Roti, Rice, Kadhi, Papad, Pickle", emoji: "🍛", veg: true, jain: false },
  { name: "Jain Thali", category: "Jain", price: 109, desc: "No onion no garlic. Dal, Sabzi, Roti, Rice, Papad", emoji: "🥘", veg: true, jain: true },
  { name: "Dal Makhani + Roti", category: "North Indian", price: 79, desc: "Creamy Dal Makhani with 3 butter rotis", emoji: "🫕", veg: true, jain: false },
  { name: "Idli Sambar (4 pcs)", category: "South Indian", price: 59, desc: "Soft idlis with sambar and coconut chutney", emoji: "🍚", veg: true, jain: false },
  { name: "Masala Dosa", category: "South Indian", price: 69, desc: "Crispy dosa with potato masala filling", emoji: "🥞", veg: true, jain: false },
  { name: "Khandvi", category: "Snacks", price: 49, desc: "Gujarati gram flour rolls with tempering", emoji: "🌯", veg: true, jain: true },
  { name: "Paneer Butter Masala + 2 Roti", category: "North Indian", price: 119, desc: "Rich creamy paneer curry with butter rotis", emoji: "🍲", veg: true, jain: false },
  { name: "Dhokla (6 pcs)", category: "Snacks", price: 45, desc: "Steamed chickpea flour snack with chutney", emoji: "🟡", veg: true, jain: true },
];

export default function TodaysMenu() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? menuItems : menuItems.filter(m => m.category === active);

  return (
    <section className="py-20 bg-white" id="menu">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-10">
          <span className="text-[#c2410c] font-semibold text-sm uppercase tracking-wider">Fresh Daily</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mt-2 mb-2">Today&apos;s Menu</h2>
          <p className="text-slate-500">Updated every morning. Order before 11am for lunch, before 5pm for dinner.</p>
        </motion.div>

        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {categories.map(c => (
            <button key={c} onClick={() => setActive(c)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${active === c ? "bg-[#c2410c] text-white shadow-md" : "bg-orange-50 text-slate-600 hover:bg-orange-100"}`}>
              {c}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: "easeOut" as const }}
            className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {filtered.map((item, i) => (
              <motion.div key={item.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05, ease: "easeOut" as const }}
                className="bg-orange-50 rounded-2xl p-5 border border-orange-100 hover:shadow-md transition-shadow">
                <div className="text-4xl mb-3">{item.emoji}</div>
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-bold text-slate-800 text-sm leading-tight">{item.name}</h3>
                  {item.jain && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium shrink-0 ml-1">Jain</span>}
                </div>
                <p className="text-slate-500 text-xs mb-3 leading-relaxed">{item.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#c2410c] text-lg">₹{item.price}</span>
                  <a href={`https://wa.me/919876543210?text=1%20${encodeURIComponent(item.name)}%20please!`} target="_blank" rel="noopener noreferrer"
                    className="bg-[#25d366] text-white text-xs px-3 py-1.5 rounded-full font-bold hover:bg-[#20bc5a] transition-colors">Order</a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 text-center">
          <a href="https://wa.me/919876543210?text=Can%20I%20see%20the%20full%20menu%3F" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#c2410c] hover:bg-[#9a3412] text-white px-8 py-3 rounded-full font-bold transition-all">
            📱 See Full Menu on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
