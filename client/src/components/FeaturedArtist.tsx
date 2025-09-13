import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ExternalLink, Music, Play } from "lucide-react";
import { SiSpotify, SiApplemusic, SiYoutube } from "react-icons/si";
import bobbySkyzImage from "@assets/generated_images/BobbySkyz_profile_photo_f6e0c23c.png";
import logoImage from "@assets/generated_images/Emerald_diamond_logo_ef4e168a.png";

export default function FeaturedArtist() {
  const handlePlatformClick = (platform: string) => {
    console.log(`${platform} clicked for BobbySkyz`);
    // todo: remove mock functionality - replace with actual platform links
  };

  const handlePlayMusic = () => {
    console.log("Play BobbySkyz music clicked");
    // todo: remove mock functionality - replace with actual music player
  };

  return (
    <section className="py-16 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <img 
              src={logoImage} 
              alt="Emeraldz Logo" 
              className="w-8 h-8 object-contain"
            />
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-card-foreground">
              Featured Artist
            </h2>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Meet the visionary behind Emeraldz - our label owner and lead artist
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="p-8 md:p-12 hover-elevate">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              {/* Artist Image */}
              <div className="text-center lg:text-left">
                <div className="relative inline-block">
                  <img
                    src={bobbySkyzImage}
                    alt="BobbySkyz"
                    className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-lg shadow-xl mx-auto lg:mx-0"
                  />
                  <div className="absolute -top-2 -right-2 w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg">
                    <Music className="w-6 h-6 text-primary-foreground" />
                  </div>
                </div>
              </div>

              {/* Artist Info */}
              <div className="text-center lg:text-left">
                <h3 className="text-3xl md:text-4xl font-heading font-bold text-card-foreground mb-2">
                  BobbySkyz
                </h3>
                <p className="text-primary font-semibold mb-4">
                  Label Owner & Producer
                </p>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  BobbySkyz is the creative force behind Emeraldz, bringing together cutting-edge 
                  production techniques with a vision for music that truly shines. With over a decade 
                  of experience in music production and artist development, he has cultivated a unique 
                  sound that defines the Emeraldz brand.
                </p>

                <p className="text-muted-foreground mb-8 leading-relaxed">
                  Known for his innovative approach to electronic music and his ability to discover 
                  and nurture emerging talent, BobbySkyz continues to push the boundaries of what's 
                  possible in modern music production.
                </p>

                {/* Play Button */}
                <div className="mb-6">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-primary to-primary/80"
                    onClick={handlePlayMusic}
                    data-testid="button-play-bobbyskyz"
                  >
                    <Play className="w-5 h-5 mr-2" />
                    Play Latest Track
                  </Button>
                </div>

                {/* Platform Links */}
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-card-foreground mb-4">
                    Listen on your favorite platform:
                  </p>
                  <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePlatformClick("Spotify")}
                      data-testid="button-spotify-bobbyskyz"
                      className="hover-elevate"
                    >
                      <SiSpotify className="w-4 h-4 mr-2" />
                      Spotify
                      <ExternalLink className="w-3 h-3 ml-2" />
                    </Button>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePlatformClick("Apple Music")}
                      data-testid="button-apple-music-bobbyskyz"
                      className="hover-elevate"
                    >
                      <SiApplemusic className="w-4 h-4 mr-2" />
                      Apple Music
                      <ExternalLink className="w-3 h-3 ml-2" />
                    </Button>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePlatformClick("YouTube")}
                      data-testid="button-youtube-bobbyskyz"
                      className="hover-elevate"
                    >
                      <SiYoutube className="w-4 h-4 mr-2" />
                      YouTube
                      <ExternalLink className="w-3 h-3 ml-2" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}