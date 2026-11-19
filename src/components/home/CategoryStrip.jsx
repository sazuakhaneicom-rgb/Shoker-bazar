import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import RevealOnScroll from '../ui/RevealOnScroll';

export default function CategoryStrip() {
  const { categories } = useStore();
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    const amount = direction === 'left' ? -320 : 320;
    scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <RevealOnScroll>
      <section className="container py-8 md:py-10">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-xl sm:text-2xl md:text-[26px] font-extrabold text-gray-900">
            জনপ্রিয় ক্যাটাগরি
          </h2>
          <div className="w-14 h-1 bg-[#e90707] rounded-full mt-1.5" />
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => scroll('left')}
            className="hidden sm:flex w-9 h-9 rounded-full border border-gray-200 hover:border-[#e90707] hover:text-[#e90707] items-center justify-center transition"
            aria-label="Scroll left"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => scroll('right')}
            className="hidden sm:flex w-9 h-9 rounded-full border border-gray-200 hover:border-[#e90707] hover:text-[#e90707] items-center justify-center transition"
            aria-label="Scroll right"
          >
            <ChevronRight size={18} />
          </button>
          <Link
            to="/shop"
            className="text-xs sm:text-sm font-bold text-[#e90707] bg-red-50 hover:bg-[#e90707] hover:text-white px-3.5 py-1.5 rounded-full transition ml-1"
          >
            সব দেখুন →
          </Link>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-3 sm:gap-4 overflow-x-auto no-scrollbar pb-2 scroll-smooth"
      >
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={`/category/${cat.slug}`}
            className="group relative w-[120px] sm:w-40 md:w-44 lg:w-48 aspect-[3/4] rounded-2xl overflow-hidden shrink-0 border border-gray-100 shadow-sm hover:shadow-md transition"
          >
            <img
              src={cat.image}
              alt={cat.name}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-3 text-white flex items-end justify-between gap-1">
              <div className="min-w-0">
                <h3 className="text-xs sm:text-sm font-bold leading-snug bn line-clamp-1">
                  {cat.name}
                </h3>
                <p className="text-[10px] sm:text-[11px] text-white/80">
                  {cat.productCount}টি পণ্য
                </p>
              </div>
              <span className="text-xs text-white/90 group-hover:translate-x-0.5 transition-transform shrink-0">
                →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
    </RevealOnScroll>
  );
}

