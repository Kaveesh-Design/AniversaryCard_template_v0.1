import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
import AmbientParticles from './AmbientParticles';
import GiftBoxScene from './GiftBoxScene';
import { OrnateDivider } from './Ornaments';

export default function FrontPage({ onOpenComplete, onStartOpen, cardData }) {
  const [isOpening, setIsOpening] = useState(false);
  const [showFlash, setShowFlash] = useState(false);

  const handleOpen = useCallback(() => {
    if (isOpening) return;
    setIsOpening(true);
    if (onStartOpen) onStartOpen();
  }, [isOpening, onStartOpen]);

  const handleBoxAnimationEnd = useCallback(() => {
    setShowFlash(true);
    window.setTimeout(() => {
      if (onOpenComplete) onOpenComplete();
    }, 520);
  }, [onOpenComplete]);

  return (
    <section className="front-stage" aria-label="Opening Anniversary Gift Box">
      {/* Golden light rays */}
      <div className={`light-rays ${isOpening ? 'light-rays--intense' : ''}`} aria-hidden="true" />

      {/* Floating rose petals, sparkles & subtle hearts */}
      <AmbientParticles
        theme="dark"
        intensity={isOpening ? 'burst' : 'normal'}
        showHearts
      />

      {/* Top subtle emblem */}
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: isOpening ? 0 : 1, y: isOpening ? -24 : 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        style={{
          position: 'relative',
          zIndex: 10,
          textAlign: 'center',
          paddingTop: 'clamp(28px, 5vh, 48px)',
          paddingInline: 20,
        }}
      >
        <p
          className="font-sans"
          style={{
            margin: 0,
            fontSize: '0.68rem',
            letterSpacing: '0.32em',
            textTransform: 'uppercase',
            color: '#EAD7A1',
            opacity: 0.85,
          }}
        >
          K&amp;D Moments · Eternal Love
        </p>

        <h1
          className="font-script gold-shimmer-text"
          style={{
            margin: '10px 0 4px',
            fontSize: 'clamp(2.55rem, 6vw, 4.4rem)',
            fontWeight: 400,
            lineHeight: 1.12,
            filter: 'drop-shadow(0 4px 18px rgba(0, 0, 0, 0.45))',
          }}
        >
          A Little Box of Forever
        </h1>

        <p
          className="font-serif"
          style={{
            margin: '4px auto 0',
            fontSize: 'clamp(1rem, 2.2vw, 1.28rem)',
            fontStyle: 'italic',
            color: '#F2C6CC',
            letterSpacing: '0.04em',
            maxWidth: 460,
          }}
        >
          For the Love That Makes Every Moment Special
        </p>

        <OrnateDivider color="#D4AF37" />
      </motion.header>

      {/* Center 3D Luxury Heart Velvet Gift Box */}
      <div
        style={{
          position: 'relative',
          zIndex: 8,
          width: '100%',
          maxWidth: 720,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: -12,
          marginBottom: -12,
        }}
      >
        <GiftBoxScene
          isOpening={isOpening}
          onOpenComplete={handleBoxAnimationEnd}
          onClickBox={handleOpen}
        />
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: isOpening ? 0 : 1, y: isOpening ? 20 : 0 }}
        transition={{ duration: 0.85, delay: 0.35 }}
        style={{
          position: 'relative',
          zIndex: 10,
          textAlign: 'center',
          paddingBottom: 'clamp(30px, 6vh, 52px)',
          paddingInline: 20,
        }}
      >
        <button
          type="button"
          className="btn-luxury"
          onClick={handleOpen}
          disabled={isOpening}
          aria-label="Open Your Surprise anniversary gift box"
        >
          <Sparkles size={15} style={{ color: '#EAD7A1' }} />
          <span>{isOpening ? 'Opening Your Gift…' : 'Open Your Surprise'}</span>
          <Heart size={14} fill="#F2C6CC" style={{ color: '#F2C6CC' }} />
        </button>

        <p
          className="font-serif"
          style={{
            marginTop: 14,
            fontSize: '0.92rem',
            color: 'rgba(234, 215, 161, 0.72)',
            fontStyle: 'italic',
          }}
        >
          {cardData?.recipientName ? `Prepared specially for ${cardData.recipientName}` : 'Tap the gift box or button to begin'}
        </p>
      </motion.div>

      {/* Golden flash transition into the inside card */}
      <AnimatePresence>
        {showFlash && (
          <motion.div
            className="opening-flash"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
