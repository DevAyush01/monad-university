import { FileText, CreditCard, Banknote, Building2, CheckCircle2, ArrowRight, Download, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

export default function AdmissionProcedure() {
  const bankDetails = [
    { label: "Account Name", value: "Monad University" },
    { label: "Account Number", value: "331101000002014" },
    { label: "Bank Name", value: "INDIAN OVERSEAS BANK" },
    { label: "IFSC Code", value: "IOBA0003311" },
    { label: "Branch", value: "Garh Road, Hapur (U.P.)" },
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[45vh] md:h-[55vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="/monad_admission_procedure.png" 
              alt="Admission Procedure" 
              className="w-full h-full object-fill object-center"
            />
            <div className="absolute inset-0 bg-black/30"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Admissions 2026-27
              </span>
              <h1 className="text-4xl md:text-[60px] font-bold text-white leading-[1.05] tracking-tight mb-6">
                Admission Procedure
              </h1>
              {/* <div className="border-l-[4px] border-[#e60000] pl-6 py-1 mb-6">
                <p className="text-white/95 text-[16px] md:text-[18px] leading-relaxed max-w-[600px]">
                  Choose from multiple convenient options to apply for admission at Monad University. Follow the steps below to complete your application process.
                </p>
              </div> */}
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT CONTAINER === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          
          {/* OPTIONS GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            
            {/* Option 1 */}
            <div className="bg-[#f8f9fa] rounded-2xl p-6 md:p-8 border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-100 text-[#0059a3] p-2.5 rounded-xl">
                  <FileText size={24} />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Option 1: Download Application Form</h2>
              </div>
              <p className="text-gray-600 text-[15px] mb-4">
                Download the application form and take out its print out.
              </p>
              <p className="text-gray-600 text-[15px] mb-6">
                Fill the form completely and send it to the following address along with a demand draft of <strong>Rs.7500/-</strong> in favour of <strong>"Monad University"</strong> payable at <strong>HAPUR</strong>.
              </p>
              <a 
                href="/pdfs/admission_form.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#f58220] font-bold hover:underline"
              >
                Click Here to Download <Download size={18} />
              </a>
            </div>

            {/* Option 2 */}
            <div className="bg-[#f8f9fa] rounded-2xl p-6 md:p-8 border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-orange-100 text-[#f58220] p-2.5 rounded-xl">
                  <CreditCard size={24} />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Option 2: Apply Online & Pay Through RTGS / NEFT</h2>
              </div>
              <p className="text-gray-600 text-[15px] mb-4">
                Pay Rs. through RTGS / NEFT to the following account:
              </p>
              
              <div className="bg-white rounded-xl p-4 border border-gray-200 mb-4 space-y-2">
                {bankDetails.map((detail, idx) => (
                  <div key={idx} className="flex text-[14px]">
                    <span className="text-gray-500 w-36 shrink-0">{detail.label}</span>
                    <span className="font-semibold text-gray-900">: {detail.value}</span>
                  </div>
                ))}
              </div>

              <p className="text-gray-600 text-[15px] mb-4">
                Fill the application form online and provide the UTR number for the payment made. Submit the application form and take out its print out.
              </p>
              <Link 
                to="/admission/online-form" 
                className="inline-flex items-center gap-2 text-[#f58220] font-bold hover:underline"
              >
                Apply Online <ExternalLink size={18} />
              </Link>
            </div>

            {/* Option 3 */}
            <div className="bg-[#f8f9fa] rounded-2xl p-6 md:p-8 border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-green-100 text-green-600 p-2.5 rounded-xl">
                  <Banknote size={24} />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Option 3: Apply Online & Pay Through Demand Draft</h2>
              </div>
              <p className="text-gray-600 text-[15px] mb-4">
                Get a demand draft of <strong>Rs.7500/-</strong> in favour of <strong>"Monad University"</strong> payable at <strong>HAPUR</strong>.
              </p>
              <p className="text-gray-600 text-[15px] mb-4">
                Fill the application form online and provide the details of the demand draft. Submit the application form and take out its print out.
              </p>
              <Link 
                to="/admission/online-form" 
                className="inline-flex items-center gap-2 text-[#f58220] font-bold hover:underline"
              >
                Apply Online <ExternalLink size={18} />
              </Link>
            </div>

            {/* Option 4 */}
            <div className="bg-[#f8f9fa] rounded-2xl p-6 md:p-8 border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-purple-100 text-purple-600 p-2.5 rounded-xl">
                  <Building2 size={24} />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Option 4: Direct Admission</h2>
              </div>
              <p className="text-gray-600 text-[15px] mb-4">
                You can also take the application form by paying <strong>Rs.7500/-</strong> from the following address:
              </p>
              <div className="bg-white rounded-xl p-4 border border-gray-200 mb-4">
                <p className="font-bold text-gray-900">Central Admission Cell</p>
                <p className="text-gray-600 text-[15px]">Monad University, Block-C, Ground Floor.</p>
              </div>
              <p className="text-gray-600 text-[15px]">
                Fill the form and submit it at above address.
              </p>
            </div>

          </div>

          {/* RULES & REGULATIONS */}
          <div className="pt-10 border-t border-gray-100">
            <h2 className="text-2xl font-bold text-[#f58220] mb-6">Rules & Regulations for Admission</h2>
            
            <div className="space-y-6 text-gray-700 text-[15.5px] leading-relaxed">
              <div>
                <p className="mb-2">
                  <strong>1.</strong> Admissions to the courses offered by Monad University are done either through examination, Mode-wise and course-wise details are given in prospectus.
                </p>
                <a 
                  href="/pdfs/prospectus.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#f58220] font-bold hover:underline ml-6"
                >
                  Click here to download prospectus <Download size={18} />
                </a>
              </div>

              <div>
                <p className="font-bold text-gray-900 mb-2">2. Refund Policy:</p>
                <ul className="space-y-1.5 ml-6">
                  <li><strong>a.</strong> There is no refund for candidate once admitted</li>
                  <li><strong>b.</strong> Refund is applicable only for those registered candidates in case they do not fulfill the eligibility criteria for course applied.</li>
                  <li><strong>c.</strong> Refund application will be entertained before the commencements of the session.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* CONTINUE TO APPLY ONLINE BUTTON */}
          <div className="mt-12 pt-10 border-t border-gray-100 flex justify-center">
            <Link 
              to="/admission/online-form"
              className="inline-flex items-center gap-2 bg-[#e60000] text-white px-8 py-3.5 rounded-xl font-bold text-[16px] hover:bg-red-700 transition shadow-lg"
            >
              Continue to Apply Online <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>

    </div>
  );
}