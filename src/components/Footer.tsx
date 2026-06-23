/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Language, translations } from '../types';

interface FooterProps {
  lang: Language;
  scrollToSection: (id: string) => void;
}

export default function Footer({ lang, scrollToSection }: FooterProps) {
  const t = translations[lang];

  return (
    <footer className="bg-white text-brand-charcoal text-xs sm:text-sm pt-16 border-t border-brand-cream relative" id="footer-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main upper split */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-0 md:divide-x md:divide-brand-cream pb-12" id="footer-upper-grid">
          
          {/* Logo Brand Name block */}
          <div className="space-y-4 md:pr-12" id="footer-col-brand">
            <div className="flex items-center space-x-3.5 select-none" id="footer-logo-container">
              <div className="w-10 h-10 bg-brand-moss flex items-center justify-center text-white font-serif text-xl font-bold rounded-xs shrink-0 select-none">
                翠
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg sm:text-xl font-bold tracking-widest text-[#2d2d2d] select-none leading-none">
                  茶寮 翠風庵
                </span>
                <span className="font-serif text-[9px] tracking-[0.2em] uppercase text-brand-gold mt-1 font-semibold select-none leading-none">
                  Saryo Suifuan Kyoto
                </span>
              </div>
            </div>
            <p className="text-brand-charcoal/70 text-xs tracking-wide leading-relaxed text-justify max-w-sm">
              {lang === 'ja'
                ? '京都嵐山の竹林内に佇む完全予約制の茶寮ならびに別邸。風雅に包まれた非日常のなかで、一味真、日本のおもてなしの真髄を。'
                : lang === 'en'
                ? 'A fully reserved elegant teahouse villa nested in Kyoto Arashiyama. Discover once-in-a-lifetime transitions of Kyoto with high hospitality.'
                : 'Vila teh elegan berlisensi penuh di kawasan hijau hutan Arashiyama, Kyoto. Rasakan pelayanan terbaik khas Jepang dengan ketenangan jiwa.'}
            </p>
          </div>

          {/* Quick links block */}
          <div className="space-y-4 md:px-12" id="footer-col-links">
            <h4 className="text-brand-moss font-bold uppercase tracking-[0.2em] font-serif text-[11px]">
              {lang === 'ja' ? 'ご参照' : lang === 'en' ? 'Quick Links' : 'Tautan Cepat'}
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs text-brand-charcoal/80">
              <button
                onClick={() => scrollToSection('philosophy')}
                className="hover:text-brand-moss transition-colors text-left cursor-pointer"
                id="footer-link-philosophy"
              >
                {t.nav.philosophy}
              </button>
              <button
                onClick={() => scrollToSection('menu')}
                className="hover:text-brand-moss transition-colors text-left cursor-pointer"
                id="footer-link-menu"
              >
                {t.nav.offering}
              </button>
              <button
                onClick={() => scrollToSection('rooms')}
                className="hover:text-brand-moss transition-colors text-left cursor-pointer"
                id="footer-link-rooms"
              >
                {t.nav.rooms}
              </button>
              <button
                onClick={() => scrollToSection('access')}
                className="hover:text-brand-moss transition-colors text-left cursor-pointer"
                id="footer-link-access"
              >
                {t.nav.access}
              </button>
              <button
                onClick={() => scrollToSection('faq')}
                className="hover:text-brand-moss transition-colors text-left cursor-pointer"
                id="footer-link-faq"
              >
                {t.nav.faq}
              </button>
              <button
                onClick={() => scrollToSection('reservation')}
                className="hover:text-brand-moss transition-colors text-left cursor-pointer font-bold"
                id="footer-link-reservation"
              >
                {t.nav.book}
              </button>
            </div>
          </div>

          {/* Sincerity & Registry block */}
          <div className="space-y-4 md:pl-12" id="footer-col-legal">
            <h4 className="text-brand-moss font-bold uppercase tracking-[0.2em] font-serif text-[11px]">
              {lang === 'ja' ? '店舗運営' : lang === 'en' ? 'Operator' : 'Operator Utama'}
            </h4>
            <div className="text-xs text-brand-charcoal/70 space-y-2.5 leading-relaxed">
              <p>● {t.footer.rights}</p>
              <p>● {lang === 'ja' ? '旅館業法許可番号：京都市指令保医セ第XXXX号' : 'Hotel License Registrard: Kyoto Gov No. XXXX'}</p>
              <p className="text-brand-charcoal/50 border-l-2 border-brand-moss/30 pl-3 italic text-justify text-[10px]">
                {t.footer.disclaimer}
              </p>
            </div>
          </div>

        </div>

        {/* Bottom copyright segment bar matching green strap */}
        <div className="mt-8 border-t border-brand-cream/60 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-brand-gold font-mono tracking-widest" id="footer-bottom">
          <span>{lang === 'ja' ? '翠風庵別邸の四季を愉しむ、おもてなしの和室。' : 'Saryo Suifuan Kyoto: Modern Kyoto aesthetic design.'}</span>
          <span>SYSTEM VER: 1.0.4 • UTC 2026</span>
        </div>

      </div>

      {/* Decorative green strap matches the bottom banner perfectly */}
      <div className="h-8 bg-brand-moss text-white flex items-center justify-center text-[10px] tracking-[0.2em] font-light mt-4">
        © 2026 Saryo Suifuan Kyoto. All Rights Reserved. 誠心誠意、おもてなしいたします。
      </div>
    </footer>
  );
}
