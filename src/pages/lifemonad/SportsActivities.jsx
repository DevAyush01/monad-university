import { Trophy, Activity, Users } from "lucide-react";

export default function SportsActivities() {
const outdoorPhotos = [
  "/sports/sports1.jpg",
  "/sports/sports2.jpg",
  "/sports/sports3.jpg",
  "/sports/sports4.jpg",
  "/sports/sports5.jpg",
  "/sports/sports6.jpg",
  "/sports/sports7.jpg",
  "/sports/sports8.jpg",
];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[60vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
           <img 
  src="/sports/sports3.jpg" 
  alt="Sports Activities" 
  className="w-full h-full object-cover object-center"
/>
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Life@Monad
              </span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-tight mb-6">
                Sports Activities
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT (White Box) === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-10">
          
          {/* Intro */}
          <div>
            <p className="text-gray-700 text-[16px] leading-relaxed text-justify">
              In order to ensure that the students accumulate all the above aspects along with their academic education, we have devised several sporting avenues that will effectively enhance their physical fitness, mental spree and also accentuate their academic prowess.
            </p>
          </div>

          {/* Outdoor Games */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Trophy className="text-[#f58220]" size={28} />
              <h2 className="text-2xl font-bold text-[#f58220]">Outdoor Games</h2>
            </div>

            {/* Masonry/Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[220px]">
              {outdoorPhotos.map((photo, idx) => (
                <div 
                  key={idx} 
                  className={`relative rounded-2xl overflow-hidden group cursor-pointer shadow-md ${
                    idx === 0 ? "md:col-span-2 md:row-span-2" : ""
                  } ${
                    idx === 3 ? "md:col-span-2" : ""
                  }`}
                >
                  <img 
                    src={photo} 
                    alt={`Sports Activity ${idx + 1}`} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://via.placeholder.com/600x400?text=Sports";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-4 left-4 text-white font-bold text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Sports Event {idx + 1}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}