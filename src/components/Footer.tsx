/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function Footer() {
  return (
    <footer className="bg-white/40 backdrop-blur-sm pt-20 pb-16 border-t border-brand-light-gray">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-end mb-20">
          <div>
            <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tighter mb-8 leading-none">
              FUEL YOUR<br />PRIME.
            </h2>
            <div className="flex gap-3">
              <input 
                type="email" 
                placeholder="Stay updated" 
                className="bg-brand-light-gray border-none px-5 py-3 rounded-full w-full max-w-xs focus:ring-1 focus:ring-brand-black transition-all outline-none text-sm"
              />
              <button className="px-6 py-3 bg-brand-black text-white rounded-full text-[9px] uppercase tracking-widest font-bold">
                Join
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
            <div>
              <h4 className="text-[9px] uppercase tracking-widest font-bold text-brand-gray mb-5">Products</h4>
              <ul className="space-y-3 text-[11px] font-semibold uppercase tracking-tighter">
                <li><a href="#" className="hover:text-brand-gray transition-colors">Hydration</a></li>
                <li><a href="#" className="hover:text-brand-gray transition-colors">Energy</a></li>
                <li><a href="#" className="hover:text-brand-gray transition-colors">Sticks</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[9px] uppercase tracking-widest font-bold text-brand-gray mb-5">Community</h4>
              <ul className="space-y-3 text-[11px] font-semibold uppercase tracking-tighter">
                <li><a href="#" className="hover:text-brand-gray transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-brand-gray transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-brand-gray transition-colors">Store Locator</a></li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <h4 className="text-[9px] uppercase tracking-widest font-bold text-brand-gray mb-5">Connect</h4>
              <ul className="space-y-3 text-[11px] font-semibold uppercase tracking-tighter">
                <li><a href="#" className="hover:text-brand-gray transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-brand-gray transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-brand-gray transition-colors">TikTok</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-brand-light-gray gap-6">
          <div className="text-[9px] uppercase font-bold tracking-tighter text-brand-gray">
            © 2026 PRIME Hydration. LLC. All Rights Reserved.
          </div>
          <div className="flex gap-6 text-[9px] uppercase font-bold tracking-tighter">
            <a href="#" className="hover:text-brand-gray transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-gray transition-colors">Terms of Service</a>
          </div>
          <div className="flex items-center">
            <img 
              src="/prime-logo.png" 
              alt="PRIME Logo" 
              className="h-6 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
