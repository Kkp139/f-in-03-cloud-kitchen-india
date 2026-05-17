"use client";
import { motion } from "framer-motion";

const zones = [
  { area: "Satellite & Prahlad Nagar", time: "30–40 min", pin: "380015" },
  { area: "Bodakdev & Thaltej", time: "35–45 min", pin: "380054" },
  { area: "SG Highway Corridor", time: "35–45 min", pin: "380060" },
  { area: "Vastrapur & Jodhpur", time: "40–50 min", pin: "380015" },
  { area: "Navrangpura & Ellisbridge", time: "40–50 min", pin: "380006" },
  { area: "Gota & Chandkheda", time: "45–55 min", pin: "382481" },
];

export default function DeliveryZone() {
  return (
    <section className="py-20 bg-orange-50" id="delivery-zone">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Delivery Zones — Ahmedabad</h2>
          <p className="text-slate-600">We cover West & Central Ahmedabad. Check if we deliver to you!</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="grid sm:grid-cols-2 gap-4">
            {zones.map((zone, i) => (
              <motion.div key={zone.area} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.08, ease: "easeOut" as const }}
                className="bg-white rounded-xl p-4 border border-orange-100 shadow-sm">
                <div className="font-semibold text-slate-800 text-sm mb-1">{zone.area}</div>
                <div className="text-[#c2410c] text-xs font-medium mb-1">⏱ {zone.time}</div>
                <div className="text-slate-400 text-xs">PIN: {zone.pin}</div>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="bg-white rounded-3xl p-8 border border-orange-100 shadow-sm">
            <h3 className="font-bold text-slate-800 text-xl mb-4">Not sure if we deliver to you?</h3>
            <p className="text-slate-600 text-sm mb-6">WhatsApp us your area or PIN code and we&apos;ll confirm in 2 minutes.</p>
            <a href="https://wa.me/919876543210?text=Do%20you%20deliver%20to%20my%20area%3F%20My%20PIN%20is%20" target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25d366] text-white py-4 rounded-xl font-bold text-base hover:bg-[#20bc5a] transition-all w-full">
              📍 Check My Area on WhatsApp
            </a>
            <div className="mt-6 pt-6 border-t border-slate-100">
              <p className="text-xs text-slate-500 text-center">🕐 Lunch: 12:00–2:30pm | 🕔 Dinner: 7:00–9:30pm<br />Pre-order required 2 hours in advance</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
