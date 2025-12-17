import HeroSection from "../components/home/HeroSection";
import Introduction from "../components/home/Introduction";

export default function Home() {
  return (
    <div className="mx-auto min-h-screen">
      <HeroSection />
      <Introduction />
    </div>
  );
}
