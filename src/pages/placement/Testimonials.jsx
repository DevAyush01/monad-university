import { Star, Calendar, ArrowRight, GraduationCap } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "KM. SONAM, B.A.",
      school: "School of Humanities & Social Sciences",
      quote: "Monad University is a great school. The teachers are very qualified and I know they want us to succeed. I can't stay away from this school.",
      image: "/testimonials/sonam.jpg",
    },
    {
      name: "RIZWAN KHAN, B.PHARM",
      school: "School of Pharmacy",
      quote: "Monad University offers unique combination of learning and self development. I got all the support and guide from faculties and placement officers. All the faculties are enthusiastic and always ready to help along with well established library have a range of books, journals and articles useful for each student in study. Now, I am pursuing M.Pharm (Pharmacology) from Subharti University.",
      image: "/testimonials/rizwan.jpg",
    },
    {
      name: "MR. AVINASH KUMAR, B.A.",
      school: "School of Humanities & Social Sciences",
      quote: "I believe Monad University is the best platform for education. I was a student of B.A. in 2016 batch. It provides the best education in the region.",
      image: "/testimonials/avinash.jpg",
    },
    {
      name: "RAGHAV AGARWAL, D.PHARM",
      school: "School of Pharmacy",
      quote: "My experience at Monad University was great and memorable. The teachers and mentors were really helpful and helped me to improve my academic and interpersonal skills. The University has various facilities to help me evolve as a student, from a well-stocked library, laboratories and many curricular and co-curricular. Currently I work under Max Hospital as Pharmacist.",
      image: "/testimonials/raghav.jpg",
    },
    {
      name: "LOVEKUSH, DIPLOMA (ME)",
      school: "School of Engineering & Technology",
      quote: "I got placed in S.J. Assentech Pvt. Ltd it is because of the efforts put by our faculties and Training and Placement cell, which always make sure that students get placed in the best company in the market. Monad University provides a great exposure to students by organizing different activities which are very much helpful for every student for deciding their future field",
      image: "/testimonials/lovekush.jpg",
    },
    {
      name: "NISHANT SAINI, MBA",
      school: "School of Management and Business Studies",
      quote: "I am very thankful to my Teaching staff my university to support me throughout my MBA programme. I also thanks for my placement cell to support me placed.",
      image: "/testimonials/nishant.jpg",
    },
    {
      name: "KM. RESHMA, B.A.",
      school: "School of Humanities & Social Sciences",
      quote: "I really feel happy to join Monad University. It is a great place for learning! The teachers are the mentors who always help students to shape their personality and character.",
      image: "/testimonials/reshma.jpg",
    },
    {
      name: "TARUN CHAUDHARY, M.PHARM",
      school: "School of Pharmacy",
      quote: "Monad University is a fantastic opportunity place, I have found the course is very interesting and innovative. The teaching and non-teaching staff is very supportive and help students to achieve their full potential. There are lot of support available, a wide range of books, journals and articles in the library and digital library for students to access. With the help of Parents blessings and supportive faculties I got selected as Assistant Professor in BSA College of Pharmacy in Faridabad.",
      image: "/testimonials/tarun.jpg",
    },
    {
      name: "ROHIT KUMAR, DIPLOMA (ME)",
      school: "School of Engineering & Technology",
      quote: "University Polytechnic always encourages the students for development of innovative process, real time solutions for industries. I have thoroughly enjoyed my learning at Monad University.",
      image: "/testimonials/rohit.jpg",
    },
    {
      name: "KM. KSHAMA RANI, B.A.",
      school: "School of Humanities & Social Sciences",
      quote: "I had been a student at Monad University for three years in the department of B.A. and from what I have experienced, I can tell you it is a great school. The teachers are very reasonable and fair",
      image: "/testimonials/kshama.jpg",
    },
    {
      name: "ASHISH SHARMA, B.TECH (ME)",
      school: "School of Engineering & Technology",
      quote: "Mechanical engineering is a great field. There are plenty of job opportunities and a variety of exciting areas of work. Monad University's B-Tech Program gave me a diverse range of skills in theoretical as well as Practical knowledge and the quality of education was exceptional. Thank you, Monad University for providing the level of education which is helping me grab the exciting opportunities.",
      image: "/testimonials/ashish.jpg",
    },
    {
      name: "SANTOSH KUMAR SHUKLA , B.TECH (ME)",
      school: "School of Engineering & Technology",
      quote: "\"Mechanical Engineering Skills taught at Monad University not only have helped me face challenges in the industry but also taught to be good human being to survive in any tough working conditions. Very supportive and congenial learning environment. Proud to be an alumna of Monad University.\"",
      image: "/testimonials/santosh.jpg",
    },
    {
      name: "ASMA KHAN, D.PHARM",
      school: "School of Pharmacy",
      quote: "Monad University proved to be a pool of opportunities for me. It not just provide me with various platforms to showcase my abilities and skills but also help me to gain all soft skills that are highly required to get success in future. I predominantly thanks to our campus for the constant support. Now, I engaged as pharmacist in GS medical hospital",
      image: "/testimonials/asma.jpg",
    },
    {
      name: "BHAVESHPARASHAR, MBA",
      school: "School of Management and Business Studies",
      quote: "I would like to thank the faculty and other staff of Monad university for the support and guidance throughout my education, which turned out to be reason for me being selected and associated with brands like Genpact India Pvt. Ltd",
      image: "/testimonials/bhavesh.jpg",
    },
    {
      name: "SHWETA KAUSHIK",
      school: "School of Engineering & Technology",
      quote: "My sincere appreciation & gratitude to the Training & Placement Department and all staffs of Monad University for their efforts in imparting quality technical and aptitude training. It is dream come true, being a Sr. Software developer (Dot Net) and getting to work with such a company in the beginning of my career. I am very grateful to them for effectively and sincerely helping me to grab first ever opportunity that came into my life.",
      image: "/testimonials/shweta.jpg",
    }
  ];

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 pt-[120px] md:pt-[135px] mb-8">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1600&auto=format&fit=crop" 
              alt="Testimonials" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Student Voices
              </span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-tight mb-6">
                Testimonials
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. GRID SECTION === */}
      <div className="max-w-[1500px] mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center mb-10">
          <p className="text-[#f58220] font-semibold uppercase tracking-widest mb-2">Reviews</p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900">Student Stories</h2>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div 
              key={idx} 
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 flex flex-col justify-between h-[420px]"
            >
              
              {/* Top: Stars + Badge */}
              <div className="flex justify-between items-center mb-4">
                <div className="flex text-[#f59e0b]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 bg-red-50 text-red-600 text-[11px] font-bold px-2.5 py-1 rounded-full">
                  <GraduationCap size={12} /> STUDENT
                </span>
              </div>

              {/* Quote */}
              <div className="flex-1">
                <p className="text-gray-700 text-[14.5px] leading-relaxed italic line-clamp-5">
                  "{t.quote}"
                </p>
               
              </div>

              {/* Full Story Link */}
             

              {/* Divider */}
              <div className="border-t border-dashed border-gray-200 my-2"></div>

              {/* Bottom: Photo, Name, School, Date */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#f58220] shrink-0">
                  <img 
                    src={t.image} 
                    alt={t.name} 
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=0059a3&color=fff&size=100`;
                    }}
                  />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-[15px] leading-tight">{t.name}</h3>
                  <p className="text-gray-500 text-[12px]">{t.school}</p>
                  <p className="text-gray-400 text-[11px] flex items-center gap-1 mt-0.5">
                    <Calendar size={11} /> Jan 07, 2025
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}