import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, Send, Check, Music, Users, Calendar } from "lucide-react";
import { SiSpotify, SiInstagram, SiYoutube, SiX } from "react-icons/si";
import logoImage from "@assets/generated_images/Emerald_diamond_logo_ef4e168a.png";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    console.log(`Newsletter subscription for: ${email}`);
    // todo: remove mock functionality - replace with actual newsletter API
    
    // Simulate API call
    setTimeout(() => {
      setIsSubscribed(true);
      setIsLoading(false);
      setEmail("");
    }, 1500);
  };

  const handleSocialClick = (platform: string) => {
    console.log(`${platform} social link clicked`);
    // todo: remove mock functionality - replace with actual social media links
  };

  const resetSubscription = () => {
    setIsSubscribed(false);
  };

  return (
    <section id="contact" className="py-16 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <img 
                src={logoImage} 
                alt="Emeraldz Logo" 
                className="w-8 h-8 object-contain"
              />
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-card-foreground">
                Stay Connected
              </h2>
            </div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Join the Emeraldz family and be the first to hear about new releases, exclusive content, 
              and behind-the-scenes updates from our artists.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Newsletter Signup */}
            <Card className="p-8 hover-elevate">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-card-foreground mb-2">
                  Newsletter
                </h3>
                <p className="text-muted-foreground text-sm">
                  Get weekly updates on new releases and exclusive content
                </p>
              </div>

              {!isSubscribed ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Input
                      type="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full"
                      data-testid="input-newsletter-email"
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-primary to-primary/80"
                    disabled={isLoading}
                    data-testid="button-subscribe-newsletter"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
                        Subscribing...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Subscribe Now
                      </>
                    )}
                  </Button>
                </form>
              ) : (
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-primary" />
                  </div>
                  <h4 className="text-lg font-semibold text-card-foreground mb-2">
                    Welcome to Emeraldz!
                  </h4>
                  <p className="text-muted-foreground text-sm mb-4">
                    Thank you for subscribing. Check your email for a confirmation message.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={resetSubscription}
                    data-testid="button-reset-subscription"
                  >
                    Subscribe Another Email
                  </Button>
                </div>
              )}

              {/* Newsletter Benefits */}
              <div className="mt-6 pt-6 border-t border-card-border">
                <p className="text-xs text-muted-foreground mb-3 text-center">
                  What you'll get:
                </p>
                <div className="grid grid-cols-1 gap-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Music className="w-3 h-3 text-primary" />
                    Early access to new releases
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Users className="w-3 h-3 text-primary" />
                    Exclusive artist interviews
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3 text-primary" />
                    Event announcements
                  </div>
                </div>
              </div>
            </Card>

            {/* Social Media & Contact */}
            <Card className="p-8 hover-elevate">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-card-foreground mb-2">
                  Follow Us
                </h3>
                <p className="text-muted-foreground text-sm">
                  Connect with us on social media for daily updates and exclusive content
                </p>
              </div>

              {/* Social Media Links */}
              <div className="space-y-3 mb-6">
                <Button
                  variant="outline"
                  className="w-full justify-start hover-elevate"
                  onClick={() => handleSocialClick("Spotify")}
                  data-testid="button-social-spotify"
                >
                  <SiSpotify className="w-5 h-5 mr-3 text-[#1DB954]" />
                  <div className="flex-1 text-left">
                    <div className="font-medium">Spotify</div>
                    <div className="text-xs text-muted-foreground">Latest playlists & releases</div>
                  </div>
                </Button>

                <Button
                  variant="outline"
                  className="w-full justify-start hover-elevate"
                  onClick={() => handleSocialClick("Instagram")}
                  data-testid="button-social-instagram"
                >
                  <SiInstagram className="w-5 h-5 mr-3 text-[#E4405F]" />
                  <div className="flex-1 text-left">
                    <div className="font-medium">Instagram</div>
                    <div className="text-xs text-muted-foreground">Behind the scenes content</div>
                  </div>
                </Button>

                <Button
                  variant="outline"
                  className="w-full justify-start hover-elevate"
                  onClick={() => handleSocialClick("YouTube")}
                  data-testid="button-social-youtube"
                >
                  <SiYoutube className="w-5 h-5 mr-3 text-[#FF0000]" />
                  <div className="flex-1 text-left">
                    <div className="font-medium">YouTube</div>
                    <div className="text-xs text-muted-foreground">Music videos & documentaries</div>
                  </div>
                </Button>

                <Button
                  variant="outline"
                  className="w-full justify-start hover-elevate"
                  onClick={() => handleSocialClick("X/Twitter")}
                  data-testid="button-social-x"
                >
                  <SiX className="w-5 h-5 mr-3" />
                  <div className="flex-1 text-left">
                    <div className="font-medium">X (Twitter)</div>
                    <div className="text-xs text-muted-foreground">Real-time updates & news</div>
                  </div>
                </Button>
              </div>

              {/* Contact Info */}
              <div className="border-t border-card-border pt-6">
                <h4 className="font-semibold text-card-foreground mb-3 text-sm">
                  Business Inquiries
                </h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>
                    <span className="font-medium">Bookings:</span> booking@emeraldz.com
                  </p>
                  <p>
                    <span className="font-medium">Press:</span> press@emeraldz.com
                  </p>
                  <p>
                    <span className="font-medium">General:</span> info@emeraldz.com
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-12">
            <Badge variant="secondary" className="mb-4">
              Join 10,000+ music lovers
            </Badge>
            <p className="text-muted-foreground text-sm">
              Experience music that shines like emeralds. Subscribe and become part of our growing community.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}