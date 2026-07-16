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
    <div className="px-4 py-16 sm:px-6 lg:px-8 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-100 to-blue-50 shadow-lg"
        >
          <img 
            src={product.cloudinary_url || product.image} 
            alt={product.name} 
            className="h-96 w-full object-cover"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x300?text=Image+Error';
            }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.06 }}
          className="rounded-3xl border border-blue-100 bg-white p-8 shadow-lg"
        >
          <span className="inline-block rounded-full bg-accent/10 text-accent px-4 py-1 text-xs font-bold uppercase tracking-widest">
            {product.badge}
          </span>

          <h1 className="mt-6 font-display text-4xl font-bold text-primary">{product.name}</h1>
          <p className="mt-3 text-lg text-slate-600">{product.subtitle}</p>
          <p className="mt-6 text-base leading-8 text-slate-600">{product.description}</p>

          <div className="mt-8 space-y-4 rounded-2xl bg-gradient-to-br from-blue-50 to-white p-6 border border-blue-100">
            <div>
              <p className="text-slate-600 text-sm uppercase tracking-widest">Wholesale Price Per Box</p>
              <p className="text-4xl font-bold text-primary mt-2">₹{product.wholesale_price}</p>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-blue-100">
              <div>
                <p className="text-slate-600 text-xs uppercase tracking-widest">MRP per bottle</p>
                <p className="font-bold text-primary text-lg mt-1">₹{product.per_bottle}</p>
              </div>
              <div>
                <p className="text-slate-600 text-xs uppercase tracking-widest">Bottles per box</p>
                <p className="font-bold text-primary text-lg mt-1">{product.box_quantity}</p>
              </div>
            </div>
            <div className="text-xs text-slate-500 pt-2">
              ✓ Direct from manufacturer • 24x7 Delivery • 100% Purified
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/checkout"
              className="inline-flex items-center gap-2 rounded-full bg-primary text-white px-6 py-4 text-sm font-semibold transition hover:bg-blue-700"
            >
              <ShoppingCart size={16} /> Add to Cart
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full border-2 border-primary bg-white text-primary px-6 py-4 text-sm font-semibold hover:bg-blue-50 transition"
            >
              Continue Shopping <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-8 p-4 rounded-xl bg-accent/10 border border-accent/20">
            <p className="text-accent font-bold text-sm">💰 Bulk Orders? Contact us for custom quotes!</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default ProductDetails;
