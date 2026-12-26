import { ArrowRight, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

export default function LateralEntry() {
  const programs = ["Diploma", "B.Tech", "B.Pharma"];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1600&auto=format&fit=crop" 
              alt="Lateral Entry" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Admission Pathway
              </span>
              <h1 className="text-4xl md:text-[60px] font-bold text-white leading-[1.05] tracking-tight mb-6">
                Lateral Entry
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-8">
          
          <p className="text-gray-700 text-[16px] leading-relaxed text-justify">
            Monad University is accepting the students applications under the lateral entry scheme for various undergraduate & postgraduate programmes for the 2021-22 Academic Year. This is a great opportunity for the students to transfer into the Third / Fifth Semester of their programs & it is regulated as per university norms.
          </p>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <BookOpen className="text-[#0059a3]" size={24} />
              The university is offering Lateral Entry for the following academic programmes:
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {programs.map((prog, idx) => (
                <div key={idx} className="bg-[#f8f9fa] border border-gray-200 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
                  <span className="text-4xl font-extrabold text-[#0059a3] block mb-2">0{idx + 1}</span>
                  <h3 className="text-xl font-bold text-gray-900">{prog}</h3>
                </div>
              ))}
            </div>
          </div>


        </div>
      </div>
    </div>
  );
}