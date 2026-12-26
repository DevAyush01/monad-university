import { BookOpen } from "lucide-react";

export default function BookChapter() {
  const chapters = [
    "Revolutionary Technologies: Block chain and IoT published in book (INFES 6.0-2024) –Eudoxia Publication",
    "Block chain in Management: Achieving Transparent and Reliable Operation published in book (INFES 6.0-2024) –Eudoxia Publication",
    "Human Resources and Block chain: Streamlining Recruitment and Payroll published in book (INFES 6.0-2024) –Eudoxia Publication published in book (INFES 6.0-2024) –Eudoxia Publication",
    "Case Studies: Success Stories of Block chain in HR Operations published in book (INFES 6.0-2024) –Eudoxia Publication"
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img src="https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1600&auto=format&fit=crop" alt="Book Chapter" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>
          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">Research & Publications</span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-tight mb-6">Book Chapter</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-6">
          <div className="flex items-center gap-3">
            <BookOpen className="text-[#f58220]" size={28} />
            <h2 className="text-2xl font-bold text-[#f58220]">Book Chapter</h2>
          </div>
          <p className="text-gray-700 text-[15.5px] leading-relaxed">
            4 book chapters – Dr Pankaj Kumar Singh (Director-Research) along with Prof (Dr) Dr Jaideep Kumar (ProVC-Academics) and Dr Shilpi Singh (Dean-Management), has been published in <strong>Frontier ISBN Eudoxia US Journal.</strong>
          </p>
          <ol className="list-decimal pl-6 space-y-3 text-gray-700 text-[15.5px]">
            {chapters.map((chapter, idx) => <li key={idx}>{chapter}</li>)}
          </ol>
        </div>
      </div>
    </div>
  );
}