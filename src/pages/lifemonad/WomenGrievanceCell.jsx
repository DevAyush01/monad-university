import { Users, HeartHandshake } from "lucide-react";

export default function WomenGrievanceCell() {
  const committee = [
    { sNo: "1", name: "Dr. Soma Das", desig: "Chairperson" },
    { sNo: "2", name: "Dr. Pawan Kumar", desig: "Member" },
    { sNo: "3", name: "Dr. Richa Yadav", desig: "Member" },
    { sNo: "4", name: "Dr. Ritu", desig: "Member" },
    { sNo: "5", name: "Mrs. Nidhi Yadav", desig: "Member" },
    { sNo: "6", name: "Mr. Sanjeev Nimesh", desig: "Member" },
    { sNo: "7", name: "Mr. Amit Choudhary", desig: "Member" },
    { sNo: "8", name: "Mr. Ishtiaq", desig: "Member" },
    { sNo: "9", name: "Ms. Sabnam Khan (Social Worker)", desig: "Member" },
  ];

  const objectives = [
    "To apprise the female students, faculty and staff members with knowledge of their legal rights.",
    "To safeguard the rights of female students, faculty and staff members.",
    "To provide a platform for attending the complaints and redressal of grievances.",
    "To prevent sexual harassment and to promote general well-being of female students, teaching and non-teaching women staff.",
    "To organize workshop, seminars time to time to sensitize female staff and students.",
    "To ensure the fair and timely resolution of sexual harassment complaints.",
    "To do counselling and provide support services in the campus.",
    "To promote awareness about sexual harassment through educational initiatives that encourages and fosters a safe campus environment for women.",
    "To ensure that students, faculty and staff are provided with current and comprehensive knowledge on sexual harassment and assault."
  ];

  const activities = [
    'Workshop on International Women\'s Day 2025 celebration on Invest in Women: "Theme: Right, Equality and Empowerment" on 11 March, 2025',
    'Workshop on International Women\'s Day 2024 celebration on Invest in Women: "Accelerate Progress" on 11 March, 2024',
    'Workshop on "Beyond Boundaries: Creating a Harassment-Free Workplace For Women" on 21 December, 2023',
    'A Discussion on "Women in Leadership" on 8 March, 2022',
    'A Symposium on "Women and Education" on 3rd December, 2021',
    'A Webinar organized on "WOMEN EMPOWERMENT AND DIFFERENT ASPECTS OF WOMEN SAFETY" Speaker, Ms. Samraddhi Tyagi 27th august, 2021 (An initiative by Mission Shakti, UP Govt.).',
    'Discussion on "Balika Suraksha Samman" 08th March, 2021 (An initiative by Mission Shakti, UP Govt.).',
    'One Day National Webinar on "Cyber Crime against Women: Challenges and Safety Measures" 27 Nov, 2020.',
    'Weekly Program Organized Webinar on "Mission Shakti" 23 Oct, 2020.',
    'Lectures on "Contribution of Women in the Progress of Nation" 06 Mar, 2020.',
    'One Day National Seminar on "Gender Discrimination in India" 28 Nov, 2019.',
    'Discussion on "Women Empowerment in 21st century" 8 March, 2019.',
    'Debate on "# MeToo: A Publicity Stunt?" 24 Nov, 2018.',
    'Workshop on "Legal Provisions Regarding Women\'s Safety in India" 8 March, 2018.',
    'Workshop on "Women Grievances and Safety Measures" on 15 Nov. 2017.',
    'Workshop on "MahilaShashaktikaran" on 15 November, 2016.',
    'Workshop on "MahilaShashaktikarankiSaksharta" on 2 December, 2014.'
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[45vh] md:h-[55vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1600&auto=format&fit=crop" 
              alt="Women Grievance Cell" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Women Safety & Empowerment
              </span>
              <h1 className="text-4xl md:text-[60px] font-bold text-white leading-[1.05] tracking-tight mb-6">
                Women Grievance Cell
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-12">
          
          {/* Intro */}
          <div>
            <h2 className="text-2xl font-bold text-[#f58220] mb-4">WOMEN GRIEVANCE CELL</h2>
            <p className="text-gray-700 text-[15.5px] leading-relaxed text-justify">
              A cell has been constituted for redressal of grievances to ensure safety and security of the female students, staff and faculty members in Monad University campus. The women grievance cell is watchful all the time to prevent any kind of abuse towards them. If they face any harassment from any co-working staff or workers, then they can complain in the University's women grievance cell. The members will look into the issues, gather the evidence, and take the necessary action against the guilty. The cell also focuses on preventing the harassment by using secret monitory services, which keep a keen eye on the entire campus.
            </p>
          </div>

          {/* Objectives */}
          <div>
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">Objectives</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {objectives.map((obj, idx) => (
                <li key={idx}>{obj}</li>
              ))}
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
                          member.desig === "Chairperson" ? "bg-blue-100 text-[#0059a3]" : "bg-gray-100 text-gray-600"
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

          {/* Activities */}
          <div>
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">Activities</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {activities.map((act, idx) => (
                <li key={idx}>{act}</li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}