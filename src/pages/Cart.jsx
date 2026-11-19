import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';

export default function Cart() {
  const { items, updateQuantity, removeItem, subtotal, clearCart } = useCart();
  const { validateCouponCode } = useStore();
  const [couponCode, setCouponCode] = useState('');
  const [couponResult, setCouponResult] = useState(null);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    const res = validateCouponCode(couponCode.trim(), subtotal);
    setCouponResult({ ...res, code: couponCode.trim().toUpperCase() });
  };

  const discount = couponResult?.valid ? couponResult.discount : 0;
  const total = Math.max(0, subtotal - discount);

  if (items.length === 0) {
    return (
      <div className="container py-20 text-center max-w-md mx-auto">
        <div className="w-24 h-24 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center mx-auto mb-5">
          <ShoppingBag size={42} />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2 bn">আপনার কার্ট খালি!</h1>
        <p className="text-sm text-gray-500 mb-6 bn">
          এখনো কোনো পণ্য কার্টে যোগ করা হয়নি। শপিং শুরু করতে নিচের বাটনে ক্লিক করুন।
        </p>
        <Link to="/shop" className="btn-primary text-sm">
          শপিং করুন
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-8 md:py-10">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 bn">
          আপনার শপিং কার্ট
        </h1>
        <button
          onClick={clearCart}
          className="text-xs sm:text-sm text-red-600 hover:underline font-medium"
        >
          সব মুছে ফেলুন
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Cart Items */}
        <div className="lg:col-span-8 space-y-4">
          {items.map((item) => {
            const variantLabels =
              item.variantText ||
              (item.selectedVariants
                ? Object.entries(item.selectedVariants)
                    .map(([k, v]) => `${k}: ${v}`)
                    .join(', ')
                : '');

            return (
              <div
                key={item.itemKey}
                className="flex gap-4 p-4 rounded-2xl border border-gray-100 bg-white shadow-sm"
              >
                <Link
                  to={`/product/${item.slug}`}
                  className="w-24 h-24 rounded-xl overflow-hidden border border-gray-100 shrink-0 bg-gray-50"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link
                        to={`/product/${item.slug}`}
                        className="font-semibold text-gray-900 hover:text-[#e90707] text-sm sm:text-base bn"
                      >
                        {item.name}
                      </Link>
                      {variantLabels && (
                        <p className="text-xs text-gray-500 mt-0.5">{variantLabels}</p>
                      )}
                      <p className="text-sm font-bold text-[#e90707] mt-1">
                        ৳{item.price} <span className="text-xs font-normal text-gray-400">প্রতি পিস</span>
                      </p>
                    </div>

                    <button
                      onClick={() => removeItem(item.itemKey)}
                      className="text-gray-400 hover:text-red-600 p-1.5"
                      aria-label="Remove"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-gray-200 rounded-full bg-gray-50">
                      <button
                        onClick={() => updateQuantity(item.itemKey, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center text-gray-700 hover:text-[#e90707]"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.itemKey, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-gray-700 hover:text-[#e90707]"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <span className="text-base sm:text-lg font-bold text-gray-900">
                      ৳{item.price * item.quantity}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary Card */}
        <div className="lg:col-span-4 bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-5 sticky top-28">
          <h2 className="text-lg font-bold text-gray-900 pb-3 border-b border-gray-200 bn">
            অর্ডার সামারি
          </h2>

          {/* Coupon Input */}
          <form onSubmit={handleApplyCoupon} className="space-y-2">
            <label className="text-xs font-medium text-gray-700 flex items-center gap-1 bn">
              <Tag size={13} className="text-[#e90707]" />
              কুপন কোড (টেস্ট: WELCOME10, SAVE50)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="কুপন কোড লিখুন"
                className="flex-1 min-w-0 px-3 py-2 border border-gray-300 rounded-xl text-sm bg-white focus:border-[#e90707] outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#1e2939] hover:bg-[#e90707] text-white text-xs font-semibold rounded-xl transition"
              >
                প্রয়োগ
              </button>
            </div>
            {couponResult && (
              <p
                className={`text-xs font-medium ${
                  couponResult.valid ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {couponResult.message}
              </p>
            )}
          </form>

          <div className="space-y-2.5 text-sm border-t border-gray-200 pt-4">
            <div className="flex justify-between text-gray-600">
              <span className="bn">সাবটোটাল:</span>
              <span className="font-semibold text-gray-900">৳{subtotal}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-green-600">
                <span className="bn">কুপন ছাড়:</span>
                <span className="font-semibold">-৳{discount}</span>
              </div>
            )}
            <div className="flex justify-between text-gray-500 text-xs">
              <span className="bn">ডেলিভারি চার্জ:</span>
              <span className="bn">চেকআউটে নির্ধারিত হবে</span>
            </div>
            <div className="flex justify-between text-base font-bold text-gray-900 pt-2 border-t border-gray-200">
              <span className="bn">আনুমানিক মোট:</span>
              <span className="text-[#e90707] text-xl">৳{total}</span>
            </div>
          </div>

          <Link to="/checkout" className="w-full btn-primary py-3 text-sm sm:text-base">
            <span className="bn">চেকআউটে যান</span>
            <ArrowRight size={17} />
          </Link>

          <Link
            to="/shop"
            className="block text-center text-xs font-semibold text-gray-600 hover:text-[#e90707]"
          >
            আরও শপিং করুন
          </Link>
        </div>
      </div>
    </div>
  );
}

