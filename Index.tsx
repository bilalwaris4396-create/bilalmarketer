import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import FooterSection from "@/components/FooterSection";

const Index = () => (
  <div className="min-h-screen site-bg relative overflow-hidden">
    {/* Ambient floating orbs */}
    <div className="pointer-events-none absolute top-[20%] -left-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl float-slow" />
    <div className="pointer-events-none absolute top-[55%] -right-32 w-[28rem] h-[28rem] rounded-full bg-fuchsia-500/10 blur-3xl float-slow" style={{ animationDelay: "2s" }} />
    <div className="pointer-events-none absolute top-[80%] left-1/3 w-80 h-80 rounded-full bg-primary/10 blur-3xl float-slow" style={{ animationDelay: "4s" }} />

    <Navbar />
    <main className="relative z-10">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseSection />
      <CaseStudiesSection />
      <TestimonialsSection />
      <ContactSection />
    </main>
    <FooterSection />
  </div>
);

export default Index;
