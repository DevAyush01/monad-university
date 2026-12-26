import { FileText, ShieldAlert } from "lucide-react";

export default function TermsConditions() {
  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1600&auto=format&fit=crop" 
              alt="Terms and Conditions" 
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
                Terms and Conditions
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT (White Box) === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-8">
          
          <div className="flex items-center gap-3 mb-6">
            <FileText className="text-[#f58220]" size={28} />
            <h2 className="text-2xl font-bold text-[#f58220]">Terms and Conditions</h2>
          </div>

          <div className="space-y-6 text-gray-700 text-[15.5px] leading-relaxed">
            <p>
              Welcome to the official website of Monad University. By accessing or using this website, you agree to comply with and be bound by the following terms and conditions. Please read them carefully before using our services.
            </p>

            <div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">1. Acceptance of Terms</h3>
              <p>By using this website, you accept these Terms and Conditions in full. If you disagree with any part of these terms, you must not use our website.</p>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">2. Use of Website</h3>
              <p>The content of this website is for general information and educational purposes only. It is subject to change without notice. Unauthorized use of this website may give rise to a claim for damages and/or be a criminal offence.</p>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">3. Intellectual Property</h3>
              <p>All content, including text, graphics, logos, images, and software, is the property of Monad University and is protected by applicable copyright and intellectual property laws.</p>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">4. Privacy</h3>
              <p>Your use of this website is also governed by our Privacy Policy. Please review our Privacy Policy to understand our practices regarding the collection and use of your personal information.</p>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">5. Limitation of Liability</h3>
              <p>Monad University will not be liable for any loss or damage arising from the use of this website or reliance on any information provided herein.</p>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">6. Changes to Terms</h3>
              <p>We reserve the right to modify these terms at any time. Any changes will be posted on this page. Your continued use of the website after any changes constitutes acceptance of those changes.</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}