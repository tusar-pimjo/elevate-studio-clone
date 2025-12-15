import BenefitsSection from "../components/home/BenefitsSection";
import FAQSection from "../components/home/FAQSection";
import FeaturesSection from "../components/home/FeaturesSection";
import HeroSection from "../components/home/HeroSection";
import PricingCards from "../components/home/PricingCards";
import TestimonialsSection from "../components/home/TestimonialsSection";

export default function Home() {
  return (
    <div className="mx-auto min-h-screen max-w-[1217px] border-x border-[rgba(228,_228,_228,_0.50)]">
      <HeroSection />
      <FeaturesSection />
      <BenefitsSection />
      <TestimonialsSection />
      <PricingCards />
      <FAQSection />
    </div>
  );
}
