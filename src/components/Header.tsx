/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Globe, CalendarRange } from 'lucide-react';
import { Language, translations } from '../types';

interface HeaderProps {
  lang: Language;
  setLang: (lang: Language) => void;
  onOpenBookings: () => void;
  scrollToSection: (id: string) => void;
}

export default function Header({ lang, setLang, onOpenBookings, scrollToSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const t = translations[lang];

  const menuItems = [
    { id: 'philosophy', label: t.nav.philosophy },
    { id: 'menu', label: t.nav.offering },
    { id: 'rooms', label: t.nav.rooms },
    { id: 'access', label: t.nav.access },
    { id: 'faq', label: t.nav.faq },
  ];

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-brand-cream lg:h-24 h-20 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 h-full flex items-center justify-between">
        {/* Logo Container */}
        <div 
          className="flex items-center space-x-4 cursor-pointer select-none"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          id="header-logo-container"
        >
          <div className="w-11 h-11 lg:w-12 lg:h-12 bg-brand-moss flex items-center justify-center text-white font-serif text-2xl font-normal select-none">
            翠
          </div>
          <div className="flex flex-col">
            <h1 className="font-serif text-xl sm:text-2xl font-medium tracking-[0.2em] text-brand-charcoal select-none leading-none whitespace-nowrap">
              茶寮 翠風庵
            </h1>
            <p className="font-serif text-[10px] tracking-[0.3em] uppercase text-brand-gold mt-1 font-medium select-none leading-none">
              Saryo Suifuan
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-6 whitespace-nowrap" aria-label="Desktop menu">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="text-[13px] tracking-widest font-serif text-[#2d2d2d] hover:text-brand-moss transition-colors duration-300 cursor-pointer relative py-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-[1px] after:bg-brand-moss after:transition-all after:duration-300"
              id={`nav-item-${item.id}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Actions: Lang Switcher & Reservations & CTA */}
        <div className="hidden lg:flex items-center space-x-6">
          {/* Language Switcher */}
          <div className="flex items-center space-x-3 text-[12px] tracking-widest font-medium text-brand-gold select-none" id="header-lang-switcher">
            {(['ja', 'en', 'id'] as Language[]).map((l, index) => (
              <span key={l} className="flex items-center">
                <button
                  onClick={() => setLang(l)}
                  className={`hover:text-[#2d2d2d] transition-colors uppercase cursor-pointer pb-0.5 ${
                    lang === l ? 'text-[#2d2d2d] border-b border-[#2d2d2d] font-semibold' : 'text-brand-gold'
                  }`}
                  id={`lang-button-${l}`}
                >
                  {l === 'ja' ? 'JP' : l.toUpperCase()}
                </button>
                {index < 2 && <span className="text-brand-cream ml-3">/</span>}
              </span>
            ))}
          </div>

          {/* Reserved Status View Button */}
          <button
            onClick={onOpenBookings}
            className="flex items-center space-x-1.5 text-xs text-brand-charcoal/85 hover:text-brand-moss tracking-widest font-serif py-2 px-3 hover:bg-brand-cream/30 transition-colors duration-200 cursor-pointer"
            id="header-booking-status-button"
          >
            <CalendarRange className="w-4 h-4 text-brand-gold" />
            <span>{t.nav.reservationsList}</span>
          </button>

          {/* Direct reservation Button */}
          <button
            onClick={() => handleNavClick('reservation')}
            className="bg-brand-moss hover:bg-[#4a4a35] text-white px-8 py-3 text-[13px] tracking-widest hover:shadow-xs transition-all duration-300 cursor-pointer"
            id="header-reserve-button"
          >
            {t.nav.book}
          </button>
        </div>

        {/* Mobile and tablet simple layout */}
        <div className="flex items-center space-x-2 sm:space-x-4 lg:hidden">
          {/* Language pill for small screen */}
          <div className="flex items-center space-x-0.5 bg-brand-cream/40 p-1 rounded-md text-[10px]">
            {(['ja', 'en', 'id'] as Language[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-1.5 py-0.5 rounded-sm uppercase font-bold cursor-pointer transition-colors ${
                  lang === l ? 'bg-brand-moss text-white' : 'text-brand-charcoal/60'
                }`}
                id={`mobile-lang-button-${l}`}
              >
                {l}
              </button>
            ))}
          </div>

          {/* Book icon trigger */}
          <button
            onClick={onOpenBookings}
            className="p-2 text-brand-moss hover:bg-brand-cream/35 rounded-md cursor-pointer"
            title={t.nav.reservationsList}
            id="mobile-bookings-history-trigger"
          >
            <CalendarRange className="w-5 h-5 text-brand-gold" />
          </button>

          {/* Burger trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 mr-1 text-brand-charcoal hover:text-brand-moss rounded-md focus:outline-hidden cursor-pointer"
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
            id="mobile-hamburger-button"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden border-t border-brand-cream/60 bg-brand-sand overflow-hidden"
            id="mobile-drawer-menu"
          >
            <div className="px-4 pt-4 pb-6 space-y-3">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="block w-full text-left px-4 py-3 text-base font-medium text-brand-charcoal hover:bg-brand-cream/40 rounded-md transition-colors duration-200"
                  id={`mobile-nav-item-${item.id}`}
                >
                  {item.label}
                </button>
              ))}
              
              <div className="pt-4 border-t border-brand-cream/60 flex flex-col space-y-3">
                <button
                  onClick={() => {
                    handleNavClick('reservation');
                  }}
                  className="w-full text-center py-3 bg-brand-moss text-white rounded-sm font-medium uppercase tracking-wider text-sm shadow-xs"
                  id="mobile-reserve-cta"
                >
                  {t.nav.book}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
