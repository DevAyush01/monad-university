import { Quote, FileCheck, Shield, Award, BookOpen } from "lucide-react";

export default function Registrar() {
  return (
    <div className="w-full bg-[#f8f9fa] pt-[130px] pb-20">
      
      <div className="max-w-[1300px] mx-auto px-6 py-8">
        <div className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 overflow-hidden">
          
          <div className="flex flex-col lg:flex-row">
            
            {/* LEFT SIDE: Image & Name Card */}
            <div className="w-full lg:w-[35%] bg-[#0059a3] text-white p-8 md:p-12 flex flex-col justify-between relative overflow-hidden">
              
              {/* Decorative Circles */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
              <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#e60000]/20 rounded-full blur-2xl pointer-events-none"></div>

              <div className="relative z-10">
                {/* Photo Frame */}
                <div className="w-full aspect-[4/5] rounded-2xl overflow-hidden border-4 border-white/20 shadow-xl mb-8 bg-gray-200">
                  <img 
                    src="/registrarimg.png" 
                    alt="Col. Prof.(Dr.) Devinder Pal Singh" 
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Name & Designation */}
                <h1 className="text-3xl font-extrabold leading-tight mb-2">
                  Col. Prof.(Dr.) Devinder Pal Singh
                </h1>
                <p className="text-[#f58220] text-lg font-bold tracking-wide uppercase">
                  Registrar
                </p>
                <p className="text-white/80 text-sm mt-1">
                  Monad University, Hapur
                </p>
              </div>

              {/* Bottom Badge */}
              <div className="relative z-10 mt-10 pt-6 border-t border-white/20 flex items-center gap-3">
                <div className="bg-white/10 p-2.5 rounded-lg">
                  <FileCheck size={24} className="text-[#f58220]" />
                </div>
                <div>
                  <p className="text-xs text-white/70">Administration</p>
                  <p className="font-semibold text-sm">Academic Governance</p>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: Message Content */}
            <div className="w-full lg:w-[65%] p-8 md:p-14 flex flex-col justify-center">
              
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-1 bg-[#e60000] rounded-full"></div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
                  Message from the Registrar
                </h2>
              </div>

              <div className="space-y-6 text-gray-600 text-[16px] leading-relaxed text-justify">
                <p>
                  Welcome to the exciting journey of higher education! I take immense pleasure and pride in welcoming you to explore academic opportunities at Monad University. Choosing a university is pivotal decision, shaping both your academic and professional future. At Monad, our lush 58-acre campus sets the stage for diverse undergraduate, post-graduate and doctoral programme.
                </p>
                <p>
                  Our commitment goes beyond conventional education. Embracing Franklin D. Roosevelt's wisdom, we focus on a new learning era - "Learn, unlearn and relearn," promoting adaptability in an ever-changing world. Our mission is clear; nurturing future corporate leaders through holistic development, blending core and elective programmes and seamlessly merging modernity with traditions.
                </p>
                <p>
                  Beyond academics, we instill professionalism, social consciousness and ethical behaviour. Following Noam Chomsky's philosophy, we aim to foster individuals capable of "Creative Inquiry," encouraging liberal and lateral thinking.
                </p>
                <p className="font-medium text-gray-800">
                  To aspiring students, we extend a warm welcome. Join us in your pursuit of education, where excellence is a way of life. Best wishes for a bright academic journey and an enlightened career ahead-Godspeed.
                </p>
              </div>

              {/* Highlight Quote Box */}
              <div className="mt-10 bg-gradient-to-r from-[#f8f9fa] to-white border-l-4 border-[#f58220] p-6 md:p-8 rounded-r-2xl relative shadow-sm">
                <Quote className="absolute top-4 right-4 text-orange-100" size={48} />
                <p className="text-gray-900 font-bold text-[18px] md:text-[20px] leading-relaxed relative z-10 italic">
                  "Learn, unlearn and relearn – nurturing future leaders with holistic development and creative inquiry."
                </p>
              </div>

              {/* Bottom Mini Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10 pt-8 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-50 text-[#0059a3] p-2 rounded-lg"><BookOpen size={20} /></div>
                  <span className="text-sm font-semibold text-gray-700">Holistic Education</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-red-50 text-[#e60000] p-2 rounded-lg"><Shield size={20} /></div>
                  <span className="text-sm font-semibold text-gray-700">Ethical Values</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-orange-50 text-[#f58220] p-2 rounded-lg"><Award size={20} /></div>
                  <span className="text-sm font-semibold text-gray-700">Creative Inquiry</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>

    </div>
  );
}