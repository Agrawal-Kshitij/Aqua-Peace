import { CalendarDays, MapPin, ShieldCheck } from 'lucide-react';

function Profile() {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[2.5rem] border border-slate-200/70 bg-white/80 p-8 shadow-sm sm:p-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-600">Profile</p>
            <h1 className="mt-3 font-display text-3xl font-semibold text-slate-900">Ava Chen</h1>
            <p className="mt-3 text-sm leading-8 text-slate-600">Private concierge plan • 2 active services</p>
          </div>
          <div className="rounded-[2rem] border border-slate-200/70 bg-slate-50/70 p-6">
            <div className="flex items-center gap-2 text-brand-700"><ShieldCheck size={16} /> Verified member</div>
            <p className="mt-3 text-sm text-slate-600">Priority support and tailored delivery windows.</p>
          </div>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-[2rem] border border-slate-200/70 bg-slate-50/70 p-6">
            <div className="flex items-center gap-2 text-slate-700"><MapPin size={16} /> Delivery address</div>
            <p className="mt-3 text-sm text-slate-600">118 Harbor Avenue, Suite 3, New York, NY</p>
          </div>
          <div className="rounded-[2rem] border border-slate-200/70 bg-slate-50/70 p-6">
            <div className="flex items-center gap-2 text-slate-700"><CalendarDays size={16} /> Last delivery</div>
            <p className="mt-3 text-sm text-slate-600">July 8, 2026 • 6:30 AM</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
