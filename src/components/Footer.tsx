import React from 'react';

interface FooterProps {
  onOpenAbout: () => void;
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAbout, onOpenContact }) => {
  return (
    <footer className="bg-[#122214] text-[#f9f8f4] py-12 sm:py-16 border-t border-[#1b2d1f]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-white/10 pb-8">
          <div className="text-center md:text-left">
            <span className="font-serif text-2xl font-bold tracking-wider text-white">
              PRAKRITI SOAP
            </span>
            <span className="block text-xs tracking-[0.2em] uppercase text-gray-400 mt-1">
              Pure by Nature, Gentle on You
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-xs sm:text-sm font-medium text-gray-300">
            <button onClick={onOpenAbout} className="hover:text-white transition-colors">
              Privacy Policy
            </button>
            <button onClick={onOpenAbout} className="hover:text-white transition-colors">
              Terms of Service
            </button>
            <button onClick={onOpenAbout} className="hover:text-white transition-colors">
              Shipping Info
            </button>
            <button onClick={onOpenAbout} className="hover:text-white transition-colors">
              Returns
            </button>
            <button onClick={onOpenContact} className="hover:text-white transition-colors">
              Contact
            </button>
          </div>
        </div>

        <div className="text-center text-xs text-gray-400">
          <p>© 2024 PRAKRITI SOAP. Pure by Nature, Gentle on You.</p>
          <p className="mt-1">Contact: 95794 08654 | Kala Maroti Road, Old City, Ambika Tailor, Akola</p>
        </div>
      </div>
    </footer>
  );
};
