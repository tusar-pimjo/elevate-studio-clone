import BenefitsSection from "../components/home/BenefitsSection";
import FAQSection from "../components/home/FAQSection";
import HeroSection from "../components/home/HeroSection";
import PricingCards from "../components/home/PricingCards";
import TestimonialsSection from "../components/home/TestimonialsSection";

export default function Home() {
  return (
    <div className="mx-auto min-h-screen">
      <HeroSection />
      <BenefitsSection />
      <TestimonialsSection />
      <PricingCards />
      <FAQSection />
    </div>
  );
}
