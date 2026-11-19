import { ShieldCheck, Truck, Award, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const ICONS = [ShieldCheck, Truck, Award, Users];

export default function AboutUs() {
  const { pages } = useStore();
  const about = pages.about || {};

  return (
    <div className="container py-10 md:py-14 max-w-4xl mx-auto space-y-10">
      <div className="text-center space-y-3">
        {about.badge && (
          <span className="inline-block text-xs font-bold uppercase tracking-wider bg-red-50 text-[#e90707] px-3 py-1 rounded-full">
            {about.badge}
          </span>
        )}
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
          {about.title}
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-base leading-relaxed">
          {about.intro}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {(about.cards || []).map((item, idx) => {
          const Icon = ICONS[idx % ICONS.length];
          return (
            <div
              key={idx}
              className="p-6 rounded-2xl border border-gray-200 bg-white shadow-sm space-y-2.5"
            >
              <div className="w-11 h-11 rounded-xl bg-red-50 text-[#e90707] flex items-center justify-center">
                <Icon size={22} />
              </div>
              <h2 className="font-bold text-lg text-gray-900">{item.title}</h2>
              <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-[#1e2939] text-white rounded-3xl p-8 text-center space-y-4">
        <h2 className="text-2xl font-extrabold">{about.ctaTitle}</h2>
        <p className="text-sm text-gray-300">{about.ctaSubtitle}</p>
        <Link to="/shop" className="btn-primary text-sm inline-flex">
          {about.ctaButtonText || 'শপিং শুরু করুন'}
        </Link>
      </div>
    </div>
  );
}
