import { Building2, GraduationCap, User, Hash } from "lucide-react";

export default function StudentPlacement() {
  const placedStudents = [
    { name: "Praveen Kumar", father: "MukhLal Ram", enroll: "121120171489", course: "Diploma (EE)", year: "2014", company: "Northern Coalfields Limited", photo: "/studentPlacement/praveenkumar.jpg" },
    { name: "Mehaboob Ali", father: "Sharafat Ali", enroll: "1401041", course: "B.Tech (Civil)", year: "2018", company: "Border Roads Organization/GREF", photo: "/studentPlacement/mehaboobali.jpg" },
    { name: "Ankur Bansal", father: "Sudhir Bansal", enroll: "1701377", course: "MBA", year: "2021", company: "MAX BUPA HEALTH INSURANCE", photo: "/studentPlacement/ankur_bansal.png" },
    { name: "Himanshu Delwal", father: "Sanserpal", enroll: "1701378", course: "MBA", year: "2021", company: "RELIGARE CO. LTD.", photo: "/studentPlacement/himanshudelwal.jpg" },
    { name: "Gopal Sharma", father: "Devesh Kumar Sharma", enroll: "1900687", course: "MBA", year: "2021", company: "TECH MAHINDRA", photo: "/studentPlacement/gopalsharma.jpg" },
    { name: "Shweta Mishra", father: "Vishnu Narayan Mishra", enroll: "1701202", course: "MBA", year: "2021", company: "COLOR PALETTE PVT. LTD.", photo: "/studentPlacement/shwetasharma.jpg" },
    { name: "Deepti Singh", father: "Praveen Singh", enroll: "1900079", course: "MBA", year: "2021", company: "HDFC BANK", photo: "/studentPlacement/deeptisingh.jpg" },
    { name: "Sanjay Mehta", father: "Ram Ji Lal Mehta", enroll: "1902076", course: "MBA", year: "2021", company: "COLOR PALETTE PVT. LTD.", photo: "/studentPlacement/sanjaymehta.jpg" },
    { name: "Arun Kumar Raghav", father: "Rajesh Kumar Raghav", enroll: "1800058", course: "B.TECH (ME)", year: "2021", company: "MOTHERSON SUMI SYSTEM PVT. LTD.", photo: "/studentPlacement/arunkumar.jpg" },
    { name: "Naresh Kumar", father: "Puran Mal", enroll: "1800981", course: "M.Sc. Chemistry", year: "2020", company: "ADVANCE RESEARCH AND ANALYTICAL SERVICE PVT. LTD.", photo: "/studentPlacement/nareshkumar.jpg" },
    { name: "Sandeep Kumar", father: "Dheer Singh", enroll: "1801990", course: "M.Sc. Chemistry", year: "2020", company: "YACCA PHARMA PVT. LTD.", photo: "/studentPlacement/sandeepkumar.jpg" },
    { name: "Rovin", father: "Jagnesh Singh", enroll: "1800483", course: "Diploma (EE)", year: "2020", company: "JOIN PACK MACHINES PVT. LTD.", photo: "/studentPlacement/rovin.jpg" },
    { name: "Sanjit Kumar Singh", father: "Rajkishor Singh", enroll: "1701603", course: "Diploma (EE)", year: "2020", company: "L&T INDIA", photo: "/studentPlacement/sanjitkumar.jpg" },
    { name: "Saurav Kumar", father: "Dilip Kumar Ray", enroll: "1600912", course: "B.TECH. (EE)", year: "2020", company: "UNITED PHOSPHORUS LIMITED", photo: "/studentPlacement/sauaravkumar.jpg" },
    { name: "Nishant Tyagi", father: "Ashok Tyagi", enroll: "1600140", course: "B.PHARMA", year: "2020", company: "AKUMS DRUGS & PHARMACEUTICALS LTD.", photo: "/studentPlacement/nishanttyagi.jpg" },
    { name: "Shubham Saini", father: "Mukesh Saini", enroll: "1600315", course: "B.PHARMA", year: "2020", company: "AKUMS DRUGS & PHARMACEUTICALS LTD.", photo: "/studentPlacement/shubhamsaini.jpg" },
    { name: "Sushant Tyagi", father: "Suresh Tyagi", enroll: "1600164", course: "B.PHARMA", year: "2020", company: "AKUMS DRUGS & PHARMACEUTICALS LTD.", photo: "/studentPlacement/sushanttyagi.jpg" },
    { name: "Rohit Mishra", father: "Rakesh Kumar", enroll: "1701686", course: "B.TECH (ME)", year: "2020", company: "MITA INDIA PVT. LTD.", photo: "/studentPlacement/rohitkumar.jpg" },
    { name: "Kundan Jha", father: "Dhaneshwar Jha", enroll: "1601141", course: "B.TECH (ME)", year: "2019", company: "GLUEHAND INDIA PVT. LTD.", photo: "/studentPlacement/kundanjha.jpg" },
    { name: "Navneet Sharma", father: "Lalit Sharma", enroll: "1702231", course: "Diploma (ME)", year: "2020", company: "PAHARPUR 3P PVT. LTD.", photo: "/studentPlacement/navneetsharma.jpg" },
    { name: "Anju Bhati", father: "Mr Gajraj Singh Bhati", enroll: "1702645", course: "MBA", year: "2019", company: "HCL Technologies", photo: "/studentPlacement/anju-bhati.jpg" },
    { name: "Sanaul Mustafa", father: "Mohd. Mustafa", enroll: "1701202", course: "M.Sc (CS)", year: "2019", company: "ATMS", photo: "/studentPlacement/sanaulmustafa.jpg" },
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop" 
              alt="Student Placement" 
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
                Student Placement
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT (No outer shadow, cards have their own shadow) === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-transparent">
          
          {/* Card Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {placedStudents.map((student, idx) => (
              <div 
                key={idx} 
                // Card height reduced (p-5, mb-4, mb-4), strong shadow on each card
                className="bg-white rounded-2xl p-5 shadow-[0_8px_30px_rgba(0,0,0,0.1)] border border-gray-100 flex flex-col justify-between hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.15)] transition-all duration-300"
              >
                
                {/* Top: Name + Photo */}
                <div className="flex justify-between items-start gap-4 mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 leading-tight">{student.name}</h3>
                    <p className="text-xs text-gray-500 mt-1">- Placed in {student.company}</p>
                  </div>
                  <div className="w-20 h-20 rounded-full overflow-hidden border-[3px] border-[#f58220]/40 shadow-sm shrink-0">
                    <img 
                      src={student.photo} 
                      alt={student.name} 
                      className="w-full h-full object-cover object-top"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=0059a3&color=fff&size=100`;
                      }}
                    />
                  </div>
                </div>

                {/* Middle Details */}
                <div className="space-y-1.5 text-[13.5px] text-gray-600 mb-4 flex-1">
                  <p className="flex items-center gap-2">
                    <User size={14} className="text-[#0059a3] shrink-0" />
                    <span className="font-medium">Father's Name:</span> {student.father}
                  </p>
                  <p className="flex items-center gap-2">
                    <GraduationCap size={14} className="text-[#0059a3] shrink-0" />
                    <span className="font-medium">Course:</span> {student.course} ({student.year})
                  </p>
                  <p className="flex items-center gap-2">
                    <Hash size={14} className="text-[#0059a3] shrink-0" />
                    <span className="font-medium">Enroll No:</span> {student.enroll}
                  </p>
                </div>

                {/* Bottom: Company */}
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[12.5px] font-bold text-gray-800">
                    <Building2 size={16} className="text-[#f58220] shrink-0" />
                    {student.company}
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}