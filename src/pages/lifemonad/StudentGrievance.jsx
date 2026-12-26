import { Users, FileText, Download, Mail, ShieldAlert } from "lucide-react";

export default function StudentGrievance() {
  const committee = [
    { sNo: "1", name: "Mr. Akhilesh Kumar Pandey", desig: "Nodal Officer" },
    { sNo: "2", name: "Dr. Sourobhi Datta", desig: "Member" },
    { sNo: "3", name: "Dr. Amit Singh (Pharma)", desig: "Member" },
    { sNo: "4", name: "Dr. Maheep Mishra", desig: "Member" },
    { sNo: "5", name: "Dr. Soma Das", desig: "Member" },
    { sNo: "6", name: "Dr. Amit Choudhary (Law)", desig: "Member" },
    { sNo: "7", name: "Dr. Amit Kumar (Law)", desig: "Member" },
    { sNo: "8", name: "Mr. Aamir", desig: "Member" },
    { sNo: "9", name: "Ms. Arzoo Tyagi", desig: "Member" },
    { sNo: "10", name: "Mr. Rajeev Kumar", desig: "Member" },
  ];

  const objectives = [
    "Smooth functioning of academics.",
    "To create healthy environment for students and faculty.",
    "Advising students of the institution to respect the right and dignity of one another.",
    "Encouraging the Students to express their grievances with freely mind and frankly.",
    "Advising all staffs to affectionate students."
  ];

  const scope = [
    "Academics matter",
    "Financial Matter",
    "Any Other matter"
  ];

  const functions = [
    "The cases will be attended promptly on receipt of written grievances from the students.",
    "The cell formally will review all cases and will act accordingly as per the university rules.",
    "The cell will give report to the authority about the cases attended to and the number of pending cases, if any, which require direction and guidance from the."
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[45vh] md:h-[55vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1600&auto=format&fit=crop" 
              alt="Student Grievance Redressal Cell" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Student Support
              </span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-[1.05] tracking-tight mb-6">
                Student Grievance Redressal Cell
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-10">
          
          {/* About */}
          <div>
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">About</h2>
            <div className="space-y-4 text-gray-700 text-[15.5px] leading-relaxed text-justify">
              <p>
                <strong>Grievance</strong> While the term <strong>"Grievance Redressal"</strong> primarily covers the receipt and processing of complaints from students, a wider definition includes actions taken on any issue raised by them to avail academics services more effectively. Grievance Redressal mechanism is mandated in Government agencies and departments that are directly involved with serving organizations.
              </p>
              <p>
                The function of the cell is to look into the complaints lodged by any student, and judge accordinging its nature. The Grievance cell is also authorized to look into matters of harassment. Anyone with a genuine grievance may approach the department members in person, or in consultation with the nodal officer in-charge Students' Grievance Cell.
              </p>
            </div>
          </div>

          {/* Objectives */}
          <div>
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">Objectives</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {objectives.map((obj, i) => <li key={i}>{obj}</li>)}
            </ul>
          </div>

          {/* Committee Table */}
          <div>
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">Constitution of the Cell</h2>
            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm max-w-2xl">
              <table className="w-full text-left border-collapse bg-white">
                <thead>
                  <tr className="bg-[#0059a3] text-white text-sm uppercase tracking-wider">
                    <th className="py-3.5 px-4 font-semibold w-16">S.No</th>
                    <th className="py-3.5 px-4 font-semibold">Name</th>
                    <th className="py-3.5 px-4 font-semibold">Designation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-[15px] text-gray-700">
                  {committee.map((member, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="py-3.5 px-4 text-gray-500">{member.sNo}</td>
                      <td className="py-3.5 px-4 font-bold text-gray-900">{member.name}</td>
                      <td className="py-3.5 px-4">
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

          {/* Scope */}
          <div>
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">Scope</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {scope.map((s, i) => <li key={i}>{s}</li>)}
            </ul>
          </div>

          {/* Functions */}
          <div>
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">Functions of the Cell</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {functions.map((f, i) => <li key={i}>{f}</li>)}
            </ul>
          </div>

          {/* Complaint Section */}
          <div className="bg-[#f8f9fa] rounded-2xl p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">Complaints can be made</h2>
            <p className="text-gray-700 text-[15.5px] mb-6 flex items-start gap-2">
              <span className="text-[#e60000] mt-1">●</span>
              By Downloading PDF File <strong>"Student Grievance Redressal Complaint Form"</strong>, fill it and mail to,{" "}
              <a href="mailto:student.grievance@monad.edu.in" className="text-[#0059a3] font-bold hover:underline">
                student.grievance@monad.edu.in
              </a>
            </p>
            <a 
              href="/pdfs/student-grievance-complaint-form.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#e60000] text-white px-6 py-3 rounded-xl font-bold hover:bg-red-700 transition shadow-md"
            >
              Download Complaint Form <Download size={18} />
            </a>
          </div>

        </div>
      </div>

    </div>
  );
}