import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function SchoolsGrid() {
  const schools = [
    { name: "School of Engineering", role: "B.Tech & M.Tech", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop" },
    { name: "School of Law", role: "LLB & LLM", image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=800&auto=format&fit=crop" },
    { name: "School of Pharmacy", role: "B.Pharm & M.Pharm", image: "https://images.unsplash.com/photo-1576602976047-174e57a47881?q=80&w=800&auto=format&fit=crop" },
    { name: "School of Sciences & Agriculture", role: "B.Sc & M.Sc", image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800&auto=format&fit=crop" },
    { name: "School of Management", role: "BBA & MBA", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop" },
    { name: "School of Humanities", role: "BA & MA", image: "https://images.unsplash.com/photo-1455390582262-044cdead2708?q=80&w=800&auto=format&fit=crop" },
    { name: "School of Sports", role: "BPES & MPES", image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=800&auto=format&fit=crop" },
    { name: "College of Pharmacy", role: "D.Pharm", image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=800&auto=format&fit=crop" },
  ];

  return (
    // 1. Full Width Red Background
    <div className="w-full bg-[#007cc2] py-16 md:py-24 overflow-hidden">
      
      <div className="max-w-[1500px] mx-auto px-4 md:px-8">
        
        {/* Main Flex Container */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-stretch">
          
                   {/* 2. Left Side Text */}
          <div className="w-full lg:w-[35%] shrink-0 text-white relative z-20 flex flex-col justify-between py-4">
            <div>
              {/* Heading: Size bada kiya, letter-spacing kam ki (tracking-tighter), leading set ki */}
              <h2 className="text-[3rem] md:text-[4rem] lg:text-[4.5rem] font-extrabold leading-[0.9] tracking-tighter mb-5">
                Check Out More About Your Course and School
              </h2>
              {/* Paragraph: Size bada kiya, line-height set ki */}
              <p className="text-white/90 text-[19px] max-w-md leading-snug tracking-tight">
                Discover inspiring stories and insights from our graduates. Explore our diverse academic schools designed to shape your future.
              </p>
            </div>
            
            {/* Buttons */}
            <div className="flex items-center gap-4 mt-8">
              <Link to="/academics" className="flex items-center gap-3 bg-white text-[#e60000] pl-6 pr-2 py-2.5 rounded-full font-bold text-sm hover:bg-gray-100 transition group shadow-lg">
                READ ALL REVIEWS
                <div className="bg-[#e60000] text-white rounded-full p-2 ml-1 group-hover:translate-x-1 transition-transform">
                  <ArrowRight size={16} />
                </div>
              </Link>
              
              <button className="school-prev border border-white/50 text-white hover:bg-white hover:text-[#e60000] rounded-full p-3 transition hidden md:block">
                <ArrowLeft size={20} />
              </button>
              <button className="school-next border border-white/50 text-white hover:bg-white hover:text-[#e60000] rounded-full p-3 transition hidden md:block">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>

          {/* 3. Right Side Slider (Cards ki height badha di) */}
          <div className="w-full lg:w-[65%] relative z-10">
                       <Swiper
              modules={[Navigation, FreeMode]}
              navigation={{
                nextEl: '.school-next',
                prevEl: '.school-prev',
              }}
              spaceBetween={24}
              slidesPerView={1}
              speed={1200} // Speed badha kar 1.2 second kar di (aur smooth glide ke liye)
              grabCursor={true} 
              // Ye line smooth sliding ke liye hai (inertia effect)
              freeMode={{
                enabled: true,
                sticky: false,
                momentumRatio: 0.25,
                momentumVelocityRatio: 0.5
              }}
              breakpoints={{
                640: { slidesPerView: 1.2 },
                1024: { slidesPerView: 2 }, 
                1280: { slidesPerView: 2.1 }, 
              }}
              className="w-full h-full"
            >
              {schools.map((school, index) => (
                <SwiperSlide key={index} className="pb-4">
                  {/* Card height 500px se badha kar 580px kar di hai */}
                  <div className="bg-white rounded-2xl overflow-hidden flex flex-col h-[580px] group shadow-2xl relative">
                    
                    {/* Image Area */}
                    <div className="absolute inset-0 w-full h-[65%]">
                      <img 
                        src={school.image} 
                        alt={school.name} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-black/40 to-transparent"></div>
                    </div>

                    {/* Top Right Badge */}
                    <div className="absolute top-4 right-4 bg-[#e60000] text-white text-xs font-bold px-4 py-1.5 rounded-full z-10 shadow-lg">
                      VIEW MORE
                    </div>
                    
                    {/* Bottom Text Area */}
                    <div className="absolute bottom-0 left-0 w-full h-[45%] bg-[#111] p-6 flex flex-col justify-end">
                      <p className="text-gray-400 text-sm font-semibold tracking-wider uppercase mb-1">
                        {school.role}
                      </p>
                      <h3 className="text-white font-bold text-[28px] leading-tight mb-3">
                        {school.name}
                      </h3>
                      <p className="text-gray-300 text-[15px] line-clamp-4">
                        Choose from a wide range of undergraduate, postgraduate, and doctoral programs to shape your successful career.
                      </p>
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