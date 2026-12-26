import { FileText, Download } from "lucide-react";

export default function Statutes() {
  return (
    <div className="w-full bg-[#f8f9fa] pt-[130px] pb-20">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          <h1 className="text-3xl font-bold text-[#f58220] mb-8">Statutes</h1>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-6 bg-[#f8f9fa] rounded-2xl border border-gray-100">
            <div className="bg-blue-50 text-[#0059a3] p-3 rounded-xl">
              <FileText size={28} />
            </div>
            <div className="flex-1">
              <p className="font-bold text-gray-900 text-lg">Statutes of Monad University Updated on 10 July 2020</p>
              <p className="text-sm text-gray-500">Click to download the PDF</p>
            </div>
            <a 
              href="/pdfs/statutes_of_monad_university.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0059a3] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-blue-800 transition shadow-md"
            >
              View <Download size={18} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}