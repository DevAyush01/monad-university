import { HeartHandshake, FileCheck, Target } from "lucide-react";

export default function MCCell() {
  const committee = [
    { sNo: 1, name: "Dr. Shilpi Singh", desig: "Nodal Officer" },
    { sNo: 2, name: "Dr. Soma Das", desig: "Member" },
    { sNo: 3, name: "Dr. Amit Rathore", desig: "Member" },
    { sNo: 4, name: "Dr. Maheep Mishra", desig: "Member" },
  ];

  const objectives = [
    "To monitor the student's regularity & discipline.",
    "To establish feeling of mutual understanding between teachers and students.",
    "Counseling of students for solving their problems and provide confidence to improve their quality of life.",
    "Guide the students to choose right career path for bright future, higher studies, Entrepreneurship, etc.",
    "To help students in planning for realistic, educational and vocational choices.",
    "To enable the parents to know about the performance & regularity of their wards.",
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1573497620053-ea5300f94f21?q=80&w=1600&auto=format&fit=crop" 
              alt="MC Cell" 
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
                MC Cell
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
              <HeartHandshake className="text-[#f58220]" size={28} />
              <h2 className="text-2xl font-bold text-[#f58220]">
                MENTORING AND COUNSELING CELL
              </h2>
            </div>
            <p className="text-gray-700 text-[15.5px] leading-relaxed text-justify">
              Mentoring and Counseling Cell is constituted to support and encourage the students to manage their own learning in order that they may maximize their potential, develop their skills, improve their performance and become the person they want to be.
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
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">OBJECTIVE OF THE CELL</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {objectives.map((obj, idx) => <li key={idx}>{obj}</li>)}
            </ul>
          </div>

          {/* Feedback Form */}
          <div className="bg-[#f8f9fa] p-6 rounded-2xl border border-gray-200 max-w-xl">
            <h3 className="text-xl font-bold text-[#0059a3] mb-3 flex items-center gap-2">
              <FileCheck size={22} /> Feed back form
            </h3>
            <a 
              href="https://docs.google.com/forms/d/1upPmPkokcm8GQ0RpICHoaXGP9KOTaVWFOoem9EWOKLs/viewform?edit_requested=true" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0059a3] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-blue-800 transition shadow-md"
            >
              Click Here <Target size={18} />
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}