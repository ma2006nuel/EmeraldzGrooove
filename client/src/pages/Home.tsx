import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturedArtist from "@/components/FeaturedArtist";
import ArtistsShowcase from "@/components/ArtistsShowcase";
import MusicSection from "@/components/MusicSection";
import Reviews from "@/components/Reviews";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <FeaturedArtist />
        <ArtistsShowcase />
        <MusicSection />
        <Reviews />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}