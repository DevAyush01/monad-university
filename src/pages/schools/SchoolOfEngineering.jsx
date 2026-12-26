import { Link } from "react-router-dom";
import {
  ArrowRight, GraduationCap, Building2, MapPin, Users, Award, Briefcase,
} from "lucide-react";
import {
  SchoolLayout, SchoolAbout, SchoolDean, SchoolVision, SchoolProgrammes,
  SchoolDepartments, SchoolPhotoGallery, SchoolVideoGallery,
} from "./shared/SchoolTemplate";

import SchoolMainGallery from "./shared/SchoolMainGallery";


const config = {
  slug: "school-of-engineering",
  name: "School of Engineering & Technology",
  heroTitle: "School of Engineering & Technology",
  tagline: "Building future engineers with innovation, research and industry-ready skills.",
  heroImage: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=1200&auto=format&fit=crop",
  since: "2008",
  alumni: "12000+",
  programmesCount: "10",
  aboutParagraphs: [
    "The School of Engineering & Technology offers cutting-edge programmes in engineering and technology, with state-of-the-art labs and industry-aligned curriculum.",
    "Our faculty and industry partnerships ensure students gain practical skills and global exposure.",
  ],
  highlights: ["Modern Labs", "Industry Collaborations", "Research Projects", "Placement Support"],
  dean: {
    photo: "/faculties/engineering-dean.jpg",
    name: "Dr. Anil Verma",
    quote: "Engineering is the art of turning imagination into reality.",
    message: "We are committed to producing engineers who can solve real-world problems with innovation and responsibility.",
  },
  vision: "To be a premier engineering institution producing globally competent engineers and technologists.",
  mission: "To deliver quality technical education through research, innovation and industry collaboration.",
  programmes: [
    { name: "B.Tech (CSE)", duration: "4 Years", level: "Undergraduate", desc: "Computer Science & Engineering with focus on software, AI and systems.", eligibility: "10+2 with PCM, 50% marks", seats: "180" },
    { name: "B.Tech (ECE)", duration: "4 Years", level: "Undergraduate", desc: "Electronics and Communication Engineering.", eligibility: "10+2 with PCM, 50% marks", seats: "120" },
    { name: "B.Tech (ME)", duration: "4 Years", level: "Undergraduate", desc: "Mechanical Engineering with modern manufacturing and design.", eligibility: "10+2 with PCM, 50% marks", seats: "120" },
    { name: "B.Tech (CE)", duration: "4 Years", level: "Undergraduate", desc: "Civil Engineering with infrastructure and construction focus.", eligibility: "10+2 with PCM, 50% marks", seats: "120" },
    { name: "M.Tech (CSE)", duration: "2 Years", level: "Postgraduate", desc: "Advanced studies in computer science and engineering.", eligibility: "B.Tech with 50% marks", seats: "40" },
    { name: "Ph.D (Engineering)", duration: "3+ Years", level: "Doctoral", desc: "Research programme in engineering domains.", eligibility: "M.Tech with 55% marks", seats: "20" },
  ],
  departments: [
    { name: "Department of Computer Science", desc: "Software engineering, AI, data science and cyber security." },
    { name: "Department of Electronics", desc: "VLSI, embedded systems and communication technology." },
    { name: "Department of Mechanical", desc: "Design, manufacturing and thermal engineering." },
    { name: "Department of Civil", desc: "Structures, transportation and environmental engineering." },
  ],
};

