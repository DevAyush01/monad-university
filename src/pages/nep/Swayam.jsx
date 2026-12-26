import { useState } from "react";
import { BookOpen, Video, FileText, CheckCircle2, Info } from "lucide-react";

export default function Swayam() {
  const [activeTab, setActiveTab] = useState("intro");

  const tabs = [
    { id: "intro", label: "Introduction about SWAYAM" },
    { id: "advisory", label: "SWAYAM Advisory Committee" },
    { id: "departmental", label: "SWAYAM Departmental/School Wise Committee" },
    { id: "sop", label: "SWAYAM SOP at Monad University" },
    { id: "credittransfer", label: "School Wise List of SWAYAM Course for Credit Transfer" },
    { id: "minutes", label: "SWAYAM Minutes of Meeting" },
    { id: "faq", label: "Frequently Ask Questions" },
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=1600&auto=format&fit=crop" 
              alt="SWAYAM" 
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
                SWAYAM
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT (White Box with Tabs) === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          
          <div className="flex flex-col lg:flex-row gap-10">
            
            {/* LEFT SIDEBAR TABS */}
            <div className="w-full lg:w-[30%] flex flex-col gap-2 shrink-0">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full text-left px-5 py-3.5 rounded-xl font-bold text-[14px] transition-all duration-300 border-l-4 ${
                    activeTab === tab.id
                      ? "bg-[#0059a3] text-white border-[#f58220] shadow-md"
                      : "bg-[#f8f9fa] text-gray-700 border-transparent hover:bg-gray-100"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* RIGHT CONTENT */}
            <div className="w-full lg:w-[70%]">
              {activeTab === "intro" && (
                <div className="space-y-6 text-gray-700 text-[15.5px] leading-relaxed">
                  <p>
                    When it comes to the overall development of students, Monad University, Hapur (Deemed to be University) leaves no stones unturned.
                  </p>
                  <p>
                    SWAYAM is a programme initiated by Government of India and designed to achieve the three cardinal principles of Education Policy viz., access, equity and quality. The objective of this effort is to take the best teaching learning resources to all, including the most disadvantaged. SWAYAM seeks to bridge the digital divide for students who have hitherto remained untouched by the digital revolution and have not been able to join the mainstream of the knowledge economy.
                  </p>
                  <p>
                    This is done through a platform that facilitates hosting of all the courses, taught in classrooms from Class 9 till doctorate degree to be accessed by anyone, anywhere at any time. All the courses are interactive, prepared by the best teachers in the country and are available, free of cost to any learner. More than 1,000 specially chosen faculty and teachers from across the country have participated in preparing these courses.
                  </p>
                  
                  <div>
                    <h3 className="text-lg font-bold text-[#0059a3] mb-2">The courses hosted on SWAYAM are in 4 quadrants:</h3>
                    <ol className="list-decimal pl-6 space-y-1.5">
                      <li>Video lecture</li>
                      <li>Specially prepared reading material that can be downloaded/printed</li>
                      <li>Self-assessment tests through tests and quizzes</li>
                      <li>An online discussion forum for clearing the doubts. Steps have been taken to enrich the learning experience by using audio-video and multi-media and state of the art pedagogy / technology.</li>
                    </ol>
                  </div>

                  <p>
                    In order to ensure that best quality content is produced and delivered, 09 National Coordinators have been appointed. They are: 1. AICTE (All India Council for Technical Education) for selfpaced and international courses 2. NPTEL (National Programme on Technology Enhanced Learning) for Engineering 3. UGC (University Grants Commission) for non-technical post- graduation education 4. CEC (Consortium for Educational Communication) for under-graduate education 5. NCERT (National Council of Educational Research and Training) for school education 6. NIOS (National Institute of Open Schooling) for school education 7. IGNOU (Indira Gandhi National Open University) for out-of- school students 8. IIMB (Indian Institute of Management, Bangalore) for management studies 9. NITTTR (National Institute of Technical Teachers Training and Research) for Teacher Training programme.
                  </p>
                  <p>
                    Courses delivered through SWAYAM are available free of cost to the learners, however learners wanting a SWAYAM certificate should register for the final proctored exams that come at a fee and attend in-person at designated centers on specified dates. Eligibility for the certificate will be announced on the course page and learners will get certificates only if these criteria are matched. Universities/colleges approving credit transfer for these courses can use the marks/certificate obtained in these courses for the same.
                  </p>

                  <div>
                    <h3 className="text-lg font-bold text-[#0059a3] mb-2">Credit Transfer</h3>
                    <p className="mb-3">
                      UGC has already issued the UGC (Credit Framework for online learning courses through SWAYAM) Regulation 2016 advising the Universities to identify courses where credits can be transferred on to the academic record of the students for courses done on SWAYAM. AICTE has also put out gazette notification in 2016 and subsequently for adoption of these courses for credit transfer.
                    </p>
                    <p className="mb-3">
                      The current SWAYAM platform is developed by Ministry of Education and NPTEL, IIT Madras with the help of Google Inc. and Persistent Systems Ltd.
                    </p>
                    <p className="mb-3">
                      NPTEL has been offering self-study courses across engineering, humanities and science streams for more than a decade. These are available at: <a href="http://nptel.ac.in" target="_blank" rel="noopener noreferrer" className="text-[#0059a3] font-semibold hover:underline">http://nptel.ac.in</a>. From March 2014 NPTEL has been offering online certification for its courses, the highlight being the certification exam through which the student gets an opportunity to earn a certificate form the IITs!
                    </p>
                    <p>
                      These are available at: <a href="https://swayam.gov.in/NPTEL" target="_blank" rel="noopener noreferrer" className="text-[#0059a3] font-semibold hover:underline">https://swayam.gov.in/NPTEL</a>
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#0059a3] mb-2">Local Changes</h3>
                    <p>
                      To take this initiative forward and to encourage more students across colleges to participate in this initiative, we are setting up SWAYAM-NPTEL chapter in colleges (with the approval of the management) which will be under the headship of a faculty member of the college, who would be our Single Point of Contact (SPOC). We will keep the SPOC updated about all the latest NPTEL initiatives and give him information which he can disseminate among the students. He can identify suitable mentors for various courses, who can ensure that students are active in a course, are submitting their assignments on time and also clarify the doubts they may have.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#0059a3] mb-3">Credit Requirements & Guidelines for Credit Transfer</h3>
                    <p className="mb-4">As per University Guidelines approved by the Academic Council of the University, the credit transfer policy for the courses offered from SWAYAM/NPTEL is as follows:</p>
                    <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
                      <table className="w-full text-left border-collapse bg-white text-[14.5px]">
                        <thead>
                          <tr className="bg-[#0059a3] text-white">
                            <th className="py-3 px-4 font-semibold">Duration of Course</th>
                            <th className="py-3 px-4 font-semibold">&gt;Credit</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-gray-700">
                          <tr><td className="py-3 px-4">04 Week Course</td><td className="py-3 px-4 font-bold">01*</td></tr>
                          <tr><td className="py-3 px-4">06 Week Course</td><td className="py-3 px-4 font-bold">02*</td></tr>
                          <tr><td className="py-3 px-4">08 Week Course</td><td className="py-3 px-4 font-bold">03#</td></tr>
                          <tr><td className="py-3 px-4">12 Week Course</td><td className="py-3 px-4 font-bold">04#</td></tr>
                        </tbody>
                      </table>
                    </div>
                    <div className="mt-4 space-y-2 text-[14px] text-gray-600">
                      <p>(*) These courses can be offered only under seminar/self-study/professional development purpose and not permitted under DE/OC category.</p>
                      <p>(#) Theses courses can be offered under DEs/OEs and for earning additional credits for obtaining Honors and Minor Degree. A particular course can be offered under different categories; however, it will get credits only once.</p>
                      <p>The students have to register for proctored examination conducted by SWAYAM-NPTEL for the selected 08/12-week course offered under DEs/OCs categories. The credits earned from SWAYAM-NPTEL are directly transferred to the transcripts of students by the examination cell of the institute.</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#0059a3] mb-3">Qualifying marks in SWAYAM (NPTEL) are as follows:</h3>
                    <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm mb-4">
                      <table className="w-full text-left border-collapse bg-white text-[14.5px]">
                        <thead>
                          <tr className="bg-[#0059a3] text-white">
                            <th className="py-3 px-4 font-semibold">Criterion</th>
                            <th className="py-3 px-4 font-semibold">Maximum Marks</th>
                            <th className="py-3 px-4 font-semibold">Minimum Marks Required</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-gray-700">
                          <tr><td className="py-3 px-4">Assignment</td><td className="py-3 px-4 font-bold">25</td><td className="py-3 px-4 font-bold">10</td></tr>
                          <tr><td className="py-3 px-4">In-person MCQ based Examination(conducted by NPTEL outside institute)</td><td className="py-3 px-4 font-bold">75</td><td className="py-3 px-4 font-bold">30</td></tr>
                        </tbody>
                      </table>
                    </div>
                    <p className="text-[14px] text-gray-600">
                      Note: If one of the 2 criteria is not met, candidate will not get the pass certificate from NPTEL even if the Final score &gt;= 40/100
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#0059a3] mb-2">Procedure for University Level Examination of DE/OC courses in SWAYAM</h3>
                    <p className="mb-3">
                      There is a provision for those students who failed to secure a pass certificate in SWAYAM (NPTEL) examination under DE and OC category courses as per the following guidelines: Re-examination for such students in the same semester is conducted by the Examination Cell (in the same mode as the examination conducted by the NPTEL). The credits earned thus are considered for passing/promotion to next class; however, they are not reflected in the transcripts as ‚Credit Transfer from MOOCS'.
                    </p>
                    <p>
                      The students who failed in assignments have to re-submit the assignment to the department/university level mentor and also have to appear in the university level examination to pass the course and earn credits. Credit transfer in this manner are not treated as ‚Credit Transfer from SWAYAM/MOOCS'.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#0059a3] mb-3">Various Categories of certificates offered by SWAYAM-NPTEL/MOOCS are as follows:</h3>
                    <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm mb-4">
                      <table className="w-full text-left border-collapse bg-white text-[14.5px]">
                        <thead>
                          <tr className="bg-[#0059a3] text-white">
                            <th className="py-3 px-4 font-semibold">Scrore</th>
                            <th className="py-3 px-4 font-semibold">Types of Certificate</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-gray-700">
                          <tr><td className="py-3 px-4">&gt;=90</td><td className="py-3 px-4 font-bold">Elite+ Gold</td></tr>
                          <tr><td className="py-3 px-4">75-89</td><td className="py-3 px-4 font-bold">Elite +Silver</td></tr>
                          <tr><td className="py-3 px-4">&gt;=60</td><td className="py-3 px-4 font-bold">Elite</td></tr>
                          <tr><td className="py-3 px-4">40-59</td><td className="py-3 px-4 font-bold">Successfully Qualified</td></tr>
                          <tr><td className="py-3 px-4">&lt;40</td><td className="py-3 px-4 font-bold">No Certificate</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#0059a3] mb-3">GENERAL GUIDELINES FOR STUDENTS DURING ENROLLMENT/REGISTRATION</h3>
                    <ol className="list-decimal pl-6 space-y-2">
                      <li>Students are advised to use single Gmail id for registration in SWAYAM courses.</li>
                      <li>Students must choose YES option for the question "Are you a part of Local chapter" during course registration.</li>
                      <li>Students must choose YES option for the question "Do you want to share the data with the college" during exam fee registration.</li>
                      <li>Students to submit the assignment from the same ID, that they used for course registration.</li>
                      <li>They must enter correct name and enrolment number during course and examination registration.</li>
                      <li>A clear and good quality photo of the students to be uploaded during examination registration.</li>
                      <li>Students must not by mistake select the „cancel option" after paying the examination fee.</li>
                    </ol>
                  </div>
                </div>
              )}

              {/* Other tabs placeholder */}
              {activeTab !== "intro" && (
                <div className="flex flex-col items-center justify-center h-full text-center py-20 bg-[#f8f9fa] rounded-2xl border border-gray-100">
                  <Info size={48} className="text-[#f58220] mb-4" />
                  <p className="text-gray-600 text-lg font-semibold">Content for "{tabs.find(t => t.id === activeTab)?.label}" will be updated soon.</p>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}