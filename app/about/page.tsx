import AboutHero from "@/components/aboutus/AboutHero";
import AboutStory from "@/components/aboutus/AboutStory";
import OfferFeatures from "@/components/aboutus/OfferFeatures";
import FooterSection from "@/components/FooterSection";
import Navbar from "@/components/Navbar";



export default function AboutPage() {
  return (
    <>
      <div className="absolute top-4 left-0 right-0 z-50">
              <Navbar />
            </div>

      <AboutHero />

      <AboutStory />

      <OfferFeatures />
    
      <FooterSection />

      {/* About content */}
    </>
  );
}