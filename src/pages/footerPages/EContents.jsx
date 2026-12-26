import { Link } from "react-router-dom";
import { FileText, BookOpen } from "lucide-react";

const eContentsData = [
  {
    school: "School of Engineering & Technology",
    departments: [
      {
        name: "Department of Mechanical Engineering",
        faculty: [
          {
            name: "Mr. Vikas Tyagi",
            topics: [
              "Work Design",
              "Productivity Improvement",
              "Casting Process",
              "Non Destructive Testing-BTOE-414 (2)(U1-U5)",
              "Composite Materials-(BTME-312) (U1-U5)",
              "Composite Materials-MTMA-211(2)(U1-U5)",
            ],
          },
          {
            name: "Mr. Santosh Kumar Singh",
            topics: [
              "Refrigeration and Air Conditioning",
              "Properties of Fluids",
              "Fluid Kinematics",
            ],
          },
          {
            name: "Mr. Pradip Kumar",
            topics: ["Automobile Engineering", "Applied Thermodynamics"],
          },
          {
            name: "Mr. Rakesh Yadav",
            topics: [
              "Engine and Working Principle of Four stroke S.I. Engine",
              "Machine Design (Sliding Contact Bearing) (1)",
            ],
          },
        ],
      },
      {
        name: "Department of Electrical & Electronics Engineering",
        faculty: [
          {
            name: "Mr. Chetanya Gupta",
            topics: [
              "Utilization of Electrical Power and Traction",
              "8051 Microprocessors",
              "Conventional and Non-conventional Energy Resources",
              "Electrical Drive",
              "Illumination",
              "Power System Analysis",
              "Speed Torque Conventions and Multi Quadrant Operation",
              "Semiconductor Devices and Applications (ES-211)(U-1,P-1)",
              "Superposition Theorem (BTEE-211)(U-1,P-1)",
              "Magnetic Fields and Circuits (BTEE-213)(U-1,P-2)",
              "Magnetic Fields and Circuits (BTEE-213)(U-1,P-1)",
              "Nature of Loads (BTEE-411)(U-1,P-1)",
              "BJT(ES-211)(U-1,P-3)",
              "Rectifier (ES-211)(U-1,P-2)",
              "BJT (ES-211)(U-1,P-3)",
            ],
          },
          {
            name: "Mr. Pawan Kumar Sharma",
            topics: [
              "Maximum Power Transfer Theorem",
              "Super Position Theorem",
              "Thevenin Theorem",
              "Wiring Materials and Accessories (DIPEE-313)(U-1,P-1)",
              "Wiring Materials and Accessories (DIPEE-313)(U-1,P-2)",
              "Wiring Materials and Accessories (DIPEE-313)(U-1,P-3)",
            ],
          },
        ],
      },
      {
        name: "Department of Computer Science and Applications",
        faculty: [
          { name: "Dr. Deepak Sharma", topics: ["Computer Organization"] },
          { name: "Mr. Hitesh Kansal", topics: ["Transformation", "Disk Scheduling"] },
          { name: "Mr. Jiyaul Mustapha", topics: ["Cryptography & Network Security"] },
          { name: "Mr. Deepak Kumar", topics: ["Data Types in JAVA", "C Programming Language (BCA-112)(U-1)"] },
        ],
      },
      {
        name: "Department of Civil Engineering",
        faculty: [
          {
            name: "Er. Mohd Amir",
            topics: [
              "Building Material",
              "चट्टानें (B.M.C.)",
              "चट्टानों का वर्गीकरण (B.M.C)",
              "चट्टानों का वर्गीकरण-II (B.M.C)",
            ],
          },
          {
            name: "Mr. Raghvendra Singh",
            topics: [
              "Environment Engineering",
              "सिंचाई प्रणालियाँ-Irrigation Engineering",
              "Irrigation Engineering",
              "Earthquake Resistant Design",
            ],
          },
          {
            name: "Mr. Abhishek Rai",
            topics: ["Irrigation and Hydraulic Structure-1"],
          },
          {
            name: "Dr. Rahul Dasgupta",
            topics: [
              "GeoTechnical Engineering-I",
              "GeoTechincal Engineering-II",
              "GeoTechincal Engineering-III",
            ],
          },
        ],
      },
    ],
  },
  {
    school: "School of Humanities & Social Sciences",
    departments: [
      {
        name: "Department of Philosophy",
        faculty: [
          {
            name: "Dr. Soma Das",
            topics: [
              "Possitive Psychology",
              "Audio on Nature of Moral Judgement Object of Moral Judgement",
              "Mechanism for Self-Exploration",
              "Basic Human Aspiration",
              "Content of Value Education",
              "Introduction of Human Values",
              "Basic Guidelines for Value Education",
              "Self- Exploration",
              "Process of Self-Exploration",
              "Process for Value Education",
              "Practical Aspects of Human Values",
              "Need for Value Education",
              "History of Western Philosophy (PHLC-211)(U-1,P-1)",
              "Introduction to Logic, Truth and Validity M.A. I Sem",
              "Audio on Introduction to Logic, Truth and Validity M.A. I Sem",
              "Nature and Scope of Ethics, Moral Precepts M.A. III Sem",
              "Audio on Nature and Scope of Ethics Moral Precepts",
              "Jainism-Syadavada and Anekantvada",
              "anism-Jiva and ajiva,Bondage and Liberation",
            ],
          },
        ],
      },
      {
        name: "Department of English",
        faculty: [
          {
            name: "Mrs. Sangeeta Teotia",
            topics: [
              "Historical Perspective of the Victorian Period",
              "Forms of Prose (BAEN-211)(U-2)",
              "English I (BAEN-111)(U-1)",
              "History of English Literature (BAEN-311)(U-1)",
            ],
          },
        ],
      },
      {
        name: "Department of Library & Information Science",
        faculty: [
          {
            name: "Dr. Jyoti",
            topics: [
              "Library Automation with Impact of ICT on Academic Libraries",
              "United Nations International Scientific Information System (UNISIST)",
              "Union Catalogue (संघ-सूची)",
              "Library and Information Centers (BLIS-111)(U-1)",
              "Library Management (BLIS-112)(U-1,P-1)",
              "Library Management (BLIS-112)(U-1,P-2)",
              "Library Management (BLIS-112)(U-1,P-3)",
              "Library Management (BLIS-112)(U-1,P-4)",
              "Library Classification (BLIS-113-114)(U-1,P-1)",
              "Library Classification (BLIS-113-114)(U-1,P-2)",
              "Library Classification (BLIS-113-114)(U-1,P-3)",
              "Library Classification (BLIS-113-114)(U-1,P-4)",
              "Library Classification (BLIS-113-114)(U-1,P-5)",
              "Library Classification (BLIS-113-114)(U-1,P-6)",
            ],
          },
          {
            name: "Mrs. Jyoti Choudhary",
            topics: [
              "Performance of Libraries and Information Station in Morden Culture",
              "Reference Information Services (BLIS-122)(U-1,P-1)",
            ],
          },
        ],
      },
      {
        name: "Department of Mass Communication",
        faculty: [
          {
            name: "Dr. Dewashish Verma",
            topics: [
              "Communication",
              "Intro to Communication (BAJMC-113) (U-1,P-1)",
              "Socio-Economic & Political Scenario (BAJMC-112) (U-1,P-1)",
              "Development and Communication (BAJMC-211)(U-1,P-1)",
              "Communication Research (MAJMC-211)(U-1)",
            ],
          },
          {
            name: "Mr. Kuldeep Singh",
            topics: [
              "Essentials of Good Writing(BAJMC-111)(U-1,P-1)",
              "Basics of Design and Graphic(BAJMC-114)(U-1,P-1)",
              "Basics of Camera,Lights &Sound(U-1,P-1)",
              "Radio & Journalism & Production(U-1,P-1)",
              "Advertising (MAJMC-212)(U-1)",
            ],
          },
        ],
      },
      {
        name: "Department of Fashion Design",
        faculty: [
          {
            name: "Mr. Ravinder Kumar",
            topics: [
              "Sampling Department in Garment Industry",
              "Cutting Department Work Flow",
            ],
          },
        ],
      },
    ],
  },
  {
    school: "School of Law",
    departments: [
      {
        name: "",
        faculty: [
          {
            name: "Mr. Sanjeev Kumar Nimesh",
            topics: [
              "Transfer To Unborn Person",
              "The Preamble of the Constitution",
              "The Nature of the Indian Constitution",
              "Rule of Law",
              "आईपीसी की धारा 304 बी और साक्ष्य अधिनियम की 113 बी के तहत दहेज मृत्यु",
              "बलात्कार और उसकी सजा",
              "Rape and Punishment",
              "भारत में द्विविवाह",
              "भारत में बालविवाह कानून",
              "Cruelty to married women (U-1,P-1)",
              "Alternative Dispute Resolution (U-1,P-1)",
              "Arbitration law (LLB-212)(U-1,P-2)",
              "Article 12",
              "Attestation",
              "Salient Features and Critique",
              "Special features & object of U.P.Z.A and L.R Act",
            ],
          },
          {
            name: "Mr. Amit Singh",
            topics: [
              "मुस्लिम विवाह से संबंधित कानून",
              "मुस्लिम विधि के स्रोत",
              "Muslim Law",
              "Law of Contact 1st (LLB-116,LLM-211)(U-1)",
              "Pollution and its kinds(LLB-315)(U-1,P-1)",
              "Divorce under Muslim Law",
              "Marriage under Muslim Law 2020",
            ],
          },
          {
            name: "Ms. Rubi",
            topics: [
              "आप निजी रक्षा के अपने अधिकार का किस हद तक उपयोग कर सकते हैं",
              "भारतीय दंड संहिता के तहत दुष्प्रेरण",
              "The Transfer of Property",
              "Immovable,movable,immovable property and Attested,Actionable claim, ,Notice",
              "Law of Tort (LLB-114)(U-1,P-1)",
              "Law of Tort (LLB-114)(U-1,P-2)",
              "Law of Tort (LLB-114)(U-1,P-3)",
              "The Code of Criminal Procedure (LLB-312)(U-1,P-1))",
              "Criminal Procedure Code (LLB-312)(U-1,P-2)",
              "Decree, Judgment and Order under Code of Civil Procedure, 1908.",
              "Introduction and Relevance (2)",
              "Law of Tort (LLB-114)(U-1,P-1)",
              "Personal Capacity Who cannot sued Who cannot be sued",
              "Nuisance and its kinds",
              "Defence against Tortious Liability",
              "Volenti non fit injuria",
              "Trespass",
              "Mental Element in Tort",
              "Legal Damage and Remedies Under Tort",
            ],
          },
          {
            name: "Dr. Parag Garg",
            topics: [
              "चर्वा-तर्क- वितर्क विधि की अवधारणा",
              "शिक्षण की व्याख्यान पद्धति - गुण व दोष",
              "कानूनी शिक्षा",
              "परिकल्पना",
              "शोध का अर्थ और परिभाषा",
              "Crime_Socio Legal_Approaches",
              "Conception of White-Collar Crime (LLM-211)(U-1,P-1)",
              "Indian Approaches to Socio-Economic Offence (LLM-221)(U-1,P-2)",
              "Crime Socio Legal Approaches (LLM-211) (U-1,P-3)",
              "Notion of Privileged Class Deviance (LLM-211) (U-1,P-4)",
              "Judicial Response for Privileged (LLM-211)(U-1,P-5)",
              "Official Deviance Judicial (LLM-211)(U-2,P-1)",
              "Official Deviance legislative (LLM-211)(U-2,P-2)",
              "Official Deviance Bureaucrate (LLM-211)(U-2,P-3)",
              "Professional Deviance Doctors (LLM-211)(U-2,P-4)",
              "Privileged Class Deviance (LLM-211)(U-2,P-5)",
            ],
          },
          {
            name: "Mr. Moolraj Tyagi",
            topics: [
              "Hindu Law",
              "Labour Law ( Industrial Relations )",
              "Labour Problems",
              "Labour Policy in India",
              "Human Rights",
              "Who is Hindu (BAL-112)(U-1,P-2)",
              "Essential Conditions for The Valid Marriage Under Old Hindu Law (LLB-112 &BAL-112)(U-2,P-1)",
              "Trade Union Act 1926 (LLB-213&BAL-471)(U-1,P-3)",
              "Human Right a Legal Right (BAL-593)(U-1,P-2)",
              "Human Rights (BAL-593)(U-1)",
              "Labour Law and practice",
              "Labour Law and practice2",
              "Procedure For The Registration Of A Trade Union",
              "Rights Liabilities And Duties Of The Registered Trade Unions",
            ],
          },
          {
            name: "Mr. Amit Sharma",
            topics: [
              "Interpretation of Statutes and its Rules",
              "Juvenile Delinquency Indian (LLM-213)(U-2,P-1)",
              "The Basic Concept (LLM-213) (U-1)",
              "Drafting Pleading (BALLB-314)(U-1,P-2)",
              "Drafting Pleading (BALLB-314)(U-1,P-1)",
              "Juvenile Delinquency (LLM-213)(U-2)",
              "Juvenile Delinquency (LLM-213)(U-1,P-1)",
              "Hotel Laws (BHMN-314)(U-1)",
              "Hotel Laws (BHMN-314)(U-2,L-2)",
              "Drafting pleading & Conveyancing (BALLB-314)(U-1)",
            ],
          },
          {
            name: "Mr. Amit Choudhary",
            topics: [
              "Legal Method",
              "Fundamental concept of Jurisprudence",
              "Taxation (LLB-214)(U-1,P-1)",
            ],
          },
        ],
      },
    ],
  },
  {
    school: "School of Pharmacy",
    departments: [
      {
        name: "",
        faculty: [
          {
            name: "Dr. Ajit Kiran Kaur",
            topics: [
              "Factors Influencing The Cultivation of Medicinal Plants",
              "Metabolic Pathway (BP-504T)(U-1,P-2)",
              "Metabolic Pathway (BP-504T)(U-1,P-3)",
              "Metabolic Pathway (BP-504T)(U-1,P-4)",
              "Pharmacognosy and Phytochemistry (BP-504T)(U-1,P-1)",
            ],
          },
          {
            name: "Mrs. Garima Gupta",
            topics: [
              "Pharmaceutical Dosages Form",
              "Introduction to Different Dosage Forms (DPH-111)(U-1,P-1)",
              "Pharmaceutical Dosage Forms (DPH-211)(U-1,P-1)",
            ],
          },
          {
            name: "Mr. Shaliender Mishra",
            topics: [
              "Qualitative Tests for Carbonyls; Unknown Carbonyl",
              "Medicinal Chemistry-II (BP-501T)(U-1,P-2)",
              "Medicinal Chemistry-II (BP-501T)(U-1,P-3)",
              "IPC (BP-104T)",
              "Med Chem-II BP-501T unit-3 part-1",
              "Med Chem-II BP-501T Unit-3 part-2",
              "Med Chem-II BP-501T unit-3 part-3",
              "Med chem-II BP-501TUnit-3 part-4 comp",
              "Med Chem-II (Unit-2 Part-1)",
              "Med chem 501T (unit 2 part 2)",
              "BP-501T Unit-1 part-1",
              "BP-501T Unit-1 part-4",
            ],
          },
          {
            name: "Mr. Ranjeet Singh",
            topics: [
              "Sickle Cell Anaemia",
              "Drugs and Cosmetic Act (BP-505T)(U-1,P-1)",
              "Drugs and Cosmetics Act Part-II (BP-505T)(U-1,P-2)",
              "Human Anatomy and Physiology-I U-1 P-1",
              "DETAILED STUDY OF SCHEDULE-U-2 P-1",
            ],
          },
          {
            name: "Ms. Shipra Tyagi",
            topics: [
              "The Human Skeletal System",
              "Hospital and Clinical Pharmacy (DPH-216)(U-1,P-2)",
              "Hospital and Clinical Pharmacy (DPH-216)(U-2,P-2)",
              "Hospital and Clinical Pharmacy (DPH-216)(U-2,P-1)",
              "DPH 216 U-2 (P-2)",
              "DPH-216( U 2, P 3)",
            ],
          },
          {
            name: "Ms. Swati Tyagi",
            topics: [
              "Carbohydrate Metabolism",
              "Concept of Health (DPH-116)(U-1,P-1)",
              "Pharmaceutical Microbiology (BP-303T)(U-1,P-2)",
              "DPH 116",
              "Prokaryotes & Isolation Techniques.",
            ],
          },
          {
            name: "Ms. Pooja Malkani",
            topics: [
              "Respiratory system",
              "Pharmacology and Toxicology (DPH-213)(U-1,P-2)",
              "Pharmacy Practice (BP-703T)(U-1,P-2)",
              "DPH 115 (unit 1 part 1)",
            ],
          },
          {
            name: "Mrs. Rekha Sharma",
            topics: [
              "Rheology",
              "Industrial Pharmacy (BP-502T)(U-1,P-1)",
              "Physical Pharmaceutics (BP-502T)(U-1,P-2)",
              "Pharmaceutucs II (DPH-211)(U-5)",
            ],
          },
          {
            name: "Ms. Tabassum",
            topics: [
              "Organizations of autonomic nervous systems.",
              "Fat and Oils (BP-301T)(U-3)",
              "unit-2 aromatic acids",
              "Unit-2 Part-1 Phenol",
              "Unit-2 Part-2 Aromatic Amines",
            ],
          },
          {
            name: "Mr. Mohit Giri",
            topics: [
              "Anti- Hypertensive Drug",
              "Pharmaceutical Chemistry II (DPH-212)(U-1,P-1)",
              "Pharmaceutical Chemistry II (DPH-212)(U-1,P-2)",
            ],
          },
          {
            name: "Mr. Piyush Chahal",
            topics: [
              "IMA(BP-701)(U-1 P-1)UV",
              "IMA (BP-701)(U-1 P-2)UV",
              "IMA(BP-701) (U-1P-3)Fluorimetry",
            ],
          },
          {
            name: "Ms. Anjali Singh",
            topics: [
              "Drugsacting on Cardiovascular System (BP-503T)(U-1,P-1)",
              "NDDS (BP-704T)(U-1,P-1)",
              "DSBM (DPH-215)(U-1,P-1)",
              "DSBM (DPH-215)(U-1,P-2)",
              "Unit 2 part 1 Pharmacology II",
              "Unit 2 part 2 Pharmacology II",
              "Unit 2 part 3 Pharmacology II",
            ],
          },
          {
            name: "Mr. Anil Kumar",
            topics: [
              "Historical background and development of profession of Pharmacy",
              "Pilot plant scale up techniques",
              "Pilot plant scale up techniques u1",
              "Technology development and Transfer",
            ],
          },
          {
            name: "Ms. Uma",
            topics: [
              "Antibiotic",
              "Posology",
              "Pharmaceutical Analysis Unit 1",
              "Pharma Chem 2nd hypnotic & Sedative and Tranquilizers",
            ],
          },
          {
            name: "Ms. Narjis Fatma",
            topics: ["Size Reduction"],
          },
        ],
      },
    ],
  },
  {
    school: "School of Management",
    departments: [
      {
        name: "",
        faculty: [
          {
            name: "Dr. Sanjeev Kumar Singh",
            topics: [
              "Business laws",
              "Business Values and Ethics-TQM",
              "Law of Contract",
              "Discharge by Impossibility of performance and Frustration",
              "Discharge By Lapse of Time",
              "Legal and Business Environment Persons of Unsound Mind",
              "Discharge of a Contract",
              "Contract of Indemnity",
              "Proposal or Offer And Acceptance",
              "The Position of a Person of Unsound Mind",
              "Lawful Consideration",
              "Liability of Surety",
              "Free Consent",
              "Contract of Guarantee",
              "Classification of contracts",
              "Breach of Contract",
              "Industrial Relations State Role",
              "International Labour Organistaion MBA III",
              "Objectives of Industrial Relations",
              "Nature of Industrial Relations",
              "Concept of Industrial Relations",
              "Research Methodology",
              "Nature, Steps, Importance of Research.pdf",
              "Objectives,types and features research",
              "Research Design",
              "Features factors of Research design",
              "Introduction to Research (U-1,P-1)",
              "Human Resource Management (U-1,P-1)",
              "Research Design and Research Problem (MBA-211) (U-1,P-2)",
              "Strategic Management (MBA-212-H)(U-1,P-2)",
              "Trade Unionism (MBA-213-H) (U-2,P-1)",
              "Human Resource Planning ((MBA-212H)(U-2,P-1)",
              "Agricultural Marketing And Cooperation (BSCAG-216)(U-1,P-1)",
            ],
          },
          {
            name: "Ms. Avneet Kaur",
            topics: [
              "Introduction to Accounting",
              "Introduction to Financial Management",
              "Organisational Behaviour",
              "Principle of Marketing",
              "Interpersonal Behaviour (BBA-212)(U-2,P-1)",
              "Indian financial system (MBA-214-F)(U-1)",
              "Service Marketing (MBA-213-M)(U-1,P-1)",
              "Leadership (MBA-215-H)(U-1)",
            ],
          },
          {
            name: "Mr. Nitish Kumar",
            topics: ["Recruitment and Selection Process in HRM"],
          },
          {
            name: "Dr. Deepanshu Agarwal",
            topics: [
              "Entrepreneurship Development",
              "TQM (BTOE-414(1) (U-1)",
            ],
          },
        ],
      },
      {
        name: "Department of Hotel Management",
        faculty: [
          {
            name: "Mr. Sushant Sharma",
            topics: [
              "Aandhra Pradesh Cuisine",
              "World famous Wine Producing Countries",
              "Organizational Structure of Bar",
              "Food & Beverage Managament",
              "Types of Bar",
              "Layout of various bar",
              "Foreign Cuisine-Chinese Cuisine (BHMN-414-5)(U-1,P-1)",
              "Cuisine of Kashmir (BHMN-311) (U-1,P-1)",
              "Food & Beverage Service Management -I (BHMN-312) (U-1,P-1)",
              "Housekeeping Supervision (BHMN-313)(U-1,P-1)",
            ],
          },
        ],
      },
    ],
  },
  {
    school: "School of Agriculture and Applied Sciences",
    departments: [
      {
        name: "Department of Agriculture",
        faculty: [
          {
            name: "Dr. Partap Singh",
            topics: [
              "Seed Technology",
              "Non-Insect Pests, Pests of Farm Animals and Plant Disease Vectors",
              "Crop Disease and Their Management",
              "Plant Breeding",
              "Genetics",
              "Crop Disease and Their Management (BSCAG-317)(U-2)",
              "Management and Families of Mites (BSCAG-416)(U-2)",
              "Principles of Genetics (BSCAG-113)(U-2)",
            ],
          },
          {
            name: "Mr. Rajeev Kumar",
            topics: [
              "Cultivation of Wheat Crop",
              "Cultivation of Maize Crop",
              "Importance of Agronomy",
              "Crop and their Classification",
              "Communication Meaning, Purpose and Nature",
              "Weed-Classification of Weeds",
              "Soil Fertility Concept",
              "Cultivation of Rice Crop",
              "Saline and Sodic Soil",
              "System of Rice Intensification",
              "Cultivation of Basmati Rice",
              "Rice Ratooning Management Practices",
              "Components of Communication Process",
              "Agronomic Classification of Crops",
              "Cereals and Millets",
              "Cereals- Importance and Characters",
              "Pseudocereals and Millets",
              "Special Classification of Crops",
              "Soil Fertility (BSCAG-315) (U-1)",
              "Essential Plant Nutrients (BSCAG-315) (U-2)",
              "Cultivation of Sorghum Crop (BSCAG-211)(U-1,P-3)",
              "Pulses Crops (BSCAG-211)(U-1,P-4)",
              "Cultivation of Redgram Crop (BSCAG-211)(U-1,P-5)",
              "Mechanism of Nutrient Absorption and Soil Fertility Evaluation (BSCAG-315)(U-3,P-1)",
              "Audio on Visual Aids (BSCAG-415)(U-1,P-3)",
              "Extension Teaching Methods (BSCAG-415)(U-1,P-4)",
              "Diffusion and Adoption of Innovations (BSCAG-415)(U-2)",
              "Cultivation of Sorghum and Bajra (BSCAG-211)(U-1,P-6)",
              "Principles and methods of weed control (BSCAG-311)(U-2)",
            ],
          },
          {
            name: "Mr. Sharwan Kumar",
            topics: [
              "Method of Irrigation",
              "Farm Power and Farm Mechanization Introduction",
              "Mechanization at a Glance Limiting Factors and Suggestion",
              "Scope and Benefits of Farm Mechanization",
              "Farm Power and Machinery (BSCAG-215) (U-2,P-1)",
              "Post Harvest Mgmt. & Preservation of Fruits & Vegetables (BSCAG-414)(U-1)",
              "Soil and Water Conservation (BSCAG-214),(U-1)",
              "Physical properties of Soil and their (BSCAG-214),(U-2)",
              "Land Use and Capability Classification (BSCAG-214),(U-3)",
              "Soil Erosion and its Types (BSCAG-214),(U-5)",
            ],
          },
          {
            name: "Mr. Santosh Kumar",
            topics: [
              "Importance and scope of Medicinal, Aromatic and Plants and Spices",
              "Cultivation of Mentha Crop (BSCAG-313)(U-2)",
              "Importance and Scope of Medicinal, Aromatic (BSCAG-313)(U-1)",
              "Cultivation of Redgram Crop (BSCAG-211)(U-1,P-5)",
              "Cultivation of Citronella Crop (BSCAG-313)(U-3)",
              "Cultivation of Vetiver Crop (BSCAG-313)(U-3)",
              "Cultivation of Ocimum Crop (BSCAG-313)(U-2,P-4)",
              "Cultivation of Rauvolfia (Sarpgandha) (BSCAG-313)(U-2,P-5)",
            ],
          },
        ],
      },
      {
        name: "Department of Chemistry",
        faculty: [
          {
            name: "Dr. Sourabhi Dutta",
            topics: [
              "Stereochemistry",
              "Nuclear Chemistry",
              "VSEPR Theory (MCHE-111)(U-1,P-1)",
              "Polymer Chemistry (MCHE-212)(U-1)",
              "Metal-ligand complexes (CHE-311)(U-1)",
              "Gaseous State Physical Chemistry (CHE-112)(U-1)",
            ],
          },
          {
            name: "Dr. Monika Tyagi",
            topics: [
              "Halo and Hydroxy Acids",
              "Global Warming",
              "Acid Rain",
              "Application of IR Spectroscopy",
              "Elementary Quantum Mechanics (part-1)",
            ],
          },
        ],
      },
    ],
  },
];

