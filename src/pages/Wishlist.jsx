import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';

export default function Wishlist() {
  const { items, removeFromWishlist } = useWishlist();
  const { addItem } = useCart();
  const { products } = useStore();

  const handleMoveToCart = (wishlistItem) => {
    const fullProduct = products.find((p) => p.id === wishlistItem.id) || {
      ...wishlistItem,
      images: [wishlistItem.image],
    };
    addItem(fullProduct, 1, {}, true);
  };

  if (items.length === 0) {
    return (
      <div className="container py-20 text-center max-w-md mx-auto">
        <div className="w-24 h-24 rounded-full bg-red-50 text-[#e90707] flex items-center justify-center mx-auto mb-5">
          <Heart size={42} />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2 bn">পছন্দের তালিকা খালি!</h1>
        <p className="text-sm text-gray-500 mb-6 bn">
          যেকোনো পণ্যের হার্ট আইকনে ক্লিক করে এখানে সেভ করে রাখুন।
        </p>
        <Link to="/shop" className="btn-primary text-sm">
          পণ্য দেখুন
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-8 md:py-10">
      <div className="mb-6 pb-4 border-b border-gray-100">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 bn">
          পছন্দের তালিকা ({items.length}টি)
        </h1>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col"
          >
            <Link to={`/product/${item.slug}`} className="aspect-square bg-gray-50 block relative">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              <button
                onClick={(e) => {
                  e.preventDefault();
                  removeFromWishlist(item.id);
                }}
                className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white text-red-600 shadow flex items-center justify-center hover:bg-red-50"
                aria-label="Remove"
              >
                <Trash2 size={15} />
              </button>
            </Link>

            <div className="p-3.5 flex-1 flex flex-col justify-between gap-2">
              <div>
                <Link
                  to={`/product/${item.slug}`}
                  className="text-sm font-semibold text-gray-900 hover:text-[#e90707] line-clamp-2 bn"
                >
                  {item.name}
                </Link>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="font-bold text-[#e90707]">৳{item.price}</span>
                  {item.originalPrice > item.price && (
                    <span className="text-xs text-gray-400 line-through">
                      ৳{item.originalPrice}
                    </span>
                  )}
                </div>
              </div>

              <button
                onClick={() => handleMoveToCart(item)}
                className="w-full btn-primary py-2 text-xs"
              >
                <ShoppingCart size={14} />
                <span className="bn">কার্টে যোগ করুন</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

