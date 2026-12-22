import { useState } from 'react';
import { ChevronLeft, X, Copy, Check, CheckCircle2, Send } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function MfsPaymentModal({
  isOpen,
  method,
  amount,
  onClose,
  onVerified,
}) {
  const { settings } = useStore();
  const [trxId, setTrxId] = useState('');
  const [error, setError] = useState('');
  const [copiedField, setCopiedField] = useState('');
  const [verified, setVerified] = useState(false);

  if (!isOpen || !method) return null;

  const numericAmount = Number(amount) || 0;

  const handleCopy = (field, text) => {
    navigator.clipboard?.writeText(String(text));
    setCopiedField(field);
    setTimeout(() => setCopiedField(''), 2000);
  };

  const handleVerify = (e) => {
    e.preventDefault();
    const cleaned = trxId.trim().toUpperCase();
    if (cleaned.length < 6) {
      setError('সঠিক Transaction ID লিখুন (কমপক্ষে ৬ অক্ষর)।');
      return;
    }
    setError('');
    setVerified(true);
    onVerified?.({
      methodId: method.id,
      methodName: method.name,
      amount: numericAmount,
      transactionId: cleaned,
    });
  };

  const resetAndClose = () => {
    setVerified(false);
    setError('');
    onClose?.();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[9990] bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
    >
      <div className="w-full max-w-[430px] bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden my-auto">
        {/* Top Navigation Bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-gray-50/70">
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="পিছনে যান"
            className="w-8 h-8 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:text-gray-900 cursor-pointer"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="text-xs font-bold text-gray-500 bn">
            {settings.name || 'শখের বাজার'} • নিরাপদ পেমেন্ট
          </span>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="বন্ধ করুন"
            className="w-8 h-8 rounded-full hover:bg-gray-200 flex items-center justify-center text-gray-600 hover:text-gray-900 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          {/* Highlighted Brand Header: Logo + Method Name + Send Money + পেমেন্ট করুন */}
          <div
            className="flex items-center justify-between gap-3 p-4 rounded-2xl border"
            style={{
              borderColor: `${method.primaryColor}30`,
              backgroundColor: `${method.primaryColor}08`,
            }}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-13 h-13 rounded-2xl bg-white border border-gray-200 p-2 flex items-center justify-center shrink-0 shadow-xs">
                <img
                  src={method.logo}
                  alt={method.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0 space-y-1">
                <h2 className="text-lg sm:text-xl font-extrabold text-gray-900 leading-tight bn">
                  {method.nameBn} {method.actionLabelBn || 'সেন্ড মানি করুন'}
                </h2>
                <span
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold text-white"
                  style={{ backgroundColor: method.primaryColor }}
                >
                  <Send size={10} /> {method.modeBadge || 'Send Money'}
                </span>
              </div>
            </div>

            <div className="text-right shrink-0">
              <p className="text-[11px] font-semibold text-gray-500 bn">মোট বিল</p>
              <p
                className="text-xl sm:text-2xl font-extrabold leading-tight"
                style={{ color: method.primaryColor }}
              >
                ৳{numericAmount.toLocaleString('en-US')}
              </p>
            </div>
          </div>

          {verified ? (
            <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
              <CheckCircle2 size={42} className="text-emerald-600 mx-auto" />
              <h3 className="text-lg font-extrabold text-gray-900 bn">
                পেমেন্ট তথ্য সাবমিট হয়েছে!
              </h3>
              <p className="text-sm text-gray-700 bn">
                {method.nameBn} (৳{numericAmount}) — TrxID:{' '}
                <strong className="font-mono">{trxId.trim().toUpperCase()}</strong>
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold cursor-pointer bn"
              >
                সম্পন্ন হয়েছে
              </button>
            </div>
          ) : (
            <form onSubmit={handleVerify} noValidate className="space-y-4">
              {/* Step 1: Recipient Number */}
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-4 space-y-2">
                <p className="text-xs sm:text-sm font-bold text-gray-700 bn">
                  ১. এই {method.nameBn} নম্বরে{' '}
                  <span style={{ color: method.primaryColor }}>
                    {method.actionLabelEn || 'Send Money'}
                  </span>{' '}
                  করুন:
                </p>
                <div className="flex items-center justify-between gap-2 bg-white border border-gray-200 rounded-xl px-3.5 py-2.5">
                  <span className="text-lg sm:text-xl font-mono font-extrabold text-gray-900 tracking-wide">
                    {method.number}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy('number', method.number)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold text-white cursor-pointer transition shrink-0 bn"
                    style={{ backgroundColor: method.primaryColor }}
                  >
                    {copiedField === 'number' ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedField === 'number' ? 'কপি হয়েছে' : 'কপি করুন'}</span>
                  </button>
                </div>
              </div>

              {/* Step 2: Amount */}
              <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-4 space-y-2">
                <p className="text-xs sm:text-sm font-bold text-gray-700 bn">
                  ২. টাকার পরিমাণ লিখুন ও পিন দিয়ে পাঠান:
                </p>
                <div className="flex items-center justify-between gap-2 bg-white border border-gray-200 rounded-xl px-3.5 py-2.5">
                  <span className="text-lg sm:text-xl font-extrabold text-gray-900">
                    {numericAmount.toLocaleString('en-US')} টাকা
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy('amount', numericAmount)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold text-white cursor-pointer transition shrink-0 bn"
                    style={{ backgroundColor: method.primaryColor }}
                  >
                    {copiedField === 'amount' ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedField === 'amount' ? 'কপি হয়েছে' : 'কপি করুন'}</span>
                  </button>
                </div>
              </div>

              {/* Step 3: Transaction ID */}
              <div className="rounded-2xl border border-gray-200 bg-white p-4 space-y-2">
                <label className="block text-xs sm:text-sm font-bold text-gray-800 bn">
                  ৩. টাকা পাঠানোর পর Transaction ID দিন:
                </label>
                <input
                  type="text"
                  value={trxId}
                  onChange={(e) => {
                    setTrxId(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="যেমন: 9G7H2K1L0P"
                  className={`w-full px-4 py-3 border-2 rounded-xl text-base font-mono outline-none bg-white transition ${
                    error
                      ? 'border-red-500 bg-red-50/30'
                      : 'border-gray-300 focus:border-gray-900'
                  }`}
                />
                {error && (
                  <p className="text-xs font-semibold text-red-600 bn">{error}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl text-white text-base font-extrabold shadow-md hover:opacity-95 transition cursor-pointer bn"
                style={{ backgroundColor: method.primaryColor }}
              >
                পেমেন্ট কনফার্ম করুন (Verify)
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
