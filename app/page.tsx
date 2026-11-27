import Hero from "@/components/landing/Hero";
import AppPreview from "@/components/landing/AppPreview";
import FeatureVideos from "@/components/landing/FeatureVideos";
import MoreFeatures from "@/components/landing/MoreFeatures";
import Scriptures from "@/components/landing/Scriptures";
import Story from "@/components/landing/Story";
import ClosingCta from "@/components/landing/ClosingCta";
import Footer from "@/components/landing/Footer";

export default function HomePage() {
  return (
    <div className="overflow-x-clip font-sans">
      <Hero />
      <AppPreview />
      <FeatureVideos />
      <MoreFeatures />
      <Scriptures />
      <Story />
      <ClosingCta />
      <Footer />
    </div>
  );
}
