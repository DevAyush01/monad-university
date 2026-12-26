import { Building2, Briefcase } from "lucide-react";

export default function OurRecruiters() {
  const recruiters = [
    "M/S Furnish, Noida",
    "M/s Malhotra Rubbers Ltd",
    "AyurJivin Nirog, Hapur",
    "Bio-con Noida",
    "Next Education Target Pvt. Ltd., Noida",
    "Shree Ram Finance Hapur",
    "Fortis, Noida",
    "Ajnara Ghaziabad",
    "Munjal Group Gurgaon",
    "Maruti Gurgaon",
    "BHEL, Haridwar",
    "BHEL, Sahibabad",
    "Dabur, Sahibabad",
    "Bhushan Steel, Sahibabad",
    "Gaurs Homes, Ghaziabad",
    "PWD, Hapur",
    "DLW, Varanasi",
    "SAIL, Ranchi",
    "Tata, Jamesdpur",
    "Narora Power Plant",
    "Life Vision , Noida",
    "IOCI, Panipat",
    "Northern Region Farm Machy. Training & Testing Institute Hissar",
    "Centre For Training & Social research",
    "Power Station, Mathura",
    "Info systems Pvt Ltd , Noida",
    "Mother Dairy, Delhi",
    "Century, Hapur",
    "HCL, Noida",
    "Coca-Cola , Mussurie –Dasna",
    "Shri Ram Piston Sahibabad",
    "Shimbholi Sugar Mill ,Shimbholi",
    "Balrampur Chini Mills Ltd.",
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop" 
              alt="Our Recruiters" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Training & Placement Cell
              </span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-tight mb-6">
                Our Recruiters
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT (White Box) === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-8">
          
          <div className="flex items-center gap-3 mb-2">
            <Building2 className="text-[#f58220]" size={28} />
            <h2 className="text-2xl font-bold text-[#f58220]">
              List of Recruiters (Campus & off Campus) & Training / Apprentice Offering Organization List
            </h2>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
            <table className="w-full text-left border-collapse bg-white">
              <thead>
                <tr className="bg-[#0059a3] text-white text-sm uppercase tracking-wider">
                  <th className="py-3.5 px-4 font-semibold w-20">Sr. No.</th>
                  <th className="py-3.5 px-4 font-semibold">Recruiters & Training/Apprentice offering</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-[15px] text-gray-700">
                {recruiters.map((recruiter, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium text-gray-500">{idx + 1}.</td>
                    <td className="py-3 px-4 font-semibold text-gray-900">{recruiter}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
}