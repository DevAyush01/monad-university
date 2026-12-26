import { useState } from "react";
import { BookOpen, GraduationCap, Search, ArrowRight } from "lucide-react";
import { coursesData } from "../components/data/courseData";
import { Link } from "react-router-dom";

export default function Programs() {
  const [activeTab, setActiveTab] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");

  // Search filter logic
  const filteredSchools = coursesData.map(school => ({
    ...school,
    courses: school.courses.filter(course =>
      course.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(school => school.courses.length > 0 || school.school.toLowerCase().includes(searchTerm.toLowerCase()));

  const activeSchool = filteredSchools[activeTab] || filteredSchools[0];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER (Bigger, Premium, Reliable Image) === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 py-6 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[55vh] md:h-[70vh] flex items-center rounded-[2.5rem] overflow-hidden shadow-2xl bg-[#003e7e]">
          
          {/* Background Image with Fallback & Slow Zoom */}
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg?auto=compress&cs=tinysrgb&w=1600" 
              alt="Monad University Programs" 
              onError={(e) => {
                e.target.src = "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1600&auto=format&fit=crop";
              }}
              className="w-full h-full object-cover object-center scale-105 hover:scale-100 transition-transform duration-1000"
            />
            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30"></div>
          </div>

          {/* Decorative Circle */}

          {/* Content Container */}
          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              
              {/* Tag */}
              <span className="bg-white/15 backdrop-blur-md border border-white/20 text-white text-[12px] font-semibold tracking-wider uppercase px-4 py-1.5 rounded-full inline-block mb-5">
                Academic Offerings
              </span>

              {/* Heading */}
              <h1 className="text-4xl md:text-[72px] font-extrabold text-white leading-[1.05] tracking-tight mb-6">
                Explore <br /> Programs
              </h1>
              
              {/* Description with Red Left Border */}
              <div className="border-l-[4px] border-[#e60000] pl-6 py-1 mb-9">
                <p className="text-white/90 text-[16px] md:text-[20px] leading-relaxed max-w-[600px]">
                  Discover a wide range of undergraduate, postgraduate, and doctoral programs across diverse disciplines at Monad University.
                </p>
              </div>

              {/* Button + Total Programs Counter */}
              <div className="flex flex-wrap items-center gap-8">
                <button className="flex items-center gap-2 bg-[#e60000] text-white pl-7 pr-2 py-3 rounded-full font-bold text-[16px] hover:bg-red-700 transition-all shadow-lg shadow-red-900/30 group">
                  APPLY NOW
                  <div className="bg-white text-[#e60000] rounded-full p-2 ml-2 group-hover:translate-x-1 transition-transform">
                    <ArrowRight size={18} />
                  </div>
                </button>

                <div className="flex items-center gap-4 text-white bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20">
                  <GraduationCap size={36} className="text-[#f58220]" />
                  <div>
                    <p className="text-3xl font-extrabold leading-none">{coursesData.reduce((acc, curr) => acc + curr.courses.length, 0)}+</p>
                    <p className="text-xs text-white/80 uppercase tracking-wider mt-1">Total Programs</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* === 2. SEARCH BAR === */}
      <div className="max-w-[1400px] mx-auto px-6 mb-10">
        <div className="relative max-w-xl mx-auto">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={22} />
          <input 
            type="text" 
            placeholder="Search for a program (e.g., B.Tech, MBA, Law)..." 
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setActiveTab(0);
            }}
            className="w-full bg-white border border-gray-200 rounded-full py-4 pl-14 pr-6 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#0059a3] shadow-md text-[16px]"
          />
        </div>
      </div>

      {/* === 3. MAIN CONTENT: TABS + COURSES === */}
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="bg-white rounded-[2.5rem] p-6 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-14">
            
            {/* LEFT: Schools List (Tabs) */}
            <div className="w-full lg:w-[35%] flex flex-col space-y-2 border-b lg:border-b-0 lg:border-r border-gray-100 pb-6 lg:pb-0 lg:pr-10">
              <h3 className="text-[20px] font-extrabold text-gray-900 mb-3">Schools & Departments</h3>
              {filteredSchools.map((school, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`text-left px-5 py-3.5 rounded-xl font-semibold transition-all duration-200 flex items-center justify-between group ${
                    activeTab === index 
                      ? "bg-[#0059a3] text-white shadow-lg shadow-blue-900/20" 
                      : "text-gray-600 hover:bg-gray-50 hover:text-[#0059a3]"
                  }`}
                >
                  <span className="text-[15px]">{school.school}</span>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${
                    activeTab === index ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"
                  }`}>
                    {school.courses.length}
                  </span>
                </button>
              ))}
            </div>

            {/* RIGHT: Courses of Selected School */}
            <div className="w-full lg:w-[65%]">
              {activeSchool ? (
                <div>
                  <div className="flex items-center gap-4 mb-6 pb-5 border-b border-gray-100">
                    <div className="bg-[#e60000] p-3 rounded-xl text-white shadow-md">
                      <BookOpen size={24} />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900">
                      {activeSchool.school}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
                    {activeSchool.courses.map((course, cIdx) => (
                      <Link 
                        key={cIdx} 
                        to="/admission"
                        className="flex items-start gap-3 p-3.5 rounded-xl hover:bg-gray-50 transition-colors group"
                      >
                        <span className="text-[#e60000] mt-1.5 text-[10px] group-hover:scale-150 transition-transform">●</span>
                        <span className="text-gray-700 text-[15.5px] font-medium leading-snug group-hover:text-[#e60000] transition-colors">
                          {course}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                  <p className="text-gray-400 text-lg mb-2">No programs found for "{searchTerm}"</p>
                  <button onClick={() => setSearchTerm("")} className="text-[#0059a3] font-semibold hover:underline">
                    Clear Search
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}