import ContactForm from "../components/contact/ContactForm";
import HeroSection from "../components/contact/HeroSection";
import LocationCard from "../components/contact/LocationCard";
import Newsletter from "../components/contact/Newsletter";
import FAQSection from "../components/shared/FAQSection";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <ContactForm />
      <LocationCard />
      <FAQSection className="bg-gray-50" />
      <Newsletter />
    </div>
  );
}
