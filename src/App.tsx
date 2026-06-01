/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return (
    <main className="bg-slate-900 min-h-screen">
      <Hero />
      <Features />
      <Pricing />
      <Portfolio />
      <Testimonials />
      <FinalCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}


