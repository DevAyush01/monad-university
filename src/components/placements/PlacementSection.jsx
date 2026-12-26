import AlumniSlider from "./AlumniSlider";
import PlacementStats from "./PlacementStats";
import TopRecruiters from "./TopRecruiters";
import { FileText, Building2, Wallet, BadgeDollarSign, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function PlacementSection() {
  return (
    <div className="w-full bg-white py-16">
      <div className="max-w-[1500px] mx-auto px-4 md:px-8">
        
        {/* 1. Main Heading & Buttons */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-6">
          <div>
            <h2 className="text-[2.5rem] md:text-[3.5rem] font-bold text-black leading-[0.8] tracking-tight mb-2">
              From Placements <br className="hidden md:block" /> to Destinations
            </h2>
            <p className="text-lg md:text-xl text-gray-600 font-medium">
              Creating the Next No.1s with Top-Tier Placements
            </p>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-4 shrink-0">
            <button className="flex items-center gap-3 border-2 border-gray-900 text-gray-900 pl-6 pr-2 py-2 rounded-full font-bold text-sm hover:bg-gray-100 transition">
              APPLY NOW
              <div className="text-gray-900 ml-1">
                <ArrowRight size={18} />
              </div>
            </button>
            <button className="flex items-center gap-3 bg-[#e60000] text-white pl-6 pr-2 py-2 rounded-full font-bold text-sm hover:bg-red-700 transition shadow-lg">
              VIEW PLACEMENTS
              <div className="bg-white text-[#e60000] rounded-full p-1.5 ml-1">
                <ArrowRight size={16} />
              </div>
            </button>
          </div>
        </div>

        {/* 2. Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT + MIDDLE (Col span 8) */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Alumni Slider */}
              <div>
                <AlumniSlider />
              </div>

              {/* Placement Highlights */}
              <div className="flex flex-col h-full">
                <h3 className="text-[14px] font-semibold text-gray-700 mb-4">Placement Highlights</h3>
                
                <div className="bg-[#f4f5f7] rounded-[1.5rem] p-8 h-full flex flex-col justify-center">
                  <div className="grid grid-cols-2 gap-y-12 gap-x-6">
                    
                    <div>
                      <FileText className="text-gray-300 mb-3" size={32} strokeWidth={1.5} />
                      <p className="text-[30px] font-bold text-[#e60000] leading-none mb-2">10000+</p>
                      <p className="text-[14px] text-gray-600 leading-tight">Placement<br/>Offers</p>
                    </div>
                    
                    <div>
                      <Building2 className="text-gray-300 mb-3" size={32} strokeWidth={1.5} />
                      <p className="text-[30px] font-bold text-gray-900 leading-none mb-2">1300+</p>
                      <p className="text-[14px] text-gray-600 leading-tight">Companies Visited<br/>for Recruitment</p>
                    </div>
                    
                    <div>
                      <Wallet className="text-gray-300 mb-3" size={32} strokeWidth={1.5} />
                      <p className="text-[30px] font-bold text-gray-900 leading-none mb-2">59.9 Lakh</p>
                      <p className="text-[14px] text-gray-600 leading-tight">Highest National<br/>Package Offered</p>
                    </div>
                    
                    <div>
                      <BadgeDollarSign className="text-gray-300 mb-3" size={32} strokeWidth={1.5} />
                      <p className="text-[30px] font-bold text-gray-900 leading-none mb-2">1.7 CR</p>
                      <p className="text-[14px] text-gray-600 leading-tight">Highest International<br/>Package Offered</p>
                    </div>

                  </div>
                </div>
              </div>

            </div>

            {/* Top Recruiters */}
            <div className="">
              <TopRecruiters />
            </div>

          </div>

          {/* RIGHT SIDE (Col span 4) */}
          <div className="lg:col-span-4">
            <PlacementStats />
          </div>

        </div>
      </div>
    </div>
  );
}