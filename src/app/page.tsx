import Navbar from "@/components/Navbar";
import NoolScrollHero from "@/components/NoolScrollHero";
import CollectionSection from "@/components/CollectionSection";
import AboutUsSection from "@/components/AboutUsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative w-full bg-transparent min-h-screen">
      <Navbar />
      <NoolScrollHero />
      <CollectionSection />
      <AboutUsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
