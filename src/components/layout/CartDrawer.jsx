import { Link } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ShoppingBag, Truck, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useStore } from '../../context/StoreContext';

export default function CartDrawer() {
  const { items, isDrawerOpen, closeDrawer, updateQuantity, removeItem, subtotal, totalItems } = useCart();
  const { settings } = useStore();

  const freeThreshold = settings.freeDeliveryMinOrder || 999;
  const remainingForFree = Math.max(0, freeThreshold - subtotal);
  const progressPercent = Math.min(100, Math.round((subtotal / freeThreshold) * 100));

  if (!isDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[1px] transition-opacity"
        onClick={closeDrawer}
      />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-md bg-white h-full z-10 flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-[#e90707]" />
            <h2 className="font-bold text-base text-gray-900 bn">
              আপনার কার্ট ({totalItems}টি পণ্য)
            </h2>
          </div>
          <button
            onClick={closeDrawer}
            className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500 transition"
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        {/* Free Delivery Progress */}
        {items.length > 0 && (
          <div className="px-5 py-3 bg-red-50/60 border-b border-red-100">
            <div className="flex items-center gap-2 text-xs font-medium text-gray-800 mb-1.5">
              <Truck size={15} className="text-[#e90707] shrink-0" />
              {remainingForFree === 0 ? (
                <span className="text-green-700 font-semibold bn">
                  অভিনন্দন! আপনি ফ্রি ডেলিভারি পেয়েছেন 🎉
                </span>
              ) : (
                <span className="bn">
                  ফ্রি ডেলিভারির জন্য আর মাত্র{' '}
                  <strong className="text-[#e90707]">৳{remainingForFree}</strong> টাকার পণ্য যোগ করুন!
                </span>
              )}
            </div>
            <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  remainingForFree === 0 ? 'bg-green-500' : 'bg-[#e90707]'
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-4 text-gray-400">
                <ShoppingBag size={36} />
              </div>
              <h3 className="font-semibold text-gray-800 mb-1 bn">আপনার কার্ট খালি!</h3>
              <p className="text-sm text-gray-500 mb-5 bn">
                পছন্দের পণ্য কার্টে যোগ করে অর্ডার করুন।
              </p>
              <Link
                to="/shop"
                onClick={closeDrawer}
                className="btn-primary text-sm"
              >
                শপিং শুরু করুন
              </Link>
            </div>
          ) : (
            items.map((item) => {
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
                  className="flex gap-3.5 pb-4 border-b border-gray-100 last:border-none"
                >
                  <Link
                    to={`/product/${item.slug}`}
                    onClick={closeDrawer}
                    className="w-20 h-20 rounded-xl overflow-hidden border border-gray-100 shrink-0 bg-gray-50"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/product/${item.slug}`}
                          onClick={closeDrawer}
                          className="text-sm font-semibold text-gray-900 hover:text-[#e90707] line-clamp-2"
                        >
                          {item.name}
                        </Link>
                        <button
                          onClick={() => removeItem(item.itemKey)}
                          className="text-gray-400 hover:text-red-600 p-1 shrink-0"
                          aria-label="Remove item"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                      {variantLabels && (
                        <p className="text-xs text-gray-500 mt-0.5">{variantLabels}</p>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="inline-flex items-center border border-gray-200 rounded-full bg-gray-50">
                        <button
                          onClick={() => updateQuantity(item.itemKey, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center text-gray-600 hover:text-[#e90707]"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.itemKey, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-gray-600 hover:text-[#e90707]"
                          aria-label="Increase quantity"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-[#e90707]">
                        ৳{item.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Actions */}
        {items.length > 0 && (
          <div className="p-5 border-t border-gray-200 bg-gray-50 space-y-3">
            <div className="flex items-center justify-between text-base font-bold text-gray-900">
              <span className="bn">মোট (সাবটোটাল):</span>
              <span className="text-[#e90707] text-lg">৳{subtotal}</span>
            </div>
            <p className="text-xs text-gray-500 bn">
              ডেলিভারি চার্জ চেকআউট পেজে যুক্ত হবে।
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                to="/my-cart"
                onClick={closeDrawer}
                className="btn-outline text-xs sm:text-sm py-2.5"
              >
                কার্ট দেখুন
              </Link>
              <Link
                to="/checkout"
                onClick={closeDrawer}
                className="btn-primary text-xs sm:text-sm py-2.5"
              >
                চেকআউট <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

