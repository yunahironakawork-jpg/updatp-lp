import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Issues from "@/components/Issues";
import DataSection from "@/components/DataSection";
import ServiceOverview from "@/components/ServiceOverview";
import ServiceFeatures from "@/components/ServiceFeatures";
import Includes from "@/components/Includes";
import WhyChoose from "@/components/WhyChoose";
import Pricing from "@/components/Pricing";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import About from "@/components/About";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import MobileStickyCTA from "@/components/MobileStickyCTA";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Issues />
        <DataSection />
        <ServiceOverview />
        <ServiceFeatures />
        <Includes />
        <WhyChoose />
        <Pricing />
        <Process />
        <FAQ />
        <About />
        <FinalCTA />
      </main>
      <Footer />
      <MobileStickyCTA />
    </>
  );
}
