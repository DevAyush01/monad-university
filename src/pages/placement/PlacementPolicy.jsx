import { FileText, CheckCircle2, Info } from "lucide-react";

export default function PlacementPolicy() {
  const orgPoints = [
    "The Training and Placement Cell invites prospective organisations/industries in the months of June to August of every Academic Calendar, along with all relevant information to participate in the campus recruitment at the University. The organisations, in turn, can also contact the University T&P Officer for their requirement.",
    "The details of the respective final year students opting for placement will be sent to the company/organization concerned, as per their requirement, along with a tentative, mutually convenient date for the campus interviews.",
    "The company/organization may confirm the date or discuss a mutually convenient date, with the Coordinator-Training and Placement. The organisations will have an option to go for the campus recruitment to the Schools / Departments of the University.",
    "After confirmation by the organisations, a pre-placement talk (PPT) will be arranged on the date. The company will conduct tests and/or group discussions to short list the interested students. If required, telephonic interviews or interviews through video conferencing can be arranged.",
    "The organisation will then interview the short listed students for final selection and will announce the results as soon as possible (preferably on the same day), once the selection process is over. Companies announcing results immediately after interviews will be preferred by the University and the students for early campus interview dates during the next academic year.",
  ];

  const studentPoints = [
    "At the beginning of the academic calendar, students will be subjected to aptitude tests or counselled to chalk out their career plan- whether to pursue higher education or to seek an employment.",
    "The students who wish to apply to a particular company/organization are required to submit their willingness to the Training and Placement Office before the specified deadline. No late entries will be entertained under any circumstances. It is obligatory on the part of these students to attend the interviews.",
    "The Training and Placement Office will provide opportunities to all its registered students to secure one job at the first instance, and pursues a policy of one student- one job till the students in a particular branch/discipline get a job.",
    "The students selected through campus interview will complete all the necessary formalities (e.g. medical test) asked by the employer and will join the organization within stipulated time frame. He/ she will keep the T & P Cell update regarding his/ her progress in the Company. T & P Cell, in turn, will obtain regular feedback from the employer regarding the performance of selected students. As a matter of policy, the selected students will work at least for the duration of one year in that Organisation.",
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1600&auto=format&fit=crop" 
              alt="Placement Policy" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Training & Placement Cell
              </span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-[1.05] tracking-tight mb-6">
                Placement Policy
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-12">
          
          {/* Section 1: For Participating Organizations */}
          <div>
            <h2 className="text-2xl font-bold text-[#f58220] mb-6">
              Campus Placement Procedure for Participating Organization/Industries
            </h2>
            <ul className="list-disc pl-6 space-y-3 text-gray-700 text-[15.5px] leading-relaxed">
              {orgPoints.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
            
            <div className="mt-6 bg-orange-50 border-l-4 border-[#f58220] p-5 rounded-r-xl">
              <p className="text-gray-800 font-semibold text-[15px] flex items-start gap-2">
                <Info size={20} className="text-[#f58220] shrink-0 mt-0.5" />
                <span><strong>Note:</strong> The organisation that is unable to finalize the results on the same day and wish to have one more rounds of interviews at their office may do so within a week time.</span>
              </p>
            </div>
          </div>

          {/* Section 2: For Students */}
          <div>
            <h2 className="text-2xl font-bold text-[#f58220] mb-2">
              Campus Placement Policy for Students of University Campus
            </h2>
            <p className="font-bold text-gray-900 mb-6">The placement policy guidelines are as follows:</p>
            
            <ul className="list-disc pl-6 space-y-3 text-gray-700 text-[15.5px] leading-relaxed">
              {studentPoints.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
} 