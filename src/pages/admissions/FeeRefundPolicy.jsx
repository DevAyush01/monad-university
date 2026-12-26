import { FileText, Download } from "lucide-react";

export default function FeeRefundPolicy() {
  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1600&auto=format&fit=crop" 
              alt="Fee Refund Policy" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Finance & Accounts
              </span>
              <h1 className="text-4xl md:text-[60px] font-bold text-white leading-[1.05] tracking-tight mb-6">
                Fee Refund Policy
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-8 bg-[#f8f9fa] rounded-2xl border border-gray-200">
            <div className="flex items-center gap-4">
              <div className="bg-[#f58220] text-white p-3.5 rounded-xl">
                <FileText size={28} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Fee Refund Policy Document</h2>
                <p className="text-gray-500 text-sm mt-1">Click the button to view/download the PDF</p>
              </div>
            </div>
            <a 
              href="/pdfs/fee-refund-policy.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0059a3] text-white px-8 py-3.5 rounded-xl font-bold hover:bg-blue-800 transition shadow-md"
            >
              Click Here <Download size={18} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}