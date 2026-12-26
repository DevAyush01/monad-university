import { Users, HeartHandshake, FileText, Download, Mail } from "lucide-react";

export default function GenderChampion() {
  const committee = [
    { sNo: "1", name: "Prof. (Dr.) Mohd. Javed (Vice Chancellor)", desig: "CHAIRPERSON" },
    { sNo: "2", name: "Dr. Garima Gupta (Principal, MCOP)", desig: "Nodal Teacher" },
    { sNo: "3", name: "Ms. Akansha Sharma", desig: "Member" },
    { sNo: "4", name: "Mr. Abhishek Sharma", desig: "Member" },
    { sNo: "5", name: "Km. Rani (Student D.Pharm 1st yr)", desig: "Member" },
    { sNo: "6", name: "Mr. Akram (Student D.Pharm 1st yr)", desig: "Member" },
  ];

  const objectives = [
    "To provide an integrated and interdisciplinary approach to understand the social and cultural constructions of gender that shape the experiences of women and men in society.",
    "To make the young boys and girls gender sensitive and create positive social norms that value the girls and their rights.",
    "To understand the concept in which women and men enjoy the same opportunities, rights and obligations in all spheres of life.",
    "To provide guidance to bring about all individual change in the minds of young generation especially male to respect females through the medium of discussion, seminar, workshop etc.",
    "To apprise about the equality of women and men with regard to political representation and participation.",
    "To organize seminar, workshops, conferences to awaken interests amongst population for our community become safer for females."
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[45vh] md:h-[55vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1600&auto=format&fit=crop" 
              alt="Gender Champion Committee" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Equality & Inclusion
              </span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-[1.05] tracking-tight mb-6">
                Gender Champion Committee
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-10">
          
          {/* Gender Champion Intro */}
          <div>
            <h2 className="text-2xl font-bold text-[#f58220] mb-4">GENDER CHAMPION</h2>
            <p className="text-gray-700 text-[15.5px] leading-relaxed text-justify">
              Gender socialization of both boys and girls begins early and it is important to initiate change processes at a young age to shape attitudes and transform behaviors. Schools and colleges play a major role in this regard, because students spend large amounts of time engaged with peers in such settings. Creating positive social norms in educational institutions that value girls and their rights is important to improve the well-being of girls and achieve long-term and sustainable social change. In order to promote gender equality, guaranteed by Article 15 of the Indian Constitution, we need to change the mode of interaction at all levels - home, school, workplace and so on. To increase the outreach for creating an environment that fosters equal treatment, Government of India envisages engagement of Gender Champions in all schools and colleges across the country. Gender Champions can be any student above 16 years of age enrolled in educational institutions. It is a joint initiative of the Ministry of women and Child Development and Ministry of Human Resource Development.
            </p>
          </div>

          {/* Committee Intro */}
          <div>
            <h2 className="text-2xl font-bold text-[#f58220] mb-4">GENDER CHAMPION COMMITTEE</h2>
            <p className="text-gray-700 text-[15.5px] leading-relaxed">
              Gender Champion committee has been constituted to increase the outreach for creating an environment that fosters equal treatment in Monad University campus. The members of committee will provide overall guidance and support on various aspects of activity implementation.
            </p>
          </div>

          {/* Vision */}
          <div>
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">Vision</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              <li>Gender Champions are envisaged as responsible leaders who will facilitate an enabling environment within their educational institutions, where girls are treated with dignity and respect.</li>
              <li>They will strengthen the potential of young girls and boys to advocate for gender equality and monitor progress towards gender justice.</li>
            </ul>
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
            <h2 className="text-2xl font-bold text-[#0059a3] mb-4">Constitution of the Committee</h2>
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
                          member.desig === "CHAIRPERSON" 
                            ? "bg-blue-100 text-[#0059a3]" 
                            : member.desig === "Nodal Teacher"
                            ? "bg-orange-100 text-[#f58220]"
                            : "bg-gray-100 text-gray-600"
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

          {/* Guidelines & Application */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-[#0059a3] mb-2">Guidelines for Gender Champions</h2>
              <p className="text-gray-700 text-[15.5px] flex items-center gap-2">
                <span className="text-[#f58220]">›</span> Guidelines
              </p>
            </div>

            <div className="bg-[#f8f9fa] rounded-2xl p-6 border border-gray-100">
              <h3 className="font-bold text-gray-900 text-lg mb-2">Application Form can be made</h3>
              <p className="text-gray-700 text-[15px] mb-4 flex items-start gap-2">
                <span className="text-[#f58220] mt-1">›</span>
                By Downloading PDF File <strong>"APPLICATION FORM FOR ENGAGEMENT AS GENDER CHAMPION"</strong>, fill it and mail to,{" "}
                <a href="mailto:gender.champion@monad.edu.in" className="text-[#0059a3] font-bold hover:underline">
                  gender.champion@monad.edu.in
                </a>
              </p>
              <a 
                href="/pdfs/gender-champion-application-form.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#e60000] text-white px-6 py-3 rounded-xl font-bold hover:bg-red-700 transition shadow-md"
              >
                Download Application Form <Download size={18} />
              </a>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 text-lg mb-3">Activities:</h3>
              <ul className="space-y-2 text-gray-700 text-[15px]">
                <li className="flex items-start gap-2"><span className="text-[#f58220] mt-0.5">›</span> Induction on "Awareness program of Gender Champion" on 09 July, 2020 via google meet.</li>
                <li className="flex items-start gap-2"><span className="text-[#f58220] mt-0.5">›</span> One Day National Webinar on "Gender Inequality: Challenges in Society and its Prospects" on 10 Dec, 2020 via zoom.</li>
              </ul>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}