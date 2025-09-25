import { Link } from "wouter";
import { Instagram, Mail, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FooterProps {
  className?: string;
}

export default function Footer({ className = "" }: FooterProps) {
  const handleSocialClick = (platform: string) => {
    console.log(`${platform} link clicked`);
    // todo: remove mock functionality - open social media links
  };

  return (
    <footer className={`bg-muted/30 border-t ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" data-testid="link-footer-home">
              <h3 className="text-2xl font-medium text-foreground mb-4">Shots & Stories</h3>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-md">
              Creating Art Amid Chaos. We capture the magic of your special day with timeless elegance 
              and heartfelt emotion.
            </p>
            <div className="flex space-x-3">
              <Button
                variant="outline"
                size="icon"
                onClick={() => handleSocialClick('whatsapp')}
                data-testid="button-footer-whatsapp"
              >
                <MessageSquare className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => handleSocialClick('instagram')}
                data-testid="button-footer-instagram"
              >
                <Instagram className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => handleSocialClick('email')}
                data-testid="button-footer-email"
              >
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-medium text-foreground mb-4" data-testid="text-footer-nav-title">
              Navigation
            </h4>
            <ul className="space-y-3 text-muted-foreground">
              <li>
                <Link href="/" data-testid="link-footer-home-nav">
                  <span className="hover:text-foreground transition-colors">Home</span>
                </Link>
              </li>
              <li>
                <Link href="/gallery" data-testid="link-footer-gallery">
                  <span className="hover:text-foreground transition-colors">Gallery</span>
                </Link>
              </li>
              <li>
                <Link href="/couples" data-testid="link-footer-couples">
                  <span className="hover:text-foreground transition-colors">Couples</span>
                </Link>
              </li>
              <li>
                <Link href="/cinemas" data-testid="link-footer-cinemas">
                  <span className="hover:text-foreground transition-colors">Cinemas</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-medium text-foreground mb-4" data-testid="text-footer-contact-title">
              Get in Touch
            </h4>
            <ul className="space-y-3 text-muted-foreground">
              <li>
                <Link href="/about" data-testid="link-footer-about">
                  <span className="hover:text-foreground transition-colors">About Us</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" data-testid="link-footer-contact">
                  <span className="hover:text-foreground transition-colors">Contact</span>
                </Link>
              </li>
              <li>
                <span className="text-sm">Available across India</span>
              </li>
              <li>
                <span className="text-sm">24hr response time</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground" data-testid="text-footer-copyright">
            © 2024 Shots & Stories. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0">
            <p className="text-sm text-muted-foreground italic" data-testid="text-footer-motto">
              "Photography is Poetry"
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}