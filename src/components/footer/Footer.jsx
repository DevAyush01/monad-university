import { ArrowRight } from "lucide-react"; // Bas ArrowRight lucide se le rahe hain
import { FaFacebookF, FaTwitter, FaWhatsapp, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa"; // Social Icons
import { Link } from "react-router-dom";

export default function Footer() {
  // Footer Links Data (Aapke screenshot ke hisaab se)
const footerLinks = [
  {
    title: "QUICK LINKS",
    links: [
      { label: "NAD", url: "https://nad.gov.in/", external: true },
      { label: "DigiLockerNAD", url: "https://nad.digitallocker.gov.in/students/", external: true },
      { label: "ERP Login", url: "https://erp.monad.edu.in/login?=%2F", external: true },
      { label: "Student Corner", path: "/student-corner" },
      { label: "E-Contents For Students", path: "/e-contents" },
      { label: "RTI", path: "/rti" },
      { label: "Examination Ordinance", path: "/examination-ordinance" },
      { label: "Format Public Self Disclosure", path: "/public-self-disclosure" },
      { label: "Update Norms and Standards u/s 13 of the UGC ACT", path: "/ugc-norms" },
      { label: "Assignments", path: "/assignments" },
      { label: "Terms and Conditions", path: "/terms-conditions" },
      { label: "Privacy Policy & Disclaimer", path: "/privacy-policy" },
      { label: "Health & Safety", path: "/health-safety" },
      { label: "Examination Result", path: "/examination-result" },
      { label: "Downloads", path: "/downloads" },
      { label: "Alumni", path: "/alumni" },
    ]
  },
  {
    title: "ADMISSION",
    links: [
      { label: "Anti Ragging", path: "/admission/anti-ragging" },
      { label: "FAQs", path: "/admission/faqs" },
      { label: "Payment Procedure", path: "/admission/payment" },
      { label: "Fee Refund Policy", path: "/admission/fee-refund" },
      { label: "Admission Procedure", path: "/admission/procedure" },
      { label: "Online Admission Form", path: "/admission/online-form" },
      { label: "Scholarship", path: "/admission/scholarship" },
      { label: "Lateral Entry", path: "/admission/lateral-entry" },
    ]
  },
  {
    title: "LIFE@MONAD",
    links: [
      { label: "Caste Based Discrimination", path: "/life/caste-discrimination" },
      { label: "Computer Labs", path: "/life/computer-labs" },
      { label: "Careers", path: "/life/careers" },
      { label: "Banking Facilities", path: "/life/banking" },
      { label: "Student Grievance Redressal Cell", path: "/life/sgrc" },
      { label: "Gender Champion Committee", path: "/life/gender-champion" },
      { label: "COVID-19 Cell", path: "/life/covid-19" },
      { label: "Fit India", path: "/life/fit-india" },
      { label: "Sports Activities", path: "/life/sports" },
      { label: "Boys Hostel Warden", path: "/life/hostel-warden" },
      { label: "Cafeteria", path: "/life/cafeteria" },
      { label: "Women Grievance Cell", path: "/life/wgc" },
      { label: "Lecture Rooms", path: "/life/lecture-rooms" },
      { label: "Auditorium", path: "/life/auditorium" },
      { label: "Campus Tour", path: "/life/campus-tour" },
    ]
  },
  {
    title: "PLACEMENTS",
    links: [
      { label: "Our Recruiters", path: "/placements/recruiters" },
      { label: "Contact@ Placement Cell", path: "/placements/contact" },
      { label: "Placement Policy", path: "/placements/policy" },
      { label: "University Toppers", path: "/placements/toppers" },
      { label: "Student Placement", path: "/placements/student" },
      { label: "Placement Overview", path: "/placements/overview" },
    ]
  },
  {
    title: "NEP-2020",
    links: [
      { label: "Activity Club Cell", path: "/nep/activity-club" },
      { label: "IAISD Cell", path: "/nep/iaisd" },
      { label: "ILCA Cell", path: "/nep/ilca" },
      { label: "CDAS & SEDGS", path: "/nep/cdas-sedgs" },
      { label: "IDP Cell", path: "/nep/idp" },
      { label: "MC Cell", path: "/nep/mc" },
      { label: "OE & LMS Cell", path: "/nep/oe-lms" },
      { label: "Teacher's Re-Skilling Cell", path: "/nep/teachers-reskilling" },
      { label: "ISC Cell", path: "/nep/isc" },
      { label: "Equal Opportunities Cell", path: "/nep/equal-opportunities" },
      { label: "SWAYAM", path: "/nep/swayam" },
      { label: "Internal Complaints Committee", path: "/nep/internal-complaints" },
      { label: "Admission Guidelines", path: "/nep/admission-guidelines" },
      { label: "IQAC Cell", path: "/nep/iqac" },
    ]
  },
  {
    title: "MEDIA",
    links: [
      { label: "News", path: "/media/news" },
      { label: "Press Releases", path: "/media/press-releases" },
      { label: "Events", path: "/media/events" },
      { label: "Student Notice", path: "/media/student-notice" },
      { label: "Public Notice", path: "/media/public-notice" },
      { label: "Photo Gallery", path: "/media/photo-gallery" },
      { label: "Video Gallery", path: "/media/video-gallery" },
      { label: "360 Degree", path: "/media/360-degree" },
      { label: "Feedback", path: "/media/feedback" },
    ]
  }
];
  return (
    <footer className="w-full bg-[#111111] text-white">
      
      {/* 1. Top Section (Stay Connected & Buttons) */}
      <div className="max-w-[1500px] mx-auto px-4 md:px-8 pt-16 pb-10 border-b border-white/10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <h2 className="text-[2.5rem] md:text-[2.6rem] font-bold leading-[.8] tracking-tight">
            Stay Connected with <br /> Monad University
          </h2>
          
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-3 bg-[#e60000] text-white pl-6 pr-2 py-2 rounded-full font-bold text-sm hover:bg-red-700 transition group">
              APPLY NOW
              <div className="bg-white text-[#e60000] rounded-full p-2 ml-1 group-hover:translate-x-1 transition-transform">
                <ArrowRight size={16} />
              </div>
            </button>
            <button className="flex items-center gap-3 border border-white/40 text-white pl-6 pr-2 py-2 rounded-full font-bold text-sm hover:bg-white hover:text-black transition group">
              VIEW CAMPUS TOUR
              <div className="bg-white text-black rounded-full p-2 ml-1 group-hover:translate-x-1 transition-transform">
                <ArrowRight size={16} />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Middle Section (Links & Newsletter) */}
      <div className="max-w-[1500px] mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8">
          
          {/* Links Columns */}
          {footerLinks.map((column, index) => (
            <div key={index}>
              <h3 className="text-[#f58220] text-sm font-bold tracking-wider mb-4 uppercase">
                {column.title}
              </h3>
              <ul className="space-y-2.5">
              {column.links.map((link, i) => (
  <li key={i}>
    {link.external ? (
      <a 
        href={link.url} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="text-gray-400 text-[13px] hover:text-white transition-colors leading-snug block"
      >
        {link.label}
      </a>
    ) : (
      <Link 
        to={link.path || "#"} 
        className="text-gray-400 text-[13px] hover:text-white transition-colors leading-snug block"
      >
        {link.label}
      </Link>
    )}
  </li>
))}
              </ul>
            </div>
          ))}

          {/* Newsletter & Socials Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <h3 className="text-[#f58220] text-sm font-bold tracking-wider mb-4 uppercase">
              Subscribe Newsletter
            </h3>
            
            <div className="flex border border-gray-600 rounded mb-6 bg-[#222]">
              <input 
                type="email" 
                placeholder="Enter Your Email ID" 
                className="w-full bg-transparent text-sm text-white px-3 py-2 outline-none"
              />
              <button className="bg-white text-[#111] px-4 flex items-center justify-center hover:bg-gray-200 transition">
                <ArrowRight size={18} />
              </button>
            </div>

            <h3 className="text-[#f58220] text-sm font-bold tracking-wider mb-4 uppercase">
              Follow Us
            </h3>
            {/* Social Icons with Brand Colors */}
            <div className="flex flex-wrap gap-2">
              <Link to="#" className="bg-[#3b5998] text-white p-2 rounded hover:opacity-80 transition"><FaFacebookF size={16} /></Link>
              <Link to="#" className="bg-[#1da1f2] text-white p-2 rounded hover:opacity-80 transition"><FaTwitter size={16} /></Link>
              <Link to="#" className="bg-[#25d366] text-white p-2 rounded hover:opacity-80 transition"><FaWhatsapp size={16} /></Link>
              <Link to="#" className="bg-[#ff0000] text-white p-2 rounded hover:opacity-80 transition"><FaYoutube size={16} /></Link>
              <Link to="#" className="bg-[#e1306c] text-white p-2 rounded hover:opacity-80 transition"><FaInstagram size={16} /></Link>
              <Link to="#" className="bg-[#0077b5] text-white p-2 rounded hover:opacity-80 transition"><FaLinkedinIn size={16} /></Link>
            </div>
          </div>

        </div>
      </div>

      {/* 3. Bottom Section (Address & Copyright) */}
      <div className="relative w-full border-t border-white/10 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1500&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat">
        {/* Dark Overlay for Readability */}
        <div className="absolute inset-0 bg-black/80"></div>
        
        <div className="relative z-10 max-w-[1500px] mx-auto px-4 md:px-8 py-8 flex flex-col items-center justify-center text-center">
          <h2 className="text-2xl font-bold text-white tracking-widest mb-2">MONAD UNIVERSITY</h2>
          <p className="text-[13px] text-gray-300 mb-1">
            N.H. 9, Delhi Hapur Road, Village & Post Kastla, Kasmabad, P.O Pilkhuwa - 245304, Dist. Hapur (U.P.), India.
          </p>
          <p className="text-[13px] text-gray-300 mb-4">
            Email: info@monad.edu.in, admissions@monad.edu.in | Contact: 0122-2327000, +91-8475074951/52/53/54/55 | For Verification Mob: 7055611819
          </p>
          <p className="text-[12px] text-gray-500">
            © {new Date().getFullYear()} Monad University. All Rights Reserved.
          </p>
        </div>
      </div>

    </footer>
  );
}