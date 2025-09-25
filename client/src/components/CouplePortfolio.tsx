import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Hero_wedding_photograph_4e1953c2.png";
import portraitImage from "@assets/generated_images/Romantic_couple_portrait_617288b0.png";
import ceremonyImage from "@assets/generated_images/Indian_wedding_ceremony_c3495a4b.png";
import receptionImage from "@assets/generated_images/Wedding_reception_dancing_5d591542.png";

interface CoupleData {
  id: string;
  names: string;
  date: string;
  venue: string;
  story: string;
  heroImage: string;
  gallery: Array<{
    id: string;
    src: string;
    alt: string;
  }>;
  videoId?: string; // Vimeo video ID
}

interface CouplePortfolioProps {
  couple: CoupleData;
  onPrevious?: () => void;
  onNext?: () => void;
  className?: string;
}

export default function CouplePortfolio({ 
  couple, 
  onPrevious, 
  onNext, 
  className = "" 
}: CouplePortfolioProps) {
  
  const handleViewVideo = () => {
    console.log('View video clicked for:', couple.names);
    // todo: remove mock functionality - open video modal or navigate to video
  };

  return (
    <div className={`py-12 ${className}`}>
      {/* Hero Image */}
      <div className="relative h-96 md:h-[500px] mb-12">
        <img
          src={couple.heroImage}
          alt={`${couple.names} wedding`}
          className="w-full h-full object-cover rounded-md"
          data-testid="image-couple-hero"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-md" />
        <div className="absolute bottom-8 left-8 text-white">
          <h1 className="text-4xl md:text-5xl font-light mb-2" data-testid="text-couple-names">
            {couple.names}
          </h1>
          <div className="text-lg opacity-90">
            <span data-testid="text-couple-date">{couple.date}</span> • <span data-testid="text-couple-venue">{couple.venue}</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Story Section */}
        <div className="mb-16">
          <h2 className="text-2xl md:text-3xl font-light mb-6" data-testid="text-story-title">
            Their Story
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl" data-testid="text-couple-story">
            {couple.story}
          </p>
        </div>

        {/* Wedding Cinema */}
        {couple.videoId && (
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-light mb-8" data-testid="text-cinema-title">
              Wedding Cinema
            </h2>
            <div className="relative aspect-video bg-muted rounded-md overflow-hidden">
              {/* Vimeo Embed Placeholder */}
              <div className="flex items-center justify-center h-full bg-gradient-to-br from-muted to-muted/50">
                <div className="text-center">
                  <div className="text-4xl mb-4">🎬</div>
                  <Button 
                    onClick={handleViewVideo}
                    data-testid="button-play-video"
                    className="bg-primary text-primary-foreground"
                  >
                    Play Wedding Cinema
                  </Button>
                  <p className="text-sm text-muted-foreground mt-2">
                    Video ID: {couple.videoId}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Photo Gallery */}
        <div className="mb-16">
          <h2 className="text-2xl md:text-3xl font-light mb-8" data-testid="text-gallery-title">
            Wedding Gallery
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {couple.gallery.map((photo, index) => (
              <div 
                key={photo.id}
                className="group cursor-pointer hover-elevate rounded-md overflow-hidden"
                onClick={() => console.log('Photo clicked:', photo.id)}
                data-testid={`image-gallery-${index}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full aspect-square object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center pt-8 border-t">
          {onPrevious ? (
            <Button 
              variant="outline" 
              onClick={onPrevious}
              data-testid="button-previous-couple"
            >
              ← Previous Couple
            </Button>
          ) : (
            <div></div>
          )}
          
          {onNext ? (
            <Button 
              variant="outline" 
              onClick={onNext}
              data-testid="button-next-couple"
            >
              Next Couple →
            </Button>
          ) : (
            <div></div>
          )}
        </div>
      </div>
    </div>
  );
}