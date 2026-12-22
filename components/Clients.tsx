'use client';

import { motion } from 'motion/react';

const CLIENTS = [
  'Meghmani Industries',
  'DOMS Pharmaceuticals',
  'Vijay Sales',
  'Kanha Oil',
  'IFFCO',
  'IKC',
  'Kavit Soap',
  'Amrut International',
  'Aelicure Pharma',
  'Glexon Healthcare',
  'Nexlife Nutriscience',
  'Anoopam Cosmetics',
  'Cosmetica Science',
  'Sheetal IceCream',
  'Laxmi Aggarbatti',
  'Lunar Lubricants',
];

export default function Clients() {
  return (
    <section id="clients" className="py-24 bg-white text-[#111111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#092E20]/60">
            Trusted By
          </span>
          <h2 className="text-4xl lg:text-5xl font-serif text-[#092E20] leading-tight">
            Our Trusted Clients
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {CLIENTS.map((name, index) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
              className="border border-gray-200 rounded p-6 text-center bg-[#f5f5f5] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500"
            >
              <p className="font-serif text-lg text-[#092E20]">{name}</p>
              <div className="w-8 h-px bg-[#D4AF37] mx-auto mt-3" />
            </motion.div>
          ))}
        </div>

        <p className="text-center text-gray-600 mt-10 font-light">
          And many more valued clients
        </p>
      </div>
    </section>
  );
}
