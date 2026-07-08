import { ArrowRight, Lock, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

function Login() {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-5xl flex-col overflow-hidden rounded-[2.5rem] border border-slate-200/70 bg-white/80 shadow-sm lg:flex-row">
        <div className="flex-1 bg-gradient-to-br from-brand-600 to-cyan-500 p-8 text-white">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-50">Welcome back</p>
          <h1 className="mt-4 font-display text-3xl font-semibold">Sign in to manage your orders and preferences.</h1>
          <p className="mt-4 max-w-md text-sm leading-8 text-cyan-50/90">Secure access for members who want a tailored delivery experience.</p>
        </div>
        <div className="flex-1 p-8">
          <form className="space-y-5">
            <label className="block text-sm font-medium text-slate-700">
              Email
              <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                <Mail size={16} className="text-slate-500" />
                <input className="w-full bg-transparent outline-none" placeholder="you@example.com" />
              </div>
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Password
              <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                <Lock size={16} className="text-slate-500" />
                <input type="password" className="w-full bg-transparent outline-none" placeholder="••••••••" />
              </div>
            </label>
            <button className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white">Continue <ArrowRight size={16} /></button>
          </form>
          <p className="mt-6 text-sm text-slate-600">New to Peace Aqua? <Link to="/signup" className="font-semibold text-brand-700">Create an account</Link></p>
        </div>
      </div>
    </div>
  );
}

export default Login;
