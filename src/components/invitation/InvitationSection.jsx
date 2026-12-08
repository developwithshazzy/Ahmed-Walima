import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Phone } from 'lucide-react';
import TimelineSection from '../timeline/TimelineSection';
import weddingData from '../../data/wedding';

/**
 * InvitationSection Component
 * - Large embossed cream arch-shaped invitation card
 * - Arabic calligraphy Bismillah in gold
 * - Sharp, crisp couple names and parents details
 * - Interactive Wedding Timeline with animated center line & gold icons
 * - Venue card with "Open in Google Maps" gold luxury button
 * - Concluding Quranic Verse card (Surah Ar-Rum 30:21) at the end
 * - Contact numbers for inquiries & assistance
 */
export const InvitationSection = () => {
  const {
    groom,
    bride,
    bismillah,
    invitationMessage,
    venue,
    eventDate,
    quranVerseRum,
    contacts,
  } = weddingData;

  return (
    <section
      id="section-invitation"
      className="relative w-full py-10 px-3 sm:px-4 bg-gradient-to-b from-[#E5EEF6] via-[#FBF8F3] to-[#DCE8F3] text-center overflow-hidden flex flex-col items-center"
    >
      {/* Background Soft Powder Blue & Champagne Gold Glow */}
      <div
        className="absolute w-80 h-96 rounded-full pointer-events-none opacity-45 top-12"
        style={{
          background:
            'radial-gradient(circle, rgba(150, 175, 200, 0.45) 0%, rgba(210, 178, 109, 0.2) 60%, transparent 80%)',
          filter: 'blur(35px)',
        }}
      />

      {/* =========================================================================
          1. THE INVITATION CARD (Large Embossed Crystal Ivory Arch Frame)
          ========================================================================= */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[360px] bg-gradient-to-b from-[#FFFDFB] via-[#FBF8F3] to-[#EFF4F9] rounded-t-[100px] rounded-b-[28px] p-6 sm:p-8 shadow-paper border border-gold/50 select-none overflow-hidden mb-6"
      >
        {/* Inner Double-Line Champagne Gold & Powder Blue Arch Border */}
        <div className="absolute inset-2.5 rounded-t-[90px] rounded-b-[20px] border border-gold/45 pointer-events-none" />
        <div className="absolute inset-4 rounded-t-[80px] rounded-b-[14px] border border-dashed border-powder/50 pointer-events-none" />

        {/* Top Islamic Arch Header */}
        <div className="relative z-10 flex flex-col items-center pt-4 pb-1">
          {/* Arabic Calligraphy "Bismillah" in Champagne Gold */}
          <h2 className="font-amiri text-2xl sm:text-3xl font-bold text-gold-deep drop-shadow-sm tracking-wide">
            {bismillah}
          </h2>

          <div className="flex items-center justify-center space-x-2 my-2">
            <span className="w-8 h-[0.75px] bg-gold/60" />
            <span className="text-gold-deep text-[10px]">❦</span>
            <span className="w-8 h-[0.75px] bg-gold/60" />
          </div>

          {/* Small Caps Lead Text */}
          <p className="font-cinzel text-[10px] sm:text-[11px] tracking-[0.28em] text-brown uppercase font-semibold mt-1">
            YOU ARE INVITED TO THE WALIMA CEREMONY OF
          </p>
        </div>

        {/* =========================================================================
            COUPLE NAMES & PARENTS (Groom's Walima Edition - Ahmed First)
            ========================================================================= */}
        <div className="relative z-10 py-5 space-y-3">
          {/* GROOM */}
          <div className="space-y-0.5">
            <h3
              className="font-cormorant italic text-3xl sm:text-4xl text-[#3B4C5D] leading-tight font-semibold"
              style={{
                textShadow:
                  '0 1px 1px rgba(255, 255, 255, 0.9), 0 2px 4px rgba(59, 76, 93, 0.16)',
              }}
            >
              {groom.fullName || groom.firstName}
            </h3>
            <p className="font-cinzel text-[9px] sm:text-[10px] tracking-[0.2em] text-brown-light uppercase font-semibold">
              SON OF {groom.parents}
            </p>
          </div>

          {/* CONNECTOR "With" */}
          <div className="flex items-center justify-center space-x-3 py-1">
            <span className="w-10 h-[0.5px] bg-gold/50" />
            <span className="font-cormorant text-base sm:text-lg italic text-gold-deep font-semibold">
              With
            </span>
            <span className="w-10 h-[0.5px] bg-gold/50" />
          </div>

          {/* BRIDE */}
          <div className="space-y-0.5">
            <h3
              className="font-cormorant italic text-3xl sm:text-4xl text-[#3B4C5D] leading-tight font-semibold"
              style={{
                textShadow:
                  '0 1px 1px rgba(255, 255, 255, 0.9), 0 2px 4px rgba(59, 76, 93, 0.16)',
              }}
            >
              {bride.fullName || bride.firstName}
            </h3>
            <p className="font-cinzel text-[9px] sm:text-[10px] tracking-[0.2em] text-brown-light uppercase font-semibold">
              DAUGHTER OF {bride.parents}
            </p>
          </div>
        </div>

        {/* Warm Invitation Message */}
        <div className="relative z-10 pt-2 pb-3 border-t border-powder/40 max-w-[290px] mx-auto">
          <p className="font-body text-xs sm:text-[13px] text-brown/90 italic leading-relaxed">
            “{invitationMessage}”
          </p>
        </div>

        {/* Bottom Corner Floral Accents */}
        <div className="flex items-center justify-center space-x-2 pt-2 text-gold-deep">
          <span className="text-xs">❦</span>
          <span className="font-cormorant text-xs tracking-widest uppercase font-semibold text-brown-dark">
            {eventDate.formatted}
          </span>
          <span className="text-xs">❦</span>
        </div>
      </motion.div>

      {/* =========================================================================
          2. WALIMA TIMELINE SECTION
          ========================================================================= */}
      <div className="w-full max-w-[360px] my-4">
        <TimelineSection />
      </div>

      {/* =========================================================================
          3. VENUE SECTION (With "Open in Google Maps" Button)
          ========================================================================= */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative w-full max-w-[360px] mt-6 bg-cream-50/95 rounded-3xl p-6 shadow-paper border border-powder/50 text-center space-y-3"
      >
        {/* Venue Header */}
        <div className="flex items-center justify-center space-x-2">
          <MapPin className="w-4 h-4 text-gold-deep" />
          <span className="font-cinzel text-[10px] sm:text-xs tracking-[0.25em] text-gold-deep uppercase font-bold">
            The Venue
          </span>
        </div>

        {/* Hall & Club Name */}
        <div className="space-y-1">
          <h4 className="font-cormorant text-2xl sm:text-3xl font-bold text-brown-dark leading-snug">
            {venue.name}
          </h4>
          <p className="font-body text-xs text-brown-light pt-0.5">
            {venue.address}
          </p>
        </div>

        {/* Parking / Arrival Note */}
        {venue.note && (
          <p className="font-cormorant text-xs text-brown-light italic bg-cream-200/80 py-1.5 px-3 rounded-full inline-block border border-powder/40">
            {venue.note}
          </p>
        )}

        {/* "Open in Google Maps" Midnight Slate & Champagne Gold Button */}
        <div className="pt-2">
          <a
            href={venue.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center space-x-2 w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#2B3A49] via-[#3B4C5D] to-[#2B3A49] text-[#FBF8F3] font-cinzel text-xs font-bold tracking-wider uppercase shadow-[0_4px_14px_rgba(59,76,93,0.35)] hover:shadow-[0_6px_20px_rgba(59,76,93,0.5)] active:scale-[0.98] transition-all duration-300 border border-gold/55"
          >
            <Navigation className="w-4 h-4 text-gold-light" />
            <span>Open in Google Maps</span>
          </a>
        </div>
      </motion.div>

      {/* =========================================================================
          4. CONTACT DETAILS FOR INQUIRIES
          ========================================================================= */}
      {contacts && contacts.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative w-full max-w-[360px] mt-6 bg-gradient-to-b from-[#FFFDFB] to-[#EFF4F9] rounded-2xl p-5 shadow-paper border border-powder/50 text-center space-y-3"
        >
          <div className="flex items-center justify-center space-x-2">
            <Phone className="w-3.5 h-3.5 text-gold-deep" />
            <span className="font-cinzel text-[10px] sm:text-xs tracking-[0.25em] text-gold-deep uppercase font-bold">
              Contact &amp; Inquiries
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 pt-1">
            {contacts.map((contact, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between bg-cream-100/85 rounded-xl px-4 py-2.5 border border-powder/40"
              >
                <div className="text-left">
                  <span className="block font-cinzel text-[9px] text-brown-light uppercase tracking-wider font-semibold">
                    Name
                  </span>
                  <span className="font-cormorant text-base sm:text-lg font-bold text-brown-dark leading-tight">
                    {contact.name}
                  </span>
                </div>

                <div className="text-right">
                  <span className="block font-cinzel text-[9px] text-brown-light uppercase tracking-wider font-semibold">
                    Contact Number
                  </span>
                  <a
                    href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`}
                    className="font-cormorant text-base sm:text-lg font-bold text-[#3B4C5D] hover:text-gold-deep transition-colors inline-block tracking-wide"
                  >
                    {contact.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* =========================================================================
          5. CONCLUDING QURANIC VERSE CARD (Surah Ar-Rum 30:21)
          ========================================================================= */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative w-full max-w-[360px] mt-6 bg-gradient-to-b from-[#FFFDFB] to-[#EFF4F9] rounded-2xl p-6 sm:p-7 shadow-paper border border-powder/50 text-center space-y-3"
      >
        {/* Subtle decorative gold corner dot */}
        <div className="absolute -top-1.5 -left-1.5 w-3.5 h-3.5 rounded-full bg-gold border-2 border-cream-100 shadow-sm" />

        {/* Verse translation */}
        <p className="font-cormorant text-sm sm:text-base text-brown-dark italic leading-relaxed">
          {quranVerseRum?.translation}
        </p>

        {/* Reference */}
        <p className="font-cinzel text-[10px] sm:text-xs tracking-[0.25em] text-gold-deep uppercase font-bold pt-1">
          — {quranVerseRum?.reference}
        </p>
      </motion.div>

      {/* =========================================================================
          6. FOOTER BLESSING & DUAS (Groom First)
          ========================================================================= */}
      <div className="mt-10 text-center space-y-1.5 opacity-90 pb-8">
        <p className="font-cormorant italic text-2xl sm:text-3xl text-[#3B4C5D] font-semibold">
          {groom.firstName} &amp; {bride.firstName}
        </p>
        <p className="font-cinzel text-[9px] tracking-[0.3em] uppercase text-brown-dark font-medium">
          We eagerly await your blessings &amp; prayers
        </p>
        <p className="font-amiri text-xs text-gold-deep tracking-wide pt-1">
          بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
        </p>
      </div>
    </section>
  );
};

export default InvitationSection;
