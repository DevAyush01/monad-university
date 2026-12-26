import { Handshake } from "lucide-react";

export default function InternationalMOUs() {
  const mous = [
    "Universitas Islam As'adiyah, Indonesia",
    "Universitas Islam Darul Ulum Lamongan, Indonesia",
    "Universitas Sali Al Aitaam, Indonesia",
    "Universitas AKI Semarang, Indonesia",
    "Politeknik Pelayaran Sumatera Barat, Indonesia",
    "Politeknik Manufaktur Ceper Klaten, Indonesia",
    "Universitas Muhammadiyah Makassar, Indonesia",
    "Universitas Muhammadiyah Bogor Raya, Indonesia",
    "Universitas Pendidikan Muhammadiyah Sorong, Indonesia",
    "Universitas Tamalate Makassar, Indonesia",
    "Universitas Muhammadiyah Jakarta, Indonesia",
    "Universitas Pendidikan, Indonesia",
    "Echa Progres: Lembaga Pengembangan Profesionalisme Sumber Daya Manusia, Indonesia",
    "Universitas Dharma AUB, Indonesia",
    "Universiti Teknologi Mara, Kampus SEREMBAN, Malaysia and more anticipated soon"
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1600&auto=format&fit=crop" alt="International MOUs" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>
          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">Research & Global Collaboration</span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-tight mb-6">International MOUs</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-8">
          <div className="flex items-center gap-3">
            <Handshake className="text-[#f58220]" size={28} />
            <h2 className="text-2xl font-bold text-[#f58220]">International MOUs</h2>
          </div>
          <p className="text-[#0059a3] font-semibold">THE NAME OF UNIVERSITY WHO HAS BEEN SIGNED MOI WITH MONAD</p>
          <p className="text-gray-700 text-[15.5px] leading-relaxed">
            This MoU will help raise Monad University's visibility in Southeast Asia and potentially beyond, positioning it as a global player in academic and research collaborations. It also provides our faculty and students with access to UITM's resources, networks, and expertise.
          </p>
          <ul className="list-disc pl-6 space-y-2 text-gray-700 text-[15.5px]">
            {mous.map((mou, idx) => <li key={idx}>{mou}</li>)}
          </ul>
          <div className="space-y-4 text-gray-700 text-[15.5px] leading-relaxed">
            <p>Dr Pankaj Kumar Singh (Director-Research) delighted to share the tremendous Success of an exceptional academic tour conducted to strengthen the intellectual network among academic communities in Malaysia, Singapore, and Thailand from 20th to 25th November.</p>
            <h3 className="font-bold text-gray-900 text-lg">The objective of this tour was the</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>International Colloquium</li>
              <li>Publication</li>
              <li>Cross Culture Studies</li>
              <li>Most important to sign MoU with these Universities</li>
              <li>Community Service for Reaching & Global Presence of Monad in different Countries too</li>
            </ul>
            <p>Then after Dr Pankaj Kumar Singh (Director-Research) had a truly remarkable experience at the <strong>International Colloquium at UITM University in Malaysia!</strong> Being invited as a Guest of Honor/Chief Guest, and receiving such recognition is a testament to the quality and impact of our research work. After Presentation the committee's request to discuss how UITM Malaysia, along with Indonesian universities, can collaborate with Monad University for mutual benefits is a promising opportunity for global partnerships. Moreover, Dr Pankaj Kumar Singh (Director-Research) overwhelming enthusiasm and eagerness shown by stakeholders, including governmental bodies, to collaborate on my ₹18 crore research project titled: <strong>"Use of Microbial Consortium for the Treatment of Tanning Wastewater from the Shoe Industry".</strong></p>
          </div>
        </div>
      </div>
    </div>
  );
}