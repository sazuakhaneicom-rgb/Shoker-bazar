import { Loader2, CheckCircle2, ShieldCheck, FileText, PackageCheck } from 'lucide-react';
import BrandLogo from '../ui/BrandLogo';

/**
 * Animated Order Processing overlay displayed while placing order.
 * Provides clear visual feedback so the checkout never feels abrupt.
 */
export default function OrderProcessingModal({ step = 1 }) {
  const steps = [
    {
      id: 1,
      title: 'পণ্যের স্টক ও কার্ট তথ্য যাচাইকরণ',
      desc: 'আইটেম ও মূল্য নিশ্চিত করা হচ্ছে...',
      icon: PackageCheck,
    },
    {
      id: 2,
      title: 'ডিজিটাল ক্যাশ মেমো প্রস্তুতকরণ',
      desc: 'অফিসিয়াল ইনভয়েস ও মেমো জেনারেট হচ্ছে...',
      icon: FileText,
    },
    {
      id: 3,
      title: 'অর্ডার কনফার্মেশন সম্পন্ন হচ্ছে',
      desc: 'সিস্টেমে সফলভাবে সংরক্ষিত হচ্ছে...',
      icon: ShieldCheck,
    },
  ];

  const progressPercent = step === 1 ? 35 : step === 2 ? 75 : 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 text-center space-y-6 shadow-2xl border border-gray-100 animate-pop-in">
        {/* Brand Icon with Pulsing Halo */}
        <div className="relative mx-auto w-16 h-16 rounded-2xl bg-[#fdf5e4] p-2 flex items-center justify-center shadow-sm">
          <BrandLogo variant="icon" surface="light" className="w-full h-full object-contain" />
          <span className="absolute -inset-1 rounded-2xl border-2 border-emerald-400/50 animate-ping" />
        </div>

        {/* Title */}
        <div className="space-y-1.5">
          <h3 className="text-xl font-extrabold text-gray-900 flex items-center justify-center gap-2">
            <Loader2 size={20} className="animate-spin text-[#e90707]" />
            <span>অর্ডার প্রক্রিয়াধীন রয়েছে...</span>
          </h3>
          <p className="text-xs text-gray-500">
            অনুগ্রহ করে একটু অপেক্ষা করুন, আপনার অর্ডারটি কনফার্ম হচ্ছে।
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#e90707] via-[#ff6b00] to-[#10b981] rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Step List */}
        <div className="space-y-3 text-left pt-1">
          {steps.map((s) => {
            const isDone = step > s.id;
            const isCurrent = step === s.id;
            const Icon = s.icon;

            return (
              <div
                key={s.id}
                className={`p-3 rounded-xl flex items-center gap-3 border transition-all duration-300 ${
                  isCurrent
                    ? 'bg-red-50/60 border-red-200 shadow-xs'
                    : isDone
                    ? 'bg-emerald-50/50 border-emerald-200'
                    : 'bg-gray-50/50 border-gray-100 opacity-60'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                    isDone
                      ? 'bg-emerald-500 text-white'
                      : isCurrent
                      ? 'bg-[#e90707] text-white animate-pulse'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {isDone ? <CheckCircle2 size={18} /> : <Icon size={18} />}
                </div>

                <div className="min-w-0 flex-1">
                  <p
                    className={`text-xs font-bold truncate ${
                      isCurrent
                        ? 'text-[#e90707]'
                        : isDone
                        ? 'text-emerald-800'
                        : 'text-gray-700'
                    }`}
                  >
                    {s.title}
                  </p>
                  <p className="text-[11px] text-gray-500 truncate">{s.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-[11px] text-gray-400">
          🔒 নিরাপদ এনক্রিপ্টেড চেকআউট • পেজটি রিফ্রেশ করবেন না
        </p>
      </div>
    </div>
  );
}
