import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingCart, ShieldCheck, Truck, Zap } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import StarRating from '../ui/StarRating';

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const wishlisted = isInWishlist(product.id);

  const getDefaultVariants = () => {
    const selected = {};
    if (product.variants && product.variants.length > 0) {
      product.variants.forEach((v) => {
        if (v.options?.length > 0) {
          selected[v.type] = v.options[0].value;
        }
      });
    }
    return selected;
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1, getDefaultVariants(), true);
  };

  const handleOrderNow = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1, getDefaultVariants(), false);
    navigate('/checkout');
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div className="group relative bg-white rounded-xl md:rounded-2xl border border-gray-200/90 hover:border-[#e90707]/60 shadow-xs hover:shadow-[0_18px_38px_-12px_rgba(233,7,7,0.32)] hover:-translate-y-2 transition-all duration-300 ease-out flex flex-col overflow-hidden">
      {/* Image Container with Full-Brightness Zoom + Diagonal Gloss Shimmer */}
      <Link
        to={`/product/${product.slug}`}
        className="relative aspect-square bg-gray-50 overflow-hidden block"
      >
        <img
          src={product.images?.[0]}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
        />

        {/* Sleek Diagonal Light Sweep on Hover (No opacity washout) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent group-hover:translate-x-[320%] transition-transform duration-700 ease-out"
        />

        {/* Discount Badge */}
        {product.discount > 0 && (
          <span className="absolute top-2.5 left-2.5 bg-[#e90707] group-hover:bg-gradient-to-r group-hover:from-[#e90707] group-hover:to-[#ff6b00] text-white text-xs font-extrabold px-2.5 py-0.5 rounded-full shadow-sm transition-all duration-300 group-hover:scale-105">
            -{product.discount}% ছাড়
          </span>
        )}

        {/* Wishlist Heart */}
        <button
          onClick={handleWishlist}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-all duration-300 group-hover:scale-110 ${
            wishlisted
              ? 'bg-[#e90707] text-white'
              : 'bg-white text-gray-600 hover:bg-[#e90707] hover:text-white'
          }`}
        >
          <Heart size={15} className={wishlisted ? 'fill-white' : ''} />
        </button>

        {/* Sold Count Pill */}
        {product.soldCount > 0 && (
          <span className="absolute bottom-2 left-2 bg-white text-gray-800 group-hover:bg-[#e90707] group-hover:text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-xs border border-gray-100 group-hover:border-[#e90707] transition-colors duration-300">
            {product.soldCount}+ বিক্রি
          </span>
        )}
      </Link>

      {/* Content */}
      <div className="p-2.5 md:p-3.5 flex-1 flex flex-col justify-between gap-2.5 transition-colors duration-300 group-hover:bg-red-50/35 dark:group-hover:bg-red-950/25">
        <div>
          <Link to={`/product/${product.slug}`}>
            <h3 className="text-[14px] md:text-base font-bold text-gray-900 group-hover:text-[#e90707] transition-colors duration-300 line-clamp-2 min-h-[2.7em] leading-snug">
              {product.name}
            </h3>
          </Link>

          <div className="mt-1">
            <StarRating rating={product.rating} reviewCount={product.reviewCount} size={13} />
          </div>

          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-lg md:text-[22px] font-extrabold text-[#e90707] group-hover:scale-105 origin-left transition-transform duration-300 leading-none">
              ৳{product.price}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs md:text-sm font-medium text-gray-500 line-through">
                ৳{product.originalPrice}
              </span>
            )}
          </div>
        </div>

        {/* Action Row: Dynamic Crimson-to-Orange CTA + Interactive Cart Circle */}
        <div className="space-y-2 pt-1">
          <div className="flex items-center gap-1.5 md:gap-2">
            <button
              onClick={handleOrderNow}
              className="flex-1 h-9 md:h-10 rounded-full bg-[#e90707] group-hover:bg-gradient-to-r group-hover:from-[#e90707] group-hover:to-[#ff5e00] text-white border border-transparent text-[13px] md:text-[15px] font-bold flex items-center justify-center gap-1.5 transition-all duration-300 px-2 shadow-xs group-hover:shadow-md"
            >
              <Zap size={14} className="shrink-0 group-hover:scale-110 transition-transform" />
              <span className="whitespace-nowrap">অর্ডার করুন</span>
            </button>
            <button
              onClick={handleAddToCart}
              aria-label="কার্টে যোগ করুন"
              title="কার্টে যোগ করুন"
              className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#e90707] hover:bg-[#1e2939] text-white flex items-center justify-center shrink-0 transition-all duration-300 group-hover:rotate-[-8deg] hover:scale-110 shadow-xs"
            >
              <ShoppingCart size={16} />
            </button>
          </div>

          {/* Trust Footer */}
          <div className="flex items-center justify-between gap-1 text-[11px] md:text-xs font-semibold text-gray-700 pt-1.5 border-t border-dashed border-gray-200">
            <span className="flex items-center gap-1 text-emerald-700 shrink-0">
              <ShieldCheck size={12} className="shrink-0" />
              <span>১০০% অরিজিনাল</span>
            </span>
            <span className="flex items-center gap-1 text-gray-700 shrink-0">
              <Truck size={12} className="text-[#e90707] shrink-0" />
              <span className="sm:hidden">COD</span>
              <span className="hidden sm:inline">ক্যাশ অন ডেলিভারি</span>
            </span>
          </div>
        </div>
      </div>

      {/* Animated Bottom Accent Gradient Bar */}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#e90707] via-[#ff5e00] to-[#f59e0b] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out"
      />
    </div>
  );
}
