import { ArrowRight } from 'lucide-react';
import whatsappLogo from '../../assets/whatsapp-logo.png';

export function WhatsAppGlyph({ className = 'w-5 h-5' }) {
  return (
    <img
      src={whatsappLogo}
      alt=""
      aria-hidden="true"
      className={`${className} object-contain rounded-full`}
    />
  );
}

/**
 * Polished animated WhatsApp CTA pill/link featuring the recognizable
 * 3D glossy WhatsApp emblem, continuous subtle shimmer & icon halo pulse.
 */
export function WhatsAppActionButton({
  label = 'হোয়াটসঅ্যাপে অর্ডার করুন',
  onClick,
  href,
  className = '',
}) {
  const sharedClasses =
    `group relative w-full h-13 sm:h-14 rounded-full overflow-hidden ` +
    `bg-gradient-to-r from-[#0c8a4b] via-[#16a34a] to-[#25d366] ` +
    `hover:from-[#0a7a42] hover:via-[#159957] hover:to-[#22c55e] ` +
    `text-white font-extrabold text-[15px] sm:text-base tracking-tight ` +
    `flex items-center justify-center gap-3 px-6 ` +
    `border border-emerald-300/40 shadow-[0_10px_26px_-8px_rgba(22,163,74,0.6)] ` +
    `hover:shadow-[0_14px_30px_-6px_rgba(37,211,102,0.75)] ` +
    `hover:-translate-y-0.5 active:scale-[0.99] transition-all duration-300 ${className}`;

  const innerContent = (
    <>
      {/* Continuous Luxury Diagonal Sheen Sweep */}
      <span
        aria-hidden="true"
        className="wa-cta-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
      />

      {/* Recognizable Glossy 3D WhatsApp Emblem with Pulsing Ring */}
      <span className="wa-cta-icon-glow relative z-10 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white p-0.5 flex items-center justify-center shrink-0">
        <img
          src={whatsappLogo}
          alt="WhatsApp"
          className="w-full h-full object-contain rounded-full"
        />
      </span>

      <span className="relative z-10 whitespace-nowrap">{label}</span>

      <ArrowRight
        size={18}
        className="relative z-10 shrink-0 opacity-90 group-hover:translate-x-1 transition-transform duration-300"
      />
    </>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={sharedClasses}>
        {innerContent}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={sharedClasses}>
      {innerContent}
    </button>
  );
}
