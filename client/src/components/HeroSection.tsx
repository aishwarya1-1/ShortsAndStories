import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Hero_wedding_photograph_4e1953c2.png";

interface HeroSectionProps {
  className?: string;
}

export default function HeroSection({ className = "" }: HeroSectionProps) {
  const handleExploreWork = () => {
    console.log('Explore work clicked');
    // todo: remove mock functionality - navigate to gallery
  };

  const handleContactUs = () => {
    console.log('Contact us clicked');
    // todo: remove mock functionality - navigate to contact
  };

  return (
    <section className={`relative h-screen flex items-center justify-center ${className}`}>
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        {/* Dark wash overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl md:text-7xl font-light mb-6 tracking-tight" data-testid="text-hero-title">
          Photography is Poetry
        </h1>
        
        <div className="text-xl md:text-2xl font-light mb-8 opacity-90" data-testid="text-hero-tagline">
          Creating Art Amid Chaos..
        </div>
        
        <p className="text-lg md:text-xl mb-12 opacity-85 max-w-2xl mx-auto leading-relaxed" data-testid="text-hero-description">
          We capture the magic of your special day with timeless elegance and heartfelt emotion. 
          Every candid smile, intimate glance, and joyous celebration beautifully preserved.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            variant="outline"
            size="lg"
            onClick={handleExploreWork}
            className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
            data-testid="button-explore-work"
          >
            Explore Our Work
          </Button>
          <Button
            size="lg"
            onClick={handleContactUs}
            className="bg-white text-black hover:bg-white/90"
            data-testid="button-contact-us"
          >
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}