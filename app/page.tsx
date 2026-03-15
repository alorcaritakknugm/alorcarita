import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TeamProfile from "@/components/TeamProfile";
import Pillars from "@/components/Pillars";
import Location from "@/components/Location";
import Gallery from "@/components/Gallery";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <TeamProfile />
      <Pillars />
      <Location />
      <Gallery />
      <CTA />
      <Footer />
    </main>
  );
}
