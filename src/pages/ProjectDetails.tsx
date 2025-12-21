import HeroSection from "../components/product-details/HeroSection";
import ProjectDetails from "../components/product-details/ProjectDetails";
import Projects from "../components/product-details/Projects";
import CTASection from "../components/shared/CTASection";

export default function ProjectDetailsPage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ProjectDetails />
      <Projects />
      <CTASection />
    </div>
  );
}
