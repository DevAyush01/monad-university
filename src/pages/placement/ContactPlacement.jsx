import { User, Mail, Phone, Briefcase } from "lucide-react";

export default function ContactPlacement() {
  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop" 
              alt="Contact Placement Cell" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Training & Placement Cell
              </span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-[1.05] tracking-tight mb-6">
                Contact@ Placement Cell
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT === */}
      <div className="max-w-[1000px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          <h2 className="text-2xl font-bold text-[#f58220] mb-8">Contact Information of Placement Cell</h2>
          
          <div className="space-y-6 max-w-lg">
            <div className="flex items-start gap-4">
              <div className="bg-blue-50 text-[#0059a3] p-3 rounded-xl shrink-0">
                <User size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Name</p>
                <p className="text-lg font-bold text-gray-900">Mr. Vikas Tyagi</p>
                <p className="text-[15px] text-gray-600 font-medium">Director-Training & Placements</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-orange-50 text-[#f58220] p-3 rounded-xl shrink-0">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Email</p>
                <a href="mailto:tpo@monad.edu.in" className="text-lg font-bold text-[#0059a3] hover:underline">
                  tpo@monad.edu.in
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-green-50 text-green-600 p-3 rounded-xl shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Telephone</p>
                <a href="tel:01222327000" className="text-lg font-bold text-gray-900 hover:text-[#0059a3] transition">
                  0122-2327000
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}