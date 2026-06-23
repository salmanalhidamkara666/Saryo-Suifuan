/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Leaf, Milestone, HeartHandshake } from 'lucide-react';
import { Language, translations } from '../types';

interface PhilosophyProps {
  lang: Language;
}

export default function Philosophy({ lang }: PhilosophyProps) {
  const t = translations[lang].philosophy;

  const cardDetails = [
    {
      icon: Leaf,
      title: t.card1Title,
      desc: t.card1Desc,
      img: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80",
      accent: "border-emerald-800/10 hover:border-emerald-800/40 bg-emerald-50/10",
      iconColor: "text-emerald-700 bg-emerald-100/60"
    },
    {
      icon: Milestone,
      title: t.card2Title,
      desc: t.card2Desc,
      img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80",
      accent: "border-brand-gold/15 hover:border-brand-gold/50 bg-brand-cream/10",
      iconColor: "text-brand-gold bg-brand-cream"
    },
    {
      icon: HeartHandshake,
      title: t.card3Title,
      desc: t.card3Desc,
      img: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80",
      accent: "border-rose-900/10 hover:border-rose-900/40 bg-rose-50/10",
      iconColor: "text-rose-700 bg-rose-100/60"
    }
  ];

  return (
    <section className="py-24 bg-brand-sand relative z-10" id="philosophy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Subtle Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20" id="philosophy-header">
          <span className="font-serif text-sm sm:text-base tracking-[0.4em] text-brand-gold font-bold uppercase block mb-3">
            侘寂と調和 — Concept
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-charcoal tracking-widest mb-6">
            {t.title}
          </h2>
          <div className="w-12 h-[1px] bg-brand-gold mx-auto mb-6"></div>
          <p className="text-brand-gold font-medium text-xs sm:text-sm tracking-widest uppercase mb-4">
            {t.subtitle}
          </p>
          <p className="text-brand-charcoal/70 text-sm sm:text-base leading-relaxed tracking-wide text-justify md:text-center">
            {t.intro}
          </p>
        </div>

        {/* 3 Pillars Bento-grid with images */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10" id="philosophy-grid">
          {cardDetails.map((card, idx) => {
            const IconComponent = card.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className={`flex flex-col h-full overflow-hidden border rounded-sm transition-all duration-300 ${card.accent} group cursor-pointer shadow-xs`}
                id={`philosophy-card-${idx}`}
              >
                {/* Photo Slot with Elegant Zoom Transition */}
                <div className="relative h-56 sm:h-64 overflow-hidden bg-brand-bark shrink-0">
                  <picture>
                    <img
                      src={card.img}
                      alt={card.title}
                      className="w-full h-full object-cover grayscale-[15%] filter brightness-95 transform group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </picture>
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/70 via-transparent to-transparent"></div>
                  
                  {/* Floating Icon Indicator */}
                  <div className={`absolute top-4 right-4 p-3 rounded-md ${card.iconColor} transition-transform group-hover:rotate-12 duration-300 shadow-md`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                </div>

                {/* Core Copy Segment */}
                <div className="p-8 flex-1 flex flex-col justify-start">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-charcoal/95 tracking-widest mb-4 group-hover:text-brand-moss transition-colors duration-200">
                    {card.title}
                  </h3>
                  <p className="text-brand-charcoal/70 text-xs sm:text-sm leading-relaxed tracking-wide text-justify">
                    {card.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
