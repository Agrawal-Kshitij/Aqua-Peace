import { motion } from 'framer-motion';
import { ArrowRight, Filter, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '../data/mockData';

function Products() {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8 bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest">Our Products</p>
          <h1 className="font-display text-5xl font-bold text-primary mt-3">Premium Packaged Water</h1>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">Wholesale boxes of premium Himalayan mineral water. Choose your size and order today.</p>
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-blue-100 bg-blue-50/50 p-4 shadow-sm md:flex-row md:items-center md:justify-between">
          <label className="flex items-center gap-3 rounded-full border border-blue-200 bg-white px-4 py-3 text-sm text-slate-600">
            <Search size={16} />
            <input className="w-full bg-transparent outline-none" placeholder="Search products..." />
          </label>
          <button className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-3 text-sm font-semibold text-primary hover:bg-blue-50 transition">
            <Filter size={16} /> Filter
          </button>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {products.map((product) => (
            <motion.article
              key={product.id}
              whileHover={{ y: -8 }}
              className="rounded-3xl overflow-hidden border border-blue-100 bg-white shadow-lg hover:shadow-2xl transition group"
            >
              <div className="relative overflow-hidden h-80 bg-gradient-to-br from-blue-100 to-blue-50">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              </div>

              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-accent font-semibold text-sm uppercase tracking-widest">Peace Aqua</p>
                    <h3 className="font-display text-2xl font-bold text-primary mt-1">{product.name}</h3>
                  </div>
                  <span className="rounded-full bg-accent/10 text-accent px-3 py-1 text-xs font-semibold">
                    {product.badge}
                  </span>
                </div>

                <p className="text-slate-600 text-sm mb-6">{product.subtitle}</p>

                <div className="grid grid-cols-2 gap-4 mb-6 p-4 rounded-2xl bg-blue-50">
                  <div>
                    <p className="text-slate-600 text-xs uppercase tracking-widest">Wholesale Price</p>
                    <p className="font-display text-2xl font-bold text-primary">₹{product.wholesale_price}</p>
                  </div>
                  <div>
                    <p className="text-slate-600 text-xs uppercase tracking-widest">Per Box</p>
                    <p className="text-slate-600 text-sm">{product.box_quantity} bottles</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="text-center p-3 rounded-lg bg-blue-50">
                    <p className="text-slate-600 text-xs mb-1">MRP per bottle</p>
                    <p className="font-semibold text-primary">₹{product.per_bottle}</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-blue-50">
                    <p className="text-slate-600 text-xs mb-1">Size</p>
                    <p className="font-semibold text-primary">{product.size}</p>
                  </div>
                </div>

                <Link
                  to={`/products/${product.id}`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-white px-6 py-3 font-semibold hover:bg-blue-700 transition"
                >
                  View Details <ArrowRight size={18} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Products;
