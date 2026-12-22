import { useLocation } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import whatsappLogo from '../../assets/whatsapp-logo.png';

export default function WhatsAppFloat() {
  const { pathname } = useLocation();
  const { settings } = useStore();

  if (pathname === '/checkout') return null;
  const message = encodeURIComponent(
    `আসসালামু আলাইকুম! ${settings.nameEn || 'Shokher-Bazar'} থেকে একটি পণ্য সম্পর্কে জানতে চাই।`
  );

  return (
    <a
      href={`https://wa.me/${settings.whatsapp}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      title="WhatsApp-এ যোগাযোগ করুন"
      className="group fixed bottom-20 right-6 md:bottom-[88px] md:right-10 z-30 w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300"
    >
      {/* 3 Staggered Expanding Emerald Energy Rings */}
      <span className="wa-ripple-ring" aria-hidden="true" />
      <span className="wa-ripple-ring wa-ripple-delay-1" aria-hidden="true" />
      <span className="wa-ripple-ring wa-ripple-delay-2" aria-hidden="true" />

      {/* Desktop Hover Tooltip Pill */}
      <span className="hidden md:flex items-center gap-1.5 absolute right-full mr-3 px-3.5 py-1.5 rounded-full bg-[#1e2939] text-white text-xs font-bold whitespace-nowrap shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none border border-emerald-400/40">
        <span className="w-2 h-2 rounded-full bg-[#25d366] animate-pulse" />
        সরাসরি চ্যাট করুন
      </span>

      {/* Glowing Sphere Container */}
      <div className="relative z-10 w-full h-full rounded-full wa-float-aura overflow-hidden">
        <img
          src={whatsappLogo}
          alt="WhatsApp"
          className="w-full h-full object-contain"
        />
      </div>
    </a>
  );
}
