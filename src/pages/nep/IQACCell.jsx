import { Award, Eye, ListChecks, Target } from "lucide-react";

export default function IQACCell() {
  const vision = [
    "Efficient & timely work processes",
    "Academic research & programs",
    "Affordable & innovative approaches",
    "Use of ICT for modernization of education",
    "Best assessment process for maintaining quality",
    "Ensuring the best infrastructure to achieve goals",
  ];

  const strategies = [
    "Ensuring timely, efficient and progressive performance of academic, administrative and financial tasks.",
    "Equitable access to and affordability of academic programs for various sections of society.",
    "Optimization and integration of modern methods of teaching and learning.",
    "The credibility of evaluation procedures.",
    "Ensuring the adequacy, maintenance and functioning of the support structure and services.",
    "Research sharing and networking with other institutions in India and abroad",
  ];

  const composition = [
    "Chairperson: Head of the Institution.",
    "A few senior administrative officers.",
    "Three to eight teachers.",
    "One or two members from the Management.",
    "One/two nominees from local society.",
    "One of the teachers as the coordinator of the IQAC.",
  ];

  const functions = [
    "Development and application of quality benchmarks/parameters for the various academic and administrative activities of the institution",
    "Dissemination of information on the various quality parameters of higher education",
    "Organization of workshops, seminars on quality related themes and promotion of quality circles",
    "Documentation of the various programmes / activities leading to quality improvement",
    "Facilitating the creation of a learner-centric environment conducive for quality education and faculty maturation to adopt the required knowledge and technology for participatory teaching and learning process;",
    "Arrangement for feedback responses from students, parents and other stakeholders on quality- related institutional processes;",
    "Development of Quality Culture in University",
    "Preparing & submitting one of the most important - Annual Quality Assurance Report (AQAR) as per the instructions of the NAAC",
    "Preparation of the Annual Quality Assurance Report (AQAR) of the University based on the quality parameters/assessment criteria developed by the relevant quality assurance body (like NAAC, NBA, AB) in the prescribed format;",
    "Bi-annual development of Quality Radars (QRs) and Ranking of Integral Units of HEIs based on the AQAR.",
  ];

  const benefits = [
    "To a heightened level of clarity and focus in institutional functioning towards quality enhancement and facilitate internalization of the quality culture NAAC for Quality and Excellence in Higher Education.",
    "To the enhancement and integration among the various activities of the institution and institutionalize many good practices.",
    "To provide a sound basis for decision making to improve institutional functioning.",
    "To act as a change agent in the institution.",
    "To better internal communication.",
  ];

  const duties = [
    "Effective Leadership",
    "Practice Decentralization and Participate Management",
    "Perspective/Strategic Plan",
    "Organizational Structure",
    "Administrative Setup and E-governance",
    "Effectiveness of various bodies/ Cells/Committees",
    "Financial Support",
    "Professional Development",
    "Co-curricular and Extra-curricular Activities",
    "Academic Administrative Audit (AAA)",
    "Participation in various Accreditation and Rankings",
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1600&auto=format&fit=crop" 
              alt="IQAC Cell" 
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
                IQAC Cell
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT (White Box) === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-10">
          
          {/* Intro */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Award className="text-[#f58220]" size={28} />
              <h2 className="text-2xl font-bold text-[#f58220]">
                INTERNAL QUALITY ASSURANCE CELL (IQAC)
              </h2>
            </div>
            <h3 className="text-xl font-bold text-[#e60000] mb-4">
              WELCOME TO INTERNAL QUALITY ASSURANCE CELL, MONAD UNIVERSITY
            </h3>
            <p className="text-gray-700 text-[15.5px] leading-relaxed text-justify">
              Internal Quality Assurance Cell (IQAC) has been established as a post-accreditation quality sustenance measure for performance evaluation, assessment ,accreditation and quality up-gradation of institutions of higher education. As the name reflects IQAC - Internal Quality Assurance Cell is a structure that would help educational institutions to improve their work processes and achieve learning outcomes & objectives. The prime task of the IQAC is to develop a system for conscious, consistent and catalytic improvement in the performance of institutions. The IQAC will make a significant and meaningful contribution in the post-accreditation phase of institutions. During the post-accreditation period, the IQAC will channelize the efforts and measures of an institution towards academic excellence. The primary responsibility of IQAC is to ensure quality enhancement and sustenance. It ensures the efficiency and effectiveness of measures taken/methods used to provide high quality education and evaluate the degree to which each task is fulfilled. Since quality enhancement is a continuous process, the IQAC will become a part of the institution's system and work towards realization of the goals of quality enhancement and sustenance.
            </p>
          </div>

          {/* Objective */}
          <div>
            <h3 className="text-lg font-bold text-[#0059a3] mb-2">Objective</h3>
            <p className="text-gray-700 text-[15.5px]">
              The Prime objective of the IQAC is to develop a system for conscious, consistent and catalytic action to improve the academic and administrative performance of the institution.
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

          {/* Strategies */}
          <div>
            <h3 className="text-lg font-bold text-[#0059a3] mb-4">
              STRATEGIES:- IQAC SHALL EVOLVE MECHANISMS AND PROCEDURES FOR:
            </h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {strategies.map((s, idx) => <li key={idx}>{s}</li>)}
            </ul>
          </div>

          {/* Composition */}
          <div>
            <h3 className="text-lg font-bold text-[#0059a3] mb-4">COMPOSITION OF THE IQAC</h3>
            <p className="text-gray-700 text-[15.5px] mb-4">
              The IQAC may be constituted in every institution under the chairmanship of head of the institution with heads of important academic and administrative units and a few teachers and a few distinguished educationists/ representatives of local committee. The composition of the IQAC may be as follows:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px] mb-4">
              {composition.map((c, idx) => <li key={idx}>{c}</li>)}
            </ul>
            <p className="text-gray-700 text-[15.5px] leading-relaxed text-justify">
              The composition of the IQAC will depend on the size and complexity of the institution. It helps the colleges in planning and monitoring. IQAC also gives stakeholders or beneficiaries a cross-sectional participation in the institution's quality enhancement activities. The guidelines given here are only indicative and will help the institutions for quality sustenance activities. It is necessary for the members of the IQAC to shoulder the responsibilities of generating and promoting awareness in the institution and to devote time for working out the procedural details.
            </p>
          </div>

          {/* Functions */}
          <div>
            <h3 className="text-lg font-bold text-[#0059a3] mb-4">FUNCTIONS OF THE IQAC CELL:</h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {functions.map((f, idx) => <li key={idx}>{f}</li>)}
            </ul>
          </div>

          {/* Benefits */}
          <div>
            <h3 className="text-lg font-bold text-[#0059a3] mb-4">BENEFITS-IQAC WILL FACILITATE / CONTRIBUTE:</h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {benefits.map((b, idx) => <li key={idx}>{b}</li>)}
            </ul>
          </div>

          {/* Key Duties */}
          <div>
            <h3 className="text-lg font-bold text-[#0059a3] mb-4">
              Key Duties of IQAC : Here are the key duties of IQAC that help institutions to improve their processes.
            </h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              {duties.map((d, idx) => <li key={idx}>{d}</li>)}
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}