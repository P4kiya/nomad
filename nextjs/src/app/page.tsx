import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ShopByCategory from "@/components/ShopByCategory";
import EverydayEssentials from "@/components/EverydayEssentials";
import NewAppleGear from "@/components/NewAppleGear";
import RockyPointBand from "@/components/RockyPointBand";
import CategoryCards from "@/components/CategoryCards";
import CEOQuote from "@/components/CEOQuote";
import HorweenLeather from "@/components/HorweenLeather";
import ShopAllLeather from "@/components/ShopAllLeather";
import Community from "@/components/Community";
import AboutEnvironment from "@/components/AboutEnvironment";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Main Content - no padding so the hero sits behind the fixed header */}
      <div>
        <Hero />
        <ShopByCategory />
        <EverydayEssentials />
        <NewAppleGear />
        <RockyPointBand />
        <CategoryCards />
        <CEOQuote />
        <HorweenLeather />
        <ShopAllLeather />
        <Community />
        <AboutEnvironment />
        <Footer />
      </div>
    </main>
  );
}
