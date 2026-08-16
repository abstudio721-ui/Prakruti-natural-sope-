import React from 'react';
import { ShieldCheck, Sparkles } from 'lucide-react';

interface HeroProps {
  onExploreSoaps: () => void;
  onContactUs: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreSoaps, onContactUs }) => {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-16 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Column: Text & CTA */}
          <div className="flex-1 text-center lg:text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1b2d1f]/10 text-[#1b2d1f] text-xs font-semibold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#1b2d1f]" />
              Natural Skincare
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#1b2d1f] leading-[1.1]">
              Pure by Nature. <br />
              <span className="italic font-normal text-[#2c4832]">Gentle on You.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#1b2d1f]/80 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Experience the refreshing goodness of authentic natural care, handcrafted for your everyday wellness with botanical extracts and pure essential oils.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={onExploreSoaps}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#1b2d1f] text-[#f9f8f4] font-medium tracking-wide hover:bg-[#2c4832] transition-all shadow-md hover:shadow-lg text-center"
              >
                Explore Neem Soap
              </button>
              <button
                onClick={onContactUs}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-[#1b2d1f]/30 text-[#1b2d1f] font-medium tracking-wide hover:bg-[#1b2d1f]/5 transition-all text-center"
              >
                Contact Us
              </button>
            </div>
          </div>

          {/* Right Column: Hero Image with Badge */}
          <div className="flex-1 relative w-full max-w-lg lg:max-w-none">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] sm:aspect-[16/11] bg-[#eef1ed]">
              <img
                src="https://images.unsplash.com/photo-1608248597359-9d7b407b032d?auto=format&fit=crop&q=80&w=1000"
                alt="Prakriti Neem Soap handcrafted bar"
                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Floating Trust Badge */}
            <div className="absolute -bottom-6 sm:bottom-6 -left-4 sm:-left-6 bg-white/95 backdrop-blur-md px-5 py-3 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#1b2d1f]/10 flex items-center justify-center text-[#1b2d1f]">
                <ShieldCheck className="w-5 h-5 text-[#1b2d1f]" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#1b2d1f]">100%</p>
                <p className="text-[11px] font-medium text-gray-500 tracking-wider uppercase">
                  Nature Inspired
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
