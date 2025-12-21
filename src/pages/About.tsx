import AboutUsSection from "../components/about/AboutUsSection";
import Achievements from "../components/about/Achievements";
import { usp } from "../components/about/data";
import HeroSection from "../components/about/HeroSection";
import TeamSection from "../components/about/TeamSection";
import USPSection from "../components/shared/USPSection";

export default function AboutPage() {
  return (
    <div className="bg-white">
      <HeroSection />
      <AboutUsSection />
      <USPSection usp={usp} className="*:py-10 md:*:py-16 lg:*:py-20" />
      <Achievements />
      <TeamSection />
    </div>
  );
}
