import { useState } from 'react';
import { Save, CheckCircle2, RotateCcw, Sparkles, Monitor, Moon } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import ImageUploadField from '../../components/admin/ImageUploadField';
import BrandLogo from '../../components/ui/BrandLogo';

const HEIGHT_CLASSES = {
  sm: 'h-8',
  md: 'h-10',
  lg: 'h-12 md:h-14',
};

export default function LogoBranding() {
  const { settings, updateSettings } = useStore();

  const [form, setForm] = useState({
    logoUrl: settings.logoUrl || '',
    footerLogoUrl: settings.footerLogoUrl || '',
    faviconUrl: settings.faviconUrl || '',
    logoMode: settings.logoMode || 'icon-text',
    logoHeight: settings.logoHeight || 'md',
    name: settings.name || 'শখের বাজার',
    nameEn: settings.nameEn || 'Shokher-Bazar',
    tagline: settings.tagline || '',
  });
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateSettings(form);
    showToast('ওয়েবসাইটের লোগো ও ব্র্যান্ডিং সফলভাবে সেভ ও লাইভ হয়েছে!');
  };

  const handleResetLogo = () => {
    const reset = {
      ...form,
      logoUrl: '',
      footerLogoUrl: '',
      faviconUrl: '',
      logoMode: 'icon-text',
      logoHeight: 'md',
    };
    setForm(reset);
    updateSettings(reset);
    showToast('অফিসিয়াল শখের বাজার ব্র্যান্ড লোগোতে রিসেট হয়েছে');
  };

  const headerImgClass = HEIGHT_CLASSES[form.logoHeight] || HEIGHT_CLASSES.md;
  const activeFooterLogo = form.footerLogoUrl || form.logoUrl;

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-xl shadow-lg font-bold text-sm flex items-center gap-2">
          <CheckCircle2 size={18} />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 flex items-center gap-2">
            <Sparkles size={22} className="text-[#e90707]" />
            ওয়েবসাইট লোগো ও ব্র্যান্ডিং
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">
            আপনার দোকানের হেডার লোগো, ফুটার লোগো, ব্রাউজার ট্যাব আইকন (Favicon) এবং নাম এখান থেকে পরিবর্তন করুন
          </p>
        </div>

        <div className="flex items-center gap-2 self-start">
          <button
            type="button"
            onClick={handleResetLogo}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-300 bg-white hover:border-[#e90707] text-xs font-bold text-gray-700"
          >
            <RotateCcw size={14} /> ডিফল্ট লোগো
          </button>
          <button type="submit" className="btn-primary py-2.5 px-6 text-sm">
            <Save size={16} /> সেভ ও লাইভ করুন
          </button>
        </div>
      </div>

      {/* Live Preview */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 space-y-4 shadow-xs">
        <p className="text-xs font-extrabold uppercase tracking-wider text-gray-500">
          লাইভ প্রিভিউ (সেভ করার আগে দেখে নিন)
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* White Header Preview */}
          <div className="p-4 rounded-xl border border-gray-200 bg-white space-y-2">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-gray-500">
              <Monitor size={12} /> হেডার প্রিভিউ (আইকন + নাম / ফুল লোগো)
            </span>
            <div className="py-2 flex items-center gap-2.5">
              {form.logoMode === 'full-logo' ? (
                <BrandLogo
                  variant="full"
                  surface="light"
                  overrideSrc={form.logoUrl}
                  alt={form.nameEn}
                  className={`${headerImgClass} w-auto max-w-[220px] object-contain`}
                />
              ) : (
                <>
                  <BrandLogo
                    variant="icon"
                    surface="light"
                    overrideSrc={form.logoUrl}
                    alt={form.nameEn}
                    className={`${headerImgClass} w-auto rounded-lg object-contain`}
                  />
                  <div className="leading-tight">
                    <span className="block text-lg font-extrabold text-gray-900">
                      {form.nameEn || 'Shokher-Bazar'}
                    </span>
                    <span className="block text-xs font-bold text-[#085b49] dark:text-emerald-400 -mt-0.5">
                      {form.name || 'শখের বাজার'}
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Dark Footer Preview */}
          <div className="p-4 rounded-xl border border-gray-700 bg-[#1e2939] space-y-2">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-gray-300">
              <Moon size={12} /> ফুটার প্রিভিউ (লিখাসহ ফুল লোগো — ডার্ক)
            </span>
            <div className="py-2 flex items-center gap-2.5">
              {!activeFooterLogo || form.logoMode === 'full-logo' ? (
                <BrandLogo
                  variant="full"
                  surface="dark"
                  overrideSrc={activeFooterLogo}
                  alt={form.nameEn}
                  className="h-16 sm:h-20 w-auto max-w-[220px] object-contain"
                />
              ) : (
                <>
                  <img
                    src={activeFooterLogo}
                    alt={form.nameEn}
                    className={`${headerImgClass} w-auto rounded-xl object-contain`}
                  />
                  <div className="leading-tight">
                    <span className="block text-lg font-extrabold text-white">
                      {form.nameEn || 'Shokher-Bazar'}
                    </span>
                    <span className="block text-xs font-semibold text-red-400">
                      {form.name || 'শখের বাজার'}
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Display Style Options */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4 shadow-xs">
        <h3 className="font-extrabold text-base text-gray-900 pb-2 border-b border-gray-100">
          ১. লোগো প্রদর্শনের ধরন ও সাইজ
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label
            className={`p-4 rounded-xl border-2 cursor-pointer transition ${
              form.logoMode === 'icon-text'
                ? 'border-[#e90707] bg-red-50/40'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <input
                type="radio"
                name="logoMode"
                checked={form.logoMode === 'icon-text'}
                onChange={() => setForm({ ...form, logoMode: 'icon-text' })}
                className="accent-[#e90707]"
              />
              <div>
                <p className="text-sm font-bold text-gray-900">আইকন + দোকানের নাম</p>
                <p className="text-xs text-gray-600">লোগোর পাশে বাংলা ও ইংরেজি নাম দেখাবে</p>
              </div>
            </div>
          </label>

          <label
            className={`p-4 rounded-xl border-2 cursor-pointer transition ${
              form.logoMode === 'full-logo'
                ? 'border-[#e90707] bg-red-50/40'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <input
                type="radio"
                name="logoMode"
                checked={form.logoMode === 'full-logo'}
                onChange={() => setForm({ ...form, logoMode: 'full-logo' })}
                className="accent-[#e90707]"
              />
              <div>
                <p className="text-sm font-bold text-gray-900">সম্পূর্ণ চওড়া ব্র্যান্ড লোগো (Full Logo)</p>
                <p className="text-xs text-gray-600">টেক্সট ছাড়াই শুধু আপনার সম্পূর্ণ লোগো ছবিটি দেখাবে</p>
              </div>
            </div>
          </label>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-800 mb-2">লোগোর উচ্চতা (Size)</label>
          <div className="flex flex-wrap gap-2">
            {[
              { value: 'sm', label: 'ছোট (32px)' },
              { value: 'md', label: 'মাঝারি — স্ট্যান্ডার্ড (40px)' },
              { value: 'lg', label: 'বড় (48px–56px)' },
            ].map((sz) => (
              <button
                key={sz.value}
                type="button"
                onClick={() => setForm({ ...form, logoHeight: sz.value })}
                className={`px-4 py-2 rounded-full text-xs font-bold border transition ${
                  form.logoHeight === sz.value
                    ? 'bg-[#e90707] text-white border-[#e90707]'
                    : 'bg-gray-50 text-gray-800 border-gray-200 hover:border-[#e90707]'
                }`}
              >
                {sz.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Upload Logo Images */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-5 shadow-xs">
        <h3 className="font-extrabold text-base text-gray-900 pb-2 border-b border-gray-100">
          ২. লোগো ও ফ্যাভিকন ছবি আপলোড করুন
        </h3>

        <ImageUploadField
          label="মূল ওয়েবসাইট লোগো (Header Logo) *"
          value={form.logoUrl}
          onChange={(val) => setForm({ ...form, logoUrl: val })}
          previewAspect="aspect-auto"
          previewHeight="w-32 h-16"
          placeholder="আপনার লোগো ফাইল আপলোড করুন বা URL দিন"
        />

        <ImageUploadField
          label="ফুটারের আলাদা লোগো (ঐচ্ছিক — খালি রাখলে উপরের মূল লোগোই দেখাবে)"
          value={form.footerLogoUrl}
          onChange={(val) => setForm({ ...form, footerLogoUrl: val })}
          previewAspect="aspect-auto"
          previewHeight="w-32 h-16"
          placeholder="ডার্ক ব্যাকগ্রাউন্ডের জন্য সাদা/হালকা লোগো"
        />

        <ImageUploadField
          label="ব্রাউজার ট্যাব আইকন / Favicon (ঐচ্ছিক — বর্গাকার 64×64 বা PNG)"
          value={form.faviconUrl}
          onChange={(val) => setForm({ ...form, faviconUrl: val })}
          previewAspect="aspect-square"
          previewHeight="w-16 h-16"
          placeholder="ট্যাব আইকনের ছবি আপলোড করুন"
        />
      </div>

      {/* Brand Name */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4 shadow-xs">
        <h3 className="font-extrabold text-base text-gray-900 pb-2 border-b border-gray-100">
          ৩. দোকানের নাম ও ট্যাগলাইন
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold mb-1">দোকানের নাম (বাংলা) *</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">দোকানের নাম (English) *</label>
            <input
              type="text"
              required
              value={form.nameEn}
              onChange={(e) => setForm({ ...form, nameEn: e.target.value })}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm font-bold"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">ট্যাগলাইন</label>
          <input
            type="text"
            value={form.tagline}
            onChange={(e) => setForm({ ...form, tagline: e.target.value })}
            className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm"
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button type="submit" className="btn-primary py-3 px-8 text-sm sm:text-base shadow-md">
          <Save size={18} /> লোগো ও ব্র্যান্ডিং সেভ করুন
        </button>
      </div>
    </form>
  );
}

