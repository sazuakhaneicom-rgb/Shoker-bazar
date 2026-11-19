import { useState } from 'react';
import { Plus, Edit3, Trash2, X, CheckCircle2, Save, Eye, EyeOff } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import ImageUploadField from '../../components/admin/ImageUploadField';

export default function BannerManager() {
  const { banners, settings, addBanner, updateBanner, deleteBanner, updateSettings } = useStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [toast, setToast] = useState('');

  const [form, setForm] = useState({
    image: '',
    title: '',
    link: '/shop',
    active: true,
    hasOverlayText: false,
    badge: '',
    headline: '',
    subtitle: '',
    ctaText: 'এখনই শপিং করুন',
  });

  const [promo, setPromo] = useState(
    settings.promoBanner || {
      badge: '',
      title: '',
      subtitle: '',
      ctaText: '',
      ctaLink: '/shop',
    }
  );

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const openAdd = () => {
    setEditingId(null);
    setForm({
      image: '',
      title: '',
      link: '/shop',
      active: true,
      hasOverlayText: true,
      badge: 'বিশেষ অফার',
      headline: '',
      subtitle: '',
      ctaText: 'এখনই দেখুন',
    });
    setModalOpen(true);
  };

  const openEdit = (banner) => {
    setEditingId(banner.id);
    setForm({
      image: banner.image || '',
      title: banner.title || '',
      link: banner.link || '/shop',
      active: banner.active !== false,
      hasOverlayText: Boolean(banner.hasOverlayText),
      badge: banner.badge || '',
      headline: banner.headline || banner.title || '',
      subtitle: banner.subtitle || '',
      ctaText: banner.ctaText || 'এখনই শপিং করুন',
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.image.trim()) return;
    const payload = {
      image: form.image.trim(),
      title: form.title.trim() || form.headline.trim() || 'পোস্টার',
      link: form.link.trim() || '/shop',
      active: form.active,
      hasOverlayText: form.hasOverlayText,
      badge: form.badge.trim(),
      headline: form.headline.trim(),
      subtitle: form.subtitle.trim(),
      ctaText: form.ctaText.trim(),
    };
    if (editingId) {
      updateBanner(editingId, payload);
      showToast('হিরো পোস্টার আপডেট হয়েছে ও লাইভে প্রকাশিত হয়েছে!');
    } else {
      addBanner(payload);
      showToast('নতুন হিরো পোস্টার যোগ হয়েছে!');
    }
    setModalOpen(false);
  };

  const handleSavePromo = (e) => {
    e.preventDefault();
    updateSettings({ promoBanner: promo });
    showToast('মাঝখানের অফার ব্যানার সেভ হয়েছে!');
  };

  return (
    <div className="space-y-8">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-xl shadow-lg font-bold text-sm flex items-center gap-2">
          <CheckCircle2 size={18} />
          <span>{toast}</span>
        </div>
      )}

      {/* Hero Banners Section */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
              হিরো ব্যানার ও পোস্টার ম্যানেজার ({banners.length})
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              হোমপেজের স্লাইডার পোস্টার যোগ, পরিবর্তন, লুকানো বা ডিলিট করুন
            </p>
          </div>
          <button onClick={openAdd} className="btn-primary py-2 px-4 text-xs sm:text-sm self-start">
            <Plus size={16} /> নতুন পোস্টার যোগ করুন
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {banners.map((b) => (
            <div
              key={b.id}
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs flex flex-col"
            >
              <div className="aspect-[1470/550] bg-gray-900 relative overflow-hidden">
                <img src={b.image} alt={b.title} className="w-full h-full object-cover" />
                {b.active === false && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <span className="px-3 py-1 bg-white text-gray-900 text-xs font-bold rounded-full">
                      লুকানো (Hidden)
                    </span>
                  </div>
                )}
              </div>

              <div className="p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-bold text-sm text-gray-900 truncate">{b.title}</p>
                  <p className="text-xs text-gray-500">লিঙ্ক: {b.link}</p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      updateBanner(b.id, { active: b.active === false });
                      showToast(b.active === false ? 'পোস্টার চালু করা হয়েছে' : 'পোস্টার লুকানো হয়েছে');
                    }}
                    className="px-2.5 py-1.5 rounded-lg border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 flex items-center gap-1"
                  >
                    {b.active === false ? <Eye size={13} /> : <EyeOff size={13} />}
                    <span>{b.active === false ? 'দেখান' : 'লুকান'}</span>
                  </button>
                  <button
                    onClick={() => openEdit(b)}
                    className="px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white text-xs font-bold flex items-center gap-1 transition"
                  >
                    <Edit3 size={13} /> এডিট
                  </button>
                  <button
                    onClick={() => {
                      deleteBanner(b.id);
                      showToast('পোস্টার ডিলিট করা হয়েছে');
                    }}
                    className="p-1.5 rounded-lg bg-red-50 hover:bg-red-600 text-red-600 hover:text-white transition"
                    aria-label="Delete banner"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mid Promo Banner Editor */}
      <form
        onSubmit={handleSavePromo}
        className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 space-y-4 shadow-xs"
      >
        <div className="pb-3 border-b border-gray-100">
          <h3 className="text-lg font-extrabold text-gray-900">হোমপেজ মিড-অফার ব্যানার</h3>
          <p className="text-xs text-gray-500">বেস্ট সেলিং সেকশনের নিচের বড় অফার ব্যানারটি এখান থেকে পরিবর্তন করুন</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold mb-1">ব্যাজ টেক্সট</label>
            <input
              type="text"
              value={promo.badge}
              onChange={(e) => setPromo({ ...promo, badge: e.target.value })}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">বাটন লিংক</label>
            <input
              type="text"
              value={promo.ctaLink}
              onChange={(e) => setPromo({ ...promo, ctaLink: e.target.value })}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold mb-1">মূল শিরোনাম</label>
            <input
              type="text"
              value={promo.title}
              onChange={(e) => setPromo({ ...promo, title: e.target.value })}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">বিস্তারিত সাবটাইটেল</label>
            <input
              type="text"
              value={promo.subtitle}
              onChange={(e) => setPromo({ ...promo, subtitle: e.target.value })}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">বাটন টেক্সট</label>
            <input
              type="text"
              value={promo.ctaText}
              onChange={(e) => setPromo({ ...promo, ctaText: e.target.value })}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm"
            />
          </div>
        </div>

        <button type="submit" className="btn-primary py-2.5 px-6 text-sm">
          <Save size={15} /> অফার ব্যানার সেভ করুন
        </button>
      </form>

      {/* Banner Add/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl max-w-xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="font-extrabold text-lg text-gray-900">
                {editingId ? 'পোস্টার এডিট করুন' : 'নতুন পোস্টার যোগ করুন'}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1 text-gray-500">
                <X size={20} />
              </button>
            </div>

            <ImageUploadField
              label="পোস্টার ইমেজ * (সর্বোত্তম অনুপাত: 1470×550)"
              value={form.image}
              onChange={(val) => setForm({ ...form, image: val })}
              previewAspect="aspect-[1470/550]"
              previewHeight="w-40"
              placeholder="/images/banners/banner-1.jpg"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">পোস্টারের নাম *</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">ক্লিক লিংক (যেমন: /shop)</label>
                <input
                  type="text"
                  value={form.link}
                  onChange={(e) => setForm({ ...form, link: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs font-bold text-gray-800 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={form.hasOverlayText}
                onChange={(e) => setForm({ ...form, hasOverlayText: e.target.checked })}
                className="accent-[#e90707]"
              />
              <span>ছবির উপরে বাংলা হেডলাইন ও বাটন দেখান</span>
            </label>

            {form.hasOverlayText && (
              <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold mb-1">ব্যাজ</label>
                    <input
                      type="text"
                      value={form.badge}
                      onChange={(e) => setForm({ ...form, badge: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-xl text-xs bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">বাটন টেক্সট</label>
                    <input
                      type="text"
                      value={form.ctaText}
                      onChange={(e) => setForm({ ...form, ctaText: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-xl text-xs bg-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">হেডলাইন</label>
                  <input
                    type="text"
                    value={form.headline}
                    onChange={(e) => setForm({ ...form, headline: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">সাবটাইটেল</label>
                  <input
                    type="text"
                    value={form.subtitle}
                    onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-xs bg-white"
                  />
                </div>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-gray-300 text-sm font-bold"
              >
                বাতিল
              </button>
              <button type="submit" className="btn-primary py-2 px-6 text-sm">
                <Save size={15} /> সেভ করুন
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

