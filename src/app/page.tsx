import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import VideoShowcase from "@/components/VideoShowcase";
import Stats from "@/components/Stats";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-violet-500/30">
      <Navbar />
      <Hero />
      <Services />
      <VideoShowcase />
      <Stats />
      <CTA />
      <Footer />
    </main>
  );
}
