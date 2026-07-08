import { ArrowRight, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';

function Signup() {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-[2.5rem] border border-slate-200/70 bg-white/80 p-8 shadow-sm sm:p-10">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-600">Create account</p>
          <h1 className="mt-4 font-display text-3xl font-semibold text-slate-900">Design your delivery experience from day one.</h1>
          <p className="mt-4 text-base leading-8 text-slate-600">Join Peace Aqua to access private delivery plans, order history, and a calm premium experience.</p>
        </div>
        <form className="mt-8 grid gap-5 md:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">
            Name
            <input className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none" placeholder="Your name" />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Email
            <input className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none" placeholder="you@example.com" />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Password
            <input type="password" className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none" placeholder="Create a password" />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Company or residence
            <input className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none" placeholder="Studio / Residence" />
          </label>
          <div className="md:col-span-2">
            <button className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white">Create account <ArrowRight size={16} /></button>
            <p className="mt-4 text-sm text-slate-600">Already a member? <Link to="/login" className="font-semibold text-brand-700">Sign in</Link></p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Signup;
