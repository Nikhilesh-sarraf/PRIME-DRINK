/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

const TESTIMONIALS = [
  {
    quote: "Prime is the only thing I drink during my camps. The flavor is unmatched and the hydration is real.",
    author: "@LoganPaul",
    role: "Co-Founder"
  },
  {
    quote: "We didn't just want another sports drink. We wanted the best sports drink. Mission accomplished.",
    author: "@KSI",
    role: "Co-Founder"
  },
  {
    quote: "The electrolyte content is insane compared to what I was using before. No more cramping.",
    author: "Pro Athlete",
    role: "Verified User"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-brand-light-gray">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col h-full"
            >
              <span className="text-3xl text-brand-black/20 font-serif mb-4">“</span>
              <p className="text-lg md:text-xl font-light italic leading-relaxed mb-6 flex-grow">
                {t.quote}
              </p>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest">{t.author}</h4>
                <p className="text-[9px] text-brand-gray uppercase tracking-widest font-medium mt-1">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
