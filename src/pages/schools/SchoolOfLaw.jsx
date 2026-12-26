import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  GraduationCap,
  Building2,
  Play,
  Quote,
  BookOpen,
  Users,
  Award,
  Clock,
  MapPin,
  FileText,
  Briefcase,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function SchoolOfLaw() {
  const [activeTab, setActiveTab] = useState("about");

  const quickFacts = [
    { value: "58", label: "Acres Campus", icon: MapPin, color: "from-blue-500 to-blue-700" },
    { value: "68%", label: "Placement Average", icon: Briefcase, color: "from-orange-500 to-orange-700" },
    { value: "65", label: "Programmes Offered", icon: GraduationCap, color: "from-purple-500 to-purple-700" },
    { value: "4747+", label: "Students", icon: Users, color: "from-green-500 to-green-700" },
    { value: "4500+", label: "Alumni Base", icon: Award, color: "from-red-500 to-red-700" },
  ];



  const recruiters = [
    { name: "Airtel", logo: "/schools/schoolOfLaw/airtel.jpg" },
    { name: "BHEL", logo: "/schools/schoolOfLaw/bhel.png" },
    { name: "Bhushan Steel", logo: "/schools/schoolOfLaw/bhushan-steel.jpg" },
    { name: "Biocon", logo: "/schools/schoolOfLaw/bio-con.png" },
    { name: "Dabur", logo: "/schools/schoolOfLaw/dabar.png" },
    { name: "Fortis", logo: "/schools/schoolOfLaw/fortis.jpg" },
    { name: "HCL", logo: "/schools/schoolOfLaw/hcl.png" },
    { name: "IOCI", logo: "/schools/schoolOfLaw/ioci.png" },
    { name: "Maruti", logo: "/schools/schoolOfLaw/maruti.jpg" },
    { name: "Mother Dairy", logo: "/schools/schoolOfLaw/mother-dairy.png" },
    { name: "SAIL", logo: "/schools/schoolOfLaw/sail.png" },
    { name: "Tata", logo: "/schools/schoolOfLaw/tata.png" },
  ];

  const photos = [
    "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop",
  ];

  const videos = [
    { title: "#MonadUniversity Orientation Program", duration: "4:32" },
    { title: "#PPC2022 Pariksha Pe Charcha", duration: "12:15" },
  ];

  return (
    <div className="w-full bg-[#f0f4f8] pb-0">
      
      {/* === 1. SPLIT HERO BANNER (New Design) === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 pt-[120px] md:pt-[135px]">
        <div className="relative w-full rounded-[2.5rem] overflow-hidden shadow-2xl bg-white flex flex-col lg:flex-row">
          
          {/* Left: Dark Blue Content Panel */}
          <div className="relative z-10 w-full lg:w-[45%] bg-gradient-to-br from-[#0a1f44] via-[#0d2a5e] to-[#1a3a7a] text-white p-10 md:p-16 flex flex-col justify-center">
            <span className="inline-block bg-[#f58220]/20 text-[#f58220] border border-[#f58220]/30 text-[11px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6 w-max">
              Academics Excellence
            </span>
            <h1 className="text-4xl md:text-[60px] font-extrabold leading-[1.05] tracking-tight mb-6">
              School of <br /> Law
            </h1>
            <p className="text-white/80 text-[16px] md:text-[18px] leading-relaxed mb-8 max-w-md">
              Committed to academic excellence with special focus on teaching-learning process, research and holistic development.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/schools/school-of-law/programmes" className="inline-flex items-center gap-2 bg-[#f58220] text-white px-7 py-3 rounded-full font-bold text-sm hover:bg-orange-600 transition shadow-lg">
                Explore Programmes <ArrowRight size={18} />
              </Link>
              <Link to="/admission/online-form" className="inline-flex items-center gap-2 border border-white/30 text-white px-7 py-3 rounded-full font-bold text-sm hover:bg-white/10 transition">
                Apply Now
              </Link>
            </div>
          </div>

          {/* Right: Image with Stats Overlay */}
          <div className="relative w-full lg:w-[55%] h-[350px] lg:h-auto">
            <img 
              src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200&auto=format&fit=crop" 
              alt="School of Law" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            
            {/* Floating Stat Card on Image */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 flex items-center justify-between shadow-xl">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Since</p>
                <p className="text-2xl font-extrabold text-[#0a1f44]">2010</p>
              </div>
              <div className="h-10 w-px bg-gray-200"></div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Alumni</p>
                <p className="text-2xl font-extrabold text-[#f58220]">4500+</p>
              </div>
              <div className="h-10 w-px bg-gray-200"></div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Programmes</p>
                <p className="text-2xl font-extrabold text-[#0a1f44]">04</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* === 2. FLOATING QUICK FACTS (New Style) === */}
      <div className="w-full max-w-[1300px] mx-auto px-6 -mt-8 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {quickFacts.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100 text-center hover:-translate-y-1 transition-all">
                <div className={`bg-gradient-to-br ${stat.color} text-white p-2.5 rounded-xl w-max mx-auto mb-3`}>
                  <Icon size={22} />
                </div>
                <p className="text-2xl font-extrabold text-gray-900">{stat.value}</p>
                <p className="text-xs text-gray-500 font-medium mt-1">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* === 3. ABOUT SECTION (Card-based with Tabs) === */}
      <div className="w-full max-w-[1300px] mx-auto px-6 py-16">
        
        {/* Tab Buttons */}
        <div className="flex flex-wrap gap-2 mb-8">
          {["about", "dean", "vision"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-full font-bold text-sm capitalize transition ${
                activeTab === tab
                  ? "bg-[#0a1f44] text-white shadow-md"
                  : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
              }`}
            >
              {tab === "about" ? "About School" : tab === "dean" ? "Dean's Message" : "Vision & Mission"}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-lg border border-gray-100">
          {activeTab === "about" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-6 text-gray-700 text-[15.5px] leading-relaxed text-justify">
                <p>
                  The School of Law (SOL) has distinguished core faculty members from industry and academia, apart from many visiting professors, eminent researchers and teaching/research assistants. Faculty members of the School are actively involved in different domains of research and teaching.
                </p>
                <p>
                  School of Law has a team of faculty members with rich experience in research, industry and academics. The team members are handpicked from reputed institutions on the basis of their expertise in the different domains of Law. The unique blend of undergraduate and graduate research emphasized within our faculty provides a broader foundation and grasp of the multifaceted problems faced today by all members of our society.
                </p>
              </div>
              <div className="lg:col-span-1">
                <div className="bg-[#f8f9fa] rounded-2xl p-6 border border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">School Highlights</h3>
                  <ul className="space-y-3 text-[14px] text-gray-600">
                    <li className="flex items-start gap-2"><span className="text-[#f58220] mt-0.5">●</span> Moot Court Sessions</li>
                    <li className="flex items-start gap-2"><span className="text-[#f58220] mt-0.5">●</span> Legal Aid Clinics</li>
                    <li className="flex items-start gap-2"><span className="text-[#f58220] mt-0.5">●</span> Industry Internships</li>
                    <li className="flex items-start gap-2"><span className="text-[#f58220] mt-0.5">●</span> Guest Lectures by Judges</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === "dean" && (
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="w-[200px] h-[240px] rounded-2xl overflow-hidden shadow-md shrink-0 border-4 border-white">
                <img 
                  src="/faculties/amit-choudhary.jpg" 
                  alt="Dr. Amit Choudhary" 
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://via.placeholder.com/200x240?text=Dean";
                  }}
                />
              </div>
              <div>
                <Quote size={36} className="text-[#f58220] mb-3" />
                <p className="text-gray-700 text-[16px] italic leading-relaxed mb-4">
                  "Education is the best friend. An educated person is respected everywhere."
                </p>
                <p className="text-gray-600 text-[15px] leading-relaxed">
                  The School of Law is committed to academic excellence, with special focus on teaching-learning process, research and holistic development. The school provides multi-disciplinary and inter-disciplinary competence and leadership to its students.
                </p>
                <h3 className="text-lg font-bold text-gray-900 mt-6">DR. AMIT CHOUDHARY</h3>
                <p className="text-sm text-[#f58220] font-semibold">Dean, School of Law</p>
              </div>
            </div>
          )}

          {activeTab === "vision" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-[#f0f4f8] rounded-2xl p-6">
                <h3 className="text-xl font-bold text-[#0a1f44] mb-3">Our Vision</h3>
                <p className="text-gray-600 text-[15px] leading-relaxed">
                  To be a globally recognized centre of legal education, producing competent and ethical legal professionals who contribute to the justice system and society at large.
                </p>
              </div>
              <div className="bg-[#f0f4f8] rounded-2xl p-6">
                <h3 className="text-xl font-bold text-[#0a1f44] mb-3">Our Mission</h3>
                <p className="text-gray-600 text-[15px] leading-relaxed">
                  To provide quality legal education through innovative teaching methodologies, practical training, and research, while inculcating professional ethics and social responsibility in our students.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

              {/* === 4. PROGRAMMES & DEPARTMENTS (With Cursor Pointer & Arrow) === */}
      <div className="w-full max-w-[1300px] mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          
          {/* LEFT: Programmes */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-[#f58220] text-xs font-bold uppercase tracking-widest mb-1">Explore</p>
                <h2 className="text-2xl font-extrabold text-[#0a1f44]">Programmes</h2>
              </div>
            </div>

            <div className="flex-1 bg-white rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-gray-100">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "BBA-LLB",
                  "Ph.D (Law)",
                  "LL.M with Criminal Law",
                  "LL.M with Business Law",
                  "LL.B",
                  "BA.LL.B",
                ].map((prog, idx) => (
                  <Link 
  to="/schools/school-of-law/programmes"
                    key={idx} 
                    className="group flex items-center gap-3 p-4 rounded-xl border border-gray-100 bg-[#f8fafc] hover:bg-white hover:shadow-md hover:border-[#f58220]/30 transition-all duration-300 cursor-pointer"
                  >
                    <div className="bg-gradient-to-br from-[#f58220] to-[#e06d10] text-white p-2.5 rounded-lg shrink-0">
                      <GraduationCap size={18} />
                    </div>
                    <h3 className="font-bold text-[#0a1f44] text-[14px] leading-tight flex-1">{prog}</h3>
                    {/* Arrow on hover */}
                    <ArrowRight 
                      size={16} 
                      className="text-[#f58220] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" 
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Departments */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-[#f58220] text-xs font-bold uppercase tracking-widest mb-1">Academics</p>
                <h2 className="text-2xl font-extrabold text-[#0a1f44]">Departments</h2>
              </div>
            </div>

           <Link 
  to="/schools/school-of-law/departments"
              className="flex-1 bg-gradient-to-br from-[#0a1f44] to-[#1a3a7a] rounded-2xl p-8 shadow-[0_4px_20px_rgba(10,31,68,0.25)] flex flex-col justify-center relative overflow-hidden group cursor-pointer hover:shadow-[0_8px_30px_rgba(10,31,68,0.35)] transition-all duration-300"
            >
              {/* Decorative circles */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full"></div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#f58220]/10 rounded-full"></div>

              <div className="relative z-10 flex items-start justify-between">
                <div>
                  <div className="bg-[#f58220] text-white p-3.5 rounded-xl w-max mb-5 shadow-lg">
                    <Building2 size={28} />
                  </div>
                  <h3 className="text-2xl font-extrabold text-white leading-tight mb-3">
                    Department of Law
                  </h3>
                  <p className="text-white/70 text-[15px] leading-relaxed">
                    Dedicated to legal education, research, and practical training through moot courts, legal aid clinics, and industry internships.
                  </p>
                </div>

                {/* Arrow Icon */}
                <div className="bg-white/10 text-white p-3 rounded-full group-hover:bg-[#f58220] transition-all duration-300 shrink-0 mt-1">
                  <ArrowRight size={20} className="group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </Link>
          </div>

        </div>
      </div>


      {/* === 6. RECRUITERS (Infinite Marquee Style with Logos) === */}
      <div className="w-full bg-[#f0f4f8] py-14 overflow-hidden">
        <div className="max-w-[1300px] mx-auto px-6 mb-6">
          <h2 className="text-2xl font-extrabold text-[#0a1f44]">Our Recruiters</h2>
        </div>
        
        {/* Infinite Marquee Container */}
        <div className="relative w-full overflow-hidden">
          <div className="flex gap-6 animate-marquee-left w-max">
            {/* Original set */}
            {recruiters.map((rec, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-xl px-6 py-4 shadow-sm border border-gray-100 shrink-0 flex items-center justify-center min-w-[160px] h-[80px]"
              >
                <img 
                  src={rec.logo} 
                  alt={rec.name} 
                  className="max-h-[50px] max-w-[120px] object-contain"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://via.placeholder.com/120x50?text=${rec.name}`;
                  }}
                />
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {recruiters.map((rec, idx) => (
              <div 
                key={`dup-${idx}`} 
                className="bg-white rounded-xl px-6 py-4 shadow-sm border border-gray-100 shrink-0 flex items-center justify-center min-w-[160px] h-[80px]"
              >
                <img 
                  src={rec.logo} 
                  alt={rec.name} 
                  className="max-h-[50px] max-w-[120px] object-contain"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://via.placeholder.com/120x50?text=${rec.name}`;
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

            {/* === 7. GALLERY SECTION (Split Layout) === */}
      <div className="w-full bg-[#0a1f44] py-16">
        <div className="max-w-[1400px] mx-auto px-6">
          
          {/* Photos Slider — Split Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
            
            {/* Left Side: Heading + Buttons */}
            <div className="lg:col-span-4">
              <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-[1.1] tracking-tight mb-6">
                Photo <br /> Gallery
              </h2>
              <p className="text-white/60 text-[15px] leading-relaxed mb-8 max-w-sm">
                Glimpses from the School of Law campus and events.
              </p>

              {/* Buttons Row */}
              <div className="flex items-center gap-4">
                <button className="photo-prev w-12 h-12 rounded-full border border-white/30 text-white flex items-center justify-center hover:bg-[#f58220] hover:border-[#f58220] transition">
                  <ChevronLeft size={20} />
                </button>
                <button className="photo-next w-12 h-12 rounded-full border border-white/30 text-white flex items-center justify-center hover:bg-[#f58220] hover:border-[#f58220] transition">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            {/* Right Side: Slider Cards */}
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
                {[
                  "/schools/law/photo1.jpg",
                  "/schools/law/photo2.jpg",
                  "/schools/law/photo3.jpg",
                  "/schools/law/photo4.jpg",
                  "/schools/law/photo5.jpg",
                  "/schools/law/photo6.jpg",
                ].map((photo, idx) => (
                  <SwiperSlide key={idx}>
                    <div className="rounded-2xl overflow-hidden shadow-lg border border-white/10 bg-black group cursor-pointer">
                      
                      {/* Image Area */}
                      <div className="relative h-[220px] overflow-hidden">
                        <img 
                          src={photo} 
                          alt={`School of Law Photo ${idx + 1}`} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://via.placeholder.com/500x300?text=School+Photo";
                          }}
                        />
                       
                      </div>

                      {/* Bottom Dark Info */}
                      <div className="bg-[#0a0f1a] p-5">
                        <p className="text-[#f58220] text-[11px] font-bold uppercase tracking-widest mb-1">
                          Campus Life
                        </p>
                        <h3 className="text-white font-bold text-lg leading-tight">
                          School of Law
                        </h3>
                      </div>

                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

          </div>

          {/* Videos Slider — same split layout */}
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
                {[
                  { title: "#MonadUniversity Orientation Program", thumb: "/schools/law/video1.jpg", duration: "4:32" },
                  { title: "#PPC2022 Pariksha Pe Charcha", thumb: "/schools/law/video2.jpg", duration: "12:15" },
                  { title: "Law School Moot Court Final", thumb: "/schools/law/video3.jpg", duration: "8:20" },
                  { title: "Legal Aid Camp Highlights", thumb: "/schools/law/video4.jpg", duration: "6:10" },
                  { title: "Constitutional Law Lecture", thumb: "/schools/law/video5.jpg", duration: "15:45" },
                  { title: "Student Achievements 2024", thumb: "/schools/law/video6.jpg", duration: "3:50" },
                ].map((vid, idx) => (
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
                          {vid.duration}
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

    </div>
  );
}