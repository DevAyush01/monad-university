import { ArrowRight, UserCircle } from "lucide-react";

export default function NewsSection() {
  // Notices Data
  const notices = [
    { title: "Examination Date Sheet – October 2026", date: "12 Oct, 2026", category: "Examination" },
    { title: "Submission Of Fee By Students", date: "09 Oct, 2026", category: "Administration" },
    { title: "Special Exam October 2026", date: "05 Oct, 2026", category: "Examination" },
    { title: "National Anti-Ragging Helpline", date: "01 Oct, 2026", category: "Notice" },
  ];

  return (
    <div className="w-full bg-[#f8f9fa] py-16">
      <div className="max-w-[1500px] mx-auto px-4 md:px-8">
        
        {/* Top Header */}
        <div className="mb-10">
          <h2 className="text-[2.5rem] md:text-[2.6rem] font-bold text-gray-900 leading-[1.05] tracking-tight mb-2">
            News, Events and <br /> University Updates
          </h2>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT SIDE: Vice Chancellor Featured Card (Col Span 7) */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl overflow-hidden group shadow-xl h-[450px] md:h-[550px]">
              
              {/* Background Image */}
              <img 
                src="/vc.png" 
                alt="Vice Chancellor" 
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/10"></div>
              
              {/* Top Left Tag */}
              <div className="absolute top-6 left-6 bg-[#e60000] text-white text-xs font-bold px-4 py-2 rounded-full shadow-md flex items-center gap-2">
                <UserCircle size={16} /> VC's Message
              </div>

              {/* Bottom Content */}
              <div className="absolute bottom-0 left-0 p-6 md:p-10 w-full z-10">
                <div className="w-16 h-1 bg-[#e60000] mb-6"></div>
                <h4 className="text-white text-2xl md:text-3xl font-bold leading-tight max-w-2xl mb-4">
                  "Keeping in mind the quality and advances in the education sector, the need for a contemporary university was inevitable."
                </h4>
                <p className="text-gray-300 text-sm md:text-base max-w-2xl leading-relaxed mb-6">
                  Monad University has been established to meet this very challenge of generating budding professionals. We are committed to providing an environment where innovation and excellence thrive.
                </p>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-[#f58220] text-lg font-bold">Management</h3>
                    <p className="text-gray-400 text-sm">Vice Chancellor</p>
                  </div>
                  <button className="bg-white/10 backdrop-blur-md border border-white/30 text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-white hover:text-black transition">
                    Read Full Message
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT SIDE: News & Notices List (Col Span 5) */}
          <div className="lg:col-span-5 flex flex-col h-full">
            
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex-1 flex flex-col justify-between">
              
              <div>
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
                  <h3 className="text-2xl font-bold text-gray-900">News & Notices</h3>
                  <span className="bg-red-100 text-[#e60000] text-xs font-bold px-3 py-1 rounded-full">Latest</span>
                </div>

                <div className="space-y-6">
                  {notices.map((notice, index) => (
                    <div key={index} className="group cursor-pointer">
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <p className="text-[11px] text-[#e60000] font-bold mb-1.5 uppercase tracking-widest">{notice.category}</p>
                          <h4 className="text-[17px] font-bold text-gray-800 leading-snug group-hover:text-[#e60000] transition-colors">
                            {notice.title}
                          </h4>
                        </div>
                        <span className="text-[12px] text-gray-400 whitespace-nowrap bg-gray-50 px-2 py-1 rounded">{notice.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* View All Button */}
              <div className="mt-8 pt-6 border-t border-gray-100">
                <button className="w-full flex items-center justify-center gap-3 bg-[#e60000] text-white py-3 rounded-xl font-bold text-[15px] hover:bg-red-700 transition group shadow-md">
                  VIEW ALL NOTICES
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}