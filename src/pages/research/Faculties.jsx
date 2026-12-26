import { BookOpen, Briefcase } from "lucide-react";

export default function Faculties() {
  const faculties = [
    { name: "Dr. Partap Singh", dept: "Department of Agriculture", desig: "Prof. & Head, SOP", qual: "Ph.D (Agriculture)", photo: "/faculties/drpratap.png" },
    { name: "Dr. Amit Rathor", dept: "Department of Biotechnology", desig: "Assistant Professor", qual: "Ph.D (Biotech.)", photo: "/faculties/dr-amit-rathor.jpg" },
    { name: "Dr. Sourobhi Datta", dept: "Department of Chemistry", desig: "Dean, SOP", qual: "Ph.D (Chemistry)", photo: "/faculties/dr-sourbhi-datta.jpg" },
    { name: "Dr. Richa Yadav", dept: "Department of Chemistry", desig: "Professor", qual: "Ph.D (Chemistry)", photo: "/faculties/richa-yadav.png" },
    { name: "Dr. Amit Singhal", dept: "Department of Computer Science & Applications", desig: "Professor", qual: "Ph.D (Computer Application)", photo: "/faculties/dr-amit-singhal.jpeg" },
    { name: "Dr. Maheep Kumar Mishra", dept: "Department of Education", desig: "Principal", qual: "Ph.D Education", photo: "/faculties/dr-maheep-kumar-mishra.jpg" },
    { name: "Dr. Deepika Chauhan", dept: "Department of Education", desig: "Assistant Professor", qual: "Ph.D (Education), M.Phil", photo: "/faculties/deepika-chauhan.jpg" },
    { name: "Dr. Sumit Kumar", dept: "Department of Education", desig: "Assistant Professor", qual: "Ph.D (Education), M.Phil", photo: "/faculties/sumit-kumar.jpeg" },
    { name: "Dr. Pawan Kumar Sharma", dept: "Department of Education", desig: "Assistant Professor", qual: "Ph.D (Education)", photo: "/faculties/dr-pawan-sharma.jpeg" },
    { name: "Dr. Kavita Rani", dept: "Department of English", desig: "Associate Professor", qual: "Ph.D (English)", photo: "/faculties/dr-kavita-rani.jpeg" },
    { name: "Dr. Neha Sharma", dept: "Department of English", desig: "Assistant Professor", qual: "Ph.D (English)", photo: "/faculties/neha-sharma.jpg" },
    { name: "Mr. Ravinder Kumar", dept: "Department of Fashion Design", desig: "Assistant Professor", qual: "MBA (Fashion Design)", photo: "/faculties/ravindra-upadhyay.jpeg" },
    { name: "Dr. Susheel Kumar", dept: "Department of Geography", desig: "Assistant Professor", qual: "Ph.D (Geography)", photo: "/faculties/sushel-kumar.jpg" },
    { name: "Dr. Aman Ahmad", dept: "Department of Hindi", desig: "Assistant Professor", qual: "Ph.D (Hindi)", photo: "/faculties/aman-ahmad.jpg" },
    { name: "Dr. Mukesh Kumar", dept: "Department of History", desig: "Assistant Professor", qual: "Ph.D (History)", photo: "/faculties/mukesh-kumar.jpeg" },
    { name: "Dr. Ritu Chikkara", dept: "Department of Home Science", desig: "Professor", qual: "Ph.D (Home Science)", photo: "/faculties/dr-ritu-chikkara.jpg" },
    { name: "Dr. Ganesh Shankar", dept: "Department of Journalism & Mass Communication", desig: "Assistant Professor", qual: "Ph.D (JMC)", photo: "/faculties/dr-ganesh-shankar.jpeg" },
    { name: "Dr. Amit Choudhary", dept: "Department of Law", desig: "Dean", qual: "LLB, LLM, Ph.D (Law)", photo: "/faculties/amit-choudhary.jpg" },
    { name: "Dr. Pravin Kumar Chauhan", dept: "Department of Law", desig: "Associate Professor", qual: "Ph.D (Law)", photo: "/faculties/praven-kummar.jpg" },
    { name: "Dr. Avinash Sharma", dept: "Department of Life Science", desig: "Assistant Professor", qual: "Ph.D. (Botany)", photo: "/faculties/dr-avinash-sharma.jpg" },
    { name: "Dr. Kapil Kumar", dept: "Department of Life Science", desig: "Associate Professor", qual: "Ph.D (Zoology)", photo: "/faculties/dr-kapil-kumar.jpeg" },
    { name: "Dr. Deepanshu Agarwal", dept: "Department of Management & Business Studies", desig: "Professor", qual: "Ph.D (Management)", photo: "/faculties/dr-deepanshu.jpg" },
    { name: "Prof.(Dr.) Riyaz Muhmmad", dept: "Department of Management & Business Studies", desig: "Dean & Professor", qual: "Ph.D (Financial Services)", photo: "/faculties/dr-riyaz.jpg" },
    { name: "Dr. R.B. Singh", dept: "Department of Mathematics", desig: "Prof. & HOD, (Mathematics)", qual: "Ph.D (Mathematics)", photo: "/faculties/r.b-singh.jpg" },
    { name: "Dr. Arvind Tiwari", dept: "Department of Mechanical Engineering", desig: "Assistant Professor", qual: "Ph.D (Mech.)", photo: "/faculties/arvind-tiwari.jpg" },
    { name: "Dr. Sushil Mishra", dept: "Department of Pharmacy", desig: "Principal, (MCOP)", qual: "M.Pharma (Pharmaceutics)", photo: "/faculties/dr-sushil-mishra.jpg" },
    { name: "Dr. Soma Das", dept: "Department of Philosophy", desig: "Dean", qual: "Ph.D (Philosophy)", photo: "/faculties/dr--soma.jpg" },
    { name: "Dr. Pardeep Kumar", dept: "Department of Physical Education", desig: "Assistant Professor", qual: "Ph.D. , M.P.Ed.", photo: "/faculties/dr-pardeep-kumar.jpg" },
    { name: "Dr. Vinita sharma", dept: "Department of Sanskrit", desig: "Assistant Professor", qual: "Ph.D (Sanskrit)", photo: "/faculties/vinita-sharma.jpg" },
    { name: "Prof. (Dr.) Umesh Kumar Dixit", dept: "Department of Sociology", desig: "Professor", qual: "Ph.D (Sociology)", photo: "/faculties/umesh-dixit.jpeg" },
    { name: "Dr. Sunil Kumar Sriwas", dept: "Department of Yoga and Naturopathy", desig: "Associate Professor", qual: "Ph.D, M.A. (Yoga)", photo: "/faculties/dr-sunil-kumar-sriwas.jpg" },
    { name: "Dr. Garima", dept: "IOP", desig: "Principal", qual: "Ph.D in Pharmaceutics", photo: "/faculties/dr-garima.jpg" },
    { name: "Dr. Amit Singh", dept: "Pharmacy", desig: "Dean / Principal, (SOP)", qual: "Ph.D (Pharmacy)", photo: "/faculties/dr-amit_singh.png" },
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1600&auto=format&fit=crop" 
              alt="Faculties" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Our Team
              </span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-tight mb-6">
                Faculties
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT (Direct Grid on Grey BG, No Outer White Box) === */}
      <div className="max-w-[1300px] mx-auto px-6">
        
        {/* Heading */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[#f58220]">Our Faculties</h2>
        </div>

        {/* Faculties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {faculties.map((f, idx) => (
            <div 
              key={idx}
              className="flex items-start gap-5 p-5 rounded-2xl bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300"
            >
              
              {/* Photo */}
              <div className="w-24 h-24 rounded-full overflow-hidden border-[3px] border-[#0059a3]/30 shrink-0 bg-gray-100">
                <img 
                  src={f.photo} 
                  alt={f.name} 
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(f.name)}&background=0059a3&color=fff&size=100`;
                  }}
                />
              </div>

              {/* Details */}
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 leading-tight">{f.name}</h3>
                <p className="text-[14px] text-[#0059a3] font-medium mt-0.5 flex items-center gap-1">
                  <BookOpen size={14} /> {f.dept}
                </p>
                <p className="text-[13.5px] text-gray-600 mt-1 flex items-center gap-1">
                  <Briefcase size={14} className="text-[#f58220]" /> {f.desig}
                </p>
                <p className="text-[13px] text-gray-500 mt-1">{f.qual}</p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}