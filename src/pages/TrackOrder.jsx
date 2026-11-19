import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Package, CheckCircle2, Truck, Clock, XCircle, FileText } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import DigitalInvoice from '../components/order/DigitalInvoice';

const STEPS = [
  { key: 'pending', label: 'অর্ডার গৃহীত', icon: Clock },
  { key: 'confirmed', label: 'কনফার্মড', icon: CheckCircle2 },
  { key: 'processing', label: 'প্যাকেজিং চলছে', icon: Package },
  { key: 'shipped', label: 'ডেলিভারিতে আছে', icon: Truck },
  { key: 'delivered', label: 'ডেলিভারি সম্পন্ন', icon: CheckCircle2 },
];

export default function TrackOrder() {
  const [searchParams] = useSearchParams();
  const { getOrderById } = useStore();

  const initialId = searchParams.get('id') || '';
  const [orderIdInput, setOrderIdInput] = useState(initialId);
  const [foundOrder, setFoundOrder] = useState(null);
  const [searched, setSearched] = useState(false);
  const [showMemo, setShowMemo] = useState(false);

  const performLookup = (id) => {
    if (!id.trim()) return;
    const order = getOrderById(id.trim());
    setFoundOrder(order);
    setSearched(true);
  };

  useEffect(() => {
    if (initialId) {
      performLookup(initialId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    performLookup(orderIdInput);
  };

  const currentStepIndex = foundOrder
    ? STEPS.findIndex((s) => s.key === foundOrder.status)
    : -1;

  return (
    <div className="container py-10 md:py-14 max-w-3xl mx-auto">
      <div className="text-center space-y-2 mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 bn">
          অর্ডার ট্র্যাক করুন
        </h1>
        <p className="text-sm text-gray-500 bn">
          আপনার অর্ডার আইডি দিয়ে অর্ডারের বর্তমান অবস্থান জানুন
        </p>
      </div>

      {/* Search Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 sm:p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4 mb-8"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            required
            value={orderIdInput}
            onChange={(e) => setOrderIdInput(e.target.value)}
            placeholder="অর্ডার আইডি লিখুন (যেমন: SB-20261001)"
            className="flex-1 px-4 py-3 border border-gray-300 rounded-xl text-sm focus:border-[#e90707] outline-none"
          />
          <button type="submit" className="btn-primary py-3 px-7 text-sm shrink-0">
            <Search size={17} />
            <span className="bn">ট্র্যাক করুন</span>
          </button>
        </div>

        {/* Quick Demo Order IDs */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
          <span className="bn">ডেমো অর্ডার আইডি টেস্ট করুন:</span>
          {['SB-20261001', 'SB-20261002'].map((demoId) => (
            <button
              key={demoId}
              type="button"
              onClick={() => {
                setOrderIdInput(demoId);
                performLookup(demoId);
              }}
              className="px-2.5 py-1 bg-gray-100 hover:bg-red-50 hover:text-[#e90707] rounded-full font-semibold transition"
            >
              {demoId}
            </button>
          ))}
        </div>
      </form>

      {/* Result */}
      {searched && !foundOrder && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center space-y-2">
          <XCircle size={36} className="mx-auto text-[#e90707]" />
          <h2 className="font-bold text-gray-900 bn">কোনো অর্ডার পাওয়া যায়নি</h2>
          <p className="text-sm text-gray-600 bn">
            অনুগ্রহ করে সঠিক অর্ডার আইডি দিয়ে আবার চেষ্টা করুন।
          </p>
        </div>
      )}

      {foundOrder && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-100">
            <div>
              <p className="text-xs text-gray-500 bn">অর্ডার আইডি</p>
              <h2 className="text-xl font-bold text-[#e90707]">{foundOrder.id}</h2>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500 bn">মোট মূল্য</p>
              <p className="text-lg font-bold text-gray-900">৳{foundOrder.total}</p>
            </div>
          </div>

          {foundOrder.status === 'cancelled' ? (
            <div className="p-4 rounded-xl bg-red-50 text-red-700 text-sm font-semibold space-y-1">
              <div className="flex items-center gap-2">
                <XCircle size={18} />
                <span>এই অর্ডারটি বাতিল করা হয়েছে।</span>
              </div>
              {foundOrder.cancelReason && (
                <p className="text-xs text-red-600 pl-6">কারণ: {foundOrder.cancelReason}</p>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 py-2">
              {STEPS.map((step, idx) => {
                const active = idx <= currentStepIndex;
                const Icon = step.icon;
                return (
                  <div
                    key={step.key}
                    className={`flex flex-col items-center text-center p-3 rounded-xl border ${
                      active
                        ? 'border-[#e90707] bg-red-50/50 text-[#e90707]'
                        : 'border-gray-100 bg-gray-50 text-gray-400'
                    }`}
                  >
                    <Icon size={22} className="mb-1.5" />
                    <span className="text-xs font-semibold bn">{step.label}</span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Details */}
          <div className="bg-gray-50 rounded-xl p-4 text-sm space-y-2">
            <p className="bn">
              <strong>গ্রাহক:</strong> {foundOrder.customerName} ({foundOrder.phone})
            </p>
            <p className="bn">
              <strong>ঠিকানা:</strong> {foundOrder.address}
            </p>
            <div className="pt-2 border-t border-gray-200 space-y-1">
              {foundOrder.items?.map((item, i) => (
                <div key={i} className="flex justify-between text-xs sm:text-sm">
                  <span className="bn">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="font-semibold">৳{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end print:hidden">
            <button
              type="button"
              onClick={() => setShowMemo((s) => !s)}
              className="btn-outline py-2 px-5 text-xs sm:text-sm"
            >
              <FileText size={16} />
              <span>{showMemo ? 'ডিজিটাল মেমো লুকান' : 'ডিজিটাল ইনভয়েস / মেমো দেখুন'}</span>
            </button>
          </div>
        </div>
      )}

      {foundOrder && showMemo && (
        <div className="mt-6">
          <DigitalInvoice order={foundOrder} />
        </div>
      )}
    </div>
  );
}

