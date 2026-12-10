import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CreditCard,
  Copy,
  Check,
  Truck,
  ShieldCheck,
  Phone,
  MessageCircle,
  ArrowRight,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function PaymentPage() {
  const { settings } = useStore();
  const [copiedId, setCopiedId] = useState('');

  const pm = settings.paymentMethods || {};
  const pp = settings.paymentPage || {};

  const walletMethods = [
    {
      id: 'bkash',
      enabled: pm.bkashEnabled,
      name: 'বিকাশ (bKash)',
      number: pm.bkashNumber || '01772570807',
      type: pm.bkashType || 'Send Money (Personal)',
      accent: 'border-pink-200 bg-pink-50/50',
      badge: 'bg-pink-600 text-white',
    },
    {
      id: 'nagad',
      enabled: pm.nagadEnabled,
      name: 'নগদ (Nagad)',
      number: pm.nagadNumber || '01772570807',
      type: pm.nagadType || 'Send Money (Personal)',
      accent: 'border-orange-200 bg-orange-50/50',
      badge: 'bg-orange-600 text-white',
    },
    {
      id: 'rocket',
      enabled: pm.rocketEnabled,
      name: 'রকেট (Rocket)',
      number: pm.rocketNumber || '01772570807',
      type: pm.rocketType || 'Send Money (Personal)',
      accent: 'border-purple-200 bg-purple-50/50',
      badge: 'bg-purple-600 text-white',
    },
  ].filter((m) => m.enabled);

  const steps = Array.isArray(pp.steps) && pp.steps.length > 0
    ? pp.steps
    : [
        'আপনার পছন্দের মোবাইল ব্যাংকিং (বিকাশ / নগদ / রকেট) বেছে নিন',
        'প্রদত্ত পার্সোনাল নম্বরে Send Money করুন',
        'চেকআউটে TrxID দিন অথবা হোয়াটসঅ্যাপে কনফার্ম করুন',
      ];

  const handleCopy = (id, num) => {
    navigator.clipboard?.writeText(num);
    setCopiedId(id);
    setTimeout(() => setCopiedId(''), 2000);
  };

  const whatsappDigits = (settings.whatsapp || settings.phone || '01571250709').replace(/[^0-9]/g, '');
  const waNumber = whatsappDigits.startsWith('88') ? whatsappDigits : `88${whatsappDigits}`;

  return (
    <div className="container py-8 md:py-12 max-w-4xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="text-center space-y-2.5">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-red-50 text-[#e90707] text-xs font-bold border border-red-100 bn">
          <CreditCard size={14} /> নিরাপদ ও সহজ পেমেন্ট
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 bn">
          {pp.title || 'সহজ পেমেন্ট পদ্ধতি'}
        </h1>
        <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto bn">
          {pp.subtitle || 'বিকাশ, নগদ, রকেট (Send Money) অথবা ক্যাশ অন ডেলিভারিতে নিরাপদে পেমেন্ট করুন'}
        </p>
      </div>

      {/* Mobile Banking Cards */}
      {walletMethods.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {walletMethods.map((m) => (
            <div
              key={m.id}
              className={`rounded-2xl border-2 p-5 space-y-4 transition ${m.accent}`}
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-extrabold text-gray-900 bn">{m.name}</h2>
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${m.badge}`}>
                  {m.type}
                </span>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-3 text-center space-y-1">
                <p className="text-[11px] text-gray-500 font-semibold bn">পেমেন্ট নম্বর</p>
                <p className="text-lg font-mono font-extrabold text-gray-900 tracking-wide">
                  {m.number}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(m.id, m.number)}
                className="w-full py-2.5 rounded-xl bg-white border border-gray-300 hover:border-[#e90707] text-xs font-bold text-gray-800 flex items-center justify-center gap-1.5 transition cursor-pointer bn"
              >
                {copiedId === m.id ? (
                  <>
                    <Check size={15} className="text-green-600" /> নম্বর কপি হয়েছে!
                  </>
                ) : (
                  <>
                    <Copy size={15} /> নম্বর কপি করুন
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Cash on Delivery Card */}
      {pm.codEnabled !== false && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Truck size={22} />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-gray-900 bn">
                ক্যাশ অন ডেলিভারি (Cash on Delivery)
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 bn">
                পণ্য হাতে পেয়ে দেখে-বুঝে ডেলিভারি ম্যানের কাছে টাকা পরিশোধ করার সুবিধা রয়েছে।
              </p>
            </div>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-600 text-white shrink-0 bn">
            চালু আছে
          </span>
        </div>
      )}

      {/* Simple Steps */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 space-y-4">
        <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2 bn">
          <ShieldCheck size={20} className="text-[#e90707]" />
          কীভাবে পেমেন্ট করবেন?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-1.5"
            >
              <span className="inline-flex w-6 h-6 rounded-full bg-[#e90707] text-white text-xs font-bold items-center justify-center">
                {idx + 1}
              </span>
              <p className="text-xs sm:text-sm text-gray-800 font-medium leading-relaxed bn">
                {step}
              </p>
            </div>
          ))}
        </div>

        {pp.notice && (
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900 font-medium bn">
            {pp.notice}
          </div>
        )}
      </div>

      {/* Support & Action CTA */}
      <div className="rounded-2xl bg-[#1e2939] text-white p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <p className="text-sm sm:text-base font-bold bn">
            {pp.supportNote || 'পেমেন্ট সংক্রান্ত যেকোনো সহায়তার জন্য কল বা হোয়াটসঅ্যাপ করুন'}
          </p>
          <p className="text-xs text-gray-300 flex items-center justify-center sm:justify-start gap-2">
            <Phone size={13} className="text-amber-400" />
            <span>হটলাইন: {settings.phone || '01571250709'}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <a
            href={`https://wa.me/${waNumber}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-xs font-bold text-white transition bn"
          >
            <MessageCircle size={15} /> হোয়াটসঅ্যাপে পাঠান
          </a>
          <Link
            to="/checkout"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#e90707] hover:bg-red-700 text-xs font-bold text-white transition bn"
          >
            <span>চেকআউটে যান</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
