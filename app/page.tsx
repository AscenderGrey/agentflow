import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import SocialProof from "@/components/social-proof";
import Services from "@/components/services";
import HowItWorks from "@/components/how-it-works";
import Benefits from "@/components/benefits";
import Pricing from "@/components/pricing";
import CTA from "@/components/cta";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <SocialProof />
      <Services />
      <HowItWorks />
      <Benefits />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}
