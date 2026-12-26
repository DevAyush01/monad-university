import { BookOpen } from "lucide-react";

export default function InternationalBooks() {
  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1600&auto=format&fit=crop" alt="International Books" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>
          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">Research & Publications</span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-tight mb-6">International Books</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-8">
          <div className="flex items-center gap-3">
            <BookOpen className="text-[#f58220]" size={28} />
            <h2 className="text-2xl font-bold text-[#0059a3]">Two International Books</h2>
          </div>
          <ul className="list-disc pl-6 space-y-4 text-gray-700 text-[16px] leading-relaxed">
            <li><strong>Nuclear waste Management</strong> – Dr Pankaj Kumar Singh (Director-Research) along with Prof (Dr) Dr Jaideep Kumar & Indonesian Author Muhshyanur.</li>
            <li><strong>Neuro-marketing</strong> – Dr Pankaj Kumar Singh (Director-Research) along with Prof (Dr) Shilpi Singh and Indonesian Author Muhshyanur.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}