import { useState } from "react";
import { ChevronRight, Globe, BookOpen, GraduationCap, AlertCircle, HelpCircle, MessageSquare, ArrowRight } from "lucide-react";

export default function InternationalAdmissions() {
  const [activeTab, setActiveTab] = useState("about");

  const tabs = [
    { id: "about", label: "About International Student Cell (ISC)", icon: <Globe size={18} /> },
    { id: "english", label: "English Proficiency Foundation Program: A Pathway to Success", icon: <BookOpen size={18} /> },
    { id: "courses", label: "Courses and Fee", icon: <GraduationCap size={18} /> },
    { id: "grievances", label: "International Students' Grievances Department", icon: <AlertCircle size={18} /> },
    { id: "faq", label: "Frequently Ask Questions", icon: <HelpCircle size={18} /> },
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[45vh] md:h-[55vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1600&auto=format&fit=crop" 
              alt="International Admissions" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Global Education at Monad
              </span>
              <h1 className="text-4xl md:text-[60px] font-bold text-white leading-[1.05] tracking-tight mb-6">
                International Admissions
              </h1>
              <div className="border-l-[4px] border-[#e60000] pl-6 py-1">
                <p className="text-white/95 text-[16px] md:text-[18px] leading-relaxed max-w-[600px]">
                  Monad University aims to swiftly establish itself as a hub of international academic excellence, offering students a top-tier, globally-focused educational experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT: LEFT TABS + RIGHT CONTENT === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* LEFT SIDEBAR TABS (Arrow/Button Style) */}
          <div className="w-full lg:w-[30%] flex flex-col gap-2 shrink-0">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full text-left p-5 rounded-2xl font-bold text-[15px] transition-all duration-300 flex items-center justify-between gap-3 border-l-4 ${
                    isActive
                      ? "bg-[#0059a3] text-white border-[#f58220] shadow-lg translate-x-1"
                      : "bg-white text-gray-700 border-transparent hover:bg-gray-50 hover:border-[#0059a3]/30 shadow-sm"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={isActive ? "text-[#f58220]" : "text-[#0059a3]"}>{tab.icon}</span>
                    <span>{tab.label}</span>
                  </div>
                  <ChevronRight size={18} className={isActive ? "text-white" : "text-gray-400"} />
                </button>
              );
            })}
          </div>

          {/* RIGHT CONTENT AREA */}
          <div className="w-full lg:w-[70%] bg-white rounded-[2rem] p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 min-h-[500px]">
            
            {/* --- TAB 1: ABOUT ISC --- */}
            {activeTab === "about" && (
              <div className="animate-fadeIn">
                <h2 className="text-3xl font-bold text-[#0059a3] mb-6 pb-4 border-b border-gray-100">
                  About International Student Cell (ISC)
                </h2>
                <div className="space-y-6 text-gray-700 text-[16px] leading-relaxed">
                  <p>
                    Monad University aims to swiftly establish itself as a hub of international academic excellence, offering students a top-tier, globally-focused educational experience. To support this goal, the university has established an office for the International Student Cell.
                  </p>
                  <p>
                    The International Student Cell is dedicated to making Monad University a "home away from home" for international students and visiting faculty. By addressing their unique needs, the ISC ensures they feel welcomed and supported during their time at MU and in India. This office facilitates communication between the international students' community and teaching faculty within the various Schools and Departments at MU. It also serves as a central resource for information and support for all international students and visitors.
                  </p>
                </div>

                {/* Director's Message */}
                <div className="mt-12 pt-8 border-t border-gray-100">
                  <h3 className="text-2xl font-bold text-[#f58220] mb-6">
                    Message from the Director of International Student Cell (ISC)
                  </h3>

                  <div className="flex flex-col md:flex-row gap-8">
                    {/* Photo & Name */}
                    <div className="w-full md:w-[30%] shrink-0">
                      <div className="rounded-2xl overflow-hidden shadow-md mb-4 border border-gray-200">
                        <img 
                          src="/international_admission.jpg" 
                          alt="Prof (Dr.) Riyaz Muhmmad" 
                          className="w-full h-[220px] object-cover object-top"
                        />
                      </div>
                      <h4 className="text-xl font-bold text-gray-900 leading-tight">
                        Prof (Dr.) Riyaz Muhmmad
                      </h4>
                      <p className="text-sm text-gray-500 font-medium mt-1">
                        Director of International Student Cell (ISC)
                      </p>
                    </div>

                    {/* Message Text */}
                    <div className="w-full md:w-[70%] space-y-4 text-gray-700 text-[15px] leading-relaxed text-justify">
                      <p>
                        Welcome to Monad University! We are excited to have you join our diverse and inclusive community. At Monad University, students from all over the world come together to create a vibrant mix of cultures, ideas, and perspectives. We believe this diversity will make your educational experience richer and more rewarding.
                      </p>
                      <p>
                        Studying in a new country is both thrilling and challenging. We are here to make sure your time at MU is enriching, fulfilling, and memorable. Our support services include pre-arrival information, orientation programs, academic advisors, and cultural activities—all designed to help you feel at home.
                      </p>
                      <p>
                        As you settle in, we encourage you to explore the local community and region. Enjoy the rich history, culture, and natural beauty around you. This is a great opportunity to expand your horizons and gain a global perspective.
                      </p>
                      <p>
                        Remember, you are not alone. Our international student services team, faculty, and fellow students are here to support and guide you. We are committed to fostering an environment of mutual respect, cultural understanding, and personal growth.
                      </p>
                      <p>
                        We are honored to have you with us and look forward to seeing the amazing contributions you will make. Your presence enriches our university, and we are confident your time here will be transformative. We wish you a memorable and successful academic journey!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* --- TAB 2: ENGLISH PROFICIENCY --- */}
            {activeTab === "english" && (
              <div className="animate-fadeIn">
                <h2 className="text-3xl font-bold text-[#0059a3] mb-6 pb-4 border-b border-gray-100">
                  English Proficiency Foundation Program: A Pathway to Success
                </h2>
                <div className="space-y-6 text-gray-700 text-[16px] leading-relaxed">
                  <p>
                    The English Proficiency Foundation Program at Monad University is designed to help international students strengthen their English language skills before beginning their academic journey.
                  </p>
                  <p>
                    Our comprehensive curriculum focuses on reading, writing, listening, and speaking skills, along with academic vocabulary and presentation techniques.
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-gray-600">
                    <li>Interactive classroom sessions with experienced faculty</li>
                    <li>Small batch sizes for personalized attention</li>
                    <li>Language lab sessions for pronunciation and listening practice</li>
                    <li>Cultural immersion activities</li>
                  </ul>
                </div>
              </div>
            )}

            {/* --- TAB 3: COURSES & FEE --- */}
            {activeTab === "courses" && (
              <div className="animate-fadeIn">
                <h2 className="text-3xl font-bold text-[#0059a3] mb-6 pb-4 border-b border-gray-100">
                  Courses and Fee Structure
                </h2>
                <p className="text-gray-700 text-[16px] leading-relaxed mb-6">
                  Monad University offers a wide range of undergraduate, postgraduate, and doctoral programs for international students across various disciplines.
                </p>
                <div className="bg-[#f8f9fa] p-6 rounded-xl border border-gray-200">
                  <p className="text-gray-600 text-[15px] mb-4">
                    For detailed course-wise fee structure and eligibility criteria, please contact the International Student Cell:
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a href="mailto:info@monad.edu.in" className="inline-flex items-center gap-2 bg-[#0059a3] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-blue-800 transition">
                      Email Us <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* --- TAB 4: GRIEVANCES --- */}
            {activeTab === "grievances" && (
              <div className="animate-fadeIn">
                <h2 className="text-3xl font-bold text-[#0059a3] mb-6 pb-4 border-b border-gray-100">
                  International Students' Grievances Department
                </h2>
                <div className="space-y-6 text-gray-700 text-[16px] leading-relaxed">
                  <p>
                    The International Students' Grievances Department is committed to ensuring a safe, supportive, and inclusive environment for all international students at Monad University.
                  </p>
                  <p>
                    If you have any concerns or face any issues during your stay or studies, please reach out to us. All complaints will be handled with confidentiality and resolved promptly.
                  </p>
                  <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                    <h3 className="font-bold text-[#e60000] mb-2">Need Help?</h3>
                    <p className="text-gray-700 text-[15px]">Email: <a href="mailto:grievance@monad.edu.in" className="text-[#0059a3] font-semibold">grievance@monad.edu.in</a></p>
                  </div>
                </div>
              </div>
            )}

            {/* --- TAB 5: FAQs --- */}
            {activeTab === "faq" && (
              <div className="animate-fadeIn">
                <h2 className="text-3xl font-bold text-[#0059a3] mb-6 pb-4 border-b border-gray-100">
                  Frequently Asked Questions (FAQs)
                </h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-2">Q: How do I apply for admission as an international student?</h3>
                    <p className="text-gray-600 text-[15px]">A: You can apply online through our International Admissions portal or contact the ISC office directly for guidance.</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-2">Q: Do you provide accommodation for international students?</h3>
                    <p className="text-gray-600 text-[15px]">A: Yes, we provide well-furnished hostel facilities on campus with international-standard amenities.</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-2">Q: What support services are available for international students?</h3>
                    <p className="text-gray-600 text-[15px]">A: We offer airport pickup, orientation programs, academic advising, and ongoing support through the ISC.</p>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>
      </div>

    </div>
  );
}