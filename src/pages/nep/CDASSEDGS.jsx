import { Accessibility, FileCheck, Target } from "lucide-react";

export default function CDASSEDGS() {
  const committee = [
    { sNo: 1, name: "Dr. Garima Gupta", desig: "Nodal Officer" },
    { sNo: 2, name: "Dr. Sushil Kumar", desig: "Member" },
    { sNo: 3, name: "Mr. Moolraj Tyagi", desig: "Member" },
  ];

  const objectives = [
    "To inspire SEDGs to participate in various activities of University.",
    "To create awareness regarding policies pertaining to SEDGs and helps them in awaiting them.",
    "To establish help desk for differently abled students.",
    "To make sure the requirements of differently abled students, are fulfilled in University.",
    "To provide information to University authority about needs of person with disability.",
    "To create awareness regarding policies pertaining to person with disabilities and help them in availing.",
  ];

  const moreObjectives = [
    "To provide counselling to differently abled individuals and SEDGs.",
    "To provide guidance to avail scholarship from different funding agencies.",
    "To provide infrastructural needs to enable them to easily access classrooms, laboratories, toilets etc for barrier free learning environment.",
    "To expose the full participation and equality as well as suitable placement opportunities for educated disabled students in public as well as private sector earlier prises.",
    "To organize sports and cultural events for person with disabilities.",
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1600&auto=format&fit=crop" 
              alt="CDAS & SEDGS" 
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
                CDAS & SEDGS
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
              <Accessibility className="text-[#f58220]" size={28} />
              <h2 className="text-2xl font-bold text-[#f58220]">
                DIFFERENTLY ABLED STUDENTS & SEDGS
              </h2>
            </div>
            <p className="text-gray-700 text-[15.5px] leading-relaxed text-justify">
              In pursuance of UP Govt. Order ref no-142/Sattar-3-2021-08(35) TC 1 on 15 Jan 2021 on effective implementation of National Education Policy (NEP) 2020, the University has constituted cell for differently Abled students and SEDGs.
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

          {/* Objectives */}
          <div>
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">The objectives of cell according to NEP are as follows</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {objectives.map((obj, idx) => <li key={idx}>{obj}</li>)}
            </ul>
          </div>

          {/* More Objectives */}
          <div>
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">
              Apart from above objectives, committee decided certain more objectives
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {moreObjectives.map((obj, idx) => <li key={idx}>{obj}</li>)}
            </ul>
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

        </div>
      </div>
    </div>
  );
}