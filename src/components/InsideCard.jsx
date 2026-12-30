import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Calendar, Sparkles, RotateCcw } from 'lucide-react';
import AmbientParticles from './AmbientParticles';
import { CornerFlourish, OrnateDivider, FloralSprig } from './Ornaments';
import PhotoCollage from './PhotoCollage';
import PhotoLightbox from './PhotoLightbox';
import LoveLetter from './LoveLetter';
import ClosingSection from './ClosingSection';
import { ordinalSuffix } from '../config/defaultCard';

export default function InsideCard({
  cardData,
  photos,
  onReplayOpening,
  onHoverSound,
  backgroundImage,
  fallbackBackground,
}) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const milestone = ordinalSuffix(cardData.anniversaryNumber);

  return (
    <motion.main
      className="inside-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.9, ease: 'easeOut' }}
      style={{
        position: 'relative',
        minHeight: '100vh',
        width: '100%',
        overflowX: 'hidden',
      }}
    >
      {/* Dedicated fixed realistic photographic background (works flawlessly on iOS/Android/Desktop) */}
      {backgroundImage && (
        <div className="fixed-bg-layer" aria-hidden="true">
          <img
            src={backgroundImage}
            alt=""
            className="fixed-bg-img"
            onError={(e) => {
              if (fallbackBackground && e.currentTarget.src !== fallbackBackground) {
                e.currentTarget.src = fallbackBackground;
              }
            }}
          />
          <div
            className="fixed-bg-overlay"
            style={{
              background:
                'linear-gradient(180deg, rgba(36, 19, 27, 0.38) 0%, rgba(88, 21, 45, 0.32) 48%, rgba(36, 19, 27, 0.56) 100%)',
            }}
          />
        </div>
      )}

      {/* Subtle floating light petals & golden dust */}
      <AmbientParticles theme="light" intensity="normal" />

      {/* Top Floating Bar */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 45,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px clamp(16px, 4vw, 34px)',
          background: 'rgba(36, 19, 27, 0.72)',
          backdropFilter: 'blur(14px)',
          borderBottom: '1px solid rgba(212, 175, 55, 0.36)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Heart size={14} fill="#F2C6CC" style={{ color: '#F2C6CC' }} />
          <span
            className="font-sans"
            style={{
              fontSize: '0.68rem',
              fontWeight: 600,
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: '#EAD7A1',
            }}
          >
            K&amp;D Moments
          </span>
        </div>

        <button
          type="button"
          className="btn-luxury"
          onClick={onReplayOpening}
          style={{ padding: '7px 16px', fontSize: '0.66rem' }}
          aria-label="Replay 3D gift box opening"
        >
          <RotateCcw size={12} />
          <span className="hide-xs">Replay Box</span>
        </button>
      </div>

      {/* Ornate Luxury Greeting Card Hero */}
      <section
        aria-label="Anniversary Greeting Header"
        style={{
          position: 'relative',
          zIndex: 5,
          maxWidth: 980,
          margin: 'clamp(22px, 4vw, 42px) auto 0',
          paddingInline: 16,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="card-ornate-frame card-blend"
          style={{
            borderRadius: 16,
            padding: 'clamp(36px, 6vw, 66px) clamp(20px, 5vw, 56px)',
            textAlign: 'center',
          }}
        >
          <CornerFlourish position="tl" color="#D4AF37" />
          <CornerFlourish position="tr" color="#D4AF37" />
          <CornerFlourish position="bl" color="#D4AF37" />
          <CornerFlourish position="br" color="#D4AF37" />

          {/* Subtle milestone badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 18px',
              borderRadius: 999,
              background: 'rgba(212, 175, 55, 0.16)',
              border: '1px solid rgba(212, 175, 55, 0.5)',
              marginBottom: 18,
            }}
          >
            <Sparkles size={12} style={{ color: '#D4AF37' }} />
            <span
              className="font-sans"
              style={{
                fontSize: '0.68rem',
                fontWeight: 500,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#58152D',
              }}
            >
              {milestone ? `Celebrating ${milestone} Anniversary` : 'Celebrating Eternal Love'}
            </span>
            <Sparkles size={12} style={{ color: '#D4AF37' }} />
          </div>

          <h1
            className="font-script"
            style={{
              margin: '4px 0 0',
              fontSize: 'clamp(2.9rem, 7vw, 5rem)',
              fontWeight: 400,
              color: '#58152D',
              lineHeight: 1.08,
            }}
          >
            {cardData.mainHeading || 'Happy Anniversary!'}
          </h1>

          <p
            className="font-display"
            style={{
              margin: '8px auto 0',
              fontSize: 'clamp(1.2rem, 2.8vw, 1.75rem)',
              color: '#B08D57',
              fontStyle: 'italic',
              fontWeight: 500,
            }}
          >
            {cardData.subHeading || 'To My Favourite Person'}
          </p>

          <OrnateDivider color="#D4AF37" />

          {/* Personalized couple greeting line */}
          <p
            className="font-display"
            style={{
              margin: '12px auto 0',
              fontSize: 'clamp(1.1rem, 2.4vw, 1.45rem)',
              color: '#24131B',
            }}
          >
            {milestone ? `Happy ${milestone} Anniversary, ` : 'To '}
            <span style={{ color: '#A8324A', fontWeight: 600 }}>
              {cardData.recipientName || 'My Love'}
            </span>
            !
          </p>

          <p
            className="font-serif"
            style={{
              margin: '10px auto 0',
              maxWidth: 560,
              fontSize: 'clamp(1.02rem, 2vw, 1.2rem)',
              fontStyle: 'italic',
              color: 'rgba(36, 19, 27, 0.82)',
              lineHeight: 1.6,
            }}
          >
            “{cardData.tagline || 'To the person who makes every ordinary moment extraordinary.'}”
          </p>

          {cardData.anniversaryDate && (
            <div
              className="font-sans"
              style={{
                marginTop: 22,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                fontSize: '0.72rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#B08D57',
              }}
            >
              <Calendar size={13} />
              <span>{cardData.anniversaryDate}</span>
            </div>
          )}

          {/* Subtle botanical accent */}
          <FloralSprig
            style={{
              width: 140,
              margin: '18px auto 0',
              display: 'block',
              opacity: 0.78,
            }}
          />
        </motion.div>
      </section>

      {/* Memory Photo Collage Showcase */}
      <section
        aria-labelledby="memories-heading"
        style={{
          position: 'relative',
          zIndex: 5,
          padding: 'clamp(48px, 7vw, 82px) clamp(14px, 3vw, 28px) clamp(20px, 3vw, 36px)',
          maxWidth: 1180,
          margin: '0 auto',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          style={{ textAlign: 'center', marginBottom: 24 }}
        >
          <p
            className="font-sans"
            style={{
              margin: '0 0 6px',
              fontSize: '0.68rem',
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: '#EAD7A1',
              textShadow: '0 2px 10px rgba(0,0,0,0.55)',
            }}
          >
            Our Scrapbook Collection
          </p>
          <h2
            id="memories-heading"
            className="font-script gold-shimmer-text"
            style={{
              margin: 0,
              fontSize: 'clamp(2.55rem, 5.6vw, 4rem)',
              fontWeight: 400,
              lineHeight: 1.12,
              filter: 'drop-shadow(0 4px 16px rgba(0,0,0,0.6))',
            }}
          >
            Our Beautiful Memories
          </h2>
          <p
            className="font-serif"
            style={{
              margin: '8px auto 0',
              maxWidth: 540,
              fontSize: 'clamp(1rem, 2vw, 1.18rem)',
              fontStyle: 'italic',
              color: '#FFF9F0',
              textShadow: '0 2px 12px rgba(0,0,0,0.55)',
            }}
          >
            Every picture tells a story, and every story reminds me why I choose you.
          </p>
          <OrnateDivider color="#D4AF37" />
        </motion.div>

        {/* Artistic Scrapbook Collage */}
        <PhotoCollage
          photos={photos}
          onSelectPhoto={(index) => setLightboxIndex(index)}
          onHoverSound={onHoverSound}
        />
      </section>

      {/* Loving Message Inside a Beautiful Heart Block */}
      <div style={{ position: 'relative', zIndex: 5 }}>
        <LoveLetter cardData={cardData} />
      </div>

      {/* Emotional Closing Section & Subtle Branding Footer */}
      <div style={{ position: 'relative', zIndex: 5 }}>
        <ClosingSection cardData={cardData} onReplayOpening={onReplayOpening} />
      </div>

      {/* Fullscreen Lightbox */}
      <PhotoLightbox
        photos={photos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />

      <style>{`
        @media (max-width: 480px) {
          .hide-xs { display: none; }
        }
      `}</style>
    </motion.main>
  );
}
