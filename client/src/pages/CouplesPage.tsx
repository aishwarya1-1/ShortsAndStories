import { useState } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin } from "lucide-react";
import heroImage from "@assets/generated_images/Hero_wedding_photograph_4e1953c2.png";
import portraitImage from "@assets/generated_images/Romantic_couple_portrait_617288b0.png";
import ceremonyImage from "@assets/generated_images/Indian_wedding_ceremony_c3495a4b.png";
import receptionImage from "@assets/generated_images/Wedding_reception_dancing_5d591542.png";

interface CoupleData {
  id: string;
  names: string;
  date: string;
  venue: string;
  thumbnail: string;
  description: string;
}

export default function CouplesPage() {
  // todo: remove mock functionality - replace with real couple data
  const couples: CoupleData[] = [
    {
      id: "aarthi-punith",
      names: "Aarthi & Punith", 
      date: "March 15, 2024",
      venue: "Bangalore Palace Grounds",
      thumbnail: heroImage,
      description: "A beautiful blend of tradition and modernity, filled with genuine moments of joy and laughter."
    },
    {
      id: "prabhanjan-maanasa",
      names: "Prabhanjan & Maanasa",
      date: "February 20, 2024", 
      venue: "Mysore Palace",
      thumbnail: portraitImage,
      description: "An elegant celebration of love with stunning traditional ceremonies and heartfelt emotions."
    },
    {
      id: "vinayaka-vyshnavi",
      names: "Vinayaka & Vyshnavi",
      date: "January 12, 2024",
      venue: "Coorg Resorts",
      thumbnail: ceremonyImage,
      description: "A destination wedding surrounded by nature's beauty, capturing intimate and candid moments."
    },
    {
      id: "suhas-revathi",
      names: "Suhas & Revathi",
      date: "December 8, 2023",
      venue: "Heritage Hotel, Chennai",
      thumbnail: receptionImage,
      description: "A grand celebration filled with vibrant colors, traditional rituals, and joyous festivities."
    }
  ];

  const [selectedCouple, setSelectedCouple] = useState<string | null>(null);

  const handleViewPortfolio = (coupleId: string) => {
    setSelectedCouple(coupleId);
    console.log('Viewing portfolio for:', coupleId);
    // todo: remove mock functionality - navigate to individual couple portfolio
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-light text-foreground mb-4" data-testid="text-couples-title">
              Our Couples
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-couples-subtitle">
              Each wedding tells a unique story. Explore the beautiful journeys we've had the honor to capture.
            </p>
          </div>

          {/* Couples Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {couples.map((couple, index) => (
              <Card 
                key={couple.id} 
                className="group hover-elevate overflow-hidden"
                data-testid={`card-couple-${index}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={couple.thumbnail}
                    alt={`${couple.names} wedding`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 text-white">
                    <h3 className="text-2xl font-light mb-2" data-testid={`text-couple-name-${index}`}>
                      {couple.names}
                    </h3>
                    <div className="flex items-center gap-4 text-sm opacity-90">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span data-testid={`text-couple-date-${index}`}>{couple.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span data-testid={`text-couple-venue-${index}`}>{couple.venue}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <p className="text-muted-foreground mb-6 leading-relaxed" data-testid={`text-couple-description-${index}`}>
                    {couple.description}
                  </p>
                  <Button
                    onClick={() => handleViewPortfolio(couple.id)}
                    className="w-full"
                    data-testid={`button-view-portfolio-${index}`}
                  >
                    View Full Portfolio
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Selected Couple Indicator */}
          {selectedCouple && (
            <div className="mt-12 text-center">
              <div className="inline-flex items-center px-4 py-2 bg-muted rounded-full">
                <span className="text-sm text-muted-foreground">
                  Selected: {couples.find(c => c.id === selectedCouple)?.names}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}