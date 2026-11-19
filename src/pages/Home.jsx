import { Link } from 'react-router-dom';
import { Truck, ShieldCheck, RefreshCw, Headphones, ArrowRight } from 'lucide-react';
import HeroSlider from '../components/home/HeroSlider';
import CategoryStrip from '../components/home/CategoryStrip';
import ProductSection from '../components/home/ProductSection';
import ProductGrid from '../components/product/ProductGrid';
import RevealOnScroll from '../components/ui/RevealOnScroll';
import { useStore } from '../context/StoreContext';

const TRUST_ICONS = [Truck, ShieldCheck, RefreshCw, Headphones];

export default function Home() {
  const { products, settings } = useStore();

  const bestSelling = products.filter((p) => p.tags?.includes('best-selling'));
  const todaysDeal = products.filter((p) => p.tags?.includes('todays-deal'));
  const newArrivals = products.filter((p) => p.tags?.includes('new-arrival'));
  const featured = products.filter((p) => p.isFeatured || p.tags?.includes('featured'));

  const trustHighlights = settings.trustHighlights || [];
  const promo = settings.promoBanner || {};

  return (
    <div className="bg-white">
      {/* Hero Slider */}
      <HeroSlider />

      {/* Trust Highlights Strip */}
      {trustHighlights.length > 0 && (
        <RevealOnScroll>
          <section className="container pt-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {trustHighlights.map((item, idx) => {
                const Icon = TRUST_ICONS[idx % TRUST_ICONS.length];
                return (
                  <RevealOnScroll key={idx} delay={idx * 70}>
                    <div className="flex items-center gap-3 p-3.5 sm:p-4 rounded-2xl bg-gray-50 border border-gray-100 hover:border-[#e90707]/40 hover:-translate-y-1 transition-all duration-300 shadow-2xs hover:shadow-md">
                      <div className="w-10 h-10 rounded-xl bg-red-50 text-[#e90707] flex items-center justify-center shrink-0">
                        <Icon size={20} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm sm:text-base font-bold text-gray-900 truncate">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-[13px] font-medium text-gray-600 truncate">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </RevealOnScroll>
                );
              })}
            </div>
          </section>
        </RevealOnScroll>
      )}

      {/* Popular Categories */}
      <CategoryStrip />

      {/* Best Selling Section */}
      <ProductSection
        title="বেস্ট সেলিং পণ্য"
        badge="জনপ্রিয়"
        products={bestSelling}
        viewAllLink="/collection/best-selling"
      />

      {/* Mid Promo Banner */}
      {promo.title && (
        <RevealOnScroll direction="scale">
          <section className="container py-4">
            <div className="rounded-2xl bg-gradient-to-r from-[#1e2939] via-[#283548] to-[#e90707] text-white p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="space-y-2">
                {promo.badge && (
                  <span className="inline-block text-xs font-extrabold uppercase tracking-wider bg-amber-400 text-gray-900 px-3 py-1 rounded-full">
                    {promo.badge}
                  </span>
                )}
                <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                  {promo.title}
                </h2>
                {promo.subtitle && (
                  <p className="text-sm sm:text-base text-gray-100 font-medium">
                    {promo.subtitle}
                  </p>
                )}
              </div>
              <Link
                to={promo.ctaLink || '/shop'}
                className="bg-white text-gray-900 hover:bg-amber-300 font-extrabold px-6 py-3 rounded-full text-sm sm:text-base inline-flex items-center gap-2 shrink-0 transition shadow hover:scale-105"
              >
                <span>{promo.ctaText || 'অফার নিন'}</span>
                <ArrowRight size={17} />
              </Link>
            </div>
          </section>
        </RevealOnScroll>
      )}

      {/* Today's Deal Section */}
      <ProductSection
        title="আজকের ডিল"
        badge="হট অফার 🔥"
        products={todaysDeal}
        viewAllLink="/collection/todays-deal"
      />

      {/* New Arrivals Section */}
      <ProductSection
        title="নতুন কালেকশন"
        products={newArrivals}
        viewAllLink="/collection/new-arrivals"
      />

      {/* Featured Products Full Grid */}
      <section className="container py-8 md:py-10">
        <RevealOnScroll>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl md:text-[26px] font-extrabold text-gray-900">
                ফিচার্ড পণ্যসমূহ
              </h2>
              <div className="w-14 h-1 bg-[#e90707] rounded-full mt-1.5" />
            </div>
            <Link
              to="/shop"
              className="text-xs sm:text-sm font-bold text-[#e90707] bg-red-50 hover:bg-[#e90707] hover:text-white px-3.5 py-1.5 rounded-full transition"
            >
              সব পণ্য দেখুন →
            </Link>
          </div>
        </RevealOnScroll>

        <ProductGrid products={featured.slice(0, 12)} />
      </section>
    </div>
  );
}
