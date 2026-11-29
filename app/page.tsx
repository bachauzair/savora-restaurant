import HeroSection from "../components/home/HeroSection";
import FeaturedCategories from "../components/home/FeaturedCategories";
import PopularDishes from "../components/home/PopularDishes";
import AboutSavora from "../components/home/AboutSavora";
import SpecialOffers from "../components/home/SpecialOffers";
import Testimonials from "../components/home/Testimonials";
import FinalCallout from "../components/home/FinalCallout";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <FeaturedCategories />
      <PopularDishes />
      <AboutSavora />
      <SpecialOffers />
      <Testimonials />
      <FinalCallout />
    </main>
  );
}
