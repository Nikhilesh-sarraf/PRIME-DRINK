/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function LifestyleSection() {
  return (
    <section id="stories" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 items-start mb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-brand-gray mb-4 block">Editorial</span>
            <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tighter leading-none mb-6">
              A NEW ERA<br />IN SPORT.
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:w-1/2 lg:pt-8"
          >
            <p className="text-brand-gray text-lg font-light leading-relaxed">
              Hydration is the foundation of greatness. Whether you're on the world stage or just starting your journey, we fuel the drive.
            </p>
          </motion.div>
        </div>

        {/* Featured Image - prime-9 */}
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full aspect-video md:aspect-[21/8] rounded-[3rem] overflow-hidden mb-24 shadow-2xl"
        >
          <img 
            src="/prime-9.png" 
            alt="Lifestyle" 
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div className="py-16 border-y border-brand-light-gray">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <p className="text-2xl md:text-4xl font-display font-light italic leading-tight text-brand-gray mb-12">
              "We're humble enough to know that we haven't reached our prime yet, but bold enough to claim our spot at the table."
            </p>
            <div className="flex flex-wrap justify-center gap-10 md:gap-20">
              <div className="text-center">
                <span className="block text-4xl md:text-5xl font-display font-extrabold mb-1">2022</span>
                <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-brand-gray">Founded</span>
              </div>
              <div className="text-center">
                <span className="block text-4xl md:text-5xl font-display font-extrabold mb-1">100M+</span>
                <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-brand-gray">Bottles Sold</span>
              </div>
              <div className="text-center">
                 <span className="block text-4xl md:text-5xl font-display font-extrabold mb-1">50+</span>
                <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-brand-gray">Countries</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
