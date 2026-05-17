export default function Footer() {
  return (
    <footer className="bg-[#1c1917] text-white pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🍱</span>
              <span className="text-xl font-bold text-orange-400">TiffinBox</span>
            </div>
            <p className="text-slate-400 text-sm mb-3">Fresh homestyle food, delivered daily. FSSAI Reg. No. 24320005000123</p>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#25d366] text-sm font-medium hover:underline">
              📲 +91 98765 43210
            </a>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Menu Categories</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              {["Gujarati Thali","Jain Thali","North Indian","South Indian","Snacks","Party Orders"].map(l => <li key={l}>• {l}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Subscription Plans</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              {["Lunch Tiffin","Full Day Tiffin","Corporate Box","Weekend Plan","Trial Week"].map(l => <li key={l}>• {l}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Delivery Areas</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              {["Satellite","Prahlad Nagar","Bodakdev","Thaltej","SG Highway","Vastrapur","Navrangpura","Ellisbridge"].map(l => <li key={l}>• {l}</li>)}
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8">
          <p className="text-slate-500 text-xs leading-relaxed mb-3">
            TiffinBox Cloud Kitchen, Ahmedabad — Fresh homestyle Gujarati tiffin and meal delivery service. Order directly on WhatsApp for same-day delivery across Satellite, Bodakdev, Prahlad Nagar, Thaltej, SG Highway, Vastrapur and Navrangpura. Daily lunch and dinner subscription plans available. FSSAI licensed. Jain and no-onion-garlic options available.
          </p>
          <p className="text-slate-600 text-xs">© 2024 TiffinBox Cloud Kitchen. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
