import { CreditCard, Building2, Banknote, HelpCircle, AlertCircle, CheckCircle2, ArrowRight, ExternalLink } from "lucide-react";

export default function PaymentProcedure() {
  const bankDetails = [
    { label: "Account Name", value: "MONAD UNIVERSITY" },
    { label: "Account Number", value: "331101000002014" },
    { label: "Bank Name", value: "INDIAN OVERSEAS BANK" },
    { label: "IFSC Code", value: "IOBA0003311" },
    { label: "Branch", value: "GARH ROAD, HAPUR (U.P.)" },
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[45vh] md:h-[55vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1600&auto=format&fit=crop" 
              alt="Payment Procedure" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Finance & Accounts
              </span>
              <h1 className="text-4xl md:text-[60px] font-bold text-white leading-[1.05] tracking-tight mb-6">
                Fee Payment Procedure
              </h1>
              <div className="border-l-[4px] border-[#e60000] pl-6 py-1 mb-6">
                <p className="text-white/95 text-[16px] md:text-[18px] leading-relaxed max-w-[600px]">
                  Monad University has multiple options available for efficient and secure fee payment for students. Details regarding the different modes of fee payment for students are given below.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT CONTAINER === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          
          {/* ONLINE FEE PAYMENT SECTION */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <CreditCard size={28} className="text-[#f58220]" />
              <h2 className="text-3xl font-bold text-[#f58220]">Online Fee Payment</h2>
            </div>
            <p className="text-gray-700 text-[15.5px] leading-relaxed mb-8">
              Monad University Students can make online payment of all fee related to Registration fee / Academic fee / Hostel & Other fee.
            </p>

            {/* Step 1: Bank Transfer */}
            <div className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="bg-[#0059a3] text-white w-7 h-7 rounded-full flex items-center justify-center text-sm">1</span>
                Payment via NEFT / RTGS / IMPS mode only, please transfer the amount as per below details:
              </h3>

              <div className="bg-[#f8f9fa] rounded-2xl p-6 md:p-8 border border-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {bankDetails.map((detail, idx) => (
                    <div key={idx} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 py-2 border-b border-gray-200 last:border-0">
                      <span className="text-gray-500 font-medium text-sm w-40 shrink-0">{detail.label} :</span>
                      <span className="font-bold text-gray-900 text-[15.5px]">{detail.value}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-orange-50 border border-orange-200 rounded-xl flex items-start gap-3">
                  <AlertCircle size={20} className="text-[#f58220] shrink-0 mt-0.5" />
                  <p className="text-[14.5px] text-gray-800 font-medium">
                    <strong>Note:</strong> Please use above a/c for the payments.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 2: Online Pay via PayU */}
            <div className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="bg-[#0059a3] text-white w-7 h-7 rounded-full flex items-center justify-center text-sm">2</span>
                Online Pay: Click on this & pay fee online by PayU.
              </h3>

              <div className="bg-[#f8f9fa] rounded-2xl p-6 md:p-8 border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-bold text-gray-600">Pay Fee Online</span>
                  <span className="text-3xl font-extrabold text-[#77b800] tracking-tight">PayU</span>
                </div>
                <a 
                 href="https://www.payumoney.com/paybypayumoney/#/6DE292DA7877BD8E9D56E4930C12766B"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#0059a3] text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-800 transition shadow-md"
                >
                  Pay Now <ExternalLink size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* OTHER PAYMENT OPTIONS */}
          <div className="mb-12 pt-8 border-t border-gray-100">
            <h2 className="text-3xl font-bold text-[#f58220] mb-6">Other Payment Options</h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-blue-50 text-[#0059a3] p-3 rounded-xl shrink-0">
                  <CreditCard size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">Debit / Credit card swipe at Cash counter</h3>
                  <p className="text-gray-600 text-[15px] mt-1">
                    Cash counters are located at University Campus, Finance & Accounts section.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-orange-50 text-[#f58220] p-3 rounded-xl shrink-0">
                  <Banknote size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">Cash / Demand Draft or Cheque deposit at Cash counter</h3>
                  <p className="text-gray-600 text-[15px] mt-1">
                    Please draw the Cheque/DD in favour of <strong>"Monad University"</strong> payable at <strong>HAPUR</strong>. Please mention your name, course & contact number on the backside.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-green-50 text-green-600 p-3 rounded-xl shrink-0">
                  <HelpCircle size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">Helpdesk for Student, Staff and vendors relating to accounts related issue:</h3>
                  <p className="text-gray-600 text-[15px] mt-1">
                    Email ID: <a href="mailto:helpdesk@monad.edu.in" className="text-[#0059a3] font-semibold hover:underline">helpdesk@monad.edu.in</a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ANNOUNCEMENTS */}
          <div className="pt-8 border-t border-gray-100">
            <h2 className="text-2xl font-bold text-[#f58220] mb-6">Announcement:</h2>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3 bg-gray-50 p-5 rounded-xl border border-gray-100">
                <CheckCircle2 size={22} className="text-[#0059a3] shrink-0 mt-0.5" />
                <p className="text-gray-700 text-[15.5px] font-medium">
                  Receipt for online fee payment can be collected from the fee counter of Monad University.
                </p>
              </div>

              <div className="flex items-start gap-3 bg-red-50 p-5 rounded-xl border border-red-100">
                <AlertCircle size={22} className="text-[#e60000] shrink-0 mt-0.5" />
                <p className="text-gray-800 text-[15.5px] font-medium">
                  Fee payment in cash more than <strong>INR 50,000</strong> is not acceptable in any case in each academic session.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}