/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Calendar, Receipt, ShoppingBag } from 'lucide-react';
import { Language, translations, menuItems, MenuItem } from '../types';

interface MenuProps {
  lang: Language;
  onSelectItemForBooking: (item: MenuItem) => void;
}

export default function Menu({ lang, onSelectItemForBooking }: MenuProps) {
  const [activeTab, setActiveTab] = useState<'tea' | 'experience' | 'souvenir'>('tea');
  const t = translations[lang].menu;

  const filteredItems = menuItems.filter(item => item.category === activeTab);

  // Auto currency formatter based on language
  const formatCurrency = (amount: number) => {
    if (lang === 'ja') {
      return `¥${amount.toLocaleString()} (税込)`;
    } else if (lang === 'id') {
      // Estimate IDR relative value (approx 1 JPY = 110 IDR)
      const idrAmount = Math.round(amount * 115);
      return `Rp ${idrAmount.toLocaleString()}`;
    } else {
      // Estimate USD relative value (approx 1 JPY = 0.0065 USD)
      const usdAmount = (amount * 0.0065).toFixed(2);
      return `$${usdAmount}`;
    }
  };

  return (
    <section className="py-24 bg-brand-cream/30 border-y border-brand-cream/60 relative" id="menu">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16" id="menu-header">
          <span className="font-serif text-sm tracking-[0.4em] text-brand-gold font-bold uppercase block mb-3">
            匠の美味 — MENU
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-charcoal tracking-widest mb-4">
            {t.title}
          </h2>
          <div className="w-12 h-[1px] bg-brand-gold mx-auto mb-5"></div>
          <p className="text-brand-charcoal/70 text-xs sm:text-sm leading-relaxed tracking-wide">
            {t.subtitle}
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex justify-center mb-12" id="menu-tabs">
          <div className="inline-flex bg-white/85 border border-brand-cream/80 p-1.5 rounded-sm shadow-xs max-w-full overflow-x-auto">
            <button
              onClick={() => setActiveTab('tea')}
              className={`px-5 sm:px-8 py-2.5 text-xs sm:text-sm font-semibold tracking-widest rounded-xs transition-all duration-300 whitespace-nowrap cursor-pointer flex items-center space-x-1.5 ${
                activeTab === 'tea'
                  ? 'bg-brand-moss text-white'
                  : 'text-brand-charcoal/70 hover:text-brand-moss hover:bg-brand-cream/30'
              }`}
              id="tab-tea"
            >
              <Receipt className="w-3.5 h-3.5" />
              <span>{t.seasonalTab}</span>
            </button>
            <button
              onClick={() => setActiveTab('experience')}
              className={`px-5 sm:px-8 py-2.5 text-xs sm:text-sm font-semibold tracking-widest rounded-xs transition-all duration-300 whitespace-nowrap cursor-pointer flex items-center space-x-1.5 ${
                activeTab === 'experience'
                  ? 'bg-brand-moss text-white'
                  : 'text-brand-charcoal/70 hover:text-brand-moss hover:bg-brand-cream/30'
              }`}
              id="tab-experience"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>{t.experienceTab}</span>
            </button>
            <button
              onClick={() => setActiveTab('souvenir')}
              className={`px-5 sm:px-8 py-2.5 text-xs sm:text-sm font-semibold tracking-widest rounded-xs transition-all duration-300 whitespace-nowrap cursor-pointer flex items-center space-x-1.5 ${
                activeTab === 'souvenir'
                  ? 'bg-brand-moss text-white'
                  : 'text-brand-charcoal/70 hover:text-brand-moss hover:bg-brand-cream/30'
              }`}
              id="tab-souvenir"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{t.souvenirTab}</span>
            </button>
          </div>
        </div>

        {/* Interactive Menu Items Display Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10" id="menu-items-grid">
          <AnimatePresence mode="wait">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="bg-white border border-brand-cream/60 hover:border-brand-gold/40 p-6 sm:p-8 rounded-sm  hover:shadow-xs transition-all duration-300 flex flex-col justify-between group"
                id={`menu-item-${item.id}`}
              >
                <div>
                  {/* Item Headline */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 border-b border-brand-cream/50 pb-4 mb-4">
                    <h3 className="font-serif text-base sm:text-[17px] font-bold text-brand-charcoal leading-snug tracking-wider group-hover:text-brand-moss transition-colors">
                      {item.name[lang]}
                    </h3>
                    <span className="font-serif text-sm sm:text-base font-bold text-brand-gold whitespace-nowrap">
                      {formatCurrency(item.price)}
                    </span>
                  </div>

                  {/* Body description */}
                  <p className="text-brand-charcoal/70 text-xs sm:text-sm leading-relaxed tracking-wide text-justify mb-6">
                    {item.desc[lang]}
                  </p>
                </div>

                {/* Interactive Link Action */}
                <div className="flex items-center justify-between pt-1 border-t border-brand-cream/30">
                  <span className="text-[10px] text-brand-gold uppercase tracking-[0.2em] font-bold flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Special Selection
                  </span>
                  
                  <button
                    onClick={() => onSelectItemForBooking(item)}
                    className="text-xs text-brand-moss hover:text-brand-gold font-bold transition-colors py-1.5 px-3 bg-brand-cream/30 hover:bg-brand-cream/60 rounded-xs flex items-center space-x-1 cursor-pointer"
                    id={`book-select-${item.id}`}
                  >
                    <span>
                      {item.category === 'souvenir'
                        ? (lang === 'ja' ? '購入・お取り置き' : lang === 'en' ? 'Inquire/Hold' : 'Pesan/Ambil')
                        : (lang === 'ja' ? 'このメニューで予約' : lang === 'en' ? 'Reserve with This' : 'Pesan dengan Menu Ini')}
                    </span>
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Allergy & Dietary Note */}
        <div 
          className="mt-12 bg-white/75 border border-brand-cream/80 p-4 rounded-sm text-center"
          id="menu-allergy-notice"
        >
          <p className="text-brand-charcoal/60 text-xs sm:text-sm tracking-wide leading-relaxed">
            {t.allergyNotice}
          </p>
        </div>

      </div>
    </section>
  );
}
