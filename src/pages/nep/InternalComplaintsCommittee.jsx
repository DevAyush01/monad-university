import { ShieldAlert, FileText, Download, AlertCircle, CheckCircle2 } from "lucide-react";

export default function InternalComplaintsCommittee() {
  const objectives = [
    "To establish a socially and physically safe atmosphere for women.",
    "To create policies to prevent harassment of women.",
    "To plan a program for gender sensitization and awareness",
    "To offer a secure environment free from sexual harassment.",
    "To encourage a psychological and social climate that would increase awareness of sexual harassment.",
    "Suggest suitable punitive measures for the offenders.",
    "Prevention of sexual harassment and discrimination against women.",
  ];

  const definitions = [
    "Physical contact and advances.",
    "Demand or request for sexual favors.",
    "Sexually coloured remarks.",
    "Display of pornography.",
    "Any other unwelcome physical, verbal or nonverbal conduct of a sexual nature.",
  ];

  const functions = [
    "To establish and maintain a secure workplace free from sexual harassment, particularly for women and girls.",
    "To record reports of sexual harassment against working women, to carry out investigations, and to offer support.",
    "To monitor and suggest follow-up measures to the relevant authorities",
    "To foster a culture of gender justice and equality.",
    "To draft yearly reports.",
  ];

  const actions = [
    "Warning",
    "Written apology",
    "Bond of good behavior",
    "Adverse remark in the Confidential Report",
    "Stopping of increments/promotion",
    "Suspension",
    "Dismissal",
    "Any other relevant actions",
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1600&auto=format&fit=crop" 
              alt="Internal Complaints Committee Cell" 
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
                Internal Complaints Committee Cell
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT (White Box) === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-10">
          
          <div>
            <div className="flex items-center gap-3 mb-4">
              <ShieldAlert className="text-[#f58220]" size={28} />
              <h2 className="text-2xl font-bold text-[#f58220]">
                Internal Complaints Committee (ICC) POSH ACT-2013
              </h2>
            </div>
            <p className="text-gray-700 text-[15.5px] leading-relaxed text-justify">
              The Internal Complaints Committee (ICC) is a grievance redressal forum to address the grievances of the Sexual Harassment of women at the Workplace. The Government of India notified the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act in 2013. Consistent with the Vishaka judgment, the Act aspires to ensure women's right to workplace equality and free from sexual harassment.
            </p>
          </div>

          {/* Objectives */}
          <div>
            <h3 className="text-lg font-bold text-[#0059a3] mb-4">Objectives:-</h3>
            <ol className="list-decimal pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {objectives.map((obj, idx) => <li key={idx}>{obj}</li>)}
            </ol>
          </div>

          {/* Definition */}
          <div>
            <h3 className="text-lg font-bold text-[#0059a3] mb-3">Definition of sexual harassment</h3>
            <p className="text-gray-700 text-[15.5px] mb-4">
              The definition of sexual harassment, in the Sexual Harassment Act, is in line with the Supreme Court's definition in the Vishaka Judgment and includes any unwelcome sexually determined behaviour (whether directly or by implication) such as:
            </p>
            <ol className="list-decimal pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {definitions.map((d, idx) => <li key={idx}>{d}</li>)}
            </ol>
          </div>

          {/* Functions */}
          <div>
            <h3 className="text-lg font-bold text-[#0059a3] mb-4">Functions of the Committee:</h3>
            <ol className="list-decimal pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {functions.map((f, idx) => <li key={idx}>{f}</li>)}
            </ol>
          </div>

          {/* Documents Table */}
          <div>
            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm max-w-2xl">
              <table className="w-full text-left border-collapse bg-white text-[14.5px]">
                <thead>
                  <tr className="bg-[#0059a3] text-white">
                    <th className="py-3 px-4 font-semibold w-20">Sr.No.</th>
                    <th className="py-3 px-4 font-semibold">Name</th>
                    <th className="py-3 px-4 font-semibold w-24">View</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  <tr>
                    <td className="py-3 px-4">1</td>
                    <td className="py-3 px-4 font-bold">Sexual Harassment at Workplace Act 2013</td>
                    <td className="py-3 px-4">
                      <a href="/pdfs/posh-act-2013.pdf" target="_blank" rel="noopener noreferrer" className="text-[#0059a3] font-bold hover:underline">View</a>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4">2</td>
                    <td className="py-3 px-4 font-bold">Handbook Sexual Harassment Women Workplace</td>
                    <td className="py-3 px-4">
                      <a href="/pdfs/handbook-posh.pdf" target="_blank" rel="noopener noreferrer" className="text-[#0059a3] font-bold hover:underline">View</a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Actions */}
          <div>
            <h3 className="text-lg font-bold text-[#0059a3] mb-4">
              What are the possible actions that can be taken against the respondent?
            </h3>
            <ol className="list-decimal pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {actions.map((a, idx) => <li key={idx}>{a}</li>)}
            </ol>
          </div>

          {/* How to file */}
          <div>
            <h3 className="text-lg font-bold text-[#0059a3] mb-3">How to file a complaint?</h3>
            <p className="text-gray-700 text-[15.5px] leading-relaxed text-justify mb-4">
              A formal written complaint must be filed either as a hard copy or an email within 90 days of the incident about which the complaint is being filed. The ICC is required to complete the process of inquiry and submit its report within 90 days of the filing of the complaint.
            </p>
            <h4 className="font-bold text-gray-900 mb-2">The formal complaint must contain the following:</h4>
            <ol className="list-decimal pl-6 space-y-2 text-gray-700 text-[15.5px]">
              <li>Date and time of the incident</li>
              <li>The place where it occurred</li>
              <li>Name and contact information of the accused</li>
              <li>Name and contact information of witnesses</li>
            </ol>
          </div>

        </div>
      </div>
    </div>
  );
}