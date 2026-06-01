import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

const FinalCTA = () => (
  <section className="py-20 bg-slate-950 text-center">
    <div className="max-w-4xl mx-auto px-6">
      <h2 className="text-4xl font-bold text-white mb-8">Siap Membawa Bisnis Anda ke Dunia Digital?</h2>
      <a 
        href="https://wa.me/6285716551653"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold py-5 px-10 rounded-full text-xl transition-all shadow-lg shadow-cyan-500/30"
      >
        <MessageCircle size={28} />
        Chat WhatsApp Sekarang (085716551653)
      </a>
    </div>
  </section>
);

export default FinalCTA;
