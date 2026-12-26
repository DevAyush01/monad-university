import { ArrowRight } from "lucide-react";

export default function About() {
  // CU Edge wala data
  const cuEdgeData = [
    {
      num: "01",
      title: "Multidisciplinary University",
      desc: "Monad University offers specialized schools and academic programs in engineering, management, sciences, law, pharmacy, and agriculture, so that students can follow their interests and prepare for a wide range of careers."
    },
    {
      num: "02",
      title: "Cross-Disciplinary Research",
      desc: "The university focuses on innovative research, encouraging students to work on complex problems and develop solutions with practical significance in various fields."
    },
    {
      num: "03",
      title: "Global Vision",
      desc: "With partnerships across international borders, Monad University offers students international academic opportunities, joint research programs, and cross-border learning."
    },
    {
      num: "04",
      title: "Diversity & Inclusion",
      desc: "Students from all over India bring a wide mix of cultures and viewpoints into the classroom and prepares them for an interconnected world."
    },
    {
      num: "05",
      title: "Top-Tier Mentorship",
      desc: "Students learn from highly qualified and internationally recognised scholars who share their research expertise and their views on new developments across disciplines."
    },
    {
      num: "06",
      title: "Industry Stalwarts & Academicians",
      desc: "A network of industry stalwarts from leading multinational companies, alongside academicians from prestigious universities, gives students access to professional insights."
    },
    {
      num: "07",
      title: "Startup Incubation",
      desc: "Monad Technology Business Incubator supports student entrepreneurs in building their startups through incubation facilities, industry mentorship, and funding assistance."
    },
    {
      num: "08",
      title: "Robust Placement Record",
      desc: "In the last academic year, top companies extended more than 1000 placement offers to Monad students, reflecting strong recruitment engagement across industries."
    },
    {
      num: "09",
      title: "Global Alumni Network",
      desc: "Monad has more than 50,000 accomplished alumni working in industries and regions across the world, and its students can draw on this network for mentorship and career guidance."
    }
  ];

  return (
    <div className="w-full bg-white pb-16">
      
           {/* 1. HERO SECTION (With Image Background) */}
      {/* Header ki height ke hisaab se margin-top (mt) diya hai taaki gap rahe aur corners dikhein */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px]">
        
        {/* Rounded Container */}
        <div className="relative w-full min-h-[60vh] md:h-[80vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          
          {/* Background Image */}
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1600&auto=format&fit=crop" 
              alt="University Campus" 
              className="w-full h-full object-cover object-center"
            />
            {/* Dark Overlay - Text ko readable banane ke liye */}
            <div className="absolute inset-0 bg-black/60"></div>
          </div>

          {/* Content Container */}
          <div className="relative z-10 w-full px-8 md:px-20 flex flex-col md:flex-row justify-between items-center gap-10">
            
            {/* LEFT CONTENT */}
            <div className="max-w-[700px]">
              
              {/* Tag */}
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-bold px-4 py-1.5 rounded-full inline-block mb-4">
                Student Friendly University
              </span>

              {/* Main Heading */}
              <h1 className="text-4xl md:text-[70px] font-bold text-white leading-[1.05] tracking-tight mb-6">
                About Monad <br /> University
              </h1>
              
              {/* Left Border Text Box */}
              <div className="border-l-[4px] border-[#e60000] pl-6 py-1 mb-8">
                <p className="text-white/95 text-[15px] md:text-[17px] leading-relaxed max-w-[600px]">
                  Monad University is established by the UP State Govt. Act 23 of 2010 and is recognized by the University Grants Commission under Section 2(f) with the right to confer degrees as per Section 22(1) of the UGC Act, 1956.
                </p>
              </div>

              {/* Button */}
              <button className="flex items-center gap-2 bg-[#e60000] text-white pl-6 pr-2 py-2.5 rounded-full font-bold text-[15px] hover:bg-red-700 transition shadow-lg group">
                READ MORE
                <div className="bg-white text-[#e60000] rounded-full p-2 ml-2 group-hover:translate-x-1 transition-transform">
                  <ArrowRight size={18} />
                </div>
              </button>
            </div>

            {/* RIGHT CONTENT (Form Placeholder - Aapne bola tha form nahi lagana, toh isko khali chhod diya hai ya aap koi image laga sakte hain) */}
            <div className="hidden lg:block w-[400px]">
                {/* Yahan agar aapko kuch aur dikhana hai toh daal sakte hain, abhi ke liye ye khali jagah gher raha hai */}
            </div>

          </div>
        </div>
      </div>

      {/* 2. MAIN CONTENT & IMAGE GRID */}
      <div className="max-w-[1500px] mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left Text Area */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-[28px] md:text-[36px] font-bold text-gray-600 leading-tight">
              Monad University -
            </h2>
            <h3 className="text-[40px] md:text-[55px] font-extrabold  leading-[0.9] tracking-tight mb-8">
              India's No.1 Creating <br /> the 1s Who Lead
            </h3>
            
            <div className="space-y-6 text-gray-600 text-[15px] md:text-[16px] leading-relaxed">
              <p>
                Built on a strong educational legacy, Monad University has shaped thousands of accomplished graduates who are leading across corporates, research, public service, and entrepreneurship, making their mark in India and across the world.
              </p>
              <p>
                Monad University has been recognized as a leading private university in the prestigious QS Asia University Rankings, establishing its leadership across academics, research, sports, culture, and global engagement.
              </p>
              <p>
                With futuristic academic programs, advanced research infrastructure, expert doctoral faculty, and strong industry collaborations, the University equips 21st-century learners with versatile skills and knowledge to thrive in a technology-driven world.
              </p>
            </div>

            <button className="mt-10 flex items-center gap-2 bg-[#e60000] text-white pl-6 pr-2 py-2.5 rounded-full font-bold text-sm hover:bg-red-700 transition shadow-lg group">
              APPLY NOW
              <div className="bg-white text-[#e60000] rounded-full p-2 ml-2 group-hover:translate-x-1 transition-transform">
                <ArrowRight size={16} />
              </div>
            </button>
          </div>

          {/* Right Image Grid */}
          <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden h-[250px] md:h-[300px]">
              <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=600&auto=format&fit=crop" alt="Student 1" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden h-[250px] md:h-[300px] mt-8">
              <img src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=600&auto=format&fit=crop" alt="Campus" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden h-[250px] md:h-[300px] -mt-8">
              <img src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=600&auto=format&fit=crop" alt="Campus 2" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden h-[250px] md:h-[300px]">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop" alt="Student 2" className="w-full h-full object-cover" />
            </div>
          </div>

        </div>
      </div>

            {/* 3. THE MONAD EDGE (Grid Section) */}
      {/* Background ko halka grey (bg-[#f8f9fa]) kiya taaki white cards saaf dikhein */}
      <div className="w-full bg-[#f8f9fa] py-10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <h2 className="text-[40px] md:text-[55px] font-bold  text-center mb-16 tracking-tighter">
            The Monad Edge
          </h2>

          {/* Grid Container */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {cuEdgeData.map((item, index) => (
                         <div 
                key={index} 
                className="bg-white p-10 rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-gray-200 
                           hover:shadow-[0_15px_40px_rgba(0,0,0,0.12)] 
                           hover:-translate-y-2 
                           transition-all duration-300 ease-out 
                           flex flex-col"
              >
                {/* Number */}
               <span className="text-[66px] font-extrabold text-[#e60000] leading-none block mb-2 tracking-[-0.11em]">
  {item.num}
</span>
                
                {/* Title */}
                <h4 className="text-[22px] text-black font-extrabold  mb-2 leading-tight">
                  {item.title}
                </h4>
                
                {/* Description */}
                <p className="text-[15px]  leading-tight">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}