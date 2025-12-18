import ContactForm from "../components/contact/ContactForm";
import HeroSection from "../components/contact/HeroSection";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <ContactForm />
    </div>
  );
}
