import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle, Zap, Phone, Server, ShieldCheck, Mail, Target } from 'lucide-react';

const features = [
  { icon: Target, title: "Desain Modern & Responsif" },
  { icon: Zap, title: "Mobile Friendly" },
  { icon: Phone, title: "Integrasi WhatsApp" },
  { icon: Server, title: "Hosting Cepat" },
  { icon: ShieldCheck, title: "SSL Certificate" },
  { icon: Mail, title: "Pengerjaan Cepat" },
];

const Features = () => (
  <section className="py-20 bg-slate-950 text-white">
    <div className="max-w-7xl mx-auto px-6">
      <h2 className="text-4xl font-bold text-center mb-16 text-cyan-400">Mengapa Memilih HADIGITAL?</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className="p-8 bg-slate-900 rounded-2xl border border-slate-800 shadow-xl"
          >
            <f.icon className="w-12 h-12 text-cyan-400 mb-6" />
            <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
            <p className="text-slate-400">Cocok untuk UMKM dan bisnis lokal Anda.</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Features;
