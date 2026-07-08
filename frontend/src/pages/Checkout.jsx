import { ArrowRight, CreditCard, MapPin, ShieldCheck } from 'lucide-react';

function Checkout() {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2.5rem] border border-slate-200/70 bg-white/80 p-8 shadow-sm">
          <h1 className="font-display text-3xl font-semibold text-slate-900">Checkout</h1>
          <form className="mt-8 space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium text-slate-700">
                Full name
                <input className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none ring-0" placeholder="Ava Chen" />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Email
                <input className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none ring-0" placeholder="ava@studio.com" />
              </label>
            </div>
            <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
              <MapPin size={16} />
              <input className="w-full bg-transparent outline-none" placeholder="Delivery address" />
            </label>
            <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
              <CreditCard size={16} />
              <input className="w-full bg-transparent outline-none" placeholder="Card number" />
            </label>
            <button className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white">Complete order <ArrowRight size={16} /></button>
          </form>
        </div>
        <div className="rounded-[2.5rem] border border-slate-200/70 bg-slate-50/70 p-8 shadow-sm">
          <div className="flex items-center gap-2 text-brand-700"><ShieldCheck size={18} /> Secure checkout</div>
          <h2 className="mt-5 font-display text-2xl font-semibold text-slate-900">Your order is protected end-to-end.</h2>
          <div className="mt-6 space-y-3 text-sm text-slate-600">
            <div className="flex justify-between"><span>Studio 750ml</span><span>$24.00</span></div>
            <div className="flex justify-between"><span>Signature 330ml</span><span>$18.00</span></div>
            <div className="flex justify-between border-t border-slate-200 pt-3 font-semibold text-slate-900"><span>Total</span><span>$42.00</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