// Mismatch wali files ke liye overrides (topic name → actual filename)
const pdfOverrides = {
  "Refrigeration and Air Conditioning": "refrigeration.pdf",
  "Non Destructive Testing-BTOE-414 (2)(U1-U5)": "magnetic-particle-testing-u-1.pdf",
  "Composite Materials-MTMA-211(2)(U1-U5)": "composite-materials-mtma-211-u-1.pdf",
  "Introduction to Logic, Truth and Validity M.A. I Sem": "e-content-m-a-i-sem.pdf",
  "Nature and Scope of Ethics, Moral Precepts M.A. III Sem": "e-content-m-a-iii-sem.pdf",
  "Historical Perspective of the Victorian Period": "write-up-on-victorian-age.pdf",
  "Library Automation with Impact of ICT on Academic Libraries": "library-automation-with-impact-of-ict-on-academic-libraries-converted.pdf",
  "Performance of Libraries and Information Station in Morden Culture": "performance-of-libraries-and-information-station-in-morden-culture-converted.pdf",
  "Transfer To Unborn Person": "टू-अनबॉर्न-पर्सन.pdf",
  "Business Values and Ethics-TQM": "e-contents-business-values-and-ethics-topic-tqm.pdf",
  "Carbohydrate Metabolism": "carbohydrate.pdf",
  "Size Reduction": "new-doc.pdf",
  "Introduction to Different Dosage Forms (DPH-111)(U-1,P-1)": "intoduction-to-different-dosage-forms-dph-111-u-1-p-1.pdf",
  "IMA(BP-701) (U-1P-3)Fluorimetry": "ima-bp-701-u-1p-3-fluorimentry.pdf",
  "History of Western Philosophy (PHLC-211)(U-1,P-1)": "history-of-western-philosophy-phlc-211-u-1-p-1.pdf",
  "Crime_Socio Legal_Approaches": "crime-sociolegal-approaches.pdf",
  "Juvenile Delinquency Indian (LLM-213)(U-2,P-1)": "juvenile-deliquency-indian-llm-213-u-2-p-1.pdf",
  "Juvenile Delinquency (LLM-213)(U-2)": "juvenile-deliquency-llm-213-u-2.pdf",
  "Notion of Privileged Class Deviance (LLM-211) (U-1,P-4)": "notion-of-privileged-class-deviance-llm-211-u-1-p-4.pdf",
  "Conception of White-Collar Crime (LLM-211)(U-1,P-1)": "conception-of-white-collar-crime-llm-211-u-1-p-1.pdf",
  "Indian Approaches to Socio-Economic Offence (LLM-221)(U-1,P-2)": "indian-approaches-to-socio-economic-offence-llm-221-u-1-p-2.pdf",
  "Crime Socio Legal Approaches (LLM-211) (U-1,P-3)": "crime-socio-legal-approaches-llm-211-u-1-p-3.pdf",
  "Judicial Response for Privileged (LLM-211)(U-1,P-5)": "judicial-response-for-privileged-llm-211-u-1-p-5.pdf",
  "Official Deviance Judicial (LLM-211)(U-2,P-1)": "official-deviance-judicial-llm-211-u-2-p-1.pdf",
  "Official Deviance legislative (LLM-211)(U-2,P-2)": "official-deviance-legislative-llm-211-u-2-p-2.pdf",
  "Official Deviance Bureaucrate (LLM-211)(U-2,P-3)": "official-deviance-bureaucrate-llm-211-u-2-p-3.pdf",
  "Professional Deviance Doctors (LLM-211)(U-2,P-4)": "professional-deviance-doctors-llm-211-u-2-p-4.pdf",
  "Trade Union Act 1926 (LLB-213&BAL-471)(U-1,P-3)": "trade-union-act-1926-llb-213-bal-471-u-1-p-3.pdf",
  "Human Right a Legal Right (BAL-593)(U-1,P-2)": "human-right-a-legal-right-bal-593-u-1-p-2.pdf",
  "Human Rights (BAL-593)(U-1)": "human-rights-bal-593-u-1.pdf",
  "Essential Conditions for The Valid Marriage Under Old Hindu Law (LLB-112 &BAL-112)(U-2,P-1)": "essential-conditions-for-the-valid-marriage-llb-112-bal-112-u-2-p-1.pdf",
  "Rights Liabilities And Duties Of The Registered Trade Unions": "registered-trade-unions.pdf",
  "Drafting Pleading (BALLB-314)(U-1,P-1)": "drafting-pleading-ballb-314-u-1-p-1.pdf",
  "Drafting Pleading (BALLB-314)(U-1,P-2)": "drafting-pleading-ballb-314-u-1-p-2.pdf",
  "Drafting pleading & Conveyancing (BALLB-314)(U-1)": "drafting-pleading-conveyancing-ballb-314-u-1.pdf",
  "Hotel Laws (BHMN-314)(U-1)": "hotel-laws-bhmn-314-u-1.pdf",
  "Hotel Laws (BHMN-314)(U-2,L-2)": "hotel-laws-bhmn-314-u-2-l-2.pdf",
};

