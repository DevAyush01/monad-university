import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default function HeroSlider() {
  const banners = [
    "/heroSection/HeroBanner1.png",
    "/heroSection/HeroBanner2.png",
    "/heroSection/HeroBanner3.png",
    "/heroSection/HeroBanner4.png",
  ];

  return (
    <div className="w-full relative mt-2 md:mt-6 px-2 md:px-4">
      
      <div className="w-full max-w-[1600px] mx-auto h-[40vh] sm:h-[50vh] md:h-[70vh] lg:h-[85vh] rounded-[1rem] md:rounded-[2.5rem] overflow-hidden shadow-xl md:shadow-2xl relative">
        
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={0}
          slidesPerView={1}
          loop={true}
          speed={1200}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          className="w-full h-full"
        >
          {banners.map((banner, index) => (
            <SwiperSlide key={index} className="w-full h-full">
              <img
                src={banner}
                alt={`Banner ${index + 1}`}
                className="w-full h-full object-cover object-left md:object-center"
              />
            </SwiperSlide>
          ))}
        </Swiper>

      </div>

    </div>
  );
}