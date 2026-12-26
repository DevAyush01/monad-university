import { FileText, Download } from "lucide-react";

export default function UpdateNormsUGC() {
  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1600&auto=format&fit=crop" 
              alt="Update Norms and Standards u/s 13 of the UGC ACT" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                UGC Compliance
              </span>
              <h1 className="text-4xl md:text-[50px] font-bold text-white leading-tight mb-6">
                Update Norms and Standards u/s 13 of the UGC ACT
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT (White Box) === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-6 bg-[#f8f9fa] rounded-2xl border border-gray-200">
            <div className="bg-blue-50 text-[#0059a3] p-3 rounded-xl">
              <FileText size={28} />
            </div>
            <div className="flex-1">
              <p className="font-bold text-gray-900 text-lg">Update Norms and Standards u/s 13 of the UGC ACT</p>
              <p className="text-sm text-gray-500">Click to download/view the PDF</p>
            </div>
            <a 
              href="/pdfs/norms-and-standards-us-13-of-the-ugc-act-update.pdf" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-2 bg-[#0059a3] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-blue-800 transition shadow-md"
            >
              Click here <Download size={18} />
            </a>
          </div>

        </div>
      </div>

    </div>
  );
}