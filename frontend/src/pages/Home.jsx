import { motion } from 'framer-motion';
import { ArrowRight, BadgeCheck, Droplets, Globe2, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '../components/SectionHeading';
import { SkeletonCard } from '../components/SkeletonCard';
import { Button } from '../components/ui/button';
import { faqs, features, products, steps, testimonials } from '../data/mockData';

function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 650);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="overflow-hidden">
      <section className="relative isolate overflow-hidden px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pt-20">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(18,168,190,0.24),_transparent_36%),radial-gradient(circle_at_90%_20%,_rgba(125,211,252,0.22),_transparent_30%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/70 px-3 py-2 text-sm text-brand-700 shadow-sm backdrop-blur">
              <Sparkles size={16} />
              Premium hydration, reimagined
            </div>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Pure water, beautifully delivered.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Peace Aqua brings exceptionally pure packaged water to modern homes and workplaces with a calm, premium experience.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="default" size="default">
                <Link to="/products">Browse collection <ArrowRight size={16} /></Link>
              </Button>
              <Button asChild variant="secondary" size="default">
                <Link to="/about">Explore our story</Link>
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap gap-4 text-sm text-slate-600">
              <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/60 px-3 py-2">
                <ShieldCheck size={16} className="text-brand-600" /> Certified purity
              </div>
              <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/60 px-3 py-2">
                <Truck size={16} className="text-brand-600" /> 24h doorstep delivery
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="relative">
            <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-brand-200/60 via-cyan-100/40 to-white blur-3xl" />
            <div className="relative rounded-[2.5rem] border border-white/70 bg-white/75 p-4 shadow-soft backdrop-blur-xl sm:p-8">
              <div className="rounded-[2rem] bg-gradient-to-br from-slate-900 via-slate-800 to-brand-700 p-6 text-white sm:p-8">
                <div className="flex items-center justify-between text-sm text-cyan-100">
                  <span>Signature collection</span>
                  <span>01 / 03</span>
                </div>
                <div className="mt-10 flex items-center justify-center">
                  <div className="relative h-72 w-56 rounded-[2rem] border border-white/20 bg-gradient-to-b from-cyan-300/30 to-transparent p-5 shadow-2xl">
                    <div className="absolute inset-x-8 top-6 h-12 rounded-full bg-white/20 blur-xl" />
                    <div className="relative h-full rounded-[1.4rem] border border-white/20 bg-white/10 p-4 backdrop-blur-md">
                      <div className="absolute left-1/2 top-10 h-24 w-24 -translate-x-1/2 rounded-full border border-cyan-100/40 bg-gradient-to-br from-cyan-200/60 to-white/10" />
                      <div className="absolute inset-x-8 bottom-10 h-24 rounded-[1.2rem] border border-cyan-100/20 bg-slate-950/40" />
                      <div className="absolute inset-x-8 bottom-8 h-20 rounded-[1rem] bg-gradient-to-t from-brand-600 to-cyan-200/70" />
                    </div>
                  </div>
                </div>
                <div className="mt-8 flex items-end justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">Studio 750ml</p>
                    <p className="mt-2 font-display text-2xl font-semibold">Every sip feels intentional.</p>
                  </div>
                  <div className="rounded-full bg-white/15 px-3 py-2 text-sm">New arrival</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Why Peace Aqua" title="Crafted for people who notice the details" description="From source to delivery, every interaction feels calm, precise, and quietly luxurious." />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {features.map((feature, index) => (
              <motion.div key={feature.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="rounded-[1.75rem] border border-slate-200/70 bg-white/80 p-7 shadow-sm backdrop-blur">
                <div className="mb-4 inline-flex rounded-2xl bg-brand-50 p-3 text-brand-700">
                  {index === 0 ? <Globe2 size={18} /> : index === 1 ? <Sparkles size={18} /> : <BadgeCheck size={18} />}
                </div>
                <h3 className="font-display text-xl font-semibold text-slate-900">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{feature.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Featured Products" title="Selectable formats for every ritual" description="Minimal packaging, elevated taste, and the kind of experience that feels effortless." />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {isLoading
              ? Array.from({ length: 3 }).map((_, index) => <SkeletonCard key={index} />)
              : products.map((product) => (
                  <motion.article key={product.id} whileHover={{ y: -6, scale: 1.01 }} className="group overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white/80 shadow-sm backdrop-blur">
                <img src={product.image} alt={product.name} className="h-56 w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">{product.badge}</span>
                    <span className="text-sm text-slate-500">{product.category}</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold">{product.name}</h3>
                  <p className="mt-2 text-sm text-slate-600">{product.subtitle}</p>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{product.description}</p>
                  <div className="mt-6 flex items-center justify-between">
                    <p className="text-lg font-semibold text-slate-900">${product.price.toFixed(2)}</p>
                    <Link to={`/products/${product.id}`} className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700">View details <ArrowRight size={16} /></Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] border border-slate-200/70 bg-gradient-to-br from-white via-brand-50/60 to-cyan-50/70 p-8 shadow-soft sm:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <SectionHeading eyebrow="Delivery Process" title="Simple from first sip to repeat order" align="left" />
              <div className="mt-8 space-y-4">
                {steps.map((step, index) => (
                  <div key={step} className="flex items-start gap-4 rounded-2xl border border-white/70 bg-white/70 p-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white">0{index + 1}</div>
                    <p className="text-sm leading-7 text-slate-700">{step}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[2rem] border border-white/70 bg-white/70 p-8 shadow-sm">
              <div className="flex items-center gap-3 text-brand-700">
                <Droplets size={18} />
                <p className="text-sm font-semibold uppercase tracking-[0.25em]">Quality Assurance</p>
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold text-slate-900">Every bottle is inspected for purity, seal, and presentation.</h3>
              <p className="mt-4 text-sm leading-8 text-slate-600">Our in-house quality team tracks production, storage, and transit conditions to preserve freshness from purification to your door.</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-900 p-4 text-white">
                  <p className="text-sm text-cyan-200">Lab tested</p>
                  <p className="mt-2 text-2xl font-semibold">24/7</p>
                </div>
                <div className="rounded-2xl bg-brand-600 p-4 text-white">
                  <p className="text-sm text-cyan-50">Cold chain</p>
                  <p className="mt-2 text-2xl font-semibold">Protected</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Testimonials" title="Trusted by elegant homes and modern teams" />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((item) => (
              <div key={item.author} className="rounded-[1.75rem] border border-slate-200/70 bg-white/80 p-7 shadow-sm">
                <p className="text-base leading-8 text-slate-700">“{item.quote}”</p>
                <div className="mt-6">
                  <p className="font-semibold text-slate-900">{item.author}</p>
                  <p className="text-sm text-slate-500">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] border border-slate-200/70 bg-white/80 p-8 shadow-sm sm:p-12">
          <SectionHeading eyebrow="FAQ" title="Questions, answered with calm clarity" />
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-[1.5rem] border border-slate-200/70 bg-slate-50/70 p-6">
                <h3 className="font-semibold text-slate-900">{faq.question}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-[2.5rem] border border-slate-200/70 bg-slate-900 p-8 text-white shadow-soft lg:grid-cols-[1fr_0.9fr] sm:p-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200">Contact</p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">A refined line for private and corporate orders.</h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-slate-300">Tell us the cadence, volume, and location. We’ll design a delivery plan that feels effortless.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="secondary" size="default" className="bg-white text-slate-900 hover:bg-slate-100">
                <Link to="/contact">Start a conversation</Link>
              </Button>
              <Button asChild variant="secondary" size="default" className="border-white/20 bg-transparent text-white hover:bg-white/10">
                <Link to="/signup">Create account</Link>
              </Button>
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/10 p-6 backdrop-blur">
            <div className="h-48 rounded-[1.5rem] border border-dashed border-white/20 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.18),_transparent_60%)]" />
            <div className="mt-6 flex items-center justify-between text-sm text-slate-300">
              <span>Service available in 18 cities</span>
              <span>Mon–Sun 6am–10pm</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
