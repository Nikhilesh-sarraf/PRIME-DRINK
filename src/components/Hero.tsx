import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";

const IMAGES = [
  { url: "/input_file_0.png", alt: "Logan Paul and KSI" },
  { url: "/input_file_1.png", alt: "Strawberry Swirl Edition" }
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % IMAGES.length);
    }, 5000); // 5 seconds interval

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-white flex flex-col pt-16 md:pt-28 pb-16">
      <div className="relative w-full aspect-video md:h-[92vh] overflow-hidden bg-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={IMAGES[currentIndex].url}
              alt={IMAGES[currentIndex].alt}
              className="w-full h-full object-cover object-top"
            />
            {/* Bottom Gradient for Button Contrast */}
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
          </motion.div>
        </AnimatePresence>
        {/* Content Overlay */}
        <div className="absolute inset-0 z-10 flex items-end pb-8 md:pb-12">
          <div className="max-w-7xl mx-auto px-6 w-full text-left">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl"
            >
              <div className="flex flex-wrap gap-3 md:gap-4 justify-start">
                <button className="px-8 md:px-10 py-3 md:py-4 bg-white text-brand-black rounded-full text-[10px] md:text-[12px] uppercase tracking-[0.3em] font-black hover:scale-105 transition-all shadow-2xl">
                  Shop Now
                </button>
                <button className="px-8 md:px-10 py-3 md:py-4 border border-white/40 backdrop-blur-md text-white rounded-full text-[10px] md:text-[12px] uppercase tracking-[0.3em] font-black hover:bg-white/10 transition-all">
                  Watch Campaign
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20"
        >
          <span className="text-[7px] uppercase tracking-[0.4em] font-black text-white/40">Scroll to Explore</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
