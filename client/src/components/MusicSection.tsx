import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Pause, SkipForward, Volume2, ExternalLink } from "lucide-react";
import { useState } from "react";
import { SiSpotify, SiYoutube } from "react-icons/si";

interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  genre: string;
  isPopular?: boolean;
}

interface Playlist {
  id: string;
  name: string;
  description: string;
  trackCount: number;
  tracks: Track[];
}

export default function MusicSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<string | null>(null);

  // todo: remove mock functionality - replace with real music data
  const featuredPlaylists: Playlist[] = [
    {
      id: "1",
      name: "Emerald Essentials",
      description: "The best tracks from our label showcasing the Emeraldz sound",
      trackCount: 12,
      tracks: [
        { id: "1", title: "Crystal Dreams", artist: "Luna Verde", album: "Ethereal", duration: "4:23", genre: "Ambient" },
        { id: "2", title: "Neon Nights", artist: "Neon Pulse", album: "Retro Future", duration: "3:45", genre: "Synthwave", isPopular: true },
        { id: "3", title: "Liquid Motion", artist: "Crystal Flow", album: "Fluid", duration: "5:12", genre: "DnB" },
      ]
    },
    {
      id: "2", 
      name: "New Releases",
      description: "Fresh tracks from our artists, updated weekly",
      trackCount: 8,
      tracks: [
        { id: "4", title: "Echo Chamber", artist: "Echo Diamond", album: "Progressive", duration: "6:34", genre: "House", isPopular: true },
        { id: "5", title: "Bass Drop", artist: "Verdant Bass", album: "Heavy", duration: "3:28", genre: "Dubstep" },
        { id: "6", title: "Minimal Waves", artist: "Jade Frequency", album: "Minimal", duration: "7:01", genre: "Techno" },
      ]
    }
  ];

  const handlePlayPause = (trackId: string) => {
    if (currentTrack === trackId) {
      setIsPlaying(!isPlaying);
      console.log(isPlaying ? `Paused ${trackId}` : `Playing ${trackId}`);
    } else {
      setCurrentTrack(trackId);
      setIsPlaying(true);
      console.log(`Now playing track ${trackId}`);
    }
    // todo: remove mock functionality - replace with actual audio player
  };

  const handlePlatformLink = (platform: string) => {
    console.log(`${platform} playlist opened`);
    // todo: remove mock functionality - replace with actual platform links
  };

  return (
    <section id="music" className="py-16 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-card-foreground mb-4">
            Our Music
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our carefully curated playlists featuring the finest tracks from Emeraldz artists. 
            Each composition is crafted with the precision and beauty of an emerald.
          </p>
        </div>

        {/* Platform Links */}
        <div className="flex justify-center gap-4 mb-12">
          <Button
            variant="outline"
            onClick={() => handlePlatformLink("Spotify")}
            data-testid="button-spotify-playlist"
            className="hover-elevate"
          >
            <SiSpotify className="w-5 h-5 mr-2" />
            Follow on Spotify
            <ExternalLink className="w-4 h-4 ml-2" />
          </Button>
          <Button
            variant="outline"
            onClick={() => handlePlatformLink("YouTube")}
            data-testid="button-youtube-playlist"
            className="hover-elevate"
          >
            <SiYoutube className="w-5 h-5 mr-2" />
            Subscribe on YouTube
            <ExternalLink className="w-4 h-4 ml-2" />
          </Button>
        </div>

        {/* Featured Playlists */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {featuredPlaylists.map((playlist) => (
            <Card key={playlist.id} className="p-6 hover-elevate">
              <div className="mb-6">
                <h3 className="text-xl font-heading font-semibold text-card-foreground mb-2">
                  {playlist.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-3">
                  {playlist.description}
                </p>
                <Badge variant="secondary" className="text-xs">
                  {playlist.trackCount} tracks
                </Badge>
              </div>

              {/* Track List */}
              <div className="space-y-3">
                {playlist.tracks.map((track) => (
                  <div
                    key={track.id}
                    className="flex items-center gap-3 p-3 rounded-md hover:bg-accent/50 transition-colors"
                  >
                    {/* Play Button */}
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => handlePlayPause(track.id)}
                      data-testid={`button-play-track-${track.id}`}
                      className="flex-shrink-0 w-8 h-8"
                    >
                      {currentTrack === track.id && isPlaying ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4" />
                      )}
                    </Button>

                    {/* Track Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-card-foreground text-sm truncate">
                          {track.title}
                        </h4>
                        {track.isPopular && (
                          <Badge variant="secondary" className="text-xs px-1 py-0">
                            Popular
                          </Badge>
                        )}
                      </div>
                      <p className="text-muted-foreground text-xs">
                        {track.artist} • {track.album}
                      </p>
                    </div>

                    {/* Duration & Genre */}
                    <div className="text-right text-xs text-muted-foreground">
                      <div>{track.duration}</div>
                      <div className="text-primary">{track.genre}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Playlist Actions */}
              <div className="mt-6 pt-4 border-t border-card-border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      {isPlaying && currentTrack ? "Now Playing" : "Ready to Play"}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    data-testid={`button-view-playlist-${playlist.id}`}
                  >
                    <SkipForward className="w-4 h-4 mr-1" />
                    View Full Playlist
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <Button
            size="lg"
            onClick={() => console.log("Explore all music clicked")}
            data-testid="button-explore-all-music"
            className="bg-gradient-to-r from-primary to-primary/80"
          >
            <Play className="w-5 h-5 mr-2" />
            Explore All Our Music
          </Button>
        </div>
      </div>
    </section>
  );
}