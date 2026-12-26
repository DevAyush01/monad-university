import { Coffee, Clock } from "lucide-react";

export default function Cafeteria() {
  const photos = [
    "/lifemonad/cafeteria1.jpg",
    "/lifemonad/cafeteria2.jpg",
    "/lifemonad/cafeteria3.jpg",
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1567521464027-f127ff144326?q=80&w=1600&auto=format&fit=crop" 
              alt="Cafeteria" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Campus Life
              </span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-tight mb-6">
                Cafeteria
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT (White Box) === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-8">
          
          <div className="flex items-center gap-3 mb-4">
            <Coffee className="text-[#f58220]" size={28} />
            <h2 className="text-2xl font-bold text-[#f58220]">Cafeteria</h2>
          </div>

          <p className="text-gray-700 text-[16px] leading-relaxed text-justify">
            The University provides the facility of a cafeteria, which is as excellent as any other good-class cafe. It is considerable for its appearance as well as for the menu it offers. The University's cafeteria offers students & faculty members snacks, drinks, as well as hot and cold meals for breakfast and lunch. Unique forethought is taken to give hygienic nourishment to the students and staff members. Cafeteria is the most loved place with not only students but also among staff members.
          </p>

          <div className="flex items-center gap-3 bg-[#f8f9fa] p-5 rounded-xl border border-gray-100 w-max">
            <Clock size={20} className="text-[#0059a3]" />
            <span className="font-semibold text-gray-800 text-[15px]">
              University Cafeteria Hours / Timings Monday – Saturday: 9:00 am – 6:00 pm
            </span>
          </div>

          {/* Photos */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
            {photos.map((photo, idx) => (
              <div key={idx} className="rounded-2xl overflow-hidden shadow-md border border-gray-200 h-[220px]">
                <img 
                  src={photo} 
                  alt={`Cafeteria ${idx + 1}`} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://via.placeholder.com/400x300?text=Cafeteria";
                  }}
                />
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}