import { Briefcase, Upload, Send, Users, Mail } from "lucide-react";

export default function Careers() {
  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop" 
              alt="Careers at Monad University" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Join Our Team
              </span>
              <h1 className="text-4xl md:text-[60px] font-bold text-white leading-[1.05] tracking-tight mb-6">
                Careers at Monad
              </h1>
              <div className="border-l-[4px] border-[#e60000] pl-6 py-1">
                <p className="text-white/95 text-[16px] md:text-[18px] leading-relaxed max-w-[600px]">
                  Explore exciting career opportunities at Monad University and become a part of our mission to shape future leaders.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT CONTAINER === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* LEFT: Current Openings */}
            <div className="w-full lg:w-[35%]">
              <div className="bg-[#f8f9fa] rounded-2xl p-8 border border-gray-100 sticky top-32">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-blue-50 text-[#0059a3] p-2.5 rounded-xl"><Briefcase size={24} /></div>
                  <h2 className="text-2xl font-bold text-gray-900">Current Openings</h2>
                </div>
                <p className="text-gray-600 text-[15px] leading-relaxed">
                  We are always looking for talented and passionate individuals to join our academic and administrative teams.
                </p>
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <p className="text-sm text-gray-500 mb-2">Send your resume to:</p>
                  <a href="mailto:recruitment@monad.edu.in" className="block text-[#0059a3] font-semibold hover:underline">recruitment@monad.edu.in</a>
                  <a href="mailto:hr@monad.edu.in" className="block text-[#0059a3] font-semibold hover:underline">hr@monad.edu.in</a>
                </div>
              </div>
            </div>

            {/* RIGHT: Submit CV Form */}
            <div className="w-full lg:w-[65%]">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-orange-50 text-[#f58220] p-2.5 rounded-xl"><Upload size={24} /></div>
                <h2 className="text-2xl font-bold text-gray-900">Submit CV</h2>
              </div>

              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("CV submitted successfully!"); }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Name <span className="text-[#e60000]">*</span></label>
                    <input required type="text" placeholder="Full Name" className="w-full px-4 py-3 bg-[#f8f9fa] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0059a3] text-[15px]" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Mobile No. <span className="text-[#e60000]">*</span></label>
                    <input required type="tel" placeholder="Mobile Number" className="w-full px-4 py-3 bg-[#f8f9fa] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0059a3] text-[15px]" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Email <span className="text-[#e60000]">*</span></label>
                    <input required type="email" placeholder="Email Address" className="w-full px-4 py-3 bg-[#f8f9fa] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0059a3] text-[15px]" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Apply for Post</label>
                    <select className="w-full px-4 py-3 bg-[#f8f9fa] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0059a3] text-[15px]">
                      <option>Select One</option>
                      <option>Assistant Professor</option>
                      <option>Associate Professor</option>
                      <option>Professor</option>
                      <option>Administrative Staff</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Job Type <span className="text-[#e60000]">*</span></label>
                    <select required className="w-full px-4 py-3 bg-[#f8f9fa] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0059a3] text-[15px]">
                      <option>Select One</option>
                      <option>Full Time</option>
                      <option>Part Time</option>
                      <option>Contractual</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Experience</label>
                    <select className="w-full px-4 py-3 bg-[#f8f9fa] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0059a3] text-[15px]">
                      <option>Select One</option>
                      <option>Fresher</option>
                      <option>1-3 Years</option>
                      <option>3-5 Years</option>
                      <option>5+ Years</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Area Expertise</label>
                    <input type="text" placeholder="e.g., Computer Science, Law, Management" className="w-full px-4 py-3 bg-[#f8f9fa] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0059a3] text-[15px]" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Upload CV <span className="text-[#e60000]">*</span></label>
                    <div className="flex items-center gap-3">
                      <input required type="file" className="text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-[#0059a3] file:text-white hover:file:bg-blue-800" />
                    </div>
                  </div>
                </div>

                <button type="submit" className="w-full md:w-auto bg-[#e60000] text-white px-8 py-3.5 rounded-xl font-bold text-[16px] hover:bg-red-700 transition shadow-md flex items-center justify-center gap-2">
                  Submit CV <Send size={18} />
                </button>
              </form>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}