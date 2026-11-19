import { useState, useEffect } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Truck,
  ShoppingBag,
  Phone,
  Mail,
  Copy,
  Check,
  FileText,
  Sparkles,
  PackageCheck,
  Package,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import DigitalInvoice from '../components/order/DigitalInvoice';
import Confetti from '../components/ui/Confetti';
import OrderSuccessModal from '../components/order/OrderSuccessModal';
import { playOrderSuccessSound } from '../utils/soundEffects';

export default function OrderConfirmation() {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { getOrderById, settings } = useStore();

  const orderIdFromUrl = searchParams.get('orderId');
  const order = getOrderById(orderIdFromUrl) || location.state?.order;

  const isCelebrationRequested =
    searchParams.get('celebrate') === 'true' || location.state?.celebrate;

  const [showSuccessModal, setShowSuccessModal] = useState(Boolean(isCelebrationRequested));
  const [showConfetti, setShowConfetti] = useState(Boolean(isCelebrationRequested));
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isCelebrationRequested && order) {
      playOrderSuccessSound();
      setShowSuccessModal(true);
      setShowConfetti(true);

      const timer = setTimeout(() => {
        setShowConfetti(false);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [isCelebrationRequested, order]);

  const handleCopy = () => {
    if (!order?.id) return;
    navigator.clipboard?.writeText(order.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleScrollToInvoice = () => {
    setShowSuccessModal(false);
    setTimeout(() => {
      const el = document.getElementById('digital-invoice-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 120);
  };

  const triggerReCelebration = () => {
    setShowConfetti(true);
    setShowSuccessModal(true);
    playOrderSuccessSound();
    setTimeout(() => setShowConfetti(false), 4000);
  };

  if (!order) {
    return (
      <div className="container py-20 text-center space-y-4">
        <CheckCircle2 size={56} className="mx-auto text-green-500" />
        <h1 className="text-2xl font-bold text-gray-900">আপনার অর্ডার সফল হয়েছে!</h1>
        <p className="text-sm text-gray-500">
          আপনার অর্ডারের তথ্য সিস্টেমে সংরক্ষিত হয়েছে।
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Link to="/track-order" className="btn-outline text-sm">
            অর্ডার ট্র্যাক করুন
          </Link>
          <Link to="/shop" className="btn-primary text-sm">
            আরও শপিং করুন
          </Link>
        </div>
      </div>
    );
  }

  const itemCount =
    order.items?.reduce((acc, it) => acc + (it.quantity || 1), 0) || order.items?.length || 1;

  return (
    <div className="container py-8 md:py-12 max-w-4xl mx-auto space-y-6">
      {/* Canvas Celebration Confetti */}
      <Confetti trigger={showConfetti} />

      {/* Front-and-Center Celebration Modal Card */}
      {showSuccessModal && (
        <OrderSuccessModal
          order={order}
          onClose={() => setShowSuccessModal(false)}
          onViewInvoice={handleScrollToInvoice}
        />
      )}

      {/* On-Page Celebration Card with Rich Feedback */}
      <div className="relative bg-white rounded-3xl border border-gray-200 shadow-sm p-6 sm:p-8 text-center space-y-5 print:hidden overflow-hidden animate-pop-in">
        {/* Top Emerald-Gold Accent Strip */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 via-[#ff6b00] to-[#e90707]" />

        {/* Animated Celebration Icon Badge */}
        <div className="relative mx-auto w-18 h-18 sm:w-20 sm:h-20 rounded-full flex items-center justify-center">
          <span className="pulse-success-ring absolute inset-0 rounded-full border-4 border-emerald-400" />
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-sm">
            <CheckCircle2 size={40} className="animate-bounce" />
          </div>
        </div>

        {/* Headlines */}
        <div className="space-y-1.5 max-w-lg mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold uppercase tracking-wide">
            <Sparkles size={13} className="text-emerald-600" />
            <span>অর্ডার গৃহীত হয়েছে • ডিজিটাল মেমো প্রস্তুত</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
            ধন্যবাদ, {order.customerName}! আপনার অর্ডারটি সফলভাবে সম্পন্ন হয়েছে
          </h1>

          <p className="text-xs sm:text-sm text-gray-600">
            আমরা দ্রুততম সময়ে প্যাকেজিং সম্পন্ন করে আপনার ঠিকানায় পাঠিয়ে দিচ্ছি।
          </p>
        </div>

        {/* Order Info Strip with Copy Action */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm">
            <span className="text-gray-500">অর্ডার নম্বর:</span>
            <strong className="text-[#e90707] font-mono select-all text-sm sm:text-base">
              #{order.id}
            </strong>
            <button
              onClick={handleCopy}
              className="p-1 rounded-md hover:bg-gray-200 text-gray-600 hover:text-gray-900 transition flex items-center gap-1 text-[11px] font-bold"
              title="কপি করুন"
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

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm">
            <span className="text-gray-500">মোট:</span>
            <strong className="text-gray-900 font-extrabold">৳{order.total}</strong>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
              ক্যাশ অন ডেলিভারি
            </span>
          </div>
        </div>

        {/* 4-Step Order Tracking System Preview */}
        <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 max-w-xl mx-auto text-left space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-emerald-900">
            <span className="flex items-center gap-1.5">
              <PackageCheck size={15} className="text-emerald-600" />
              <span>অর্ডার স্ট্যাটাস জার্নি</span>
            </span>
            <span className="text-[11px] text-emerald-700 font-semibold">ধাপ ১/৪ সম্পন্ন</span>
          </div>

          {/* Connected timeline */}
          <div className="relative flex items-center justify-between">
            <div className="absolute top-1/2 left-3 right-3 h-1 bg-gray-200 -translate-y-1/2 z-0">
              <div className="h-full w-1/4 bg-emerald-500" />
            </div>

            <div className="relative z-10 flex flex-col items-center gap-1 text-center">
              <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold shadow-xs">
                <Check size={13} />
              </div>
              <span className="text-[10px] font-bold text-emerald-800">অর্ডার প্লেসড</span>
            </div>

            <div className="relative z-10 flex flex-col items-center gap-1 text-center">
              <div className="w-7 h-7 rounded-full bg-amber-400 text-white flex items-center justify-center text-xs font-bold shadow-xs animate-pulse">
                ২
              </div>
              <span className="text-[10px] font-semibold text-gray-700">প্যাকিং</span>
            </div>

            <div className="relative z-10 flex flex-col items-center gap-1 text-center">
              <div className="w-7 h-7 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center text-xs font-bold">
                ৩
              </div>
              <span className="text-[10px] font-medium text-gray-400">কুরিয়ার</span>
            </div>

            <div className="relative z-10 flex flex-col items-center gap-1 text-center">
              <div className="w-7 h-7 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center text-xs font-bold">
                ৪
              </div>
              <span className="text-[10px] font-medium text-gray-400">ডেলিভারি</span>
            </div>
          </div>
        </div>

        {/* Email & Memo Notice */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-50 border border-blue-200 text-blue-800 text-xs sm:text-sm font-semibold max-w-xl mx-auto">
          <Mail size={16} className="shrink-0" />
          <span>
            আপনার ইমেইল (<strong>{order.email || 'demo@gmail.com'}</strong>) ঠিকানায় ডিজিটাল মেমোর অনুলিপি পাঠানো হয়েছে।
          </span>
        </div>

        {/* Action Button Row */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleScrollToInvoice}
            className="btn-primary text-sm py-2.5 px-5 shadow-sm flex items-center gap-1.5"
          >
            <FileText size={16} />
            <span>ডিজিটাল মেমো দেখুন ↓</span>
          </button>

          <button
            type="button"
            onClick={triggerReCelebration}
            className="py-2.5 px-4 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs sm:text-sm font-bold flex items-center gap-1.5 transition"
          >
            <Sparkles size={15} className="text-amber-600" />
            <span>🎉 সেলিব্রেশন কার্ড দেখুন</span>
          </button>

          <Link
            to={`/track-order?id=${order.id}`}
            className="btn-outline text-sm py-2.5 px-5 flex items-center gap-1.5"
          >
            <Truck size={16} />
            <span>অর্ডার ট্র্যাক করুন</span>
          </Link>

          <Link
            to="/shop"
            className="py-2.5 px-4 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs sm:text-sm font-bold text-gray-800 flex items-center gap-1.5 transition"
          >
            <ShoppingBag size={16} />
            <span>আরও শপিং করুন</span>
          </Link>
        </div>
      </div>

      {/* Built-in Executive Digital Invoice / Cash Memo */}
      <DigitalInvoice order={order} />

      <p className="text-xs text-center text-gray-500 flex items-center justify-center gap-1.5 print:hidden">
        <Phone size={14} className="text-[#e90707]" />
        যেকোনো প্রয়োজনে কল করুন: <strong>{settings.phone}</strong>
      </p>
    </div>
  );
}
