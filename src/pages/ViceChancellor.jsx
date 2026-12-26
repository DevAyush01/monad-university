import { Quote, GraduationCap, Globe, Users, BookOpen } from "lucide-react";

export default function ViceChancellor() {
  return (
    <div className="w-full bg-[#f8f9fa] pt-[130px] pb-20">
      
      {/* MAIN CONTENT CONTAINER */}
      <div className="max-w-[1300px] mx-auto px-6 py-8" >
        <div className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 overflow-hidden">
          
          <div className="flex flex-col lg:flex-row">
            
            {/* LEFT SIDE: Image & Name Card */}
            <div className="w-full lg:w-[35%] bg-[#0059a3] text-white p-8 md:p-12 flex flex-col justify-between relative overflow-hidden">
              
              {/* Decorative Circles */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
              <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#e60000]/20 rounded-full blur-2xl pointer-events-none"></div>

              <div className="relative z-10">
                {/* Photo Frame */}
                <div className="w-full aspect-[4/5] rounded-2xl overflow-hidden border-4 border-white/20 shadow-xl mb-8 bg-gray-200">
                  <img 
                    src="/vc.png" 
                    alt="Prof.(Dr.) Muhammad Javed" 
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Name & Designation */}
                <h1 className="text-3xl font-extrabold leading-tight mb-2">
                  Prof.(Dr.) Muhammad Javed
                </h1>
                <p className="text-[#f58220] text-lg font-bold tracking-wide uppercase">
                  Vice Chancellor
                </p>
                <p className="text-white/80 text-sm mt-1">
                  Monad University, Hapur
                </p>
              </div>

              {/* Bottom Badge */}
              <div className="relative z-10 mt-10 pt-6 border-t border-white/20 flex items-center gap-3">
                <div className="bg-white/10 p-2.5 rounded-lg">
                  <BookOpen size={24} className="text-[#f58220]" />
                </div>
                <div>
                  <p className="text-xs text-white/70">Leadership</p>
                  <p className="font-semibold text-sm">Vision & Innovation</p>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: Message Content */}
            <div className="w-full lg:w-[65%] p-8 md:p-14 flex flex-col justify-center">
              
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-1 bg-[#e60000] rounded-full"></div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
                  Message from the Vice Chancellor
                </h2>
              </div>

              <div className="space-y-6 text-gray-600 text-[16px] leading-relaxed text-justify">
                <p>
                  Keeping in mind the quality and advances in the education sector, the need for a contemporary university, generating budding professionals, was inevitable. Monad University has been established to meet this very challenge. Led by experienced management with established credentials in technical education, it is a University with a difference.
                </p>
                <p>
                  Our focus is to instill professional, moral and intellectual values in the youth. The unique approach starts with close linkage with industry and its participation. The curriculum is based on inputs from industry by professionals who have expert practical know-how. Research plays a vital role in any University. Faculties with the same vision will be there for you at every step of your journey. Research and consultancy will be incentivized.
                </p>
                <p>
                  To conclude, the Monad University will bear the responsibility of developing skilled professionals spanning over different disciplines that are fine citizens and contribute to the society constructively.
                </p>
              </div>

              {/* Highlight Quote Box */}
              <div className="mt-10 bg-[#f8f9fa] border-l-4 border-[#f58220] p-6 md:p-8 rounded-r-2xl relative">
                <Quote className="absolute top-4 right-4 text-gray-200" size={48} />
                <p className="text-gray-900 font-bold text-[20px] md:text-[22px] leading-relaxed relative z-10">
                  "I wish for your bright future !!"
                </p>
              </div>

              {/* Bottom Mini Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10 pt-8 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-50 text-[#0059a3] p-2 rounded-lg"><Globe size={20} /></div>
                  <span className="text-sm font-semibold text-gray-700">Industry Linkage</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-red-50 text-[#e60000] p-2 rounded-lg"><Users size={20} /></div>
                  <span className="text-sm font-semibold text-gray-700">Skilled Professionals</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-orange-50 text-[#f58220] p-2 rounded-lg"><GraduationCap size={20} /></div>
                  <span className="text-sm font-semibold text-gray-700">Research Focused</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>

    </div>
  );
}