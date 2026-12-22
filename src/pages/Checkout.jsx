import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Truck, ShieldCheck, CheckCircle2, Tag, Lock, Unlock, Loader2, ArrowLeft, ChevronDown, ChevronUp, CreditCard, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import OrderProcessingModal from '../components/order/OrderProcessingModal';
import MfsPaymentModal from '../components/payment/MfsPaymentModal';
import { getMfsMethods } from '../utils/paymentMethods';

export default function Checkout() {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const { settings, placeOrder, validateCouponCode } = useStore();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    customerName: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
    address: '',
    notes: '',
    shippingArea: 'insideDhaka',
    paymentMethod: 'cod',
    paymentSenderNumber: '',
    transactionId: '',
  });

  const [couponInput, setCouponInput] = useState('');
  const [couponState, setCouponState] = useState(null);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(1);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [showOptionalFields, setShowOptionalFields] = useState(false);
  const [mfsModalOpen, setMfsModalOpen] = useState(false);

  const mfsMethods = getMfsMethods(settings.paymentMethods).filter((m) => m.enabled);
  const activeMfs = mfsMethods.find((m) => m.id === formData.paymentMethod) || null;

  if (items.length === 0) {
    return (
      <div className="container py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-gray-900">চেকআউট করার মতো কোনো পণ্য নেই!</h1>
        <p className="text-sm text-gray-500">প্রথমে আপনার পছন্দের পণ্য কার্টে যোগ করুন।</p>
        <Link to="/shop" className="btn-primary text-sm">
          শপিংয়ে ফিরে যান
        </Link>
      </div>
    );
  }

  const freeThreshold = settings.freeDeliveryMinOrder || 999;
  const qualifiesForFreeShipping = subtotal >= freeThreshold;
  const baseShipping =
    formData.shippingArea === 'insideDhaka'
      ? settings.deliveryCharge.insideDhaka
      : settings.deliveryCharge.outsideDhaka;
  const shippingCharge = qualifiesForFreeShipping ? 0 : baseShipping;

  const discount = couponState?.valid ? couponState.discount : 0;
  const total = Math.max(0, subtotal - discount + shippingCharge);

  const handleApplyCoupon = () => {
    if (!couponInput.trim()) return;
    const res = validateCouponCode(couponInput.trim(), subtotal);
    setCouponState({ ...res, code: couponInput.trim().toUpperCase() });
  };

  const isDeliveryReady = Boolean(
    formData.customerName.trim() &&
      formData.phone.trim().length >= 11 &&
      formData.address.trim()
  );

  const finalizeOrder = (trxIdOverride = '') => {
    if (isProcessing) return;
    setIsProcessing(true);
    setProcessingStep(1);

    setTimeout(() => setProcessingStep(2), 450);
    setTimeout(() => setProcessingStep(3), 900);

    setTimeout(() => {
      const createdOrder = placeOrder({
        customerName: formData.customerName.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim() || 'demo@gmail.com',
        address: formData.address.trim(),
        notes: formData.notes.trim(),
        shippingArea: formData.shippingArea,
        shippingCharge,
        paymentMethod: formData.paymentMethod || 'cod',
        paymentSenderNumber: formData.paymentSenderNumber.trim(),
        transactionId: (trxIdOverride || formData.transactionId).trim(),
        items,
        subtotal,
        discount,
        couponCode: couponState?.valid ? couponState.code : null,
        total,
      });

      clearCart();
      navigate(`/order-confirmation?orderId=${createdOrder.id}&celebrate=true`, {
        state: { order: createdOrder, celebrate: true },
      });
    }, 1350);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isProcessing) return;
    setError('');

    const nextErrors = {};
    if (!formData.customerName.trim()) {
      nextErrors.customerName = 'অনুগ্রহ করে আপনার পুরো নাম লিখুন।';
    }
    const cleanPhone = formData.phone.replace(/\s+/g, '');
    if (!cleanPhone || cleanPhone.length < 11) {
      nextErrors.phone = 'সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন (যেমন: 01700000000)।';
    }
    if (!formData.address.trim()) {
      nextErrors.address = 'অনুগ্রহ করে সম্পূর্ণ ডেলিভারি ঠিকানা লিখুন।';
    }
    const cleanEmail = formData.email.trim();
    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      nextErrors.email = 'সঠিক ইমেইল ঠিকানা লিখুন (যেমন: name@gmail.com) অথবা খালি রাখুন।';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setError('লাল চিহ্নিত ঘরগুলো সঠিকভাবে বাংলা বা ইংরেজিতে পূরণ করুন।');
      const firstKey = Object.keys(nextErrors)[0];
      const el = document.getElementById(`checkout-${firstKey}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el?.focus();
      return;
    }

    setFieldErrors({});

    if (activeMfs && !formData.transactionId.trim()) {
      setMfsModalOpen(true);
      return;
    }

    finalizeOrder();
  };

  return (
    <div className="container py-6 md:py-10 pb-40 lg:pb-10">
      {/* Minimal Distraction-Free Checkout Header */}
      <div className="mb-6 pb-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            to="/my-cart"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-[#e90707] mb-1.5 bn"
          >
            <ArrowLeft size={14} /> কার্টে ফিরে যান
          </Link>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 bn">চেকআউট</h1>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold bn">
              <Lock size={11} /> নিরাপদ
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 mt-1 bn">
            নিচের তথ্যগুলো পূরণ করে আপনার অর্ডার কনফার্ম করুন
          </p>
        </div>
      </div>

      {/* Mobile Collapsible Order Summary */}
      <div className="lg:hidden mb-5 rounded-2xl border border-gray-200 bg-gray-50 overflow-hidden">
        <button
          type="button"
          onClick={() => setSummaryOpen(!summaryOpen)}
          className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            {items[0]?.image && (
              <img
                src={items[0].image}
                alt={items[0].name}
                className="w-10 h-10 rounded-lg object-cover border border-gray-200 shrink-0"
              />
            )}
            <div className="min-w-0">
              <p className="text-xs font-bold text-gray-900 bn flex items-center gap-1">
                অর্ডার সামারি ({items.length}টি আইটেম)
                {summaryOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </p>
              <p className="text-[11px] text-gray-500 bn">
                {summaryOpen ? 'বন্ধ করতে ট্যাপ করুন' : 'বিস্তারিত দেখতে ট্যাপ করুন'}
              </p>
            </div>
          </div>
          <span className="text-base font-extrabold text-[#e90707] shrink-0">
            ৳{total.toLocaleString('en-US')}
          </span>
        </button>

        {summaryOpen && (
          <div className="px-4 pb-4 pt-2 border-t border-gray-200 space-y-3 bg-white">
            {items.map((item) => (
              <div key={item.itemKey} className="flex items-center justify-between gap-2 text-xs">
                <span className="text-gray-700 truncate bn">
                  {item.name} × {item.quantity}
                </span>
                <span className="font-bold text-gray-900 shrink-0">
                  ৳{(item.price * item.quantity).toLocaleString('en-US')}
                </span>
              </div>
            ))}
            <div className="pt-2 border-t border-gray-100 space-y-1 text-xs text-gray-600">
              <div className="flex justify-between">
                <span>সাবটোটাল:</span>
                <span className="font-semibold text-gray-900">৳{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>ডেলিভারি চার্জ:</span>
                <span className="font-semibold text-gray-900">
                  {shippingCharge === 0 ? 'ফ্রি!' : `৳${shippingCharge}`}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>কুপন ছাড়:</span>
                  <span className="font-semibold">-৳{discount}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Delivery Details */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-5 sm:p-6 rounded-2xl border border-gray-200 bg-white space-y-4">
            <h2 className="text-lg font-bold text-gray-900 bn pb-2 border-b border-gray-100">
              ডেলিভারির তথ্য
            </h2>

            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium bn">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5 bn">
                  পুরো নাম *
                </label>
                <input
                  id="checkout-customerName"
                  type="text"
                  value={formData.customerName}
                  onChange={(e) => {
                    setFormData({ ...formData, customerName: e.target.value });
                    if (fieldErrors.customerName) setFieldErrors({ ...fieldErrors, customerName: '' });
                  }}
                  placeholder="আপনার নাম লিখুন"
                  className={`w-full px-3.5 py-2.5 border rounded-xl text-sm outline-none ${
                    fieldErrors.customerName
                      ? 'border-red-500 bg-red-50/40'
                      : 'border-gray-300 focus:border-[#e90707]'
                  }`}
                />
                {fieldErrors.customerName && (
                  <p className="mt-1 text-xs font-semibold text-red-600 bn">{fieldErrors.customerName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5 bn">
                  মোবাইল নম্বর *
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => {
                    setFormData({ ...formData, phone: e.target.value });
                    if (fieldErrors.phone) setFieldErrors({ ...fieldErrors, phone: '' });
                  }}
                  placeholder="01700000000"
                  className={`w-full px-3.5 py-2.5 border rounded-xl text-sm outline-none ${
                    fieldErrors.phone
                      ? 'border-red-500 bg-red-50/40'
                      : 'border-gray-300 focus:border-[#e90707]'
                  }`}
                />
                {fieldErrors.phone && (
                  <p className="mt-1 text-xs font-semibold text-red-600 bn">{fieldErrors.phone}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5 bn">
                সম্পূর্ণ ডেলিভারি ঠিকানা *
              </label>
              <textarea
                id="checkout-address"
                rows={2}
                value={formData.address}
                onChange={(e) => {
                  setFormData({ ...formData, address: e.target.value });
                  if (fieldErrors.address) setFieldErrors({ ...fieldErrors, address: '' });
                }}
                placeholder="বাড়ি নম্বর, রোড, এলাকা, থানা এবং জেলা লিখুন..."
                className={`w-full px-3.5 py-2.5 border rounded-xl text-sm outline-none ${
                  fieldErrors.address
                    ? 'border-red-500 bg-red-50/40'
                    : 'border-gray-300 focus:border-[#e90707]'
                }`}
              />
              {fieldErrors.address && (
                <p className="mt-1 text-xs font-semibold text-red-600 bn">{fieldErrors.address}</p>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowOptionalFields(!showOptionalFields)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-[#e90707] transition cursor-pointer bn"
            >
              {showOptionalFields ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              <span>
                {showOptionalFields ? 'ইমেইল / নোট লুকান' : '+ ইমেইল বা বিশেষ নোট যোগ করুন (ঐচ্ছিক)'}
              </span>
            </button>

            {(showOptionalFields || fieldErrors.email) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5 bn">
                    ইমেইল (ঐচ্ছিক)
                  </label>
                  <input
                    id="checkout-email"
                    type="text"
                    inputMode="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (fieldErrors.email) setFieldErrors({ ...fieldErrors, email: '' });
                    }}
                    placeholder="name@gmail.com"
                    className={`w-full px-3.5 py-2.5 border rounded-xl text-sm outline-none ${
                      fieldErrors.email
                        ? 'border-red-500 bg-red-50/40'
                        : 'border-gray-300 focus:border-[#e90707]'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 text-xs font-semibold text-red-600 bn">{fieldErrors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5 bn">
                    বিশেষ নোট (ঐচ্ছিক)
                  </label>
                  <input
                    type="text"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="যেমন: বিকাল ৫টার পর ডেলিভারি করবেন"
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:border-[#e90707] outline-none"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Shipping Area */}
          <div className="p-5 sm:p-6 rounded-2xl border border-gray-200 bg-white space-y-3">
            <h2 className="text-lg font-bold text-gray-900 bn flex items-center gap-2">
              <Truck size={19} className="text-[#e90707]" />
              ডেলিভারি এলাকা নির্বাচন করুন
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label
                className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition ${
                  formData.shippingArea === 'insideDhaka'
                    ? 'border-[#e90707] bg-red-50/40'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="shippingArea"
                    checked={formData.shippingArea === 'insideDhaka'}
                    onChange={() => setFormData({ ...formData, shippingArea: 'insideDhaka' })}
                    className="accent-[#e90707]"
                  />
                  <div>
                    <p className="text-sm font-semibold text-gray-900 bn">ঢাকার ভিতরে</p>
                    <p className="text-xs text-gray-500 bn">১-২ কার্যদিবস</p>
                  </div>
                </div>
                <span className="font-bold text-sm text-[#e90707]">
                  {qualifiesForFreeShipping ? 'ফ্রি' : `৳${settings.deliveryCharge.insideDhaka}`}
                </span>
              </label>

              <label
                className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition ${
                  formData.shippingArea === 'outsideDhaka'
                    ? 'border-[#e90707] bg-red-50/40'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="shippingArea"
                    checked={formData.shippingArea === 'outsideDhaka'}
                    onChange={() => setFormData({ ...formData, shippingArea: 'outsideDhaka' })}
                    className="accent-[#e90707]"
                  />
                  <div>
                    <p className="text-sm font-semibold text-gray-900 bn">ঢাকার বাইরে</p>
                    <p className="text-xs text-gray-500 bn">৩-৫ কার্যদিবস</p>
                  </div>
                </div>
                <span className="font-bold text-sm text-[#e90707]">
                  {qualifiesForFreeShipping ? 'ফ্রি' : `৳${settings.deliveryCharge.outsideDhaka}`}
                </span>
              </label>
            </div>
          </div>

          {/* Payment Method */}
          <div className="p-5 sm:p-6 rounded-2xl border border-gray-200 bg-white space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-gray-900 bn flex items-center gap-2">
                <ShieldCheck size={19} className="text-[#e90707]" />
                পেমেন্ট মেথড বেছে নিন
              </h2>
              <Link to="/payment" className="text-xs font-semibold text-[#e90707] hover:underline bn">
                পেমেন্ট পেজ দেখুন →
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              {mfsMethods.map((m) => {
                const isSelected = formData.paymentMethod === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, paymentMethod: m.id })}
                    className={`relative p-3 sm:p-3.5 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition cursor-pointer bg-white ${
                      isSelected
                        ? `${m.borderClass} shadow-sm ring-4 ${m.ringClass}`
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {isSelected && (
                      <span
                        className="absolute -top-2 -right-2 w-5 h-5 rounded-full text-white flex items-center justify-center shadow"
                        style={{ backgroundColor: m.badgeBg }}
                      >
                        <Check size={12} strokeWidth={3} />
                      </span>
                    )}
                    <div className="w-11 h-11 rounded-xl bg-gray-50 border border-gray-100 p-1.5 flex items-center justify-center">
                      <img src={m.logo} alt={m.name} className="w-full h-full object-contain" />
                    </div>
                    <div className="text-center">
                      <p className="text-xs font-extrabold text-gray-900">{m.name}</p>
                      <p className="text-[10px] text-gray-500 bn">{m.nameBn}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {settings.paymentMethods?.codEnabled !== false && (
              <button
                type="button"
                onClick={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                className={`relative w-full p-3.5 rounded-2xl border-2 flex items-center justify-between gap-3 transition cursor-pointer bg-white ${
                  formData.paymentMethod === 'cod'
                    ? 'border-emerald-600 shadow-sm ring-4 ring-emerald-500/15'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                    <CreditCard size={20} />
                  </div>
                  <div className="text-left">
                    <p className="text-xs sm:text-sm font-extrabold text-gray-900 bn">
                      ক্যাশ অন ডেলিভারি (COD)
                    </p>
                    <p className="text-[11px] text-gray-500 bn">পণ্য হাতে পেয়ে টাকা পরিশোধ করুন</p>
                  </div>
                </div>
                {formData.paymentMethod === 'cod' && (
                  <span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow shrink-0">
                    <Check size={14} strokeWidth={3} />
                  </span>
                )}
              </button>
            )}

            {activeMfs && formData.transactionId && (
              <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-bold bn">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                  ভেরিফাইড Transaction ID: <span className="font-mono">{formData.transactionId}</span>
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5 bg-gray-50 p-5 sm:p-6 rounded-2xl border border-gray-200 space-y-5 sticky top-28">
          <h2 className="text-lg font-bold text-gray-900 pb-3 border-b border-gray-200 bn">
            আপনার অর্ডার ({items.length}টি আইটেম)
          </h2>

          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {items.map((item) => {
              const variantLabels =
                item.variantText ||
                (item.selectedVariants
                  ? Object.entries(item.selectedVariants)
                      .map(([k, v]) => `${k}: ${v}`)
                      .join(', ')
                  : '');

              return (
                <div key={item.itemKey} className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 rounded-lg object-cover border border-gray-200 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate bn">{item.name}</p>
                    {variantLabels && (
                      <p className="text-[11px] text-gray-500 truncate">{variantLabels}</p>
                    )}
                    <p className="text-xs text-gray-500">
                      পরিমাণ: {item.quantity} × ৳{item.price}
                    </p>
                  </div>
                  <span className="text-sm font-bold text-gray-900 shrink-0">
                    ৳{item.price * item.quantity}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Coupon */}
          <div className="pt-3 border-t border-gray-200 space-y-2">
            <label className="text-xs font-medium text-gray-700 flex items-center gap-1 bn">
              <Tag size={13} className="text-[#e90707]" />
              কুপন কোড (WELCOME10)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="কুপন লিখুন"
                className="flex-1 min-w-0 px-3 py-2 border border-gray-300 rounded-xl text-sm bg-white focus:border-[#e90707] outline-none"
              />
              <button
                type="button"
                onClick={handleApplyCoupon}
                className="px-4 py-2 bg-[#1e2939] hover:bg-[#e90707] text-white text-xs font-semibold rounded-xl transition"
              >
                প্রয়োগ
              </button>
            </div>
            {couponState && (
              <p className={`text-xs font-medium ${couponState.valid ? 'text-green-600' : 'text-red-600'}`}>
                {couponState.message}
              </p>
            )}
          </div>

          {/* Totals */}
          <div className="space-y-2.5 text-sm border-t border-gray-200 pt-4">
            <div className="flex justify-between text-gray-600">
              <span className="bn">সাবটোটাল:</span>
              <span className="font-semibold text-gray-900">৳{subtotal}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span className="bn">ডেলিভারি চার্জ:</span>
              <span className="font-semibold text-gray-900">
                {shippingCharge === 0 ? (
                  <span className="text-green-600">ফ্রি!</span>
                ) : (
                  `৳${shippingCharge}`
                )}
              </span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-green-600">
                <span className="bn">কুপন ছাড়:</span>
                <span className="font-semibold">-৳{discount}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-extrabold text-gray-900 pt-3 border-t border-gray-200">
              <span>সর্বমোট:</span>
              <span className="text-[#e90707] text-2xl font-extrabold">৳{total}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={isProcessing}
            className={`w-full btn-primary py-3.5 text-base font-bold shadow-md flex items-center justify-center gap-2 transition ${
              isProcessing ? 'opacity-80 cursor-wait' : ''
            }`}
          >
            {isProcessing ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span>অর্ডার প্রসেস হচ্ছে...</span>
              </>
            ) : (
              <>
                {isDeliveryReady ? <Unlock size={17} /> : <Lock size={17} />}
                <span>অর্ডার কনফার্ম করুন</span>
              </>
            )}
          </button>
        </div>

        {/* Sticky Mobile Bottom Order Bar (Compact Centered Total + Bold Full-Width CTA) */}
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-gray-200 px-3 pt-2 pb-2.5 shadow-[0_-8px_24px_rgba(0,0,0,0.1)] space-y-1.5">
          <div className="flex items-center justify-center gap-1.5">
            <span className="text-xs font-semibold text-gray-600 bn">সর্বমোট:</span>
            <span className="text-lg font-extrabold text-[#e90707] leading-none">
              ৳{total.toLocaleString('en-US')}
            </span>
          </div>
          <button
            type="submit"
            disabled={isProcessing}
            className={`w-full btn-primary !rounded-2xl py-3.5 px-4 text-lg font-extrabold shadow-md flex items-center justify-center gap-2 transition ${
              isProcessing ? 'opacity-80 cursor-wait' : ''
            }`}
          >
            {isProcessing ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                <span>প্রসেস হচ্ছে...</span>
              </>
            ) : (
              <>
                {isDeliveryReady ? <Unlock size={20} /> : <Lock size={20} />}
                <span>অর্ডার কনফার্ম করুন</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Progressive Order Processing Modal Overlay */}
      {isProcessing && <OrderProcessingModal step={processingStep} />}

      {/* Branded MFS Payment Verification Gateway */}
      <MfsPaymentModal
        isOpen={mfsModalOpen}
        method={activeMfs}
        amount={total}
        onClose={() => setMfsModalOpen(false)}
        onVerified={(rec) => {
          setFormData((prev) => ({
            ...prev,
            transactionId: rec.transactionId,
          }));
          setMfsModalOpen(false);
          finalizeOrder(rec.transactionId);
        }}
      />
    </div>
  );
}

