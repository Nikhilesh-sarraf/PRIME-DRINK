/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Search, Menu, X, ShoppingBag } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [region, setRegion] = useState("US");

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] transition-all duration-500">
      {/* Top Bar: Region, Logo, Actions */}
      <div className="bg-white/95 backdrop-blur-lg border-b border-brand-light-gray shadow-sm">
        <div className="max-w-[1800px] mx-auto px-6 h-14 md:h-16 flex items-center justify-between">
          {/* Left: Region Switcher */}
          <div className="hidden md:flex items-center gap-3">
            <button 
              onClick={() => setRegion("US")}
              className={`px-2 py-0.5 border text-[9px] font-black tracking-widest transition-all ${region === "US" ? "border-brand-black bg-brand-black text-white" : "border-brand-light-gray text-brand-gray hover:border-brand-black"}`}
            >
              US
            </button>
            <button 
              onClick={() => setRegion("UK")}
              className={`px-2 py-0.5 border text-[9px] font-black tracking-widest transition-all ${region === "UK" ? "border-brand-black bg-brand-black text-white" : "border-brand-light-gray text-brand-gray hover:border-brand-black"}`}
            >
              UK
            </button>
          </div>

          {/* Center: Hero Logo (Image) */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center"
          >
            <img 
              src="/prime-logo.png" 
              alt="PRIME Logo" 
              className="h-6 md:h-8 w-auto object-contain"
            />
          </motion.div>

          {/* Right: Search & Cart */}
          <div className="flex items-center gap-3 md:gap-5">
            <button className="p-1.5 hover:scale-110 transition-transform">
              <Search size={16} strokeWidth={2.5} />
            </button>
            <button className="hidden md:flex items-center gap-2 group">
              <span className="text-[9px] font-black uppercase tracking-[0.2em] group-hover:text-brand-gray transition-colors">Buy Prime</span>
              <div className="relative">
                <ShoppingBag size={16} strokeWidth={2.5} />
                <span className="absolute -top-1 -right-1 bg-brand-black text-white text-[7px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold">0</span>
              </div>
            </button>
            
            <button 
              className="md:hidden p-1.5"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Secondary Bar: Main Links (Centered) */}
      <div className="hidden md:block bg-white/70 backdrop-blur-sm border-b border-brand-light-gray/50">
        <div className="max-w-7xl mx-auto px-6 h-10 flex items-center justify-center gap-10">
          {["Shop", "About Prime", "Where to Buy", "Verify Your Prime"].map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 + i * 0.05 }}
              className="text-[9px] uppercase tracking-[0.25em] font-black text-brand-black hover:text-brand-gray transition-colors"
            >
              {item}
            </motion.a>
          ))}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, x: "100%" }}
          animate={{ opacity: 1, x: 0 }}
          className="md:hidden fixed inset-0 bg-white z-50 flex flex-col p-10 pt-24"
        >
          <button 
            onClick={() => setIsOpen(false)}
            className="absolute top-6 right-6 p-2"
          >
            <X size={32} />
          </button>
          
          <div className="flex flex-col gap-10">
            {["Shop", "About Prime", "Where to Buy", "Verify Your Prime", "Flavors"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-4xl font-display font-extrabold tracking-tighter uppercase grayscale hover:grayscale-0 transition-all"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>

          <div className="mt-auto border-t border-brand-light-gray pt-10 flex flex-col gap-6">
             <div className="flex gap-4">
                <button className="flex-1 py-4 border border-brand-black text-[10px] font-black tracking-widest uppercase">US Store</button>
                <button className="flex-1 py-4 border border-brand-light-gray text-brand-gray text-[10px] font-black tracking-widest uppercase">UK Store</button>
             </div>
             <button className="w-full py-5 bg-brand-black text-white text-xs font-black tracking-[0.3em] uppercase">
                Find a Store
             </button>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
