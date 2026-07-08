import { motion } from 'framer-motion';
import { ArrowRight, ShoppingCart } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { products } from '../data/mockData';

function ProductDetails() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="px-4 py-20 text-center sm:px-6 lg:px-8">
        <p className="text-lg text-slate-700">This product is not available right now.</p>
      </div>
    );
  }

  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="overflow-hidden rounded-[2.5rem] border border-slate-200/70 bg-white/80 shadow-sm">
          <img src={product.image} alt={product.name} className="h-[420px] w-full object-cover" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 }} className="rounded-[2.5rem] border border-slate-200/70 bg-white/80 p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-600">{product.badge}</p>
          <h1 className="mt-4 font-display text-3xl font-semibold text-slate-900 sm:text-4xl">{product.name}</h1>
          <p className="mt-3 text-lg text-slate-600">{product.subtitle}</p>
          <p className="mt-6 text-base leading-8 text-slate-600">{product.description}</p>
          <div className="mt-8 rounded-[1.5rem] bg-slate-50 p-5">
            <p className="text-sm text-slate-500">Starting at</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900">${product.price.toFixed(2)}</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/checkout" className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"><ShoppingCart size={16} /> Add to cart</Link>
            <Link to="/products" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700">Continue shopping <ArrowRight size={16} /></Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default ProductDetails;
