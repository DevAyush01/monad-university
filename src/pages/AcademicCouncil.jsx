import { Users, GraduationCap, ShieldCheck } from "lucide-react";

export default function AcademicCouncil() {
  const members = [
    { sr: "1", name: "Prof. (Dr.) Muhammad Javed", desig: "Chairperson" },
    { sr: "2", name: "Col. Prof. (Dr.) D. P. Singh", desig: "Member-Secretary" },
    { sr: "3", name: "Prof. (Dr.) Kamal Khilari", desig: "External Member" },
    { sr: "4", name: "Prof. (Dr.) H.N. Singh", desig: "External Member" },
    { sr: "5", name: "Prof. (Dr.) Richa Yadav", desig: "Member" },
    { sr: "6", name: "Prof. Yogesh Pal Singh", desig: "Member" },
    { sr: "7", name: "Mr. Rohit Kumar Sharma", desig: "Member" },
    { sr: "8", name: "Mr. Suhail Ahmad", desig: "Member" },
    { sr: "9", name: "Prof. (Dr.) Soma Das", desig: "Member" },
    { sr: "10", name: "Prof. (Dr.) Sourobhi Dutta", desig: "Member" },
    { sr: "11", name: "Mr. Vikas Kumar Tyagi", desig: "Member" },
    { sr: "12", name: "Prof. (Dr.) Deepanshu Agarwal", desig: "Member" },
    { sr: "13", name: "Prof. (Dr.) Raj Bahadur Singh", desig: "Member" },
    { sr: "14", name: "Prof. (Dr.) Richa Yadav", desig: "Member" },
    { sr: "15", name: "Mr. Ravindra Kumar", desig: "Member" },
    { sr: "16", name: "Prof. (Dr.) Garima Gupta", desig: "Member" },
    { sr: "17", name: "Mr. Chetanya Gupta", desig: "Member" },
    { sr: "18", name: "Dr. Amit Chaudhary", desig: "Member" },
    { sr: "19", name: "Mr. Akhilesh Kumar Pandey", desig: "Member" },
    { sr: "20", name: "Prof. (Dr.) Maheep Mishra", desig: "Member" },
    { sr: "21", name: "Dr. Avinash Sharma", desig: "Member" },
    { sr: "22", name: "Dr. Ashish Garg", desig: "Member" },
    { sr: "23", name: "Prof. (Dr.) Partap Singh", desig: "Member" },
    { sr: "24", name: "Prof. (Dr.) Pawan Kumar Sharma", desig: "Member" },
    { sr: "25", name: "Dr. Jyoti Chaudhary", desig: "Member" },
    { sr: "26", name: "Dr. Kapil Kumar", desig: "Member" },
    { sr: "27", name: "Dr. Kavita Rani", desig: "Member" },
    { sr: "28", name: "Prof. (Dr.) Amit Singhal", desig: "Member" },
    { sr: "29", name: "Dr. Sunil Kumar Sriwas", desig: "Member" },
    { sr: "30", name: "Dr. Arvind Kumar", desig: "Member" },
    { sr: "31", name: "Mr. Sanjeev Kumar Nimesh", desig: "Member" },
    { sr: "32", name: "Dr. Mukesh Kumar", desig: "Member" },
    { sr: "33", name: "Prof. (Dr.) Arun Jadon", desig: "Member" },
    { sr: "34", name: "Dr. Susheel Kumar", desig: "Member" },
    { sr: "35", name: "Prof. (Dr.) Riyaz Muhmmad", desig: "Member" },
    { sr: "36", name: "Dr. Ritu Chikara", desig: "Member" },
    { sr: "37", name: "Dr. Kavita Rani / Dr. Umesh Kumar Dixit", desig: "Member" },
    { sr: "38", name: "Dr. Aman Ahmad", desig: "Member" },
    { sr: "39", name: "Dr. Amit Kumar Rathore", desig: "Member" },
    { sr: "40", name: "Mr. Amit Kumar", desig: "Member" },
    { sr: "41", name: "Mr. Sadul Hasan", desig: "Member" },
    { sr: "42", name: "Dr. Pardeep Kumar", desig: "Member" },
    { sr: "43", name: "Dr. Ganesh Shankar", desig: "Member" },
    { sr: "44", name: "Prof. (Dr.) Amit Singh", desig: "Member" },
    { sr: "45", name: "Mr. Arvind Tiwari", desig: "Member" },
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pt-[130px] pb-20">
      
      {/* 1. HEADER SECTION */}
      <div className="max-w-[1300px] mx-auto px-6 py-8 mb-10">
        <div className="bg-[#0059a3] rounded-[2rem] p-8 md:p-12 text-white relative overflow-hidden shadow-lg">
          {/* Decorative Circle */}
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="inline-block bg-white/20 backdrop-blur-md text-white text-[11px] font-bold tracking-widest px-3 py-1 rounded-full mb-4 uppercase">
                Governance & Leadership
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-2">
                Academic Council
              </h1>
              <p className="text-white/80 text-lg max-w-2xl">
                The Academic Council is the highest academic body of Monad University, responsible for maintaining standards of education, research, and governance.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 flex items-center gap-4 shrink-0">
              <Users size={32} className="text-[#f58220]" />
              <div>
                <p className="text-2xl font-bold">{members.length}</p>
                <p className="text-xs text-white/80">Total Members</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. TABLE SECTION */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 overflow-hidden">
          
          <div className="p-6 md:p-8 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
            <div className="flex items-center gap-3">
              <div className="bg-[#e60000] p-2 rounded-lg text-white">
                <ShieldCheck size={20} />
              </div>
              <h2 className="text-xl font-bold text-gray-900">List of Academic Council Members</h2>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-100/80 text-gray-700 text-[13px] uppercase tracking-wider">
                  <th className="py-4 px-6 font-bold w-20">Sr. No.</th>
                  <th className="py-4 px-6 font-bold">Name</th>
                  <th className="py-4 px-6 font-bold">Designation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-[15px]">
                {members.map((member, index) => (
                  <tr 
                    key={index} 
                    className="hover:bg-blue-50/40 transition-colors group"
                  >
                    <td className="py-4 px-6 font-semibold text-gray-400 group-hover:text-[#0059a3]">
                      {member.sr.padStart(2, "0")}
                    </td>
                    <td className="py-4 px-6 font-semibold text-gray-900">
                      {member.name}
                    </td>
                    <td className="py-4 px-6">
                      <span 
                        className={`inline-block px-3 py-1 rounded-full text-[12px] font-bold ${
                          member.desig === "Chairperson" 
                            ? "bg-red-100 text-[#e60000]" 
                            : member.desig === "Member-Secretary"
                            ? "bg-blue-100 text-[#0059a3]"
                            : member.desig === "External Member"
                            ? "bg-orange-100 text-[#d97706]"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {member.desig}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer Note */}
          <div className="p-6 bg-gray-50 border-t border-gray-100 text-center text-sm text-gray-500 flex items-center justify-center gap-2">
            <GraduationCap size={16} className="text-[#e60000]" />
            As per the Monad University Act 23 of 2010 & UGC Guidelines
          </div>

        </div>
      </div>

    </div>
  );
}