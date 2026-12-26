export default function PlacementStats() {
  return (
    <div className="w-full h-full flex flex-col">
      <h3 className="text-[20px] font-bold text-[#1e293b] mb-4">Placement Growth Over the Years</h3>
      
      <div className="bg-white rounded-[1.5rem] p-6 border border-gray-100 shadow-sm flex-1 flex flex-col justify-between">
        
        {/* Graph Section */}
        <div>
          <h4 className="font-semibold text-gray-800 mb-1">Consistent Growth</h4>
          <p className="text-[13px] text-gray-500 mb-6">From 2500 offers in 2016 to 10,000 in 2026. Our Placement Records Speak for themselves.</p>
          
          <div className="relative w-full h-[160px] mb-4">
            {/* Y-Axis Labels */}
            <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-[9px] text-gray-400 pb-5">
              <span>12.0k</span><span>10.0k</span><span>7.5k</span><span>5.0k</span><span>2.5k</span><span>0</span>
            </div>
            
            {/* SVG Graph Line */}
            <svg className="w-full h-full pl-8 pb-5" preserveAspectRatio="none" viewBox="0 0 100 100">
              <path d="M 0 85 L 10 85 L 20 80 L 30 80 L 40 70 L 50 65 L 60 45 L 70 45 L 80 40 L 90 35 L 100 35" fill="none" stroke="#e60000" strokeWidth="1.5" />
              <circle cx="100" cy="35" r="2" fill="none" stroke="#e60000" strokeWidth="2" />
            </svg>

            {/* X-Axis Labels */}
            <div className="absolute bottom-0 w-full flex justify-between text-[9px] text-gray-400 pl-8">
              <span>2016</span><span>2017</span><span>2018</span><span>2019</span><span>2020</span><span>2021</span><span>2022</span><span>2023</span><span>2024</span><span>2025</span><span>2026</span>
            </div>
          </div>
        </div>

        {/* Recruiters by Package */}
        <div className="mt-4">
          <h4 className="font-semibold text-gray-800 text-sm mb-4">Recruiters by package: 2026</h4>
          <div className="flex items-center justify-between gap-4">
            <div className="w-[60%] space-y-3">
              <div className="w-full flex items-center gap-3 text-[11px]">
                <span className="w-14 text-gray-600 font-medium">5-6 LPA</span>
                <div className="flex-1 h-[4px] rounded-full bg-gray-100"><div className="bg-[#e60000] h-full w-[65%]"></div></div>
                <span className="w-16 text-right text-gray-400">650 <span className="text-gray-500">55%</span></span>
              </div>
              <div className="w-full flex items-center gap-3 text-[11px]">
                <span className="w-14 text-gray-600 font-medium">7-10 LPA</span>
                <div className="flex-1 h-[4px] rounded-full bg-gray-100"><div className="bg-[#e60000] h-full w-[35%]"></div></div>
                <span className="w-16 text-right text-gray-400">350 <span className="text-gray-500">29%</span></span>
              </div>
              <div className="w-full flex items-center gap-3 text-[11px]">
                <span className="w-14 text-gray-600 font-medium">10-15 LPA</span>
                <div className="flex-1 h-[4px] rounded-full bg-gray-100"><div className="bg-[#e60000] h-full w-[10%]"></div></div>
                <span className="w-16 text-right text-gray-400">100 <span className="text-gray-500">8%</span></span>
              </div>
            </div>

            {/* Circular Progress */}
            <div className="relative w-[100px] h-[100px] flex items-center justify-center shrink-0">
              <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                <circle cx="50%" cy="50%" r="46%" fill="none" stroke="#e60000" strokeWidth="6" strokeDasharray="300" strokeDashoffset="40" />
              </svg>
              <div className="text-center">
                <p className="font-bold text-xl text-gray-800">1190</p>
                <p className="text-[10px] text-gray-500">Companies</p>
                <p className="text-[10px] text-green-500 mt-1 font-bold">+5.3%</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}