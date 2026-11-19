import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { User, Package, Heart, LogOut, LayoutDashboard, FileText, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import DigitalInvoice from '../components/order/DigitalInvoice';

export default function Account() {
  const { user, isAuthenticated, isAdmin, signOut } = useAuth();
  const { orders } = useStore();
  const [invoiceOrder, setInvoiceOrder] = useState(null);

  if (!isAuthenticated) {
    return <Navigate to="/signin" replace />;
  }

  return (
    <div className="container py-8 md:py-12 max-w-4xl mx-auto space-y-8">
      {/* Profile Card */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#e90707] text-white flex items-center justify-center text-2xl font-bold">
            {user.name?.charAt(0) || 'U'}
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{user.name}</h1>
            <p className="text-sm text-gray-600">{user.phone}</p>
            <p className="text-xs text-gray-400">{user.email}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {isAdmin && (
            <Link to="/admin" className="btn-primary text-xs py-2 px-4">
              <LayoutDashboard size={15} />
              <span>সুপার অ্যাডমিন প্যানেল</span>
            </Link>
          )}
          <button onClick={signOut} className="btn-outline text-xs py-2 px-4">
            <LogOut size={15} />
            <span>লগ আউট</span>
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          to="/track-order"
          className="p-4 rounded-2xl border border-gray-200 hover:border-[#e90707] flex items-center gap-3 transition bg-white"
        >
          <Package size={22} className="text-[#e90707]" />
          <div>
            <p className="font-bold text-sm">অর্ডার ট্র্যাক করুন</p>
            <p className="text-xs text-gray-500">অর্ডারের অবস্থা দেখুন</p>
          </div>
        </Link>

        <Link
          to="/wishlist"
          className="p-4 rounded-2xl border border-gray-200 hover:border-[#e90707] flex items-center gap-3 transition bg-white"
        >
          <Heart size={22} className="text-[#e90707]" />
          <div>
            <p className="font-bold text-sm">পছন্দের তালিকা</p>
            <p className="text-xs text-gray-500">সেভ করা পণ্য দেখুন</p>
          </div>
        </Link>

        <Link
          to="/shop"
          className="p-4 rounded-2xl border border-gray-200 hover:border-[#e90707] flex items-center gap-3 transition bg-white"
        >
          <User size={22} className="text-[#e90707]" />
          <div>
            <p className="font-bold text-sm">শপিং চালিয়ে যান</p>
            <p className="text-xs text-gray-500">সব পণ্য দেখুন</p>
          </div>
        </Link>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <h2 className="text-lg font-extrabold text-gray-900 mb-4">সাম্প্রতিক অর্ডারসমূহ</h2>
        <div className="space-y-3">
          {orders.slice(0, 6).map((order) => (
            <div
              key={order.id}
              className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100"
            >
              <div>
                <p className="font-bold text-sm text-[#e90707]">{order.id}</p>
                <p className="text-xs text-gray-500">
                  {new Date(order.createdAt).toLocaleDateString('bn-BD')} • {order.items?.length}টি পণ্য
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-extrabold text-sm">৳{order.total}</span>
                <button
                  onClick={() => setInvoiceOrder(order)}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-red-50 text-[#e90707] hover:bg-[#e90707] hover:text-white text-xs font-bold transition"
                >
                  <FileText size={13} /> মেমো
                </button>
                <Link
                  to={`/track-order?id=${order.id}`}
                  className="text-xs font-bold text-gray-700 hover:text-[#e90707]"
                >
                  ট্র্যাক →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {invoiceOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <div className="bg-white rounded-3xl max-w-4xl w-full p-5 sm:p-6 max-h-[92vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100 print:hidden">
              <h3 className="font-extrabold text-lg text-gray-900">
                ডিজিটাল ইনভয়েস — #{invoiceOrder.id}
              </h3>
              <button
                onClick={() => setInvoiceOrder(null)}
                className="p-1.5 rounded-full hover:bg-gray-100 text-gray-600"
              >
                <X size={20} />
              </button>
            </div>
            <DigitalInvoice order={invoiceOrder} />
          </div>
        </div>
      )}
    </div>
  );
}
