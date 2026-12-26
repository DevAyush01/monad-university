import { Landmark, CreditCard, ShieldCheck } from "lucide-react";

export default function BankingFacilities() {
  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1501167786227-3a7d44f332a5?q=80&w=1600&auto=format&fit=crop" 
              alt="Banking Facilities" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Campus Facilities
              </span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-tight mb-6">
                Banking Facilities
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT (White Box) === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-8">
          
          <div className="flex items-center gap-3 mb-6">
            <Landmark className="text-[#f58220]" size={28} />
            <h2 className="text-2xl font-bold text-[#f58220]">Banking Facilities</h2>
          </div>

          <p className="text-gray-700 text-[16px] leading-relaxed text-justify">
            The modern banking facility in the campus is yet another testimony to our State-of-the-art infrastructure. The campus houses an ATM of Punjab National Bank installed at the prominent location like main administrative block of the university in which students and the staff conduct banking transactions as per their requirement. The modern and friendly banking facility ensures absolute ease to students and staff for all sorts of financial transactions. In addition, the banks offer many attractive services to students and staff. Our campus provides a healthy, congenial and trouble free environment that makes it a preferred destination for students in pursuit of higher education.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
            <div className="bg-[#f8f9fa] p-6 rounded-2xl border border-gray-100 text-center">
              <CreditCard className="text-[#0059a3] mx-auto mb-3" size={32} />
              <h3 className="font-bold text-gray-900">ATM Facility</h3>
              <p className="text-sm text-gray-500 mt-1">Punjab National Bank ATM on campus</p>
            </div>
            <div className="bg-[#f8f9fa] p-6 rounded-2xl border border-gray-100 text-center">
              <ShieldCheck className="text-[#0059a3] mx-auto mb-3" size={32} />
              <h3 className="font-bold text-gray-900">Secure Transactions</h3>
              <p className="text-sm text-gray-500 mt-1">Safe and easy banking for students & staff</p>
            </div>
            <div className="bg-[#f8f9fa] p-6 rounded-2xl border border-gray-100 text-center">
              <Landmark className="text-[#0059a3] mx-auto mb-3" size={32} />
              <h3 className="font-bold text-gray-900">Banking Services</h3>
              <p className="text-sm text-gray-500 mt-1">All financial services available nearby</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}