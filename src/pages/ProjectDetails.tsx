import HeroSection from "../components/product-details/HeroSection";
import ProjectDetails from "../components/product-details/ProjectDetails";
import CTASection from "../components/shared/CTASection";

export default function ProjectDetailsPage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ProjectDetails />
      <CTASection />
    </div>
  );
}
