import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import {
  ArrowRight,
  GraduationCap,
  Play,
  Quote,
  Gavel,
  CheckCircle2,
  Target,
  Award,
} from "lucide-react";

/* ================= LAYOUT ================= */
export function SchoolLayout({ config }) {
  const location = useLocation();
  const navItems = [
    { label: "About School", path: "about" },
    { label: "Dean's Message", path: "dean" },
    { label: "Vision & Mission", path: "vision" },
    { label: "Programmes", path: "programmes" },
    { label: "Departments", path: "departments" },
    { label: "Photo Gallery", path: "photo-gallery" },
    { label: "Video Gallery", path: "video-gallery" },
  ];
  const currentItem = navItems.find((i) => location.pathname.includes(i.path));

  return (
    <div className="w-full bg-[#f0f4f8] min-h-screen pb-16">
      {/* HERO */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 pt-[120px] md:pt-[135px]">
        <div className="relative w-full rounded-[2.5rem] overflow-hidden shadow-2xl bg-white flex flex-col lg:flex-row">
          <div className="relative z-10 w-full lg:w-[45%] bg-gradient-to-br from-[#0a1f44] via-[#0d2a5e] to-[#1a3a7a] text-white p-10 md:p-16 flex flex-col justify-center">
            <span className="inline-block bg-[#f58220]/20 text-[#f58220] border border-[#f58220]/30 text-[11px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6 w-max">
              Academics Excellence
            </span>
            <h1 className="text-4xl md:text-[60px] font-extrabold leading-[1.05] tracking-tight mb-6">
              {config.heroTitle}
            </h1>
            <p className="text-white/80 text-[16px] md:text-[18px] leading-relaxed mb-8 max-w-md">
              {config.tagline}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to={`/schools/${config.slug}/programmes`}
                className="inline-flex items-center gap-2 bg-[#f58220] text-white px-7 py-3 rounded-full font-bold text-sm hover:bg-orange-600 transition shadow-lg"
              >
                Explore Programmes <ArrowRight size={18} />
              </Link>
              <Link
                to="/admission/online-form"
                className="inline-flex items-center gap-2 border border-white/30 text-white px-7 py-3 rounded-full font-bold text-sm hover:bg-white/10 transition"
              >
                Apply Now
              </Link>
            </div>
          </div>

          <div className="relative w-full lg:w-[55%] h-[350px] lg:h-auto">
            <img src={config.heroImage} alt={config.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 flex items-center justify-between shadow-xl">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Since</p>
                <p className="text-2xl font-extrabold text-[#0a1f44]">{config.since}</p>
              </div>
              <div className="h-10 w-px bg-gray-200"></div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Alumni</p>
                <p className="text-2xl font-extrabold text-[#f58220]">{config.alumni}</p>
              </div>
              <div className="h-10 w-px bg-gray-200"></div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Programmes</p>
                <p className="text-2xl font-extrabold text-[#0a1f44]">{config.programmesCount}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SIDEBAR + CONTENT */}
      <div className="w-full max-w-[1300px] mx-auto px-6 mt-10">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-[250px] shrink-0">
            <div className="sticky top-[120px] bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100">
                <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
                  {config.name}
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

          <main className="flex-1 min-w-0">
            <div className="mb-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#f58220] mb-1">
                {config.name}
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

/* ================= CONTENT SECTIONS ================= */

/* 1. ABOUT */
export function SchoolAbout({ config }) {
  return (
    <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-5 text-gray-700 text-[15px] leading-[1.8] text-justify">
          {config.aboutParagraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div>
          <div className="bg-[#f8fafc] rounded-xl p-6 border border-gray-100">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#0a1f44] mb-4 flex items-center gap-2">
              <Award className="text-[#f58220]" size={18} />
              School Highlights
            </h3>
            <ul className="space-y-3">
              {config.highlights.map((h, i) => (
                <li key={i} className="flex items-center gap-3 text-[14px] text-gray-700">
                  <span className="bg-[#f58220]/10 text-[#f58220] p-1.5 rounded-md">
                    <CheckCircle2 size={15} />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2. DEAN */
export function SchoolDean({ config }) {
  return (
    <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm">
      <div className="flex flex-col md:flex-row gap-10 items-start">
        <div className="w-[180px] h-[220px] rounded-xl overflow-hidden shadow-md border border-gray-100 shrink-0">
          <img
            src={config.dean.photo}
            alt={config.dean.name}
            className="w-full h-full object-cover object-top"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://via.placeholder.com/180x220?text=Dean";
            }}
          />
        </div>
        <div className="flex-1">
          <Quote size={32} className="text-[#f58220] mb-4" />
          <p className="text-gray-700 text-[16px] italic leading-relaxed mb-5">
            "{config.dean.quote}"
          </p>
          <p className="text-gray-600 text-[15px] leading-[1.8]">
            {config.dean.message}
          </p>
          <div className="mt-6 pt-5 border-t border-gray-100">
            <h3 className="text-base font-bold text-[#0a1f44] tracking-wide">
              {config.dean.name.toUpperCase()}
            </h3>
            <p className="text-sm text-[#f58220] font-medium mt-0.5">
              Dean, {config.name}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. VISION & MISSION */
export function SchoolVision({ config }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm border-t-4 border-t-[#0a1f44]">
        <div className="flex items-center gap-3 mb-4">
          <Target size={22} className="text-[#0a1f44]" />
          <h3 className="text-lg font-bold text-[#0a1f44]">Our Vision</h3>
        </div>
        <p className="text-gray-600 text-[15px] leading-[1.8]">{config.vision}</p>
      </div>
      <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm border-t-4 border-t-[#f58220]">
        <div className="flex items-center gap-3 mb-4">
          <CheckCircle2 size={22} className="text-[#f58220]" />
          <h3 className="text-lg font-bold text-[#0a1f44]">Our Mission</h3>
        </div>
        <p className="text-gray-600 text-[15px] leading-[1.8]">{config.mission}</p>
      </div>
    </div>
  );
}

/* 4. PROGRAMMES (horizontal switch + detail) */
export function SchoolProgrammes({ config }) {
  const [selected, setSelected] = useState(0);
  const active = config.programmes[selected];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-2 border border-gray-200 shadow-sm overflow-x-auto">
        <div className="flex gap-2 min-w-max">
          {config.programmes.map((prog, idx) => (
            <button
              key={idx}
              onClick={() => setSelected(idx)}
              className={`px-5 py-2.5 rounded-lg text-[13.5px] font-semibold whitespace-nowrap transition-all ${
                selected === idx
                  ? "bg-[#0a1f44] text-white shadow-md"
                  : "text-gray-600 hover:bg-[#f0f4f8] hover:text-[#0a1f44]"
              }`}
            >
              {prog.name}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm">
        <div className="flex items-start gap-4 mb-6">
          <div className="bg-[#0a1f44] text-white p-3 rounded-lg shrink-0">
            <GraduationCap size={24} />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-[#0a1f44] leading-tight">{active.name}</h3>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="text-[11px] font-semibold text-[#0a1f44] bg-[#0a1f44]/10 px-3 py-1 rounded-full">
                {active.level}
              </span>
              <span className="text-[11px] font-semibold text-[#f58220] bg-[#f58220]/10 px-3 py-1 rounded-full">
                {active.duration}
              </span>
            </div>
          </div>
        </div>
        <p className="text-gray-700 text-[15px] leading-[1.8] mb-6">{active.desc}</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-[#f8fafc] rounded-lg p-4 border border-gray-100">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">Duration</p>
            <p className="text-[15px] font-bold text-[#0a1f44]">{active.duration}</p>
          </div>
          <div className="bg-[#f8fafc] rounded-lg p-4 border border-gray-100">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">Eligibility</p>
            <p className="text-[14px] font-semibold text-[#0a1f44]">{active.eligibility}</p>
          </div>
          <div className="bg-[#f8fafc] rounded-lg p-4 border border-gray-100">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">Intake / Seats</p>
            <p className="text-[15px] font-bold text-[#0a1f44]">{active.seats}</p>
          </div>
        </div>
        <Link
          to="/admission/online-form"
          className="inline-flex items-center gap-2 bg-[#f58220] text-white px-7 py-3 rounded-full font-bold text-sm hover:bg-orange-600 transition shadow-lg"
        >
          Apply Now <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}

/* 5. DEPARTMENTS */
export function SchoolDepartments({ config }) {
  return (
    <div className="space-y-4">
      {config.departments.map((dept, idx) => (
        <div
          key={idx}
          className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex gap-5 items-start hover:border-[#f58220]/40 transition-colors"
        >
          <div className="bg-[#0a1f44] text-white p-3 rounded-lg shrink-0">
            <Gavel size={22} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#0a1f44] mb-1.5">{dept.name}</h3>
            <p className="text-gray-600 text-[14.5px] leading-relaxed">{dept.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* 6. PHOTO GALLERY */
export function SchoolPhotoGallery({ config }) {
  return (
    <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="rounded-lg overflow-hidden h-[190px] bg-gray-100 group cursor-pointer">
            <img
              src={`/schools/${config.slug}/photo${n}.jpg`}
              alt={`Photo ${n}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://via.placeholder.com/500x300?text=Photo";
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/* 7. VIDEO GALLERY */
export function SchoolVideoGallery({ config }) {
  const videos = [
    { title: `${config.name} Orientation Program`, thumb: `/schools/${config.slug}/video1.jpg` },
    { title: "Campus Highlights", thumb: `/schools/${config.slug}/video2.jpg` },
    { title: "Student Achievements", thumb: `/schools/${config.slug}/video3.jpg` },
  ];
  return (
    <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {videos.map((vid, idx) => (
          <div key={idx} className="rounded-lg overflow-hidden border border-gray-200 group cursor-pointer">
            <div className="relative h-[170px] bg-gray-100">
              <img
                src={vid.thumb}
                alt={vid.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://via.placeholder.com/500x300?text=Video";
                }}
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <div className="bg-white text-[#0a1f44] p-3 rounded-full group-hover:scale-110 transition shadow-lg">
                  <Play size={20} fill="currentColor" />
                </div>
              </div>
            </div>
            <div className="p-4">
              <h3 className="text-[#0a1f44] font-semibold text-sm">{vid.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}