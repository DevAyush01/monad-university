import { ShieldAlert, Phone, Mail, Users } from "lucide-react";

export default function Covid19Cell() {
  const committee = [
    { sNo: "1", name: "Dr. Ajit Kiran Kaur", desig: "Co-ordinator", mobile: "9456071405" },
    { sNo: "2", name: "Mrs. Garima Gupta", desig: "Member", mobile: "8923768716" },
    { sNo: "3", name: "Dr. Deepanshu Agarwal", desig: "Member", mobile: "9999489555" },
    { sNo: "4", name: "Mr. Amit Kumar", desig: "Member", mobile: "7830971471" },
    { sNo: "5", name: "Mr. Anil Kumar", desig: "Member", mobile: "9415512288" },
  ];

  const guidelines = [
    "Wash your hands often with soap and water for 20 seconds. If soap and water are not available, use an alcohol-based hand sanitizer.",
    "Avoid touching your eyes, nose and mouth with unwashed hands.",
    "Avoid close contact with people who are sick.",
    "Stay at home when you are sick.",
    "Cover your face when you cough or sneeze with a tissue, then throw the tissue in the trash & use masks regularly.",
    "Clean and disinfect frequently touched objects and surfaces.",
    "Maintain social distancing."
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[45vh] md:h-[55vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?q=80&w=1600&auto=format&fit=crop" 
              alt="COVID-19 Cell" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Health & Safety
              </span>
              <h1 className="text-4xl md:text-[60px] font-bold text-white leading-[1.05] tracking-tight mb-6">
                COVID-19 Cell
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-12">
          
          {/* Guidelines */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <ShieldAlert size={28} className="text-[#f58220]" />
              <h2 className="text-2xl font-bold text-[#0059a3]">COVID-19 Patient Education</h2>
            </div>
            <p className="text-gray-700 text-[15.5px] mb-4">
              The Center for Disease Control and Prevention(CDC,2020) recommends the following everyday actions to help deter the spread of all respiratory viruses:
            </p>
            <ul className="list-disc pl-6 space-y-2.5 text-gray-700 text-[15.5px]">
              {guidelines.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Committee Table */}
          <div>
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">Constitution of the Committee</h2>
            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm max-w-2xl">
              <table className="w-full text-left border-collapse bg-white">
                <thead>
                  <tr className="bg-[#0059a3] text-white text-sm uppercase tracking-wider">
                    <th className="py-3.5 px-4 font-semibold w-16">S.No</th>
                    <th className="py-3.5 px-4 font-semibold">Name</th>
                    <th className="py-3.5 px-4 font-semibold">Designation</th>
                    <th className="py-3.5 px-4 font-semibold">Mobile No.</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-[15px] text-gray-700">
                  {committee.map((member, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="py-3.5 px-4 text-gray-500">{member.sNo}</td>
                      <td className="py-3.5 px-4 font-bold text-gray-900">{member.name}</td>
                      <td className="py-3.5 px-4">{member.desig}</td>
                      <td className="py-3.5 px-4">{member.mobile}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Emergency Contacts */}
          <div className="bg-[#f8f9fa] rounded-2xl p-8 border border-gray-100 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <Phone className="text-[#e60000] shrink-0 mt-1" size={20} />
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Emergency Number</h3>
                <p className="text-gray-700 text-[15px]">0122-2327000, 8191996131, 7015295933</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="text-[#f58220] shrink-0 mt-1" size={20} />
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Helpline Number</h3>
                <p className="text-gray-700 text-[15px]">0122-2327000, 8191996131, 8077040951</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="text-[#0059a3] shrink-0 mt-1" size={20} />
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Email</h3>
                <a href="mailto:hod.mc@monad.edu.in" className="text-[#0059a3] font-semibold hover:underline">hod.mc@monad.edu.in</a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}