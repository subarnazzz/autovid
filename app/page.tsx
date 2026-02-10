import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { VideoShowcase } from "@/components/VideoShowcase";
import { HowItWorks } from "@/components/HowItWorks";
import { Alternatives } from "@/components/Alternatives";
import { Pricing } from "@/components/Pricing";
import { FAQ } from "@/components/FAQ";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />
      <Hero />
      <VideoShowcase />
      <HowItWorks />
      <Alternatives />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  );
}
