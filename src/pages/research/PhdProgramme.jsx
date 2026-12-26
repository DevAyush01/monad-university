import { FileText, Download, ArrowRight } from "lucide-react";

export default function PhdProgramme() {
  const programs = [
    { sno: 1, course: "Ph.D in Computer Science and Applications", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 2, course: "Ph.D in Law", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 3, course: "Ph.D in Pharmacy", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 4, course: "Ph.D in Education", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 5, course: "Ph.D in Mangement and Business studies", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 6, course: "Ph.D in Physics", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 7, course: "Ph.D in Mathematics", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 8, course: "Ph.D in English", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 9, course: "Ph.D in Philosophy", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 10, course: "Ph.D in Agriculture", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 11, course: "Ph.D in Chemistry", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 12, course: "Ph.D in Life Sciences", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 13, course: "Ph.D in Library & Information Science", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 14, course: "Ph.D in Economics", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 15, course: "Ph.D in Psychology", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 16, course: "Ph.D in Fine Arts", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 17, course: "Ph.D in Geography", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 18, course: "Ph.D in Sociology", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 19, course: "Ph.D in Political Science", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 20, course: "Ph.D in History", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 21, course: "Ph.D in Yoga & Naturopathy", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 22, course: "Ph.D in Physiotherapy", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 23, course: "Ph.D in Public Health", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 24, course: "Ph.D in Engineering (Computer Sciences & Engineering", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 25, course: "Ph.D in Electronics & Communication Engineering", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 26, course: "Ph.D in Electrical Engineering", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 27, course: "Ph.D in Mechanical Engineering", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 28, course: "Ph.D in Information Technology", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 29, course: "Ph.D in Bio- Informatics", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 30, course: "Ph.D in Home Sciences", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 31, course: "Ph.D in Food And Nutrition", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 32, course: "Ph.D in Hotel Management", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 33, course: "Ph.D in Public Adminstraion", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 34, course: "Ph.D in Hindi", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 35, course: "Ph.D in Sanskrit", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 36, course: "Ph.D in Astrology", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 37, course: "Ph.D in Physical Education", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 38, course: "Ph.D in Botany", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 39, course: "Ph.D in Zoology", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 40, course: "Ph.D in Bio-Chemistry", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 41, course: "Ph.D in Micro- Biology", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 42, course: "Ph.D in Environmental Science", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 43, course: "Ph.D in Commerce", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 44, course: "Ph.D in Journalism & Mass Communication", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
    { sno: 45, course: "Ph.D in Fashion Designing", duration: "3 yr (Full-Time), 4 yr(Part-Time)", eligibility: "Master Degree in Relevant Subject with Minimum 55% marks. (SC/ST/physically and visually handicapped candidates will be given a relaxation of 5% in the minimum percentage of marks)." },
  ];

  return (
    <div className="w-full bg-white pb-20">
      
      {/* Hero Banner */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1600&auto=format&fit=crop" alt="Ph.D Programme" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>
          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">Research</span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-tight mb-6">Ph.D Programme</h1>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="mb-10">
          <h2 className="text-lg font-bold text-gray-800 mb-2">Notice of Ph.d Entrance Exam</h2>
          <a href="#" className="inline-flex items-center gap-2 text-[#f58220] font-bold hover:underline">
            Click here <ArrowRight size={18} />
          </a>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold text-[#f58220] text-center mb-8">Ph.D. Programme</h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300 text-[14.5px] text-gray-700">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 px-4 py-3 text-left font-bold">S.No</th>
                <th className="border border-gray-300 px-4 py-3 text-left font-bold">Courses / Programmes</th>
                <th className="border border-gray-300 px-4 py-3 text-left font-bold">Minimum Duration (Years)</th>
                <th className="border border-gray-300 px-4 py-3 text-left font-bold">Eligibility Criteria</th>
              </tr>
            </thead>
            <tbody>
              {programs.map((prog) => (
                <tr key={prog.sno} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-4 align-top">{prog.sno}.</td>
                  <td className="border border-gray-300 px-4 py-4 align-top font-medium">{prog.course}</td>
                  <td className="border border-gray-300 px-4 py-4 align-top">{prog.duration}</td>
                  <td className="border border-gray-300 px-4 py-4 align-top">{prog.eligibility}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}