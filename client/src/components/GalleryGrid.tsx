import { useState } from "react";
import heroImage from "@assets/generated_images/Hero_wedding_photograph_4e1953c2.png";
import ceremonyImage from "@assets/generated_images/Indian_wedding_ceremony_c3495a4b.png";
import receptionImage from "@assets/generated_images/Wedding_reception_dancing_5d591542.png";
import portraitImage from "@assets/generated_images/Romantic_couple_portrait_617288b0.png";
import detailsImage from "@assets/generated_images/Wedding_detail_shots_25c64d72.png";
import familyImage from "@assets/generated_images/Wedding_family_moments_4708fba3.png";

interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
}

interface GalleryGridProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export default function GalleryGrid({ 
  title = "Our Gallery",
  subtitle = "A curated collection of our favorite moments",
  className = "" 
}: GalleryGridProps) {
  // todo: remove mock functionality - replace with real gallery data
  const galleryImages: GalleryImage[] = [
    { id: "1", src: heroImage, alt: "Couple laughing in golden hour", title: "Golden Hour Joy", category: "Couples" },
    { id: "2", src: ceremonyImage, alt: "Traditional wedding ceremony", title: "Sacred Moments", category: "Ceremony" },
    { id: "3", src: receptionImage, alt: "Wedding reception dancing", title: "Celebration Dance", category: "Reception" },
    { id: "4", src: portraitImage, alt: "Romantic couple portrait", title: "Intimate Portrait", category: "Couples" },
    { id: "5", src: detailsImage, alt: "Wedding detail shots", title: "Beautiful Details", category: "Details" },
    { id: "6", src: familyImage, alt: "Family celebration moments", title: "Family Joy", category: "Family" },
    // Repeat some images for better grid layout
    { id: "7", src: heroImage, alt: "Another beautiful moment", title: "Precious Memory", category: "Couples" },
    { id: "8", src: portraitImage, alt: "Another romantic portrait", title: "Love Story", category: "Couples" },
    { id: "9", src: ceremonyImage, alt: "Traditional rituals", title: "Sacred Union", category: "Ceremony" },
  ];

  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const handleImageClick = (image: GalleryImage) => {
    setSelectedImage(image);
    console.log('Image clicked:', image.title);
    // todo: remove mock functionality - open lightbox or detailed view
  };

  const handleCloseModal = () => {
    setSelectedImage(null);
  };

  return (
    <section className={`py-24 px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-foreground mb-4" data-testid="text-gallery-title">
            {title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-gallery-subtitle">
            {subtitle}
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className={`group cursor-pointer hover-elevate rounded-md overflow-hidden ${
                index % 3 === 0 ? 'lg:row-span-2' : ''
              }`}
              onClick={() => handleImageClick(image)}
              data-testid={`image-gallery-${index}`}
            >
              <div className="relative aspect-square lg:aspect-auto lg:h-full overflow-hidden">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="text-white">
                    <h3 className="text-lg font-medium mb-1" data-testid={`text-image-title-${index}`}>
                      {image.title}
                    </h3>
                    <span className="text-sm opacity-80" data-testid={`text-image-category-${index}`}>
                      {image.category}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Simple Modal for Selected Image */}
        {selectedImage && (
          <div 
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={handleCloseModal}
            data-testid="modal-image-viewer"
          >
            <div className="relative max-w-4xl max-h-full">
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-w-full max-h-full object-contain"
                data-testid="image-modal-view"
              />
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-2 hover:bg-black/70"
                data-testid="button-close-modal"
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}