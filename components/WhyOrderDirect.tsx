"use client";
import { motion } from "framer-motion";

const reasons = [
  { icon: "💰", title: "20% Cheaper", desc: "No Zomato/Swiggy commission (25–30%). We pass savings directly to you." },
  { icon: "🌡️", title: "Fresher Food", desc: "Cooked to order, not sitting in a hot bag for 40 minutes. Always fresh." },
  { icon: "📞", title: "Talk to the Cook", desc: "WhatsApp directly with us. Customise your order, ask about ingredients." },
  { icon: "⚡", title: "45-Min Delivery", desc: "We cover a smaller radius so your food arrives faster and hotter." },
  { icon: "🌿", title: "Jain & Vegan Options", desc: "Tell us your preference on WhatsApp. We accommodate most dietary needs." },
  { icon: "🔒", title: "No Hidden Charges", desc: "Price you see is price you pay. No surge pricing, no platform fees." },
];

export default function WhyOrderDirect() {
  return (
    <section className="py-20 bg-orange-50" id="why-direct">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Why Order Direct vs Zomato/Swiggy?</h2>
          <p className="text-slate-600 max-w-xl mx-auto">We&apos;re not against those apps — but when you order direct, everyone wins.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <motion.div key={r.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" as const }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl p-6 border border-orange-100 shadow-sm hover:shadow-md transition-all">
              <div className="text-4xl mb-4">{r.icon}</div>
              <h3 className="font-bold text-slate-800 text-lg mb-2">{r.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4, ease: "easeOut" as const }} className="mt-12 bg-white rounded-3xl border-2 border-[#c2410c] p-8 text-center">
          <p className="text-2xl font-bold text-slate-800 mb-2">
            🎉 First Order Discount: <span className="text-[#c2410c]">₹20 Off</span>
          </p>
          <p className="text-slate-600 mb-5">Use code <strong>DIRECT20</strong> on your first WhatsApp order.</p>
          <a href="https://wa.me/919876543210?text=Hi%21%20I%20want%20to%20order.%20My%20promo%20code%20is%20DIRECT20" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25d366] text-white px-8 py-3 rounded-full font-bold hover:bg-[#20bc5a] transition-all">
            📲 Claim Discount on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
