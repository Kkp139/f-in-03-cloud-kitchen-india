"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  { q: "How do I place an order?", a: "Simply WhatsApp us at +91 98765 43210! Say what you want from today's menu and your address. We confirm within 5 minutes and deliver in 45 minutes." },
  { q: "Is Jain food really Jain (no onion/garlic/root vegetables)?", a: "Yes, absolutely. Our Jain thali and Jain items are prepared in a separate vessel with no onion, garlic, potato, carrot, beetroot or underground vegetables. Please mention 'Jain' when ordering." },
  { q: "Can I skip days on my subscription?", a: "Yes! Just WhatsApp us before 9am for lunch or before 3pm for dinner to skip that meal. No charges for skipped days." },
  { q: "What if my order arrives late or is cold?", a: "We take quality seriously. If your order is more than 15 minutes late or arrives cold, WhatsApp us and we'll give you a free meal credit or refund." },
  { q: "Do you deliver on weekends?", a: "Saturday yes, Sunday no. We prepare Sunday as our kitchen rest/prep day. Full Day Tiffin subscribers get a Saturday breakfast special as compensation." },
  { q: "Can I order for a party or event?", a: "Yes! We do bulk orders for parties, puja events, office gatherings. Minimum 20 plates with 48-hour advance notice. WhatsApp us to discuss menu and pricing." },
  { q: "How is payment done?", a: "UPI (GPay, PhonePe, Paytm), cash on delivery, or monthly subscription via bank transfer. No cards currently." },
  { q: "Do you have any allergen information?", a: "Our menu uses common Indian ingredients including wheat, milk, peanuts, and tree nuts. Please inform us of any serious allergies when ordering and we will accommodate where possible." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="py-20 bg-orange-50" id="faq">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Frequently Asked Questions</h2>
        </motion.div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05, ease: "easeOut" as const }}
              className="bg-white border border-orange-100 rounded-xl overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between px-6 py-4 text-left font-semibold text-slate-800 hover:bg-orange-50 transition-colors">
                <span className="text-sm">{faq.q}</span>
                <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="text-[#c2410c] text-2xl leading-none ml-4 shrink-0">+</motion.span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeOut" as const }} className="overflow-hidden">
                    <p className="px-6 pb-5 text-slate-600 text-sm leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