const getPdfUrl = (topic) => {
  if (pdfOverrides[topic]) {
    return `/econtent-pdfs/${pdfOverrides[topic]}`;
  }
  const cleanName = topic
    .toLowerCase()
    .replace(/[^a-z0-9\u0900-\u097F]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-+/g, "-");
  return `/econtent-pdfs/${cleanName}.pdf`;
};

export default function EContents() {
  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[50vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1600&auto=format&fit=crop"
              alt="E-Contents For Students"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Study Material
              </span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-tight mb-4">
                E-Contents For Students
              </h1>
              <p className="text-white/80 text-[15px]">
                Access course-wise study material, notes and resources uploaded by faculty.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT BOX === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">

          {eContentsData.map((schoolBlock, sIdx) => (
            <div key={sIdx} className="mb-14 last:mb-0">
              
              {/* School Name */}
              <div className="flex items-center gap-3 border-b border-gray-100 pb-3 mb-6">
                <div className="bg-orange-50 text-[#e87a24] p-2 rounded-lg">
                  <BookOpen size={22} />
                </div>
                <h2 className="text-2xl md:text-[28px] font-serif font-medium text-[#e87a24]">
                  {schoolBlock.school}
                </h2>
              </div>

              {schoolBlock.departments.map((dept, dIdx) => (
                <div key={dIdx} className="mb-10 last:mb-0">
                  
                  {dept.name && (
                    <h3 className="text-[18px] font-bold text-gray-800 mb-4">
                      {dept.name}
                    </h3>
                  )}

                  {dept.faculty.map((teacher, tIdx) => (
                    <div key={tIdx} className="mb-6 last:mb-0">
                      <p className="text-[#0073aa] font-medium text-[15px] mb-2">
                        {teacher.name}
                      </p>

                      <ul className="list-disc pl-6 space-y-1.5 text-[14px] text-gray-700">
                        {teacher.topics.map((topic, topIdx) => (
                          <li key={topIdx} className="leading-relaxed">
                            <a
                              href={getPdfUrl(topic)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:text-[#e87a24] hover:underline transition-colors"
                              title={`Open: ${topic}`}
                            >
                              {topic}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                </div>
              ))}

            </div>
          ))}

        </div>
      </div>
    </div>
  );
}