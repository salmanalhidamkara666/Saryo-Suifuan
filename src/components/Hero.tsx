/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Compass } from 'lucide-react';
import { Language, translations, newsData } from '../types';

interface HeroProps {
  lang: Language;
  scrollToSection: (id: string) => void;
  onSelectNews: (item: typeof newsData[0]) => void;
}

export default function Hero({ lang, scrollToSection, onSelectNews }: HeroProps) {
  const t = translations[lang];

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden bg-brand-bark" id="hero-section">
      {/* Background Image with Warm Japanese Golden Shadow Overlay */}
      <div className="absolute inset-0 z-0">
        <picture>
          <img
            src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1920&q=80"
            alt="嵐山の竹林 (Arashiyama Bamboo Grove)"
            className="w-full h-full object-cover opacity-35 object-center grayscale-[15%] filter contrast-[1.05]"
            referrerPolicy="no-referrer"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-bark via-brand-bark/85 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-bark via-transparent to-brand-bark/30"></div>
      </div>

      {/* Main Copy Area */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 pb-12 flex-1 flex flex-col justify-center">
        <div className="max-w-3xl text-left">
          {/* Tag / Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1.5 rounded-sm mb-6 text-brand-gold text-xs font-semibold tracking-widest uppercase"
            id="hero-badge"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.hero.experienceBadge}</span>
          </motion.div>

          {/* Main Title Headings (Traditional Vertical feeling in horizontal lines) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            id="hero-tagline-container"
          >
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6.5xl font-bold text-white tracking-widest leading-[1.25] mb-5">
              {t.hero.tagline}
            </h1>
          </motion.div>

          {/* Subtitle Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-white/80 font-sans text-sm sm:text-base lg:text-lg leading-relaxed sm:leading-loose mb-10 font-normal tracking-wide max-w-2xl text-justify"
            id="hero-description"
          >
            {t.hero.desc}
          </motion.p>

          {/* CTA Buttons Layout */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-5"
            id="hero-actions-container"
          >
            <button
              onClick={() => scrollToSection('reservation')}
              className="bg-brand-gold hover:bg-brand-gold/95 text-brand-bark font-bold text-sm tracking-widest py-4 px-8 rounded-sm  transition-all duration-300 flex items-center justify-center space-x-2 group cursor-pointer shadow-md"
              id="hero-primary-cta"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => scrollToSection('philosophy')}
              className="border border-white/40 hover:border-white/80 text-white hover:bg-white/5 font-medium text-sm tracking-widest py-4 px-8 rounded-sm transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
              id="hero-secondary-cta"
            >
              <Compass className="w-4 h-4 text-brand-gold" />
              <span>{t.hero.ctaSecondary}</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Seasonal / News Update Banner at the base of Hero */}
      <div 
        className="relative z-10 bg-brand-cream/10 border-t border-white/10 backdrop-blur-md"
        id="hero-announcement-ticker"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-3.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-3 overflow-hidden select-none">
            <span className="shrink-0 bg-brand-gold text-brand-bark font-bold px-2.5 py-1 rounded-xs tracking-wider uppercase text-[10px]">
              {newsData[0].tag[lang]}
            </span>
            <span className="text-white/60 font-mono hidden md:inline">
              {newsData[0].date}
            </span>
            <span className="text-white/90 font-medium truncate tracking-wide">
              {newsData[0].title[lang]}
            </span>
          </div>

          <button
            onClick={() => onSelectNews(newsData[0])}
            className="text-brand-gold hover:text-white transition-colors duration-250 font-bold shrink-0 flex items-center space-x-1 group text-left cursor-pointer border-b border-brand-gold/20 hover:border-white/20 pb-0.5"
            id="hero-news-action"
          >
            <span>
              {lang === 'ja' ? '詳細を見る' : lang === 'en' ? 'View Details' : 'Lihat Detail'}
            </span>
            <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
