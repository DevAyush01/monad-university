import { Briefcase, TrendingUp, Users } from "lucide-react";

export default function PlacementOverview() {
  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1600&auto=format&fit=crop" 
              alt="Placement Overview" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Training & Placement Cell
              </span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-[1.05] tracking-tight mb-6">
                Placement Overview
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-8">
          
          <div className="flex items-center gap-3 mb-6">
            <Briefcase size={32} className="text-[#f58220]" />
            <h2 className="text-2xl font-bold text-[#f58220]">Placement Overview</h2>
          </div>

          <div className="space-y-6 text-gray-700 text-[16px] leading-relaxed text-justify">
            <p>
              Monad University is a well renowned name in the field of education and is directly contributing to the overall education scenario of the country. Our students are working for some very famous companies in the country in different functions.
            </p>
            <p>
              We at Monad University strongly believe in the creation of good quality human resource with training of intellectual minds. To help students stand-out and gain competitive edge over the others, we stress on developing both functional skills and exceptional practical outlook. The Training and Placement cell works tirelessly towards ensuring employment for all students across various industries and helping budding entrepreneurs in establishing successful businesses. The department organizes activities and workshops at a regular basis to enable students to be effective team leaders and players.
            </p>
            <p>
              The Placement department function as a bridge between the University's Schools, Industries and Students. The Placement activities are for the students and by the students. The cell works with a twin-fold focus on augmenting internal competencies by contemporary grooming of students and enabling the industry to identify and absorb intellectuals with the requisite technical and managerial skills.
            </p>
            <p>
              The cell also provides assistance to students in applying for summer trainings and projects in various companies. The university critically evaluates these summer trainings and projects as they form a part of the curriculum.
            </p>
            <p>
              The T&P cell in co-ordination with the various technical and non-technical departments regularly organise industrial visits to acquire technical activities involved in production design, maintenance of engineering products in case of technical courses. For non-technical students these visits focus on learning through interaction with managers who share with the students the recent developments, strategies and market moves of the industry. Guest lectures by veterans across various industries/Academia/Training Institutions are conducted every semester to enable students to understand real-life situations and experiences. This aims to make students ready to face situations which may arise in their professional lives.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}