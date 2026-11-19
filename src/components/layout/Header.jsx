import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Menu,
  X,
  Truck,
  ChevronRight,
  LogOut,
  LayoutDashboard,
  ShoppingCart,
  Sun,
  Moon,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { useTheme } from '../../context/ThemeContext';
import SearchOverlay from './SearchOverlay';
import BrandLogo from '../ui/BrandLogo';

export default function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOverlayOpen, setSearchOverlayOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  const searchRef = useRef(null);
  const accountRef = useRef(null);
  const navigate = useNavigate();

  const { totalItems: cartCount, openDrawer } = useCart();
  const { totalItems: wishlistCount } = useWishlist();
  const { user, isAuthenticated, isAdmin, signOut } = useAuth();
  const { products, categories, settings, customPages } = useStore();
  const { isDark, toggleTheme } = useTheme();
  const headerPages = (customPages || []).filter((p) => p.published && p.showInHeader);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setAccountMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const searchResults = trimmedQuery
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(trimmedQuery) ||
            p.nameEn.toLowerCase().includes(trimmedQuery) ||
            p.description.toLowerCase().includes(trimmedQuery)
        )
        .slice(0, 6)
    : [];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setShowDropdown(false);
    navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-white shadow-sm border-b border-gray-100">
        {/* Main Header Bar */}
        <div className="container py-3 flex items-center justify-between gap-3 md:gap-6">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden p-2 -ml-2 text-gray-700 hover:text-[#e90707] rounded-lg"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            {settings.logoMode === 'full-logo' ? (
              <BrandLogo
                variant="full"
                surface="auto"
                overrideSrc={settings.logoUrl}
                alt={settings.nameEn || 'Shokher-Bazar'}
                className={`${
                  settings.logoHeight === 'lg'
                    ? 'h-12 md:h-14'
                    : settings.logoHeight === 'sm'
                    ? 'h-9'
                    : 'h-11 md:h-12'
                } w-auto max-w-[200px] object-contain`}
              />
            ) : (
              <>
                <BrandLogo
                  variant="icon"
                  surface="auto"
                  overrideSrc={settings.logoUrl}
                  alt={settings.nameEn || 'Shokher-Bazar'}
                  className={`${
                    settings.logoHeight === 'lg'
                      ? 'h-11 md:h-13'
                      : settings.logoHeight === 'sm'
                      ? 'h-8'
                      : 'h-10 md:h-11'
                  } w-auto rounded-lg object-contain`}
                />
                <div className="leading-tight">
                  <span className="block text-base md:text-xl font-extrabold text-gray-900">
                    {settings.nameEn || 'Shokher-Bazar'}
                  </span>
                  <span className="block text-xs font-bold text-[#085b49] dark:text-emerald-400 -mt-0.5">
                    {settings.name || 'শখের বাজার'}
                  </span>
                </div>
              </>
            )}
          </Link>

          {/* Desktop Live Search */}
          <div ref={searchRef} className="hidden md:block flex-1 max-w-xl relative">
            <form onSubmit={handleSearchSubmit} className="relative flex items-center">
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setShowDropdown(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowDropdown(true);
                }}
                placeholder="পণ্য খুঁজুন... (যেমন: পাঞ্জাবি, জামদানি, স্মার্ট ওয়াচ)"
                className="w-full pl-4 pr-12 py-2.5 bg-gray-50 border border-gray-200 rounded-full text-sm focus:bg-white focus:border-[#e90707] focus:ring-2 focus:ring-red-100 transition outline-none"
              />
              <button
                type="submit"
                className="absolute right-1.5 bg-[#e90707] hover:bg-[#c50606] text-white p-2 rounded-full transition"
                aria-label="Search"
              >
                <Search size={16} />
              </button>
            </form>

            {/* Live Search Dropdown */}
            {showDropdown && trimmedQuery && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50">
                {searchResults.length > 0 ? (
                  <>
                    <div className="divide-y divide-gray-100 max-h-80 overflow-y-auto">
                      {searchResults.map((product) => (
                        <Link
                          key={product.id}
                          to={`/product/${product.slug}`}
                          onClick={() => setShowDropdown(false)}
                          className="flex items-center gap-3 p-3 hover:bg-red-50/40 transition"
                        >
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-12 h-12 rounded-lg object-cover border border-gray-100 shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">{product.name}</p>
                            <p className="text-xs text-gray-500 truncate">{product.nameEn}</p>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="text-sm font-bold text-[#e90707]">৳{product.price}</span>
                            {product.originalPrice > product.price && (
                              <span className="block text-[11px] text-gray-400 line-through">
                                ৳{product.originalPrice}
                              </span>
                            )}
                          </div>
                        </Link>
                      ))}
                    </div>
                    <Link
                      to={`/search?q=${encodeURIComponent(searchQuery.trim())}`}
                      onClick={() => setShowDropdown(false)}
                      className="block text-center py-2.5 bg-gray-50 text-xs font-semibold text-[#e90707] hover:bg-red-50 border-t border-gray-100"
                    >
                      সব ফলাফল দেখুন →
                    </Link>
                  </>
                ) : (
                  <div className="p-6 text-center text-sm text-gray-500">
                    &ldquo;{searchQuery}&rdquo; নামে কোনো পণ্য পাওয়া যায়নি
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Dark / Light Mode Toggle */}
            <button
              onClick={toggleTheme}
              aria-label={isDark ? 'লাইট মোড চালু করুন' : 'ডার্ক মোড চালু করুন'}
              title={isDark ? 'লাইট মোড চালু করুন' : 'ডার্ক মোড চালু করুন'}
              className="flex items-center gap-1.5 p-2 sm:px-3 sm:py-1.5 rounded-full border border-gray-200 bg-gray-50 hover:border-[#e90707] text-gray-700 hover:text-[#e90707] transition text-xs font-bold"
            >
              {isDark ? <Sun size={17} className="text-amber-400" /> : <Moon size={17} />}
              <span className="hidden xl:inline">{isDark ? 'লাইট' : 'ডার্ক'}</span>
            </button>

            {/* Mobile Search Icon */}
            <button
              onClick={() => setSearchOverlayOpen(true)}
              className="md:hidden p-2 text-gray-700 hover:text-[#e90707] rounded-full"
              aria-label="Search"
            >
              <Search size={22} />
            </button>

            {/* Track Order (Desktop) */}
            <Link
              to="/track-order"
              className="hidden lg:flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-gray-700 hover:text-[#e90707] hover:bg-red-50/60 rounded-full transition"
            >
              <Truck size={17} />
              <span className="bn">অর্ডার ট্র্যাক</span>
            </Link>

            {/* Wishlist (Desktop & Tablet) */}
            <Link
              to="/wishlist"
              className="hidden sm:flex relative p-2 text-gray-700 hover:text-[#e90707] hover:bg-red-50/60 rounded-full transition"
              aria-label="Wishlist"
            >
              <Heart size={21} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 bg-[#e90707] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Button */}
            <button
              onClick={openDrawer}
              className="relative flex items-center gap-1.5 p-2 sm:px-3 sm:py-2 text-gray-800 hover:text-[#e90707] hover:bg-red-50/60 rounded-full transition"
              aria-label="Open Cart"
            >
              <div className="relative">
                <ShoppingBag size={21} />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 bg-[#e90707] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden lg:inline text-xs font-semibold bn">কার্ট</span>
            </button>

            {/* Account / Sign In (Desktop) */}
            <div ref={accountRef} className="hidden md:block relative">
              {isAuthenticated ? (
                <>
                  <button
                    onClick={() => setAccountMenuOpen((o) => !o)}
                    className="flex items-center gap-2 pl-2 pr-3 py-1.5 bg-gray-100 hover:bg-red-50 rounded-full text-xs font-semibold text-gray-800 transition"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#e90707] text-white flex items-center justify-center text-[11px]">
                      {user?.name?.charAt(0) || 'U'}
                    </span>
                    <span className="max-w-[90px] truncate">{user?.name}</span>
                  </button>

                  {accountMenuOpen && (
                    <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-xl border border-gray-100 py-1.5 z-50">
                      <Link
                        to="/account"
                        onClick={() => setAccountMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        <User size={16} />
                        <span>আমার অ্যাকাউন্ট</span>
                      </Link>
                      <Link
                        to="/track-order"
                        onClick={() => setAccountMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        <Truck size={16} />
                        <span>অর্ডার ট্র্যাক করুন</span>
                      </Link>
                      {isAdmin && (
                        <Link
                          to="/admin"
                          onClick={() => setAccountMenuOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-sm text-[#e90707] font-semibold hover:bg-red-50"
                        >
                          <LayoutDashboard size={16} />
                          <span>অ্যাডমিন প্যানেল</span>
                        </Link>
                      )}
                      <hr className="my-1 border-gray-100" />
                      <button
                        onClick={() => {
                          signOut();
                          setAccountMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-red-600 hover:bg-red-50 text-left"
                      >
                        <LogOut size={16} />
                        <span>লগ আউট</span>
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to="/signin"
                  className="flex items-center gap-1.5 px-4 py-2 bg-[#1e2939] hover:bg-[#e90707] text-white rounded-full text-xs font-semibold transition"
                >
                  <User size={15} />
                  <span className="bn">লগ ইন</span>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Desktop Category Strip Bar */}
        <nav className="hidden md:block border-t border-gray-100 bg-gray-50/80">
          <div className="container flex items-center justify-between gap-4 py-2 text-[14px] font-semibold text-gray-800 overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-4 lg:gap-5 shrink-0">
              <Link
                to="/shop"
                className="bg-red-50 text-[#e90707] font-bold px-3.5 py-1 rounded-full hover:bg-[#e90707] hover:text-white transition flex items-center gap-1.5"
              >
                <ShoppingCart size={14} />
                <span>সব পণ্য</span>
              </Link>
              {categories.slice(0, 7).map((cat) => (
                <Link
                  key={cat.id}
                  to={`/category/${cat.slug}`}
                  className="hover:text-[#e90707] transition whitespace-nowrap"
                >
                  {cat.name}
                </Link>
              ))}
              <Link
                to="/collection/todays-deal"
                className="bg-amber-100/80 text-amber-900 font-bold px-3 py-1 rounded-full hover:bg-[#e90707] hover:text-white transition whitespace-nowrap"
              >
                আজকের ডিল 🔥
              </Link>
              {headerPages.map((pg) => (
                <Link
                  key={pg.id}
                  to={`/page/${pg.slug}`}
                  className="hover:text-[#e90707] transition whitespace-nowrap"
                >
                  {pg.title}
                </Link>
              ))}
            </div>

            <Link
              to="/admin"
              className="text-xs font-bold text-gray-600 hover:text-[#e90707] transition whitespace-nowrap flex items-center gap-1"
            >
              <LayoutDashboard size={13} />
              <span>Super Admin</span>
            </Link>
          </div>
        </nav>
      </header>

      {/* Mobile Slide-in Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] bg-white h-full z-10 flex flex-col shadow-2xl overflow-y-auto">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-[#e90707] text-white">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#fdf5e4] p-1 shadow-xs flex items-center justify-center shrink-0">
                  <BrandLogo
                    variant="icon"
                    surface="light"
                    overrideSrc={settings.logoUrl}
                    alt={settings.nameEn || 'Shokher-Bazar'}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h2 className="font-bold text-base">{settings.nameEn || 'Shokher-Bazar'}</h2>
                  <p className="text-xs text-red-100 bn">{settings.name || 'শখের বাজার'}</p>
                </div>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/20"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-4 space-y-5 flex-1">
              <div className="space-y-1">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg font-medium text-gray-800 hover:bg-red-50 hover:text-[#e90707]"
                >
                  হোম
                </Link>
                <Link
                  to="/shop"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg font-medium text-gray-800 hover:bg-red-50 hover:text-[#e90707]"
                >
                  সব পণ্য (Shop)
                </Link>
                <Link
                  to="/collection/todays-deal"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg font-medium text-[#e90707] hover:bg-red-50"
                >
                  আজকের ডিল 🔥
                </Link>
                <Link
                  to="/track-order"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg font-medium text-gray-800 hover:bg-red-50 hover:text-[#e90707]"
                >
                  অর্ডার ট্র্যাক করুন
                </Link>
              </div>

              <div>
                <h3 className="px-3 text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                  ক্যাটাগরি
                </h3>
                <div className="space-y-0.5">
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/category/${cat.slug}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-red-50 hover:text-[#e90707]"
                    >
                      <span>{cat.name}</span>
                      <ChevronRight size={15} className="text-gray-400" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 space-y-1">
                <Link
                  to="/about-us"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 text-sm text-gray-600 hover:text-[#e90707]"
                >
                  আমাদের সম্পর্কে
                </Link>
                <Link
                  to="/contact-us"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 text-sm text-gray-600 hover:text-[#e90707]"
                >
                  যোগাযোগ করুন
                </Link>
                <Link
                  to="/faqs"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 text-sm text-gray-600 hover:text-[#e90707]"
                >
                  সচরাচর জিজ্ঞাসা (FAQ)
                </Link>
                {headerPages.map((pg) => (
                  <Link
                    key={pg.id}
                    to={`/page/${pg.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 text-sm text-gray-600 hover:text-[#e90707]"
                  >
                    {pg.title}
                  </Link>
                ))}
                <Link
                  to="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 text-sm font-bold text-[#e90707]"
                >
                  সুপার অ্যাডমিন প্যানেল
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Full-screen Search Overlay */}
      <SearchOverlay
        isOpen={searchOverlayOpen}
        onClose={() => setSearchOverlayOpen(false)}
      />
    </>
  );
}

