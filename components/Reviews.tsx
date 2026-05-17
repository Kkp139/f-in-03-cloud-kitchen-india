"use client";
import { motion } from "framer-motion";

const reviews = [
  { name: "Priya Patel", area: "Satellite", plan: "Full Day Tiffin", rating: 5, text: "Best tiffin in Ahmedabad! My husband and I have been subscribing for 3 months. Food tastes like homemade, not like restaurant. Highly recommended!" },
  { name: "Rahul Shah", area: "Bodakdev", plan: "Lunch Tiffin", rating: 5, text: "Ordered Jain thali for the first time. Couldn't believe how fresh it was. They actually follow Jain rules strictly. Will order daily now." },
  { name: "Anita Desai", area: "SG Highway", plan: "First Order", rating: 5, text: "Used DIRECT20 promo code. Saved money and got better food than Swiggy. WhatsApp ordering is so easy. No app needed!" },
  { name: "Vikram Mehta", area: "Vastrapur", plan: "Corporate Box", rating: 5, text: "Our office orders 8 boxes daily. Same time delivery every day, never late. The team sends the weekly menu on Sunday itself. Very professional." },
  { name: "Sunita Joshi", area: "Navrangpura", plan: "Full Day Tiffin", rating: 5, text: "The masala dosa at dinner was exceptional. South Indian items are as good as restaurant. Very clean packaging too. Keep it up TiffinBox!" },
];

export default function Reviews() {
  return (
    <section className="py-20 bg-white" id="reviews">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">What Our Customers Say</h2>
          <div className="flex items-center justify-center gap-2">
            <span className="text-amber-400 text-xl">★★★★★</span>
            <span className="text-slate-600 font-medium">4.9/5 · 200+ orders completed</span>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div key={r.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" as const }}
              className="bg-orange-50 rounded-2xl p-6 border border-orange-100">
              <div className="flex mb-3">{Array.from({ length: r.rating }).map((_, j) => <span key={j} className="text-amber-400">★</span>)}</div>
              <p className="text-slate-700 text-sm leading-relaxed mb-4 italic">&quot;{r.text}&quot;</p>
              <div className="border-t border-orange-100 pt-4">
                <div className="font-bold text-slate-800">{r.name}</div>
                <div className="text-[#c2410c] text-xs font-medium">{r.area} · {r.plan}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
