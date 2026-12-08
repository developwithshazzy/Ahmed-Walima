import React, { useState, useRef } from 'react';
import PaperOverlay from './components/common/PaperOverlay';
import LoadingScreen from './components/common/LoadingScreen';
import ScrollDownButton from './components/common/ScrollDownButton';
import EnvelopeSection from './components/envelope/EnvelopeSection';
import HeroSection from './components/hero/HeroSection';
import DateSection from './components/date/DateSection';
import InvitationSection from './components/invitation/InvitationSection';

function App() {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [isAssetsLoaded, setIsAssetsLoaded] = useState(false);
  const mainContainerRef = useRef(null);

  const handleEnvelopeComplete = () => {
    setEnvelopeOpened(true);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  return (
    <div
      className={`bg-[#1B2632] text-brown flex justify-center relative select-none ${
        envelopeOpened
          ? 'min-h-screen sm:h-screen sm:items-center sm:overflow-hidden'
          : 'h-[100dvh] min-h-[100dvh] items-start sm:items-center overflow-hidden'
      }`}
    >
      {/* =========================================================================
          DESKTOP BLURRED AMBIENT BACKDROP
          (Creates luxury depth behind the centered phone frame on wide screens)
          ========================================================================= */}
      <div className="hidden sm:block absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft Powder Blue & Champagne Gold Ambient Orbs */}
        <div
          className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full opacity-25"
          style={{
            background:
              'radial-gradient(circle, rgba(150, 175, 200, 0.85) 0%, rgba(189, 209, 226, 0.35) 50%, transparent 75%)',
            filter: 'blur(90px)',
          }}
        />
        <div
          className="absolute -bottom-32 -right-32 w-[650px] h-[650px] rounded-full opacity-20"
          style={{
            background:
              'radial-gradient(circle, rgba(210, 178, 109, 0.75) 0%, rgba(150, 175, 200, 0.3) 50%, transparent 75%)',
            filter: 'blur(100px)',
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-15"
          style={{
            background:
              'radial-gradient(circle, rgba(251, 248, 243, 0.55) 0%, transparent 65%)',
            filter: 'blur(120px)',
          }}
        />
      </div>

      {/* 1. Initial Monogram Loading Screen */}
      <LoadingScreen onLoaded={() => setIsAssetsLoaded(true)} />

      {/* 2. Global Tactile Paper Grain Noise Overlay */}
      <PaperOverlay />

      {/* =========================================================================
          MAIN CONTAINER (Mobile-First 390-430px, Centered on Desktop with Frame)
          ========================================================================= */}
      <main
        ref={mainContainerRef}
        className={`phone-viewport-container relative bg-cream-100 w-full sm:max-w-[430px] ${
          envelopeOpened
            ? 'min-h-screen sm:h-[880px] sm:max-h-[92vh] sm:overflow-y-auto sm:rounded-[44px] sm:shadow-[0_25px_90px_rgba(0,0,0,0.85)] sm:border sm:border-gold/30'
            : 'h-[100dvh] sm:h-[880px] sm:max-h-[92vh] overflow-hidden sm:rounded-[44px] sm:shadow-[0_25px_90px_rgba(0,0,0,0.85)] sm:border sm:border-gold/30'
        } overflow-x-hidden scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden flex flex-col will-change-transform z-20`}
      >
        {/* Envelope Intro Screen */}
        {!envelopeOpened && (
          <EnvelopeSection
            onOpenComplete={handleEnvelopeComplete}
          />
        )}

        {/* Wedding Sections (Activated after envelope opens) */}
        {envelopeOpened && (
          <>
            {/* Hero Section */}
            <HeroSection isVisible={envelopeOpened} />

            {/* The Date Section */}
            <DateSection />

            {/* Invitation & Wedding Timeline & Venue */}
            <InvitationSection />
          </>
        )}
      </main>

      {/* Persistent Scroll Down Button (Visible until user reaches the end of the page) */}
      <ScrollDownButton
        containerRef={mainContainerRef}
        enabled={envelopeOpened}
      />
    </div>
  );
}

export default App;
