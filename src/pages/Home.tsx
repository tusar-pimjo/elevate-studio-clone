import HeroSection from "../components/home/HeroSection";
import Introduction from "../components/home/Introduction";
import ProjectsSection from "../components/home/ProjectsSection";
import ServicesSection from "../components/home/ServicesSection";

export default function Home() {
  return (
    <div className="mx-auto min-h-screen">
      <HeroSection />
      <Introduction />
      <ServicesSection />
      <ProjectsSection />
    </div>
  );
}
