import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CreditCard,
  Truck,
  ShieldCheck,
  Phone,
  MessageCircle,
  ArrowRight,
  Check,
  CheckCircle2,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getMfsMethods } from '../utils/paymentMethods';
import MfsPaymentModal from '../components/payment/MfsPaymentModal';

export default function PaymentPage() {
  const { settings } = useStore();
  const pm = settings.paymentMethods || {};
  const pp = settings.paymentPage || {};

  const mfsMethods = getMfsMethods(pm).filter((m) => m.enabled);
  const [selectedId, setSelectedId] = useState(mfsMethods[0]?.id || 'cod');
  const [amountInput, setAmountInput] = useState('');
  const [amountError, setAmountError] = useState('');
  const [gatewayOpen, setGatewayOpen] = useState(false);
  const [verifiedRecord, setVerifiedRecord] = useState(null);

  const selectedMfs = mfsMethods.find((m) => m.id === selectedId) || null;

  const steps = Array.isArray(pp.steps) && pp.steps.length > 0
    ? pp.steps
    : [
        'আপনার পছন্দের মোবাইল ব্যাংকিং (বিকাশ / নগদ / রকেট) বেছে নিন',
        'কত টাকা পেমেন্ট করবেন তা লিখে পেমেন্ট গেটওয়ে খুলুন',
        'Send Money করে Transaction ID দিয়ে Verify করুন',
      ];

  const handleOpenGateway = (e) => {
    e.preventDefault();
    const amt = Number(amountInput);
    if (!amt || amt <= 0) {
      setAmountError('অনুগ্রহ করে সঠিক টাকার পরিমাণ (BDT) লিখুন।');
      return;
    }
    setAmountError('');
    setGatewayOpen(true);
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

      {/* Step 1: Payment Method Selector (Screenshot 1 Style) */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-5 rounded-full bg-[#e90707]" />
          <h2 className="text-lg font-extrabold text-gray-900 bn">পেমেন্ট মেথড বেছে নিন</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {mfsMethods.map((m) => {
            const isSelected = selectedId === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setSelectedId(m.id);
                  setVerifiedRecord(null);
                }}
                className={`relative p-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-2.5 transition cursor-pointer bg-white ${
                  isSelected
                    ? `${m.borderClass} shadow-md ring-4 ${m.ringClass}`
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                {isSelected && (
                  <span
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full text-white flex items-center justify-center shadow"
                    style={{ backgroundColor: m.badgeBg }}
                  >
                    <Check size={14} strokeWidth={3} />
                  </span>
                )}
                <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 p-2 flex items-center justify-center">
                  <img src={m.logo} alt={m.name} className="w-full h-full object-contain" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-extrabold text-gray-900">{m.name}</p>
                  <p className="text-[11px] text-gray-500 bn">{m.nameBn}</p>
                </div>
              </button>
            );
          })}

          {pm.codEnabled !== false && (
            <button
              type="button"
              onClick={() => {
                setSelectedId('cod');
                setVerifiedRecord(null);
              }}
              className={`relative p-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-2.5 transition cursor-pointer bg-white ${
                selectedId === 'cod'
                  ? 'border-emerald-600 shadow-md ring-4 ring-emerald-500/15'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              {selectedId === 'cod' && (
                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow">
                  <Check size={14} strokeWidth={3} />
                </span>
              )}
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                <CreditCard size={26} />
              </div>
              <div className="text-center">
                <p className="text-sm font-extrabold text-gray-900 bn">কার্ড ও অন্যান্য</p>
                <p className="text-[11px] text-gray-500 bn">ক্যাশ অন ডেলিভারি</p>
              </div>
            </button>
          )}
        </div>

        {/* Step 2: Enter Amount -> Open Branded Verification Gateway */}
        {selectedMfs ? (
          <form
            onSubmit={handleOpenGateway}
            noValidate
            className="p-4 sm:p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm font-bold text-gray-900 bn">
                  {selectedMfs.nameBn} ({selectedMfs.name}) — {selectedMfs.type}
                </p>
                <p className="text-xs text-gray-600 bn">
                  নম্বর: <strong className="font-mono text-gray-900">{selectedMfs.number}</strong>
                </p>
              </div>
              <span
                className="text-[11px] font-bold px-3 py-1 rounded-full text-white"
                style={{ backgroundColor: selectedMfs.primaryColor }}
              >
                {selectedMfs.name} Gateway
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <label className="block text-xs font-semibold text-gray-700 mb-1.5 bn">
                  কত টাকা পেমেন্ট করবেন? (BDT) *
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  placeholder="যেমন: 500"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm font-bold bg-white focus:border-[#e90707] outline-none"
                />
              </div>
              <div className="sm:self-end">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm hover:opacity-95 transition cursor-pointer bn"
                  style={{ backgroundColor: selectedMfs.primaryColor }}
                >
                  <span>এগিয়ে যান</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            {amountError && (
              <p className="text-xs font-semibold text-red-600 bn">{amountError}</p>
            )}

            {verifiedRecord && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-800 bn">
                <div className="flex items-center gap-2 font-bold">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                  <span>
                    {verifiedRecord.methodName} ({verifiedRecord.amount} BDT) — TrxID:{' '}
                    <span className="font-mono">{verifiedRecord.transactionId}</span> ভেরিফাই সাবমিট হয়েছে!
                  </span>
                </div>
                <a
                  href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
                    `আসসালামু আলাইকুম! আমি ${verifiedRecord.methodName}-এ ৳${verifiedRecord.amount} পেমেন্ট করেছি।\nTrxID: ${verifiedRecord.transactionId}`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold hover:bg-emerald-700"
                >
                  হোয়াটসঅ্যাপে জানান
                </a>
              </div>
            )}
          </form>
        ) : (
          <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <Truck size={20} />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-gray-900 bn">
                  ক্যাশ অন ডেলিভারি (Cash on Delivery)
                </h3>
                <p className="text-xs text-gray-600 bn">
                  পণ্য হাতে পেয়ে দেখে-বুঝে ডেলিভারি ম্যানের কাছে টাকা পরিশোধ করতে পারবেন।
                </p>
              </div>
            </div>
            <Link
              to="/checkout"
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shrink-0 bn"
            >
              চেকআউটে যান →
            </Link>
          </div>
        )}
      </div>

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

      {/* Branded Verification Gateway Modal (Screenshot 2 Style) */}
      <MfsPaymentModal
        isOpen={gatewayOpen}
        method={selectedMfs}
        amount={amountInput}
        onClose={() => setGatewayOpen(false)}
        onVerified={(rec) => setVerifiedRecord(rec)}
      />
    </div>
  );
}
