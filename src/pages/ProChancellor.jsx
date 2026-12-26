import { ArrowLeft, Quote, GraduationCap, Globe, Users } from "lucide-react";
import { Link } from "react-router-dom";

export default function ProChancellor() {
  return (
    <div className="w-full bg-[#f8f9fa] pt-[130px] pb-20">
      
      

      {/* 2. MAIN CONTENT CONTAINER */}
      <div className="max-w-[1300px] mx-auto px-6 py-6">
        <div className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 overflow-hidden">
          
          <div className="flex flex-col lg:flex-row">
            
            {/* LEFT SIDE: Image & Name Card */}
            <div className="w-full lg:w-[35%] bg-[#0059a3] text-white p-8 md:p-12 flex flex-col justify-between relative overflow-hidden">
              
              {/* Decorative Circle */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
              <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#e60000]/20 rounded-full blur-2xl pointer-events-none"></div>

              <div className="relative z-10">
                {/* Photo Frame */}
                <div className="w-full aspect-[4/5] rounded-2xl overflow-hidden border-4 border-white/20 shadow-xl mb-8 bg-gray-200">
                  <img 
                    src="/prochancellor.jpg" 
                    alt="Prof.(Dr.) N.K Singh" 
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Name & Designation */}
                <h1 className="text-3xl font-extrabold leading-tight mb-2">
                  Prof.(Dr.) N.K Singh
                </h1>
                <p className="text-[#f58220] text-lg font-bold tracking-wide uppercase">
                  Pro-Chancellor
                </p>
                <p className="text-white/80 text-sm mt-1">
                  Monad University, Hapur
                </p>
              </div>

              {/* Small Badge at bottom */}
              <div className="relative z-10 mt-10 pt-6 border-t border-white/20 flex items-center gap-3">
                <div className="bg-white/10 p-2.5 rounded-lg">
                  <GraduationCap size={24} className="text-[#f58220]" />
                </div>
                <div>
                  <p className="text-xs text-white/70">Leadership</p>
                  <p className="font-semibold text-sm">Academic Excellence</p>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: Message Content */}
            <div className="w-full lg:w-[65%] p-8 md:p-14 flex flex-col justify-center">
              
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-1 bg-[#e60000] rounded-full"></div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
                  Message from the Pro Chancellor
                </h2>
              </div>

              <div className="space-y-6 text-gray-600 text-[16px] leading-relaxed text-justify">
                <p>
                  It is a matter of immense pleasure for me to be a part of the Monad University family as its Pro Chancellor. I take this opportunity of welcoming students coming from all parts of the India and Abroad, joining the university in undergraduate as well as postgraduate and Doctoral programmes. Most of such students have moved away from the folds of their family and nation to another in their quest of knowledge.
                </p>
                <p>
                  The main objective of the University is to provide higher education of global standards and hence, all the programs are designed to meet international standards. Highly experienced and qualified faculty members, continuously engaged in the maintenance and enhancement of studentcentric learning environment through innovative pedagogy, form the backbone of the University.
                </p>
                <p>
                  We are planning to established International Intern programs and Semester exchanges and accreditations. Our plan is to establish centre for excellencies in Academics and Research in collaboration with lead centres from India and abroad. We are developing an environment for our students to have international exposure.
                </p>
              </div>

              {/* Highlight Quote Box */}
              <div className="mt-10 bg-[#f8f9fa] border-l-4 border-[#f58220] p-6 md:p-8 rounded-r-2xl relative">
                <Quote className="absolute top-4 right-4 text-gray-200" size={48} />
                <p className="text-gray-800 font-semibold text-[17px] md:text-[18px] leading-relaxed relative z-10">
                  "I, wish and assure you, on behalf of the University family, that we will help you pursue your objectives of life under the varied social, cultural and economic environment and make the University family proud of your attainments."
                </p>
              </div>

              {/* Bottom Mini Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10 pt-8 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-50 text-[#0059a3] p-2 rounded-lg"><Globe size={20} /></div>
                  <span className="text-sm font-semibold text-gray-700">Global Standards</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-red-50 text-[#e60000] p-2 rounded-lg"><Users size={20} /></div>
                  <span className="text-sm font-semibold text-gray-700">Expert Faculty</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-orange-50 text-[#f58220] p-2 rounded-lg"><GraduationCap size={20} /></div>
                  <span className="text-sm font-semibold text-gray-700">Student Centric</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>

    </div>
  );
}