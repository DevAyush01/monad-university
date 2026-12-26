import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import ProChancellor from "./pages/ProChancellor";
import ViceChancellor from "./pages/ViceChancellor";
import AcademicCouncil from "./pages/AcademicCouncil";
import Registrar from "./pages/Registrar";
import VisionMission from "./pages/VisionMission";
import GuidingPhilosophy from "./pages/GuidingPhilosophy";
import Programs from "./pages/Programs";
import Contact from "./pages/Contact";
import AntiRagging from "./pages/AntiRagging";
import PaymentProcedure from "./pages/PaymentProcedure";
import AdmissionProcedure from "./pages/AdmissionProcedure";
import OnlineAdmissionForm from "./pages/OnlineAdmissionForm";
import InternationalAdmissions from "./pages/InternationalAdmissions";

// About pages
import Ombudsperson from "./pages/Ombudsperson";
import Act from "./pages/Act";
import Statutes from "./pages/Statutes";
import ControllerOfExamination from "./pages/ControllerOfExamination";
import GoverningBody from "./pages/GoverningBody";
import ExecutiveCouncil from "./pages/ExecutiveCouncil";
import MES from "./pages/MES";
import GovernmentRecognition from "./pages/GovernmentRecognition";

// life monad
import CasteBasedDiscrimination from "./pages/lifemonad/CasteBasedDiscrimination";
import Careers from "./pages/lifemonad/Careers";
import StudentGrievance from "./pages/lifemonad/StudentGrievance";
import GenderChampion from "./pages/lifemonad/GenderChampion";
import Covid19Cell from "./pages/lifemonad//Covid19Cell";
import WomenGrievanceCell from "./pages/lifemonad/WomenGrievanceCell";
import LectureRooms from "./pages/lifemonad/LectureRooms";
import Auditorium from "./pages/lifemonad/Auditorium";
import ComputerLabs from "./pages/lifemonad/ComputerLabs";
import SportsActivities from "./pages/lifemonad/SportsActivities";

//admissions
import Scholarship from "./pages/admissions/Scholarship";
import LateralEntry from "./pages/admissions/LateralEntry";
import FeeRefundPolicy from "./pages/admissions/FeeRefundPolicy";

//placements
import ContactPlacement from "./pages/placement/ContactPlacement";
import PlacementPolicy from "./pages/placement/PlacementPolicy";
import PlacementOverview from "./pages/placement/PlacementOverview";
import OurRecruiters from "./pages/placement/OurRecruiters";
import UniversityToppers from "./pages/placement/UniversityToppers";
import Testimonials from "./pages/placement/Testimonials";

//research
import InternationalBooks from "./pages/research/InternationalBooks";
import InternationalMOUs from "./pages/research/InternationalMOUs";
import BookChapter from "./pages/research/BookChapter";
import Award from "./pages/research/Award";
import IICCell from "./pages/research/IICCell";
import PhdOrdinance from "./pages/research/PhdOrdinance";

import Patents from "./pages/research/Patents";
import ResearchPublications from "./pages/research/ResearchPublications";
import PhdProgramme from "./pages/research/PhdProgramme";

//footer pages
import RTI from "./pages/footerPages/RTI";
import ExaminationOrdinance from "./pages/footerPages/ExaminationOrdinance";
import FormatPublicSelfDisclosure from "./pages/footerPages/FormatPublicSelfDisclosure";
import UpdateNormsUGC from "./pages/footerPages/UpdateNormsUGC";
import HealthSafety from "./pages/footerPages/HealthSafety";
import TermsConditions from "./pages/footerPages/TermsConditions";
import PrivacyPolicy from "./pages/footerPages/PrivacyPolicy";
import FAQs from "./pages/footerPages/FAQs";
import BankingFacilities from "./pages/footerPages/BankingFacilities";
import FitIndia from "./pages/footerPages/FitIndia";
import Cafeteria from "./pages/lifemonad/Cafeteria";
import BoysHostelWarden from "./pages/footerPages/BoysHostelWarden";
import EContents from "./pages/footerPages/EContents";

