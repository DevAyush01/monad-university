import HeroSlider from "../components/home/HeroSlider";
import WhyChooseUs from "../components/home/WhyChooseUs";
import SchoolsGrid from "../components/home/SchoolsGrid"; 
import CoursesSection from "../components/home/CoursesSection"; 
import PlacementSection from "../components/placements/PlacementSection";
import NewsSection from "../components/home/NewsSection";


export default function Home() {
  return (
    // Mobile par kam padding, desktop par zyada
    <div className="w-full bg-[#f8f9fa] pt-[75px] md:pt-[135px] pb-16">
      
      {/* 1. Hero Slider */}
      <HeroSlider />

      {/* 2. Why Choose Us */}
      <div className="max-w-[1300px] mx-auto px-6 mt-4 md:mt-16 mb-16">
        <WhyChooseUs />
      </div>

      {/* 3. Schools Grid */}
      <SchoolsGrid />

      {/* 4. Courses Section */}
      <div className="w-full">
        <CoursesSection />
      </div>

      {/* 5. Placement Section */}
      <PlacementSection />

      {/* 6. News Section */}
      <NewsSection />
      
    </div>
  );
}