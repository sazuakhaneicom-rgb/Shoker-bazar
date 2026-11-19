import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Copy,
  Check,
  FileText,
  Truck,
  ShoppingBag,
  X,
  Package,
  Clock,
  Sparkles,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import BrandLogo from '../ui/BrandLogo';

/**
 * High-impact Order Success Celebration Card Modal.
 * Appears immediately in front of the user after completing an order with
 * rich animations, order snapshot, timeline journey, and one-click actions.
 */
export default function OrderSuccessModal({ order, onClose, onViewInvoice }) {
  const [copied, setCopied] = useState(false);

  if (!order) return null;

  const handleCopy = () => {
    navigator.clipboard?.writeText(order.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const itemCount = order.items?.reduce((acc, it) => acc + (it.quantity || 1), 0) || order.items?.length || 1;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-md overflow-y-auto animate-fade-in">
      {/* Background Click to Dismiss */}
      <div className="fixed inset-0 -z-10" onClick={onClose} />

      {/* Main Celebration Card */}
      <div className="relative bg-white rounded-3xl max-w-xl w-full my-auto p-5 sm:p-8 text-center space-y-6 shadow-2xl border border-gray-100 overflow-hidden animate-pop-in">
        {/* Top Decorative Emerald-Gold Gradient Bar */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-emerald-500 via-[#ff6b00] to-[#e90707]" />

        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-800 flex items-center justify-center transition"
        >
          <X size={18} />
        </button>

        {/* Animated Celebration Icon with Radiant Rings */}
        <div className="pt-2">
          <div className="relative mx-auto w-20 h-20 sm:w-22 sm:h-22 rounded-full flex items-center justify-center">
            {/* Pulsing Ripple Waves */}
            <span className="absolute inset-0 rounded-full border-4 border-emerald-400/40 animate-ping" />
            <span className="absolute -inset-2 rounded-full border-2 border-emerald-300/30 animate-pulse" />

            {/* Glowing Center Badge */}
            <div className="relative w-full h-full rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-white flex items-center justify-center shadow-[0_12px_28px_-6px_rgba(16,185,129,0.65)]">
              <CheckCircle2 size={46} className="text-white drop-shadow-sm animate-bounce" />
            </div>
          </div>
        </div>

        {/* Headline & Subtitle */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold tracking-wide uppercase">
            <Sparkles size={14} className="text-emerald-600" />
            <span>অর্ডার সফলভাবে সম্পন্ন হয়েছে</span>
          </div>

          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight">
            ধন্যবাদ, {order.customerName}! 🎉
          </h2>

          <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto">
            আপনার অর্ডারটি সফলভাবে সিস্টেমে গৃহীত হয়েছে। খুব দ্রুত প্যাকেজিং সম্পন্ন করে আপনার ঠিকানায় পাঠানো হবে।
          </p>
        </div>

        {/* Order ID Pill with Copy Button */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-gray-50 border border-gray-200 text-xs sm:text-sm">
          <span className="text-gray-500">অর্ডার নম্বর:</span>
          <span className="font-extrabold text-[#e90707] font-mono select-all">
            #{order.id}
          </span>
          <button
            onClick={handleCopy}
            className="ml-1 p-1 rounded-lg hover:bg-gray-200 text-gray-600 hover:text-gray-900 transition flex items-center gap-1 text-[11px] font-bold"
            title="অর্ডার নম্বর কপি করুন"
          >
            {copied ? (
              <>
                <Check size={14} className="text-green-600" />
                <span className="text-green-600">কপি হয়েছে!</span>
              </>
            ) : (
              <>
                <Copy size={14} />
                <span>কপি</span>
              </>
            )}
          </button>
        </div>

        {/* Key Order Snapshot Grid */}
        <div className="grid grid-cols-2 gap-3 text-left">
          <div className="p-3.5 rounded-2xl bg-gray-50/80 border border-gray-100 space-y-1">
            <span className="text-[11px] font-semibold text-gray-500 flex items-center gap-1">
              <ShoppingBag size={12} className="text-gray-400" />
              <span>আইটেম ও মূল্য</span>
            </span>
            <p className="text-sm font-extrabold text-gray-900">
              {itemCount}টি পণ্য • <span className="text-[#e90707]">৳{order.total}</span>
            </p>
            <span className="inline-block text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
              ক্যাশ অন ডেলিভারি (COD)
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-gray-50/80 border border-gray-100 space-y-1">
            <span className="text-[11px] font-semibold text-gray-500 flex items-center gap-1">
              <Clock size={12} className="text-gray-400" />
              <span>ডেলিভারি সময়</span>
            </span>
            <p className="text-sm font-extrabold text-gray-900">
              {order.shippingArea === 'insideDhaka' ? '১–২ কার্যদিবস' : '২–৩ কার্যদিবস'}
            </p>
            <span className="inline-block text-[10px] font-medium text-gray-500 truncate max-w-full">
              {order.address || 'আপনার ঠিকানায়'}
            </span>
          </div>
        </div>

        {/* Visual 4-Step Journey Timeline ("অর্ডার কমপ্লিটের একটা সিস্টেম দেখাবে") */}
        <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 text-left space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-emerald-900">
            <span className="flex items-center gap-1.5">
              <Package size={14} className="text-emerald-600" />
              <span>অর্ডার প্রগ্রেস লাইভ ট্র্যাকিং</span>
            </span>
            <span className="text-[11px] text-emerald-700 font-semibold">ধাপ ১/৪ সম্পন্ন</span>
          </div>

          {/* Timeline Bar */}
          <div className="relative flex items-center justify-between">
            {/* Connected Line */}
            <div className="absolute top-1/2 left-4 right-4 h-1 bg-gray-200 -translate-y-1/2 z-0">
              <div className="h-full w-1/4 bg-emerald-500" />
            </div>

            {/* Step 1 */}
            <div className="relative z-10 flex flex-col items-center gap-1 text-center">
              <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold shadow-xs">
                <Check size={14} />
              </div>
              <span className="text-[10px] font-extrabold text-emerald-800">অর্ডার গৃহীত</span>
            </div>

            {/* Step 2 */}
            <div className="relative z-10 flex flex-col items-center gap-1 text-center">
              <div className="w-8 h-8 rounded-full bg-amber-400 text-white flex items-center justify-center text-xs font-bold shadow-xs animate-pulse">
                ২
              </div>
              <span className="text-[10px] font-semibold text-gray-700">প্যাকিং</span>
            </div>

            {/* Step 3 */}
            <div className="relative z-10 flex flex-col items-center gap-1 text-center">
              <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center text-xs font-bold">
                ৩
              </div>
              <span className="text-[10px] font-medium text-gray-400">কুরিয়ার</span>
            </div>

            {/* Step 4 */}
            <div className="relative z-10 flex flex-col items-center gap-1 text-center">
              <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center text-xs font-bold">
                ৪
              </div>
              <span className="text-[10px] font-medium text-gray-400">ডেলিভারি</span>
            </div>
          </div>
        </div>

        {/* Digital Cash Memo Notification */}
        <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/80 flex items-center justify-between gap-3 text-left">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
              <FileText size={18} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-gray-900 truncate">
                ডিজিটাল ক্যাশ মেমো প্রস্তুত হয়েছে
              </p>
              <p className="text-[11px] text-gray-600 truncate">
                ইমেইল ও এই পেজে মেমো প্রিন্ট বা PDF ডাউনলোড করা যাবে
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              onClose();
              if (onViewInvoice) onViewInvoice();
            }}
            className="text-xs font-bold text-[#e90707] hover:underline whitespace-nowrap shrink-0"
          >
            মেমো দেখুন ↓
          </button>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5 pt-1">
          {/* Primary View Memo CTA */}
          <button
            onClick={() => {
              onClose();
              if (onViewInvoice) onViewInvoice();
            }}
            className="w-full btn-primary py-3.5 text-sm sm:text-base font-bold shadow-lg flex items-center justify-center gap-2"
          >
            <FileText size={18} />
            <span>ডিজিটাল ক্যাশ মেমো দেখুন</span>
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <Link
              to={`/track-order?id=${order.id}`}
              onClick={onClose}
              className="py-2.5 px-3 rounded-xl border border-gray-300 hover:border-[#e90707] hover:text-[#e90707] bg-white text-xs sm:text-sm font-bold text-gray-700 flex items-center justify-center gap-1.5 transition"
            >
              <Truck size={15} />
              <span>অর্ডার ট্র্যাক করুন</span>
            </Link>

            <Link
              to="/shop"
              onClick={onClose}
              className="py-2.5 px-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs sm:text-sm font-bold text-gray-800 flex items-center justify-center gap-1.5 transition"
            >
              <ShoppingBag size={15} />
              <span>আরও শপিং করুন</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
