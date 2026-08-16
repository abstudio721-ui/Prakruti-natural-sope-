import React, { useState } from 'react';
import { Phone, MapPin, Send, CheckCircle2, Leaf } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', message: '' });
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#f9f8f4] rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#1b2d1f]/10 animate-in zoom-in-95 duration-200">
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-[#1b2d1f]/10 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#1b2d1f] text-white flex items-center justify-center">
                <Leaf className="w-5 h-5" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-[#1b2d1f]">Contact Prakriti Soap</h2>
            </div>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-700 hover:bg-gray-200 transition-colors"
            >
              ✕
            </button>
          </div>

          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <CheckCircle2 className="w-16 h-16 text-[#4a7c59] mx-auto animate-bounce" />
              <h3 className="font-serif text-2xl font-bold text-[#1b2d1f]">Message Sent!</h3>
              <p className="text-sm text-gray-600">
                Thank you for reaching out. We will get back to you shortly.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Info Card */}
              <div className="bg-white p-5 rounded-2xl border border-gray-200 space-y-4 shadow-xs">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#1b2d1f]/10 flex items-center justify-center text-[#1b2d1f] shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Call Us</p>
                    <a
                      href="tel:9579408654"
                      className="text-lg font-bold text-[#1b2d1f] hover:underline"
                    >
                      95794 08654
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-gray-100 pt-3">
                  <div className="w-8 h-8 rounded-full bg-[#1b2d1f]/10 flex items-center justify-center text-[#1b2d1f] shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Visit / Location</p>
                    <p className="text-sm font-medium text-[#1b2d1f]">
                      Kala Maroti Road, Old City, Ambika Tailor, Akola
                    </p>
                  </div>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-serif text-lg font-bold text-[#1b2d1f]">Send us a message</h3>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-sm focus:outline-none focus:border-[#1b2d1f]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Enter phone number"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-sm focus:outline-none focus:border-[#1b2d1f]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Message</label>
                  <textarea
                    required
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="How can we help you?"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-sm focus:outline-none focus:border-[#1b2d1f]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#1b2d1f] text-white font-medium text-sm hover:bg-[#2c4832] transition-colors shadow-md flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