/* ---------- MAIN PAGE (Engineering ka apna alag design) ---------- */
export default function SchoolOfEngineering() {
  const quickFacts = [
    { value: "58", label: "Acres Campus", icon: MapPin, color: "from-blue-500 to-blue-700" },
    { value: "78%", label: "Placement Average", icon: Briefcase, color: "from-orange-500 to-orange-700" },
    { value: "10", label: "Programmes Offered", icon: GraduationCap, color: "from-purple-500 to-purple-700" },
    { value: "6500+", label: "Students", icon: Users, color: "from-green-500 to-green-700" },
    { value: "12000+", label: "Alumni Base", icon: Award, color: "from-red-500 to-red-700" },
  ];

  return (
    <div className="w-full bg-[#f0f4f8] pb-0">
      {/* Hero — blue/tech theme */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 pt-[120px] md:pt-[135px]">
        <div className="relative w-full rounded-[2.5rem] overflow-hidden shadow-2xl bg-white flex flex-col lg:flex-row">
          <div className="relative z-10 w-full lg:w-[45%] bg-gradient-to-br from-[#0b2545] via-[#13315c] to-[#1d4e89] text-white p-10 md:p-16 flex flex-col justify-center">
            <span className="inline-block bg-[#f58220]/20 text-[#f58220] border border-[#f58220]/30 text-[11px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6 w-max">
              Engineering Excellence
            </span>
            <h1 className="text-4xl md:text-[54px] font-extrabold leading-[1.05] tracking-tight mb-6">
              School of <br /> Engineering & <br /> Technology
            </h1>
            <p className="text-white/80 text-[16px] md:text-[18px] leading-relaxed mb-8 max-w-md">{config.tagline}</p>
            <div className="flex flex-wrap gap-4">
              <Link to="/schools/school-of-engineering-and-technology/programmes" className="inline-flex items-center gap-2 bg-[#f58220] text-white px-7 py-3 rounded-full font-bold text-sm hover:bg-orange-600 transition shadow-lg">
                Explore Programmes <ArrowRight size={18} />
              </Link>
              <Link to="/admission/online-form" className="inline-flex items-center gap-2 border border-white/30 text-white px-7 py-3 rounded-full font-bold text-sm hover:bg-white/10 transition">
                Apply Now
              </Link>
            </div>
          </div>
          <div className="relative w-full lg:w-[55%] h-[350px] lg:h-auto">
            <img src={config.heroImage} alt={config.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 flex items-center justify-between shadow-xl">
              <div><p className="text-xs text-gray-500 uppercase tracking-wider">Since</p><p className="text-2xl font-extrabold text-[#0a1f44]">{config.since}</p></div>
              <div className="h-10 w-px bg-gray-200"></div>
              <div><p className="text-xs text-gray-500 uppercase tracking-wider">Alumni</p><p className="text-2xl font-extrabold text-[#f58220]">{config.alumni}</p></div>
              <div className="h-10 w-px bg-gray-200"></div>
              <div><p className="text-xs text-gray-500 uppercase tracking-wider">Programmes</p><p className="text-2xl font-extrabold text-[#0a1f44]">{config.programmesCount}</p></div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Facts */}
      <div className="w-full max-w-[1300px] mx-auto px-6 -mt-8 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {quickFacts.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100 text-center hover:-translate-y-1 transition-all">
                <div className={`bg-gradient-to-br ${stat.color} text-white p-2.5 rounded-xl w-max mx-auto mb-3`}><Icon size={22} /></div>
                <p className="text-2xl font-extrabold text-gray-900">{stat.value}</p>
                <p className="text-xs text-gray-500 font-medium mt-1">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Programmes & Departments */}
      <div className="w-full max-w-[1300px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="flex flex-col">
            <div className="mb-6">
              <p className="text-[#f58220] text-xs font-bold uppercase tracking-widest mb-1">Explore</p>
              <h2 className="text-2xl font-extrabold text-[#0a1f44]">Engineering Programmes</h2>
            </div>
            <div className="flex-1 bg-white rounded-2xl p-6 shadow border border-gray-100">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {config.programmes.map((prog, idx) => (
                  <Link to="/schools/school-of-engineering-and-technology/programmes" key={idx} className="group flex items-center gap-3 p-4 rounded-xl border border-gray-100 bg-[#f8fafc] hover:bg-white hover:shadow-md hover:border-[#f58220]/30 transition-all">
                    <div className="bg-gradient-to-br from-[#f58220] to-[#e06d10] text-white p-2.5 rounded-lg shrink-0"><GraduationCap size={18} /></div>
                    <h3 className="font-bold text-[#0a1f44] text-[14px] leading-tight flex-1">{prog.name}</h3>
                    <ArrowRight size={16} className="text-[#f58220] opacity-0 group-hover:opacity-100 transition-all" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="flex flex-col">
            <div className="mb-6">
              <p className="text-[#f58220] text-xs font-bold uppercase tracking-widest mb-1">Academics</p>
              <h2 className="text-2xl font-extrabold text-[#0a1f44]">Engineering Departments</h2>
            </div>
            <Link to="/schools/school-of-engineering-and-technology/departments" className="flex-1 bg-gradient-to-br from-[#0b2545] to-[#1d4e89] rounded-2xl p-8 shadow flex flex-col justify-center relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full"></div>
              <div className="relative z-10 flex items-start justify-between">
                <div>
                  <div className="bg-[#f58220] text-white p-3.5 rounded-xl w-max mb-5 shadow-lg"><Building2 size={28} /></div>
                  <h3 className="text-2xl font-extrabold text-white leading-tight mb-3">Department of Engineering</h3>
                  <p className="text-white/70 text-[15px] leading-relaxed">CSE, ECE, ME, Civil — all under one roof.</p>
                </div>
                <div className="bg-white/10 text-white p-3 rounded-full group-hover:bg-[#f58220] transition-all"><ArrowRight size={20} /></div>
              </div>
            </Link>
          </div>
        </div>
      </div>

      <SchoolMainGallery
  slug={config.slug}
  schoolName={config.name}
  photos={[
    "/schools/school-of-engineering/photo1.jpg",
    "/schools/school-of-engineering/photo2.jpg",
    "/schools/school-of-engineering/photo3.jpg",
    "/schools/school-of-engineering/photo4.jpg",
    "/schools/school-of-engineering/photo5.jpg",
    "/schools/school-of-engineering/photo6.jpg",
  ]}
  videos={[
    { title: "Engineering Orientation Program", thumb: "/schools/school-of-engineering/video1.jpg", duration: "4:32" },
    { title: "Tech Fest Highlights", thumb: "/schools/school-of-engineering/video2.jpg", duration: "12:15" },
    { title: "Lab Tour", thumb: "/schools/school-of-engineering/video3.jpg", duration: "6:10" },
    { title: "Student Projects Showcase", thumb: "/schools/school-of-engineering/video4.jpg", duration: "8:20" },
  ]}
/>

    </div>
  );
}

/* ---------- LAYOUT + CONTENT ---------- */
export function SchoolOfEngineeringLayout() { return <SchoolLayout config={config} />; }
export function EngineeringAbout() { return <SchoolAbout config={config} />; }
export function EngineeringDean() { return <SchoolDean config={config} />; }
export function EngineeringVision() { return <SchoolVision config={config} />; }
export function EngineeringProgrammes() { return <SchoolProgrammes config={config} />; }
export function EngineeringDepartments() { return <SchoolDepartments config={config} />; }
export function EngineeringPhotoGallery() { return <SchoolPhotoGallery config={config} />; }
export function EngineeringVideoGallery() { return <SchoolVideoGallery config={config} />; }