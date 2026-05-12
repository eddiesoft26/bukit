import { Navbar } from "@/components/landing/navbar";
import { HeroSection } from "@/components/landing/hero-section";
import { HowItWorks } from "@/components/landing/how-it-works";
import { SafetySection } from "@/components/landing/safety-section";
import { BecomeCleaner } from "@/components/landing/become-cleaner";
import { Footer } from "@/components/landing/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <HowItWorks />
        <SafetySection />
        <BecomeCleaner />
      </main>
      <Footer />
    </>
  );
}