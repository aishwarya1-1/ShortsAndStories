import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import HomePage from "@/pages/HomePage";
import GalleryPage from "@/pages/GalleryPage";
import CouplesPage from "@/pages/CouplesPage";
import CinemasPage from "@/pages/CinemasPage";
import AboutPage from "@/pages/AboutPage";
import ContactPage from "@/pages/ContactPage";
import CouplePortfolio from "@/components/CouplePortfolio";
import Footer from "@/components/Footer";
import NotFound from "@/pages/not-found";
import heroImage from "@assets/generated_images/Hero_wedding_photograph_4e1953c2.png";
import portraitImage from "@assets/generated_images/Romantic_couple_portrait_617288b0.png";
import ceremonyImage from "@assets/generated_images/Indian_wedding_ceremony_c3495a4b.png";
import receptionImage from "@assets/generated_images/Wedding_reception_dancing_5d591542.png";

// todo: remove mock functionality - replace with real data
const mockCouples = {
  "aarthi-punith": {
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
    videoId: "sample-video-aarthi-punith"
  },
  "prabhanjan-maanasa": {
    id: "prabhanjan-maanasa",
    names: "Prabhanjan & Maanasa",
    date: "February 20, 2024",
    venue: "Mysore Palace",
    story: "An elegant celebration of love with stunning traditional ceremonies and heartfelt emotions. Prabhanjan and Maanasa's wedding was a testament to their deep cultural roots and their modern love story.",
    heroImage: portraitImage,
    gallery: [
      { id: "1", src: ceremonyImage, alt: "Traditional wedding ceremony" },
      { id: "2", src: heroImage, alt: "Beautiful couple moment" },
      { id: "3", src: receptionImage, alt: "Wedding reception" },
      { id: "4", src: portraitImage, alt: "Romantic portrait" },
    ],
    videoId: "sample-video-prabhanjan-maanasa"
  }
};

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/gallery" component={GalleryPage} />
      <Route path="/couples" component={CouplesPage} />
      <Route path="/couples/:coupleId">
        {(params) => {
          const couple = mockCouples[params.coupleId as keyof typeof mockCouples];
          if (couple) {
            return <CouplePortfolio couple={couple} />;
          }
          return <NotFound />;
        }}
      </Route>
      <Route path="/cinemas" component={CinemasPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/contact" component={ContactPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen flex flex-col">
          <div className="flex-1">
            <Router />
          </div>
          <Footer />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
