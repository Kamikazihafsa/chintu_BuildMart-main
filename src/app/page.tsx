import HeroSection from "@/components/home/HeroSection";
import CategoryGrid from "@/components/home/CategoryGrid";
import TopCategoriesBar from "@/components/home/TopCategoriesBar";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import PromoSection from "@/components/home/PromoSection";
import TrendingCategories from "@/components/home/TrendingCategories";
import StatsSection from "@/components/home/StatsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoryGrid />
      <TopCategoriesBar />
      <FeaturedProducts />
      <PromoSection />
      <TrendingCategories />
      <StatsSection />
      <TestimonialsSection />
    </>
  );
}
