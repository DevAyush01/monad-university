import { HelpCircle, ChevronDown } from "lucide-react";
import { useState } from "react";

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "Is Monad University a recognised university?",
      answer: (
        <>
          <p>Yes, Established by UP State Govt.Act.NO.23 of 2010 U/S 2(f) of U.G.C. Act. 1956 and located at NH-9, Delhi Hapur Road, P.O. Pilakhuwa, Distt. Hapur-245304 (U.P) The Monad University is the sole authority to take admission in its name and impact education at its campus at Hapur, Uttar Pradesh and thereafter issue degrees upon successful completion of a programme.</p>
        </>
      )
    },
    {
      question: "Is Monad University has any Study Centre in U.P. or outside U.P.?",
      answer: (
        <p>NO, the University does not have any Study Centre/off Campus anywhere in the country. If any member of the general public comes across any such centre or entity claiming to provide any service including but not limited to offering admission/mark sheets /degrees, in the name of the University should immediately bring in to kind notice of the Registrar, Monad University, N.H.9, Delhi-Hapur Road, Hapur-245001 (U.P).</p>
      )
    },
    {
      question: "Is Monad University recognised to issue Degree and Diplomas?",
      answer: (
        <p>Yes, the necessary information received from the UGC is uploaded on the University website.</p>
      )
    },
    {
      question: "Is Monad University recognised to give Degree in Pharma, Law, Education and Architecture?",
      answer: (
        <ul className="space-y-2">
          <li>The Monad University is approved by Bar Council of India (BCI).</li>
          <li>The Monad University is approved by the National Council of Teacher Education (NCTE). Govt of India.</li>
          <li>The Monad University is approved by Council of Architecture (COA).</li>
          <li>The Monad University is approved by Pharmacy Council of India (PCI).</li>
        </ul>
      )
    },
    {
      question: "Is Monad University a member of Association of Indian Universities?",
      answer: (
        <p>Yes, the Monad University is a member of Association of Indian Universities.</p>
      )
    },
    {
      question: "How can I approach the University?",
      answer: (
        <ul className="space-y-2">
          <li>(a) Visit the University Website <a href="https://www.monad.edu.in" target="_blank" rel="noopener noreferrer" className="text-[#0059a3] font-semibold hover:underline">www.monad.edu.in</a></li>
          <li>(b) Call at 09837999938, 8475074951</li>
          <li>(c) Visit the University Website <a href="https://www.monad.edu.in" target="_blank" rel="noopener noreferrer" className="text-[#0059a3] font-semibold hover:underline">www.monad.edu.in</a></li>
        </ul>
      )
    },
    {
      question: "How can I be admitted in to a Programme in Monad University?",
      answer: (
        <div className="space-y-3">
          <p>There are four simple steps to take admission.</p>
          <p><strong>Step 1:</strong> Go to University Website <a href="https://www.monad.edu.in" target="_blank" rel="noopener noreferrer" className="text-[#0059a3] font-semibold hover:underline">www.monad.edu.in</a> and apply online. Once you have submitted the application with requisite documents and fee, wait for the acceptance letter from the University.</p>
          <p><strong>Step 2:</strong> Download the application form in step 1 and submit at the University HQ along with all necessary documents and registration fee.</p>
          <p><strong>Step 3:</strong> The University will send the acceptance letter. You have to register now by paying the required fee as mentioned in the acceptance letter by the due date.</p>
          <p><strong>Step 4:</strong> You will be asked to make your ID: You will be given academic calendar which you have to follow. Attend your classes. Remember minimum 75% attendance is necessary for making you eligible for semester and examination.</p>
        </div>
      )
    },
    {
      question: "What are the programmes offered by Distance Learning?",
      answer: (
        <p>The University does not offer any programme on Distance Learning.</p>
      )
    },
    {
      question: "Is there a graduation ceremony (convocation)?",
      answer: (
        <p>For all of our university programmes you will be invited to a formal graduation ceremony usually held on the university campus.</p>
      )
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1600&auto=format&fit=crop" 
              alt="FAQs" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Help & Support
              </span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-tight mb-6">
                Frequently Asked Questions
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT (White Box) === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-6">
          
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-gray-200 rounded-xl overflow-hidden">
              <button
                onClick={() => toggleFAQ(idx)}
                className="w-full flex items-center justify-between p-5 bg-[#fdf8f0] hover:bg-[#fdf3e3] transition-colors text-left"
              >
                <span className="font-bold text-gray-900 text-[16px]">{faq.question}</span>
                <ChevronDown 
                  size={20} 
                  className={`text-[#f58220] transition-transform duration-300 ${
                    openIndex === idx ? "rotate-180" : "rotate-0"
                  }`} 
                />
              </button>
              
              {openIndex === idx && (
                <div className="p-5 bg-white text-gray-700 text-[15px] leading-relaxed border-t border-gray-100">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}