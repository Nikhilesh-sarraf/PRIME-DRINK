/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { useRef } from "react";

const FLAVORS = [
  { name: "Blue Raspberry", color: "#2563eb", image: "https://images.unsplash.com/photo-1544145945-f904253db0ad?auto=format&fit=crop&q=80&w=600" },
  { name: "Tropical Punch", color: "#dc2626", image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=600" },
  { name: "Lemon Lime", color: "#84cc16", image: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&q=80&w=600" },
  { name: "Ice Pop", color: "#f8fafc", textColor: "#111", image: "https://images.unsplash.com/photo-1502741126161-b84865508930?auto=format&fit=crop&q=80&w=600" },
  { name: "Meta Moon", color: "#a855f7", image: "https://images.unsplash.com/photo-1549466699-912a20e2ef74?auto=format&fit=crop&q=80&w=600" },
];

export default function FlavorShowcase() {
  return (
    <section id="flavors" className="py-16 bg-white/40 backdrop-blur-sm overflow-hidden border-y border-white/20">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tighter mb-4">
            BORN FROM OBSESSION.
          </h2>
          <p className="max-w-lg text-brand-gray text-base font-light">
            We've spent thousands of hours perfecting our flavors so you don't have to settle for anything less than perfection.
          </p>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Category 1: Hydration */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center group"
        >
          <div className="relative w-full aspect-square mb-8 overflow-hidden rounded-[3rem] bg-white border border-black/5 flex items-center justify-center p-4 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.08)] group-hover:shadow-[0_50px_100px_-20px_rgba(0,0,0,0.12)] transition-all duration-700">
            <img 
              src="/prime-6.png" 
              alt="Prime Hydration Bottles" 
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-1000 ease-out" 
            />
          </div>
          <button className="bg-brand-black text-white px-16 py-5 rounded-xl font-black uppercase tracking-[0.3em] text-sm hover:scale-105 active:scale-95 transition-all shadow-2xl flex flex-col items-center gap-1">
            <span className="text-[9px] opacity-60">SHOP</span>
            <span>HYDRATION</span>
          </button>
        </motion.div>

        {/* Category 2: Hydration+ */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center group"
        >
          <div className="relative w-full aspect-square mb-8 overflow-hidden rounded-[3rem] bg-white border border-black/5 flex items-center justify-center p-4 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.08)] group-hover:shadow-[0_50px_100px_-20px_rgba(0,0,0,0.12)] transition-all duration-700">
            <img 
              src="/prime-7.png" 
              alt="Prime Hydration+ Sticks" 
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-1000 ease-out" 
            />
          </div>
          <button className="bg-brand-black text-white px-16 py-5 rounded-xl font-black uppercase tracking-[0.3em] text-sm hover:scale-105 active:scale-95 transition-all shadow-2xl flex flex-col items-center gap-1">
            <span className="text-[9px] opacity-60">SHOP</span>
            <span>HYDRATION+</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
