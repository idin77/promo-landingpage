import React from 'react';
import { motion } from 'motion/react';

const testimonials = [
  { name: "Andi", text: "Website sangat cepat dan profesional! Bisnis saya meningkat." },
  { name: "Budi", text: "Harga murah tapi kualitas jempolan. Sangat puas." },
  { name: "Citra", text: "Pengerjaan cepat, admin ramah, web tampil cantik!" },
];

const Testimonials = () => (
  <section className="py-20 bg-slate-900 text-white">
    <div className="max-w-7xl mx-auto px-6">
      <h2 className="text-4xl font-bold text-center mb-16 text-cyan-400">Testimoni</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <div key={i} className="p-8 bg-slate-800 rounded-2xl border border-slate-700">
            <p className="mb-4 italic">"{t.text}"</p>
            <p className="font-bold text-cyan-400">- {t.name}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
