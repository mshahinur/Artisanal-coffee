import HeroSequence from "@/components/HeroSequence";
import StorySection from "@/components/StorySection";
import FeatureSection from "@/components/FeatureSection";
import ProductSection from "@/components/ProductSection";
import ProductDetails from "@/components/ProductDetails";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-bg">
      <HeroSequence />
      <StorySection />
      <FeatureSection />
      <ProductSection />
      <ProductDetails />
      <CTASection />
      <Footer />
    </main>
  );
}
