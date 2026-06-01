import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = () => (
  <a 
    href="https://wa.me/6285716551653"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 bg-green-500 p-4 rounded-full shadow-2xl z-50 hover:scale-110 transition-transform"
  >
    <MessageCircle size={32} color="white" />
  </a>
);

export default WhatsAppButton;
