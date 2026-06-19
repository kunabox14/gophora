import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { StatsBar } from "@/components/StatsBar";
import { LiveProjects } from "@/components/LiveProjects";
import { HowItWorks } from "@/components/HowItWorks";
import { Audience } from "@/components/Audience";
import { DualValue } from "@/components/DualValue";
import { Testimonials } from "@/components/Testimonials";
import { Pricing } from "@/components/Pricing";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <LiveProjects />
        <HowItWorks />
        <Audience />
        <DualValue />
        <Testimonials />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
