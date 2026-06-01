import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

const Hero = () => {
  return (
    <section className="bg-slate-900 text-white min-h-[90vh] flex items-center justify-center pt-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold mb-6 text-white"
        >
          Website Profesional Mulai <span className="text-cyan-400">Rp150.000</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-slate-300 mb-10 max-w-2xl mx-auto"
        >
          Bantu bisnis Anda tampil profesional di Google dan lebih mudah ditemukan pelanggan.
        </motion.p>
        <motion.a
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          href="https://wa.me/6285716551653"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold py-4 px-8 rounded-full text-lg transition-all shadow-lg shadow-cyan-500/20"
        >
          <MessageCircle size={24} />
          Pesan Sekarang via WhatsApp
        </motion.a>
      </div>
    </section>
  );
};

export default Hero;
