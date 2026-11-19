import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Send, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import RevealOnScroll from '../ui/RevealOnScroll';
import BrandLogo from '../ui/BrandLogo';

export default function Footer() {
  const { settings, customPages, addSubscriber } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const carePages = (customPages || []).filter((p) => p.published && p.placement === 'care');
  const infoPages = (customPages || []).filter((p) => p.published && p.placement === 'info');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    addSubscriber(email.trim());
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#1e2939] text-gray-300 pt-14 pb-8 mt-12">
      <RevealOnScroll>
        <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-gray-700/70">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              {(!settings.footerLogoUrl && !settings.logoUrl) ||
              (settings.logoMode === 'full-logo' && (settings.footerLogoUrl || settings.logoUrl)) ? (
                <BrandLogo
                  variant="full"
                  surface="dark"
                  overrideSrc={settings.footerLogoUrl || settings.logoUrl}
                  alt={settings.nameEn || 'Shokher-Bazar'}
                  className={`${
                    settings.logoHeight === 'lg'
                      ? 'h-24 md:h-28'
                      : settings.logoHeight === 'sm'
                      ? 'h-16'
                      : 'h-20 md:h-22'
                  } w-auto max-w-[230px] object-contain`}
                />
              ) : (
                <>
                  <img
                    src={settings.footerLogoUrl || settings.logoUrl}
                    alt={settings.nameEn || 'Shokher-Bazar'}
                    className="h-10 w-auto rounded-xl object-contain"
                  />
                  <div>
                    <span className="block text-lg font-extrabold text-white leading-none">
                      {settings.nameEn || 'Shokher-Bazar'}
                    </span>
                    <span className="text-xs font-semibold text-red-400">
                      {settings.name || 'শখের বাজার'}
                    </span>
                  </div>
                </>
              )}
            </Link>
            <p className="text-sm text-gray-300 leading-relaxed">
              {settings.tagline ||
                'বাংলাদেশের বিশ্বস্ত অনলাইন শপিং প্ল্যাটফর্ম। সেরা মানের ফ্যাশন, ইলেকট্রনিক্স, গৃহস্থালী ও লাইফস্টাইল পণ্য এখন হাতের নাগালে।'}
            </p>
            <div className="flex items-center gap-3 pt-1">
              {settings.socialLinks?.facebook && (
                <a
                  href={settings.socialLinks.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-gray-700/60 hover:bg-[#e90707] text-white flex items-center justify-center transition"
                >
                  <Facebook size={17} />
                </a>
              )}
              {settings.socialLinks?.instagram && (
                <a
                  href={settings.socialLinks.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-gray-700/60 hover:bg-[#e90707] text-white flex items-center justify-center transition"
                >
                  <Instagram size={17} />
                </a>
              )}
              {settings.socialLinks?.youtube && (
                <a
                  href={settings.socialLinks.youtube}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="w-9 h-9 rounded-full bg-gray-700/60 hover:bg-[#e90707] text-white flex items-center justify-center transition"
                >
                  <Youtube size={17} />
                </a>
              )}
            </div>
          </div>

          {/* Column 2: Customer Care */}
          <div>
            <h3 className="text-white font-bold text-base mb-4">কাস্টমার কেয়ার</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/track-order" className="hover:text-white hover:translate-x-1 inline-block transition">
                  অর্ডার ট্র্যাক করুন
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-white hover:translate-x-1 inline-block transition">
                  সচরাচর জিজ্ঞাসা (FAQ)
                </Link>
              </li>
              <li>
                <Link to="/return-policy" className="hover:text-white hover:translate-x-1 inline-block transition">
                  রিটার্ন ও এক্সচেঞ্জ পলিসি
                </Link>
              </li>
              <li>
                <Link to="/shipping-policy" className="hover:text-white hover:translate-x-1 inline-block transition">
                  ডেলিভারি ও শিপিং পলিসি
                </Link>
              </li>
              <li>
                <Link to="/my-cart" className="hover:text-white hover:translate-x-1 inline-block transition">
                  আমার শপিং কার্ট
                </Link>
              </li>
              {carePages.map((pg) => (
                <li key={pg.id}>
                  <Link
                    to={`/page/${pg.slug}`}
                    className="hover:text-white hover:translate-x-1 inline-block transition"
                  >
                    {pg.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Information */}
          <div>
            <h3 className="text-white font-bold text-base mb-4">তথ্য ও নীতিমালা</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about-us" className="hover:text-white hover:translate-x-1 inline-block transition">
                  আমাদের সম্পর্কে
                </Link>
              </li>
              <li>
                <Link to="/contact-us" className="hover:text-white hover:translate-x-1 inline-block transition">
                  যোগাযোগ করুন
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-white hover:translate-x-1 inline-block transition">
                  প্রাইভেসি পলিসি
                </Link>
              </li>
              <li>
                <Link to="/terms-conditions" className="hover:text-white hover:translate-x-1 inline-block transition">
                  শর্তাবলী (Terms)
                </Link>
              </li>
              {infoPages.map((pg) => (
                <li key={pg.id}>
                  <Link
                    to={`/page/${pg.slug}`}
                    className="hover:text-white hover:translate-x-1 inline-block transition"
                  >
                    {pg.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/admin" className="text-red-400 hover:text-red-300 font-semibold inline-block transition">
                  সুপার অ্যাডমিন প্যানেল
                </Link>
              </li>
              <li>
                <a
                  href="/master-prompt-generator.html"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-amber-400 hover:translate-x-1 inline-flex items-center gap-1.5 transition text-amber-400/90 font-medium text-xs"
                >
                  <span>মাস্টার প্রমট আর্কিটেক্ট</span>
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">AI</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Newsletter */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-base mb-3">যোগাযোগ</h3>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-[#e90707] shrink-0 mt-1" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="text-[#e90707] shrink-0" />
                <a href={`tel:${settings.phone}`} className="hover:text-white">
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="text-[#e90707] shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-white">
                  {settings.email}
                </a>
              </li>
            </ul>

            <div className="pt-2">
              <p className="text-xs text-gray-300 mb-2">
                অফার ও ডিসকাউন্ট আপডেট পেতে সাবস্ক্রাইব করুন:
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2 text-green-400 text-xs font-medium bg-green-950/40 px-3 py-2 rounded-lg">
                  <CheckCircle2 size={15} />
                  <span>ধন্যবাদ! সাবস্ক্রিপশন সম্পন্ন হয়েছে।</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-1.5">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="demo@gmail.com"
                    className="flex-1 min-w-0 px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-xs text-white placeholder-gray-500 focus:border-[#e90707] outline-none"
                  />
                  <button
                    type="submit"
                    className="px-3 py-2 bg-[#e90707] hover:bg-[#c50606] text-white rounded-lg transition shrink-0"
                    aria-label="Subscribe"
                  >
                    <Send size={15} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Payment Badges */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>{settings.footerCopyright}</p>
          <div className="flex flex-wrap items-center gap-2">
            {settings.paymentMethods?.codEnabled !== false && (
              <span className="px-2.5 py-1 bg-gray-800 border border-gray-700 rounded text-gray-200 font-medium">
                Cash on Delivery
              </span>
            )}
            <span className="px-2.5 py-1 bg-gray-800 border border-gray-700 rounded text-gray-300">
              {settings.paymentMethods?.bkashEnabled ? 'bKash Active' : 'bKash (শীঘ্রই)'}
            </span>
            <span className="px-2.5 py-1 bg-gray-800 border border-gray-700 rounded text-gray-300">
              {settings.paymentMethods?.nagadEnabled ? 'Nagad Active' : 'Nagad (শীঘ্রই)'}
            </span>
          </div>
        </div>
        </div>
      </RevealOnScroll>
    </footer>
  );
}
