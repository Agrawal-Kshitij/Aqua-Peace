import { motion } from 'framer-motion';
import { ArrowRight, Filter, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '../components/SectionHeading';
import { products } from '../data/mockData';

function Products() {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Products" title="A considered collection for elevated hydration" description="Every format is selected for purity, practicality, and subtle visual impact." />
        <div className="mt-8 flex flex-col gap-4 rounded-[2rem] border border-slate-200/70 bg-white/75 p-4 shadow-sm backdrop-blur md:flex-row md:items-center md:justify-between">
          <label className="flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
            <Search size={16} />
            <input className="w-full bg-transparent outline-none" placeholder="Search formats" />
          </label>
          <button className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700">
            <Filter size={16} /> Filter
          </button>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {products.map((product) => (
            <motion.article key={product.id} whileHover={{ y: -4 }} className="rounded-[2rem] border border-slate-200/70 bg-white/80 p-4 shadow-sm">
              <img src={product.image} alt={product.name} className="h-56 w-full rounded-[1.4rem] object-cover" />
              <div className="p-3 pt-5">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">{product.badge}</span>
                  <span className="text-sm text-slate-500">{product.category}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold">{product.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{product.subtitle}</p>
                <p className="mt-4 text-sm leading-7 text-slate-600">{product.description}</p>
                <div className="mt-6 flex items-center justify-between">
                  <p className="text-lg font-semibold text-slate-900">${product.price.toFixed(2)}</p>
                  <Link to={`/products/${product.id}`} className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700">View <ArrowRight size={16} /></Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Products;
