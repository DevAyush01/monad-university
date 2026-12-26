import { ArrowRight, ShieldAlert, Phone, FileText, Video, ExternalLink, Users, CheckCircle } from "lucide-react";

export default function AntiRagging() {
  // Anti Ragging Committee Data
  const committeeMembers = [
    { sNo: "1.", name: "Dr. Mohd. Javed", desig: "Vice Chancellor", pos: "Chairperson", mobile: "7900310987" },
    { sNo: "2.", name: "Col. D P Singh", desig: "Registrar & PVC", pos: "Secretary", mobile: "9557009135" },
    { sNo: "3.", name: "Dr. Richa Yadav", desig: "Dean Academics", pos: "Dy. Secretary", mobile: "81719 86900" },
    { sNo: "4.", name: "Dr. Soma Das", desig: "D.S.W.", pos: "Nodal Officer", mobile: "9548541689" },
    { sNo: "5.", name: "Dr. Partap Singh", desig: "Professor", pos: "Member", mobile: "9411901933" },
    { sNo: "6.", name: "Dr. Saurabhi Dutta", desig: "Dean (Sciences & Agriculture)", pos: "Member", mobile: "8826727648" },
    { sNo: "7.", name: "Dr. Umesh Kumar", desig: "Dean (Pharmacy)", pos: "Member", mobile: "7409234046" },
    { sNo: "8.", name: "Mr. Vikas Tyagi", desig: "Chief Proctor", pos: "Member", mobile: "6399271596" },
    { sNo: "9.", name: "Mr. Rajeev Kumar", desig: "Assistant Professor", pos: "Member", mobile: "7906939517" },
    { sNo: "10.", name: "Dr. Uma Aggarwal", desig: "Assistant Professor", pos: "Member", mobile: "8800262320" },
    { sNo: "11.", name: "Mr. Arvind Baliyan", desig: "Warden (Boy's Hostel)", pos: "Member", mobile: "8534939018" },
    { sNo: "12.", name: "Ms. Mahak Sharma", desig: "B.A. (IVth Sem.)", pos: "Member", mobile: "9911293497" },
    { sNo: "13.", name: "Mr. Tushar Sirohi", desig: "BBA-LL.B. (IInd Sem.)", pos: "Member", mobile: "7505456531" },
    { sNo: "14.", name: "Mr. Keshav Krishna", desig: "B.Sc. (Ag.) (VIth Sem.)", pos: "Member", mobile: "7667525677" },
    { sNo: "15.", name: "Ms. Megha Sharma", desig: "B.Sc. (Biotech) (IVth Sem.)", pos: "Member", mobile: "7017512565" },
    { sNo: "16.", name: "Ms. Anupama Mishra", desig: "Vrinda Trust (N.G.O)", pos: "Member", mobile: "7428206187" },
  ];

  // Anti Ragging Squad Data
  const squadMembers = [
    { sNo: "1.", name: "Prof. Yogesh Pal Singh", pos: "Chairperson", mobile: "7351939393" },
    { sNo: "2.", name: "Mr. Rajeev Kumar", pos: "Secretary", mobile: "7906939517" },
    { sNo: "3.", name: "Dr. Arvind Kumar", pos: "Member", mobile: "8279913727" },
    { sNo: "4.", name: "Dr. Mool Raj Singh", pos: "Member", mobile: "9897295350" },
    { sNo: "5.", name: "Mr. Vipul Chaudhary", pos: "Member", mobile: "8077851420" },
    { sNo: "6.", name: "Dr. Pardeep Kumar", pos: "Member", mobile: "9258502940" },
    { sNo: "7.", name: "Dr. Amit Chaudhary", pos: "Member", mobile: "8279828204" },
    { sNo: "8.", name: "Mrs. Mamta Rani Chaudhary", pos: "Member", mobile: "8171913122" },
    { sNo: "9.", name: "Dr. Hemant Bhardwaj", pos: "Member", mobile: "9548222621" },
    { sNo: "10.", name: "Ms. Princi Sharma", pos: "Member", mobile: "9412708982" },
    { sNo: "11.", name: "Mr. Ankur Kumar Singh", pos: "Member", mobile: "9456917020" },
    { sNo: "12.", name: "Mrs. Mamtesh Solanki", pos: "Member", mobile: "7500884428" },
    { sNo: "13.", name: "Dr. Mohit Kumar", pos: "Member", mobile: "8077321809" },
    { sNo: "14.", name: "Ms. Nikita Teotia", pos: "Member", mobile: "8882485601" },
  ];

  // Monitoring Cell Data
  const monitoringCell = [
    { sNo: "1.", name: "Dr. Ashwani Juneja", pos: "In-charge", mobile: "8851769330" },
    { sNo: "2.", name: "Dr. Rajiv Verma", pos: "Member", mobile: "8882289261" },
    { sNo: "3.", name: "Dr. Vibha Garg", pos: "Member", mobile: "9045256590" },
    { sNo: "4.", name: "Dr. Amit Singh", pos: "Member", mobile: "7830971471" },
    { sNo: "5.", name: "Ms. Rubi Singh", pos: "Member", mobile: "8755544779" },
    { sNo: "6.", name: "Mr. Shrawan Kumar", pos: "Member", mobile: "9718807667" },
    { sNo: "7.", name: "Mr. Sanjay Sharma", pos: "Member", mobile: "9870793839" },
  ];

  // Roles & Responsibilities Data
  const responsibilities = [
    {
      title: "(a) Surveillance and Monitoring.",
      points: [
        "Conduct regular and surprise inspections in various areas such as hostels, canteen, classrooms and other student common areas.",
        "Maintain a constant vigil on identified trouble spots to deter potential incidents of ragging."
      ]
    },
    {
      title: "(b) Reporting Mechanism.",
      points: [
        "Establish a clear and confidential reporting system for students to report incidents of ragging.",
        "Ensure that all complaints are taken seriously and investigated promptly."
      ]
    },
    {
      title: "(c) Immediate Response.",
      points: [
        "Act promptly in response to any reported or observed incidents of ragging.",
        "Intervene immediately to stop the incident and provide assistance to the victim."
      ]
    },
    {
      title: "(d) Investigation.",
      points: [
        "Conduct thorough investigations of reported incidents, ensuring fairness and confidentiality.",
        "Collect evidence, record statements from the involved parties, and prepare detailed reports."
      ]
    },
    {
      title: "(e) Support and Counseling.",
      points: [
        "Provide support and counseling services to victims of ragging to help them recover from the trauma.",
        "Offer counseling services to perpetrators to understand their behavior and encourage positive change."
      ]
    },
    {
      title: "(f) Coordination with Authorities.",
      points: [
        "Liaise with the Anti-Ragging Committee and other relevant authorities for comprehensive action against ragging.",
        "Ensure that incidents are reported to the appropriate law enforcement agencies when necessary."
      ]
    },
    {
      title: "(g) Enforcement of Regulations.",
      points: [
        "Enforce anti-ragging policies strictly and ensure adherence to university and legal regulations.",
        "Recommend disciplinary actions against perpetrators in line with university policies."
      ]
    },
    {
      title: "(h) Documentation.",
      points: [
        "Maintain detailed records of all incidents of ragging, including reports, investigations, and actions taken.",
        "Ensure that these records are securely stored and readily accessible for review by authorities."
      ]
    },
    {
      title: "(i) Feedback and Improvement.",
      points: [
        "Collect feedback from students and staff on the effectiveness of anti-ragging measures.",
        "Regularly review and update strategies to improve the effectiveness of the squad's efforts."
      ]
    },
    {
      title: "(j) Accountability.",
      points: [
        "The Anti-Ragging Squad is accountable to the Anti-Ragging Committee and the competent authority of the university.",
        "Regular reports on activities, incidents, and measures taken should be submitted for review."
      ]
    },
    {
      title: "(k) Training.",
      points: [
        "Members of the squad should receive regular training on the legal aspects of ragging, investigation techniques, and counseling skills to enhance their effectiveness."
      ]
    }
  ];

  // Awareness Videos List with YouTube Links
  const awarenessVideos = [
    { title: "UGC Chairman, Prof. M. Jagadesh Kumar on zero tolerance for any form of ragging", link: "https://www.youtube.com/watch?v=T8djRaXDlXk" },
    { title: "How UGC Advisory 2025 Guides HEIs on Ragging Prevention", link: "https://www.youtube.com/watch?v=tg87IPb6EZE" },
    { title: "How to Fill Anti-Ragging Undertaking", link: "https://www.youtube.com/watch?v=VQ-Y-Ly-OLI" },
    { title: "How to Report, Register, and Track Your Ragging Complaint", link: "https://www.youtube.com/watch?v=8EJPUTpvOaA" },
    { title: "How Ragging is Defined and What Constitutes Ragging", link: "https://www.youtube.com/watch?v=oFYyjmU4hIM" },
    { title: "How to Obtain Institute Anti-Ragging Login Credentials", link: "https://www.youtube.com/watch?v=MXx29Y3HW_Y" },
    { title: "How to Submit HEIs' Annual Anti-Ragging Compliance Reports", link: "https://www.youtube.com/watch?v=Rl4aGVIglts" },
    { title: "How to Navigate the Institution's Anti-Ragging Dashboard", link: "https://www.youtube.com/watch?v=A7HTdR-RNoc" },
    { title: "How to Update Anti-Ragging Information on HEIs' Websites", link: "https://www.youtube.com/watch?v=R6RWpo4R0Cc" },
    { title: "How to Display Anti-Ragging Posters in Your Institution", link: "https://www.youtube.com/watch?v=sZMyhrV9FiQ" },
    { title: "How to Organise Anti-Ragging Day & Week Activities", link: "https://www.youtube.com/watch?v=hxc8vpWjql8" },
    { title: "How to Submit the Anti-Ragging Day & Week Action Report", link: "https://www.youtube.com/watch?v=88CrBIZS2vc" },
    { title: "How to Access the Anti-Ragging Website for Institutions", link: "https://www.youtube.com/watch?v=1swTLbfcE_k" },
    { title: "How to Access the Anti-Ragging Website for Students", link: "https://www.youtube.com/watch?v=Jmt3AGNEP30" },
  ];

  // Reusable Table Component
  const DataTable = ({ data, isCommittee = false }) => (
    <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm mt-4 mb-8">
      <table className="w-full text-left border-collapse bg-white">
        <thead>
          <tr className="bg-[#0059a3] text-white text-sm uppercase tracking-wider">
            <th className="py-3.5 px-4 font-semibold w-16">S.No</th>
            <th className="py-3.5 px-4 font-semibold">Name</th>
            {isCommittee && <th className="py-3.5 px-4 font-semibold">Designation</th>}
            <th className="py-3.5 px-4 font-semibold">Position in Committee</th>
            <th className="py-3.5 px-4 font-semibold">Mobile No.</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 text-[14.5px] text-gray-700">
          {data.map((row, idx) => (
            <tr key={idx} className="hover:bg-gray-50 transition-colors">
              <td className="py-3 px-4 font-medium text-gray-500">{row.sNo}</td>
              <td className="py-3 px-4 font-semibold text-gray-900">{row.name}</td>
              {isCommittee && <td className="py-3 px-4">{row.desig}</td>}
              <td className="py-3 px-4">
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                  row.pos.includes("Chairperson") || row.pos.includes("Secretary")
                    ? "bg-blue-100 text-[#0059a3]" 
                    : row.pos.includes("Nodal") || row.pos.includes("In-charge")
                    ? "bg-orange-100 text-[#f58220]"
                    : "bg-gray-100 text-gray-600"
                }`}>
                  {row.pos}
                </span>
              </td>
              <td className="py-3 px-4 font-medium text-gray-700">{row.mobile}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
            {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[50vh] md:h-[65vh] flex items-center justify-end rounded-[2rem] overflow-hidden shadow-xl">
          
          {/* Background Image */}
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="/monad_ragging_banner.png" 
              alt="Anti Ragging" 
              className="w-full h-full object-fill object-center"
            />
            {/* Simple dark overlay: left side light, right side dark taaki text readable ho */}
            <div className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/50 to-black/20"></div>
          </div>

          {/* Content Container - Right Side, No Box */}
          <div className="relative z-10 w-full px-8 md:px-20 flex justify-end">
            <div className="max-w-[650px] text-right"> {/* Text right aligned */}
              
              {/* Tag */}
              <span className="bg-[#e60000] text-white text-[12px] font-bold tracking-wider uppercase px-4 py-1.5 rounded-full inline-block mb-4 shadow-lg">
                Student Welfare & Safety
              </span>

              {/* Heading */}
              <h1 className="text-4xl md:text-[60px] font-bold text-white leading-[1.05] tracking-tight mb-6 drop-shadow-lg">
                Anti Ragging Cell
              </h1>
              
              {/* Description with Orange Right Border (kyunki text right side hai) */}
              <div className="border-r-[4px] border-[#f58220] pr-6 py-1 inline-block">
                <p className="text-white text-[16px] md:text-[18px] leading-relaxed font-medium drop-shadow-md">
                  Every fresh student admitted to the institution shall be given a printed leaflet detailing to whom he/she has to turn to for help and guidance for various purposes including addresses and telephone numbers. Identity of informants of ragging incidents is fully protected.
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT CONTAINER === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          
          {/* Section 1: Anti Ragging Committee */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-4">
              <ShieldAlert size={28} className="text-[#f58220]" />
              <h2 className="text-3xl font-bold text-[#f58220]">Anti Ragging Committee</h2>
            </div>
            
            <div className="space-y-3 text-gray-700 text-[15.5px] leading-relaxed mb-6">
              <p>
                <strong>1.</strong> In pursuance of <strong>University Grants Commission Regulations</strong> on curbing the menace of ragging in higher educational institutions, the competent authority of the University has re-constituted existing "Anti Ragging Committee". The composition of the committee is given below.
              </p>
            </div>

            <DataTable data={committeeMembers} isCommittee={true} />

            <div className="space-y-4 text-gray-700 text-[15.5px] leading-relaxed bg-gray-50 p-6 rounded-xl border border-gray-100">
              <p>
                <strong>2.</strong> It shall be the duty of "Anti Ragging Committee" to ensure compliance with the provisions contained in UGC regulation on curbing the menace of ragging in Higher Educational Institutions 2009 and revised procedure of Anti Ragging Undertaking & compliance submission vide letter no. D.O.No. F. 1-15/2009 (ARC) PT.III dated 12 Jun.2023 and UGC letter no D.O. NO.F. 1-15/2009 (ARC) pt. III dated on 14 Dec, 2023 as well as the provision of any law for the time being in force concerning ragging; and also to mentor and oversee the prevention of ragging in the university.
              </p>
              <p>
                <strong>3.</strong> It is once again reiterated that for the benefit of all the stakeholders that ragging is a criminal offence and the perpetrators/ culprits will attract punitive action as per the UGC regulations mentioned above.
              </p>
              <p>
                In pursuance of <strong>Anti Ragging Committee</strong> meeting held on 29 May, 2024, it was decided that in compliance of UGC anti ragging regulation 2009, 'Anti-Ragging Squad' and 'Anti-Ragging Monitoring Cell' need to be constituted. In compliance of the above, the following squad & cell are being constituted.
              </p>
              <ul className="list-disc pl-6 space-y-1 font-medium">
                <li>(a) Anti-Ragging Squad.</li>
                <li>(b) Anti-Ragging Monitoring Cell.</li>
              </ul>
            </div>
          </div>

          {/* Section 2: Anti-Ragging Squad */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-[#f58220] mb-4">Anti-Ragging Squad</h2>
            <p className="text-gray-700 text-[15.5px] mb-4">
              <strong>1.</strong> The composition of the 'Anti-Ragging Squad' is given below:-
            </p>

            <DataTable data={squadMembers} />

            <div className="mt-8">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                2. Roles & Responsibilities of 'Anti-Ragging Squad'.
              </h3>
              <p className="text-gray-600 text-[15.5px] mb-6">
                The Anti-Ragging Squad is established to ensure a safe and conducive environment for students in the University by preventing and addressing any instances of ragging. The role & responsibilities of the squad are enunciated in ensuing paragraphs.
              </p>

              <div className="space-y-6">
                {responsibilities.map((item, idx) => (
                  <div key={idx}>
                    <h4 className="font-bold text-gray-900 text-[16px] mb-2">{item.title}</h4>
                    <ul className="list-disc pl-6 space-y-1.5 text-gray-600 text-[15px]">
                      {item.points.map((point, pIdx) => (
                        <li key={pIdx}>{point}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section 3: Anti Ragging Monitoring Cell */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-[#f58220] mb-4">Anti Ragging Monitoring Cell</h2>
            <p className="text-gray-700 text-[15.5px] mb-4">
              <strong>1.</strong> The composition of the 'Anti Ragging Monitoring Cell' is given below:-
            </p>

            <DataTable data={monitoringCell} />

            <div className="mt-8 space-y-4 text-gray-700 text-[15.5px] leading-relaxed">
              <h3 className="text-xl font-bold text-gray-900">2. Roles & Responsibilities of 'Anti-Ragging Monitoring Cell':</h3>
              <ul className="space-y-2 list-none">
                <li><strong>(a) Compliance Monitoring.</strong> Ensure schools comply with instructions of the university on conducting orientation programmes and counseling sessions on anti-ragging.</li>
                <li><strong>(b) Incident Reporting.</strong> Gather detailed reports on incidents of ragging, problems faced by wardens and other officials.</li>
                <li><strong>(c) Review of Anti-Ragging Efforts.</strong> Assess and review the efforts to publicize anti-ragging measures and initiatives.</li>
                <li><strong>(d) Verification of Undertakings.</strong> Cross-verify the receipt of anti-ragging undertakings from students and their parents/guardians annually.</li>
                <li><strong>(e) Initiating University Action.</strong> Act as the primary body to recommend and initiate amendments to the university's Statutes and Ordinances to facilitate the implementation of anti-ragging measures.</li>
                <li><strong>(f) Documentation and Reporting.</strong> Maintain detailed records of compliance, incidents, and actions taken and ensure these records are available for review by university authorities.</li>
                <li><strong>(g) Support and Guidance.</strong> Provide guidance and support in effectively implementing anti-ragging measures.</li>
              </ul>
              <p className="pt-4">
                <strong>3.</strong> By fulfilling these roles and responsibilities the Anti-Ragging Squad & Anti-Ragging Monitoring Cell play a critical role in fostering a safe and supportive educational environment. It is once again reiterated that for the benefit of all the stakeholders that ragging is a criminal offence and the perpetrators/ culprits will attract punitive action as per the UGC regulations mentioned above.
              </p>
            </div>
          </div>

          {/* Section 4: Downloads & Videos */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12 pt-10 border-t border-gray-100">
            
            {/* Left: Forms & Policies */}
            <div className="space-y-6">
              <div className="bg-[#f8f9fa] p-6 rounded-2xl border border-gray-100">
                <h3 className="text-2xl font-bold text-[#f58220] mb-3 flex items-center gap-2">
                  <FileText size={24} /> *Undertaking Registration Anti Ragging Form
                </h3>
                <p className="text-gray-600 mb-4">Click Here to download the form:</p>
                <a 
                  href="https://www.antiragging.in/affidavit_university_form.php" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#0059a3] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-blue-800 transition shadow-md"
                >
                  Click Here <ExternalLink size={18} />
                </a>
              </div>

              <div className="bg-[#f8f9fa] p-6 rounded-2xl border border-gray-100">
                <h3 className="text-2xl font-bold text-[#f58220] mb-3 flex items-center gap-2">
                  <ShieldAlert size={24} /> Policy on Student Mental Health Support and Suicide Prevention
                </h3>
                <p className="text-gray-600 mb-4">Click Here to view policy:</p>
                <a 
                   href="/pdfs/policy-on-student-mental-health-support-and-suicide-prevention.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#0059a3] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-blue-800 transition shadow-md"
                >
                  Click Here <ExternalLink size={18} />
                </a>
              </div>
            </div>

            {/* Right: Awareness Videos */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h3 className="text-2xl font-bold text-[#f58220] mb-3 flex items-center gap-2">
                <Video size={24} /> *A series of Anti-Ragging Awareness Videos
              </h3>
              {/* <p className="text-gray-600 mb-4">Click Here to watch the playlist:</p>
              <a 
  href="/pdfs/policy-on-student-mental-health-support-and-suicide-prevention.pdf" 
  target="_blank" 
  rel="noopener noreferrer"
  className="inline-flex items-center gap-2 bg-[#0059a3] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-blue-800 transition shadow-md"
>
  Click Here <ExternalLink size={18} />
</a> */}

                           <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {awarenessVideos.map((video, idx) => (
                  <a 
                    key={idx}
                    href={video.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2 text-[14px] text-gray-700 hover:text-[#0059a3] transition-colors p-1.5 rounded hover:bg-gray-50 group"
                  >
                    <span className="font-bold text-gray-400 group-hover:text-[#0059a3]">{idx + 1}.</span>
                    <span className="group-hover:underline">{video.title}</span>
                  </a>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}