//nep footer
import ActivityClubCell from "./pages/nep/ActivityClubCell";
import IAISDCell from "./pages/nep/IAISDCell";
import ILCACell from "./pages/nep/ILCACell";
import CDASSEDGS from "./pages/nep/CDASSEDGS";
import IDPCell from "./pages/nep/IDPCell";
import MCCell from "./pages/nep/MCCell";
import OELMSCell from "./pages/nep/OELMSCell";
import TeachersReSkillingCell from "./pages/nep/TeachersReSkillingCell";
import ISCCell from "./pages/nep/ISCCell";
import EqualOpportunitiesCell from "./pages/nep/EqualOpportunitiesCell";
import InternalComplaintsCommittee from "./pages/nep/InternalComplaintsCommittee";
import Swayam from "./pages/nep/Swayam";
import AdmissionGuidelines from "./pages/nep/AdmissionGuidelines";
import IQACCell from "./pages/nep/IQACCell";
import StudentPlacement from "./components/placements/StudentPlacement";
import Faculties from "./pages/research/Faculties";
import ResearchOverview from "./pages/research/ResearchOverview";



//school academics 
import SchoolOfLaw from "./pages/schools/SchoolOfLaw";
import SchoolOfLawLayout from "./pages/schools/SchoolOfLawLayout";
import {
  AboutContent,
  DeanContent,
  VisionContent,
  ProgrammesContent,
  DepartmentsContent,
  PhotoGalleryContent,
  VideoGalleryContent,
} from "./pages/schools/SchoolOfLawContent";

import SchoolOfSports, { SchoolOfSportsLayout, SportsAbout, SportsDean, SportsVision, SportsProgrammes, SportsDepartments, SportsPhotoGallery, SportsVideoGallery } from "./pages/schools/SchoolOfSports";

import SchoolOfEngineering, { SchoolOfEngineeringLayout, EngineeringAbout, EngineeringDean, EngineeringVision, EngineeringProgrammes, EngineeringDepartments, EngineeringPhotoGallery, EngineeringVideoGallery } from "./pages/schools/SchoolOfEngineering";

import SchoolOfEducation, { SchoolOfEducationLayout, EducationAbout, EducationDean, EducationVision, EducationProgrammes, EducationDepartments, EducationPhotoGallery, EducationVideoGallery } from "./pages/schools/SchoolOfEducation";

import SchoolOfManagement, { SchoolOfManagementLayout, ManagementAbout, ManagementDean, ManagementVision, ManagementProgrammes, ManagementDepartments, ManagementPhotoGallery, ManagementVideoGallery } from "./pages/schools/SchoolOfManagement";

import SchoolOfScienceAgriculture, { SchoolOfScienceAgricultureLayout, ScienceAbout, ScienceDean, ScienceVision, ScienceProgrammes, ScienceDepartments, SciencePhotoGallery, ScienceVideoGallery } from "./pages/schools/SchoolOfScienceAgriculture";

import SchoolOfHumanities, { SchoolOfHumanitiesLayout, HumanitiesAbout, HumanitiesDean, HumanitiesVision, HumanitiesProgrammes, HumanitiesDepartments, HumanitiesPhotoGallery, HumanitiesVideoGallery } from "./pages/schools/SchoolOfHumanities";

import SchoolOfPharmacy, { SchoolOfPharmacyLayout, PharmacyAbout, PharmacyDean, PharmacyVision, PharmacyProgrammes, PharmacyDepartments, PharmacyPhotoGallery, PharmacyVideoGallery } from "./pages/schools/SchoolOfPharmacy";
import Assignments from "./pages/footerPages/Assignments";
import Library from "./pages/Library";
import AdmissionPopup from "./components/AdmissionPopup";


