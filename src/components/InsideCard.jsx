import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Sparkles } from 'lucide-react';
import AmbientParticles from './AmbientParticles';
import { OrnateDivider, FloralSprig } from './Ornaments';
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
      {/* Dedicated fixed realistic candlelit roses photographic background */}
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
                'linear-gradient(180deg, rgba(24, 10, 17, 0.44) 0%, rgba(58, 14, 30, 0.36) 46%, rgba(24, 10, 17, 0.62) 100%)',
            }}
          />
        </div>
      )}

      {/* Subtle floating light petals & golden dust */}
      <AmbientParticles theme="dark" intensity="normal" />

      {/* Frameless Luxury Anniversary Greeting Hero – gold calligraphy floating directly over candlelit roses */}
      <section
        aria-label="Anniversary Greeting Header"
        style={{
          position: 'relative',
          zIndex: 5,
          maxWidth: 920,
          margin: '0 auto',
          padding: 'clamp(58px, 10vh, 108px) clamp(20px, 5vw, 48px) clamp(28px, 5vw, 46px)',
          textAlign: 'center',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Delicate milestone eyebrow */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 18,
            }}
          >
            <Sparkles size={13} style={{ color: '#EAD7A1', filter: 'drop-shadow(0 0 8px rgba(212,175,55,0.65))' }} />
            <span
              className="font-sans"
              style={{
                fontSize: '0.7rem',
                fontWeight: 500,
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                color: '#EAD7A1',
                textShadow: '0 2px 14px rgba(0, 0, 0, 0.75)',
              }}
            >
              {milestone ? `Celebrating Our ${milestone} Anniversary` : 'Celebrating Eternal Love'}
            </span>
            <Sparkles size={13} style={{ color: '#EAD7A1', filter: 'drop-shadow(0 0 8px rgba(212,175,55,0.65))' }} />
          </div>

          <h1
            className="font-script gold-shimmer-text"
            style={{
              margin: '4px 0 0',
              fontSize: 'clamp(3.3rem, 8.2vw, 5.8rem)',
              fontWeight: 400,
              lineHeight: 1.08,
              filter: 'drop-shadow(0 6px 24px rgba(0, 0, 0, 0.72))',
            }}
          >
            {cardData.mainHeading || 'Happy Anniversary!'}
          </h1>

          <p
            className="font-serif"
            style={{
              margin: '10px auto 0',
              fontSize: 'clamp(1.35rem, 3.2vw, 2rem)',
              color: '#F2C6CC',
              fontStyle: 'italic',
              fontWeight: 400,
              letterSpacing: '0.04em',
              textShadow: '0 3px 18px rgba(0, 0, 0, 0.75)',
            }}
          >
            {cardData.subHeading || 'To My Favourite Person'}
          </p>

          <OrnateDivider color="#D4AF37" />

          {/* Personalized couple greeting line */}
          <p
            className="font-display"
            style={{
              margin: '16px auto 0',
              fontSize: 'clamp(1.2rem, 2.7vw, 1.65rem)',
              color: '#FFF9F0',
              fontWeight: 400,
              letterSpacing: '0.03em',
              textShadow: '0 3px 18px rgba(0, 0, 0, 0.78)',
            }}
          >
            {milestone ? `Happy ${milestone} Anniversary, ` : 'To '}
            <span
              className="gold-shimmer-text"
              style={{ fontWeight: 600 }}
            >
              {cardData.recipientName || 'My Love'}
            </span>
          </p>

          <p
            className="font-serif"
            style={{
              margin: '12px auto 0',
              maxWidth: 580,
              fontSize: 'clamp(1.1rem, 2.3vw, 1.35rem)',
              fontStyle: 'italic',
              color: 'rgba(255, 249, 240, 0.92)',
              lineHeight: 1.65,
              textShadow: '0 2px 16px rgba(0, 0, 0, 0.8)',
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
                gap: 8,
                fontSize: '0.72rem',
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: '#EAD7A1',
                textShadow: '0 2px 12px rgba(0, 0, 0, 0.75)',
              }}
            >
              <Calendar size={13} />
              <span>{cardData.anniversaryDate}</span>
            </div>
          )}

          {/* Subtle botanical gold accent */}
          <FloralSprig
            style={{
              width: 148,
              margin: '20px auto 0',
              display: 'block',
              opacity: 0.85,
              filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.45))',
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
          padding: 'clamp(42px, 6vw, 72px) clamp(14px, 3vw, 28px) clamp(20px, 3vw, 36px)',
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
              textShadow: '0 2px 10px rgba(0,0,0,0.65)',
            }}
          >
            Our Scrapbook Collection
          </p>
          <h2
            id="memories-heading"
            className="font-script gold-shimmer-text"
            style={{
              margin: 0,
              fontSize: 'clamp(2.65rem, 5.8vw, 4.1rem)',
              fontWeight: 400,
              lineHeight: 1.12,
              filter: 'drop-shadow(0 4px 18px rgba(0,0,0,0.68))',
            }}
          >
            Our Beautiful Memories
          </h2>
          <p
            className="font-serif"
            style={{
              margin: '8px auto 0',
              maxWidth: 540,
              fontSize: 'clamp(1.04rem, 2vw, 1.24rem)',
              fontStyle: 'italic',
              color: 'rgba(255, 249, 240, 0.92)',
              textShadow: '0 2px 14px rgba(0,0,0,0.7)',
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

      {/* Frameless Loving Message Inside Delicate Glowing Golden Heart Outline */}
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
    </motion.main>
  );
}
