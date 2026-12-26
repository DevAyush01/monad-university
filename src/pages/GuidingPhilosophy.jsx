import { CheckCircle2, Compass, Target, Lightbulb, Shield, Heart, Award, Star } from "lucide-react";

export default function GuidingPhilosophy() {
  const philosophyPoints = [
    "Provide a learning environment where students can be equipped with knowledge, concepts, as well as requisite skills.",
    "Offer a safe and positive environment where students can prosper.",
    "Proffer students with opportunities to grow.",
    "Foster a positive attitude and mutual understanding so that students can grow individually and as a global citizen as well.",
    "Instil a sense of community based on cooperation, concern, and communication.",
    "And establish Monad and take it to a peak where no other university stands parallel. Also, we aim to match up to the international standards as far as education is concerned."
  ];

  const coreValues = [
    { name: "Integrity", icon: <Shield size={18} /> },
    { name: "Respect", icon: <Heart size={18} /> },
    { name: "Loyalty", icon: <Award size={18} /> },
    { name: "Excellence", icon: <Star size={18} /> },
    { name: "Leadership", icon: <Compass size={18} /> },
    { name: "Altruistic service", icon: <Lightbulb size={18} /> },
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pt-[130px] pb-20">
      <div className="max-w-[1300px] mx-auto px-6 py-8">
        
        {/* Page Heading */}
        <div className="mb-10">
          <span className="inline-block bg-blue-100 text-[#0059a3] text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
            About Monad
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
            Guiding Philosophy
          </h1>
        </div>

        {/* MAIN 2-COLUMN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* LEFT CARD: Guiding Philosophy */}
          <div className="bg-white rounded-[1.5rem] p-8 md:p-10 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-orange-100 text-[#f58220] p-2.5 rounded-xl">
                <Compass size={24} />
              </div>
              <h2 className="text-2xl font-bold text-[#f58220]">Guiding Philosophy</h2>
            </div>
            
            <p className="text-gray-700 font-medium mb-6 text-[15.5px]">
              With innovative teaching and interactive learning, we strive to:
            </p>

            <ul className="space-y-4">
              {philosophyPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3 text-gray-600 text-[15px] leading-relaxed">
                  <CheckCircle2 size={18} className="text-[#f58220] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT CARD: Our Core Values */}
          <div className="bg-white rounded-[1.5rem] p-8 md:p-10 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-blue-100 text-[#0059a3] p-2.5 rounded-xl">
                <Shield size={24} />
              </div>
              <h2 className="text-2xl font-bold text-[#f58220]">Our Core Values</h2>
            </div>
            
            <p className="text-gray-700 font-medium mb-8 text-[15.5px]">
              Few core values at Monad will not only help the university grow but also the students become a better individual and good example for the society. These values are:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {coreValues.map((value, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100 hover:border-[#f58220]/30 transition">
                  <div className="text-[#e60000] bg-red-50 p-2 rounded-lg">
                    {value.icon}
                  </div>
                  <span className="font-semibold text-gray-800 text-[15px]">{value.name}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* MIDDLE SECTION: Our Motivation (Full Width) */}
        <div className="mt-8 bg-white rounded-[1.5rem] p-8 md:p-10 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-orange-50 rounded-full blur-2xl pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-start gap-6">
            <div className="bg-orange-100 text-[#f58220] p-3 rounded-xl shrink-0">
              <Target size={28} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#f58220] mb-3">Our Motivation</h2>
              <p className="text-gray-600 text-[15.5px] leading-relaxed text-justify">
                Monad University, started by the Monad Edukasional Society (MES), has been designed as a roadmap to become one of the best universities in the coming time. We are motivated to come into the list of top 10 universities of not only India but also the world. To attain this aim, we try to provide top-notch facilities and world class education to the students. Moreover, all the teachers have been selected from the best of their field.
              </p>
            </div>
          </div>
        </div>

        {/* BOTTOM 2-COLUMN GRID: Our Purpose & Our Approach */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          
          {/* Our Purpose */}
          <div className="bg-[#0059a3] text-white rounded-[1.5rem] p-8 md:p-10 shadow-lg relative overflow-hidden">
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-xl"></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-white/20 p-2 rounded-lg">
                  <Target size={22} />
                </div>
                <h2 className="text-2xl font-bold">Our Purpose</h2>
              </div>
              <p className="text-white/90 text-[15.5px] leading-relaxed text-justify">
                We always need to assess that whatever endeavour we undertake, there should be a purpose behind it. So, the purpose of Monad is: To become the leading universities of the world by putting the core values in practise and developing leaders who are dedicated to serve the society for good.
              </p>
            </div>
          </div>

          {/* Our Approach */}
          <div className="bg-white rounded-[1.5rem] p-8 md:p-10 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-100 relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-red-50 text-[#e60000] p-2 rounded-lg">
                  <Lightbulb size={22} />
                </div>
                <h2 className="text-2xl font-bold text-[#f58220]">Our Approach</h2>
              </div>
              <p className="text-gray-600 text-[15.5px] leading-relaxed text-justify">
                Our approach is very simple. We aim to break the shackles in which Indian education is entangled. Instead, we encourage learning based on practise and not the old route of inflexible syllabus, monotonous teaching, as well as memory based learning.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}