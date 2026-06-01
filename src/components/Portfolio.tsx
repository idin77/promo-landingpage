import React from 'react';
import { motion } from 'motion/react';

const portfolioItems = [
  { title: "Azhar Barbershop", image: "/src/assets/images/portfolio_1_1780307690776.png" },
  { title: "Mitra Bersih Karawang", image: "/src/assets/images/portfolio_2_1780307710311.png" },
  { title: "Ivan Cell", image: "/src/assets/images/portfolio_3_1780307726977.png" },
  { title: "Laundry", image: "/src/assets/images/portfolio_4_1780307742232.png" },
  { title: "Furniture", image: "/src/assets/images/portfolio_5_1780307762070.png" },
  { title: "Klinik", image: "/src/assets/images/portfolio_6_1780307777736.png" },
];

const Portfolio = () => (
  <section className="py-20 bg-slate-950 text-white">
    <div className="max-w-7xl mx-auto px-6">
      <h2 className="text-4xl font-bold text-center mb-16 text-cyan-400">Portfolio</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {portfolioItems.map((item, i) => (
          <motion.div 
            key={i}
            whileHover={{ scale: 1.05 }}
            className="h-48 bg-slate-800 rounded-2xl flex items-center justify-center border border-slate-700 overflow-hidden"
          >
            <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Portfolio;
