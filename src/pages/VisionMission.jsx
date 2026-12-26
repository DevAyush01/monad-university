import { useState } from "react";
import { ChevronDown, PhoneCall, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
function AccordionCard({ id, title, children, isOpen, onToggle }) {
  return (
    // onClick={onToggle} ko pure card par lagaya hai, aur cursor-pointer diya hai
    <div 
      onClick={onToggle}
      className="relative rounded-2xl overflow-hidden shadow-md min-h-[180px] flex flex-col justify-center cursor-pointer group"
    >
      
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src={
            id === "vision"
              ? "/vision.jpg"
              : id === "mission"
              ? "/mission.jpg"
              : "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1200&auto=format&fit=crop"
          }
          alt={title}
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/55"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 p-8 md:p-10 text-white w-full">
        <div className="w-full flex items-center justify-between text-left select-none">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            {title}
          </h2>
          <div
            className={`text-white/80 transition-transform duration-500 ease-in-out ${
              isOpen ? "rotate-180" : "rotate-0"
            }`}
          >
            <ChevronDown size={26} />
          </div>
        </div>

        {/* Smooth Accordion Animation */}
        <div
          className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${
            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden min-h-0">
            <div className="pt-6 mt-6 border-t border-white/20">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function VisionMission() {
  const [openSection, setOpenSection] = useState("vision");

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };
  const aboutLinks = [
    { label: "Ombudsperson", path: "/about/ombudsperson" },
    { label: "Act", path: "/about/act" },
    { label: "Controller of examination", path: "/about/coe" },
    { label: "Pro-chancellor's message", path: "/about/pro-chancellor" },
    { label: "Vice-chancellor's message", path: "/about/vice-chancellor" },
    { label: "Academic council", path: "/about/academic-council" },
    { label: "Government recognition", path: "/about/recognition" },
    { label: "Registrar's message", path: "/about/registrar" },
    { label: "Vision and mission", path: "/about/vision-mission" },
   
  ];

  const relatedLinks = [
    { label: "Our Institutes & Departments", path: "/academics" },
    { label: "Admissions", path: "/admission" },
    { label: "Monad Edge", path: "/about/edge" },
    { label: "Hostel Facility", path: "/facilities/hostel" },
    { label: "How to Reach Us?", path: "/contact" },
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[50vh] md:h-[65vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1600&auto=format&fit=crop" 
              alt="Monad University" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/65"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[700px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Monad University
              </span>
              <h1 className="text-4xl md:text-[65px] font-bold text-white leading-[1.05] tracking-tight mb-6">
                Vision and Mission
              </h1>
              <div className="border-l-[4px] border-[#e60000] pl-6 py-1 mb-8">
                <p className="text-white/95 text-[16px] md:text-[19px] leading-relaxed max-w-[580px]">
                  Committed to delivering education that meets global standards, advancing research and driving innovation while nurturing responsible leaders who create meaningful impact in society.
                </p>
              </div>
              <button className="flex items-center gap-2 bg-[#e60000] text-white pl-6 pr-2 py-2.5 rounded-full font-bold text-[15px] hover:bg-red-700 transition shadow-lg group">
                KNOW MORE
                <div className="bg-white text-[#e60000] rounded-full p-2 ml-2 group-hover:translate-x-1 transition-transform">
                  <ArrowRight size={18} />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. BOTTOM SECTION === */}
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          
          {/* LEFT SIDEBAR */}
          <div className="w-full lg:w-[22%] bg-white rounded-2xl p-6 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-100 shrink-0">
            <h3 className="text-[19px] font-bold text-gray-900 mb-3">About Us</h3>
            <ul className="space-y-0.5 mb-5">
              {aboutLinks.map((link, idx) => {
                const isActive = link.label === "Vision and Mission";
                return (
                  <li key={idx}>
                    <Link
                      to={link.path}
                      className={`block px-3 py-1.5 rounded-lg text-[13.5px] font-medium transition-colors ${
                        isActive
                          ? "bg-gray-100 text-gray-900 font-semibold"
                          : "text-gray-600 hover:bg-gray-50 hover:text-[#0059a3]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <h3 className="text-[19px] font-bold text-gray-900 mb-3 pt-4 border-t border-gray-100">Related Links</h3>
            <ul className="space-y-0.5 mb-5">
              {relatedLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.path}
                    className="block px-3 py-1.5 rounded-lg text-[13.5px] font-medium text-gray-600 hover:bg-gray-50 hover:text-[#0059a3] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-gray-100">
              <h4 className="text-[14px] font-bold text-gray-900 mb-2.5">For More Enquiries</h4>
              <a 
                href="tel:01222327000"
                className="flex items-center justify-between bg-[#e60000] text-white px-4 py-2.5 rounded-xl font-bold text-[13.5px] hover:bg-red-700 transition shadow-md group"
              >
                <span>0122-2327000</span>
                <div className="bg-white text-[#e60000] rounded-full p-1.5 group-hover:translate-x-1 transition-transform">
                  <PhoneCall size={14} />
                </div>
              </a>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="w-full lg:w-[78%] flex flex-col gap-6">
            
            <AccordionCard 
              id="vision" 
              title="Vision" 
              isOpen={openSection === "vision"} 
              onToggle={() => toggleSection("vision")}
            >
              <p className="text-white/95 text-[16px] md:text-[17px] leading-relaxed max-w-4xl">
                The Monad University is dedicated to developing student to become highly competent, socially responsible and having faith in ethical values. It is developing as a Centre of Excellence for the teaching, quality research and extension services to produce the knowledgeable human resources and act as a knowledge power-house capable of contributing to the national development and welfare of the society.
              </p>
            </AccordionCard>

            <AccordionCard 
              id="mission" 
              title="Mission" 
              isOpen={openSection === "mission"} 
              onToggle={() => toggleSection("mission")}
            >
              <p className="text-white/95 text-[16px] md:text-[17px] leading-relaxed max-w-4xl mb-5">
                The Monad University aspires to be a globally recognized Centre of excellence in the field of technical education, humanities and research. It strives to achieve this by introducing innovative job oriented courses, employing competent and motivated faculty, developing state-of-the-art infrastructure, striking purposeful linkages with industry and professional bodies, and promoting quality of work life on campus.
              </p>
              <p className="text-white/95 text-[16px] md:text-[17px] leading-relaxed max-w-4xl">
                The University focuses on the student community to imbue in them with passion for knowledge and creativity and to promote sustainable growth in academic resources, student placements, holistic human development with a strong conviction for professional ethical, social and environmental issues.
              </p>
            </AccordionCard>

            <AccordionCard 
              id="quality" 
              title="Quality Policy" 
              isOpen={openSection === "quality"} 
              onToggle={() => toggleSection("quality")}
            >
              <p className="text-white/95 text-[16px] md:text-[17px] leading-relaxed max-w-4xl">
                Monad University is committed to providing quality education and maintaining high standards in teaching, research, and administration. We strive for continuous improvement and excellence in all our academic and operational processes to ensure the holistic development of our students and contribute positively to society.
              </p>
            </AccordionCard>

          </div>

        </div>
      </div>

    </div>
  );
}