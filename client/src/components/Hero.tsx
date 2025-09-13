import { Button } from "@/components/ui/button";
import { Play, Users } from "lucide-react";
import logoImage from "@assets/generated_images/Emerald_diamond_logo_ef4e168a.png";
import heroBackground from "@assets/generated_images/Hero_background_image_aac8dde9.png";

export default function Hero() {
  const handleListenNow = () => {
    console.log("Listen Now clicked");
    const musicSection = document.querySelector("#music");
    if (musicSection) {
      musicSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleDiscoverArtists = () => {
    console.log("Discover Artists clicked");
    const artistsSection = document.querySelector("#artists");
    if (artistsSection) {
      artistsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${heroBackground})`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-primary/20" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Logo */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <img 
                src={logoImage} 
                alt="Emeraldz Logo" 
                className="w-24 h-24 md:w-32 md:h-32 object-contain drop-shadow-2xl"
              />
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse" />
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 leading-tight">
            Where Music Shines
            <span className="block text-primary drop-shadow-lg">
              Like Emeralds
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
            Discover extraordinary artists and premium music that captures the brilliance 
            and rarity of precious emeralds. Experience sound that sparkles.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground border border-primary-border hover:scale-105 transition-all duration-300 shadow-xl shadow-primary/25"
              onClick={handleListenNow}
              data-testid="button-listen-now"
            >
              <Play className="w-5 h-5 mr-2" />
              Listen Now
            </Button>
            
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 transition-all duration-300"
              onClick={handleDiscoverArtists}
              data-testid="button-discover-artists"
            >
              <Users className="w-5 h-5 mr-2" />
              Discover Our Artists
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-primary">50+</div>
              <div className="text-sm text-gray-300">Tracks Released</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-primary">5+</div>
              <div className="text-sm text-gray-300">Artists Signed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-primary">100K+</div>
              <div className="text-sm text-gray-300">Monthly Listeners</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
}