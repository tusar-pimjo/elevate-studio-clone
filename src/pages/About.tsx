import AboutUsSection from "../components/about/AboutUsSection";
import { usp } from "../components/about/data";
import HeroSection from "../components/about/HeroSection";
import USPSection from "../components/shared/USPSection";

export default function AboutPage() {
  return (
    <div className="bg-white">
      <HeroSection />
      <AboutUsSection />
      <USPSection usp={usp} className="*:py-10 md:*:py-16 lg:*:py-20" />
    </div>
  );
}
