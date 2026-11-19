import { useState } from 'react';
import { Plus, Trash2, CheckCircle2, Tag, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function CouponManager() {
  const { coupons, addCoupon, updateCoupon, deleteCoupon } = useStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState('');

  const [form, setForm] = useState({
    code: '',
    type: 'percentage',
    discount: '10',
    minOrder: '500',
    maxDiscount: '300',
    active: true,
  });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (!form.code.trim()) return;
    addCoupon({
      code: form.code.trim().toUpperCase(),
      type: form.type,
      discount: Number(form.discount) || 0,
      minOrder: Number(form.minOrder) || 0,
      maxDiscount: Number(form.maxDiscount) || 500,
      active: form.active,
    });
    setModalOpen(false);
    setForm({ code: '', type: 'percentage', discount: '10', minOrder: '500', maxDiscount: '300', active: true });
    showToast('নতুন কুপন কোড তৈরি ও সক্রিয় হয়েছে!');
  };

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-xl shadow-lg font-bold text-sm flex items-center gap-2">
          <CheckCircle2 size={18} />
          <span>{toast}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
            কুপন ও প্রমো কোড ({coupons.length})
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">
            গ্রাহকরা কার্ট ও চেকআউট পেজে এই ডিসকাউন্ট কুপনগুলো ব্যবহার করতে পারবেন
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="btn-primary py-2 px-4 text-xs sm:text-sm self-start"
        >
          <Plus size={16} /> নতুন কুপন তৈরি করুন
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {coupons.map((c) => (
          <div
            key={c.code}
            className="bg-white rounded-2xl border border-gray-200 p-5 space-y-3 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-[#e90707] font-extrabold text-sm border border-red-200">
                <Tag size={14} /> {c.code}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                  c.active ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-600'
                }`}
              >
                {c.active ? 'সক্রিয়' : 'বন্ধ'}
              </span>
            </div>

            <div className="text-sm text-gray-700 space-y-1">
              <p>
                <strong>ছাড়:</strong>{' '}
                {c.type === 'percentage' ? `${c.discount}% (সর্বোচ্চ ৳${c.maxDiscount})` : `৳${c.discount} ফ্ল্যাট`}
              </p>
              <p>
                <strong>সর্বনিম্ন অর্ডার:</strong> ৳{c.minOrder}
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <button
                onClick={() => {
                  updateCoupon(c.code, { active: !c.active });
                  showToast('কুপনের স্ট্যাটাস পরিবর্তন হয়েছে');
                }}
                className="text-xs font-bold text-blue-700 hover:underline"
              >
                {c.active ? 'বন্ধ করুন' : 'চালু করুন'}
              </button>
              <button
                onClick={() => {
                  deleteCoupon(c.code);
                  showToast('কুপন মুছে ফেলা হয়েছে');
                }}
                className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                aria-label="Delete coupon"
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <form onSubmit={handleCreate} className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="font-extrabold text-lg text-gray-900">নতুন কুপন তৈরি করুন</h3>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1 text-gray-500">
                <X size={20} />
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">কুপন কোড * (যেমন: SHOKH15)</label>
              <input
                type="text"
                required
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm uppercase font-bold"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">ধরন</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm bg-white"
                >
                  <option value="percentage">শতাংশ (%)</option>
                  <option value="fixed">নির্দিষ্ট টাকা (৳)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">পরিমাণ *</label>
                <input
                  type="number"
                  required
                  min="1"
                  value={form.discount}
                  onChange={(e) => setForm({ ...form, discount: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">সর্বনিম্ন অর্ডার (৳)</label>
                <input
                  type="number"
                  min="0"
                  value={form.minOrder}
                  onChange={(e) => setForm({ ...form, minOrder: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">সর্বোচ্চ ছাড় (৳)</label>
                <input
                  type="number"
                  min="0"
                  value={form.maxDiscount}
                  onChange={(e) => setForm({ ...form, maxDiscount: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-gray-300 text-sm font-bold"
              >
                বাতিল
              </button>
              <button type="submit" className="btn-primary py-2 px-6 text-sm">
                সেভ করুন
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

