import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Phone, Lock, LogIn, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import BrandLogo from '../components/ui/BrandLogo';

export default function SignIn() {
  const navigate = useNavigate();
  const { signIn, signInAsAdmin, loading } = useAuth();
  const { settings } = useStore();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!phone.trim() || !password.trim()) return;
    await signIn(phone.trim(), password);
    navigate('/account');
  };

  const handleAdminDemo = async () => {
    await signInAsAdmin();
    navigate('/admin');
  };

  return (
    <div className="container py-12 md:py-16 max-w-md mx-auto">
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <BrandLogo
            variant="full"
            surface="auto"
            overrideSrc={settings.logoUrl}
            alt={settings.nameEn || 'Shokher-Bazar'}
            className="h-20 w-auto mx-auto object-contain mb-1"
          />
          <h1 className="text-2xl font-bold text-gray-900 bn">অ্যাকাউন্টে লগ ইন করুন</h1>
          <p className="text-sm text-gray-500 bn">
            আপনার মোবাইল নম্বর এবং পাসওয়ার্ড দিন
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5 bn">
              মোবাইল নম্বর
            </label>
            <div className="relative">
              <Phone size={16} className="absolute left-3.5 top-3 text-gray-400" />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="01700000000"
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:border-[#e90707] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5 bn">
              পাসওয়ার্ড
            </label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-3 text-gray-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:border-[#e90707] outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-3 text-sm"
          >
            <LogIn size={17} />
            <span className="bn">{loading ? 'লগ ইন হচ্ছে...' : 'লগ ইন করুন'}</span>
          </button>
        </form>

        <div className="relative flex py-1 items-center">
          <div className="flex-grow border-t border-gray-200" />
          <span className="flex-shrink mx-3 text-xs text-gray-400">অথবা</span>
          <div className="flex-grow border-t border-gray-200" />
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={async () => {
              await signIn('01700000000', 'demo');
              navigate('/account');
            }}
            className="w-full py-2.5 px-4 border border-gray-300 hover:bg-gray-50 rounded-full text-sm font-semibold text-gray-700 transition bn"
          >
            Google (Demo) দিয়ে লগ ইন করুন
          </button>

          <button
            type="button"
            onClick={handleAdminDemo}
            className="w-full py-2.5 px-4 bg-[#1e2939] hover:bg-gray-800 text-white rounded-full text-xs font-semibold flex items-center justify-center gap-2 transition bn"
          >
            <Shield size={15} />
            ডেমো অ্যাডমিন হিসেবে লগ ইন করুন
          </button>
        </div>

        <p className="text-center text-sm text-gray-600 bn">
          নতুন অ্যাকাউন্ট খুলতে চান?{' '}
          <Link to="/signup" className="text-[#e90707] font-semibold hover:underline">
            সাইন আপ করুন
          </Link>
        </p>
      </div>
    </div>
  );
}

