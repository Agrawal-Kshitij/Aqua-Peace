import { Link } from 'react-router-dom';
import { ArrowRight, Trash2 } from 'lucide-react';

function Cart() {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8 bg-white min-h-screen">
      <div className="mx-auto max-w-7xl">
        <h1 className="font-display text-4xl font-bold text-primary mb-10">Shopping Cart</h1>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {[1, 2].map((item) => (
                <div key={item} className="flex items-center justify-between rounded-2xl border border-blue-100 bg-white p-6 hover:shadow-lg transition">
                  <div className="flex-1">
                    <p className="font-semibold text-primary">500ml Box - Peace Aqua</p>
                    <p className="mt-1 text-sm text-slate-500">1 box • 24 bottles per box</p>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-sm text-slate-600 mb-1">₹299</p>
                      <p className="text-xs text-slate-400">per box</p>
                    </div>
                    <button className="rounded-full p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 transition">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <Link to="/products" className="inline-flex items-center gap-2 text-primary hover:text-accent transition mt-6 font-semibold">
              <ArrowRight size={18} className="rotate-180" /> Continue Shopping
            </Link>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-white to-blue-50 p-8 h-fit">
            <h2 className="font-display text-2xl font-bold text-primary">Order Summary</h2>
            
            <div className="mt-6 space-y-3 text-sm text-slate-600">
              <div className="flex justify-between">
                <span>Subtotal (2 boxes)</span>
                <span className="font-semibold">₹598</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery</span>
                <span className="font-semibold text-green-600">Free</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-primary border-t border-blue-200 pt-4">
                <span>Total</span>
                <span>₹598</span>
              </div>
            </div>

            <div className="mt-6 p-4 rounded-xl bg-accent/10 border border-accent/20">
              <p className="text-accent text-xs font-bold">✓ Same-day delivery available</p>
            </div>

            <Link
              to="/checkout"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary text-white px-6 py-4 text-sm font-semibold hover:bg-blue-700 transition"
            >
              Proceed to Checkout <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
