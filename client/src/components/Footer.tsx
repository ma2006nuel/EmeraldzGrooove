import { SiSpotify, SiInstagram, SiYoutube, SiX } from "react-icons/si";
import { Button } from "@/components/ui/button";
import logoImage from "@assets/generated_images/Emerald_diamond_logo_ef4e168a.png";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleSocialClick = (platform: string) => {
    console.log(`Footer ${platform} clicked`);
    // todo: remove mock functionality - replace with actual social media links
  };

  const handleLegalClick = (page: string) => {
    console.log(`${page} page clicked`);
    // todo: remove mock functionality - replace with actual legal pages
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img 
                src={logoImage} 
                alt="Emeraldz Logo" 
                className="w-10 h-10 object-contain"
              />
              <span className="text-xl font-heading font-bold text-primary">
                Emeraldz
              </span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-md leading-relaxed">
              Where music shines like emeralds. Discover extraordinary artists and premium music 
              that captures the brilliance and rarity of precious emeralds.
            </p>
            
            {/* Social Media */}
            <div className="flex gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleSocialClick("Spotify")}
                data-testid="footer-social-spotify"
                className="hover-elevate"
              >
                <SiSpotify className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleSocialClick("Instagram")}
                data-testid="footer-social-instagram"
                className="hover-elevate"
              >
                <SiInstagram className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleSocialClick("YouTube")}
                data-testid="footer-social-youtube"
                className="hover-elevate"
              >
                <SiYoutube className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleSocialClick("X/Twitter")}
                data-testid="footer-social-x"
                className="hover-elevate"
              >
                <SiX className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-foreground mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection("#home")}
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  data-testid="footer-link-home"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("#artists")}
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  data-testid="footer-link-artists"
                >
                  Artists
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("#music")}
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  data-testid="footer-link-music"
                >
                  Music
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("#contact")}
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  data-testid="footer-link-contact"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-semibold text-foreground mb-4">
              Contact
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <span className="font-medium">Bookings:</span>
                <br />
                booking@emeraldz.com
              </li>
              <li>
                <span className="font-medium">Press:</span>
                <br />
                press@emeraldz.com
              </li>
              <li>
                <span className="font-medium">General:</span>
                <br />
                info@emeraldz.com
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-muted-foreground text-sm">
              © {currentYear} Emeraldz Music Label. All rights reserved.
            </p>

            {/* Legal Links */}
            <div className="flex gap-6">
              <button
                onClick={() => handleLegalClick("Privacy Policy")}
                className="text-muted-foreground hover:text-primary transition-colors text-sm"
                data-testid="footer-privacy-policy"
              >
                Privacy Policy
              </button>
              <button
                onClick={() => handleLegalClick("Terms of Service")}
                className="text-muted-foreground hover:text-primary transition-colors text-sm"
                data-testid="footer-terms"
              >
                Terms of Service
              </button>
              <button
                onClick={() => handleLegalClick("Cookie Policy")}
                className="text-muted-foreground hover:text-primary transition-colors text-sm"
                data-testid="footer-cookies"
              >
                Cookies
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}