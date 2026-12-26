import { Link } from "react-router-dom";
import { Download, BookOpen } from "lucide-react";

// Har row ka data: programme, department, sem, aur uske assignment PDFs (actual filename)
const diplomaData = [
  {
    programme: "Diploma (CS)",
    department: "Department of Computer Science & Applications",
    sem: "IV",
    files: [
      { label: "Assignment I", file: "diploma-cs-4th-sem-assignment-1st.pdf" },
      { label: "Assignment II", file: "diploma-4th-se-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "Diploma (CS)",
    department: "Department of Computer Science & Applications",
    sem: "II",
    files: [{ label: "Assignment II", file: "diploma-cs-sem-2-assignent-2nd.pdf" }],
  },
  {
    programme: "Diploma (Electrical & Electronics)",
    department: "Department of Electrical & Electronics Engineering",
    sem: "II",
    files: [{ label: "Assignment II", file: "diploma-electrical-electronics-sem-2-assignent-2nd.pdf" }],
  },
  {
    programme: "Diploma (Electrical & Electronics)",
    department: "Department of Electrical & Electronics Engineering",
    sem: "IV",
    files: [
      { label: "Assignment I", file: "diploma-4th-ee-sem-assignment-1st.pdf" },
      { label: "Assignment II", file: "diploma-4th-sem-ee-assignment-2nd.pdf" },
    ],
  },
];

const ugData = [
  {
    programme: "B.El.Ed.",
    department: "Department of Education",
    sem: "Assignment",
    files: [
      { label: "Assignment I", file: "b-el-ed-1st-year-assignment-2025-26-4.pdf" },
      { label: "Assignment II", file: "b-el-ed-2nd-year-assignment-2025-26-copy-5.pdf" },
      { label: "Assignment III", file: "b-el-ed-3rd-year-assignment-2025-26-4.pdf" },
    ],
  },
  {
    programme: "B.El.Ed.",
    department: "Department of Education",
    sem: "",
    files: [
      { label: "Assignment I", file: "b-el-ed-1st-year-assignment-2025-26-1.pdf" },
      { label: "Assignment II", file: "b-el-ed-2nd-year-assignment-2025-26-copy-2.pdf" },
      { label: "Assignment III", file: "b-el-ed-3rd-year-assignment-2025-26-1.pdf" },
    ],
  },
  {
    programme: "B.Ed",
    department: "Department of Education",
    sem: "Assignment",
    files: [
      { label: "Assignment I", file: "b-ed-1st-year-assignment-2025-26-1.pdf" },
      { label: "Assignment II", file: "b-ed-2nd-year-assignment-2025-26-1.pdf" },
    ],
  },
  {
    programme: "B.A. (Education)",
    department: "Department of Education",
    sem: "IV",
    files: [
      { label: "Assignment I", file: "b-a-4th-sem-assignment-1st-2018-19.pdf" },
      { label: "Assignment II", file: "b-a-4th-sem-assignment-2nd-2018-19.pdf" },
    ],
  },
  {
    programme: "B.Tech (CS)",
    department: "Department of Computer Science & Applications",
    sem: "II",
    files: [
      { label: "Assignment I", file: "b-tech-cs-sem-2nd-assignment-1st.pdf" },
      { label: "Assignment II", file: "b-tech-cs-ii-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "B.Tech (CS)",
    department: "Department of Computer Science & Applications",
    sem: "IV",
    files: [
      { label: "Assignment I", file: "b-tech-cs-sem-4th-assignment-1st.pdf" },
      { label: "Assignment II", file: "b-tech-4h-sem-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "B.Tech (CS)",
    department: "Department of Computer Science & Applications",
    sem: "VI",
    files: [
      { label: "Assignment I", file: "b-tech-cs-sem-6th-assignment-1st.pdf" },
      { label: "Assignment II", file: "b-tech-6th-sem-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "B.Tech (ME)",
    department: "Department of Mechanical Engineering",
    sem: "II",
    files: [{ label: "Assignment I", file: "b-tech-me-sem-2.pdf" }],
  },
  {
    programme: "B.Tech (ME)",
    department: "Department of Mechanical Engineering",
    sem: "IV",
    files: [
      { label: "Assignment I", file: "b-tech-me-sem-4.pdf" },
      { label: "Assignment II", file: "b-tech-me-sem-4-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "B.Tech (ME)",
    department: "Department of Mechanical Engineering",
    sem: "VI",
    files: [
      { label: "Assignment I", file: "b-tech-me-sem-6.pdf" },
      { label: "Assignment II", file: "b-tech-me-sem-6-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "B.Tech (ME)",
    department: "Department of Mechanical Engineering",
    sem: "VIII",
    files: [
      { label: "Assignment I", file: "b-tech-me-sem-8.pdf" },
      { label: "Assignment II", file: "b-tech-me-sem-8-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "B.Sc (Agriculture)",
    department: "Department of Agriculture",
    sem: "II",
    files: [
      { label: "Assignment I", file: "b-sc-ag-2nd-sem-assignment-1st.pdf" },
      { label: "Assignment II", file: "b-sc-ag-2nd-sem-2nd-assignment-2018.pdf" },
    ],
  },
  {
    programme: "B.Sc (Agriculture)",
    department: "Department of Agriculture",
    sem: "IV",
    files: [
      { label: "Assignment I", file: "b-sc-ag-4th-sem-assignment-1st.pdf" },
      { label: "Assignment II", file: "b-sc-ag-4th-sem-assignment-2nd-2018.pdf" },
    ],
  },
  {
    programme: "B.Sc (Agriculture)",
    department: "Department of Agriculture",
    sem: "VI",
    files: [
      { label: "Assignment I", file: "b-sc-ag-6th-sem-assignment-1st.pdf" },
      { label: "Assignment II", file: "b-sc-ag-6th-sem-assignment-2nd-2018.pdf" },
    ],
  },
  {
    programme: "BCA",
    department: "Department of Computer Science & Applications",
    sem: "II",
    files: [
      { label: "Assignment I", file: "bca-sem-2nd-assignment-1st.pdf" },
      { label: "Assignment II", file: "bca-2nd-sem-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "BCA",
    department: "Department of Computer Science & Applications",
    sem: "IV",
    files: [
      { label: "Assignment I", file: "bca-sem-4th-assignment-1st.pdf" },
      { label: "Assignment II", file: "bca-4th-sem-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "B.Sc (PCM)",
    department: "Department of Mathematics",
    sem: "II",
    files: [
      { label: "Assignment I", file: "b-sc-pcm-2nd-sem-assignment-1st.pdf" },
      { label: "Assignment II", file: "b-sc-pcm-ii-sem-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "B.Sc (PCM)",
    department: "Department of Mathematics",
    sem: "IV",
    files: [
      { label: "Assignment I", file: "b-sc-pcm-4th-sem-assignment-1st.pdf" },
      { label: "Assignment II", file: "bsc-pcm-iv-sem-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "B.Sc (PCM)",
    department: "Department of Mathematics",
    sem: "VI",
    files: [
      { label: "Assignment I", file: "b-sc-pcm-6th-sem-assignment-1st.pdf" },
      { label: "Assignment II", file: "bsc-pcm-vi-sem-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "B.Com",
    department: "Department of Commerce",
    sem: "II",
    files: [
      { label: "Assignment I", file: "bcom-2nd-sem-assign-1st.pdf" },
      { label: "Assignment II", file: "bcom-2nd-sem-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "B.Com",
    department: "Department of Commerce",
    sem: "IV",
    files: [{ label: "Assignment II", file: "bcom-4th-sem-assignment-2nd.pdf" }],
  },
  {
    programme: "BBA",
    department: "Department of Management & Business Studies",
    sem: "II",
    files: [
      { label: "Assignment I", file: "bba-2nd-sem-assign-1st.pdf" },
      { label: "Assignment II", file: "bba-2nd-sem-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "BBA",
    department: "Department of Management & Business Studies",
    sem: "IV",
    files: [
      { label: "Assignment I", file: "bba-4th-sem-assign-1st.pdf" },
      { label: "Assignment II", file: "bba-4th-sem-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "LL.B",
    department: "Department of Law",
    sem: "II",
    files: [{ label: "Assignment II", file: "llb-2nd-semester-assignment-2nd.pdf" }],
  },
  {
    programme: "LL.B",
    department: "Department of Law",
    sem: "IV",
    files: [{ label: "Assignment II", file: "llb-4th-semester-assignment-2nd.pdf" }],
  },
  {
    programme: "LL.B",
    department: "Department of Law",
    sem: "VI",
    files: [{ label: "Assignment II", file: "llb-6th-semester-assignment-2nd.pdf" }],
  },
  {
    programme: "BA.LL.B",
    department: "Department of Law",
    sem: "II",
    files: [{ label: "Assignment II", file: "ballb-2nd-sem-2019-assignment-2nd.pdf" }],
  },
  {
    programme: "BA.LL.B",
    department: "Department of Law",
    sem: "IV",
    files: [{ label: "Assignment II", file: "ballb-4th-sem-2019-assignment-2nd.pdf" }],
  },
  {
    programme: "BA.LL.B",
    department: "Department of Law",
    sem: "VI",
    files: [{ label: "Assignment II", file: "ballb-6th-semester-assignment-2nd.pdf" }],
  },
  {
    programme: "BA.LL.B",
    department: "Department of Law",
    sem: "VIII",
    files: [{ label: "Assignment II", file: "ballb-8th-semester-assignment-2nd.pdf" }],
  },
  {
    programme: "B.A. (Philosophy)",
    department: "Department of Philosophy",
    sem: "II",
    files: [
      { label: "Assignment I", file: "b-a-2nd-sem-assingment-1st.pdf" },
      { label: "Assignment II", file: "b-a-philosophy-ii-sem-ii-assignment.pdf" },
    ],
  },
  {
    programme: "B.A. (Philosophy)",
    department: "Department of Philosophy",
    sem: "IV",
    files: [{ label: "Assignment II", file: "b-a-philosophy-iv-sem-ii-assingment.pdf" }],
  },
  {
    programme: "B.Tech (Electrical & Electronics)",
    department: "Department of Electrical & Electronics Engineering",
    sem: "IV",
    files: [
      { label: "Assignment I", file: "b-tech-ee-4th-sem-assignment-1st.pdf" },
      { label: "Assignment II", file: "b-tech-4th-sem-ee-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "B.Tech (Electrical & Electronics)",
    department: "Department of Electrical & Electronics Engineering",
    sem: "VI",
    files: [
      { label: "Assignment I", file: "b-tech-ee-6th-sem-assignment-1st.pdf" },
      { label: "Assignment II", file: "b-tech-6th-sem-ee-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "B.Tech (Electrical & Electronics)",
    department: "Department of Electrical & Electronics Engineering",
    sem: "VIII",
    files: [
      { label: "Assignment I", file: "b-tech-ee-8th-sem-assignement-1st.pdf" },
      { label: "Assignment II", file: "b-tech-8th-sem-ee-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "B.Tech (Electrical & Electronics)",
    department: "Department of Electrical & Electronics Engineering",
    sem: "II",
    files: [{ label: "Assignment I", file: "b-tech-ee-2nd-sem-assignment-1st.pdf" }],
  },
];

const pgData = [
  {
    programme: "M.A. (Education)",
    department: "Department of Education",
    sem: "II",
    files: [{ label: "Assignment I", file: "m-a-edu-2nd-year-3rd-sem-assignment-2023-24-1.pdf" }],
  },
  {
    programme: "M.A. (Education)",
    department: "Department of Education",
    sem: "I",
    files: [{ label: "Assignment I", file: "m-a-edu-1st-year1st-sem-assignment-2023-24.pdf" }],
  },
  {
    programme: "MCA",
    department: "Department of Computer Science & Applications",
    sem: "II",
    files: [{ label: "Assignment II", file: "mca-msc-c-s-2nd-sem-assignment-2nd.pdf" }],
  },
  {
    programme: "MCA",
    department: "Department of Computer Science & Applications",
    sem: "IV",
    files: [{ label: "Assignment II", file: "mca-4th-sem-assignment-2nd.pdf" }],
  },
  {
    programme: "M.Sc (Mathematics)",
    department: "Department of Mathematics",
    sem: "II",
    files: [
      { label: "Assignment I", file: "msc-maths-2nd-sem-assignment-1st.pdf" },
      { label: "Assignment II", file: "msc-maths-2nd-sem-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "MBA (Retail Management)",
    department: "Department of Management & Business Studies",
    sem: "II",
    files: [
      { label: "Assignment I", file: "mba-retail-2nd-sem-assignment-1st.pdf" },
      { label: "Assignment II", file: "mba-retail-2nd-sem-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "MBA (International Business)",
    department: "Department of Management & Business Studies",
    sem: "II",
    files: [
      { label: "Assignment I", file: "mba-business-2nd-sem-assignment-1st.pdf" },
      { label: "Assignment II", file: "mba-it-2nd-sem-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "MBA (Finance)",
    department: "Department of Management & Business Studies",
    sem: "II",
    files: [
      { label: "Assignment I", file: "mba-finance-2nd-sem-assignment-1st.pdf" },
      { label: "Assignment II", file: "mba-finance-2nd-sem-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "MBA (HRM)",
    department: "Department of Management & Business Studies",
    sem: "II",
    files: [
      { label: "Assignment I", file: "mba-hrm-2nd-sem-assignment-1st.pdf" },
      { label: "Assignment II", file: "mba-hr-2nd-sem-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "MBA (Marketing)",
    department: "Department of Management & Business Studies",
    sem: "II",
    files: [
      { label: "Assignment I", file: "mba-marketing-2nd-sem-assignment-1st.pdf" },
      { label: "Assignment II", file: "mba-marketing-2nd-sem-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "M.Com",
    department: "Department of Commerce",
    sem: "IV",
    files: [
      { label: "Assignment I", file: "mcom-4th-sem-assignment-1st.pdf" },
      { label: "Assignment II", file: "mcom-4th-sem-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "M.Sc (Physics)",
    department: "Department of Physics",
    sem: "II",
    files: [{ label: "Assignment I", file: "m-sc-2nd-sem-assignment-1st.pdf" }],
  },
  {
    programme: "M.Sc (Ag) in Horticulture",
    department: "Department of Agriculture",
    sem: "II",
    files: [
      { label: "Assignment I", file: "m-sc-horticulture-2nd-sem-assignment-1st.pdf" },
      { label: "Assignment II", file: "m-sc-horticulture-2nd-sem-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "M.Sc (Ag) in Genetics & Plant Breeding",
    department: "Department of Agriculture",
    sem: "II",
    files: [
      { label: "Assignment I", file: "m-sc-ag-gpb-2nd-sem.pdf" },
      { label: "Assignment II", file: "m-sc-ag-gpb-2nd-sem-2019.pdf" },
    ],
  },
  {
    programme: "M.Sc (Ag) in Agronomy",
    department: "Department of Agriculture",
    sem: "II",
    files: [
      { label: "Assignment I", file: "m-sc-ag-agronomy-2nd-sem-assignment-1st.pdf" },
      { label: "Assignment II", file: "m-scag-agronomy-2nd-sem-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "M.Sc (Ag) in Agronomy",
    department: "Department of Agriculture",
    sem: "IV",
    files: [
      { label: "Assignment I", file: "m-sc-ag-agronomy-weed-mgmnt-4th-sem-assignment-1st.pdf" },
      { label: "Assignment II", file: "m-sc-ag-agronomy-4th-sem-assignment-2nd.pdf" },
    ],
  },
  {
    programme: "MBA (Information Technology)",
    department: "Department of Management & Business Studies",
    sem: "II",
    files: [{ label: "Assignment I", file: "mba-it-2nd-sem-assignment-1st.pdf" }],
  },
  {
    programme: "M.Sc (Chemistry)",
    department: "Department of Chemistry",
    sem: "II",
    files: [{ label: "Assignment I", file: "department-of-chemistry.pdf" }],
  },
];

function AssignmentTable({ title, rows }) {
  return (
    <div className="mb-12">
      <h2 className="text-2xl md:text-[26px] font-semibold text-[#e87a24] mb-4 font-serif">
        {title}
      </h2>
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="w-full text-left border-collapse text-[14px]">
          <thead className="bg-[#f8f9fa] text-gray-700">
            <tr>
              <th className="py-3 px-4 border-b border-gray-200 font-bold w-[22%]">Programme</th>
              <th className="py-3 px-4 border-b border-gray-200 font-bold w-[38%]">Department</th>
              <th className="py-3 px-4 border-b border-gray-200 font-bold w-[15%] text-center">Sem / Year</th>
              <th className="py-3 px-4 border-b border-gray-200 font-bold w-[25%] text-center">Assignments</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr key={idx} className="border-b border-gray-100 hover:bg-[#fafafa]">
                <td className="py-4 px-4 text-gray-800 align-top">{row.programme}</td>
                <td className="py-4 px-4 text-gray-800 align-top">{row.department}</td>
                <td className="py-4 px-4 text-gray-700 text-center align-top">{row.sem}</td>
                <td className="py-4 px-4 align-top">
                  <div className="flex flex-col items-center gap-1">
                    {row.files.length === 0 ? (
                      <span className="text-gray-400 text-xs">Not available</span>
                    ) : (
                      row.files.map((f, fi) => (
                        <a
                          key={fi}
                          href={`/assignments/${f.file}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-gray-700 hover:text-[#e87a24] hover:underline text-[13px]"
                        >
                          <Download size={14} className="text-[#e87a24]" />
                          {f.label}
                        </a>
                      ))
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function Assignments() {
  return (
    <div className="w-full bg-white pb-20">
      
      {/* 1. Page Header (light gray band) */}
      <div className="w-full bg-[#e9ecef] border-b border-gray-200 pt-[140px] pb-10">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#1a1a1a] mb-3">
            Assignments
          </h1>
          <p className="text-sm text-gray-500">
            <Link to="/" className="hover:text-[#e87a24] transition">Home</Link>
            <span className="mx-2 text-[#e87a24]">/</span>
            <span className="text-gray-700">Assignments</span>
          </p>
        </div>
      </div>

      {/* 2. Tables */}
      <div className="max-w-[1200px] mx-auto px-6 pt-10">
        <AssignmentTable title="Diploma" rows={diplomaData} />
        <AssignmentTable title="Under Graduate" rows={ugData} />
        <AssignmentTable title="Post Graduate" rows={pgData} />
      </div>

    </div>
  );
}