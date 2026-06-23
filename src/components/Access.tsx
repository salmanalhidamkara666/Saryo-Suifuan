/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Clock, Train, Navigation, Plus, Minus, CheckCircle } from 'lucide-react';
import { Language, translations, faqData } from '../types';

interface AccessProps {
  lang: Language;
}

export default function Access({ lang }: AccessProps) {
  const t = translations[lang];
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [selectedMapPoint, setSelectedMapPoint] = useState<string>('suifuan');

  // Interactive vectors points representing local sights in Arashiyama
  const mapHotspots = [
    {
      id: 'suifuan',
      name: { ja: '茶寮 翠風庵 (当店)', en: 'Saryo Suifuan (Our Estate)', id: 'Saryo Suifuan (Kami)' },
      x: '38%',
      y: '45%',
      color: 'bg-brand-gold ring-brand-gold/40 text-brand-bark',
      desc: {
        ja: '竹林の小径にひっそりと佇む、伝統数寄屋建築の庵です。',
        en: "Our secluded classic teahouse villa nested in the bamboo forest.",
        id: "Vila tradisional teh kami yang tenang di tengah hutan bambu."
      }
    },
    {
      id: 'station-randen',
      name: { ja: '嵐電 嵐山駅', en: 'Randen Arashiyama Station', id: 'Stasiun Randen Arashiyama' },
      x: '62%',
      y: '32%',
      color: 'bg-[#9063c7] ring-purple-300 text-white',
      desc: {
        ja: '京福電鉄嵐山線。徒歩で約8分。お土産店や足湯が充実しています。',
        en: 'Keifuku Randen Tram Line. ~8 mins walk. Rich with local shops & foot baths.',
        id: 'Kereta Trem Lokal Randen. ~8 menit jalan kaki. Banyak toko oleh-oleh.'
      }
    },
    {
      id: 'station-jr',
      name: { ja: 'JR 嵯峨嵐山駅', en: 'JR Saga-Arashiyama Station', id: 'Stasiun JR Saga-Arashiyama' },
      x: '82%',
      y: '18%',
      color: 'bg-[#0072bc] ring-blue-300 text-white',
      desc: {
        ja: 'JR嵯峨野新線。徒歩で約12分。京都駅より乗り換えなし快速12分。',
        en: 'JR Sagano Line. ~12 mins walk. Direct rapid connection in 12 mins from Kyoto Station.',
        id: 'Jalur JR Sagano. ~12 menit jalan kaki. Kereta langsung cepat dalam 12 menit dari Stasiun Kyoto.'
      }
    },
    {
      id: 'bridge-togetsu',
      name: { ja: '渡月橋 (大堰川)', en: 'Togetsukyo Bridge (Katsura River)', id: 'Jembatan Togetsukyo' },
      x: '55%',
      y: '72%',
      color: 'bg-green-700 ring-green-300 text-white',
      desc: {
        ja: '嵐山の象徴を彩る木造橋。大堰川の壮観な絶景が広がります。',
        en: 'Iconic local wooden bridge spanning across the picturesque Katsura River.',
        id: 'Jembatan kayu ikonik Arashiyama di atas Sungai Katsura yang indah.'
      }
    },
    {
      id: 'tenryuji',
      name: { ja: '世界遺産 天龍寺', en: 'Tenryu-ji Temple (World Heritage)', id: 'Kuil Warisan Dunia Tenryu-ji' },
      x: '45%',
      y: '22%',
      color: 'bg-amber-800 ring-amber-300 text-white',
      desc: {
        ja: '曹洞宗五山第一位。美しい枯山水庭園と嵐山の借景が有名です。',
        en: 'Elite Zen temple. Acclaimed for its majestic pond garden and pine borrows.',
        id: 'Kuil Zen bersejarah dunia. Sangat terkenal atas taman batu legendarisnya.'
      }
    }
  ];

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <section className="py-24 bg-brand-sand relative" id="access">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20" id="access-header">
          <span className="font-serif text-sm tracking-[0.4em] text-brand-gold font-bold uppercase block mb-3">
            交通の便 — ACCESS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-charcoal tracking-widest mb-4">
            {t.access.title}
          </h2>
          <div className="w-12 h-[1px] bg-brand-gold mx-auto mb-5"></div>
          <p className="text-brand-charcoal/70 text-xs sm:text-sm leading-relaxed tracking-wide">
            {t.access.subtitle}
          </p>
        </div>

        {/* Content Section: Info and Interactive Map split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-24 items-start" id="access-content-grid">
          
          {/* Business Hours Info details */}
          <div className="space-y-8" id="access-info-panel">
            {/* Address box */}
            <div className="flex items-start gap-4 pb-6 border-b border-brand-cream" id="panel-address">
              <div className="p-3 bg-brand-cream/60 rounded-md text-brand-gold mt-1 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-[0.15em] text-brand-gold font-bold mb-1.5ClassName">
                  {t.access.addressLabel}
                </h4>
                <p className="font-serif text-sm sm:text-base font-bold text-brand-charcoal leading-relaxed">
                  {t.footer.address}
                </p>
              </div>
            </div>

            {/* Telephone box */}
            <div className="flex items-start gap-4 pb-6 border-b border-brand-cream" id="panel-phone">
              <div className="p-3 bg-brand-cream/60 rounded-md text-brand-gold mt-1 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-[0.15em] text-brand-gold font-bold mb-1.5ClassName">
                  {t.access.telLabel}
                </h4>
                <p className="font-mono text-sm sm:text-base font-bold text-brand-charcoal leading-relaxed hover:text-brand-moss transition-colors">
                  075-888-88XX
                </p>
              </div>
            </div>

            {/* Operating hours box */}
            <div className="flex items-start gap-4 pb-6 border-b border-brand-cream" id="panel-hours">
              <div className="p-3 bg-brand-cream/60 rounded-md text-brand-gold mt-1 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-[0.15em] text-brand-gold font-bold mb-1.5ClassName">
                  {t.access.hoursLabel}
                </h4>
                <div className="text-xs sm:text-sm text-brand-charcoal/80 space-y-1.5 leading-relaxed font-semibold">
                  <p>● {lang === 'ja' ? '茶寮（軽食・喫茶）：11:00 〜 17:00 (L.O. 16:30)' : lang === 'en' ? 'Saryo Tea Room: 11:00 ~ 17:00 (L.O. 16:30)' : 'Lounge Teh: 11:00 ~ 17:00 (L.O. 16:30)'}</p>
                  <p>● {lang === 'ja' ? 'お夕食茶道会（予約制）：17:30 / 19:30 二部交代制' : lang === 'en' ? 'Chado Dinings (Reservation Required): Part I 17:30 / Part II 19:30' : 'Makan Malam Chado (Reservasi): Bagian I 17:30 / II 19:30'}</p>
                  <p>● {lang === 'ja' ? 'ご宿泊チェックイン：15:00 〜 19:00 / アウト：11:00' : lang === 'en' ? 'Accommodation: Check-in 15:00 ~ 19:00 / Check-out 11:00' : 'Akomodasi Kamar: Check-in 15:00 ~ 19:00 / Check-out 11:00'}</p>
                </div>
              </div>
            </div>

            {/* Transit direction details */}
            <div className="flex items-start gap-4" id="panel-directions">
              <div className="p-3 bg-brand-cream/60 rounded-md text-brand-gold mt-1 shrink-0">
                <Train className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-[0.15em] text-brand-gold font-bold mb-2">
                  {t.access.transitLabel}
                </h4>
                <p className="text-xs sm:text-sm text-brand-charcoal/75 leading-relaxed tracking-wide whitespace-pre-line text-justify">
                  {t.access.transitInfo}
                </p>
              </div>
            </div>

            {/* Action buttons list */}
            <div className="pt-4">
              <a
                href="https://maps.google.com/?q=Kyoto+Arashiyama+Bamboo+Grove"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-brand-moss hover:bg-brand-moss/95 text-white font-bold text-xs tracking-wider uppercase py-3.5 px-6 rounded-sm transition-all duration-300 shadow-xs cursor-pointer"
                id="google-maps-external-button"
              >
                <Navigation className="w-4 h-4 text-brand-gold transform -rotate-45" />
                <span>{t.access.googleMapsButton}</span>
              </a>
            </div>
          </div>

          {/* Majestic Interactive High-Fidelity Kyoto Arashiyama Map Component */}
          <div className="flex flex-col" id="interactive-map-group">
            <div className="relative aspect-[4/3] bg-[#eef5ee] rounded-sm border border-brand-cream/80 shadow-md overflow-hidden select-none" id="interactive-map-stage">
              {/* Rivers curves vector shapes */}
              <div className="absolute bottom-0 right-0 w-[55%] h-[35%] bg-[#d0e5f5] rounded-tl-[80px] border-t-2 border-l border-blue-200 pointer-events-none flex items-center justify-center font-serif text-[10px] text-blue-500 font-bold uppercase tracking-widest">
                {lang === 'ja' ? '大堰川 / 桂川 (Katsura River)' : 'Katsura River'}
              </div>

              {/* Mountains and green parks overlays */}
              <div className="absolute top-1/3 left-0 w-1/3 h-2/3 bg-[#d9ebd9] rounded-r-[50px] opacity-70 border-r border-[#bed0be] pointer-events-none flex items-center justify-start pl-6 font-serif text-[10px] text-emerald-800 font-bold uppercase tracking-widest">
                {lang === 'ja' ? '嵐山竹林 (Bamboo Forest)' : 'Bamboo Grove'}
              </div>

              {/* Simple stylized coordinate gridlines */}
              <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 opacity-[0.25] pointer-events-none border border-brand-cream/30">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div key={i} className="border-r border-b border-brand-moss/10"></div>
                ))}
              </div>

              {/* Plotting points */}
              {mapHotspots.map((point) => (
                <button
                  key={point.id}
                  onClick={() => setSelectedMapPoint(point.id)}
                  style={{ top: point.y, left: point.x }}
                  className={`absolute transform -translate-x-1/2 -translate-y-1/2 p-2 rounded-full cursor-pointer transition-all duration-300 ring-4 focus:outline-hidden ${
                    selectedMapPoint === point.id
                      ? `${point.color} scale-118 shadow-lg z-30`
                      : 'bg-white ring-black/5 text-brand-charcoal hover:scale-108 z-20 hover:shadow-xs'
                  }`}
                  id={`map-node-${point.id}`}
                  title={point.name[lang]}
                >
                  <MapPin className="w-4 h-4" />
                </button>
              ))}

              {/* Center pointer label */}
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-xs border border-brand-cream/85 py-1 px-2.5 rounded-sm text-[8px] font-mono uppercase text-brand-charcoal/50 font-bold tracking-widest">
                Interactive Regional Board
              </div>
            </div>

            {/* Selected point summary box underneath map */}
            <AnimatePresence mode="wait">
              {selectedMapPoint && (
                <motion.div
                  key={selectedMapPoint}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.2 }}
                  className="bg-brand-cream/30 border border-brand-cream border-t-0 p-5 rounded-b-sm"
                  id="selected-map-point-summary"
                >
                  <h4 className="font-serif text-sm font-bold text-brand-charcoal tracking-wide mb-1 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-brand-moss" />
                    <span>{mapHotspots.find(e => e.id === selectedMapPoint)?.name[lang]}</span>
                  </h4>
                  <p className="text-brand-charcoal/70 text-xs sm:text-sm leading-relaxed tracking-wide text-justify">
                    {mapHotspots.find(e => e.id === selectedMapPoint)?.desc[lang]}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* FAQs Segment */}
        <div className="border-t border-brand-cream pt-24" id="faq">
          <div className="text-center max-w-2xl mx-auto mb-16" id="faq-header">
            <span className="font-serif text-sm tracking-[0.4em] text-brand-gold font-bold uppercase block mb-3">
              疑問・お悩み — FAQ
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-charcoal tracking-widest mb-4">
              {t.faq.title}
            </h3>
            <div className="w-12 h-[1px] bg-brand-gold mx-auto mb-5"></div>
            <p className="text-brand-charcoal/70 text-xs sm:text-sm leading-relaxed">
              {t.faq.subtitle}
            </p>
          </div>

          {/* Interactive Accordion list */}
          <div className="max-w-3xl mx-auto space-y-4" id="faq-accordions">
            {faqData.map((item) => {
              const isOpen = openFaq === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-white border border-brand-cream/80 hover:border-brand-cream rounded-sm transition-all overflow-hidden shadow-xs"
                  id={`faq-accordion-item-${item.id}`}
                >
                  <button
                    onClick={() => toggleFaq(item.id)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-hidden"
                    aria-expanded={isOpen}
                    id={`faq-button-${item.id}`}
                  >
                    <span className="font-serif text-[15px] sm:text-[17px] font-bold text-brand-charcoal tracking-wide leading-snug">
                      <span className="text-brand-gold font-sans font-black mr-2.5">Q.</span>
                      {item.q[lang]}
                    </span>
                    <span className="shrink-0 p-1 rounded-full bg-brand-cream/50 text-brand-gold">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                      >
                        <div className="p-5 sm:p-6 pt-0 border-t border-brand-cream/50 text-[13px] sm:text-[14px] text-brand-charcoal/75 leading-relaxed tracking-wide text-justify">
                          <span className="text-brand-moss font-sans font-black mr-2.5 block sm:inline">A.</span>
                          {item.a[lang]}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
