import { Info, User, Mail } from "lucide-react";

export default function RTI() {
  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1600&auto=format&fit=crop" 
              alt="RTI" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Right to Information
              </span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-tight mb-6">
                RTI
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT (White Box) === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          
          <div className="flex items-center gap-3 mb-8 pb-4 border-b border-gray-100">
            <div className="bg-orange-50 text-[#f58220] p-3 rounded-xl">
              <Info size={24} />
            </div>
            <h2 className="text-2xl font-bold text-[#f58220]">RTI</h2>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4 p-5 bg-[#f8f9fa] rounded-2xl border border-gray-200">
              <div className="bg-blue-50 text-[#0059a3] p-3 rounded-xl"><User size={24} /></div>
              <div>
                <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider mb-1">Central Public Information Officer (CPIO)</p>
                <p className="text-[17px] font-bold text-gray-900">Dr. Amit Chaudhary, Associate Professor</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 bg-[#f8f9fa] rounded-2xl border border-gray-200">
              <div className="bg-blue-50 text-[#0059a3] p-3 rounded-xl"><User size={24} /></div>
              <div>
                <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider mb-1">First Appellate Authority</p>
                <p className="text-[17px] font-bold text-gray-900">Dr. Pravin Kumar Chauhan, Associate Professor</p>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}