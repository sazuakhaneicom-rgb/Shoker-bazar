import { useState } from 'react';
import { ChevronLeft, X, Copy, Check, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import BrandLogo from '../ui/BrandLogo';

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
      <div className="w-full max-w-[440px] bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden my-auto">
        {/* Top Bar (< and X) */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-gray-50">
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="পিছনে যান"
            className="w-8 h-8 rounded-full border border-gray-300 bg-white flex items-center justify-center text-gray-600 hover:text-gray-900 cursor-pointer"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
            {method.name} Payment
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
          {/* Centered Brand Logo */}
          <div className="flex justify-center">
            <img
              src={method.logo}
              alt={method.name}
              className="h-14 w-auto object-contain"
            />
          </div>

          {/* Merchant + Amount Split Box */}
          <div className="grid grid-cols-12 gap-2.5">
            <div className="col-span-7 flex items-center gap-2.5 p-3 rounded-xl border border-gray-200 bg-white">
              <div className="w-9 h-9 rounded-full border border-gray-200 bg-gray-50 p-1 flex items-center justify-center shrink-0">
                <BrandLogo
                  variant="icon"
                  surface="light"
                  overrideSrc={settings.logoUrl}
                  alt={settings.nameEn || 'Shokher-Bazar'}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-xs sm:text-sm font-bold text-gray-800 truncate">
                {settings.nameEn || 'Shokher-Bazar'}
              </span>
            </div>

            <div className="col-span-5 flex items-center justify-center p-3 rounded-xl border border-gray-200 bg-white">
              <span className="text-sm sm:text-base font-extrabold text-gray-700">
                {numericAmount.toLocaleString('en-US')} BDT
              </span>
            </div>
          </div>

          {verified ? (
            <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
              <CheckCircle2 size={38} className="text-emerald-600 mx-auto" />
              <h3 className="text-base font-extrabold text-gray-900 bn">
                পেমেন্ট তথ্য সাবমিট হয়েছে!
              </h3>
              <p className="text-xs text-gray-700 bn">
                {method.nameBn} ({numericAmount} BDT) — TrxID:{' '}
                <strong className="font-mono">{trxId.trim().toUpperCase()}</strong>
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold cursor-pointer bn"
              >
                সম্পন্ন হয়েছে
              </button>
            </div>
          ) : (
            <form onSubmit={handleVerify} noValidate className="space-y-4">
              {/* Step-by-step Instructions Card */}
              <div className="rounded-xl border border-gray-200 bg-gray-50/70 divide-y divide-gray-200 text-xs sm:text-[13px] text-gray-800 bn">
                <div className="px-3.5 py-2.5 flex items-start gap-2">
                  <span className="text-indigo-700 font-bold">•</span>
                  <span>আপনার <strong>{method.name}</strong> মোবাইল অ্যাপে যান।</span>
                </div>

                <div className="px-3.5 py-2.5 flex items-start gap-2">
                  <span className="text-indigo-700 font-bold">•</span>
                  <span><strong>Send Money</strong> -এ ক্লিক করুন।</span>
                </div>

                <div className="px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-indigo-700 font-bold">•</span>
                    <span>
                      প্রাপক নম্বর হিসেবে এই নম্বরটি লিখুন:{' '}
                      <strong className="font-mono text-gray-900">{method.number}</strong>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('number', method.number)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-bold text-white cursor-pointer transition"
                    style={{ backgroundColor: method.primaryColor }}
                  >
                    {copiedField === 'number' ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copiedField === 'number' ? 'কপি হয়েছে' : 'কপি করুন'}</span>
                  </button>
                </div>

                <div className="px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-indigo-700 font-bold">•</span>
                    <span>
                      টাকার পরিমাণ:{' '}
                      <strong className="text-gray-900">{numericAmount} BDT</strong>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('amount', numericAmount)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-bold text-white cursor-pointer transition"
                    style={{ backgroundColor: method.primaryColor }}
                  >
                    {copiedField === 'amount' ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copiedField === 'amount' ? 'কপি হয়েছে' : 'কপি করুন'}</span>
                  </button>
                </div>

                <div className="px-3.5 py-2.5 flex items-start gap-2">
                  <span className="text-indigo-700 font-bold">•</span>
                  <span>নিশ্চিত করতে এখন আপনার <strong>{method.name}</strong> পিন লিখুন।</span>
                </div>

                <div className="px-3.5 py-2.5 flex items-start gap-2">
                  <span className="text-indigo-700 font-bold">•</span>
                  <span>
                    এখন নিচের বক্সে আপনার <strong>Transaction ID</strong> দিন এবং নিচের{' '}
                    <strong>Verify</strong> বাটনে ক্লিক করুন।
                  </span>
                </div>

                <div className="p-3.5 bg-white rounded-b-xl space-y-1.5">
                  <label className="block text-xs font-bold text-gray-800">
                    Transaction ID
                  </label>
                  <input
                    type="text"
                    required
                    value={trxId}
                    onChange={(e) => setTrxId(e.target.value)}
                    placeholder="ট্রানজেকশন আইডি লিখুন"
                    className="w-full px-3.5 py-2.5 border-2 border-blue-300 focus:border-blue-500 rounded-lg text-sm outline-none bg-white"
                  />
                  {error && (
                    <p className="text-xs font-semibold text-red-600 bn">{error}</p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl text-white text-sm font-extrabold uppercase tracking-wider shadow-md hover:opacity-95 transition cursor-pointer"
                style={{ backgroundColor: method.primaryColor }}
              >
                VERIFY
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
