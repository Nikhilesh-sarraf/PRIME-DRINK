/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Zap, Droplets, Heart, ShieldCheck } from "lucide-react";

const BENEFITS = [
  {
    icon: <Droplets className="w-6 h-6" />,
    title: "10% Coconut Water",
    description: "Packed with potassium for optimal cellular hydration and fluid balance."
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "825mg Electrolytes",
    description: "Crucial for nerve and muscle function, especially during intense training."
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: "250mg BCAA",
    description: "Branched-chain amino acids to support muscle recovery and reduce fatigue."
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "B Vitamins",
    description: "Essential for converting food into energy and supporting metabolism."
  }
];

export default function PerformanceSection() {
  return (
    <section id="benefits" className="relative py-16 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tighter mb-4 uppercase">
            Energy & Hydration.
          </h2>
          <p className="max-w-lg text-brand-gray text-base font-light">
            Whether you need a caffeine boost or elite recovery, we've got you covered with our latest lineup.
          </p>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Category 1: Energy */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center group"
        >
          <div className="relative w-full aspect-square mb-8 overflow-hidden rounded-[3rem] bg-white border border-black/5 flex items-center justify-center p-4 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.08)] group-hover:shadow-[0_50px_100px_-20px_rgba(0,0,0,0.12)] transition-all duration-700">
            <img 
              src="/prime-8.png" 
              alt="Prime Energy" 
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-1000 ease-out" 
            />
          </div>
          <button className="bg-brand-black text-white px-16 py-5 rounded-xl font-black uppercase tracking-[0.3em] text-sm hover:scale-105 active:scale-95 transition-all shadow-2xl flex flex-col items-center gap-1">
            <span className="text-[9px] opacity-60">SHOP</span>
            <span>ENERGY</span>
          </button>
        </motion.div>

        {/* Category 2: Features/Icons */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center group"
        >
          <div className="relative w-full aspect-square mb-8 overflow-hidden rounded-[3rem] bg-white border border-black/5 flex items-center justify-center p-4 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.08)] group-hover:shadow-[0_50px_100px_-20px_rgba(0,0,0,0.12)] transition-all duration-700">
            <img 
              src="/prime-9.png" 
              alt="Prime Benefits" 
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-1000 ease-out" 
            />
          </div>
          <button className="bg-brand-black text-white px-16 py-5 rounded-xl font-black uppercase tracking-[0.3em] text-sm hover:scale-105 active:scale-95 transition-all shadow-2xl flex flex-col items-center gap-1">
            <span className="text-[9px] opacity-60">EXPLORE</span>
            <span>BENEFITS</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
