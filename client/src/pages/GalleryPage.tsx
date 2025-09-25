import Navigation from "@/components/Navigation";
import GalleryGrid from "@/components/GalleryGrid";

export default function GalleryPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        <GalleryGrid 
          title="Complete Gallery" 
          subtitle="Explore our comprehensive collection of wedding photography" 
        />
      </div>
    </div>
  );
}