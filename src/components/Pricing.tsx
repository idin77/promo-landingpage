import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const Pricing = () => (
  <section className="py-20 bg-slate-900 text-white">
    <div className="max-w-4xl mx-auto px-6">
      <div className="p-10 bg-slate-800/50 rounded-3xl border border-cyan-500/30 shadow-2xl">
        <h2 className="text-3xl font-bold text-center mb-4 text-white">Paket Promo Website</h2>
        <div className="text-5xl font-bold text-center text-cyan-400 mb-8">Rp150.000</div>
        <ul className="space-y-4 mb-8">
          {[
            "Landing Page Profesional",
            "Subdomain HADIGITAL",
            "Hosting 6 bulan",
            "SSL Certificate",
            "Integrasi WhatsApp",
            "Revisi 1x"
          ].map(item => (
            <li key={item} className="flex items-center gap-3">
              <Check className="text-cyan-400" /> {item}
            </li>
          ))}
        </ul>
        <div className="bg-slate-900 p-4 rounded-xl mb-8">
          <p className="font-semibold text-gold-400 text-amber-500">Bonus:</p>
          <p>🎁 Banner Promosi Digital</p>
          <p>🎁 Konsultasi Gratis</p>
        </div>
        <a href="https://wa.me/6285716551653" className="block w-full py-4 text-center bg-cyan-500 text-slate-900 rounded-full font-bold">Pesan Sekarang</a>
      </div>
    </div>
  </section>
);

export default Pricing;
