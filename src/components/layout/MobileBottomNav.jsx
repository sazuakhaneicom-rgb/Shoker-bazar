import { Link, useLocation } from 'react-router-dom';
import { Home, Store, ShoppingBag, Heart, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';

export default function MobileBottomNav() {
  const { pathname } = useLocation();
  const { totalItems: cartCount, openDrawer } = useCart();
  const { totalItems: wishlistCount } = useWishlist();
  const { isAuthenticated } = useAuth();

  const isActive = (path) => pathname === path;

  if (pathname === '/checkout') return null;

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-gray-200 shadow-[0_-2px_10px_rgba(0,0,0,0.06)]">
      <div className="grid grid-cols-5 h-16">
        <Link
          to="/"
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
            isActive('/') ? 'text-[#e90707]' : 'text-gray-600'
          }`}
        >
          <Home size={20} />
          <span className="bn">হোম</span>
        </Link>

        <Link
          to="/shop"
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
            isActive('/shop') ? 'text-[#e90707]' : 'text-gray-600'
          }`}
        >
          <Store size={20} />
          <span className="bn">শপ</span>
        </Link>

        <button
          onClick={openDrawer}
          className="relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-gray-600"
        >
          <div className="relative">
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[16px] h-[16px] px-1 bg-[#e90707] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
          <span className="bn">কার্ট</span>
        </button>

        <Link
          to="/wishlist"
          className={`relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
            isActive('/wishlist') ? 'text-[#e90707]' : 'text-gray-600'
          }`}
        >
          <div className="relative">
            <Heart size={20} />
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[16px] h-[16px] px-1 bg-[#e90707] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </div>
          <span className="bn">পছন্দ</span>
        </Link>

        <Link
          to={isAuthenticated ? '/account' : '/signin'}
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
            isActive('/account') || isActive('/signin') ? 'text-[#e90707]' : 'text-gray-600'
          }`}
        >
          <User size={20} />
          <span className="bn">অ্যাকাউন্ট</span>
        </Link>
      </div>
    </nav>
  );
}

