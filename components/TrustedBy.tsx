'use client';

import { motion } from 'motion/react';

const logos = [
  'Google', 'Microsoft', 'Amazon', 'Netflix', 'Meta', 'Apple', 'Adobe', 'Slack'
];

export function TrustedBy() {
  return (
    <section className="py-12 border-y border-slate-100 bg-white">
      <div className="container mx-auto px-4">
        <p className="text-center text-sm font-bold text-slate-400 uppercase tracking-widest mb-8">
          Trusted by over 15,000 companies and millions of learners worldwide
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {logos.map((logo, index) => (
            <motion.div
              key={logo}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-2xl font-black text-slate-800 tracking-tighter"
            >
              {logo}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
