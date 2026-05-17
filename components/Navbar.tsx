"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = ["Menu", "Why Direct", "Plans", "Delivery Zone", "Reviews"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-orange-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🍱</span>
          <span className="text-xl font-bold text-[#c2410c]">TiffinBox</span>
          <span className="hidden sm:block text-xs text-slate-500 ml-1">Cloud Kitchen</span>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(" ", "-")}`} className="text-sm font-medium text-slate-600 hover:text-[#c2410c] transition-colors">{l}</a>
          ))}
        </nav>
        <a
          href="https://wa.me/919876543210?text=Hi%20TiffinBox%2C%20I%20want%20to%20place%20an%20order!"
          target="_blank" rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 bg-[#25d366] hover:bg-[#20bc5a] text-white px-4 py-2 rounded-full text-sm font-bold transition-all"
        >
          📲 Order on WhatsApp
        </a>
        <button onClick={() => setOpen(!open)} className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-orange-50">
          <div className="w-5 h-0.5 bg-current mb-1" /><div className="w-5 h-0.5 bg-current mb-1" /><div className="w-5 h-0.5 bg-current" />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25, ease: "easeOut" as const }} className="md:hidden overflow-hidden bg-white border-t border-orange-100">
            <div className="px-6 py-4 flex flex-col gap-4">
              {links.map(l => <a key={l} href={`#${l.toLowerCase().replace(" ", "-")}`} onClick={() => setOpen(false)} className="text-sm font-medium text-slate-700">{l}</a>)}
              <a href="https://wa.me/919876543210?text=Hi%20TiffinBox%2C%20I%20want%20to%20place%20an%20order!" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-[#25d366] text-white py-3 rounded-full font-bold text-sm">📲 Order on WhatsApp</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
