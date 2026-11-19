import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Phone, Mail, Lock, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import BrandLogo from '../components/ui/BrandLogo';

export default function SignUp() {
  const navigate = useNavigate();
  const { signUp, loading } = useAuth();
  const { settings } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !password.trim()) return;
    await signUp(name.trim(), phone.trim(), password, email.trim() || 'demo@gmail.com');
    navigate('/account');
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
          <h1 className="text-2xl font-bold text-gray-900 bn">নতুন অ্যাকাউন্ট খুলুন</h1>
          <p className="text-sm text-gray-500 bn">
            Shokher-Bazar-এ আপনাকে স্বাগতম
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5 bn">
              আপনার নাম *
            </label>
            <div className="relative">
              <User size={16} className="absolute left-3.5 top-3 text-gray-400" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="পুরো নাম লিখুন"
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:border-[#e90707] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5 bn">
              মোবাইল নম্বর *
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
              ইমেইল (ঐচ্ছিক)
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-3 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="demo@gmail.com"
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:border-[#e90707] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5 bn">
              পাসওয়ার্ড *
            </label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-3 text-gray-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড"
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:border-[#e90707] outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-3 text-sm"
          >
            <UserPlus size={17} />
            <span className="bn">{loading ? 'তৈরি হচ্ছে...' : 'অ্যাকাউন্ট খুলুন'}</span>
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 bn">
          ইতিমধ্যে অ্যাকাউন্ট আছে?{' '}
          <Link to="/signin" className="text-[#e90707] font-semibold hover:underline">
            লগ ইন করুন
          </Link>
        </p>
      </div>
    </div>
  );
}

