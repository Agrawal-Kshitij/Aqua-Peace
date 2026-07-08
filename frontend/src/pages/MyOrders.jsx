import { PackageCheck } from 'lucide-react';

function MyOrders() {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[2.5rem] border border-slate-200/70 bg-white/80 p-8 shadow-sm sm:p-10">
        <h1 className="font-display text-3xl font-semibold text-slate-900">My orders</h1>
        <div className="mt-8 space-y-4">
          {[{id: 'ORD-1042', status: 'Delivered', item: 'Studio 750ml • 2 cases'}, {id: 'ORD-1038', status: 'Scheduled', item: 'Signature 330ml • 1 case'}].map((order) => (
            <div key={order.id} className="flex items-center justify-between rounded-[1.5rem] border border-slate-200/70 bg-slate-50/70 p-5">
              <div>
                <p className="font-semibold text-slate-900">{order.id}</p>
                <p className="mt-1 text-sm text-slate-600">{order.item}</p>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-brand-50 px-3 py-2 text-sm font-semibold text-brand-700">
                <PackageCheck size={16} /> {order.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MyOrders;
