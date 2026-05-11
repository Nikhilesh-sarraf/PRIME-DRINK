/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

const ARC_IMAGES = [
  { url: "/prime-1.png", angle: -35, x: -350, y: 180 },
  { url: "/prime-2.png", angle: -15, x: -180, y: 80 },
  { url: "/prime-3.png", angle: 0, x: 0, y: 20 },
  { url: "/prime-4.png", angle: 15, x: 180, y: 80 },
  { url: "/prime-5.png", angle: 35, x: 350, y: 180 },
];

export default function ArcShowcase() {
  return (
    <section className="relative min-h-[600px] w-full flex flex-col items-center justify-end pt-24 pb-24 overflow-hidden bg-white z-20 rounded-t-[80px]">
      <div className="relative w-full max-w-[1200px] mx-auto flex items-center justify-center min-h-[400px]">
        
        {/* The Arc of Images */}
        <div className="absolute top-0 w-full flex items-center justify-center pointer-events-none">
          {ARC_IMAGES.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.6, y: 150, x: 0 }}
              whileInView={{ 
                opacity: 1, 
                scale: 1, 
                x: img.x, 
                y: img.y,
                rotate: img.angle 
              }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                duration: 1.5, 
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="absolute w-32 h-32 md:w-52 md:h-52 bg-brand-light-gray rounded-[1.5rem] shadow-2xl overflow-hidden pointer-events-auto border-4 border-white"
            >
              <img 
                src={img.url} 
                alt={`Prime Moment ${i}`}
                className="w-full h-full object-cover transition-all duration-700"
              />
            </motion.div>
          ))}
        </div>

        {/* Central Text Block */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-center z-10 max-w-xl px-6 mt-32"
        >
          <div className="w-10 h-10 mb-8 mx-auto flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-full h-full fill-brand-black" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
            </svg>
          </div>
          <h2 className="text-2xl md:text-3xl font-display font-medium text-brand-black leading-tight tracking-tight text-balance">
            The mission of providing elite hydration has remained a manual process for years, until now.
          </h2>
        </motion.div>
      </div>
    </section>
  );
}
