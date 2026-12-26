import { FileText } from "lucide-react";

export default function ResearchOverview() {
  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=1600&auto=format&fit=crop" 
              alt="Research Overview" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Research & Innovation
              </span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-tight mb-6">
                Research Overview
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT (No Box, Direct on Grey BG) === */}
      <div className="max-w-[1300px] mx-auto px-6">
        
        <div className="flex items-center gap-3 mb-6">
          <FileText className="text-[#f58220]" size={28} />
          <h2 className="text-2xl font-bold text-[#f58220] uppercase">
            RESEARCH IS THE HEART OF THE UNIVERSITY
          </h2>
        </div>

        <p className="text-gray-700 text-[15.5px] md:text-[16px] leading-relaxed text-justify">
          Monad University conducts resonant academic programmes (M.Phil and Ph.D) with a mission of creating knowledge through research activities across various schools. With the collaboration of many reputed laboratories/institutes like ICAR, CIDC, TIMES NEWS etc., we have improved the research infrastructure which is required for the implementation of research design. Our researchers/scholars always welcome external subject experts for their incredible support and views for the improvement of research vision. The research board takes the responsibility that the research should be done after regulating and ensuring all research measures. University gives importance to research themes in various areas as, Artificial Intelligence, Robotics, Deep Data Mnming, Microbiology, Plant Pathology, Environmental Science, Education, Innovations in Library Sciences, Molecular Characterization, Mutational studies, Law, Cytotoxicity, Cancer Biology, Essential Oil Extraction, Drug Targeting, Molecular Docking, Biochemical Analysis of Crude Extracts, Bioinformatics, Mathematical Analysis & Algorithm Development, Digital Image Processing & Image Classification, Optics, Wireless Communications, Optical Fibre Sensor and many more. The faculty members at the University have interest to publish several books and book chapters; research work in peer reviewed high impact National and International indexed research journals and this kind of research work shows intellectual contribution of a University to the community at large
        </p>

      </div>
    </div>
  );
}