import { FileText, Download, Mail, Users, ShieldAlert, ArrowRight } from "lucide-react";

export default function CasteBasedDiscrimination() {
  const committeeMembers = [
    { sNo: "1", name: "Dr. Garima Gupta", desig: "Chairman" },
    { sNo: "2", name: "Mr. Amit Singh", desig: "Member" },
    { sNo: "3", name: "Mr. Ankit Chaudhary", desig: "Member" },
    { sNo: "4", name: "Mohd. Aamir", desig: "Member" },
    { sNo: "5", name: "Mr. Moolraj Singh", desig: "Member" },
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[45vh] md:h-[55vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1600&auto=format&fit=crop" 
              alt="Caste Based Discrimination" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Life@Monad • Equal Opportunity
              </span>
              <h1 className="text-4xl md:text-[60px] font-bold text-white leading-[1.05] tracking-tight mb-6">
                Caste Based Discrimination
              </h1>
              <div className="border-l-[4px] border-[#e60000] pl-6 py-1">
                <p className="text-white/95 text-[16px] md:text-[18px] leading-relaxed max-w-[600px]">
                  Monad University is committed to providing an environment free of caste-based discrimination and ensuring equal opportunity for all.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT CONTAINER === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          
          {/* Intro Quote */}
          <div className="bg-orange-50 border-l-4 border-[#f58220] p-6 rounded-r-xl mb-10">
            <p className="text-gray-800 font-medium text-[16px] leading-relaxed italic">
              "One who divides India in the name of Religion, Language, Region, Caste, Color etc. are the real enemy of India Mauryas". The caste system is an old-age system. It is one of the main cause of social inequality in our country. It has been contributed to keeping a large portion of the country's population backward.
            </p>
          </div>

          {/* Text + Image Section */}
          <div className="flex flex-col md:flex-row gap-8 items-center mb-10">
            <div className="w-full md:w-1/2 rounded-2xl overflow-hidden shadow-lg border border-gray-200">
              <img 
                src="/caste-discrimination.jpg" 
                alt="End Caste Discrimination" 
                className="w-full h-auto object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://via.placeholder.com/600x400?text=End+Caste+Discrimination";
                }}
              />
            </div>
            
            <div className="w-full md:w-1/2 space-y-4 text-gray-700 text-[15.5px] leading-relaxed text-justify">
              <p>
                <strong>India has been under the clutches of the evil caste system from the ancient period.</strong> The exclusion of Dalits also leads to extreme poverty, hunger and disease while at the same time they lag behind in reaping the fruits of development e.g. in the areas of education, health and employment opportunities. It also rules out their involvement in decision making and meaningful participation in public and civil life. After Gandhiji's movement and Dr. Ambedkar's revolution, the depressed classes were given equal opportunity, to become literate through general education and enlightenment, by the society.
              </p>
              <p>
                The Protection of Civil Rights Act, 1955, and the SC/ST (Prevention of Atrocities) Act, 1989, prescribe punishments for crimes against Dalits that are much more stringent than corresponding offences under the IPC. Special courts have been established in major states for speedy trial of cases registered exclusively under these Acts.
              </p>
            </div>
          </div>

          {/* Additional Paragraphs */}
          <div className="space-y-6 text-gray-700 text-[16px] leading-relaxed text-justify mb-12">
            <p>
              The first step to prevent castism in an institution is self awareness and self reflection. We must acknowledge our personal biases and seek to understand people with different experiences. In any educational institution it should be in mind of every person that one should protect the dignity of one another.
            </p>
            <p>
              Monad University takes every possible step to eradicate any form of castism in its premises. In case there is a situation where in the premises students feels let down or humiliated due to some callous comment of someone, the person can directly meet higher authority of their respective department. A action as clean necessary will be initiated against the defaulter. The university wants an environment free of caste discrimination.
            </p>
          </div>

          {/* Committee Table Section */}
          <div className="mt-12 pt-10 border-t border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <Users size={28} className="text-[#f58220]" />
              <h2 className="text-2xl font-bold text-[#f58220]">Constitution of the Committee</h2>
            </div>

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
                  {committeeMembers.map((member, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3.5 px-4 font-medium text-gray-500">{member.sNo}</td>
                      <td className="py-3.5 px-4 font-bold text-gray-900">{member.name}</td>
                      <td className="py-3.5 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          member.desig === "Chairman" 
                            ? "bg-blue-100 text-[#0059a3]" 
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

          {/* How to Lodge Complaint Section */}
          <div className="mt-12 pt-10 border-t border-gray-100">
            <div className="bg-[#f8f9fa] rounded-2xl p-8 border border-gray-100">
              <h2 className="text-2xl font-bold text-[#0059a3] mb-4">
                How to Lodge Complaint
              </h2>
              
              <p className="text-gray-700 text-[15.5px] mb-6 flex items-start gap-2">
                <span className="text-[#e60000] ">●</span>
                By Downloading PDF File <strong>"Caste Based Discrimination Complaint Form"</strong>, fill it and mail to,{" "}
                <a href="mailto:pcbd@monad.edu.in" className="text-[#0059a3] font-bold hover:underline">
                  pcbd@monad.edu.in
                </a>
              </p>

            </div>
          </div>

        </div>
      </div>

    </div>
  );
}