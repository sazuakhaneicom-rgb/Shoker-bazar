import { useState } from 'react';
import { Save, CheckCircle2, Store, Phone, Truck, CreditCard, Shield } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import ImageUploadField from '../../components/admin/ImageUploadField';

export default function StoreSettings() {
  const { settings, updateSettings } = useStore();
  const [form, setForm] = useState(settings);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSettings({
      ...form,
      deliveryCharge: {
        insideDhaka: Number(form.deliveryCharge?.insideDhaka) || 0,
        outsideDhaka: Number(form.deliveryCharge?.outsideDhaka) || 0,
      },
      freeDeliveryMinOrder: Number(form.freeDeliveryMinOrder) || 0,
    });
    showToast('স্টোরের সমস্ত সেটিংস সেভ ও লাইভ আপডেট হয়েছে!');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-xl shadow-lg font-bold text-sm flex items-center gap-2">
          <CheckCircle2 size={18} />
          <span>{toast}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
            সম্পূর্ণ স্টোর সেটিংস
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">
            দোকানের নাম, লোগো, ফোন, ইমেইল, ঠিকানা, ডেলিভারি চার্জ ও পেমেন্ট নিয়ন্ত্রণ করুন
          </p>
        </div>

        <button type="submit" className="btn-primary py-2.5 px-6 text-sm self-start">
          <Save size={16} /> সব সেভ করুন
        </button>
      </div>

      {/* 1. Store Identity & Logo */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4 shadow-xs">
        <h3 className="font-extrabold text-base text-gray-900 flex items-center gap-2 pb-2 border-b border-gray-100">
          <Store size={18} className="text-[#e90707]" /> ব্র্যান্ড ও লোগো
        </h3>

        <ImageUploadField
          label="দোকানের লোগো (খালি রাখলে SB আইকন দেখাবে)"
          value={form.logoUrl || ''}
          onChange={(val) => setForm({ ...form, logoUrl: val })}
          placeholder="লোগোর ছবি আপলোড করুন অথবা URL দিন"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold mb-1">দোকানের নাম (বাংলা) *</label>
            <input
              type="text"
              required
              value={form.name || ''}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">দোকানের নাম (English) *</label>
            <input
              type="text"
              required
              value={form.nameEn || ''}
              onChange={(e) => setForm({ ...form, nameEn: e.target.value })}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm font-bold"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold mb-1">ট্যাগলাইন / সংক্ষিপ্ত বিবরণ (ফুটারে প্রদর্শিত)</label>
          <input
            type="text"
            value={form.tagline || ''}
            onChange={(e) => setForm({ ...form, tagline: e.target.value })}
            className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm"
          />
        </div>

        <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-2">
          <label className="flex items-center gap-2 text-xs font-bold cursor-pointer">
            <input
              type="checkbox"
              checked={form.showAnnouncement !== false}
              onChange={(e) => setForm({ ...form, showAnnouncement: e.target.checked })}
              className="accent-[#e90707]"
            />
            <span>উপরের লাল অ্যানাউন্সমেন্ট বার চালু রাখুন</span>
          </label>
          <input
            type="text"
            value={form.announcementText || ''}
            onChange={(e) => setForm({ ...form, announcementText: e.target.value })}
            placeholder="ফ্রি ডেলিভারি ৯৯৯ টাকার উপরে অর্ডারে!"
            className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm bg-white"
          />
        </div>
      </div>

      {/* 2. Contact & Social */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4 shadow-xs">
        <h3 className="font-extrabold text-base text-gray-900 flex items-center gap-2 pb-2 border-b border-gray-100">
          <Phone size={18} className="text-[#e90707]" /> যোগাযোগের তথ্য ও সোশ্যাল লিংক
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold mb-1">মূল মোবাইল নম্বর *</label>
            <input
              type="tel"
              required
              value={form.phone || ''}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">হোয়াটসঅ্যাপ নম্বর (দেশের কোডসহ, যেমন 88017...)</label>
            <input
              type="text"
              value={form.whatsapp || ''}
              onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">ইমেইল *</label>
            <input
              type="email"
              required
              value={form.email || ''}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">অফিস সময়</label>
            <input
              type="text"
              value={form.workingHours || ''}
              onChange={(e) => setForm({ ...form, workingHours: e.target.value })}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold mb-1">দোকান / অফিসের ঠিকানা *</label>
          <input
            type="text"
            required
            value={form.address || ''}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-bold mb-1">Facebook লিংক</label>
            <input
              type="url"
              value={form.socialLinks?.facebook || ''}
              onChange={(e) =>
                setForm({
                  ...form,
                  socialLinks: { ...form.socialLinks, facebook: e.target.value },
                })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-xl text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Instagram লিংক</label>
            <input
              type="url"
              value={form.socialLinks?.instagram || ''}
              onChange={(e) =>
                setForm({
                  ...form,
                  socialLinks: { ...form.socialLinks, instagram: e.target.value },
                })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-xl text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">YouTube লিংক</label>
            <input
              type="url"
              value={form.socialLinks?.youtube || ''}
              onChange={(e) =>
                setForm({
                  ...form,
                  socialLinks: { ...form.socialLinks, youtube: e.target.value },
                })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-xl text-xs"
            />
          </div>
        </div>
      </div>

      {/* 3. Delivery & Payment */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4 shadow-xs">
        <h3 className="font-extrabold text-base text-gray-900 flex items-center gap-2 pb-2 border-b border-gray-100">
          <Truck size={18} className="text-[#e90707]" /> ডেলিভারি ও পেমেন্ট সেটিংস
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold mb-1">ঢাকার ভিতরে চার্জ (৳)</label>
            <input
              type="number"
              min="0"
              value={form.deliveryCharge?.insideDhaka ?? 60}
              onChange={(e) =>
                setForm({
                  ...form,
                  deliveryCharge: { ...form.deliveryCharge, insideDhaka: e.target.value },
                })
              }
              className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">ঢাকার বাইরে চার্জ (৳)</label>
            <input
              type="number"
              min="0"
              value={form.deliveryCharge?.outsideDhaka ?? 120}
              onChange={(e) =>
                setForm({
                  ...form,
                  deliveryCharge: { ...form.deliveryCharge, outsideDhaka: e.target.value },
                })
              }
              className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">ফ্রি ডেলিভারি সর্বনিম্ন (৳)</label>
            <input
              type="number"
              min="0"
              value={form.freeDeliveryMinOrder ?? 999}
              onChange={(e) => setForm({ ...form, freeDeliveryMinOrder: e.target.value })}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm font-bold"
            />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-3">
          <p className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
            <CreditCard size={15} className="text-[#e90707]" /> পেমেন্ট মেথডসমূহ
          </p>

          <label className="flex items-center gap-2 text-xs font-bold cursor-pointer">
            <input
              type="checkbox"
              checked={form.paymentMethods?.codEnabled !== false}
              onChange={(e) =>
                setForm({
                  ...form,
                  paymentMethods: { ...form.paymentMethods, codEnabled: e.target.checked },
                })
              }
              className="accent-[#e90707]"
            />
            <span>ক্যাশ অন ডেলিভারি (COD) চালু রাখুন</span>
          </label>

          <label className="flex items-center gap-2 text-xs font-bold cursor-pointer">
            <input
              type="checkbox"
              checked={form.autoEmailMemo !== false}
              onChange={(e) => setForm({ ...form, autoEmailMemo: e.target.checked })}
              className="accent-[#e90707]"
            />
            <span>অর্ডার তৈরি/কনফার্ম হলে স্বয়ংক্রিয়ভাবে গ্রাহকের ইমেইলে ডিজিটাল মেমো পাঠান</span>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="flex items-center gap-2 text-xs font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(form.paymentMethods?.bkashEnabled)}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      paymentMethods: { ...form.paymentMethods, bkashEnabled: e.target.checked },
                    })
                  }
                  className="accent-[#e90707]"
                />
                <span>bKash পেমেন্ট চালু করুন</span>
              </label>
              <input
                type="text"
                placeholder="বিকাশ নম্বর (যেমন: 01700000000)"
                value={form.paymentMethods?.bkashNumber || ''}
                onChange={(e) =>
                  setForm({
                    ...form,
                    paymentMethods: { ...form.paymentMethods, bkashNumber: e.target.value },
                  })
                }
                className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-xs bg-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="flex items-center gap-2 text-xs font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(form.paymentMethods?.nagadEnabled)}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      paymentMethods: { ...form.paymentMethods, nagadEnabled: e.target.checked },
                    })
                  }
                  className="accent-[#e90707]"
                />
                <span>Nagad পেমেন্ট চালু করুন</span>
              </label>
              <input
                type="text"
                placeholder="নগদ নম্বর (যেমন: 01700000000)"
                value={form.paymentMethods?.nagadNumber || ''}
                onChange={(e) =>
                  setForm({
                    ...form,
                    paymentMethods: { ...form.paymentMethods, nagadNumber: e.target.value },
                  })
                }
                className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-xs bg-white"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 4. Trust Highlights & Footer */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4 shadow-xs">
        <h3 className="font-extrabold text-base text-gray-900 flex items-center gap-2 pb-2 border-b border-gray-100">
          <Shield size={18} className="text-[#e90707]" /> হোমপেজ ট্রাস্ট ব্যাজ ও ফুটার কপিরাইট
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {(form.trustHighlights || []).map((item, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-gray-50 border border-gray-200 space-y-1.5">
              <input
                type="text"
                value={item.title}
                onChange={(e) => {
                  const next = [...form.trustHighlights];
                  next[idx] = { ...next[idx], title: e.target.value };
                  setForm({ ...form, trustHighlights: next });
                }}
                className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-xs font-bold bg-white"
              />
              <input
                type="text"
                value={item.desc}
                onChange={(e) => {
                  const next = [...form.trustHighlights];
                  next[idx] = { ...next[idx], desc: e.target.value };
                  setForm({ ...form, trustHighlights: next });
                }}
                className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-xs bg-white"
              />
            </div>
          ))}
        </div>

        <div>
          <label className="block text-xs font-bold mb-1">ফুটার কপিরাইট টেক্সট</label>
          <input
            type="text"
            value={form.footerCopyright || ''}
            onChange={(e) => setForm({ ...form, footerCopyright: e.target.value })}
            className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm"
          />
        </div>
      </div>

      <div className="sticky bottom-4 flex justify-end">
        <button type="submit" className="btn-primary py-3 px-8 text-sm sm:text-base shadow-xl">
          <Save size={18} /> সব পরিবর্তন সেভ করুন ও লাইভ করুন
        </button>
      </div>
    </form>
  );
}

