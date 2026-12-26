import { BookOpen, Globe, Camera, FileCheck, Target } from "lucide-react";

export default function ILCACell() {
  const committee = [
    { sNo: 1, name: "Dr. Soma Das", desig: "Nodal Officer" },
    { sNo: 2, name: "Dr. Garima Gupta", desig: "Member" },
    { sNo: 3, name: "Mr. Ravendra Kumar", desig: "Member" },
    { sNo: 4, name: "Dr. Vinita Sharma", desig: "Member" },
  ];

  const objectives = [
    "To Identify and organize programs on regional culture and arts.",
    "To Integrate regional culture and arts into the curriculum.",
    "To participate in regional, national and international culture and art festivals.",
    "To organize regional, national and international culture and art festivals.",
    "To establish the Indian Language Development Center and to connect teachers and students who know different Indian languages.",
    "To help the students to learn various Indian Languages through online/offline.",
  ];

  const procedure = [
    "To motivate Indian Students to know regional languages art and culture.",
    "To conduct programs on Indian folk , Art and Craft.",
    "To give better opportunity in all students in the university to promote Indian Art, craft and local languages.",
    "To provide better environment and quality education to the students.",
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1532375810709-75b1da00537c?q=80&w=1600&auto=format&fit=crop" 
              alt="ILCA Cell" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                NEP-2020
              </span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-tight mb-6">
                ILCA Cell
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-10">
          
          <div>
            <div className="flex items-center gap-3 mb-4">
              <BookOpen className="text-[#f58220]" size={28} />
              <h2 className="text-2xl font-bold text-[#f58220]">
                THE INDIAN LANGUAGE,CULTURE AND ART'S CELL
              </h2>
            </div>
            <p className="text-gray-700 text-[15.5px] leading-relaxed text-justify">
              India is a gold mine of culture, developed over thousands of years and manifested in the form of arts, works of literature, customs, traditions, linguistic expressions, heritage sites, and more. The vision of the cell is to preserve, promote and disseminate all forms of Language, art and culture in order to achieve holistic goal.
            </p>
          </div>

          {/* Committee Table */}
          <div>
            <h2 className="text-2xl font-bold text-[#f58220] mb-4">Constitution of the Committee</h2>
            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm max-w-xl">
              <table className="w-full text-left border-collapse bg-white">
                <thead>
                  <tr className="bg-[#0059a3] text-white text-sm uppercase tracking-wider">
                    <th className="py-3 px-4 font-semibold w-16">S.No</th>
                    <th className="py-3 px-4 font-semibold">Name</th>
                    <th className="py-3 px-4 font-semibold">Designation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-[15px] text-gray-700">
                  {committee.map((member) => (
                    <tr key={member.sNo} className="hover:bg-gray-50">
                      <td className="py-3 px-4 text-gray-500">{member.sNo}</td>
                      <td className="py-3 px-4 font-bold text-gray-900">{member.name}</td>
                      <td className="py-3 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          member.desig === "Nodal Officer" ? "bg-blue-100 text-[#0059a3]" : "bg-gray-100 text-gray-600"
                        }`}>
                          {member.desig}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Objective */}
          <div>
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">Objective</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {objectives.map((obj, idx) => <li key={idx}>{obj}</li>)}
            </ul>
          </div>

          {/* Procedure */}
          <div>
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">Procedure of the cell</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {procedure.map((p, idx) => <li key={idx}>{p}</li>)}
            </ul>
          </div>

          {/* Regular Follow Up */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-[#0059a3]">Regular Follow Up</h2>
            <p className="text-gray-700 text-[15.5px] leading-relaxed">
              The cell will work on the guidelines of the university which are given time to time for Students.
            </p>
            <p className="text-gray-700 text-[15.5px] leading-relaxed">
              If a student takes admission in the university, the cell will provide better environment, quality education and follow all the rules and regulations of the university, AIU (Association of Indian Universities) and U.P higher education.
            </p>
          </div>

          {/* Forms */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#f8f9fa] p-6 rounded-2xl border border-gray-200">
              <h3 className="text-xl font-bold text-[#0059a3] mb-3 flex items-center gap-2">
                <FileCheck size={22} /> Feed back form
              </h3>
              <a 
                href="https://docs.google.com/forms/d/e/1FAIpQLSc5HTcBHG2XnR7JtOgjyULIl7QDJdeAC_naLFp3aFKKuHFcRA/viewform?pli=1" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#0059a3] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-blue-800 transition shadow-md"
              >
                Click Here <Target size={18} />
              </a>
            </div>

            <div className="bg-[#f8f9fa] p-6 rounded-2xl border border-gray-200">
              <h3 className="text-xl font-bold text-[#e60000] mb-3 flex items-center gap-2">
                <FileCheck size={22} /> Complaint form
              </h3>
              <a 
                href="https://docs.google.com/forms/d/e/1FAIpQLSctE6frefyCyZPxFaaAqOdXw4_Map-hZjd9Y0DG1xrJgVF0Jw/viewform" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#e60000] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-red-700 transition shadow-md"
              >
                Click Here <Target size={18} />
              </a>
            </div>
          </div>

          {/* Photo Gallery */}
          <div>
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4 flex items-center gap-2">
              <Camera size={24} /> Photo Gallery
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((num) => (
                <div key={num} className="rounded-2xl overflow-hidden shadow-md border border-gray-200 h-[200px]">
                  <img 
                    src={`/ilca/ilca-${num}.jpg`} 
                    alt={`ILCA Activity ${num}`} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://via.placeholder.com/300x200?text=ILCA+Activity";
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}