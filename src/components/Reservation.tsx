/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Calendar, User, FileText, CheckCircle2, UserCheck, Trash2, HelpCircle } from 'lucide-react';
import { Language, translations } from '../types';

interface BookingRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  guests: number;
  visitType: 'stay' | 'tea' | 'cafe';
  specialRequest: string;
  timestamp: string;
}

interface ReservationProps {
  lang: Language;
  prepopulatedType: 'stay' | 'tea' | 'cafe' | null;
  prepopulatedComments: string;
  clearPrepopulated: () => void;
  showBookingsInitially: boolean;
}

export default function Reservation({
  lang,
  prepopulatedType,
  prepopulatedComments,
  clearPrepopulated,
  showBookingsInitially
}: ReservationProps) {
  const t = translations[lang];

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState(1);
  const [visitType, setVisitType] = useState<'stay' | 'tea' | 'cafe'>('stay');
  const [specialRequest, setSpecialRequest] = useState('');
  const [agree, setAgree] = useState(false);

  // Error validation states
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Operational states
  const [activeSegment, setActiveSegment] = useState<'make' | 'list'>(showBookingsInitially ? 'list' : 'make');
  const [localReservations, setLocalReservations] = useState<BookingRecord[]>([]);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [latestBooking, setLatestBooking] = useState<BookingRecord | null>(null);

  // Sync tab focus when outer trigger fired
  useEffect(() => {
    if (showBookingsInitially) {
      setActiveSegment('list');
    }
  }, [showBookingsInitially]);

  // Load bookings from local storage
  useEffect(() => {
    const saved = localStorage.getItem('saryo_suifuan_reservations_data');
    if (saved) {
      try {
        setLocalReservations(JSON.parse(saved));
      } catch (e) {
        setLocalReservations([]);
      }
    }
  }, []);

  // Set prepopulated parameters when selected on menu or rooms list
  useEffect(() => {
    if (prepopulatedType) {
      setVisitType(prepopulatedType);
      setActiveSegment('make');
    }
    if (prepopulatedComments) {
      setSpecialRequest(prepopulatedComments);
    }
  }, [prepopulatedType, prepopulatedComments]);

  // Form submission handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const currentErrors: Record<string, string> = {};

    if (!name.trim()) currentErrors.name = t.form.validationName;
    if (!email.trim() || !email.includes('@')) currentErrors.email = t.form.validationEmail;
    if (!date) currentErrors.date = t.form.validationDate;
    if (guests < 1) currentErrors.guests = t.form.validationGuests;

    if (Object.keys(currentErrors).length > 0) {
      setErrors(currentErrors);
      // Auto-scroll to first error safely
      const firstErrorKey = Object.keys(currentErrors)[0];
      const el = document.getElementById(`field-container-${firstErrorKey}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setErrors({});

    // Build booking record
    const newRecord: BookingRecord = {
      id: `booking-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      date,
      guests,
      visitType,
      specialRequest: specialRequest.trim(),
      timestamp: new Date().toLocaleDateString()
    };

    const updatedList = [newRecord, ...localReservations];
    localStorage.setItem('saryo_suifuan_reservations_data', JSON.stringify(updatedList));
    setLocalReservations(updatedList);
    setLatestBooking(newRecord);
    setShowSuccessModal(true);

    // Reset Form Input Parameters
    setName('');
    setEmail('');
    setPhone('');
    setDate('');
    setGuests(1);
    setSpecialRequest('');
    setAgree(false);
    clearPrepopulated();
  };

  // Cancel reservation handler
  const handleCancelBooking = (id: string) => {
    const confirmMsg = t.myReservations.cancelConfirm;
    if (window.confirm(confirmMsg)) {
      const filtered = localReservations.filter(item => item.id !== id);
      localStorage.setItem('saryo_suifuan_reservations_data', JSON.stringify(filtered));
      setLocalReservations(filtered);
    }
  };

  return (
    <section className="py-24 bg-brand-cream/15 relative border-b border-brand-cream/60" id="reservation">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header content */}
        <div className="text-center max-w-2xl mx-auto mb-16" id="reservation-header">
          <span className="font-serif text-sm tracking-[0.4em] text-brand-gold font-bold uppercase block mb-3">
            一期一会の約束 — RESERVE & STATUS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-charcoal tracking-widest mb-4">
            {t.form.title}
          </h2>
          <div className="w-12 h-[1px] bg-brand-gold mx-auto mb-5"></div>
          <p className="text-brand-charcoal/70 text-xs sm:text-sm leading-relaxed tracking-wide">
            {t.form.subtitle}
          </p>
        </div>

        {/* Dynamic Selection Switcher Tabs */}
        <div className="flex justify-center mb-10" id="reservation-tab-switches">
          <div className="inline-flex bg-white/80 border border-brand-cream/65 p-1 rounded-sm shadow-xs">
            <button
              onClick={() => setActiveSegment('make')}
              className={`px-6 py-2 text-xs sm:text-sm font-semibold tracking-wider rounded-xs transition-colors cursor-pointer ${
                activeSegment === 'make'
                  ? 'bg-brand-moss text-white'
                  : 'text-brand-charcoal/70 hover:text-brand-moss hover:bg-brand-cream/40'
              }`}
              id="sub-tab-make"
            >
              {lang === 'ja' ? '新しいご予約' : lang === 'en' ? 'New Booking' : 'Pemesanan Baru'}
            </button>
            <button
              onClick={() => setActiveSegment('list')}
              className={`px-6 py-2 text-xs sm:text-sm font-semibold tracking-wider rounded-xs transition-with-delay cursor-pointer flex items-center space-x-1.5 ${
                activeSegment === 'list'
                  ? 'bg-brand-moss text-white'
                  : 'text-brand-charcoal/70 hover:text-brand-moss hover:bg-brand-cream/40'
              }`}
              id="sub-tab-list"
            >
              <span>{t.myReservations.title}</span>
              {localReservations.length > 0 && (
                <span className="inline-flex items-center justify-center bg-brand-gold text-brand-bark text-[10px] w-5 h-5 rounded-full font-bold">
                  {localReservations.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Content segments */}
        <AnimatePresence mode="wait">
          {activeSegment === 'make' ? (
            <motion.div
              key="booking-form"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-white border border-brand-cream p-6 sm:p-10 rounded-sm shadow-xs"
              id="reservation-form-container"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Field Layout for Name and Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="flex flex-col" id="field-container-name">
                    <label className="text-xs font-bold text-brand-charcoal/80 mb-2 tracking-wider flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-brand-gold" />
                      <span>{t.form.name}</span>
                      <span className="text-[10px] text-red-600 bg-red-50 py-0.5 px-1 rounded-xs">必須</span>
                    </label>
                    <input
                      type="text"
                      className={`w-full bg-brand-sand/50 border ${
                        errors.name ? 'border-red-500' : 'border-brand-cream'
                      } px-4 py-3 rounded-xs text-sm text-brand-charcoal transition-colors hover:border-brand-gold/60`}
                      placeholder={t.form.namePlaceholder}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      id="input-name"
                    />
                    {errors.name && <span className="text-red-500 text-[10px] sm:text-xs mt-1.5">{errors.name}</span>}
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col" id="field-container-email">
                    <label className="text-xs font-bold text-brand-charcoal/80 mb-2 tracking-wider flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-brand-gold" />
                      <span>{t.form.email}</span>
                      <span className="text-[10px] text-red-600 bg-red-50 py-0.5 px-1 rounded-xs">必須</span>
                    </label>
                    <input
                      type="email"
                      className={`w-full bg-brand-sand/50 border ${
                        errors.email ? 'border-red-500' : 'border-brand-cream'
                      } px-4 py-3 rounded-xs text-sm text-brand-charcoal transition-colors hover:border-brand-gold/60`}
                      placeholder={t.form.emailPlaceholder}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      id="input-email"
                    />
                    {errors.email && <span className="text-red-500 text-[10px] sm:text-xs mt-1.5">{errors.email}</span>}
                  </div>
                </div>

                {/* Field Layout for Phone and Date */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Phone field */}
                  <div className="flex flex-col" id="field-container-phone">
                    <label className="text-xs font-bold text-brand-charcoal/80 mb-2 tracking-wider flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-brand-gold" />
                      <span>{t.form.phone}</span>
                      <span className="text-[10px] text-brand-charcoal/40 bg-brand-cream py-0.5 px-1 rounded-xs">任意</span>
                    </label>
                    <input
                      type="tel"
                      className="w-full bg-brand-sand/50 border border-brand-cream px-4 py-3 rounded-xs text-sm text-brand-charcoal transition-colors hover:border-brand-gold/60"
                      placeholder={t.form.phonePlaceholder}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      id="input-phone"
                    />
                  </div>

                  {/* Date field */}
                  <div className="flex flex-col" id="field-container-date">
                    <label className="text-xs font-bold text-brand-charcoal/80 mb-2 tracking-wider flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-brand-gold" />
                      <span>{t.form.date}</span>
                      <span className="text-[10px] text-red-600 bg-red-50 py-0.5 px-1 rounded-xs">必須</span>
                    </label>
                    <input
                      type="date"
                      className={`w-full bg-brand-sand/50 border ${
                        errors.date ? 'border-red-500' : 'border-brand-cream'
                      } px-4 py-3 rounded-xs text-sm text-brand-charcoal transition-colors hover:border-brand-gold/60`}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      id="input-date"
                    />
                    {errors.date && <span className="text-red-500 text-[10px] sm:text-xs mt-1.5">{errors.date}</span>}
                  </div>
                </div>

                {/* Dropdowns for Guests and Type of Visit */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Guests field */}
                  <div className="flex flex-col" id="field-container-guests">
                    <label className="text-xs font-bold text-brand-charcoal/80 mb-2 tracking-wider">
                      {t.form.guests} <span className="text-[10px] text-red-600 bg-red-50 py-0.5 px-1 rounded-xs">必須</span>
                    </label>
                    <select
                      className="w-full bg-brand-sand/50 border border-brand-cream px-4 py-3 rounded-xs text-sm text-brand-charcoal cursor-pointer"
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      id="select-guests"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                        <option key={num} value={num}>
                          {num} {lang === 'ja' ? '名' : lang === 'en' ? 'Guest(s)' : 'Orang'}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Visit type field */}
                  <div className="flex flex-col" id="field-container-visittype">
                    <label className="text-xs font-bold text-brand-charcoal/80 mb-2 tracking-wider">
                      {t.form.visitType} <span className="text-[10px] text-red-600 bg-red-50 py-0.5 px-1 rounded-xs">必須</span>
                    </label>
                    <select
                      className="w-full bg-brand-sand/50 border border-brand-cream px-4 py-3 rounded-xs text-sm text-brand-charcoal cursor-pointer font-medium"
                      value={visitType}
                      onChange={(e) => setVisitType(e.target.value as 'stay' | 'tea' | 'cafe')}
                      id="select-visit-type"
                    >
                      <option value="stay">{t.form.visitTypeStay}</option>
                      <option value="tea">{t.form.visitTypeTea}</option>
                      <option value="cafe">{t.form.visitTypeCafe}</option>
                    </select>
                  </div>
                </div>

                {/* Special Requests comments text area */}
                <div className="flex flex-col" id="field-container-special-request">
                  <label className="text-xs font-bold text-brand-charcoal/80 mb-2 tracking-wider flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-brand-gold" />
                    <span>{t.form.specialRequest}</span>
                    <span className="text-[10px] text-brand-charcoal/40 bg-brand-cream py-0.5 px-1 rounded-xs">任意</span>
                  </label>
                  <textarea
                    rows={4}
                    className="w-full bg-brand-sand/50 border border-brand-cream px-4 py-3 rounded-xs text-sm text-brand-charcoal transition-colors hover:border-brand-gold/60 text-justify"
                    placeholder={t.form.specialRequestPlaceholder}
                    value={specialRequest}
                    onChange={(e) => setSpecialRequest(e.target.value)}
                    id="textarea-special-request"
                  ></textarea>
                </div>

                {/* Cancellation Policy Consent Rules (Mandatory with real UX) */}
                <div className="pt-4 flex items-start" id="consent-container">
                  <div className="flex items-center h-5">
                    <input
                      id="consent-checkbox"
                      name="consent-checkbox"
                      type="checkbox"
                      className="w-4 h-4 text-brand-moss border-brand-cream focus:ring-brand-gold rounded-sm cursor-pointer"
                      checked={agree}
                      onChange={(e) => setAgree(e.target.checked)}
                    />
                  </div>
                  <div className="ml-3 text-xs leading-relaxed select-none">
                    <label htmlFor="consent-checkbox" className="font-medium text-brand-charcoal/80 cursor-pointer">
                      {t.form.termsAgreement}
                    </label>
                    <p className="text-brand-charcoal/50 text-[10px]">
                      {lang === 'ja'
                        ? '※ 3日前までのキャンセルは無料、それ以降のキャンセルはご融資料金の一定割合をご請求させていただきます。食物アレルギー食材は直前の仕入れ状況により変更が生じる事がございます。'
                        : lang === 'en'
                        ? '* Free cancellations made up to 3 days prior. Beyond that, a booking deposit is required. Food menus are subject to adjustments depending on local market availability.'
                        : '* Pembatalan gratis s.d. 3 hari sebelumnya. Selebihnya, deposit diperlukan. Detail bahan makanan dapat sedikit disesuaikan dengan ketersediaan pasar.'}
                    </p>
                  </div>
                </div>

                {/* Submit Action Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={!agree}
                    className={`w-full py-4 text-sm font-bold tracking-widest uppercase transition-all duration-300 rounded-sm cursor-pointer shadow-md text-center ${
                      agree
                        ? 'bg-brand-moss hover:bg-brand-moss/95 text-white'
                        : 'bg-brand-cream text-brand-charcoal/40 cursor-not-allowed border border-brand-cream'
                    }`}
                    id="submit-reservation-btn"
                  >
                    {t.form.submit}
                  </button>
                </div>

              </form>
            </motion.div>
          ) : (
            <motion.div
              key="booking-list"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
              id="reservations-list-container"
            >
              {localReservations.length === 0 ? (
                <div className="bg-white border border-brand-cream p-12 text-center rounded-sm">
                  <HelpCircle className="w-10 h-10 text-brand-cream mx-auto mb-4" />
                  <p className="text-brand-charcoal/60 text-sm tracking-wide">
                    {t.myReservations.empty}
                  </p>
                </div>
              ) : (
                localReservations.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-brand-cream p-6 sm:p-8 rounded-sm  flex flex-col sm:flex-row sm:items-start justify-between gap-6 relative overflow-hidden"
                    id={`saved-booking-${item.id}`}
                  >
                    {/* Status Badge overlay */}
                    <div className="absolute top-0 right-0 h-1.5 w-full bg-brand-gold"></div>

                    <div className="flex-1 space-y-4">
                      {/* Booking ID and Timestamp Header */}
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] bg-brand-cream text-brand-gold font-bold px-2.5 py-1 rounded-xs uppercase tracking-wider">
                          CODE: {item.id.replace('booking-', '').toUpperCase()}
                        </span>
                        <span className="text-[11px] text-brand-charcoal/50 font-mono">
                          Saved: {item.timestamp}
                        </span>
                        <span className="text-[11px] bg-emerald-50 text-emerald-800 font-bold px-2 py-0.5 rounded-xs flex items-center gap-1">
                          <UserCheck className="w-3 h-3" />
                          {t.myReservations.statusConfirmed}
                        </span>
                      </div>

                      {/* Display grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-sm text-brand-charcoal/90">
                        {/* Type of Stay */}
                        <div>
                          <span className="text-[10px] text-brand-charcoal/40 uppercase block mb-0.5">
                            {t.form.visitType}
                          </span>
                          <span className="font-bold text-brand-moss">
                            {item.visitType === 'stay'
                              ? t.myReservations.stayType
                              : item.visitType === 'tea'
                              ? t.myReservations.teaType
                              : t.myReservations.cafeType}
                          </span>
                        </div>

                        {/* Preferred Date */}
                        <div>
                          <span className="text-[10px] text-brand-charcoal/40 uppercase block mb-0.5">
                            {t.form.date}
                          </span>
                          <span className="font-bold">
                            {item.date} ({item.guests} {lang === 'ja' ? '名様' : lang === 'en' ? 'Guest(s)' : 'Orang'})
                          </span>
                        </div>

                        {/* Primary contact */}
                        <div>
                          <span className="text-[10px] text-brand-charcoal/40 uppercase block mb-0.5">
                            {lang === 'ja' ? 'ご予約者情報' : lang === 'en' ? 'Booked By' : 'Pemesan'}
                          </span>
                          <span className="font-medium text-brand-charcoal/80">
                            {item.name} ({item.email})
                          </span>
                        </div>

                        {/* Telephone */}
                        {item.phone && (
                          <div>
                            <span className="text-[10px] text-brand-charcoal/40 uppercase block mb-0.5">
                              {t.form.phone}
                            </span>
                            <span className="font-medium font-mono text-brand-charcoal/80">
                              {item.phone}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Requests comment blocks */}
                      {item.specialRequest && (
                        <div className="bg-brand-sand p-3.5 rounded-xs mt-2 text-xs text-brand-charcoal/70 border border-brand-cream/50">
                          <span className="font-bold text-brand-gold uppercase tracking-[0.15em] block mb-1 text-[9px]">
                            {t.myReservations.details}
                          </span>
                          <p className="text-justify leading-relaxed whitespace-pre-line">{item.specialRequest}</p>
                        </div>
                      )}
                    </div>

                    {/* Cancellation Action Box */}
                    <div className="flex sm:flex-col justify-end items-end sm:border-l sm:border-brand-cream/60 sm:pl-6 shrink-0 pt-4 sm:pt-0">
                      <button
                        onClick={() => handleCancelBooking(item.id)}
                        className="text-xs text-red-600 hover:text-red-800 font-bold transition-colors py-2 px-4 border border-red-200 hover:border-red-400 rounded-sm bg-red-50/50 hover:bg-red-50 flex items-center space-x-1.5 cursor-pointer"
                        id={`cancel-btn-${item.id}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{t.myReservations.cancelBtn}</span>
                      </button>
                    </div>

                  </div>
                ))
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Successful booking overlays modal */}
        <AnimatePresence>
          {showSuccessModal && latestBooking && (
            <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
              {/* Backdrop gloss */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowSuccessModal(false)}
                className="absolute inset-0 bg-brand-bark/80 backdrop-blur-xs"
              ></motion.div>

              {/* Box frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ duration: 0.3 }}
                className="bg-brand-sand border border-brand-gold max-w-lg w-full p-8 rounded-sm shadow-2xl relative z-10 text-center"
                id="success-modal-box"
              >
                <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 className="w-6 h-6" />
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-charcoal mb-4">
                  {t.form.successTitle}
                </h3>
                
                <p className="text-brand-charcoal/75 text-xs sm:text-sm leading-relaxed tracking-wide mb-6 text-justify sm:text-center">
                  {t.form.successDesc}
                </p>

                {/* Inline attributes list */}
                <div className="bg-white border border-brand-cream/80 rounded-xs p-4 mb-6 text-xs text-brand-charcoal/80 space-y-2 text-left">
                  <div className="flex justify-between">
                    <span className="text-brand-charcoal/50">{lang === 'ja' ? 'ご予約者' : lang === 'en' ? 'Guest Name' : 'Tamu'}</span>
                    <span className="font-bold">{latestBooking.name}様</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-charcoal/50">{t.form.visitType}</span>
                    <span className="font-bold text-brand-moss">
                      {latestBooking.visitType === 'stay'
                        ? t.myReservations.stayType
                        : latestBooking.visitType === 'tea'
                        ? t.myReservations.teaType
                        : t.myReservations.cafeType}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-charcoal/50">{t.form.date}</span>
                    <span className="font-bold">
                      {latestBooking.date} / {latestBooking.guests}名
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setShowSuccessModal(false)}
                  className="bg-brand-moss hover:bg-brand-moss/95 text-white font-bold text-xs tracking-widest py-3 px-8 rounded-xs transition-colors cursor-pointer w-full"
                  id="success-modal-close"
                >
                  {t.form.close}
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
