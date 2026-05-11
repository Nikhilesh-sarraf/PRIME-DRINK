/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

interface Product {
  id: number | string;
  name: string;
  image: string;
}

interface ProductShowcaseProps {
  title: string;
  products: Product[];
  bgColor?: string;
}

export default function ProductShowcase({ title, products, bgColor = "bg-white" }: ProductShowcaseProps) {
  return (
    <section className={`pt-6 pb-10 ${bgColor} overflow-hidden`}>
      <div className="max-w-[1800px] mx-auto px-6">
        {/* Title */}
        <motion.h2 
          initial={{ opacity: 0, letterSpacing: "0.1em" }}
          whileInView={{ opacity: 1, letterSpacing: "0.3em" }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-4xl md:text-[8rem] font-display font-black text-center mb-8 text-brand-black leading-none uppercase"
        >
          {title}
        </motion.h2>

        {/* Product Grid */}
        <div className={`grid grid-cols-2 ${products.length === 3 ? 'md:grid-cols-3 max-w-[1000px]' : 'md:grid-cols-5 max-w-[1600px]'} gap-10 md:gap-8 mx-auto`}>
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="flex flex-col items-center group"
            >
              <div className="relative aspect-[1/2] w-full mb-6 transform group-hover:scale-105 transition-transform duration-700 ease-out">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-contain"
                />
              </div>
              <h4 className="text-[11px] font-black text-center mb-6 tracking-[0.2em] leading-tight h-10 flex items-center justify-center uppercase">
                {product.name}
              </h4>
              <button className="px-8 py-3 border border-black/10 text-[10px] font-black uppercase tracking-widest hover:bg-brand-black hover:text-white hover:border-brand-black transition-all">
                Learn More
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
