import Navigation from "@/components/Navigation";
import CinemaSection from "@/components/CinemaSection";

export default function CinemasPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        <CinemaSection 
          title="Wedding Cinemas" 
          subtitle="Every love story deserves to be told beautifully" 
        />
      </div>
    </div>
  );
}