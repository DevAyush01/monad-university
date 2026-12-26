export default function TopRecruiters() {
  // Dono rows mein barabar logos rakhein taaki gap na bache
  const recruitersRow1 = [
    { name: "TVS", logo: "/recruiters/tvs.png" },
    { name: "Technocraft", logo: "/recruiters/techno.png" },
    { name: "Adani Wilmar", logo: "/recruiters/adani.png" },
    { name: "Maruti", logo: "/recruiters/maruti.png" },
    { name: "TCS", logo: "/recruiters/tcs.png" },
  ];

  const recruitersRow2 = [
    { name: "Airtel", logo: "/recruiters/airtel.png" },
    { name: "Yacca", logo: "/recruiters/yacca.png" },
    { name: "Wipro", logo: "/recruiters/wipro.png" },
    { name: "TVS", logo: "/recruiters/tvs.png" }, // Extra add kiya
    { name: "TCS", logo: "/recruiters/tcs.png" }, // Extra add kiya
  ];

  return (
    <div className="w-full overflow-hidden ">
      <h3 className="text-[16px] font-bold text-gray-700 mb-5">Top Recruiters on Campus</h3>
      
      <div className="space-y-4">
        {/* Row 1: Left Slide */}
        <div className="flex w-max animate-marquee-left gap-4">
          {[...recruitersRow1, ...recruitersRow1, ...recruitersRow1, ...recruitersRow1].map((brand, index) => (
            <div 
              key={index} 
              className="w-[160px] h-[60px] shrink-0 bg-white border border-gray-200 rounded-xl flex items-center justify-center p-3 shadow-sm hover:shadow-md transition"
            >
              <img 
                src={brand.logo} 
                alt={brand.name} 
                className="w-full h-full object-contain transition-all duration-300" 
              />
            </div>
          ))}
        </div>

        {/* Row 2: Right Slide */}
        <div className="flex w-max animate-marquee-right gap-4">
          {[...recruitersRow2, ...recruitersRow2, ...recruitersRow2, ...recruitersRow2].map((brand, index) => (
            <div 
              key={index} 
              className="w-[160px] h-[60px] shrink-0 bg-white border border-gray-200 rounded-xl flex items-center justify-center p-3 shadow-sm hover:shadow-md transition"
            >
              <img 
                src={brand.logo} 
                alt={brand.name} 
                className="w-full h-full object-contain transition-all duration-300" 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}