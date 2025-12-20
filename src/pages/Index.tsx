import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import HowItWorks from "@/components/home/HowItWorks";
import TransportModes from "@/components/home/TransportModes";
import Features from "@/components/home/Features";
import CTASection from "@/components/home/CTASection";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <HowItWorks />
      <TransportModes />
      <Features />
      <CTASection />
      <Footer />
    </main>
  );
};

export default Index;
