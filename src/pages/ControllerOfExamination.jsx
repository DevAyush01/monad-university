import { User, Phone } from "lucide-react";

export default function ControllerOfExamination() {
  return (
    <div className="w-full bg-[#f8f9fa] pt-[130px] pb-20">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          <h1 className="text-3xl font-bold text-[#f58220] mb-8">Controller of Examination</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start gap-4 p-5 bg-[#f8f9fa] rounded-2xl border border-gray-100">
              <div className="bg-blue-50 text-[#0059a3] p-3 rounded-xl"><User size={24} /></div>
              <div>
                <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider mb-1">Name</p>
                <p className="text-[17px] font-bold text-gray-900">Dr. R.B. Singh</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 bg-[#f8f9fa] rounded-2xl border border-gray-100">
              <div className="bg-blue-50 text-[#0059a3] p-3 rounded-xl"><Phone size={24} /></div>
              <div>
                <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider mb-1">Office</p>
                <a href="tel:01222327000" className="text-[17px] font-bold text-[#0059a3] hover:underline">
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