import { Phone, Truck, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';

export default function AnnouncementBar() {
  const { settings } = useStore();

  if (settings.showAnnouncement === false) return null;

  return (
    <div className="bg-[#e90707] text-white text-xs sm:text-sm py-2 border-b border-red-700/40">
      <div className="container flex items-center justify-between gap-2">
        <a
          href={`tel:${settings.phone}`}
          className="flex items-center gap-1.5 hover:underline font-bold shrink-0"
        >
          <Phone size={14} />
          <span>{settings.phone}</span>
        </a>

        <div className="hidden md:flex items-center gap-2 font-medium truncate">
          <Truck size={15} className="shrink-0" />
          <span>
            {settings.announcementText ||
              `৳${settings.freeDeliveryMinOrder}+ অর্ডারে ফ্রি ডেলিভারি • সারা দেশে ক্যাশ অন ডেলিভারি সুবিধা`}
          </span>
        </div>

        <div className="flex items-center gap-3 sm:gap-4 shrink-0 font-semibold">
          <Link to="/track-order" className="hover:underline flex items-center gap-1">
            <Truck size={14} className="hidden sm:inline" />
            <span>অর্ডার ট্র্যাক</span>
          </Link>
          <span className="text-white/40">|</span>
          <Link to="/faqs" className="hover:underline flex items-center gap-1">
            <HelpCircle size={14} className="hidden sm:inline" />
            <span>সাহায্য</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
