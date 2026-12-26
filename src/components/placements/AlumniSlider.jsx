import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { Building2 } from "lucide-react";

export default function AlumniSlider() {
  const alumni = [
    { name: "Shanya Trehan", company: "Microsoft", package: "51.00", type: "Lakh", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop" },
    { name: "Siddhant Bhardwaj", company: "Author, Educator", package: "1.7", type: "CRORE", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop" },
    { name: "Rahul Sharma", company: "Amazon", package: "45.00", type: "Lakh", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300&auto=format&fit=crop" },
  ];

  return (
    <div className="w-full">
      <h3 className="text-[14px] font-bold text-gray-700 mb-4">Meet Our Proud Alumni</h3>
      <div className="h-[380px] w-full">
        <Swiper
          modules={[Autoplay]}
          direction={"vertical"}
          spaceBetween={16}
          slidesPerView={2}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true}
          className="w-full h-full"
        >
          {alumni.map((student, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white rounded-2xl p-6 flex justify-between items-center shadow-sm border border-gray-100 h-[180px]">
                
                <div className="flex flex-col h-full justify-between w-[60%]">
                  <div>
                    <h4 className="font-bold text-[20px] text-[#1e293b] leading-tight">{student.name}</h4>
                    <p className="text-gray-500 text-[12px] mt-1">- Placed in {student.company}</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-gray-400 mb-1">Salary Package</p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-[#e60000] font-bold text-lg">₹</span>
                      <span className="text-[#e60000] font-bold text-2xl leading-none">{student.package}</span>
                      <span className="text-gray-800 font-bold ml-1 text-sm bg-gray-200 px-2 py-0.5 rounded">{student.type}</span>
                    </div>
                  </div>
                </div>

                {/* Right side with Image and Company Logo Mock */}
                <div className="w-[40%] h-full flex flex-col justify-between items-end">
                  <img 
                    src={student.image} 
                    alt={student.name} 
                    className="w-[90px] h-[90px] object-cover object-top rounded-full border-2 border-gray-100"
                  />
                  <div className="flex items-center gap-1 text-gray-500 font-bold text-sm mt-2">
                    <Building2 size={16} /> {student.company.split(" ")[0]}
                  </div>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}