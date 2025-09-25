import CouplePortfolio from '../CouplePortfolio';
import heroImage from "@assets/generated_images/Hero_wedding_photograph_4e1953c2.png";
import portraitImage from "@assets/generated_images/Romantic_couple_portrait_617288b0.png";
import ceremonyImage from "@assets/generated_images/Indian_wedding_ceremony_c3495a4b.png";
import receptionImage from "@assets/generated_images/Wedding_reception_dancing_5d591542.png";

export default function CouplePortfolioExample() {
  // todo: remove mock functionality
  const mockCouple = {
    id: "aarthi-punith",
    names: "Aarthi & Punith",
    date: "March 15, 2024",
    venue: "Bangalore Palace Grounds",
    story: "Aarthi and Punith's love story began in college, where they were study partners who slowly discovered they were perfect life partners. Their wedding celebration was a beautiful blend of traditional South Indian customs and modern elegance, filled with laughter, tears of joy, and countless candid moments that perfectly captured their genuine connection.",
    heroImage: heroImage,
    gallery: [
      { id: "1", src: portraitImage, alt: "Romantic couple portrait" },
      { id: "2", src: ceremonyImage, alt: "Wedding ceremony moment" },
      { id: "3", src: receptionImage, alt: "Reception celebration" },
      { id: "4", src: heroImage, alt: "Golden hour moment" },
      { id: "5", src: portraitImage, alt: "Another beautiful moment" },
      { id: "6", src: ceremonyImage, alt: "Traditional ritual" },
    ],
    videoId: "sample-video-id-123"
  };

  const handlePrevious = () => {
    console.log('Previous couple navigation');
  };

  const handleNext = () => {
    console.log('Next couple navigation');
  };

  return (
    <CouplePortfolio 
      couple={mockCouple}
      onPrevious={handlePrevious}
      onNext={handleNext}
    />
  );
}