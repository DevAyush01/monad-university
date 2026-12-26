import { Download, ShieldCheck, CheckCircle2, FileText } from "lucide-react";

export default function GovernmentRecognition() {
  // Regulatory Bodies Data
  const bodies = [
    { 
      name: "Association of Indian Universities (AIU)", 
      // Aap yahan apni image ka path de sakte hain, jaise "/logos/aiu.png"
      logo: "/govt-reco/aiu-logo.png" 
    },
    { 
      name: "Government of Uttar Pradesh", 
      logo: "/govt-reco/up-logo.png" 
    },
    { 
      name: "Pharmacy Council of India (PCI)", 
      logo: "/govt-reco/pci-logo.png" 
    },
    { 
      name: "Bar Council of India (BCI)", 
      logo: "/govt-reco/bci-logo.png" 
    },
    { 
      name: "National Council for Teacher Education (NCTE)", 
      logo: "/govt-reco/ncte-logo.png" 
    },
  ];

   // Download Links Data
  const downloads = [
    { label: "Letter of Authorization", link: "/pdfs/letter-of-authorization.pdf", isZip: false },
    { label: "Government Recognition", link: "/pdfs/government_budget.zip", isZip: true }, // ZIP file
    { label: "Act", link: "/pdfs/Gazette_Page1.pdf", isZip: false },
    { label: "UGC Application", link: "/pdfs/UGC_Application.pdf", isZip: false },
    { label: "AIU", link: "/pdfs/AIU.pdf", isZip: false },
    { label: "Bar Council of India (BCI)", link: "/pdfs/BCI.pdf", isZip: false },
    { label: "Pharmacy Council of India (PCI)", link: "/pdfs/PCI.pdf", isZip: false },
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1600&auto=format&fit=crop" 
              alt="Government Recognition" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Approvals & Accreditations
              </span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-[1.05] tracking-tight mb-6">
                Government Recognition
              </h1>
              <div className="border-l-[4px] border-[#e60000] pl-6 py-1">
                <p className="text-white/95 text-[16px] md:text-[18px] leading-relaxed max-w-[600px]">
                  Monad University is duly recognized by the Government of Uttar Pradesh and various statutory bodies of India.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT CONTAINER === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          
          {/* Intro Paragraph */}
          <div className="mb-12">
            <p className="text-gray-700 text-[16px] md:text-[17px] leading-relaxed text-justify">
              Monad University, Hapur has been established vide Act No.23 of 2010 of the Government of Uttar Pradesh. This has been published in its Official Gazette on October 12, 2010. A letter of authorization from the Government of Uttar Pradesh has also been issued on dated January 11, 2011. Subsequently, Monad University has come into existence and has started its operations.
            </p>
          </div>

          {/* === REGULATORY BODIES LOGOS === */}
          <div className="mb-14">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <ShieldCheck className="text-[#f58220]" size={28} />
              Approvals & Recognitions
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {bodies.map((body, idx) => (
                <div key={idx} className="flex flex-col items-center text-center p-5 bg-[#f8f9fa] rounded-2xl border border-gray-100">
                  <div className="w-24 h-24 mb-4 flex items-center justify-center">
                    <img 
                      src={body.logo} 
                      alt={body.name} 
                      className="max-w-full max-h-full object-contain"
                      onError={(e) => {
                        // Fallback if logo image is missing
                        e.target.onerror = null; 
                        e.target.src = "https://via.placeholder.com/100?text=Logo"; 
                      }}
                    />
                  </div>
                  <p className="text-[13.5px] font-semibold text-gray-700 leading-snug">
                    {body.name}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* === DOWNLOAD LINKS === */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <FileText className="text-[#f58220]" size={28} />
              Important Documents
            </h2>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {downloads.map((item, idx) => (
                <a 
                  key={idx}
                  href={item.link}
                  target={item.isZip ? "_self" : "_blank"} // ZIP ke liye _self (download), PDF ke liye _blank
                  download={item.isZip ? "Government-Recognition.zip" : undefined} // ZIP ke liye download attribute
                  rel="noopener noreferrer"
                  className="flex items-center justify-between bg-[#f8f9fa] hover:bg-gray-100 p-4 rounded-xl border border-gray-200 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="bg-[#f58220] text-white p-2.5 rounded-lg group-hover:scale-105 transition-transform">
                      <Download size={20} />
                    </div>
                    <span className="font-bold text-gray-800 text-[15px] group-hover:text-[#0059a3] transition-colors">
                      {item.label}
                    </span>
                  </div>
                  <Download size={18} className="text-gray-400 group-hover:text-[#0059a3]" />
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}