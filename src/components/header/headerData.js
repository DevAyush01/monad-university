import { coursesData } from "../data/courseData";

export const topNav = [
  { label: "NEWS", path: "/news" },
  { label: "EVENTS", path: "/events" },
  { label: "CAREERS", path: "/careers" },
  { label: "Library", path: "/library" },
];

export const leftNav = [
  { 
    label: "About Us", 
    path: "/about",
    type: "about",
    megaMenu: {
      linksCol1: [
        { label: "Ombudsperson", path: "/about/ombudsperson" },
        { label: "Act", path: "/about/act" },
        { label: "Statutes", path: "/about/statutes" },
        { label: "Controller of examination", path: "/about/coe" },
        { label: "Pro-chancellor's message", path: "/about/pro-chancellor" },
        { label: "Vice-chancellor's message", path: "/about/vice-chancellor" },
        { label: "Academic council", path: "/about/academic-council" },
      ],
      linksCol2: [
        { label: "Governing body", path: "/about/governing-body" },
        { label: "Executive council", path: "/about/executive-council" },
        { label: "Monad educational society (mes)", path: "/about/mes" },
        { label: "Government recognition", path: "/about/recognition" },
        { label: "Registrar's message", path: "/about/registrar" },
        { label: "Vision and mission", path: "/about/vision-mission" },
        { label: "Guiding philosophy", path: "/about/philosophy" },
      ],
      image: "/heroSection/HeroBanner1.png", 
      desc: "The Monad University, Hapur is established by the UP State Govt. Act 23 of 2010 & U/S 2(f) of UGC Act 1956. It is a member of 'Association of Indian Universities (AIU)'."
    }
  },
  { 
    label: "Life@Monad", 
    path: "/life",
    type: "life",
    megaMenu: {
      linksCol1: [
        { label: "Caste Based Discrimination", path: "/life/caste-discrimination" },
        { label: "Computer Labs", path: "/life/computer-labs" },
        { label: "Careers", path: "/life/careers" },
        { label: "SGRC", path: "/life/sgrc" },
        { label: "Gender Champion Committee", path: "/life/gender-champion" },
        { label: "COVID-19 Cell", path: "/life/covid-19" },
      ],
      linksCol2: [
        { label: "Sports Activities", path: "/life/sports" },
        { label: "Cafeteria", path: "/life/cafeteria" },
        { label: "WGC", path: "/life/wgc" },
        { label: "Lecture Rooms", path: "/life/lecture-rooms" },
        { label: "Auditorium", path: "/life/auditorium" },
        { label: "Campus Tour", path: "/life/campus-tour" },
      ],
      image: "/heroSection/HeroBanner2.png",
      desc: "Monad University has large and spacious Academics Blocks with fully furnished class rooms, ample seating capacity, state of the art equipment with multimedia, audio visual electronic gadgets and teaching aids."
    }
  },
  { 
    label: "Programs", 
    path: "/programs", 
    type: "programs",
    megaMenu: {
      schools: coursesData.map(c => ({
        name: c.school,
        courses: c.courses
      }))
    }
  },
  { 
    label: "Admission", 
    path: "/admission",
    type: "admission",
    megaMenu: {
      linksCol1: [
        { label: "Anti Ragging", path: "/admission/anti-ragging" },
        { label: "Payment Procedure", path: "/admission/payment" },
        { label: "Fee refund policy", path: "/admission/fee-refund" },
        { label: "Admission Procedure", path: "/admission/procedure" },
      ],
      linksCol2: [
        { label: "Online Admission Form", path: "/admission/online-form" },
        { label: "Scholarship", path: "/admission/scholarship" },
        { label: "Lateral Entry", path: "/admission/lateral-entry" },
      ],
      image: "/heroSection/HeroBanner3.png",
      desc: "Monad Admission Cell acts as an interface between the students and the Institute, by helping the students to understand the various career options and enhance them to make the right choice. The team at Monad University includes professionals from various backgrounds, who are well equipped to understand the skill set of the students."
    }
  },
];

export const rightNav = [
  { 
    label: "Placements", 
    path: "/placements",
    type: "placements",
    megaMenu: {
      linksCol1: [
        { label: "Our Recruiters", path: "/placements/recruiters" },
        { label: "Contact@ Placement Cell", path: "/placements/contact" },
        { label: "Placement Policy", path: "/placements/policy" },
        { label: "University Toppers", path: "/placements/toppers" },
      ],
      linksCol2: [
        { label: "Student Placement", path: "/placements/student" },
        { label: "Student Testimonial", path: "/placements/testimonial" },
        { label: "Placement Overview", path: "/placements/overview" },
      ],
      image: "/heroSection/HeroBanner4.png",
      desc: "The mission of Training and Placement Cell is to achieve maximum placement for students through dedication, attitude and complete involvement. The T&P cell holds the objective of acquainting the students of the Institute with Industries. The Placement cell organizes and extends services towards collaborative placement activities."
    }
  },
  { 
    label: "Academics", 
    path: "/academics",
    type: "academics",
    megaMenu: {
      linksCol1: [
        { label: "School of Law", path: "/schools/school-of-law" },
        { label: "School of Sports", path: "/schools/school-of-sports" },
        { label: "School of Engineering & Technology", path: "/schools/school-of-engineering-and-technology" },
        { label: "School of Education", path: "/schools/school-of-education" },
        { label: "School of Management and Business Studies", path: "/schools/school-of-management-and-business-studies" },
      ],
      linksCol2: [
        { label: "School of Sciences and Agriculture", path: "/schools/school-of-sciences-and-agriculture" },
        { label: "School of Humanities & Social Sciences", path: "/schools/school-of-humanities-and-social-sciences" },
        { label: "Pharmacy", path: "/schools/school-of-pharmacy" },
      ],
      image: "/heroSection/HeroBanner1.png",
      desc: "Monad University sets the benchmarks of the global education with a system that matches the best of practices, theories, resources and a dynamic semester-based Program Structure created by integrating the traditional syllabus with the latest trends across disciplines to suit the current industry requirements."
    }
  },
  { 
    label: "Research", 
    path: "/research",
    type: "research",
    megaMenu: {
      linksCol1: [
        { label: "International Books", path: "/research/international-books" },
        { label: "International MOUs", path: "/research/international-mous" },
        { label: "Book Chapter", path: "/research/book-chapter" },
        { label: "Award", path: "/research/award" },
        { label: "IIC Cell", path: "/research/iic-cell" },
        { label: "Syllabus for Ph.D Course work", path: "/research/phd-course-work" },
        { label: "Ph.D Ordinance", path: "/research/phd-ordinance" },
      ],
      linksCol2: [
        { label: "Syllabus for Ph.D Entrance Test", path: "/research/phd-entrance-test" },
        { label: "Patents", path: "/research/patents" },
        { label: "Research Publications", path: "/research/publications" },
        { label: "Faculty", path: "/research/faculty" },
        { label: "Ph.D Programme", path: "/research/phd-programme" },
        { label: "Research Overview", path: "/research/overview" },
      ],
      image: "/heroSection/HeroBanner2.png",
      desc: "Research is considered the fulcrum for academic institutions. In order to attain the vision and mission of our University, we offer a research programmes in various disciplines & conduct national conferences / seminars during every academic session."
    }
  }, 
  { label: "Contact Us", path: "/contact" }, 
];