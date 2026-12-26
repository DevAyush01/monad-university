import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";

const libraryImages = [
  "/library/library1.jpg",
  "/library/library2.jpg",
  "/library/library3.jpg",
  "/library/library4.jpg",
  "/library/library5.jpg",
  "/library/library6.jpg",
];

export default function Library() {
  return (
    <div className="w-full bg-[#f8f9fa] pb-20">

      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img
              src="/library/library1.jpg"
              alt="Monad University Library"
              className="w-full h-full object-cover object-center"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src =
                  "https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1600&auto=format&fit=crop";
              }}
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Campus Facility
              </span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-tight mb-4">
                Library
              </h1>
              <p className="text-white/80 text-[15px]">
                A knowledge hub with thousands of books, journals, and digital resources.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. LIBRARY INTRO + STATS === */}
      <div className="max-w-[1300px] mx-auto px-6 mb-12">
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-5">
            <div className="bg-orange-50 text-[#e87a24] p-2.5 rounded-lg">
              <BookOpen size={24} />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#0a1f44]">
              About Our Library
            </h2>
          </div>
          <p className="text-gray-700 text-[15.5px] leading-[1.8] text-justify mb-6">
            Monad University’s Central Library is the heart of academic life — offering a rich collection of books, journals, magazines, newspapers, e-resources and digital databases. It provides a quiet, spacious and well-equipped environment for students and faculty to study, research and grow.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: "80,000+", label: "Books" },
              { value: "100+", label: "Journals" },
              { value: "500+", label: "Seating Capacity" },
              { value: "24x7", label: "Digital Access" },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="bg-[#f8fafc] rounded-xl p-5 text-center border border-gray-100"
              >
                <p className="text-2xl font-extrabold text-[#0a1f44]">{stat.value}</p>
                <p className="text-xs text-gray-500 font-medium mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* === 3. LIBRARY PHOTO GALLERY === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="mb-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#e87a24] mb-1">
            Photo Gallery
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-[#0a1f44]">
            Library Glimpses
          </h2>
          <div className="w-12 h-[3px] bg-[#e87a24] mt-3 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {libraryImages.map((img, idx) => (
            <div
              key={idx}
              className="group relative rounded-2xl overflow-hidden shadow-md border border-gray-100 bg-white h-[240px] cursor-pointer"
            >
              <img
                src={img}
                alt={`Library ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://via.placeholder.com/600x400?text=Library";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white font-semibold text-sm">Monad Library</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}