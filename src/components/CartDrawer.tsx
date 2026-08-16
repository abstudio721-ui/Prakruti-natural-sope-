import React, { useState } from 'react';
import { CartItem } from '../types';
import { ShoppingBag, X, Trash2, Plus, Minus, CheckCircle, ArrowRight } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (soapId: string, delta: number) => void;
  onRemoveItem: (soapId: string) => void;
  onClearCart: () => void;
  onBrowseSoaps: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onBrowseSoaps,
}) => {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.soap.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 50 : 0;
  const total = subtotal + shipping;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone) return;
    setOrderPlaced(true);
    setTimeout(() => {
      onClearCart();
    }, 500);
  };

  const handleResetOrder = () => {
    setOrderPlaced(false);
    setIsCheckingOut(false);
    setCustomerName('');
    setCustomerPhone('');
    setCustomerAddress('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#f9f8f4] shadow-2xl flex flex-col border-l border-[#1b2d1f]/15">
          {/* Header */}
          <div className="px-6 py-5 border-b border-[#1b2d1f]/10 flex items-center justify-between bg-white">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#1b2d1f]" />
              <h2 className="font-serif text-xl font-bold text-[#1b2d1f]">My Order</h2>
              <span className="text-xs bg-[#1b2d1f]/10 text-[#1b2d1f] px-2 py-0.5 rounded-full font-bold">
                {items.reduce((acc, i) => acc + i.quantity, 0)}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-500 hover:text-[#1b2d1f] rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {orderPlaced ? (
              <div className="text-center py-12 space-y-6">
                <div className="w-16 h-16 bg-[#4a7c59]/20 text-[#4a7c59] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl font-bold text-[#1b2d1f]">Order Placed Successfully!</h3>
                  <p className="text-sm text-gray-600">
                    Thank you, <span className="font-bold text-[#1b2d1f]">{customerName}</span>. Your natural skincare order has been received and is being carefully packed.
                  </p>
                  <p className="text-xs text-gray-500 pt-2">
                    Confirmation & shipping updates will be sent to {customerPhone}.
                  </p>
                </div>
                <button
                  onClick={handleResetOrder}
                  className="w-full py-3.5 rounded-full bg-[#1b2d1f] text-white font-medium hover:bg-[#2c4832] transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            ) : isCheckingOut ? (
              <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg font-bold text-[#1b2d1f]">Checkout Details</h3>
                  <button
                    type="button"
                    onClick={() => setIsCheckingOut(false)}
                    className="text-xs font-semibold text-[#4a7c59] hover:underline"
                  >
                    ← Back to Cart
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Priya Sharma"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-sm focus:outline-none focus:border-[#1b2d1f]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="e.g. 9876543210"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-sm focus:outline-none focus:border-[#1b2d1f]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Delivery Address</label>
                    <textarea
                      required
                      rows={3}
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="Street, City, Pincode"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-sm focus:outline-none focus:border-[#1b2d1f]"
                    />
                  </div>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-gray-200 space-y-2 mt-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Items Total:</span>
                    <span className="font-semibold">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Standard Shipping:</span>
                    <span className="font-semibold">₹{shipping}</span>
                  </div>
                  <div className="border-t border-gray-100 pt-2 flex justify-between text-base font-bold text-[#1b2d1f]">
                    <span>Total Amount:</span>
                    <span>₹{total}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#1b2d1f] text-white font-medium hover:bg-[#2c4832] transition-colors shadow-md flex items-center justify-center gap-2"
                >
                  <span>Confirm Order (Cash on Delivery)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : items.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto text-gray-400">
                  <ShoppingBag className="w-10 h-10" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#1b2d1f]">Your cart is empty</h3>
                  <p className="text-xs text-gray-500 mt-1">Add some fresh botanical soaps to your order.</p>
                </div>
                <button
                  onClick={() => {
                    onClose();
                    onBrowseSoaps();
                  }}
                  className="px-6 py-3 rounded-full bg-[#1b2d1f] text-white text-sm font-medium hover:bg-[#2c4832] transition-colors shadow-sm"
                >
                  Browse Soaps
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.soap.id}
                    className="flex gap-4 p-4 rounded-2xl bg-white border border-gray-200 shadow-xs items-center"
                  >
                    <img
                      src={item.soap.image}
                      alt={item.soap.name}
                      className="w-16 h-16 object-cover rounded-xl bg-gray-100"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif font-bold text-[#1b2d1f] truncate">{item.soap.name}</h4>
                      <p className="text-xs text-gray-500">{item.soap.weight}</p>
                      <p className="text-sm font-bold text-[#1b2d1f] mt-1">₹{item.soap.price * item.quantity}</p>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <button
                        onClick={() => onRemoveItem(item.soap.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-2 py-1 border border-gray-200">
                        <button
                          onClick={() => onUpdateQty(item.soap.id, -1)}
                          className="w-5 h-5 flex items-center justify-center text-gray-600 hover:bg-gray-200 rounded"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQty(item.soap.id, 1)}
                          className="w-5 h-5 flex items-center justify-center text-gray-600 hover:bg-gray-200 rounded"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Summary */}
          {!orderPlaced && items.length > 0 && !isCheckingOut && (
            <div className="p-6 bg-white border-t border-[#1b2d1f]/10 space-y-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#1b2d1f]">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="font-semibold text-[#1b2d1f]">₹{shipping}</span>
                </div>
                <div className="border-t border-gray-100 pt-2 flex justify-between text-base font-bold text-[#1b2d1f]">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={onClearCart}
                  className="px-4 py-3 rounded-full border border-gray-300 text-xs font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  Clear
                </button>
                <button
                  onClick={() => setIsCheckingOut(true)}
                  className="flex-1 py-3.5 rounded-full bg-[#1b2d1f] text-white text-sm font-medium hover:bg-[#2c4832] transition-colors shadow-md flex items-center justify-center gap-2"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
