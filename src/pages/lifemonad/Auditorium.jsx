export default function Auditorium() {
  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[45vh] md:h-[55vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?q=80&w=1600&auto=format&fit=crop" 
              alt="Auditorium" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Campus Facilities
              </span>
              <h1 className="text-4xl md:text-[60px] font-bold text-white leading-[1.05] tracking-tight mb-6">
                Auditorium
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-8">
          
          <div className="space-y-4 text-gray-700 text-[16px] leading-relaxed text-justify">
            <p>
              Seminars, workshops, guest lectures, talk sessions and like are a regular feature or an integral part of the course curriculum at Monad University. For this, Monad University has a seminar hall / auditorium enough to accommodate a large number of students, spacious and well equipped with all audio-visual aids including Projectors, LCD and sound systems, to enable interactive sessions of teaching, which adds confidence and enthusiasm among our students.
            </p>
            <p>
              This seminar hall is also used for student meets, guest lectures, FDP sessions & annual functions.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200">
            <img 
              src="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=1200&auto=format&fit=crop" 
              alt="Monad University Auditorium" 
              className="w-full h-[400px] object-cover"
            />
          </div>

        </div>
      </div>
    </div>
  );
}