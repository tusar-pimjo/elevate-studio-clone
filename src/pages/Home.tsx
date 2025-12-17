import FAQSection from "../components/home/FAQSection";
import HeroSection from "../components/home/HeroSection";
import Introduction from "../components/home/Introduction";
import PricingCards from "../components/home/PricingCards";
import ProjectsSection from "../components/home/ProjectsSection";
import ServicesSection from "../components/home/ServicesSection";
import TestimonialsSection from "../components/home/TestimonialsSection";
import USPSection from "../components/home/USPSection";

export default function Home() {
  return (
    <div className="mx-auto min-h-screen">
      <HeroSection />
      <Introduction />
      <ServicesSection />
      <ProjectsSection />
      <USPSection />
      <TestimonialsSection />
      <PricingCards />
      <FAQSection />
    </div>
  );
}
