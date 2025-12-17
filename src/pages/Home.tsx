import HeroSection from "../components/home/HeroSection";
import Introduction from "../components/home/Introduction";
import ServicesSection from "../components/home/ServicesSection";

export default function Home() {
  return (
    <div className="mx-auto min-h-screen">
      <HeroSection />
      <Introduction />
      <ServicesSection />
    </div>
  );
}
