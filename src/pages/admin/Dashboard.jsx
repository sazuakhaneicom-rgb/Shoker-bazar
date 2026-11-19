import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Package,
  DollarSign,
  Clock,
  RotateCcw,
  Users,
  MessageSquare,
  Plus,
  Image as ImageIcon,
  FileText,
  Settings,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function Dashboard() {
  const {
    products,
    orders,
    messages,
    banners,
    coupons,
    updateOrderStatus,
    resetDemoData,
  } = useStore();

  const totalRevenue = orders
    .filter((o) => o.status !== 'cancelled')
    .reduce((sum, o) => sum + Number(o.total || 0), 0);

  const pendingOrders = orders.filter((o) => o.status === 'pending').length;
  const unreadMessages = messages.filter((m) => !m.read).length;
  const uniqueCustomers = new Set(orders.map((o) => o.phone)).size;
  const lowStockProducts = products.filter((p) => Number(p.stock) <= 30);

  const statusCounts = {
    pending: orders.filter((o) => o.status === 'pending').length,
    confirmed: orders.filter((o) => o.status === 'confirmed').length,
    processing: orders.filter((o) => o.status === 'processing').length,
    shipped: orders.filter((o) => o.status === 'shipped').length,
    delivered: orders.filter((o) => o.status === 'delivered').length,
    cancelled: orders.filter((o) => o.status === 'cancelled').length,
  };

  return (
    <div className="space-y-6">
      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {[
          {
            label: 'মোট বিক্রি',
            value: `৳${totalRevenue}`,
            icon: DollarSign,
            color: 'bg-emerald-50 text-emerald-700',
            to: '/admin/orders',
          },
          {
            label: 'মোট অর্ডার',
            value: orders.length,
            icon: ShoppingBag,
            color: 'bg-blue-50 text-blue-700',
            to: '/admin/orders',
          },
          {
            label: 'পেন্ডিং অর্ডার',
            value: pendingOrders,
            icon: Clock,
            color: 'bg-amber-50 text-amber-700',
            to: '/admin/orders',
          },
          {
            label: 'মোট পণ্য',
            value: products.length,
            icon: Package,
            color: 'bg-red-50 text-[#e90707]',
            to: '/admin/products',
          },
          {
            label: 'মোট গ্রাহক',
            value: uniqueCustomers,
            icon: Users,
            color: 'bg-purple-50 text-purple-700',
            to: '/admin/customers',
          },
          {
            label: 'অপঠিত মেসেজ',
            value: unreadMessages,
            icon: MessageSquare,
            color: 'bg-pink-50 text-pink-700',
            to: '/admin/inbox',
          },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Link
              key={kpi.label}
              to={kpi.to}
              className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200 hover:border-[#e90707] shadow-xs flex items-center justify-between gap-2 transition"
            >
              <div>
                <p className="text-xs font-bold text-gray-500">{kpi.label}</p>
                <p className="text-2xl font-extrabold text-gray-900 mt-1">{kpi.value}</p>
              </div>
              <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${kpi.color}`}>
                <Icon size={20} />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Quick Control Shortcuts + Order Status Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white p-5 rounded-2xl border border-gray-200 shadow-xs space-y-4">
          <h2 className="font-extrabold text-gray-900 text-base">কুইক সুপার অ্যাডমিন শর্টকাট</h2>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <Link
              to="/admin/logo"
              className="p-3.5 rounded-xl bg-amber-50 hover:bg-amber-500 hover:text-white text-amber-800 font-bold text-xs sm:text-sm flex flex-col items-center text-center gap-2 transition"
            >
              <Sparkles size={20} />
              <span>লোগো বসান</span>
            </Link>
            <Link
              to="/admin/products"
              className="p-3.5 rounded-xl bg-red-50/70 hover:bg-[#e90707] hover:text-white text-[#e90707] font-bold text-xs sm:text-sm flex flex-col items-center text-center gap-2 transition"
            >
              <Plus size={20} />
              <span>নতুন পণ্য যোগ</span>
            </Link>
            <Link
              to="/admin/banners"
              className="p-3.5 rounded-xl bg-blue-50/70 hover:bg-blue-600 hover:text-white text-blue-700 font-bold text-xs sm:text-sm flex flex-col items-center text-center gap-2 transition"
            >
              <ImageIcon size={20} />
              <span>পোস্টার ({banners.length}টি)</span>
            </Link>
            <Link
              to="/admin/pages"
              className="p-3.5 rounded-xl bg-purple-50/70 hover:bg-purple-600 hover:text-white text-purple-700 font-bold text-xs sm:text-sm flex flex-col items-center text-center gap-2 transition"
            >
              <FileText size={20} />
              <span>পেজ CMS এডিট</span>
            </Link>
            <Link
              to="/admin/settings"
              className="p-3.5 rounded-xl bg-emerald-50/70 hover:bg-emerald-600 hover:text-white text-emerald-700 font-bold text-xs sm:text-sm flex flex-col items-center text-center gap-2 transition"
            >
              <Settings size={20} />
              <span>স্টোর সেটিংস</span>
            </Link>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100 text-xs text-gray-600">
            <span>
              সক্রিয় কুপন: <strong>{coupons.filter((c) => c.active).length}টি</strong>
            </span>
            <button
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 text-red-600 hover:underline font-bold"
            >
              <RotateCcw size={13} /> সব ডেমো ডাটা রিসেট করুন
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-gray-200 shadow-xs space-y-4">
          <h2 className="font-extrabold text-gray-900 text-base">অর্ডার স্ট্যাটাস সারাংশ</h2>
          <div className="grid grid-cols-3 gap-2.5 text-center">
            {[
              { label: 'পেন্ডিং', count: statusCounts.pending, cls: 'bg-amber-50 text-amber-800' },
              { label: 'কনফার্মড', count: statusCounts.confirmed, cls: 'bg-blue-50 text-blue-800' },
              { label: 'প্রসেসিং', count: statusCounts.processing, cls: 'bg-indigo-50 text-indigo-800' },
              { label: 'ডেলিভারিতে', count: statusCounts.shipped, cls: 'bg-purple-50 text-purple-800' },
              { label: 'সম্পন্ন', count: statusCounts.delivered, cls: 'bg-emerald-50 text-emerald-800' },
              { label: 'বাতিল', count: statusCounts.cancelled, cls: 'bg-red-50 text-red-700' },
            ].map((s) => (
              <div key={s.label} className={`p-3 rounded-xl ${s.cls}`}>
                <p className="text-xl font-extrabold">{s.count}</p>
                <p className="text-xs font-bold">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders + Low Stock */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8 bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-extrabold text-gray-900">সাম্প্রতিক অর্ডারসমূহ</h2>
            <Link to="/admin/orders" className="text-xs font-bold text-[#e90707] hover:underline">
              সব অর্ডার দেখুন →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600 text-xs uppercase font-bold">
                <tr>
                  <th className="px-5 py-3">অর্ডার আইডি</th>
                  <th className="px-5 py-3">গ্রাহক ও ঠিকানা</th>
                  <th className="px-5 py-3">মোট</th>
                  <th className="px-5 py-3">অবস্থা</th>
                  <th className="px-5 py-3 text-right">দ্রুত অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orders.slice(0, 6).map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-5 py-3.5 font-extrabold text-[#e90707]">{order.id}</td>
                    <td className="px-5 py-3.5">
                      <p className="font-bold text-gray-900">{order.customerName}</p>
                      <p className="text-xs text-gray-500">{order.phone} • {order.address}</p>
                    </td>
                    <td className="px-5 py-3.5 font-extrabold">৳{order.total}</td>
                    <td className="px-5 py-3.5">
                      <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-800 capitalize">
                        {order.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right space-x-1.5 whitespace-nowrap">
                      {order.status === 'pending' && (
                        <button
                          onClick={() => updateOrderStatus(order.id, 'confirmed')}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                        >
                          <CheckCircle2 size={13} /> রিসিভ
                        </button>
                      )}
                      <Link
                        to="/admin/orders"
                        className="inline-flex px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold"
                      >
                        এডিট
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="xl:col-span-4 bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-extrabold text-gray-900 flex items-center gap-2">
              <AlertTriangle size={17} className="text-amber-500" />
              কম স্টক সতর্কতা ({lowStockProducts.length})
            </h2>
            <Link to="/admin/products" className="text-xs font-bold text-[#e90707] hover:underline">
              আপডেট →
            </Link>
          </div>
          <div className="divide-y divide-gray-100 max-h-80 overflow-y-auto">
            {lowStockProducts.length === 0 ? (
              <p className="p-6 text-sm text-gray-500 text-center">সব পণ্যের পর্যাপ্ত স্টক আছে!</p>
            ) : (
              lowStockProducts.map((p) => (
                <div key={p.id} className="px-5 py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={p.images?.[0]}
                      alt={p.name}
                      className="w-10 h-10 rounded-lg object-cover border border-gray-100 shrink-0"
                    />
                    <p className="text-xs sm:text-sm font-bold text-gray-900 truncate">{p.name}</p>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 shrink-0">
                    {p.stock}টি বাকি
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
