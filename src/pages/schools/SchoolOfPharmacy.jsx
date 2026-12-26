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
  slug: "school-of-pharmacy",
  name: "School of Pharmacy",
  heroTitle: "School of Pharmacy",
  tagline: "Advancing pharmaceutical education and research for healthier communities.",
  heroImage: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=1200&auto=format&fit=crop",
  since: "2013",
  alumni: "2500+",
  programmesCount: "04",
  aboutParagraphs: [
    "The School of Pharmacy offers comprehensive programmes in pharmaceutical sciences, clinical pharmacy and drug research.",
    "With modern laboratories, industry partnerships and clinical exposure, we prepare students for successful careers in pharmacy practice and research.",
  ],
  highlights: ["Modern Pharma Labs", "Clinical Training", "Industry Collaborations", "Research Opportunities"],
  dean: {
    photo: "/faculties/pharmacy-dean.jpg",
    name: "Dr. Neha Bansal",
    quote: "Pharmacy is the science of healing — every formulation can change a life.",
    message: "We are dedicated to producing competent pharmacists and pharmaceutical scientists who serve society with integrity.",
  },
  vision: "To be a leading institution in pharmaceutical education and research, producing skilled pharmacy professionals.",
  mission: "To provide quality pharmacy education through innovative teaching, research and clinical practice.",
  programmes: [
    { name: "D.Pharm", duration: "2 Years", level: "Diploma", desc: "Diploma in Pharmacy for pharmacy practice and community pharmacy.", eligibility: "10+2 with Science (PCB/PCM)", seats: "60" },
    { name: "B.Pharm", duration: "4 Years", level: "Undergraduate", desc: "Bachelor of Pharmacy covering pharmaceutics, pharmacology and pharmacognosy.", eligibility: "10+2 with PCB/PCM, 50% marks", seats: "100" },
    { name: "M.Pharm", duration: "2 Years", level: "Postgraduate", desc: "Master of Pharmacy with specializations in pharmaceutics, pharmacology and pharmaceutical analysis.", eligibility: "B.Pharm with 50% marks", seats: "40" },
    { name: "Ph.D (Pharmacy)", duration: "3+ Years", level: "Doctoral", desc: "Research programme in pharmaceutical sciences and drug development.", eligibility: "M.Pharm with 55% marks", seats: "15" },
  ],
  departments: [
    { name: "Department of Pharmaceutics", desc: "Formulation development, drug delivery systems and industrial pharmacy." },
    { name: "Department of Pharmacology", desc: "Drug action, toxicology and clinical pharmacology." },
    { name: "Department of Pharmaceutical Chemistry", desc: "Medicinal chemistry, drug design and analysis." },
  ],
};

export default function SchoolOfPharmacy() {
  const quickFacts = [
    { value: "58", label: "Acres Campus", icon: MapPin, color: "from-blue-500 to-blue-700" },
    { value: "80%", label: "Placement Average", icon: Briefcase, color: "from-orange-500 to-orange-700" },
    { value: "04", label: "Programmes Offered", icon: GraduationCap, color: "from-purple-500 to-purple-700" },
    { value: "1600+", label: "Students", icon: Users, color: "from-green-500 to-green-700" },
    { value: "2500+", label: "Alumni Base", icon: Award, color: "from-red-500 to-red-700" },
  ];

  return (
    <div className="w-full bg-[#f0f4f8] pb-0">
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 pt-[120px] md:pt-[135px]">
        <div className="relative w-full rounded-[2.5rem] overflow-hidden shadow-2xl bg-white flex flex-col lg:flex-row">
          <div className="relative z-10 w-full lg:w-[45%] bg-gradient-to-br from-[#0a2e3d] via-[#0e4a5c] to-[#13667a] text-white p-10 md:p-16 flex flex-col justify-center">
            <span className="inline-block bg-[#f58220]/20 text-[#f58220] border border-[#f58220]/30 text-[11px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6 w-max">
              Pharmacy Excellence
            </span>
            <h1 className="text-4xl md:text-[60px] font-extrabold leading-[1.05] tracking-tight mb-6">
              School of <br /> Pharmacy
            </h1>
            <p className="text-white/80 text-[16px] md:text-[18px] leading-relaxed mb-8 max-w-md">{config.tagline}</p>
            <div className="flex flex-wrap gap-4">
              <Link to="/schools/school-of-pharmacy/programmes" className="inline-flex items-center gap-2 bg-[#f58220] text-white px-7 py-3 rounded-full font-bold text-sm hover:bg-orange-600 transition shadow-lg">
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

      <div className="w-full max-w-[1300px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="flex flex-col">
            <div className="mb-6">
              <p className="text-[#f58220] text-xs font-bold uppercase tracking-widest mb-1">Explore</p>
              <h2 className="text-2xl font-extrabold text-[#0a1f44]">Pharmacy Programmes</h2>
            </div>
            <div className="flex-1 bg-white rounded-2xl p-6 shadow border border-gray-100">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {config.programmes.map((prog, idx) => (
                  <Link to="/schools/school-of-pharmacy/programmes" key={idx} className="group flex items-center gap-3 p-4 rounded-xl border border-gray-100 bg-[#f8fafc] hover:bg-white hover:shadow-md hover:border-[#f58220]/30 transition-all">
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
              <h2 className="text-2xl font-extrabold text-[#0a1f44]">Pharmacy Departments</h2>
            </div>
            <Link to="/schools/school-of-pharmacy/departments" className="flex-1 bg-gradient-to-br from-[#0a2e3d] to-[#13667a] rounded-2xl p-8 shadow flex flex-col justify-center relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full"></div>
              <div className="relative z-10 flex items-start justify-between">
                <div>
                  <div className="bg-[#f58220] text-white p-3.5 rounded-xl w-max mb-5 shadow-lg"><Building2 size={28} /></div>
                  <h3 className="text-2xl font-extrabold text-white leading-tight mb-3">Department of Pharmacy</h3>
                  <p className="text-white/70 text-[15px] leading-relaxed">Pharmaceutics, pharmacology and pharmaceutical chemistry.</p>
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
    "/schools/school-of-pharmacy/photo1.jpg",
    "/schools/school-of-pharmacy/photo2.jpg",
    "/schools/school-of-pharmacy/photo3.jpg",
    "/schools/school-of-pharmacy/photo4.jpg",
    "/schools/school-of-pharmacy/photo5.jpg",
    "/schools/school-of-pharmacy/photo6.jpg",
  ]}
  videos={[
    { title: "Pharmacy Orientation Program", thumb: "/schools/school-of-pharmacy/video1.jpg", duration: "4:32" },
    { title: "Lab Highlights", thumb: "/schools/school-of-pharmacy/video2.jpg", duration: "8:15" },
    { title: "Clinical Training", thumb: "/schools/school-of-pharmacy/video3.jpg", duration: "6:10" },
    { title: "Student Achievements", thumb: "/schools/school-of-pharmacy/video4.jpg", duration: "3:50" },
  ]}
/>



  
    </div>
  );
}

export function SchoolOfPharmacyLayout() { return <SchoolLayout config={config} />; }
export function PharmacyAbout() { return <SchoolAbout config={config} />; }
export function PharmacyDean() { return <SchoolDean config={config} />; }
export function PharmacyVision() { return <SchoolVision config={config} />; }
export function PharmacyProgrammes() { return <SchoolProgrammes config={config} />; }
export function PharmacyDepartments() { return <SchoolDepartments config={config} />; }
export function PharmacyPhotoGallery() { return <SchoolPhotoGallery config={config} />; }
export function PharmacyVideoGallery() { return <SchoolVideoGallery config={config} />; }