import { User, Mail, Phone, ArrowLeft } from "lucide-react";

export default function BoysHostelWarden() {
  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=1600&auto=format&fit=crop" 
              alt="Boys Hostel Warden" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Hostel Administration
              </span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-tight mb-6">
                Boys Hostel Warden
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT (White Box) === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          
          <div className="flex flex-col md:flex-row gap-10 items-center">
            
            {/* Photo */}
            <div className="w-[200px] h-[240px] rounded-2xl overflow-hidden shadow-md border border-gray-200 shrink-0">
              <img 
                src="/hostelWarden.jpeg" 
                alt="Mr. Nitin Kumar" 
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://via.placeholder.com/200x240?text=Photo";
                }}
              />
            </div>

            {/* Details */}
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-gray-900">Mr. Nitin Kumar</h2>
              <p className="text-xl font-bold text-[#f58220]">Warden</p>
              
              <div className="space-y-3 text-[15.5px]">
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-[#0059a3]" />
                  <a href="mailto:bh.warden@monad.edu.in" className="text-[#0059a3] font-semibold hover:underline">
                    bh.warden@monad.edu.in
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-[#0059a3]" />
                  <a href="tel:01222327000" className="text-[#0059a3] font-semibold hover:underline">
                    0122-2327000
                  </a>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}