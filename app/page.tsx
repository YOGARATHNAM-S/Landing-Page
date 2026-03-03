import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ScrollCanvas from "./components/ScrollCanvas";
import StorySection from "./components/StorySection";
import MarqueeSection from "./components/MarqueeSection";
import CraftSection from "./components/CraftSection";
import IngredientsSection from "./components/IngredientsSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="bg-brand-black">
      {/* Fixed Navigation */}
      <Navbar />

      {/* 1. Hero — Immersive Opening */}
      <HeroSection />

      {/* 2. Scroll-Driven Canvas Animation — Product Reveal */}
      <ScrollCanvas />

      {/* 3. Story Section */}
      <StorySection />

      {/* 4. Marquee Divider */}
      <MarqueeSection />

      {/* 5. Craft Section — 100% Cold-Pressed */}
      <CraftSection />

      {/* 6. Ingredients — No Preservatives */}
      <IngredientsSection />

      {/* 7. Final CTA */}
      <CTASection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
