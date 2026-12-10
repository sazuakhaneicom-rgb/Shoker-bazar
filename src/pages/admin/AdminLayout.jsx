import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Grid,
  Image as ImageIcon,
  Tag,
  FileText,
  HelpCircle,
  MessageSquare,
  Users,
  Settings,
  Store,
  Menu,
  X,
  ShieldCheck,
  Sparkles,
  Sun,
  Moon,
  Lock,
  Eye,
  EyeOff,
  LogOut,
  CreditCard,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import BrandLogo from '../../components/ui/BrandLogo';

export default function AdminLayout() {
  const { pathname } = useLocation();
  const { orders, messages, settings } = useStore();
  const { isDark, toggleTheme } = useTheme();
  const { isAdmin, signInAdmin, signOut, loading: authLoading } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    const res = await signInAdmin(loginEmail, loginPassword);
    if (!res.success) {
      setLoginError(res.error || 'ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।');
    }
  };

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl border border-gray-200 shadow-lg p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-red-50 text-[#e90707] flex items-center justify-center mx-auto">
              <Lock size={24} />
            </div>
            <h1 className="text-xl font-extrabold text-gray-900 bn">সুপার অ্যাডমিন লগইন</h1>
            <p className="text-xs text-gray-500 bn">
              অ্যাডমিন প্যানেলে প্রবেশ করতে অনুমোদিত ইমেইল ও পাসওয়ার্ড দিন
            </p>
          </div>

          {loginError && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold bn text-center">
              {loginError}
            </div>
          )}

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5 bn">ইমেইল</label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:border-[#e90707] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5 bn">পাসওয়ার্ড</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 pr-10 border border-gray-300 rounded-xl text-sm focus:border-[#e90707] outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-2.5 rounded-xl bg-[#e90707] hover:bg-red-700 text-white text-sm font-bold transition cursor-pointer disabled:opacity-60 bn"
            >
              {authLoading ? 'যাচাই করা হচ্ছে...' : 'লগইন করুন'}
            </button>
          </form>

          <div className="text-center pt-2 border-t border-gray-100">
            <Link to="/" className="text-xs font-semibold text-gray-500 hover:text-[#e90707] bn">
              ← স্টোরে ফিরে যান
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const pendingOrdersCount = orders.filter((o) => o.status === 'pending').length;
  const unreadMessagesCount = messages.filter((m) => !m.read).length;

  const navGroups = [
    {
      heading: 'ওভারভিউ',
      items: [{ to: '/admin', label: 'ড্যাশবোর্ড', icon: LayoutDashboard, exact: true }],
    },
    {
      heading: 'ই-কমার্স ম্যানেজমেন্ট',
      items: [
        { to: '/admin/orders', label: 'অর্ডারসমূহ', icon: ShoppingBag, badge: pendingOrdersCount },
        { to: '/admin/products', label: 'পণ্য ম্যানেজার', icon: Package },
        { to: '/admin/categories', label: 'ক্যাটাগরি', icon: Grid },
        { to: '/admin/coupons', label: 'কুপন ও অফার', icon: Tag },
      ],
    },
    {
      heading: 'কনটেন্ট ও CMS',
      items: [
        { to: '/admin/logo', label: 'লোগো ও ব্র্যান্ডিং', icon: Sparkles },
        { to: '/admin/banners', label: 'ব্যানার ও পোস্টার', icon: ImageIcon },
        { to: '/admin/pages', label: 'পেজ ও নীতিমালা CMS', icon: FileText },
        { to: '/admin/payment', label: 'পেমেন্ট পেজ', icon: CreditCard },
        { to: '/admin/faqs', label: 'FAQ ম্যানেজার', icon: HelpCircle },
      ],
    },
    {
      heading: 'গ্রাহক ও সেটিংস',
      items: [
        { to: '/admin/inbox', label: 'মেসেজ ও রিভিউ', icon: MessageSquare, badge: unreadMessagesCount },
        { to: '/admin/customers', label: 'গ্রাহক তালিকা', icon: Users },
        { to: '/admin/settings', label: 'স্টোর সেটিংস', icon: Settings },
      ],
    },
  ];

  const isActive = (item) =>
    item.exact ? pathname === item.to : pathname.startsWith(item.to);

  const renderNav = (onLinkClick) => (
    <nav className="flex-1 p-3.5 space-y-5 overflow-y-auto">
      {navGroups.map((group) => (
        <div key={group.heading}>
          <p className="px-3 mb-1.5 text-[11px] font-bold uppercase tracking-wider text-gray-400">
            {group.heading}
          </p>
          <div className="space-y-1">
            {group.items.map((item) => {
              const Icon = item.icon;
              const active = isActive(item);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={onLinkClick}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                    active
                      ? 'bg-[#e90707] text-white shadow-xs'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon size={17} className="shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge > 0 && (
                    <span
                      className={`px-2 py-0.5 text-[11px] font-bold rounded-full ${
                        active ? 'bg-white text-[#e90707]' : 'bg-[#e90707] text-white'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen bg-gray-100/70 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-72 bg-[#1e2939] text-gray-200 flex-col shrink-0 sticky top-0 h-screen">
        <div className="p-5 border-b border-gray-700/70 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#fdf5e4] p-1 shadow shrink-0 flex items-center justify-center">
            <BrandLogo
              variant="icon"
              surface="light"
              overrideSrc={settings.logoUrl}
              alt={settings.nameEn || 'Shokher-Bazar'}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <p className="font-extrabold text-white text-base truncate">
              {settings.nameEn || 'Shokher-Bazar'}
            </p>
            <p className="text-xs text-amber-300 font-semibold flex items-center gap-1">
              <ShieldCheck size={12} /> Super Admin Panel
            </p>
          </div>
        </div>

        {renderNav(undefined)}

        <div className="p-4 border-t border-gray-700/70">
          <Link
            to="/"
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gray-800 hover:bg-[#e90707] text-sm font-bold text-white transition"
          >
            <Store size={17} />
            <span>লাইভ ওয়েবসাইট দেখুন</span>
          </Link>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/60" onClick={() => setSidebarOpen(false)} />
          <aside className="relative w-72 max-w-[85vw] bg-[#1e2939] text-gray-200 flex flex-col z-10 h-full">
            <div className="p-4 border-b border-gray-700 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#fdf5e4] p-1 flex items-center justify-center shadow-xs shrink-0">
                  <BrandLogo
                    variant="icon"
                    surface="light"
                    overrideSrc={settings.logoUrl}
                    alt={settings.nameEn || 'Shokher-Bazar'}
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="font-bold text-white text-sm">Super Admin</span>
              </div>
              <button onClick={() => setSidebarOpen(false)} className="p-1 text-gray-400">
                <X size={20} />
              </button>
            </div>
            {renderNav(() => setSidebarOpen(false))}
            <div className="p-4 border-t border-gray-700">
              <Link
                to="/"
                onClick={() => setSidebarOpen(false)}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gray-800 text-sm font-bold text-white"
              >
                <Store size={17} />
                <span>লাইভ ওয়েবসাইট দেখুন</span>
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
              aria-label="Open admin menu"
            >
              <Menu size={20} />
            </button>
            <div>
              <h1 className="font-extrabold text-gray-900 text-base sm:text-lg">
                সুপার অ্যাডমিন কন্ট্রোল সেন্টার
              </h1>
              <p className="hidden sm:block text-xs text-gray-500">
                এখান থেকে করা যেকোনো পরিবর্তন সেভ করলেই লাইভ সাইটে সাথে সাথে আপডেট হয়
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={toggleTheme}
              aria-label={isDark ? 'লাইট মোড' : 'ডার্ক মোড'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-300 bg-gray-50 hover:border-[#e90707] text-xs font-bold text-gray-700 transition"
            >
              {isDark ? <Sun size={14} className="text-amber-400" /> : <Moon size={14} />}
              <span className="hidden sm:inline">{isDark ? 'লাইট মোড' : 'ডার্ক মোড'}</span>
            </button>
            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-gray-300 hover:border-[#e90707] hover:text-[#e90707] text-xs font-bold text-gray-700 transition"
            >
              <Store size={14} />
              <span>লাইভ স্টোর</span>
            </Link>
            <span className="inline-flex items-center gap-1.5 text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1.5 rounded-full font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              লাইভ সিঙ্ক সক্রিয়
            </span>
            <button
              onClick={signOut}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-red-200 bg-red-50 hover:bg-red-100 text-xs font-bold text-[#e90707] transition cursor-pointer"
              title="অ্যাডমিন লগ আউট"
            >
              <LogOut size={14} />
              <span className="hidden sm:inline">লগ আউট</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
