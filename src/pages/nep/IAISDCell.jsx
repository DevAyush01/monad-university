import { Building2, Target, ListChecks, FileCheck } from "lucide-react";

export default function IAISDCell() {
  const committee = [
    { sNo: 1, name: "Mr. Vikas Tyagi", desig: "Nodal Officer" },
    { sNo: 2, name: "Dr. Amit Singh", desig: "Member" },
    { sNo: 3, name: "Dr. Arun Jardon", desig: "Member" },
    { sNo: 4, name: "Dr. Deepanshu Agarwal", desig: "Member" },
    { sNo: 5, name: "Mr. Chetanya Gupta", desig: "Member" },
    { sNo: 6, name: "Mr. Vishal Vaashistha", desig: "Member" },
  ];

  const salientPoints = [
    "To fill the gap by training standards among students and requirement of skilled manpower by companies.",
    "To identify the professional and skill education fields.",
    "To identify regional industries/institution for the internship programme for students.",
    "Training of the students for the recruitment procedure/ placement.",
    "To prepare the programme in conjunction with local industries for the skill development.",
    "To assess the Increasing interdependence between academia and industry through innovations.",
    "To discuss innovative models and options for facilitating the exchange of perspectives between industry and academia.",
    "To find plausible solutions and benefits to strengthen the industry-academia integration and engender the symbiotic partnership.",
    "To draw up agreements, MoU's with companies to help the students' skills in line with industry requirements and take more skill development initiatives.",
    "To conduct /organize personality development classes for the students",
    "To organize the lectures by the eminent personalities/ speakers from industry and training institution.",
  ];

  const guidelines = [
    "Draft the proposal to organize any activity in the cell.",
    "Proposal to Member- Secretary for approval.",
    "Perusal by the Chairmen.",
    "Implementation of the activity.",
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop" 
              alt="IAISD Cell" 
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
                IAISD Cell
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT (White Box) === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-10">
          
          {/* Heading & Objectives */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Building2 className="text-[#f58220]" size={28} />
              <h2 className="text-2xl font-bold text-[#f58220]">
                INDUSTRY- ACADEMIA INTEGRATION AND SKILL DEVELOPMENT CELL
              </h2>
            </div>
            <h3 className="text-lg font-bold text-[#0059a3] mb-2">Objectives:-</h3>
            <p className="text-gray-700 text-[15.5px] leading-relaxed text-justify">
              The main objective of the <strong>Industry- Academia Integration and Skill Development Cell</strong> is to provide adequate training to market-relevant. The main objective of this cell is to bridge the gap between academia and Industry. Thereby, providing well-groomed, employable students to take up the challenges in the industry. It also aims to create opportunities for the development of talent for their employment.
            </p>
          </div>

          {/* Salient Points */}
          <div>
            <h3 className="text-lg font-bold text-[#0059a3] mb-4">Salient Points</h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {salientPoints.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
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

          {/* Procedure */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#0059a3]">Procedure of the cell:-</h3>
            <p className="text-gray-700 text-[15.5px] leading-relaxed text-justify">
              The University, in its effort to maximize the teaching learning outcome, has established IAISD that offers unique platform and opportunity to the students to have a wholesome learning experience. The important events will be organized and initiatives will be taken by this cell.
            </p>
            <p className="text-gray-700 text-[15.5px] leading-relaxed text-justify">
              The University has established the <strong>Industry- Academia Integration and Skill Development Cell</strong> that will provide Monad University vs. industry interaction interface. The Cell was conceived with the objective of imparting a better understanding of the needs of industry among our students. There is also an effort, in future, to draw up agreements, MoU's with companies to help the university develop students' skills in line with industry requirements and take more skill development initiatives. The cell will also work towards organizing seminars and workshops to guide students on emerging career options, and to improve skills of the students for greater success in group discussions and personal interviews, and to invite experts from industry as well as academia to address and guide the students.
            </p>
          </div>

          {/* Regular Follow Up */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#0059a3]">Regular Follow Up:-</h3>
            <p className="text-gray-700 text-[15.5px] leading-relaxed">
              The cell will work on the guidelines of the university which are given time to time for Students.
            </p>
            <p className="text-gray-700 text-[15.5px] leading-relaxed">
              If a student takes admission in the university, the cell will provide better environment, quality education and follow all the rules and regulations of the university, AIU (Association of Indian Universities) and U.P higher education.
            </p>
          </div>

          {/* Working Guidelines */}
          <div>
            <h3 className="text-lg font-bold text-[#0059a3] mb-4">Working Guidelines:-</h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {guidelines.map((g, idx) => (
                <li key={idx}>{g}</li>
              ))}
            </ul>
          </div>

          {/* Forms Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <div className="bg-[#f8f9fa] p-6 rounded-2xl border border-gray-200">
              <h3 className="text-xl font-bold text-[#0059a3] mb-3 flex items-center gap-2">
                <FileCheck size={22} /> Feed back form
              </h3>
              <p className="text-gray-600 text-[15px] mb-4">Click on the button to open the Feedback Form:</p>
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
              <p className="text-gray-600 text-[15px] mb-4">Click on the button to open the Complaint Form:</p>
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