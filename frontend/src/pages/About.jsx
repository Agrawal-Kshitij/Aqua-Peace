import { Droplets, Sparkles } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

function About() {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-[2.5rem] border border-slate-200/70 bg-gradient-to-br from-white via-brand-50/70 to-cyan-50/70 p-8 shadow-soft sm:p-10">
          <SectionHeading eyebrow="About Peace Aqua" title="Quietly premium hydration for thoughtful living" description="We believe water should feel like an intentional part of your home or workspace, not an afterthought." />
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.9fr]">
            <div className="rounded-[2rem] border border-white/70 bg-white/75 p-7">
              <div className="flex items-center gap-3 text-brand-700"><Droplets size={18} /> Our philosophy</div>
              <p className="mt-4 text-sm leading-8 text-slate-600">Peace Aqua combines elegant design, rigorous sourcing standards, and effortless delivery to create a hydration ritual that feels elevated and calm.</p>
            </div>
            <div className="rounded-[2rem] border border-white/70 bg-white/75 p-7">
              <div className="flex items-center gap-3 text-brand-700"><Sparkles size={18} /> Crafted details</div>
              <p className="mt-4 text-sm leading-8 text-slate-600">From premium bottles to precise service windows, each detail is designed to serve modern routines with grace and consistency.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
