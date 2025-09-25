import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import GalleryGrid from "@/components/GalleryGrid";
import AboutSection from "@/components/AboutSection";
import ContactForm from "@/components/ContactForm";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <GalleryGrid 
        title="Featured Work" 
        subtitle="A glimpse into our favorite captured moments" 
      />
      <AboutSection />
      <ContactForm />
    </div>
  );
}