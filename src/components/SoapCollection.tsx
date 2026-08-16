import React, { useState } from 'react';
import { SoapItem } from '../types';
import { ShoppingBag, Check, Plus, Minus, Info } from 'lucide-react';

interface SoapCollectionProps {
  soaps: SoapItem[];
  onAddToCart: (soap: SoapItem, qty: number) => void;
}

export const SoapCollection: React.FC<SoapCollectionProps> = ({ soaps, onAddToCart }) => {
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({
    'neem-soap': 1,
    'aloe-vera-soap': 1,
    'rose-soap': 1,
    'turmeric-soap': 1,
  });

  const [addedFeedback, setAddedFeedback] = useState<{ [key: string]: boolean }>({});
  const [selectedSoap, setSelectedSoap] = useState<SoapItem | null>(null);

  const handleQtyChange = (id: string, delta: number) => {
    setQuantities(prev => {
      const current = prev[id] || 1;
      const next = Math.max(1, current + delta);
      return { ...prev, [id]: next };
    });
  };

  const handleAdd = (soap: SoapItem) => {
    const qty = quantities[soap.id] || 1;
    onAddToCart(soap, qty);

    setAddedFeedback(prev => ({ ...prev, [soap.id]: true }));
    setTimeout(() => {
      setAddedFeedback(prev => ({ ...prev, [soap.id]: false }));
    }, 1500);
  };

  return (
    <section id="soaps" className="py-16 sm:py-24 bg-white/60 border-t border-b border-[#1b2d1f]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#1b2d1f]/10 flex items-center justify-center mx-auto text-[#1b2d1f]">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#1b2d1f]">
            Our Handcrafted Collection
          </h2>
          <p className="text-base text-[#1b2d1f]/70">
            Explore our range of premium, nature-infused soaps carefully formulated to nourish and rejuvenate your skin.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {soaps.map(soap => {
            const qty = quantities[soap.id] || 1;
            const isAdded = addedFeedback[soap.id];

            return (
              <div
                key={soap.id}
                className="bg-[#f9f8f4] rounded-3xl overflow-hidden border border-[#1b2d1f]/15 shadow-sm hover:shadow-md transition-all flex flex-col group"
              >
                {/* Soap Image */}
                <div
                  className="relative aspect-square overflow-hidden bg-gray-100 cursor-pointer"
                  onClick={() => setSelectedSoap(soap)}
                >
                  <img
                    src={soap.image}
                    alt={soap.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-[#1b2d1f]">
                    {soap.weight}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedSoap(soap);
                    }}
                    className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#1b2d1f] shadow hover:bg-white transition-colors"
                    title="View details"
                  >
                    <Info className="w-4 h-4" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#4a7c59] mb-1">
                      {soap.tagline}
                    </p>
                    <h3 className="font-serif text-xl font-bold text-[#1b2d1f] mb-2">
                      {soap.name}
                    </h3>
                    <p className="text-lg font-bold text-[#1b2d1f]">
                      ₹{soap.price}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2">
                    {/* Quantity Selector */}
                    <div className="flex items-center justify-between bg-white rounded-full border border-gray-200 px-3 py-1.5 shadow-xs">
                      <span className="text-xs font-medium text-gray-500">Quantity</span>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleQtyChange(soap.id, -1)}
                          className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-700 hover:bg-gray-200 transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-sm font-bold text-[#1b2d1f] w-4 text-center">
                          {qty}
                        </span>
                        <button
                          onClick={() => handleQtyChange(soap.id, 1)}
                          className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-700 hover:bg-gray-200 transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Add Button */}
                    <button
                      onClick={() => handleAdd(soap)}
                      className={`w-full py-3 rounded-full font-medium text-sm transition-all flex items-center justify-center gap-2 shadow-sm ${
                        isAdded
                          ? 'bg-[#4a7c59] text-white'
                          : 'bg-[#1b2d1f] text-[#f9f8f4] hover:bg-[#2c4832]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Added to Order</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" />
                          <span>Add to Order</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Soap Details Modal */}
      {selectedSoap && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#f9f8f4] rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#1b2d1f]/10 animate-in zoom-in-95 duration-200">
            <div className="relative aspect-video bg-gray-100">
              <img
                src={selectedSoap.image}
                alt={selectedSoap.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedSoap(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#1b2d1f] shadow-md hover:bg-white"
              >
                ✕
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#4a7c59]">
                  {selectedSoap.tagline}
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#1b2d1f] mt-1">
                  {selectedSoap.name}
                </h3>
                <p className="text-2xl font-bold text-[#1b2d1f] mt-1">₹{selectedSoap.price}</p>
              </div>

              <p className="text-sm text-[#1b2d1f]/80 leading-relaxed">
                {selectedSoap.description}
              </p>

              <div className="border-t border-[#1b2d1f]/10 pt-4 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#1b2d1f]">Key Ingredients:</p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedSoap.ingredients.map((ing, idx) => (
                    <span key={idx} className="bg-white px-2.5 py-1 rounded-full text-xs font-medium border border-gray-200 text-[#1b2d1f]">
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#1b2d1f]/10 pt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#1b2d1f]">Skin Benefits:</p>
                <p className="text-xs text-gray-600 mt-1">{selectedSoap.benefits}</p>
              </div>

              <button
                onClick={() => {
                  handleAdd(selectedSoap);
                  setSelectedSoap(null);
                }}
                className="w-full mt-4 py-3.5 rounded-full bg-[#1b2d1f] text-[#f9f8f4] font-medium text-sm hover:bg-[#2c4832] transition-colors shadow"
              >
                Add to Order (₹{selectedSoap.price})
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
