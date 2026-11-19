import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export default function HeroSlider() {
  const { banners } = useStore();
  const activeSlides = banners.filter((b) => b.active !== false);

  if (activeSlides.length === 0) return null;

  return (
    <section className="container pt-3 md:pt-5">
      <div className="rounded-2xl md:rounded-3xl overflow-hidden shadow-md border border-gray-100 bg-gray-100">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation
          loop={activeSlides.length > 1}
          className="hero-swiper"
        >
          {activeSlides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <Link
                to={slide.link || '/shop'}
                className="relative block w-full aspect-[1470/550] overflow-hidden bg-gray-900"
              >
                <img
                  src={slide.image}
                  alt={slide.title || slide.headline || 'Banner'}
                  className="w-full h-full object-cover object-center"
                />

                {slide.hasOverlayText && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent" />
                    <div className="absolute inset-0 flex items-center px-4 sm:px-10 md:px-16 text-white">
                      <div className="max-w-xl space-y-1 sm:space-y-3">
                        {slide.badge && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold bg-amber-400 text-gray-900">
                            <Sparkles size={11} />
                            <span>{slide.badge}</span>
                          </span>
                        )}
                        {(slide.headline || slide.title) && (
                          <h2 className="text-sm sm:text-3xl md:text-4xl font-extrabold leading-snug sm:leading-tight line-clamp-2">
                            {slide.headline || slide.title}
                          </h2>
                        )}
                        {slide.subtitle && (
                          <p className="hidden sm:block text-xs sm:text-sm md:text-base text-white/90 max-w-lg">
                            {slide.subtitle}
                          </p>
                        )}
                        {slide.ctaText && (
                          <div className="pt-0.5">
                            <span className="inline-flex items-center gap-1.5 bg-[#e90707] hover:bg-[#c50606] text-white font-bold px-3.5 py-1.5 sm:px-6 sm:py-2.5 rounded-full text-[11px] sm:text-sm shadow-md transition">
                              <span>{slide.ctaText}</span>
                              <ArrowRight size={13} />
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
