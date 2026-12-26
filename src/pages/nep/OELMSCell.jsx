import { Monitor, ListChecks, FileCheck, Target } from "lucide-react";

export default function OELMSCell() {
  const committee = [
    { sNo: 1, name: "Dr. Arvind Tiwari", desig: "Nodal Officer" },
    { sNo: 2, name: "Dr. Sourabhi Dutta", desig: "Member" },
    { sNo: 3, name: "Dr. Deepanshu Agarwal", desig: "Member" },
    { sNo: 4, name: "Dr. Amit Chaudhary", desig: "Member" },
    { sNo: 5, name: "Dr. Ritu Chikkara", desig: "Member" },
    { sNo: 6, name: "Dr. Vishal Vashista", desig: "Member" },
    { sNo: 7, name: "Mr. Rajeev Kumar", desig: "Member" },
    { sNo: 8, name: "Mr. Zeeshan", desig: "Member" },
  ];

  const features = [
    "LMS integrations.",
    "Data tracking.",
    "Personalized user experience.",
    "Offline learning trackers.",
    "Automated alerts and notifications.",
    "Centralized learning materials.",
    "Flexible reporting and analytics.",
    "Remote or mobile-workforce ready.",
  ];

  const objectives = [
    "Working according to UP ONLINE Education Policy.",
    "To develop the LMS of the institute and its execution.",
    "Digitalization of the official tasks.",
    "To make available of the pre-loaded tabs in university library.",
    "To establish e-learning parks.",
    "24*7 availability of internet for students.",
    "To fix rates of E-facilities.",
    "To help the students in credits transfer.",
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1588702547919-26089e690ecc?q=80&w=1600&auto=format&fit=crop" 
              alt="OE & LMS Cell" 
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
                OE & LMS Cell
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
              <Monitor className="text-[#f58220]" size={28} />
              <h2 className="text-2xl font-bold text-[#f58220]">
                ONLINE EDUCATION & LMS CELL
              </h2>
            </div>
            <p className="text-gray-700 text-[15.5px] leading-relaxed text-justify">
              Online education is electronically supported learning methodology that based on the Internet to teach and learn outside of traditional classrooms and away from college campuses. It is a virtual training environments with much more flexibility than a traditional classroom. The Learning Management System(LMS) currently used in the University is an ERP that has been customized for this institution by on expert team. It is a one login, seamless program that covers Analytics, Finance, Non-Academic functions and Academic functions. It allows Governance, Management and aids Regulatory Compliance. Academics module takes care of all that is central to learning and teaching. It allows for sharing schedules, sharing materials in text, image, ppt or video formats, attendance, results, discussion forums, handle notifications, conduct quizzes, etc. Teaching module aids in efficiently managing duties including academic calendar, planning, scheduling, course files, mentoring, time table, projects and many more. The main purpose of Learning Management Systems is to enhance the learning process in fact this become very much useful in this COVID-19 period. A Learning Management System not only delivers content, but also handles registering courses, course administration, skill gap analysis, tracking, and reporting. Enhance the quality of learning and teaching. Meet the learning style or needs of students. Improve the efficiency and effectiveness. Improve user-accessibility and time flexibility to engage learners in the learning process. Everyone learns differently, so a good LMS should adapt to the user. You need a system that has custom accessibility, flexible display settings and multiple evidencing methods to suit a wide range of courses and learning styles. Look out for an LMS that can be used for training, learning and assessment together. Learning management systems (LMS) help you deliver training materials and organize skills development within your organization.
            </p>
          </div>

          {/* Salient Features */}
          <div>
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">Salient Features of LMS</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {features.map((f, idx) => <li key={idx}>{f}</li>)}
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

          {/* Objectives */}
          <div>
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">
              Objectives of Online Education Cell and LMS Cell
            </h2>
            <p className="text-gray-600 text-[15px] mb-4">
              (Provided by UPHED Letter no142/sattar-3-2021-08(35)2020)
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {objectives.map((obj, idx) => <li key={idx}>{obj}</li>)}
            </ul>
          </div>

          {/* Forms */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#f8f9fa] p-6 rounded-2xl border border-gray-200">
              <h3 className="text-xl font-bold text-[#0059a3] mb-3 flex items-center gap-2">
                <FileCheck size={22} /> Feed back form
              </h3>
              <a 
                href="https://docs.google.com/forms/d/e/1FAIpQLScN-vvypFuhO2p3zgBq_Kg-cX4erJ1s3ZWu5stxqe5vN_78cw/viewform" 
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
                href="https://docs.google.com/forms/d/e/1FAIpQLSf-OcZwuW5FRmOe_anCJqqU4K9jpzoDKNAYn7SVuXbpSSYPAA/viewform" 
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