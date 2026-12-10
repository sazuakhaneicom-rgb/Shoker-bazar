import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CreditCard, Save, CheckCircle2, ExternalLink } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const METHOD_FIELDS = [
  { id: 'bkash', label: 'বিকাশ (bKash)', enabledKey: 'bkashEnabled', numKey: 'bkashNumber', typeKey: 'bkashType' },
  { id: 'nagad', label: 'নগদ (Nagad)', enabledKey: 'nagadEnabled', numKey: 'nagadNumber', typeKey: 'nagadType' },
  { id: 'rocket', label: 'রকেট (Rocket)', enabledKey: 'rocketEnabled', numKey: 'rocketNumber', typeKey: 'rocketType' },
];

export default function PaymentManager() {
  const { settings, updateSettings } = useStore();
  const [pm, setPm] = useState(settings.paymentMethods || {});
  const [pp, setPp] = useState(settings.paymentPage || {});
  const [stepsText, setStepsText] = useState(
    (settings.paymentPage?.steps || []).join('\n')
  );
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    setPm(settings.paymentMethods || {});
    setPp(settings.paymentPage || {});
    setStepsText((settings.paymentPage?.steps || []).join('\n'));
  }, [settings]);

  const handleSave = (e) => {
    e.preventDefault();
    const parsedSteps = stepsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    updateSettings({
      paymentMethods: pm,
      paymentPage: {
        ...pp,
        steps: parsedSteps,
      },
    });
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold text-gray-900 bn">পেমেন্ট পেজ ও মাধ্যম ম্যানেজার</h1>
          <p className="text-xs text-gray-500 bn">
            এখান থেকে সেভ করলে পাবলিক পেমেন্ট পেজ (/payment) ও চেকআউট সাথে সাথে আপডেট হবে
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            to="/payment"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-300 bg-white hover:border-[#e90707] text-xs font-bold text-gray-700 transition bn"
          >
            <ExternalLink size={14} />
            <span>পেমেন্ট পেজ দেখুন</span>
          </Link>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#e90707] hover:bg-red-700 text-white text-xs font-bold transition cursor-pointer bn"
          >
            <Save size={15} />
            <span>পরিবর্তন সেভ করুন</span>
          </button>
        </div>
      </div>

      {savedToast && (
        <div className="flex items-center gap-2 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold bn">
          <CheckCircle2 size={16} />
          <span>পেমেন্ট পেজ ও নম্বরসমূহ সফলভাবে Firestore-এ সেভ হয়েছে!</span>
        </div>
      )}

      {/* 1. Payment Methods & Numbers */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4">
        <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 pb-2 border-b border-gray-100 bn">
          <CreditCard size={18} className="text-[#e90707]" />
          পেমেন্ট মাধ্যম ও নম্বরসমূহ
        </h2>

        <label className="flex items-center gap-2.5 p-3 rounded-xl bg-gray-50 border border-gray-200 text-xs font-bold cursor-pointer">
          <input
            type="checkbox"
            checked={pm.codEnabled !== false}
            onChange={(e) => setPm({ ...pm, codEnabled: e.target.checked })}
            className="accent-[#e90707]"
          />
          <span className="bn">ক্যাশ অন ডেলিভারি (Cash on Delivery) চালু রাখুন</span>
        </label>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {METHOD_FIELDS.map((m) => (
            <div key={m.id} className="p-4 rounded-xl border border-gray-200 bg-gray-50/60 space-y-3">
              <label className="flex items-center gap-2 text-xs font-bold text-gray-900 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(pm[m.enabledKey])}
                  onChange={(e) => setPm({ ...pm, [m.enabledKey]: e.target.checked })}
                  className="accent-[#e90707]"
                />
                <span className="bn">{m.label} চালু</span>
              </label>

              <div>
                <label className="block text-[11px] font-semibold text-gray-600 mb-1 bn">
                  অ্যাকাউন্ট নম্বর
                </label>
                <input
                  type="text"
                  value={pm[m.numKey] || ''}
                  onChange={(e) => setPm({ ...pm, [m.numKey]: e.target.value })}
                  placeholder="01772570807"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs bg-white font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-gray-600 mb-1 bn">
                  পেমেন্ট ধরন
                </label>
                <select
                  value={pm[m.typeKey] || 'Send Money (Personal)'}
                  onChange={(e) => setPm({ ...pm, [m.typeKey]: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs bg-white"
                >
                  <option value="Send Money (Personal)">Send Money (Personal)</option>
                  <option value="Payment (Merchant)">Payment (Merchant)</option>
                  <option value="Cash Out (Agent)">Cash Out (Agent)</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Payment Page Content */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4">
        <h2 className="text-base font-bold text-gray-900 pb-2 border-b border-gray-100 bn">
          পেমেন্ট পেজের লেখা ও নির্দেশনা (/payment)
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5 bn">
              পেজের শিরোনাম (Title)
            </label>
            <input
              type="text"
              value={pp.title || ''}
              onChange={(e) => setPp({ ...pp, title: e.target.value })}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5 bn">
              সাপোর্ট নোট
            </label>
            <input
              type="text"
              value={pp.supportNote || ''}
              onChange={(e) => setPp({ ...pp, supportNote: e.target.value })}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5 bn">
            সাবটাইটেল (Subtitle)
          </label>
          <input
            type="text"
            value={pp.subtitle || ''}
            onChange={(e) => setPp({ ...pp, subtitle: e.target.value })}
            className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5 bn">
            পেমেন্টের ধাপসমূহ (প্রতি লাইনে একটি করে ধাপ লিখুন)
          </label>
          <textarea
            rows={4}
            value={stepsText}
            onChange={(e) => setStepsText(e.target.value)}
            className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5 bn">
            গুরুত্বপূর্ণ নোটিশ
          </label>
          <textarea
            rows={2}
            value={pp.notice || ''}
            onChange={(e) => setPp({ ...pp, notice: e.target.value })}
            className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
          />
        </div>
      </div>
    </form>
  );
}
