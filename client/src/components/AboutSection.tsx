import portraitImage from "@assets/generated_images/Wedding_family_moments_4708fba3.png";

interface AboutSectionProps {
  className?: string;
}

export default function AboutSection({ className = "" }: AboutSectionProps) {
  return (
    <section className={`py-24 px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-light text-foreground mb-8" data-testid="text-about-title">
              Hello, We are<br />Shots & Stories!
            </h2>
            
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p data-testid="text-about-intro">
                We capture the magic of your special day with timeless elegance and heartfelt emotion. 
                Our passion for storytelling through photography ensures that every candid smile, intimate glance, 
                and joyous celebration is beautifully preserved.
              </p>
              
              <p data-testid="text-about-philosophy">
                <strong className="text-foreground">"We turn awkward into awesome, and blurry into beautiful."</strong> With photography skills and a knack for capturing the candid, crazy, and hilarious moments, we make your wedding album as epic as your love story.
              </p>
              
              <p data-testid="text-about-approach">
                Let us transform your wedding moments into cherished memories, creating an album that tells your unique love story with artistry and care. So, let's skip the cheesy poses and focus on creating memories that'll have you laughing and crying for years to come.
              </p>
              
              <p className="text-xl font-medium text-foreground" data-testid="text-about-motto">
                Let's make magic happen, one click at a time!
              </p>
            </div>

            {/* Services */}
            <div className="mt-12">
              <h3 className="text-2xl font-light text-foreground mb-6" data-testid="text-services-title">
                What We Offer
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* todo: remove mock functionality */}
                {[
                  "Candid Wedding Photography",
                  "Wedding Cinematography", 
                  "Pre-wedding Shoots",
                  "Reception Photography",
                  "Traditional Ceremonies",
                  "Fine Art Prints"
                ].map((service, index) => (
                  <div 
                    key={service}
                    className="flex items-center text-muted-foreground"
                    data-testid={`text-service-${index}`}
                  >
                    <div className="w-2 h-2 bg-accent rounded-full mr-3" />
                    {service}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-square rounded-md overflow-hidden">
              <img
                src={portraitImage}
                alt="Behind the scenes photography"
                className="w-full h-full object-cover"
                data-testid="image-about-portrait"
              />
            </div>
            {/* Decorative Quote */}
            <div className="absolute -bottom-8 -left-8 bg-card p-6 rounded-md shadow-lg max-w-xs">
              <blockquote className="text-sm italic text-muted-foreground" data-testid="text-quote">
                "Photography is Poetry"
              </blockquote>
              <cite className="text-xs text-foreground mt-2 block">- Shots & Stories</cite>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}