import { useState } from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Play,
  Quote,
  Briefcase,
  Gavel,
  Library,
  HeartHandshake,
  CheckCircle2,
  Target,
  Award,
  Users,
  Scale,
  ArrowRight,
} from "lucide-react";

/* ---------- 1. ABOUT ---------- */
export function AboutContent() {
  const highlights = [
    { icon: Gavel, text: "Moot Court Sessions" },
    { icon: Scale, text: "Legal Aid Clinics" },
    { icon: Briefcase, text: "Industry Internships" },
    { icon: Users, text: "Guest Lectures by Judges" },
  ];

  return (
    <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-5 text-gray-700 text-[15px] leading-[1.8] text-justify">
          <p>
            The School of Law (SOL) has distinguished core faculty members from industry and academia, apart from many visiting professors, eminent researchers and teaching/research assistants. Faculty members of the School are actively involved in different domains of research and teaching.
          </p>
          <p>
            School of Law has a team of faculty members with rich experience in research, industry and academics. The team members are handpicked from reputed institutions on the basis of their expertise in the different domains of Law. The unique blend of undergraduate and graduate research emphasized within our faculty provides a broader foundation and grasp of the multifaceted problems faced today by all members of our society.
          </p>
        </div>

        <div>
          <div className="bg-[#f8fafc] rounded-xl p-6 border border-gray-100">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#0a1f44] mb-4 flex items-center gap-2">
              <Award className="text-[#f58220]" size={18} />
              School Highlights
            </h3>
            <ul className="space-y-3">
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <li key={idx} className="flex items-center gap-3 text-[14px] text-gray-700">
                    <span className="bg-[#f58220]/10 text-[#f58220] p-1.5 rounded-md">
                      <Icon size={15} />
                    </span>
                    {item.text}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- 2. DEAN ---------- */
export function DeanContent() {
  return (
    <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm">
      <div className="flex flex-col md:flex-row gap-10 items-start">
        <div className="w-[180px] h-[220px] rounded-xl overflow-hidden shadow-md border border-gray-100 shrink-0">
          <img
            src="/faculties/amit-choudhary.jpg"
            alt="Dr. Amit Choudhary"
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
            "Education is the best friend. An educated person is respected everywhere."
          </p>
          <p className="text-gray-600 text-[15px] leading-[1.8]">
            The School of Law is committed to academic excellence, with special focus on teaching-learning process, research and holistic development. The school provides multi-disciplinary and inter-disciplinary competence and leadership to its students.
          </p>
          <div className="mt-6 pt-5 border-t border-gray-100">
            <h3 className="text-base font-bold text-[#0a1f44] tracking-wide">DR. AMIT CHOUDHARY</h3>
            <p className="text-sm text-[#f58220] font-medium mt-0.5">Dean, School of Law</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- 3. VISION ---------- */
export function VisionContent() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm border-t-4 border-t-[#0a1f44]">
        <div className="flex items-center gap-3 mb-4">
          <Target size={22} className="text-[#0a1f44]" />
          <h3 className="text-lg font-bold text-[#0a1f44]">Our Vision</h3>
        </div>
        <p className="text-gray-600 text-[15px] leading-[1.8]">
          To be a globally recognized centre of legal education, producing competent and ethical legal professionals who contribute to the justice system and society at large.
        </p>
      </div>

      <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm border-t-4 border-t-[#f58220]">
        <div className="flex items-center gap-3 mb-4">
          <CheckCircle2 size={22} className="text-[#f58220]" />
          <h3 className="text-lg font-bold text-[#0a1f44]">Our Mission</h3>
        </div>
        <p className="text-gray-600 text-[15px] leading-[1.8]">
          To provide quality legal education through innovative teaching methodologies, practical training, and research, while inculcating professional ethics and social responsibility in our students.
        </p>
      </div>
    </div>
  );
}

/* ---------- 4. PROGRAMMES (Horizontal Switch + Detail) ---------- */
export function ProgrammesContent() {
  const programmes = [
    {
      name: "BBA-LLB",
      duration: "5 Years",
      level: "Integrated",
      desc: "A comprehensive integrated programme combining business administration and legal studies, preparing students for corporate law and management roles.",
      eligibility: "10+2 in any stream with minimum 50% marks",
      seats: "120",
    },
    {
      name: "Ph.D (Law)",
      duration: "3+ Years",
      level: "Doctoral",
      desc: "Advanced research programme focused on original legal scholarship, publication, and contribution to legal theory and practice.",
      eligibility: "LL.M with minimum 55% marks + entrance test",
      seats: "20",
    },
    {
      name: "LL.M with Criminal Law",
      duration: "2 Years",
      level: "Postgraduate",
      desc: "Specialization in criminal law, criminology, forensic science, and criminal justice administration.",
      eligibility: "LL.B with minimum 50% marks",
      seats: "60",
    },
    {
      name: "LL.M with Business Law",
      duration: "2 Years",
      level: "Postgraduate",
      desc: "Specialization in corporate law, taxation, intellectual property, and commercial transactions.",
      eligibility: "LL.B with minimum 50% marks",
      seats: "60",
    },
    {
      name: "LL.B",
      duration: "3 Years",
      level: "Undergraduate",
      desc: "Foundational law degree covering constitutional law, contracts, criminal law, torts, and procedural law.",
      eligibility: "Graduation in any stream with minimum 45% marks",
      seats: "180",
    },
    {
      name: "BA.LL.B",
      duration: "5 Years",
      level: "Integrated",
      desc: "Integrated programme blending humanities with legal education, ideal for careers in litigation, judiciary, and public policy.",
      eligibility: "10+2 in any stream with minimum 50% marks",
      seats: "120",
    },
  ];

  const [selected, setSelected] = useState(0);
  const active = programmes[selected];

  return (
    <div className="space-y-6">
      
      {/* TOP: Horizontal Programme Switch Tabs */}
      <div className="bg-white rounded-xl p-2 border border-gray-200 shadow-sm overflow-x-auto">
        <div className="flex gap-2 min-w-max">
          {programmes.map((prog, idx) => (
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

      {/* BOTTOM: Programme Detail Card */}
      <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm">
        
        {/* Title */}
        <div className="flex items-start gap-4 mb-6">
          <div className="bg-[#0a1f44] text-white p-3 rounded-lg shrink-0">
            <GraduationCap size={24} />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-[#0a1f44] leading-tight">
              {active.name}
            </h3>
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

        {/* Description */}
        <p className="text-gray-700 text-[15px] leading-[1.8] mb-6">
          {active.desc}
        </p>

        {/* Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-[#f8fafc] rounded-lg p-4 border border-gray-100">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
              Duration
            </p>
            <p className="text-[15px] font-bold text-[#0a1f44]">
              {active.duration}
            </p>
          </div>
          <div className="bg-[#f8fafc] rounded-lg p-4 border border-gray-100">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
              Eligibility
            </p>
            <p className="text-[14px] font-semibold text-[#0a1f44]">
              {active.eligibility}
            </p>
          </div>
          <div className="bg-[#f8fafc] rounded-lg p-4 border border-gray-100">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
              Intake / Seats
            </p>
            <p className="text-[15px] font-bold text-[#0a1f44]">
              {active.seats}
            </p>
          </div>
        </div>

        {/* Apply Button */}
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

/* ---------- 5. DEPARTMENTS ---------- */
export function DepartmentsContent() {
  const depts = [
    {
      name: "Department of Law",
      icon: Gavel,
      desc: "Dedicated to legal education, research, and practical training through moot courts, legal aid clinics, and industry internships.",
    },
    {
      name: "Research & Publications",
      icon: Library,
      desc: "Fostering scholarly research, legal publications, and academic collaborations across domains.",
    },
    {
      name: "Clinical Legal Education",
      icon: HeartHandshake,
      desc: "Hands-on training through legal aid clinics, moot courts, and community outreach programmes.",
    },
  ];

  return (
    <div className="space-y-4">
      {depts.map((dept, idx) => {
        const Icon = dept.icon;
        return (
          <div
            key={idx}
            className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex gap-5 items-start hover:border-[#f58220]/40 transition-colors"
          >
            <div className="bg-[#0a1f44] text-white p-3 rounded-lg shrink-0">
              <Icon size={22} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#0a1f44] mb-1.5">{dept.name}</h3>
              <p className="text-gray-600 text-[14.5px] leading-relaxed">{dept.desc}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- 6. PHOTO GALLERY ---------- */
export function PhotoGalleryContent() {
  const photos = [1, 2, 3, 4, 5, 6].map((n) => `/schools/law/photo${n}.jpg`);

  return (
    <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {photos.map((src, idx) => (
          <div key={idx} className="rounded-lg overflow-hidden h-[190px] bg-gray-100 group cursor-pointer">
            <img
              src={src}
              alt={`Photo ${idx + 1}`}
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

/* ---------- 7. VIDEO GALLERY ---------- */
export function VideoGalleryContent() {
  const videos = [
    { title: "Orientation Program", thumb: "/schools/law/video1.jpg" },
    { title: "Pariksha Pe Charcha", thumb: "/schools/law/video2.jpg" },
    { title: "Moot Court Final", thumb: "/schools/law/video3.jpg" },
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