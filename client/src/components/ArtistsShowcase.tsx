import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, ExternalLink, Music2 } from "lucide-react";

interface Artist {
  id: string;
  name: string;
  genre: string;
  status: "active" | "upcoming" | "featured";
  bio: string;
  imageUrl?: string;
}

export default function ArtistsShowcase() {
  // todo: remove mock functionality - replace with real artist data
  const artists: Artist[] = [
    {
      id: "1",
      name: "Luna Verde",
      genre: "Electronic Ambient",
      status: "featured",
      bio: "Ethereal soundscapes that transport listeners to otherworldly realms.",
    },
    {
      id: "2", 
      name: "Neon Pulse",
      genre: "Synthwave",
      status: "active",
      bio: "Retro-futuristic beats with a modern emerald twist.",
    },
    {
      id: "3",
      name: "Crystal Flow",
      genre: "Liquid DnB",
      status: "active", 
      bio: "Smooth basslines that flow like liquid emerald through your speakers.",
    },
    {
      id: "4",
      name: "Echo Diamond",
      genre: "Progressive House",
      status: "upcoming",
      bio: "Building anticipation with progressive melodies and crystalline drops.",
    },
    {
      id: "5",
      name: "Verdant Bass",
      genre: "Dubstep",
      status: "active",
      bio: "Heavy drops with the precision and clarity of cut emeralds.",
    },
    {
      id: "6",
      name: "Jade Frequency",
      genre: "Minimal Techno",
      status: "upcoming",
      bio: "Minimal yet powerful, each beat crafted like a precious stone.",
    },
  ];

  const handlePlayArtist = (artistName: string) => {
    console.log(`Playing music from ${artistName}`);
    // todo: remove mock functionality - replace with actual music player
  };

  const handleViewProfile = (artistName: string) => {
    console.log(`Viewing profile for ${artistName}`);
    // todo: remove mock functionality - replace with actual artist profile page
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "featured":
        return "bg-primary text-primary-foreground";
      case "active":
        return "bg-accent text-accent-foreground";
      case "upcoming":
        return "bg-muted text-muted-foreground";
      default:
        return "bg-secondary text-secondary-foreground";
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(word => word[0]).join('').toUpperCase();
  };

  return (
    <section id="artists" className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Our Artists
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover the talented artists under the Emeraldz label, each bringing their unique sound 
            and vision to our growing family of musical gems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {artists.map((artist) => (
            <Card key={artist.id} className="p-6 hover-elevate transition-all duration-300 hover:scale-105 hover:rotate-1 hover:shadow-2xl hover:shadow-primary/20 group">
              <div className="text-center mb-4">
                {/* Artist Avatar - Using initials as placeholder */}
                <div className="relative inline-block mb-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 ease-out group-hover:shadow-lg group-hover:shadow-primary/30">
                    {getInitials(artist.name)}
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-card border-2 border-card-border rounded-full flex items-center justify-center group-hover:scale-125 group-hover:animate-bounce transition-all duration-300">
                    <Music2 className="w-3 h-3 text-primary" />
                  </div>
                </div>

                {/* Artist Name & Status */}
                <h3 className="text-xl font-heading font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                  {artist.name}
                </h3>
                <Badge className={`mb-3 ${getStatusColor(artist.status)} group-hover:scale-110 transition-transform duration-300`}>
                  {artist.status}
                </Badge>
                <p className="text-primary font-medium text-sm mb-3">
                  {artist.genre}
                </p>
              </div>

              {/* Artist Bio */}
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed text-center group-hover:text-card-foreground transition-colors duration-300">
                {artist.bio}
              </p>

              {/* Action Buttons */}
              <div className="flex gap-2 group-hover:scale-105 transition-transform duration-300">
                <Button
                  variant="default"
                  size="sm"
                  className="flex-1 hover:scale-110 transition-all duration-200 hover:bg-primary/90"
                  onClick={() => handlePlayArtist(artist.name)}
                  data-testid={`button-play-${artist.id}`}
                >
                  <Play className="w-4 h-4 mr-1" />
                  Play
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 hover:scale-110 transition-all duration-200 hover:border-primary hover:text-primary"
                  onClick={() => handleViewProfile(artist.name)}
                  data-testid={`button-profile-${artist.id}`}
                >
                  <ExternalLink className="w-4 h-4 mr-1" />
                  Profile
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* View All Artists Button */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            onClick={() => console.log("View all artists clicked")}
            data-testid="button-view-all-artists"
            className="hover-elevate"
          >
            View All Artists
            <ExternalLink className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}