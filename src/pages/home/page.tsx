import { Link } from "react-router-dom";
import Navbar from "../../components/feature/Navbar";
import Footer from "../../components/feature/Footer";
import HeroSection from "./components/HeroSection";
import ServicesOverview from "./components/ServicesOverview";
import ServiceAreaBanner from "./components/ServiceAreaBanner";
import TestimonialsSection from "./components/TestimonialsSection";
import CtaBanner from "./components/CtaBanner";

export default function Home() {
  return (
    <div className="min-h-screen" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Navbar />
      <HeroSection />
      <ServicesOverview />
      <ServiceAreaBanner />
      <TestimonialsSection />
      <CtaBanner />
      <Footer />
    </div>
  );
}
