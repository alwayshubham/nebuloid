import FooterSection from "@/components/FooterSection";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import NewArrivals from "@/components/NewArrivals";
import OfferSection from "@/components/OfferSection";
import PopularSection from "@/components/PopularSection";
import TestimonialSection from "@/components/TestimonialSection";

export default function Home() {
  return (
    <>
      <div className="absolute top-4 left-0 right-0 z-50">
        <Navbar />
      </div>

      <Hero />

      <PopularSection />

      <NewArrivals />

      <OfferSection />

      <TestimonialSection />

      <FooterSection />
    </>
  );
}