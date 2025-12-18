import { projects, usp } from "../components/home/data";
import HeroSection from "../components/home/HeroSection";
import Introduction from "../components/home/Introduction";
import ServicesSection from "../components/home/ServicesSection";
import TestimonialsSection from "../components/home/TestimonialsSection";
import CTASection from "../components/shared/CTASection";
import FAQSection from "../components/shared/FAQSection";
import ProjectsSection from "../components/shared/ProjectsSection";
import USPSection from "../components/shared/USPSection";

export default function Home() {
  return (
    <div className="mx-auto min-h-screen">
      <HeroSection />
      <Introduction />
      <ServicesSection />
      <ProjectsSection projects={projects} />
      <USPSection usp={usp} />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </div>
  );
}
