import { Globe, FileCheck, Target } from "lucide-react";

export default function ISCCell() {
  const committee = [
    { sNo: 1, name: "Dr. Riyaz Mohd.", mobile: "-", responsibility: "-", desig: "Nodal Officer" },
    { sNo: 2, name: "Dr. Anshu Tyagi", mobile: "-", responsibility: "-", desig: "Member" },
  ];

  const objectives = [
    "To help International students to get admission and refer to the updated higher education guidelines.",
    "To make aware about the government facilities for International Students.",
    "To help to get education Visa for International Students.",
    "To upload FAQ on website for International students",
    "To Integrate International Students into the University premises and activities without any obstacles.",
  ];

  const sop = [
    "To be in touch with international institutes and government for quality education.",
    "To contact international Institutes for students counseling.",
    "To give better opportunity in all courses running in the university for International Students.",
    "To provide better environment during study in the campus.",
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1600&auto=format&fit=crop" 
              alt="ISC Cell" 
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
                ISC Cell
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
              <Globe className="text-[#f58220]" size={28} />
              <h2 className="text-2xl font-bold text-[#f58220]">
                INTERNATIONAL STUDENT CELL
              </h2>
            </div>
            <p className="text-gray-700 text-[15.5px] leading-relaxed text-justify">
              The International Student Cell of Monad University is constituted with a purpose to take utmost care of International Students during their stay. The friendly atmosphere in our campus makes it easy for International Students to settle fast into a homogenous and cosmopolitan culture. The Cell would work to ensure support and integrate International Students in various events of the University.
            </p>
          </div>

          {/* Committee Table */}
          <div>
            <h2 className="text-2xl font-bold text-[#f58220] mb-4">Constitution of the Committee</h2>
            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm max-w-2xl">
              <table className="w-full text-left border-collapse bg-white">
                <thead>
                  <tr className="bg-[#0059a3] text-white text-sm uppercase tracking-wider">
                    <th className="py-3 px-4 font-semibold w-16">S.No</th>
                    <th className="py-3 px-4 font-semibold">Name</th>
                    <th className="py-3 px-4 font-semibold">Mobile</th>
                    <th className="py-3 px-4 font-semibold">Responsibility</th>
                    <th className="py-3 px-4 font-semibold">Designation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-[15px] text-gray-700">
                  {committee.map((member) => (
                    <tr key={member.sNo} className="hover:bg-gray-50">
                      <td className="py-3 px-4 text-gray-500">{member.sNo}</td>
                      <td className="py-3 px-4 font-bold text-gray-900">{member.name}</td>
                      <td className="py-3 px-4">{member.mobile}</td>
                      <td className="py-3 px-4">{member.responsibility}</td>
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

          {/* SOP */}
          <div>
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">
              Standard operating Procedure of the cell
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {sop.map((s, idx) => <li key={idx}>{s}</li>)}
            </ul>
          </div>

          {/* Regular Follow Up */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-[#0059a3]">Regular Follow Up</h2>
            <p className="text-gray-700 text-[15.5px] leading-relaxed">
              The cell will work on the guidelines of the university which are given time to time for International Students.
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
                href="https://docs.google.com/forms/d/e/1FAIpQLSdBXP7nJ5ia2T0DN3f9y58wjkN_oRuWiLBZS4uqY2B3GtEjNg/viewform?usp=sf_link" 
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
                href="https://docs.google.com/forms/d/e/1FAIpQLSen1CKHeNyaDROf3-bbeqPl1GPvRS1lq_KOjoPIlHI6F6waXg/viewform?usp=sf_link" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#e60000] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-red-700 transition shadow-md"
              >
                Click Here <Target size={18} />
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}