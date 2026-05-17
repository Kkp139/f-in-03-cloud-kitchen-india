"use client";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Lunch Tiffin",
    price: "₹1,299",
    period: "/ month",
    unit: "₹43/day",
    desc: "Daily fresh lunch, Mon–Sat",
    items: ["Gujarati or North Indian daily", "1 sabzi + dal/kadhi + rice + 3 roti", "Jain option available", "Monthly auto-renewal", "Skip days via WhatsApp"],
    highlight: false,
    color: "border-orange-200",
  },
  {
    name: "Full Day Tiffin",
    price: "₹2,199",
    period: "/ month",
    unit: "₹73/day",
    desc: "Lunch + Dinner, Mon–Sat",
    items: ["Lunch + dinner daily", "Different menu each meal", "Weekend plan available", "Jain & no-onion options", "Priority delivery"],
    highlight: true,
    color: "border-[#c2410c]",
  },
  {
    name: "Corporate Box",
    price: "₹899",
    period: "/ month",
    unit: "₹30/day",
    desc: "Office lunch delivery only",
    items: ["Bulk orders (min 5 boxes)", "Same office delivery time", "Weekly menu plan shared", "Invoice for reimbursement", "₹270/box for 10+ daily"],
    highlight: false,
    color: "border-orange-200",
  },
];

export default function SubscriptionPlans() {
  return (
    <section className="py-20 bg-white" id="plans">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <span className="text-[#c2410c] font-semibold text-sm uppercase tracking-wider">Save More</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mt-2 mb-4">Subscription Meal Plans</h2>
          <p className="text-slate-600 max-w-xl mx-auto">Pay monthly, eat fresh daily. Cancel anytime via WhatsApp.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div key={plan.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" as const }}
              className={`rounded-3xl border-2 p-8 relative ${plan.color} ${plan.highlight ? "shadow-xl scale-105" : "shadow-sm"}`}>
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#c2410c] text-white text-xs font-bold px-4 py-1.5 rounded-full">Most Popular</div>
              )}
              <h3 className="text-xl font-bold text-slate-800 mb-1">{plan.name}</h3>
              <p className="text-slate-500 text-sm mb-4">{plan.desc}</p>
              <div className="mb-1">
                <span className="text-3xl font-bold text-[#c2410c]">{plan.price}</span>
                <span className="text-slate-500 text-sm">{plan.period}</span>
              </div>
              <p className="text-green-600 text-sm font-semibold mb-6">{plan.unit} per person</p>
              <ul className="space-y-3 mb-8">
                {plan.items.map(item => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="text-green-500 mt-0.5 shrink-0">✓</span>{item}
                  </li>
                ))}
              </ul>
              <a href={`https://wa.me/919876543210?text=I%20want%20to%20subscribe%20to%20the%20${encodeURIComponent(plan.name)}%20plan`} target="_blank" rel="noopener noreferrer"
                className={`block text-center py-3 rounded-xl font-bold text-sm transition-all ${plan.highlight ? "bg-[#c2410c] text-white hover:bg-[#9a3412]" : "bg-orange-50 text-[#c2410c] border border-orange-200 hover:bg-orange-100"}`}>
                Subscribe via WhatsApp
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
