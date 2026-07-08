import { Link } from 'react-router-dom';
import { ArrowRight, Trash2 } from 'lucide-react';

function Cart() {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[2.5rem] border border-slate-200/70 bg-white/80 p-8 shadow-sm sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row">
          <div className="flex-1">
            <h1 className="font-display text-3xl font-semibold text-slate-900">Your cart</h1>
            <div className="mt-8 space-y-4">
              {[1, 2].map((item) => (
                <div key={item} className="flex items-center justify-between rounded-[1.5rem] border border-slate-200/70 bg-slate-50/70 p-4">
                  <div>
                    <p className="font-semibold text-slate-900">Studio 750ml</p>
                    <p className="mt-1 text-sm text-slate-500">1 case • Delivered weekly</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="font-semibold text-slate-900">$24.00</p>
                    <button className="rounded-full p-2 text-slate-500 hover:bg-white hover:text-rose-600"><Trash2 size={16} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="w-full max-w-md rounded-[2rem] border border-slate-200/70 bg-slate-50/70 p-6">
            <h2 className="font-display text-2xl font-semibold text-slate-900">Summary</h2>
            <div className="mt-6 space-y-3 text-sm text-slate-600">
              <div className="flex justify-between"><span>Subtotal</span><span>$48.00</span></div>
              <div className="flex justify-between"><span>Delivery</span><span>Included</span></div>
              <div className="flex justify-between border-t border-slate-200 pt-3 font-semibold text-slate-900"><span>Total</span><span>$48.00</span></div>
            </div>
            <Link to="/checkout" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white">Continue to checkout <ArrowRight size={16} /></Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
