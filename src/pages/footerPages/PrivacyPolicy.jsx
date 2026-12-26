import { ShieldCheck, Lock, Eye } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1600&auto=format&fit=crop" 
              alt="Privacy Policy" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Legal & Policies
              </span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-tight mb-6">
                Privacy Policy & Disclaimer
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT (White Box) === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-8">
          
          <div className="flex items-center gap-3 mb-6">
            <ShieldCheck className="text-[#f58220]" size={28} />
            <h2 className="text-2xl font-bold text-[#f58220]">Privacy Policy & Disclaimer</h2>
          </div>

          <div className="space-y-6 text-gray-700 text-[15.5px] leading-relaxed">
            <div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">Privacy Policy</h3>
              <p>
                Monad University is committed to protecting the privacy of its students, staff, and website visitors. This policy outlines how we collect, use, and safeguard your personal information.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">Information We Collect</h3>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Personal details such as name, email, phone number, and address when you register or apply for admission.</li>
                <li>Academic and professional information provided by you.</li>
                <li>Technical data such as IP address, browser type, and usage patterns for website analytics.</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">How We Use Your Information</h3>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>To process admissions, registrations, and academic services.</li>
                <li>To communicate important updates, notices, and announcements.</li>
                <li>To improve our website, services, and user experience.</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">Data Security</h3>
              <p>We implement appropriate technical and organizational measures to protect your personal information from unauthorized access, alteration, or disclosure.</p>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">Disclaimer</h3>
              <p>
                The information provided on this website is for general informational purposes only. While Monad University strives to keep the information accurate and up-to-date, we make no warranties of any kind regarding the completeness, accuracy, or reliability of the content. Any reliance you place on such information is strictly at your own risk.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}