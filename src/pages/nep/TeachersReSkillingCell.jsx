import { Users, BookOpen, FileText } from "lucide-react";

export default function TeachersReSkillingCell() {
  const committee = [
    { sNo: 1, name: "Dr. Shilpi Singh", desig: "Nodal Officer" },
    { sNo: 2, name: "Dr. Arun Jardon", desig: "Member" },
    { sNo: 3, name: "Dr. Ritu Chikkara", desig: "Member" },
    { sNo: 4, name: "Dr. Pawan Sharma", desig: "Member" },
    { sNo: 5, name: "Mr. Sumit Kumar", desig: "Member" },
  ];

  const objectives = [
    "To develop \"Yearly Training Calendar\" for teachers.",
    "To organize training programmes for teachers.",
    "To inform teachers about Regional, National and International training programmes.",
    "To aware teachers about future technology to be used.",
  ];

  const programmes = [
    "The TRSC has been organised webinar on 16.04.21 on \"Need & Importance of Teacher Re-Skilling\" and \"Covid-19 Challenges & other Issues of Teacher Re-Skilling\". In which Dr NM Shah gives a talk on \"Need & Importance of Teacher Re-Skilling\" and Mr Sumit Kumar gives a talk on \"Need & Importance of Teacher Re-Skilling\". Programme was organised on Google Meet and link _was shared to Monad group.",
    "The TRSC share the detail of webinar on Monad faculty group on 31.07.21 by Govt. PG College, Garhakota, sagar, mp on topic Positive attitude towards Females (in today's concern), on 31st July, 2021,.",
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1600&auto=format&fit=crop" 
              alt="Teacher's Re-Skilling Cell" 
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
                Teacher's Re-Skilling Cell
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
              <Users className="text-[#f58220]" size={28} />
              <h2 className="text-2xl font-bold text-[#f58220]">
                TEACHER RE-SKILLING CELL
              </h2>
            </div>
            <h3 className="text-lg font-bold text-[#0059a3] mb-2">About</h3>
            <div className="space-y-4 text-gray-700 text-[15.5px] leading-relaxed text-justify">
              <p>
                Teaching Re Skilling Cell has been established by Monad University to develop faculty. The Cell will organize or will provide other platforms to the teachers to enhance their skills about pedagogy and technology. The Cell will also organize seminars/webinars and workshops etc in the campus and may invite resource person from within the university or from outside of the university.
              </p>
              <p>
                We are living in an era of accelerating change, not only with regard to technology development, but also on the economic and social level. In the past decade or two, teaching has changed significantly. Institutions today may not be what some of us remember from our own childhood. Changes have affected both the opportunities and the challenges of teaching, as well as the attitudes, knowledge, and skills needed to prepare for a teaching career. Recent technological advances have affected many areas of our lives, including the way we communicate, collaborate, learn and off course teach. Pandemic/Corona-19 has changed the scenario all of sudden. Never before could learning be happening the way it is now - everywhere, all the time, on any possible topic, supporting any possible learning style or preference.
              </p>
              <p>
                Teacher Re-Skilling Cell will organize various programs and workshops for capacity building of faculty. Programmes will be mainly skill-based. Through these trainings and workshops participants will be oriented and trained as per new education policies (NEP-2020) and educational pedagogy & classroom management.
              </p>
            </div>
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

          {/* Programme */}
          <div>
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">
              PROGRAMME ORGANISED / FACILITATE by CEIL
            </h2>
            <ul className="list-disc pl-6 space-y-3 text-gray-700 text-[15.5px]">
              {programmes.map((p, idx) => <li key={idx}>{p}</li>)}
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}