function App() {
  return (
    <BrowserRouter>
      <AdmissionPopup/>
      <Routes>
        {/* Layout sabhi pages ko wrap karega */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          {/* Jab aap aage naye pages banayenge, unhe yahan add karenge */}
          {/* <Route path="/about" element={<About />} /> */}
          {/* <Route path="/admission" element={<Admission />} /> */}
          {/* Agar koi galat URL daale to usko bhi Home par bhej do */}
          

          <Route path="/library" element={<Library />} />
          <Route path="/about" element={<About />} />
          <Route path="/about/pro-chancellor" element={<ProChancellor />} />
          <Route path="/about/vice-chancellor" element={<ViceChancellor />} />
          <Route path="/about/academic-council" element={<AcademicCouncil />} />
          <Route path="/about/registrar" element={<Registrar />} />
          <Route path="/about/vision-mission" element={<VisionMission />} />
          <Route path="/about/philosophy" element={<GuidingPhilosophy />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admission/anti-ragging" element={<AntiRagging />} />
          <Route path="/admission/payment" element={<PaymentProcedure />} />
          <Route path="/admission/procedure" element={<AdmissionProcedure />} />
          <Route
            path="/admission/online-form"
            element={<OnlineAdmissionForm />}
          />
          <Route
            path="/international-admissions"
            element={<InternationalAdmissions />}
          />
          {/* about pages  */}
          <Route path="/about/ombudsperson" element={<Ombudsperson />} />
          <Route path="/about/act" element={<Act />} />
          <Route path="/about/statutes" element={<Statutes />} />
          <Route path="/about/coe" element={<ControllerOfExamination />} />
          <Route path="/about/governing-body" element={<GoverningBody />} />
          <Route
            path="/about/executive-council"
            element={<ExecutiveCouncil />}
          />
          <Route path="/about/mes" element={<MES />} />
          <Route
            path="/about/recognition"
            element={<GovernmentRecognition />}
          />
          {/* life monad  */}
          <Route
            path="/life/caste-discrimination"
            element={<CasteBasedDiscrimination />}
          />
          <Route path="/life/careers" element={<Careers />} />
          <Route path="/life/sgrc" element={<StudentGrievance />} />
          <Route path="/life/gender-champion" element={<GenderChampion />} />
          <Route path="/life/covid-19" element={<Covid19Cell />} />
          <Route path="/life/wgc" element={<WomenGrievanceCell />} />
          <Route path="/life/lecture-rooms" element={<LectureRooms />} />
          <Route path="/life/auditorium" element={<Auditorium />} />
          <Route path="/life/computer-labs" element={<ComputerLabs />} />
          <Route path="/life/sports" element={<SportsActivities />} />
          {/* admissions */}
          <Route path="/admission/scholarship" element={<Scholarship />} />
          <Route path="/admission/lateral-entry" element={<LateralEntry />} />
          <Route path="/admission/fee-refund" element={<FeeRefundPolicy />} />
          //placements
          <Route path="/placements/contact" element={<ContactPlacement />} />
          <Route path="/placements/policy" element={<PlacementPolicy />} />
          <Route path="/placements/overview" element={<PlacementOverview />} />
          <Route path="/placements/recruiters" element={<OurRecruiters />} />
          <Route path="/placements/toppers" element={<UniversityToppers />} />
          <Route path="/placements/testimonial" element={<Testimonials />} />
          <Route path="/placements/student" element={<StudentPlacement />} />
          //research
          <Route
            path="/research/international-books"
            element={<InternationalBooks />}
          />
          <Route
            path="/research/international-mous"
            element={<InternationalMOUs />}
          />
          <Route path="/research/book-chapter" element={<BookChapter />} />
          <Route path="/research/award" element={<Award />} />
          <Route path="/research/iic-cell" element={<IICCell />} />
          <Route path="/research/phd-ordinance" element={<PhdOrdinance />} />
          <Route path="/research/patents" element={<Patents />} />
          <Route
            path="/research/publications"
            element={<ResearchPublications />}
          />
          <Route path="/research/phd-programme" element={<PhdProgramme />} />
          <Route path="/research/faculty" element={<Faculties />} />
          <Route path="/research/overview" element={<ResearchOverview />} />










          //footer pages
          <Route path="/rti" element={<RTI />} />
          <Route
            path="/examination-ordinance"
            element={<ExaminationOrdinance />}
          />
          <Route
            path="/public-self-disclosure"
            element={<FormatPublicSelfDisclosure />}
          />
          <Route path="/ugc-norms" element={<UpdateNormsUGC />} />
          <Route path="/health-safety" element={<HealthSafety />} />
          <Route path="/terms-conditions" element={<TermsConditions />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/admission/faqs" element={<FAQs />} />
          <Route path="/life/banking" element={<BankingFacilities />} />
          <Route path="/life/fit-india" element={<FitIndia />} />
          <Route path="/life/hostel-warden" element={<BoysHostelWarden />} />
          <Route path="/life/cafeteria" element={<Cafeteria />} />
          <Route path="/e-contents" element={<EContents />} />
          <Route path="/assignments" element={<Assignments />} />



          //nep
          <Route path="/nep/activity-club" element={<ActivityClubCell />} />
          <Route path="/nep/iaisd" element={<IAISDCell />} />
          <Route path="/nep/ilca" element={<ILCACell />} />
          <Route path="/nep/cdas-sedgs" element={<CDASSEDGS />} />
          <Route path="/nep/idp" element={<IDPCell />} />
          <Route path="/nep/mc" element={<MCCell />} />
          <Route path="/nep/oe-lms" element={<OELMSCell />} />
          <Route
            path="/nep/teachers-reskilling"
            element={<TeachersReSkillingCell />}
          />
          <Route path="/nep/isc" element={<ISCCell />} />
          <Route
            path="/nep/equal-opportunities"
            element={<EqualOpportunitiesCell />}
          />
          <Route path="/nep/swayam" element={<Swayam />} />
          <Route
            path="/nep/internal-complaints"
            element={<InternalComplaintsCommittee />}
          />
          <Route path="/nep/iqac" element={<IQACCell />} />
          <Route
            path="/nep/admission-guidelines"
            element={<AdmissionGuidelines />}
          />

       //academics 
      {/* Main Page — bilkul purana, bina sidebar */}
<Route path="/schools/school-of-law" element={<SchoolOfLaw />} />

{/* Inner Pages — sidebar layout ke saath */}
<Route path="/schools/school-of-law" element={<SchoolOfLawLayout />}>
  <Route path="about" element={<AboutContent />} />
  <Route path="dean" element={<DeanContent />} />
  <Route path="vision" element={<VisionContent />} />
  <Route path="programmes" element={<ProgrammesContent />} />
  <Route path="departments" element={<DepartmentsContent />} />
  <Route path="photo-gallery" element={<PhotoGalleryContent />} />
  <Route path="video-gallery" element={<VideoGalleryContent />} />
</Route>



{/* ===== School of Sports ===== */}
<Route path="/schools/school-of-sports" element={<SchoolOfSports />} />
<Route path="/schools/school-of-sports" element={<SchoolOfSportsLayout />}>
  <Route path="about" element={<SportsAbout />} />
  <Route path="dean" element={<SportsDean />} />
  <Route path="vision" element={<SportsVision />} />
  <Route path="programmes" element={<SportsProgrammes />} />
  <Route path="departments" element={<SportsDepartments />} />
  <Route path="photo-gallery" element={<SportsPhotoGallery />} />
  <Route path="video-gallery" element={<SportsVideoGallery />} />
</Route>

{/* ===== School of Engineering ===== */}
<Route path="/schools/school-of-engineering-and-technology" element={<SchoolOfEngineering />} />
<Route path="/schools/school-of-engineering-and-technology" element={<SchoolOfEngineeringLayout />}>
  <Route path="about" element={<EngineeringAbout />} />
  <Route path="dean" element={<EngineeringDean />} />
  <Route path="vision" element={<EngineeringVision />} />
  <Route path="programmes" element={<EngineeringProgrammes />} />
  <Route path="departments" element={<EngineeringDepartments />} />
  <Route path="photo-gallery" element={<EngineeringPhotoGallery />} />
  <Route path="video-gallery" element={<EngineeringVideoGallery />} />
</Route>

{/* ===== School of Education ===== */}
<Route path="/schools/school-of-education" element={<SchoolOfEducation />} />
<Route path="/schools/school-of-education" element={<SchoolOfEducationLayout />}>
  <Route path="about" element={<EducationAbout />} />
  <Route path="dean" element={<EducationDean />} />
  <Route path="vision" element={<EducationVision />} />
  <Route path="programmes" element={<EducationProgrammes />} />
  <Route path="departments" element={<EducationDepartments />} />
  <Route path="photo-gallery" element={<EducationPhotoGallery />} />
  <Route path="video-gallery" element={<EducationVideoGallery />} />
</Route>


{/* ===== School of Management ===== */}
<Route path="/schools/school-of-management-and-business-studies" element={<SchoolOfManagement />} />
<Route path="/schools/school-of-management-and-business-studies" element={<SchoolOfManagementLayout />}>
  <Route path="about" element={<ManagementAbout />} />
  <Route path="dean" element={<ManagementDean />} />
  <Route path="vision" element={<ManagementVision />} />
  <Route path="programmes" element={<ManagementProgrammes />} />
  <Route path="departments" element={<ManagementDepartments />} />
  <Route path="photo-gallery" element={<ManagementPhotoGallery />} />
  <Route path="video-gallery" element={<ManagementVideoGallery />} />
</Route>

{/* ===== School of Science & Agriculture ===== */}
<Route path="/schools/school-of-sciences-and-agriculture" element={<SchoolOfScienceAgriculture />} />
<Route path="/schools/school-of-sciences-and-agriculture" element={<SchoolOfScienceAgricultureLayout />}>
  <Route path="about" element={<ScienceAbout />} />
  <Route path="dean" element={<ScienceDean />} />
  <Route path="vision" element={<ScienceVision />} />
  <Route path="programmes" element={<ScienceProgrammes />} />
  <Route path="departments" element={<ScienceDepartments />} />
  <Route path="photo-gallery" element={<SciencePhotoGallery />} />
  <Route path="video-gallery" element={<ScienceVideoGallery />} />
</Route>

{/* ===== School of Humanities ===== */}
<Route path="/schools/school-of-humanities-and-social-sciences" element={<SchoolOfHumanities />} />
<Route path="/schools/school-of-humanities-and-social-sciences" element={<SchoolOfHumanitiesLayout />}>
  <Route path="about" element={<HumanitiesAbout />} />
  <Route path="dean" element={<HumanitiesDean />} />
  <Route path="vision" element={<HumanitiesVision />} />
  <Route path="programmes" element={<HumanitiesProgrammes />} />
  <Route path="departments" element={<HumanitiesDepartments />} />
  <Route path="photo-gallery" element={<HumanitiesPhotoGallery />} />
  <Route path="video-gallery" element={<HumanitiesVideoGallery />} />
</Route>

{/* ===== School of Pharmacy ===== */}
<Route path="/schools/school-of-pharmacy" element={<SchoolOfPharmacy />} />
<Route path="/schools/school-of-pharmacy" element={<SchoolOfPharmacyLayout />}>
  <Route path="about" element={<PharmacyAbout />} />
  <Route path="dean" element={<PharmacyDean />} />
  <Route path="vision" element={<PharmacyVision />} />
  <Route path="programmes" element={<PharmacyProgrammes />} />
  <Route path="departments" element={<PharmacyDepartments />} />
  <Route path="photo-gallery" element={<PharmacyPhotoGallery />} />
  <Route path="video-gallery" element={<PharmacyVideoGallery />} />
</Route>




<Route path="*" element={<Home />} />





        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
