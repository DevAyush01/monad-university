import { Award as AwardIcon } from "lucide-react";

export default function Award() {
  const awards = [
    "Dr Pankaj Kumar Singh (Director-Research) & Dr Shilpi Singh (Dean Management) invited as Guest of Honour at the International Intellectual Property Right Conference 2025 on 13th July, 2025, at prestigious Taj Palace, Mumbai, India.",
    "Dr Pankaj Kumar Singh (Director-Research) Invited as a Chief Guest for upcoming PhD Convocation (10th International Conferment Award Ceremony, 2025) at 11th Jan'2025 in Hotel Surya New Delhi.",
    "Dr Pankaj Kumar Singh(Director-Research) & Prof(Dr) Muhammad Javed(Vive Chancellor) awarded Education for Sustainable Development Excellence Award' 2024 in 20th World Peace Congress organized by International Association of Educators for World Peace (Affiliated by United Nation), Global Peace Foundation & Indian Institute of Ecology and Environment at India International Center, New Delhi on dated 29th Dec, 2024.",
    "Dr Pankaj Kumar Singh(Director-Research) & Dr Shilpi Singh(Dean Management) Invited as Guest of Honor & awarded Wegrow India Best Patent Award'2024 in World Innovation Conclave 2024 by Camellia Group of Institution WEGROW at ITC Hotel, New-Delhi on dated 28th Dec, 2024.",
    "Dr Pankaj Kumar Singh(Director-Research) Invited as Chief Guest/Guest of Honor and Presented Paper in the International Colloquium (Global Synergy for Progress and Benefit : Uniting Science, Research and Community Service organized by UITM (Universiti Teknologi, MARA, Seremban), Kuala Lumpur , Malaysia on dated 22nd Nov,2024.",
    "Dr Pankaj Kumar Singh (Director-Research) & Dr Shilpi Singh (Dean Management Invited as Keynote Speaker and Presented Paper in the International Community Service Seminar (FICOSS) (Development of Advanced Microbial Consortia for Enhanced Nutrient Removal) at Surabaya, Indonesia on dated 11th Nov'2024.",
    "Prof.(Dr) Jaideep Kumar ( ProVc-Academics) , Dr Pankaj Kumar Singh(Director-Research) & Dr Shilpi Singh(Dean Management awarded Rashtriya Seva Samman Puraskar -2024 for Lifetime achievement for innovation in Research by The Institute of Engineers (India) & ISRHE at Dehradoon on 28th September'2024.",
    "Dr Pankaj Kumar Singh(Director-Research) Appointed as a Reviewer for Eudoxia Publication for reviewing and evaluating manuscripts for publication for ISSN & ISBN Book Publication.",
    "Dr Pankaj Kumar Singh(Director-Research) awarded by Certificate of Appreciation for outstanding contribution & dedication on the occasion of Teacher's Day (5th Sep'2024) by ERU-USA.",
    "Dr Pankaj Kumar Singh(Director-Research) Appointed as a Council Member by ICASR Society (International Council of Applied Science Research) from 1 st Sept'2024 to 31st Aug'2025.",
    "Dr Pankaj Kumar Singh(Director-Research) received Royal Golden Fellow (FRAEL) & Royal Golden Award' 2024 in the field of academia & advance knowledge and research by Eudoxia Research University, New Castle, New York, USA.",
    "Dr Pankaj Kumar Singh(Director-Research) received FMERU & FMERC Lifetime Fellow Membership Award' 2024 in the field of Biological Waste Water treatment by Eudoxia Research University, USA.",
    "Dr Pankaj Kumar Singh(Director-Research) received DIAMOND Fellow Award' 2024 in the field of Biological Waste Water treatment by Eudoxia Stellar Films, Mumbai, India.",
    "Dr Pankaj Kumar Singh(Director-Research) received Honorary Doctorate (Environmental Science & Engineering) award from University of California-USA on 31st Aug'2024.",
    "Dr Pankaj Kumar Singh (Director-Research) received Versatile Teachers Award 2024 in the International Royal Golden Ceremony on 30th-31st Aug'2024 by ERU USA."
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img src="https://images.unsplash.com/photo-1578269174936-2709b6aeb913?q=80&w=1600&auto=format&fit=crop" alt="Award" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>
          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">Achievements & Recognition</span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-tight mb-6">Award</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-6">
          <div className="flex items-center gap-3">
            <AwardIcon className="text-[#f58220]" size={28} />
            <h2 className="text-2xl font-bold text-[#f58220]">Award</h2>
          </div>
          <p className="text-[#0059a3] font-semibold">Received Award after the affiliation with Monad</p>
          <ol className="list-decimal pl-6 space-y-3 text-gray-700 text-[15px] leading-relaxed">
            {awards.map((award, idx) => (
              <li key={idx} dangerouslySetInnerHTML={{ __html: award }} />
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}