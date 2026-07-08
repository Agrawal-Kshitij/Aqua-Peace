import { Mail, MapPin, Phone } from 'lucide-react';

function Contact() {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[2.5rem] border border-slate-200/70 bg-white/80 p-8 shadow-sm sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-600">Contact</p>
          <h1 className="mt-4 font-display text-3xl font-semibold text-slate-900">Let’s create a tailored delivery experience.</h1>
          <p className="mt-4 text-base leading-8 text-slate-600">From private homes to boutique offices, our concierge team can design a plan around your routine.</p>
          <div className="mt-8 space-y-4 text-sm text-slate-600">
            <div className="flex items-center gap-3"><Mail size={16} className="text-brand-700" /> hello@peaceaqua.com</div>
            <div className="flex items-center gap-3"><Phone size={16} className="text-brand-700" /> +1 (800) 555-0199</div>
            <div className="flex items-center gap-3"><MapPin size={16} className="text-brand-700" /> 118 Harbor Avenue, New York</div>
          </div>
        </div>
        <div className="rounded-[2.5rem] border border-slate-200/70 bg-slate-50/70 p-8 shadow-sm sm:p-10">
          <form className="space-y-5">
            <label className="block text-sm font-medium text-slate-700">
              Name
              <input className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Email
              <input className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Message
              <textarea className="mt-2 min-h-32 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" />
            </label>
            <button className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white">Send inquiry</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
