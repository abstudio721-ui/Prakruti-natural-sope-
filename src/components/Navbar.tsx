import React, { useState } from 'react';
import { ShoppingBag, Menu, X, Leaf } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAbout: () => void;
  onOpenContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  cartCount,
  onOpenCart,
  onOpenAbout,
  onOpenContact,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (tab: string) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    if (tab === 'about') onOpenAbout();
    if (tab === 'contact') onOpenContact();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#f9f8f4]/90 backdrop-blur-md border-b border-[#1b2d1f]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-2.5 text-left group cursor-pointer"
        >
          <div className="w-9 h-9 rounded-full bg-[#1b2d1f] flex items-center justify-center text-[#f9f8f4] shadow-sm group-hover:scale-105 transition-transform">
            <Leaf className="w-5 h-5" />
          </div>
          <div>
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-[#1b2d1f]">
              PRAKRITI SOAP
            </span>
            <span className="block text-[10px] tracking-[0.2em] uppercase text-[#1b2d1f]/70 font-medium">
              Pure by Nature
            </span>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          <button
            onClick={() => handleNavClick('home')}
            className={`text-sm font-medium transition-colors hover:text-[#1b2d1f] ${
              activeTab === 'home' ? 'text-[#1b2d1f] border-b-2 border-[#1b2d1f] pb-1' : 'text-[#1b2d1f]/70'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => handleNavClick('about')}
            className={`text-sm font-medium transition-colors hover:text-[#1b2d1f] ${
              activeTab === 'about' ? 'text-[#1b2d1f] border-b-2 border-[#1b2d1f] pb-1' : 'text-[#1b2d1f]/70'
            }`}
          >
            About
          </button>
          <button
            onClick={() => handleNavClick('soaps')}
            className={`text-sm font-medium transition-colors hover:text-[#1b2d1f] ${
              activeTab === 'soaps' ? 'text-[#1b2d1f] border-b-2 border-[#1b2d1f] pb-1' : 'text-[#1b2d1f]/70'
            }`}
          >
            Soaps
          </button>
          <button
            onClick={() => handleNavClick('why')}
            className={`text-sm font-medium transition-colors hover:text-[#1b2d1f] ${
              activeTab === 'why' ? 'text-[#1b2d1f] border-b-2 border-[#1b2d1f] pb-1' : 'text-[#1b2d1f]/70'
            }`}
          >
            Why Prakriti
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            className={`text-sm font-medium transition-colors hover:text-[#1b2d1f] ${
              activeTab === 'contact' ? 'text-[#1b2d1f] border-b-2 border-[#1b2d1f] pb-1' : 'text-[#1b2d1f]/70'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Cart & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2 px-4 py-2 rounded-full bg-[#1b2d1f] text-[#f9f8f4] hover:bg-[#2c4832] transition-colors shadow-sm"
            aria-label="My Order Cart"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="text-xs font-semibold tracking-wide">My Order</span>
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#4a7c59] text-[#f9f8f4] text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-md">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#1b2d1f] hover:bg-[#1b2d1f]/5 rounded-lg transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#f9f8f4] border-b border-[#1b2d1f]/10 px-6 py-4 space-y-3 shadow-lg animate-in fade-in slide-in-from-top-2 duration-200">
          <button
            onClick={() => handleNavClick('home')}
            className="block w-full text-left py-2 text-base font-medium text-[#1b2d1f]"
          >
            Home
          </button>
          <button
            onClick={() => handleNavClick('about')}
            className="block w-full text-left py-2 text-base font-medium text-[#1b2d1f]"
          >
            About
          </button>
          <button
            onClick={() => handleNavClick('soaps')}
            className="block w-full text-left py-2 text-base font-medium text-[#1b2d1f]"
          >
            Soaps
          </button>
          <button
            onClick={() => handleNavClick('why')}
            className="block w-full text-left py-2 text-base font-medium text-[#1b2d1f]"
          >
            Why Prakriti
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            className="block w-full text-left py-2 text-base font-medium text-[#1b2d1f]"
          >
            Contact
          </button>
        </div>
      )}
    </header>
  );
};
