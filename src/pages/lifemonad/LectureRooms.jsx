export default function LectureRooms() {
  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[45vh] md:h-[55vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=1600&auto=format&fit=crop" 
              alt="Lecture Rooms" 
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
                Lecture Rooms
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-8">
          
          <div>
            <h2 className="text-2xl font-bold text-[#f58220] mb-4">The Theatres of Knowledge</h2>
            <div className="space-y-4 text-gray-700 text-[16px] leading-relaxed text-justify">
              <p>
                Monad University Campus has spacious, well furnished classrooms that provide the most conducive atmosphere for dynamic and focused learning. These classrooms have been designed to bring together analysis with action and are well equipped with CCTV cameras to ensure, safety, security & surveillance of each & every student. The beautiful & lush green campus of the university provides a better academic environment highly suitable for lectures, presentations & group discussions. This is also the optimal setting where every need of yours is fulfilled.
              </p>
              <p>
                The Class Rooms or Lecture Halls in Monad University are properly ventilated and ergonomically designed to ensure that each student has sufficient space, and each faculty member has the facilities necessary to deliver to students/ learners a focused arena to develop their personalities. In addition, each Lecture Hall is equipped with latest specialized teaching aids such as Projectors, LCDs & sound systems. These Lecture Halls, therefore, make classroom teaching and learning an enjoyable and fruitful experience for the students as well as faculty members. Display boards have been put up in all the lecture halls, which serve as platforms for encouraging creativity and increasing awareness among the students.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200">
              <img 
                src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=800&auto=format&fit=crop" 
                alt="Lecture Room 1" 
                className="w-full h-[300px] object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200">
              <img 
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&auto=format&fit=crop" 
                alt="Lecture Room 2" 
                className="w-full h-[300px] object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}