import { Building2 } from "lucide-react";

export default function IDPCell() {
  const committee = [
    { sNo: 1, name: "Dr. Richa yadav", desig: "Nodal Officer" },
    { sNo: 2, name: "Dr. Pankaj Singh", desig: "Member" },
    { sNo: 3, name: "Dr. Shilpi Singh", desig: "Member" },
    { sNo: 4, name: "Mr. Pradeep Kumar", desig: "Member" },
    { sNo: 5, name: "Dr. Sunil Kumar Sriwas", desig: "Member" },
    { sNo: 6, name: "Mr. Manoj Saini (IT)", desig: "Member" },
    { sNo: 7, name: "Mr. Ashish Kumar(Law)", desig: "Member" },
  ];

  const objectives = [
    "To prepare annual development plan for the institution.",
    "To establish Institution Innovation council (IIC).",
    "Registration of institute on NIRF according to guidelines provided by UP government.",
    "Participation of institute in NIRF and ARIIA.",
    "Improvement of institutional campus (provision of more facilities to pupils like the supply of drinking water, sanitary facilities and medical facilities construction, maintenance and repair of institutional building.)",
    "Improvement of academic facilities(organization of seminars, conferences,workshop,FDP etc in institution)",
    "Improvement of co-curriculum activities(organization of physical activities and social service projects).",
    "Institutional improvement projects like adult education programme, maintenance of love for ecological equilibrium.",
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop" 
              alt="IDP Cell" 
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
                IDP Cell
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
              <Building2 className="text-[#f58220]" size={28} />
              <h2 className="text-2xl font-bold text-[#f58220]">
                INSTITUTIONAL DEVELOPMENT CELL
              </h2>
            </div>
            <div className="space-y-4 text-gray-700 text-[15.5px] leading-relaxed text-justify">
              <p>
                Institutional planning is a programme of development and improvement prepared by an educational institution on the basis of its felt needs and the resources available or likely to be available with a view to improving the programme and practices of institute. It is based on the principle of optimum utilization of the resources available in the institute and the community.
              </p>
              <p>
                Institutional development cell aim of bringing about improvements in system of education, improvement of institutional campus, improvements of academic facilities .The institutional plan should be drawn by the institution concerned with the active cooperation of faculty members by Better planning and hard work to improve the quality of education within its existing resources.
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

          {/* Objectives */}
          <div>
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">OBJECTIVE OF INSTITUTIONAL DEVELOPMENT CELL</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {objectives.map((obj, idx) => <li key={idx}>{obj}</li>)}
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}