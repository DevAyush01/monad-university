import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const navItems = [
  { label: "About School", path: "about" },
  { label: "Dean's Message", path: "dean" },
  { label: "Vision & Mission", path: "vision" },
  { label: "Programmes", path: "programmes" },
  { label: "Departments", path: "departments" },
  { label: "Photo Gallery", path: "photo-gallery" },
  { label: "Video Gallery", path: "video-gallery" },
];

export default function SchoolOfLawLayout() {
  const location = useLocation();
  const currentItem = navItems.find((item) =>
    location.pathname.includes(item.path)
  );

  return (
    <div className="w-full bg-[#f0f4f8] min-h-screen pb-16">
      
      {/* === TOP HERO BANNER (same as main page) === */}
     <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 pt-[120px] md:pt-[135px]">

        <div className="relative w-full rounded-[2.5rem] overflow-hidden shadow-2xl bg-white flex flex-col lg:flex-row">
          <div className="relative z-10 w-full lg:w-[45%] bg-gradient-to-br from-[#0a1f44] via-[#0d2a5e] to-[#1a3a7a] text-white p-10 md:p-16 flex flex-col justify-center">
            <span className="inline-block bg-[#f58220]/20 text-[#f58220] border border-[#f58220]/30 text-[11px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6 w-max">
              Academics Excellence
            </span>
            <h1 className="text-4xl md:text-[60px] font-extrabold leading-[1.05] tracking-tight mb-6">
              School of <br /> Law
            </h1>
            <p className="text-white/80 text-[16px] md:text-[18px] leading-relaxed mb-8 max-w-md">
              Committed to academic excellence with special focus on teaching-learning process, research and holistic development.
            </p>
            <div className="flex flex-wrap gap-4">
              {/* <Link
                to="/schools/school-of-law/programmes"
                className="inline-flex items-center gap-2 bg-[#f58220] text-white px-7 py-3 rounded-full font-bold text-sm hover:bg-orange-600 transition shadow-lg"
              >
                Explore Programmes <ArrowRight size={18} />
              </Link>
              <Link
                to="/admission/online-form"
                className="inline-flex items-center gap-2 border border-white/30 text-white px-7 py-3 rounded-full font-bold text-sm hover:bg-white/10 transition"
              >
                Apply Now
              </Link> */}
            </div>
          </div>

          <div className="relative w-full lg:w-[55%] h-[350px] lg:h-auto">
            <img
              src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200&auto=format&fit=crop"
              alt="School of Law"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 flex items-center justify-between shadow-xl">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Since</p>
                <p className="text-2xl font-extrabold text-[#0a1f44]">2010</p>
              </div>
              <div className="h-10 w-px bg-gray-200"></div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Alumni</p>
                <p className="text-2xl font-extrabold text-[#f58220]">4500+</p>
              </div>
              <div className="h-10 w-px bg-gray-200"></div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Programmes</p>
                <p className="text-2xl font-extrabold text-[#0a1f44]">04</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* === SIDEBAR + CONTENT === */}
      <div className="w-full max-w-[1300px] mx-auto px-6 mt-10">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* LEFT SIDEBAR — clean academic style */}
          <aside className="lg:w-[250px] shrink-0">
            <div className="sticky top-[100px] bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100">
                <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
                  School of Law
                </p>
              </div>
              <nav className="flex flex-col py-2">
                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `px-5 py-3 text-[14px] font-medium border-l-[3px] transition-colors ${
                        isActive
                          ? "border-[#f58220] text-[#0a1f44] bg-[#f8fafc] font-bold"
                          : "border-transparent text-gray-600 hover:text-[#0a1f44] hover:bg-[#f8fafc]"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>
          </aside>

          {/* RIGHT CONTENT */}
          <main className="flex-1 min-w-0">
            {/* clean page title — halka, professional */}
            <div className="mb-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#f58220] mb-1">
                School of Law
              </p>
              <h2 className="text-2xl font-bold text-[#0a1f44]">
                {currentItem?.label || "Overview"}
              </h2>
              <div className="w-12 h-[3px] bg-[#f58220] mt-3 rounded-full"></div>
            </div>

            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}