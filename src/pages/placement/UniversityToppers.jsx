import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Trophy, ArrowLeft, ArrowRight } from "lucide-react";

export default function UniversityToppers() {
  const meToppers = [
    { name: "Prashant Kishor", program: "B.Tech (ME)", passOut: "2019", percentage: "83.38%", photo: "/toppers/PRASHANT_KISHOR.jpg" },
    { name: "Ankur Gupta", program: "M.Tech (ME)", passOut: "2019", percentage: "78.57%", photo: "/toppers/ANKUR_GUPTA.jpg" },
    { name: "Gaurav Malik", program: "Dip.ME (Auto)", passOut: "2019", percentage: "75.20%", photo: "/toppers/GORAV_MALIK.jpg" },
    { name: "Ravi Kiran Goswami", program: "Dip. ME (Pro)", passOut: "2019", percentage: "75.00%", photo: "/toppers/RAVI_KIRAN_GOSWAMI.jpg" },
  ];

  const eeToppers = [
    { name: "Brijesh Kumar", program: "B.Tech (EE)", passOut: "-", percentage: "83.33%", photo: "/toppers/brijesh.jpg" },
    { name: "Vivek Kumar", program: "B.Tech (EC)", passOut: "-", percentage: "87.63%", photo: "/toppers/vivek.jpg" },
    { name: "Vikas Upadhyay", program: "Diploma (EE)", passOut: "-", percentage: "94.00%", photo: "/toppers/vikas-upadhyay.jpg" },
  ];

  const csToppers = [
    { name: "Devendra Kumar", program: "Diploma (CS)", passOut: "-", percentage: "-", photo: "/toppers/Devendra.jpg" },
    { name: "Manish Kumar", program: "BCA", passOut: "-", percentage: "-", photo: "/toppers/Manish_Kumar.jpg" },
    { name: "Arun kumar", program: "MCA", passOut: "2019", percentage: "-", photo: "/toppers/Arun_Kr.jpg" },
    { name: "Sanaul Mustafa", program: "M.Sc (CS)", passOut: "2019", percentage: "-", photo: "/toppers/sanaulmustafa.jpg" },
  ];

  const jmcToppers = [
    { name: "Mansi Shriaya", program: "Bajmc", passOut: "2019", percentage: "74%", photo: "/toppers/mansi-shriaya.jpg" },
    { name: "Km. Hafsa Bano", program: "Bajmc", passOut: "2018", percentage: "80%", photo: "/toppers/km.-hafsa-bano.jpg" },
    { name: "Mohd. Asad Ahmad", program: "Bajmc", passOut: "2020", percentage: "76%", photo: "/toppers/mohd-asad-ahmad.jpg" },
  ];

  const TopperSlider = ({ title, data, id }) => (
    <div className="mb-16">
      <h2 className="text-xl md:text-2xl font-bold text-[#f58220] mb-6">{title}</h2>
      
      <div className="relative">
        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          loop={true}
          speed={800}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          navigation={{
            nextEl: `.next-${id}`,
            prevEl: `.prev-${id}`,
          }}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 1.2 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
          className="pb-12"
        >
                    {data.map((student, idx) => (
            <SwiperSlide key={idx}>
              <div className="relative rounded-2xl overflow-hidden shadow-lg group h-[420px] bg-gray-200">
                
                {/* Full Card Image (Edge to Edge) */}
                <img 
                  src={student.photo} 
                  alt={student.name} 
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=0059a3&color=fff&size=400`;
                  }}
                />

                {/* Bottom Gradient for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

                {/* Bottom Info (Name, Programme, Percentage, Pass Out) */}
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white z-10">
                  <h3 className="font-bold text-xl leading-tight drop-shadow-md mb-1">
                    {student.name}
                  </h3>
                  <p className="text-[14px] font-semibold text-[#f58220]">
                    {student.program}
                  </p>
                  <div className="flex items-center gap-4 text-[12px] text-white/90 mt-2">
                    <span>Percentage: {student.percentage}</span>
                    <span>Pass Out: {student.passOut}</span>
                  </div>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <button className={`prev-${id} absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white text-[#0059a3] p-2 rounded-full shadow-lg transition`}>
          <ArrowLeft size={20} />
        </button>
        <button className={`next-${id} absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white text-[#0059a3] p-2 rounded-full shadow-lg transition`}>
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* Hero Banner */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1600&auto=format&fit=crop" 
              alt="University Toppers" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Academic Excellence
              </span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-tight mb-6">
                The 1s Chosen by The Biggest Names in Industry
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1500px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          
          <div className="flex items-center gap-3 mb-8">
            <Trophy className="text-[#f58220]" size={28} />
            <h2 className="text-2xl font-bold text-gray-900">Our Achievers</h2>
          </div>

          <TopperSlider 
            id="me"
            title="Topper Students of Department of Mechanical Engineering" 
            data={meToppers} 
          />
          <TopperSlider 
            id="ee"
            title="Topper Student of Department of Electrical & Electronics Engineering" 
            data={eeToppers} 
          />
          <TopperSlider 
            id="cs"
            title="Toppers Students of Department of Computer Science & Applications" 
            data={csToppers} 
          />
          <TopperSlider 
            id="jmc"
            title="Topper Students of Department of Journalism & Mass Communication" 
            data={jmcToppers} 
          />
        </div>
      </div>
    </div>
  );
}