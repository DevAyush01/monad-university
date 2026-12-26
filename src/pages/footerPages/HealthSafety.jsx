import { HeartPulse, ShieldCheck, Stethoscope, Ambulance } from "lucide-react";

export default function HealthSafety() {
  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1600&auto=format&fit=crop" 
              alt="Health & Safety" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Student & Staff Welfare
              </span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-tight mb-6">
                Health & Safety
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT (White Box) === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-10">
          
          {/* Intro */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <HeartPulse className="text-[#f58220]" size={28} />
              <h2 className="text-2xl font-bold text-[#f58220]">HEALTH AND SAFETY</h2>
            </div>
            <p className="text-gray-700 text-[16px] leading-relaxed">
              A Primary Health Facility in a university plays a crucial role in safeguarding the physical and mental well-being of students, faculty, and staff. Here's a well-organized overview of its purpose, structure and key functions is given below:
            </p>
          </div>

          {/* 1. Objective */}
          <div>
            <h3 className="text-xl font-bold text-[#0059a3] mb-3">1. Objective:-</h3>
            <p className="text-gray-700 text-[15.5px] leading-relaxed">
              To provide accessible, affordable, and quality basic healthcare services to all members of the university community.
            </p>
          </div>

          {/* 2. Infrastructure & Staffing */}
          <div>
            <h3 className="text-xl font-bold text-[#0059a3] mb-3">2. Infrastructure and Staffing:-</h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              <li><strong>Pharmacist:</strong> For dispensing prescribed medicines from the in-house pharmacy.</li>
              <li><strong>Support Staff:</strong> Including health assistants and clerical personnel.</li>
              <li><strong>Ambulance Service:</strong> For emergency transport to nearby hospitals.</li>
            </ul>
          </div>

          {/* 3. Services Offered */}
          <div>
            <h3 className="text-xl font-bold text-[#0059a3] mb-4">3. Services Offered:-</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="font-bold text-gray-900 text-lg mb-2">(a) General Medical Services</h4>
                <ul className="list-disc pl-6 space-y-1.5 text-gray-700 text-[15.5px]">
                  <li>Diagnosis and treatment of common illnesses and minor injuries.</li>
                  <li>Basic lab testing (e.g., blood pressure, sugar tests, etc.).</li>
                  <li>Dispensing of basic medicines.</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 text-lg mb-2">(b) Preventive Healthcare</h4>
                <ul className="list-disc pl-6 space-y-1.5 text-gray-700 text-[15.5px]">
                  <li>Routine health check-ups</li>
                  <li>Health awareness campaigns (e.g., hygiene, nutrition, mental health).</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 text-lg mb-2">(c) Emergency First Aid</h4>
                <ul className="list-disc pl-6 space-y-1.5 text-gray-700 text-[15.5px]">
                  <li>Immediate care for injuries, fainting, asthma, allergic reactions, etc.</li>
                  <li>Stabilization before referral to higher-level hospitals..</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 text-lg mb-2">(d) Mental Health Support</h4>
                <ul className="list-disc pl-6 space-y-1.5 text-gray-700 text-[15.5px]">
                  <li>Basic counseling services.</li>
                  <li>Referrals to professional psychological care when needed.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 4. Accessibility */}
          <div>
            <h3 className="text-xl font-bold text-[#0059a3] mb-3">4. Accessibility:-</h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
              <li>Located centrally within the campus.</li>
              <li>Open during university working hours with emergency access provision.</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}