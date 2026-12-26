import { Award, CheckCircle2, Info } from "lucide-react";

export default function Scholarship() {
  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[45vh] md:h-[55vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1600&auto=format&fit=crop" 
              alt="Scholarship" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Financial Assistance
              </span>
              <h1 className="text-4xl md:text-[60px] font-bold text-white leading-[1.05] tracking-tight mb-6">
                Scholarship
              </h1>
              <div className="border-l-[4px] border-[#e60000] pl-6 py-1">
                <p className="text-white/95 text-[16px] md:text-[18px] leading-relaxed max-w-[600px]">
                  100% Scholarship for SC & ST Candidates. Monad University believes that money should not be an obstruction in the path of success for young, aspiring talented minds.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-8">
          
          <div className="flex items-center gap-3">
            <Award size={32} className="text-[#f58220]" />
            <h2 className="text-2xl font-bold text-gray-900">Scholarship Opportunities</h2>
          </div>

          <p className="text-gray-700 text-[16px] leading-relaxed text-justify">
            Right to Education is one of the fundamental rights of each & every Indian citizen, Monad University believes that money should not be an obstruction in the path of success for young, aspiring talented minds. Therefore, we extend Scholarships and Financial assistance to meritorious students based on their academic achievements.
          </p>

          <div className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-[#e60000] mb-4 flex items-center gap-2">
              <CheckCircle2 size={24} /> Key Highlights
            </h3>
            <ul className="space-y-3 text-gray-800 text-[16px] font-medium">
              <li className="flex items-start gap-2">
                <span className="text-[#e60000] mt-1">●</span>
                50% to 80% Scholarship available for eligible candidates*.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#e60000] mt-1">●</span>
                100% Scholarship for SC/ST Candidates*.
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-600 mt-4">
                <Info size={18} className="shrink-0 mt-0.5" />
                * Subject to State & University regulations.
              </li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}