import { Lightbulb } from "lucide-react";

export default function IICCell() {
  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1600&auto=format&fit=crop" alt="IIC Cell" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>
          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">Innovation & Startup</span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-tight mb-6">IIC Cell</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-6">
          <div className="flex items-center gap-3">
            <Lightbulb className="text-[#f58220]" size={28} />
            <h2 className="text-2xl font-bold text-[#f58220]">IIC CELL</h2>
          </div>
          <p className="text-[#0059a3] font-semibold">DETAILS OF ESTABLISHED INSTITUTE INNOVATION CELLS ESTABLISHED BY MONAD UNIVERSITY:</p>
          <p className="text-gray-700 text-[15.5px] leading-relaxed">
            IIC CELL (Institution Innovation CELL)-E-CELL (Entrepreneurship CELL) and NISP (National Innovation and Startup Policy) CELL Establishment in Monad University for startup and other government approved activities. Under theses Cell Monad University filed nos of project.
          </p>
          <ol className="list-decimal pl-6 space-y-4 text-gray-700 text-[15px] leading-relaxed">
            <li>Dr Pankaj Kumar Singh (Director-Research) & his team filed UBA (Unnat Bharat Abhiyan-Adopted 5 villages) Grant: - filed for grant of Grant of 2.5 lakh from UGC /AICTE.</li>
            <li>Dr Pankaj Kumar Singh (Director-Research) & Dr Vishal Vashistha Submitted Proposal for funding of - CST, U.P. Engineering Students Project Grant Scheme 2023-24)
              <div className="mt-3 pl-4 space-y-2">
                <p className="font-bold text-[#0059a3]">4 Projects i.e</p>
                <p><strong>Project 1:</strong> Smart Waste Management System for Urban Areas (Abhishek Gautam, ME and Gaurav Singh, CSE)</p>
                <p><strong>Project 2:</strong> Solar-Powered Water Purification System for Rural Communities (Irshad, ME and Aadesh Kumar Raghav, CSE)</p>
                <p><strong>Project 3:</strong> Eco-Friendly Biodegradable Packaging Solutions from Agricultural Waste (Abhi Arora, CSE and Sanu Kumar, EEE)</p>
                <p><strong>Project 4:</strong> Smart Irrigation System for Efficient Water Management in Agriculture (Dipanshu Sharma, CSE and Nishant, EEE)</p>
              </div>
            </li>
            <li>Monad University submitted rebuttal letter of SNSF Advanced Grant (Switzerland) of 1.9 Million CHF (18 CR INR) under the Guidance of Dr Pankaj Kumar Singh (Director-Research) on August 28th 2024- Use of Microbial Consortium for the Treatment of Tanning Wastewater from the Shoe Industry and also presented this project in front of higher authorities and Govt. Professionals of different countries (like Malaysia & Singapore) for their financially involvement in this Project.</li>
            <li>MONAD UNIVERSITY IS GOING TO FILE THESE DRAFTED PROJECTS UNDER THE GUIDANCE OF DR PANKAJ KUMAR SINGH (DIRECTOR-RESEARCH) ON:-
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li><strong>a) MSME-ASPIRE</strong> - Application for setting up LBI (Livelihood Business Incubator) of 1.39 CR - Drafted and waiting for Submission.</li>
                <li><strong>b) TBI (Incubation Centre Proposal) of 1.61 CR</strong> - Drafted and waiting for submission.</li>
                <li><strong>c) Impact Lecture Session 2024-2025</strong> - Grant of 20000 rs drafted and waiting for call.</li>
                <li><strong>d) Anusandhaan National Research Foundations' (ANRF) Inclusivity Research Grant (IRG)</strong> - Funding is provided up to INR 60 Lakh plus overheads for a period of three years. Anusandhaan National Research Foundation (ANRF) in its endeavor to facilitate equal participation of researchers from all sectors of society has initiated the scheme Inclusivity Research Grant (IRG). IRG scheme will provide funding support to researchers belonging to the Scheduled Caste /Scheduled Tribe to undertake research in frontier areas of science and engineering. It aims to provide a platform for researchers to further their capacity and move on to mainstream research programs. Inclusivity Research Grant (IRG) subsumes the Empowerment and Equity Opportunities for Excellence in Science (EMEQ) scheme of erstwhile SERB. IRG will provide enhanced support with flexible norms. An investigator will be allowed to avail IRG project for a maximum of three times in their career this includes EMEQ projects of erstwhile SERB.</li>
              </ul>
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}