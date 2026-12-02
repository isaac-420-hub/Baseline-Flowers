import AwardSection from "@/components/home/AwardSection";
import DeliveryAreasBand from "@/components/home/DeliveryAreasBand";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Hero from "@/components/home/hero-section";
import OurStoryTeaser from "@/components/home/OurStoryTeaser";
import ReviewPlaceholders from "@/components/home/ReviewPlaceholders";
import SeasonalBanner from "@/components/home/SeasonalBanner";
import ShopByOccasion from "@/components/home/ShopByOccasion";
import TrustStrip from "@/components/home/TrustStrip";
import VisitTheShop from "@/components/home/VisitTheShop";
import Navbar from "@/components/navigation/Navbar";

export default function HomePage() {
  return (
    <>
      <SeasonalBanner />
      <main>
        <Hero />
        <TrustStrip />
        <ShopByOccasion />
        <FeaturedProducts />
        <OurStoryTeaser />
        <DeliveryAreasBand />
        <ReviewPlaceholders />
        <AwardSection />
        <VisitTheShop />
      </main>
      {/* Footer will be added in a later prompt */}
    </>
  );
}