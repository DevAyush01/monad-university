import { Users, Target, Calendar, Mail } from "lucide-react";

export default function ActivityClubCell() {
  const committee = [
    { sNo: 1, name: "Dr. Sunil Kumar Sriwas", desig: "Nodal Officer" },
    { sNo: 2, name: "Dr. Pradeep Kumar", desig: "Member" },
    { sNo: 3, name: "Dr. Soma Das", desig: "Member" },
    { sNo: 4, name: "Dr. Richa Yadav", desig: "Member" },
    { sNo: 5, name: "Ms. Mamta Choudhary", desig: "Member" },
    { sNo: 6, name: "Dr. Deepanshu Agarwal", desig: "Member" },
    { sNo: 7, name: "Dr. Susheel Kumar", desig: "Member" },
    { sNo: 8, name: "Mr. Rajeev Sharma", desig: "Member" },
  ];

  const objectives = [
    "Aim at encouraging the enthusiasts in innovation.",
    "De-stress students from their daily routine.",
    "To enhance the quality of our globe by growing more trees.",
    "To improve Communication Skills.",
    "To build self-confidence.",
    "To achieve economic, social and gender justice.",
    "To create awareness among the girls about the society.",
    "To enhance moral values",
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=1600&auto=format&fit=crop" 
              alt="Activity Club Cell" 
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
                Activity Club Cell
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT (White Box) === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-10">
          
          {/* Intro */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Users className="text-[#f58220]" size={28} />
              <h2 className="text-2xl font-bold text-[#f58220]">ACTIVITY CLUB</h2>
            </div>
            <p className="text-gray-700 text-[15.5px] leading-relaxed text-justify">
              Activity Club (also known as student activities) are student-focused extracurricular clubs and programs offered at a college or university. Activity Club is generally designed to allow students to become more involved on campus. Often, such activities provide the students with opportunities to develop leadership, social responsibility, citizenship, volunteerism, and employment experience.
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
            <p className="text-gray-700 text-[15.5px] mb-4">
              The Extra-curricular Club aims to harnessing, exploring the talent of the students apart from academic ability, and also focus on all around development of students.
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {objectives.map((obj, idx) => (
                <li key={idx}>{obj}</li>
              ))}
            </ul>
            <p className="mt-6 text-gray-700 text-[15.5px] font-medium">
              <strong>Plan of Action:</strong> To monitor and provide support to cultural committee and other clubs of University.
            </p>
          </div>

          {/* Cultural Activities */}
          <div>
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">Cultural Activities</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              <li>Annual day celebration.</li>
              <li>Celebrating historical days like Independence Day etc..</li>
              <li>Arranging Events like Rangoli Competition etc..</li>
              <li>Orientation Programme</li>
            </ul>
          </div>

          {/* Sports-Daily Activities */}
          <div>
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">Sports-Daily Activities</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              <li>Conducting Prayer session,</li>
              <li>Birthday wishes,</li>
              <li>Motivational thought/story sharing by staff & students</li>
              <li>Achievement of students & staff sharing etc...</li>
            </ul>
          </div>

          {/* 360 degree personality development */}
          <div>
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">360 degree personality development</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              <li>Arranging motivational/personality development talk.</li>
              <li>Arranging seminar for resume writing, public speaking etc..</li>
              <li>Arranging group discussion, debate, etc..</li>
            </ul>
          </div>

          {/* Email */}
          <div className="bg-[#f8f9fa] p-6 rounded-2xl border border-gray-200 flex items-center gap-4">
            <Mail className="text-[#e60000]" size={24} />
            <p className="text-gray-800 font-bold text-[16px]">
              Activity Club Email Id:{" "}
              <a href="mailto:activityclub@monad.edu.in" className="text-[#0059a3] hover:underline">
                activityclub@monad.edu.in
              </a>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}