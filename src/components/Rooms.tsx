/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Home, Users, Check, Sparkles } from 'lucide-react';
import { Language, translations, roomsData, RoomItem } from '../types';

interface RoomsProps {
  lang: Language;
  onSelectRoomForBooking: (room: RoomItem) => void;
}

export default function Rooms({ lang, onSelectRoomForBooking }: RoomsProps) {
  const t = translations[lang].rooms;

  // Render currencies nicely
  const formatCurrency = (amount: number) => {
    if (lang === 'ja') {
      return `¥${amount.toLocaleString()}〜`;
    } else if (lang === 'id') {
      const idrAmount = Math.round(amount * 115);
      return `Rp ${idrAmount.toLocaleString()}~`;
    } else {
      const usdAmount = (amount * 0.0065).toFixed(0);
      return `$${usdAmount}~`;
    }
  };

  return (
    <section className="py-24 bg-brand-sand relative" id="rooms">
      {/* Decorative vertical background divider line */}
      <div className="absolute top-0 bottom-0 left-1/2 -ml-[0.5px] w-[1px] bg-brand-cream/60 hidden lg:block pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20" id="rooms-header">
          <span className="font-serif text-sm tracking-[0.4em] text-brand-gold font-bold uppercase block mb-3">
            幽玄の湯宿 — STAY
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-charcoal tracking-widest mb-4">
            {t.title}
          </h2>
          <div className="w-12 h-[1px] bg-brand-gold mx-auto mb-5"></div>
          <p className="text-brand-charcoal/70 text-xs sm:text-sm leading-relaxed tracking-wide">
            {t.subtitle}
          </p>
        </div>

        {/* Rooms Listing Layout */}
        <div className="space-y-24" id="rooms-list">
          {roomsData.map((room, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={room.id}
                className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-16 ${
                  isEven ? '' : 'lg:flex-row-reverse'
                }`}
                id={`room-card-${room.id}`}
              >
                {/* Room Photo Segment */}
                <div className="w-full lg:w-1/2 overflow-hidden border border-brand-cream/80 rounded-sm relative group cursor-pointer shadow-sm">
                  <picture>
                    <img
                      src={room.imageUrl}
                      alt={room.name[lang]}
                      className="w-full h-80 sm:h-[480px] object-cover grayscale-[10%] filter brightness-95 transform group-hover:scale-102 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </picture>
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
                  
                  {/* Luxury Corner Tag */}
                  <div className="absolute top-4 left-4 bg-brand-moss text-white px-3.5 py-1.5 text-[10px] tracking-widest uppercase font-bold rounded-xs flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
                    <span>Kyoto Premium</span>
                  </div>
                </div>

                {/* Room Custom Copy Segment */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center">
                  {/* Dimensions Box */}
                  <div className="flex flex-wrap gap-4 text-xs font-mono text-brand-gold font-bold uppercase tracking-widest mb-5">
                    <div className="flex items-center gap-1.5 bg-brand-cream/50 py-1.5 px-3.5 rounded-sm">
                      <Home className="w-3.5 h-3.5" />
                      <span>{t.size}: {room.sizeLabel}</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-brand-cream/50 py-1.5 px-3.5 rounded-sm">
                      <Users className="w-3.5 h-3.5" />
                      <span>{t.capacity}: {room.capacityLabel}</span>
                    </div>
                  </div>

                  {/* Room Name */}
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-charcoal tracking-widest mb-5 leading-normal">
                    {room.name[lang]}
                  </h3>

                  {/* Room Description */}
                  <p className="text-brand-charcoal/75 text-sm leading-relaxed tracking-wide text-justify mb-8 font-normal">
                    {room.desc[lang]}
                  </p>

                  {/* Amenities list */}
                  <div className="mb-8" id={`amenities-${room.id}`}>
                    <h4 className="text-xs uppercase tracking-[0.2em] text-brand-gold font-bold mb-4">
                      {t.amenitiesBadge}
                    </h4>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                      {room.amenities[lang].map((amenity, keyIdx) => (
                        <div key={keyIdx} className="flex items-center space-x-2 text-xs text-brand-charcoal/80">
                          <Check className="w-3.5 h-3.5 text-brand-moss shrink-0" />
                          <span className="font-medium tracking-wide">{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pricing Box & Call Action */}
                  <div className="border-t border-brand-cream/80 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] sm:text-xs text-brand-charcoal/60 block tracking-wider mb-1">
                        {t.priceLabel}
                      </span>
                      <span className="font-serif text-xl sm:text-2xl font-bold text-brand-gold tracking-wide">
                        {formatCurrency(room.price)}
                      </span>
                    </div>

                    <button
                      onClick={() => onSelectRoomForBooking(room)}
                      className="w-full sm:w-auto bg-brand-moss hover:bg-brand-moss/90 text-white font-bold text-xs tracking-widest py-4 px-8 rounded-sm transition-all duration-300 border border-brand-moss cursor-pointer shadow-xs uppercase block text-center"
                      id={`stay-reserve-${room.id}`}
                    >
                      {t.bookThisRoom}
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
