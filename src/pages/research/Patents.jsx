import { FileCheck, ShieldCheck, Award } from "lucide-react";

export default function Patents() {
  const patentsTable = [
    {
      title: "An E-cradle Enabled with Machine Learning and IoT for Child",
      innovator: "Dr. Rahul Dasgupta",
      regNumber: "202121034967",
      status: "Published"
    },
    {
      title: "A System to analyze the effectiveness of E-Learning / Virtual Learning",
      innovator: "Dr. Rahul Dasgupta",
      regNumber: "202111051515",
      status: "Published"
    }
  ];

  return (
    <div className="w-full bg-white pb-20">
      
      {/* Hero Banner */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1600&auto=format&fit=crop" 
              alt="Patents" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>
          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Research & Innovation
              </span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-tight mb-6">
                Patents
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* Content - Full Width Section */}
      <div className="max-w-[1300px] mx-auto px-6">
        <h2 className="text-2xl font-bold text-[#f58220] mb-6">Patents</h2>
        
        <div className="space-y-6 text-gray-700 text-[16px] leading-relaxed">
          <div>
            <h3 className="font-bold text-[#0059a3] text-lg mb-2">3 Design Patent Filed and Granted</h3>
            <p className="font-semibold text-[#0059a3] mb-3">2 Indian Design Patent has been registered and Granted</p>
            <ol className="list-decimal pl-6 space-y-2">
              <li>IoT Device for detecting diseased leaves in Plant by Image Processing (429549-001) dated 6/09/2024</li>
              <li>AI Based Dairy Product detection Device (429514-001) dated 6/09/2024</li>
            </ol>
          </div>

          <div>
            <h3 className="font-bold text-[#0059a3] text-lg mb-2">1 U K design Patent –registered and granted.</h3>
            <ol className="list-decimal pl-6 space-y-2">
              <li>Environmental Nano-toxicology measuring device (6403818) dated 4/12/2024</li>
            </ol>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto mt-10">
          <table className="w-full text-left border-collapse border border-gray-200">
            <thead>
              <tr className="bg-gray-100 text-gray-800 text-sm uppercase">
                <th className="border border-gray-200 px-4 py-3 font-semibold">Title</th>
                <th className="border border-gray-200 px-4 py-3 font-semibold">Innovator</th>
                <th className="border border-gray-200 px-4 py-3 font-semibold">Registration Number</th>
                <th className="border border-gray-200 px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="text-[15px] text-gray-700">
              {patentsTable.map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="border border-gray-200 px-4 py-3">{row.title}</td>
                  <td className="border border-gray-200 px-4 py-3">{row.innovator}</td>
                  <td className="border border-gray-200 px-4 py-3">{row.regNumber}</td>
                  <td className="border border-gray-200 px-4 py-3">{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}