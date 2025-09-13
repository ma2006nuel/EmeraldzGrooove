import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote } from "lucide-react";

interface Review {
  id: string;
  type: "fan" | "media" | "industry";
  author: string;
  title?: string;
  organization?: string;
  rating?: number;
  content: string;
  date: string;
}

export default function Reviews() {
  // todo: remove mock functionality - replace with real review data
  const reviews: Review[] = [
    {
      id: "1",
      type: "media",
      author: "Electronic Music Weekly",
      title: "Album Review",
      content: "Emeraldz continues to push the boundaries of electronic music with their latest releases. The production quality is absolutely stunning, and each track feels like a carefully crafted gem.",
      rating: 5,
      date: "2024-01-15"
    },
    {
      id: "2", 
      type: "fan",
      author: "Sarah M.",
      content: "I've been following Emeraldz since day one and they never disappoint. BobbySkyz has an incredible ear for talent and the label's sound is so unique and polished.",
      rating: 5,
      date: "2024-01-10"
    },
    {
      id: "3",
      type: "industry",
      author: "DJ Marcus",
      title: "Industry Professional",
      organization: "Pulse Radio",
      content: "As a DJ, I'm always looking for tracks that stand out on the dancefloor. Emeraldz delivers consistently with their crisp production and innovative soundscapes.",
      rating: 5,
      date: "2024-01-08"
    },
    {
      id: "4",
      type: "fan", 
      author: "Alex R.",
      content: "The quality of music coming from Emeraldz is unmatched. Every release feels like an event. Can't wait to see what they have in store next!",
      rating: 5,
      date: "2024-01-05"
    },
    {
      id: "5",
      type: "media",
      author: "Bass Magazine",
      title: "Label Spotlight",
      content: "Emeraldz has quickly established itself as a force to be reckoned with in the electronic music scene. Their attention to detail and artist development is impressive.",
      rating: 5,
      date: "2024-01-03"
    },
    {
      id: "6",
      type: "fan",
      author: "Maya L.", 
      content: "Found Emeraldz through Luna Verde's latest track and now I'm obsessed with the whole label. The music is so atmospheric and well-produced.",
      rating: 5,
      date: "2024-01-01"
    }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case "media":
        return "bg-primary text-primary-foreground";
      case "industry":
        return "bg-accent text-accent-foreground";
      case "fan":
        return "bg-secondary text-secondary-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "media":
        return "Media Review";
      case "industry":
        return "Industry Pro";
      case "fan":
        return "Fan Review";
      default:
        return type;
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? "text-primary fill-primary" : "text-muted"
        }`}
      />
    ));
  };

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            What People Are Saying
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hear from fans, media, and industry professionals about their experience with 
            Emeraldz music and our talented artists.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <Card key={review.id} className="p-6 hover-elevate h-full flex flex-col hover:scale-105 hover:-rotate-1 transition-all duration-300 ease-out hover:shadow-xl hover:shadow-primary/10">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <Badge className={`text-xs ${getTypeColor(review.type)}`}>
                  {getTypeLabel(review.type)}
                </Badge>
                {review.rating && (
                  <div className="flex items-center gap-1">
                    {renderStars(review.rating)}
                  </div>
                )}
              </div>

              {/* Quote Icon */}
              <Quote className="w-8 h-8 text-primary mb-4 opacity-60" />

              {/* Content */}
              <blockquote className="text-card-foreground leading-relaxed mb-4 flex-1">
                "{review.content}"
              </blockquote>

              {/* Author Info */}
              <div className="border-t border-card-border pt-4 mt-auto">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-card-foreground text-sm">
                      {review.author}
                    </p>
                    {review.title && (
                      <p className="text-primary text-xs font-medium">
                        {review.title}
                      </p>
                    )}
                    {review.organization && (
                      <p className="text-muted-foreground text-xs">
                        {review.organization}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-muted-foreground text-xs">
                      {new Date(review.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-card rounded-lg p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">4.9</div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
              <div className="flex justify-center mt-2">
                {renderStars(5)}
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">250+</div>
              <div className="text-sm text-muted-foreground">Fan Reviews</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">15+</div>
              <div className="text-sm text-muted-foreground">Media Features</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">30+</div>
              <div className="text-sm text-muted-foreground">Industry Endorsements</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}