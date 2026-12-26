import { useState } from "react";
import { ArrowRight, ArrowLeft, BookOpen } from "lucide-react";
import { coursesData } from "../data/courseData"; 

export default function CoursesSection() {
  const [activeTab, setActiveTab] = useState(0);

  // Next/Prev buttons ke liye functions
  const handleNext = () => {
    setActiveTab((prev) => (prev + 1) % coursesData.length);
  };

  const handlePrev = () => {
    setActiveTab((prev) => (prev - 1 + coursesData.length) % coursesData.length);
  };

  return (
    <div className="w-full bg-[#f5f6f7] py-0">
      <div className="max-w-[1500px] mx-auto px-4 md:px-0">
        
        {/* Main Container: Gap aur padding badha di hai */}
        <div className="bg-white rounded-[2.5rem] p-10 md:p-16 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100 flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* 1. LEFT SIDE (35% Width) */}
          <div className="w-full lg:w-[35%] flex flex-col justify-between">
            <div>
              <h2 className="text-[3rem] md:text-[4rem] font-black text-gray-900 leading-[1.05] mb-6 tracking-tight">
                Shape Your Future with Our Academic Programs
              </h2>
              <p className="text-gray-500 mb-8 text-[17px] leading-relaxed max-w-md">
                Choose from a wide range of undergraduate, postgraduate, and doctoral programs across various disciplines.
              </p>
            </div>
            
            {/* Buttons Row */}
            <div className="flex items-center gap-4 mt-8 lg:mt-0">
              <button className="flex cursor-pointer items-center gap-3 bg-[#e60000] text-white pl-6 pr-2 py-2.5 rounded-full font-bold text-sm tracking-wide hover:bg-red-700 transition group">
                APPLY NOW
                <div className="bg-white text-[#e60000] rounded-full p-2 group-hover:translate-x-1 transition-transform">
                  <ArrowRight size={18} />
                </div>
              </button>
              
              {/* Circular Arrow Buttons */}
              <button onClick={handlePrev} className="border cursor-pointer border-gray-300 text-gray-500 hover:border-gray-800 hover:text-gray-800 rounded-full p-3 transition">
                <ArrowLeft size={20} />
              </button>
              <button onClick={handleNext} className="border border-gray-300 cursor-pointer text-gray-500 hover:border-gray-800 hover:text-gray-800 rounded-full p-3 transition">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>

          {/* 2. MIDDLE SIDE (List of Schools - Font size bada kiya) */}
          <div className="w-full lg:w-[30%] flex flex-col space-y-6">
            {coursesData.map((schoolData, index) => (
              <div 
                key={index}
                onClick={() => setActiveTab(index)}
                className="cursor-pointer group flex items-start gap-4"
              >
                <span className={`text-[14px] font-semibold mt-1 transition-colors ${
                  activeTab === index ? "text-[#e60000]" : "text-gray-300"
                }`}>
                  0{index + 1}
                </span>
                
                <h3 className={`text-[19px] font-bold transition-colors leading-tight ${
                  activeTab === index ? "text-[#e60000]" : "text-gray-700 group-hover:text-gray-900"
                }`}>
                  {schoolData.school}
                </h3>
              </div>
            ))}
          </div>

          {/* 3. RIGHT SIDE (Courses List - Fixed height) */}
          <div className="w-full lg:w-[35%]">
            <div className="bg-[#f4f6f8] rounded-[1.5rem] p-8 h-[550px] flex flex-col border border-gray-100/50">
              
              {/* Header */}
              <div className="flex items-start gap-4 mb-6 pb-6 border-b border-gray-200/60 shrink-0">
                <div className="bg-[#e60000] p-2.5 rounded-lg text-white shadow-sm shrink-0">
                  <BookOpen size={22} />
                </div>
                <h3 className="text-[21px] font-bold text-gray-900 leading-tight">
                  {coursesData[activeTab].school}
                </h3>
              </div>

              {/* Courses Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 overflow-y-auto pr-3 custom-scrollbar flex-1 content-start">
                {coursesData[activeTab].courses.map((course, cIndex) => (
                  <div key={cIndex} className="flex items-start gap-3">
                    <span className="text-[#e60000] mt-1.5 text-[8px]">●</span>
                    <span className="text-gray-700 text-[15px] leading-snug hover:text-[#e60000] cursor-pointer transition-colors">
                      {course}
                    </span>
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}