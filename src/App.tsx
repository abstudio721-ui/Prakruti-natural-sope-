import { useState } from 'react';
import { SOAPS_DATA } from './data/soaps';
import { SoapItem, CartItem } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SoapCollection } from './components/SoapCollection';
import { WhyPrakriti } from './components/WhyPrakriti';
import { CartDrawer } from './components/CartDrawer';
import { AboutModal } from './components/AboutModal';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [aboutOpen, setAboutOpen] = useState<boolean>(false);
  const [contactOpen, setContactOpen] = useState<boolean>(false);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleAddToCart = (soap: SoapItem, qty: number) => {
    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.soap.id === soap.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += qty;
        return updated;
      }
      return [...prev, { soap, quantity: qty }];
    });
  };

  const handleUpdateQty = (soapId: string, delta: number) => {
    setCart(prev => {
      return prev
        .map(item => {
          if (item.soap.id === soapId) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveItem = (soapId: string) => {
    setCart(prev => prev.filter(item => item.soap.id !== soapId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const scrollToSoaps = () => {
    const el = document.getElementById('soaps');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      setActiveTab('soaps');
    }
  };

  return (
    <div className="min-h-screen bg-[#f9f8f4] text-[#1b2d1f] flex flex-col selection:bg-[#4a7c59] selection:text-white">
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenAbout={() => setAboutOpen(true)}
        onOpenContact={() => setContactOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        <Hero
          onExploreSoaps={scrollToSoaps}
          onContactUs={() => setContactOpen(true)}
        />

        <SoapCollection
          soaps={SOAPS_DATA}
          onAddToCart={handleAddToCart}
        />

        <WhyPrakriti />
      </main>

      {/* Footer */}
      <Footer
        onOpenAbout={() => setAboutOpen(true)}
        onOpenContact={() => setContactOpen(true)}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onBrowseSoaps={scrollToSoaps}
      />

      {/* About Modal */}
      <AboutModal
        isOpen={aboutOpen}
        onClose={() => setAboutOpen(false)}
      />

      {/* Contact Modal */}
      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
