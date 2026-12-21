import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Truck, ShieldCheck, CheckCircle2, Tag, Lock, Loader2, Copy, Check, ArrowLeft, ChevronDown, ChevronUp } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import OrderProcessingModal from '../components/order/OrderProcessingModal';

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
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(1);
  const [copiedMethod, setCopiedMethod] = useState('');
  const [summaryOpen, setSummaryOpen] = useState(false);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isProcessing) return;
    setError('');

    if (!formData.customerName.trim()) {
      setError('অনুগ্রহ করে আপনার পুরো নাম লিখুন।');
      return;
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 11) {
      setError('অনুগ্রহ করে সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন (যেমন: 01700000000)।');
      return;
    }
    if (!formData.address.trim()) {
      setError('অনুগ্রহ করে সম্পূর্ণ ডেলিভারি ঠিকানা লিখুন।');
      return;
    }

    // Start animated multi-stage processing
    setIsProcessing(true);
    setProcessingStep(1);

    // Stage 2: 450ms
    setTimeout(() => {
      setProcessingStep(2);
    }, 450);

    // Stage 3: 900ms
    setTimeout(() => {
      setProcessingStep(3);
    }, 900);

    // Finalize order & redirect with celebration trigger: 1350ms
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
        transactionId: formData.transactionId.trim(),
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

  return (
    <div className="container py-6 md:py-10 pb-28 lg:pb-10">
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

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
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
                  type="text"
                  required
                  value={formData.customerName}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                  placeholder="আপনার নাম লিখুন"
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:border-[#e90707] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5 bn">
                  মোবাইল নম্বর *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="01700000000"
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:border-[#e90707] outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5 bn">
                সম্পূর্ণ ডেলিভারি ঠিকানা *
              </label>
              <textarea
                rows={2}
                required
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="বাড়ি নম্বর, রোড, এলাকা, থানা এবং জেলা লিখুন..."
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:border-[#e90707] outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5 bn">
                  ইমেইল (ঐচ্ছিক)
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="demo@gmail.com"
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:border-[#e90707] outline-none"
                />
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
          <div className="p-5 sm:p-6 rounded-2xl border border-gray-200 bg-white space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-gray-900 bn flex items-center gap-2">
                <ShieldCheck size={19} className="text-[#e90707]" />
                পেমেন্ট মেথড
              </h2>
              <Link to="/payment" className="text-xs font-semibold text-[#e90707] hover:underline bn">
                পেমেন্ট গাইড দেখুন →
              </Link>
            </div>

            <div className="space-y-2.5">
              {settings.paymentMethods?.codEnabled !== false && (
                <label
                  className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition ${
                    formData.paymentMethod === 'cod'
                      ? 'border-[#e90707] bg-red-50/30'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                      className="accent-[#e90707]"
                    />
                    <div>
                      <p className="text-sm font-bold text-gray-900">ক্যাশ অন ডেলিভারি (COD)</p>
                      <p className="text-xs text-gray-600">পণ্য হাতে পেয়ে টাকা পরিশোধ করুন</p>
                    </div>
                  </div>
                  {formData.paymentMethod === 'cod' && (
                    <CheckCircle2 size={20} className="text-[#e90707]" />
                  )}
                </label>
              )}

              {[
                {
                  id: 'bkash',
                  enabled: settings.paymentMethods?.bkashEnabled,
                  name: 'বিকাশ (bKash) — Send Money',
                  number: settings.paymentMethods?.bkashNumber || '01772570807',
                  badgeClass: 'bg-pink-100 text-pink-700',
                },
                {
                  id: 'nagad',
                  enabled: settings.paymentMethods?.nagadEnabled,
                  name: 'নগদ (Nagad) — Send Money',
                  number: settings.paymentMethods?.nagadNumber || '01772570807',
                  badgeClass: 'bg-orange-100 text-orange-700',
                },
                {
                  id: 'rocket',
                  enabled: settings.paymentMethods?.rocketEnabled,
                  name: 'রকেট (Rocket) — Send Money',
                  number: settings.paymentMethods?.rocketNumber || '01772570807',
                  badgeClass: 'bg-purple-100 text-purple-700',
                },
              ]
                .filter((m) => m.enabled)
                .map((m) => {
                  const isSelected = formData.paymentMethod === m.id;
                  return (
                    <div
                      key={m.id}
                      className={`rounded-xl border-2 transition overflow-hidden ${
                        isSelected
                          ? 'border-[#e90707] bg-red-50/20'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <label className="flex items-center justify-between p-4 cursor-pointer">
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="paymentMethod"
                            checked={isSelected}
                            onChange={() => setFormData({ ...formData, paymentMethod: m.id })}
                            className="accent-[#e90707]"
                          />
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <p className="text-sm font-bold text-gray-900">{m.name}</p>
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${m.badgeClass}`}>
                                Send Money
                              </span>
                            </div>
                            <p className="text-xs text-gray-600 mt-0.5">
                              পার্সোনাল নম্বর: <span className="font-bold text-gray-900">{m.number}</span>
                            </p>
                          </div>
                        </div>
                        {isSelected && <CheckCircle2 size={20} className="text-[#e90707] shrink-0" />}
                      </label>

                      {isSelected && (
                        <div className="px-4 pb-4 pt-2 border-t border-red-100 bg-white/80 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-lg bg-amber-50 border border-amber-200">
                            <div className="text-xs text-gray-800 space-y-0.5 bn">
                              <p>
                                ১. উপরের নম্বরে <strong className="text-[#e90707]">৳{total.toLocaleString('en-US')}</strong>{' '}
                                <strong>Send Money</strong> করুন:
                              </p>
                              <p className="font-mono font-bold text-sm text-gray-900">{m.number}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                navigator.clipboard?.writeText(m.number);
                                setCopiedMethod(m.id);
                                setTimeout(() => setCopiedMethod(''), 2000);
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-amber-300 text-xs font-bold text-gray-800 hover:bg-amber-100 transition cursor-pointer"
                            >
                              {copiedMethod === m.id ? (
                                <>
                                  <Check size={14} className="text-green-600" /> কপি হয়েছে
                                </>
                              ) : (
                                <>
                                  <Copy size={14} /> নম্বর কপি করুন
                                </>
                              )}
                            </button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <div>
                              <label className="block text-[11px] font-semibold text-gray-600 mb-1 bn">
                                আপনার পেমেন্ট নম্বর (ঐচ্ছিক)
                              </label>
                              <input
                                type="tel"
                                placeholder="যে নম্বর থেকে টাকা পাঠিয়েছেন"
                                value={formData.paymentSenderNumber}
                                onChange={(e) =>
                                  setFormData({ ...formData, paymentSenderNumber: e.target.value })
                                }
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#e90707] outline-none bg-white"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-semibold text-gray-600 mb-1 bn">
                                Transaction ID / TrxID (ঐচ্ছিক)
                              </label>
                              <input
                                type="text"
                                placeholder="যেমন: 9G7H2K1L0P"
                                value={formData.transactionId}
                                onChange={(e) =>
                                  setFormData({ ...formData, transactionId: e.target.value })
                                }
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#e90707] outline-none bg-white"
                              />
                            </div>
                          </div>
                          <p className="text-[11px] text-gray-500 bn">
                            * চাইলে অর্ডার কনফার্ম করার পর হোয়াটসঅ্যাপে ({settings.phone || '01571250709'}) পেমেন্ট স্ক্রিনশট পাঠাতে পারবেন।
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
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
                <Lock size={17} />
                <span>অর্ডার কনফার্ম করুন</span>
              </>
            )}
          </button>
        </div>

        {/* Sticky Mobile Bottom Order Bar */}
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-gray-200 px-4 py-3 shadow-[0_-8px_24px_rgba(0,0,0,0.08)] flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] text-gray-500 font-semibold bn">সর্বমোট</p>
            <p className="text-lg font-extrabold text-[#e90707] leading-tight">
              ৳{total.toLocaleString('en-US')}
            </p>
          </div>
          <button
            type="submit"
            disabled={isProcessing}
            className={`flex-1 max-w-[230px] btn-primary py-3 text-sm font-bold shadow-md flex items-center justify-center gap-1.5 transition ${
              isProcessing ? 'opacity-80 cursor-wait' : ''
            }`}
          >
            {isProcessing ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>প্রসেস হচ্ছে...</span>
              </>
            ) : (
              <>
                <Lock size={15} />
                <span>অর্ডার কনফার্ম করুন</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Progressive Order Processing Modal Overlay */}
      {isProcessing && <OrderProcessingModal step={processingStep} />}
    </div>
  );
}

