import React from 'react';
import { Leaf, Droplets, Sparkles } from 'lucide-react';

export const WhyPrakriti: React.FC = () => {
  return (
    <section id="why" className="py-16 sm:py-24 bg-[#f9f8f4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="w-10 h-10 rounded-full bg-[#1b2d1f]/10 flex items-center justify-center mx-auto text-[#1b2d1f]">
            <Leaf className="w-5 h-5" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#1b2d1f]">
            Nature's Goodness, Made for Your Skin
          </h2>
          <p className="text-base text-[#1b2d1f]/75 leading-relaxed">
            We believe in the power of botanical purity. Prakriti Soap is a testament to mindful skincare, blending traditional wisdom with modern elegance to bring you a cleansing experience that respects both your skin and the earth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-white rounded-3xl p-8 border border-[#1b2d1f]/10 shadow-sm hover:shadow-md transition-shadow text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#4a7c59]/15 flex items-center justify-center mx-auto text-[#4a7c59]">
              <Leaf className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#1b2d1f]">
              Nature Inspired
            </h3>
            <p className="text-sm text-[#1b2d1f]/70 leading-relaxed">
              Crafted with ingredients that echo the vitality of nature, providing a raw and authentic skincare journey.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white rounded-3xl p-8 border border-[#1b2d1f]/10 shadow-sm hover:shadow-md transition-shadow text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#4a7c59]/15 flex items-center justify-center mx-auto text-[#4a7c59]">
              <Droplets className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#1b2d1f]">
              Gentle Cleansing
            </h3>
            <p className="text-sm text-[#1b2d1f]/70 leading-relaxed">
              Formulated to cleanse effectively while preserving your skin's natural moisture barrier for a soft finish.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white rounded-3xl p-8 border border-[#1b2d1f]/10 shadow-sm hover:shadow-md transition-shadow text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#4a7c59]/15 flex items-center justify-center mx-auto text-[#4a7c59]">
              <Sparkles className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#1b2d1f]">
              Fresh & Beautiful
            </h3>
            <p className="text-sm text-[#1b2d1f]/70 leading-relaxed">
              Invigorate your senses every day with a naturally beautiful glow and a fresh, botanical aroma.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
