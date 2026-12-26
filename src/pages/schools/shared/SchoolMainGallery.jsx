import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";

export default function SchoolMainGallery({ slug, schoolName, photos, videos }) {
  return (
    <div className="w-full bg-[#0a1f44] py-16 mt-16">
      <div className="max-w-[1400px] mx-auto px-6">

        {/* Photos Slider — Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          <div className="lg:col-span-4">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-[1.1] tracking-tight mb-6">
              Photo <br /> Gallery
            </h2>
            <p className="text-white/60 text-[15px] leading-relaxed mb-8 max-w-sm">
              Glimpses from the {schoolName} campus and events.
            </p>
            <div className="flex items-center gap-4">
              <button className="photo-prev w-12 h-12 rounded-full border border-white/30 text-white flex items-center justify-center hover:bg-[#f58220] hover:border-[#f58220] transition">
                <ChevronLeft size={20} />
              </button>
              <button className="photo-next w-12 h-12 rounded-full border border-white/30 text-white flex items-center justify-center hover:bg-[#f58220] hover:border-[#f58220] transition">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <Swiper
              modules={[Autoplay, Navigation, Pagination]}
              navigation={{ nextEl: ".photo-next", prevEl: ".photo-prev" }}
              autoplay={{ delay: 3500, disableOnInteraction: false }}
              spaceBetween={20}
              loop={true}
              speed={800}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 2 },
              }}
              className="pb-12"
            >
              {photos.map((photo, idx) => (
                <SwiperSlide key={idx}>
                  <div className="rounded-2xl overflow-hidden shadow-lg border border-white/10 bg-black group cursor-pointer">
                    <div className="relative h-[220px] overflow-hidden">
                      <img
                        src={photo}
                        alt={`${schoolName} Photo ${idx + 1}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "https://via.placeholder.com/500x300?text=School+Photo";
                        }}
                      />
                    </div>
                    <div className="bg-[#0a0f1a] p-5">
                      <p className="text-[#f58220] text-[11px] font-bold uppercase tracking-widest mb-1">
                        Campus Life
                      </p>
                      <h3 className="text-white font-bold text-lg leading-tight">
                        {schoolName}
                      </h3>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        {/* Videos Slider — Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-[1.1] tracking-tight mb-6">
              Video <br /> Gallery
            </h2>
            <p className="text-white/60 text-[15px] leading-relaxed mb-8 max-w-sm">
              Campus videos and event highlights.
            </p>
            <div className="flex items-center gap-4">
              <button className="vid-prev w-12 h-12 rounded-full border border-white/30 text-white flex items-center justify-center hover:bg-[#f58220] hover:border-[#f58220] transition">
                <ChevronLeft size={20} />
              </button>
              <button className="vid-next w-12 h-12 rounded-full border border-white/30 text-white flex items-center justify-center hover:bg-[#f58220] hover:border-[#f58220] transition">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <Swiper
              modules={[Autoplay, Navigation, Pagination]}
              navigation={{ nextEl: ".vid-next", prevEl: ".vid-prev" }}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              spaceBetween={20}
              loop={true}
              speed={800}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 2 },
              }}
              className="pb-12"
            >
              {videos.map((vid, idx) => (
                <SwiperSlide key={idx}>
                  <div className="rounded-2xl overflow-hidden shadow-lg border border-white/10 bg-black group cursor-pointer">
                    <div className="relative h-[220px] overflow-hidden">
                      <img
                        src={vid.thumb}
                        alt={vid.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "https://via.placeholder.com/500x300?text=Video+Thumb";
                        }}
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <div className="bg-white/90 text-[#0a1f44] p-4 rounded-full group-hover:scale-110 transition shadow-xl">
                          <Play size={26} fill="currentColor" />
                        </div>
                      </div>
                    </div>
                    <div className="bg-[#0a0f1a] p-5">
                      <p className="text-[#f58220] text-[11px] font-bold uppercase tracking-widest mb-1">
                        {vid.duration || "Video"}
                      </p>
                      <h3 className="text-white font-bold text-lg leading-tight line-clamp-2">
                        {vid.title}
                      </h3>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

      </div>
    </div>
  );
}