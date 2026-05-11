/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Check, X } from "lucide-react";

const COMPARISON = [
  { feature: "Calories", prime: "20", other: "150+" },
  { feature: "Coconut Water", prime: "10%", other: "0%" },
  { feature: "Electrolytes", prime: "825mg", other: "250mg" },
  { feature: "Added Sugar", prime: "0g", other: "34g+" },
  { feature: "BCAAs", prime: "Yes", other: "No" },
  { feature: "B Vitamins", prime: "Yes", other: "Limited" },
];

export default function ComparisonTable() {
  return (
    <section className="py-24 bg-white/40 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-brand-gray mb-4 block">Comparison</span>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tighter">PRIME VS OTHERS</h2>
        </motion.div>

        <div className="border border-brand-light-gray rounded-2xl overflow-hidden bg-white shadow-sm">
          <div className="grid grid-cols-3 bg-brand-light-gray/50 border-b border-brand-light-gray">
            <div className="p-5 text-[9px] uppercase tracking-widest font-bold text-brand-gray">Feature</div>
            <div className="p-5 text-[11px] uppercase tracking-widest font-black text-brand-black text-center bg-white border-x border-brand-light-gray">PRIME</div>
            <div className="p-5 text-[9px] uppercase tracking-widest font-bold text-brand-gray text-center">Average Sports Drink</div>
          </div>
          
          {COMPARISON.map((item, index) => (
            <motion.div 
              key={item.feature}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="grid grid-cols-3 border-b border-brand-light-gray last:border-0"
            >
              <div className="p-5 text-xs font-semibold">{item.feature}</div>
              <div className="p-5 text-xs font-black text-center bg-white border-x border-brand-light-gray">
                {item.prime === "Yes" ? <Check className="mx-auto text-green-600 w-4 h-4" /> : item.prime}
              </div>
              <div className="p-5 text-xs font-medium text-brand-gray text-center italic">
                {item.other === "No" ? <X className="mx-auto text-red-400 w-4 h-4" /> : item.other}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
