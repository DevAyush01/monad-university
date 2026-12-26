import { Users, Target, Eye, FileText, Download, ChevronRight } from "lucide-react";

export default function EqualOpportunitiesCell() {
  const committee = [
    { sNo: 1, name: "Dr. Garima Gupta", desig: "Chairperson" },
    { sNo: 2, name: "Prof. (Dr.) Richa Yadav", desig: "Member" },
    { sNo: 3, name: "Dr. Aashish Garg", desig: "Member" },
    { sNo: 4, name: "Ms. Rubi", desig: "Member" },
  ];

  const objectives = [
    "To promote diversity and inclusive practices on the campus & provide the disadvantaged groups with adequate opportunities.",
    "To raise awareness regarding issues amongst the stakeholders & help to create an enabling & non discriminatory environment for the disadvantaged groups in the University.",
    "To ensure implementation of policies, schemes and programmes for the inclusion of underprivileged groups within the framework of policies and guidelines of the GOI/UGC.",
  ];

  const vision = [
    "Focusing on overall personality and skill development so as to ensure enhancing their employability.",
    "Inclusive growth for everyone by encompassing everyone into the mainstream of society.",
    "Providing personal counselling and career guidance.",
    "Awareness building and sensitization regarding discrimination on various grounds.",
    "Co-ordinating and working with other statutory bodies of the university.",
  ];

  const functions = [
    "To ensure equity and equal opportunity to the community at large in the University and bring about social inclusion.",
    "To enhance the diversity among the students, teaching and non-teaching staff and simultaneously eliminate the perception of discrimination.",
    "To help individuals or a group of students, to the disadvantaged section of society to contain the problems related to discrimination.",
    "To look into the grievances of the weaker section of society and suggest amicable solution to their problems.",
    "To disseminate the information related to schemes and programmes for the welfare of the socially weaker section as well as notification/memoranda, office orders of the Govt., or other related agencies/organizations issued from time to time.",
    "To sensitize the employee of the University on the problems of SC/ST and other disadvantaged groups.",
    "To organize workshops/seminars/guest lecturers for personality development programmes.",
    "To refer the guidelines of UGC with regard to Equal Opportunities Cell.",
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1600&auto=format&fit=crop" 
              alt="Equal Opportunities Cell" 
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
                Equal Opportunities Cell
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT (White Box) === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-10">
          
          {/* Preamble */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Users className="text-[#f58220]" size={28} />
              <h2 className="text-2xl font-bold text-[#f58220]">
                EQUAL OPPORTUNITIES CELL (EOC)
              </h2>
            </div>
            <h3 className="text-lg font-bold text-[#0059a3] mb-3">Preamble</h3>
            <div className="space-y-4 text-gray-700 text-[15.5px] leading-relaxed text-justify">
              <p>
                It is imperative that Monad University to be the torch bearer of creating awareness of the concept of equal opportunities to one and all; respective of gender, ability, socio-economic background, caste, religion or language on the lines of UGC guideline.
              </p>
              <p>
                India is a country with large diversity and also inequalities. Hence, it is the duty of the cell to oversee effective implementation of the policies programmes and institutional mechanism to promote inclusive growth for disadvantages groups (SC/ST, OBC, Minorities, & physically challenged) to provide guidance and counselling with respect to academic, financial, social and other matters and it is an effort to educate, council and empower the nation builders to realize their potential and bring them to the main stream of society; which will enable them to contribute to the workplace, community and the nation at large. The basic aim of EOC is to ensure that persons (Students, staffs, faculties or the community) from various diverse backgrounds of community, religion, region, gender or ability are not deprived of their rightful opportunities. They must have access to all pedagogical and extracurricular recourses; which will promote inclusivity and harmony.
              </p>
            </div>
          </div>

          {/* Objectives */}
          <div>
            <h3 className="text-lg font-bold text-[#0059a3] mb-4">Objectives</h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {objectives.map((obj, idx) => <li key={idx}>{obj}</li>)}
            </ul>
          </div>

          {/* Target Group */}
          <div>
            <h3 className="text-lg font-bold text-[#0059a3] mb-3">Target Group</h3>
            <p className="text-gray-700 text-[15.5px] leading-relaxed text-justify">
              EOC works for affirmative action for the deprived sections such as persons from SC, ST, OBC (non-creamy layer) categories, persons from religious & language minorities, differently-abled persons and Women.
            </p>
          </div>

          {/* Vision */}
          <div>
            <h3 className="text-lg font-bold text-[#0059a3] mb-4 flex items-center gap-2">
              <Eye size={22} /> Vision
            </h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {vision.map((v, idx) => <li key={idx}>{v}</li>)}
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

          {/* Functions */}
          <div>
            <h3 className="text-lg font-bold text-[#0059a3] mb-4 flex items-center gap-2">
              <Target size={22} /> Functions
            </h3>
            <p className="text-gray-700 text-[15.5px] mb-4">
              Functions of the "Equal Opportunity Cell" are as follows:-
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {functions.map((f, idx) => <li key={idx}>{f}</li>)}
            </ul>
          </div>

          {/* UGC Regulations PDF */}
          <div className="bg-[#f8f9fa] p-6 rounded-2xl border border-gray-200">
            <h3 className="text-xl font-bold text-[#0059a3] mb-2 flex items-center gap-2">
              <FileText size={22} /> The UGC (Promotion of Equity in Higher Educational institutions) Regulations 2012
            </h3>
            <p className="text-gray-600 text-[15px] mb-4">Click below to download/view the PDF:</p>
            <a 
              href="/pdfs/the_ugc_(promotion_of_equity_in_higher_educational_institutions)regulations2012.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0059a3] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-blue-800 transition shadow-md"
            >
              The UGC (Promotion of Equity in Higher Educational institutions) Regulations 2012 <Download size={18} />
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}