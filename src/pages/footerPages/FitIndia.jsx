import { Activity, Heart, Target, Users } from "lucide-react";

export default function FitIndia() {
  const committee = [
    { sNo: 1, name: "Dr. Pradeep Kumar", desig: "Nodal Officer" },
    { sNo: 2, name: "Dr. Sunil Kumar Sriwas", desig: "Member" },
    { sNo: 3, name: "Mr. Sumit Kumar", desig: "Member" },
    { sNo: 4, name: "Dr. Deepanshu Agarwal", desig: "Member" },
    { sNo: 5, name: "Dr. Richa Yadav", desig: "Member" },
    { sNo: 6, name: "Dr. Neha Sharma", desig: "Member" },
    { sNo: 7, name: "Mr. Rajeev", desig: "Member" },
    { sNo: 8, name: "Dr. Ashish Garg", desig: "Member" },
    { sNo: 9, name: "Mr. Mohit Kumar", desig: "Member" },
    { sNo: 10, name: "Mr. Mool Raj Tyagi", desig: "Member" },
    { sNo: 11, name: "Mr. Vipul Chaudhary", desig: "Member" },
    { sNo: 12, name: "Ms. Shipra Tyagi", desig: "Member" },
    { sNo: 13, name: "Ms. Preeti Tomer", desig: "Member" },
    { sNo: 14, name: "Dr. Mohit Gupta", desig: "Member" },
    { sNo: 15, name: "Mr. Prince Pandey", desig: "Member" },
    { sNo: 16, name: "Ms. Kanchan", desig: "Member" },
    { sNo: 17, name: "Ms. Rashi", desig: "Member" },
    { sNo: 18, name: "Ms. Ayushi", desig: "Member" },
    { sNo: 19, name: "Ms. Anurag", desig: "Member" },
    { sNo: 20, name: "Ms. Yogita", desig: "Member" },
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1600&auto=format&fit=crop" 
              alt="Fit India" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Health & Wellness
              </span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-tight mb-6">
                Fit India
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT (White Box) === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-10">
          
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Activity className="text-[#f58220]" size={28} />
              <h2 className="text-2xl font-bold text-[#f58220]">About Fit India Movement</h2>
            </div>
            <div className="space-y-4 text-gray-700 text-[15.5px] leading-relaxed text-justify">
              <p>
                The social, economic, political and cultural development of any country depends upon its citizens and it is only possible when its citizens are healthy both physically and mentally and filled with positivity.
              </p>
              <p>
                Keeping the same spirit in mind, the Honorable Prime Minister of our country launched FIT India Movement on 29th, August 2019. Its objective is to encourage each individual to emphasis on their physical and mental health and to incorporate small changes in their lifestyle. The educational institutions of the country could play an important role in this medium.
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

          {/* Vision */}
          <div>
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">Vision</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              <li>To make every student and staff member of the university aware about the physical and mental health.</li>
              <li>To develop a positive environment in the university campus.</li>
            </ul>
          </div>

          {/* Mission */}
          <div>
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">Mission</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              <li>To develop such habits among the students and staff members which keep them healthy both physically and mentally..</li>
              <li>To create such an environment where the students and staff members use 100 percent of their energy for positive things.</li>
            </ul>
          </div>

          {/* Objectives */}
          <div>
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">Objectives</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              <li>To develop healthy eating habits in daily life</li>
              <li>To perform the fitness programmes as Co-Curricular activities in university campus.</li>
              <li>To organize various games and sports in the university campus.</li>
              <li>To allot one hour for own fitness.</li>
            </ul>
          </div>

          {/* Activities Photos */}
          <div>
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">Activities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200">
                <img 
                  src="/fitIndia/Fit-India1.jpg" 
                  alt="Fit India Activity 1" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200">
                <img 
                  src="/fitIndia/Fit-India2.jpg" 
                  alt="Fit India Activity 2" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}