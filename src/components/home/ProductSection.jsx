import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import ProductCard from '../product/ProductCard';
import RevealOnScroll from '../ui/RevealOnScroll';
import 'swiper/css';
import 'swiper/css/navigation';

export default function ProductSection({ title, products, viewAllLink = '/shop', badge }) {
  if (!products || products.length === 0) return null;

  return (
    <RevealOnScroll>
      <section className="container py-6 md:py-9">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <div>
            <h2 className="text-xl sm:text-2xl md:text-[26px] font-extrabold text-gray-900 flex items-center gap-2.5">
              {title}
              {badge && (
                <span className="text-xs font-bold bg-[#e90707] text-white px-3 py-0.5 rounded-full shadow-xs">
                  {badge}
                </span>
              )}
            </h2>
            <div className="w-14 h-1 bg-[#e90707] rounded-full mt-1.5" />
          </div>
        </div>

        <Link
          to={viewAllLink}
          className="text-xs sm:text-sm font-bold text-[#e90707] bg-red-50 hover:bg-[#e90707] hover:text-white px-3.5 py-1.5 rounded-full transition shrink-0"
        >
          সব দেখুন →
        </Link>
      </div>

      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={10}
        slidesPerView={2}
        breakpoints={{
          640: { slidesPerView: 3, spaceBetween: 16 },
          1024: { slidesPerView: 4, spaceBetween: 18 },
          1280: { slidesPerView: 5, spaceBetween: 18 },
          1536: { slidesPerView: 6, spaceBetween: 20 },
        }}
        className="pb-2"
      >
        {products.map((product) => (
          <SwiperSlide key={product.id} className="h-auto">
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
    </RevealOnScroll>
  );
}

