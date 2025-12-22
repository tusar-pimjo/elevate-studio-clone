import HeroSection from "../components/project-details/HeroSection";
import ProjectDetails from "../components/project-details/ProjectDetails";
import Projects from "../components/project-details/Projects";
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
