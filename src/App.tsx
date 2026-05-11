/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ArcShowcase from "./components/ArcShowcase";
import FlavorShowcase from "./components/FlavorShowcase";
import ProductShowcase from "./components/ProductShowcase";
import PerformanceSection from "./components/PerformanceSection";
import ComparisonTable from "./components/ComparisonTable";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import { GlassFilter } from "./components/ui/liquid-glass";

const HYDRATION_PRODUCTS = [
  { id: 1, name: "STRAWBERRY SWIRL", image: "/bo1.png" },
  { id: 2, name: "FROSTBITE FUSION", image: "/bo2.png" },
  { id: 3, name: "ORANGE SWIRL, CITRUS TIDE, ICE POP", image: "/bo3.png" },
  { id: 4, name: "SNOWBALL SLUSHY", image: "/bo4.png" },
  { id: 5, name: "KIWI BERRY", image: "/bo5.png" }
];

const ENERGY_PRODUCTS = [
  { id: 1, name: "STRAWBERRY WATERMELON", image: "/can1.png" },
  { id: 2, name: "BLUE RASPBERRY", image: "/can2.png" },
  { id: 3, name: "TROPICAL PUNCH", image: "/can3.png" },
  { id: 4, name: "ORANGE MANGO", image: "/can4.png" },
  { id: 5, name: "LEMON LIME", image: "/can5.png" }
];

const STICK_PRODUCTS = [
  { id: 1, name: "ICE POP", image: "/st1.png" },
  { id: 2, name: "TROPICAL PUNCH", image: "/st2.png" },
  { id: 3, name: "BLUE RASPBERRY", image: "/st3.png" }
];

export default function App() {
  return (
    <main className="relative selection:bg-brand-black selection:text-white min-h-screen">
      {/* Background Theme Layer */}
      <div 
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{
          background: `url("https://images.unsplash.com/photo-1432251407527-504a6b4174a2?q=80&w=1480&auto=format&fit=crop") center center`,
          backgroundSize: '100% auto',
          backgroundRepeat: 'repeat-y',
          animation: "moveBackground 300s linear infinite",
          opacity: 0.15
        }}
      />
      <GlassFilter />
      <Navbar />
      <Hero />
      <ArcShowcase />
      <ProductShowcase title="HYDRATION" products={HYDRATION_PRODUCTS} />
      <FlavorShowcase />
      <ProductShowcase title="ENERGY" products={ENERGY_PRODUCTS} />
      <PerformanceSection />
      <ProductShowcase title="HYDRATION STICKS" products={STICK_PRODUCTS} />
      <ComparisonTable />
      <Testimonials />
      <Footer />
    </main>
  );
}

