import React from 'react';
import { Leaf, Sparkles, Heart } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#f9f8f4] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#1b2d1f]/10 animate-in zoom-in-95 duration-200">
        <div className="p-6 sm:p-10 space-y-6">
          <div className="flex items-center justify-between border-b border-[#1b2d1f]/10 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#1b2d1f] text-white flex items-center justify-center">
                <Leaf className="w-5 h-5" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-[#1b2d1f]">About Prakriti Soap</h2>
            </div>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-700 hover:bg-gray-200 transition-colors"
            >
              ✕
            </button>
          </div>

          <div className="space-y-4 text-sm text-[#1b2d1f]/80 leading-relaxed">
            <p>
              Welcome to <span className="font-bold text-[#1b2d1f]">Prakriti Soap</span>, where our timeless philosophy is simple: <em className="font-serif font-bold">Pure by Nature, Gentle on You.</em>
            </p>
            <p>
              Founded with a deep reverence for botanical heritage and holistic well-being, every single bar of soap is meticulously handcrafted using traditional cold-process techniques. We harness the purest cold-pressed oils, fresh organic herbs, crushed neem leaves, and natural plant extracts without any harsh synthetic detergents, parabens, or artificial sulphates.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4">
              <div className="bg-white p-4 rounded-2xl border border-gray-200 text-center space-y-1">
                <Sparkles className="w-5 h-5 text-[#4a7c59] mx-auto" />
                <h4 className="font-serif font-bold text-[#1b2d1f]">100% Handcrafted</h4>
                <p className="text-xs text-gray-500">Made in small artisanal batches</p>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-gray-200 text-center space-y-1">
                <Leaf className="w-5 h-5 text-[#4a7c59] mx-auto" />
                <h4 className="font-serif font-bold text-[#1b2d1f]">Botanical Pure</h4>
                <p className="text-xs text-gray-500">Zero synthetic chemicals</p>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-gray-200 text-center space-y-1">
                <Heart className="w-5 h-5 text-[#4a7c59] mx-auto" />
                <h4 className="font-serif font-bold text-[#1b2d1f]">Eco-Friendly</h4>
                <p className="text-xs text-gray-500">Sustainable ingredients & packaging</p>
              </div>
            </div>
            <p>
              Whether you seek the purifying antibacterial touch of our signature Neem soap, the calming hydration of Aloe Vera, or the radiant glow of Turmeric, Prakriti Soap invites you to experience true skin harmony every single day.
            </p>
          </div>

          <div className="pt-4 border-t border-[#1b2d1f]/10 text-center">
            <button
              onClick={onClose}
              className="px-8 py-3 rounded-full bg-[#1b2d1f] text-white text-sm font-medium hover:bg-[#2c4832] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
