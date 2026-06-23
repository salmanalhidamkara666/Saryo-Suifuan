/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronUp, Clock, HelpCircle, BellRing, Sparkles, X } from 'lucide-react';

import { Language, translations, MenuItem, RoomItem, newsData, NewsItem } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Menu from './components/Menu';
import Rooms from './components/Rooms';
import Reservation from './components/Reservation';
import Access from './components/Access';
import Footer from './components/Footer';

export default function App() {
  const [lang, setLang] = useState<Language>('ja');

  // Interactive booking pre-population states
  const [prepopulatedType, setPrepopulatedType] = useState<'stay' | 'tea' | 'cafe' | null>(null);
  const [prepopulatedComments, setPrepopulatedComments] = useState<string>('');
  const [showBookingsInitially, setShowBookingsInitially] = useState<boolean>(false);

  // News announcement detail popup state
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  // Floating Back to Top indicator
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Language effects page title
  useEffect(() => {
    const titles = {
      ja: '茶寮 翠風庵 | 京都嵐山・極上の日本茶と湯宿の体験',
      en: 'Saryo Suifuan | Elevated Luxury Teahouse & Stay Kyoto',
      id: 'Saryo Suifuan Kyoto | Keheningan & Kamar Tradisional Mewah'
    };
    document.title = titles[lang] || '茶寮 翠風庵';
  }, [lang]);

  // Track scroll position to reveal top button
  useEffect(() => {
    const toggleVisible = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', toggleVisible);
    return () => window.removeEventListener('scroll', toggleVisible);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Prepopulate from menu choices
  const handleSelectItemForBooking = (item: MenuItem) => {
    const type = item.category === 'experience' ? 'tea' : 'cafe';
    setPrepopulatedType(type);
    
    const note = {
      ja: `【お選びいただいたお品書き】： ${item.name.ja}\nこちらのメニューをご要望項目に加えてのご予約をお申込みいたします。`,
      en: `[Chosen Offering Selection]: ${item.name.en}\nI request this item included in my booking query.`,
      id: `[Pilihan Hidangan]: ${item.name.id}\nSaya mengajukan item ini dimasukkan dalam daftar pemesanan saya.`
    };
    
    setPrepopulatedComments(note[lang]);
    setShowBookingsInitially(false);
    
    // Smooth scroll down to reservation
    setTimeout(() => scrollToSection('reservation'), 100);
  };

  // Prepopulate from guest suites stay choices
  const handleSelectRoomForBooking = (room: RoomItem) => {
    setPrepopulatedType('stay');
    
    const note = {
      ja: `【ご要望客室】： ${room.name.ja}\n客室「${room.name.ja}」へのご宿泊（一泊二食付）予約を希望いたします。`,
      en: `[Preferred Suite]: ${room.name.en}\nI request overnight accommodation at "${room.name.en}" (half-board stay).`,
      id: `[Pilihan Kamar]: ${room.name.id}\nSaya mengajukan pemesanan kamar tipe "${room.name.id}" (termasuk sarapan & makan malam).`
    };
    
    setPrepopulatedComments(note[lang]);
    setShowBookingsInitially(false);
    
    // Smooth scroll down to reservation
    setTimeout(() => scrollToSection('reservation'), 100);
  };

  const clearPrepopulated = () => {
    setPrepopulatedType(null);
    setPrepopulatedComments('');
  };

  const handleOpenBookingsList = () => {
    setShowBookingsInitially(true);
    scrollToSection('reservation');
  };

  return (
    <div className="relative min-h-screen bg-brand-sand selection:bg-brand-gold/30 selection:text-brand-charcoal text-brand-charcoal flex flex-col font-sans transition-colors duration-300">
      
      {/* Exquisite Navigation Header */}
      <Header
        lang={lang}
        setLang={setLang}
        onOpenBookings={handleOpenBookingsList}
        scrollToSection={scrollToSection}
      />

      {/* Hero Presentation */}
      <Hero 
        lang={lang} 
        scrollToSection={scrollToSection}
        onSelectNews={(item) => setSelectedNews(item)}
      />

      {/* Main Body Experience flow segments */}
      <main className="flex-1">
        {/* Concept / Philosophy Section */}
        <Philosophy lang={lang} />

        {/* Menu selections Section */}
        <Menu 
          lang={lang} 
          onSelectItemForBooking={handleSelectItemForBooking} 
        />

        {/* Room Suites section */}
        <Rooms 
          lang={lang} 
          onSelectRoomForBooking={handleSelectRoomForBooking} 
        />

        {/* Reservations Status and booking entries Section */}
        <Reservation
          lang={lang}
          prepopulatedType={prepopulatedType}
          prepopulatedComments={prepopulatedComments}
          clearPrepopulated={clearPrepopulated}
          showBookingsInitially={showBookingsInitially}
        />

        {/* Access and Locations Section with local FAQs */}
        <Access lang={lang} />
      </main>

      {/* Polished footer */}
      <Footer 
        lang={lang} 
        scrollToSection={scrollToSection} 
      />

      {/* Floating back to top trigger */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-40 p-3.5 bg-brand-moss hover:bg-brand-moss/95 border border-brand-gold/30 hover:border-brand-gold text-white rounded-full cursor-pointer shadow-lg hover:shadow-xl transition-all duration-300"
            id="back-to-top-button"
            title="TOP"
          >
            <ChevronUp className="w-5 h-5 text-brand-gold" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Interactive Seasonal News update detail dialogue popup */}
      <AnimatePresence>
        {selectedNews && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedNews(null)}
              className="absolute inset-0 bg-brand-bark/80 backdrop-blur-xs"
            ></motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-brand-sand border border-brand-cream max-w-xl w-full p-6 sm:p-8 rounded-sm shadow-2xl relative z-10"
              id="news-dialog-frame"
            >
              {/* Close pin */}
              <button
                onClick={() => setSelectedNews(null)}
                className="absolute top-4 right-4 p-2 text-brand-charcoal/50 hover:text-brand-moss hover:bg-brand-cream rounded-full transition-colors cursor-pointer"
                title="CLOSE"
                id="news-dialog-close-btn"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-4 pt-2">
                {/* Tagline */}
                <div className="flex items-center space-x-3 text-xs mb-1">
                  <span className="bg-brand-gold text-brand-bark font-bold px-2.5 py-0.5 rounded-xs tracking-wider uppercase text-[10px]">
                    {selectedNews.tag[lang]}
                  </span>
                  <span className="text-brand-charcoal/50 font-mono flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {selectedNews.date}
                  </span>
                </div>

                {/* News Title */}
                <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-charcoal leading-snug tracking-wide">
                  {selectedNews.title[lang]}
                </h3>

                <div className="w-10 h-[1px] bg-brand-gold"></div>

                {/* News Body Copy */}
                <p className="text-brand-charcoal/85 text-xs sm:text-sm leading-relaxed tracking-wide text-justify whitespace-pre-line pt-2">
                  {selectedNews.content[lang]}
                </p>

                {/* Beautiful custom greeting detail as a guest notice */}
                <div className="bg-brand-cream/40 rounded-sm p-4 border border-brand-cream mt-6 flex items-start space-x-3 text-xs text-brand-charcoal/70">
                  <Sparkles className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                  <p className="leading-relaxed text-justify">
                    {lang === 'ja'
                      ? '翠風庵スタッフ一同、お客様のご来店を心より歓迎いたします。お席は数に限りがございますため、お日にちがお決まりでしたらお早目のご予約・お申込みをおすすめ申し上げます。'
                      : lang === 'en'
                      ? 'We look forward to sharing these delicate seasonal experiences together with you. Please register early as our custom seating ranks in high demand.'
                      : 'Kami sangat menantikan momen berharga merayakan transisi musim ini bersama Anda. Silakan isi pemesanan lebih awal karena tempat terbatas.'}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
