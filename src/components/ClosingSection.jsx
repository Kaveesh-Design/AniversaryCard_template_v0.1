import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { OrnateDivider } from './Ornaments';

export default function ClosingSection({ cardData, onReplayOpening }) {
  return (
    <section
      aria-label="Closing Romantic Message"
      style={{
        position: 'relative',
        marginTop: 32,
        padding: 'clamp(64px, 10vw, 108px) 20px clamp(36px, 5vw, 52px)',
        textAlign: 'center',
        background:
          'radial-gradient(ellipse at 50% 45%, rgba(168, 50, 74, 0.32) 0%, rgba(88, 21, 45, 0.86) 55%, rgba(36, 19, 27, 0.94) 100%)',
        backdropFilter: 'blur(6px)',
        color: '#FFF9F0',
        borderTop: '2px solid rgba(212, 175, 55, 0.55)',
        overflow: 'hidden',
      }}
    >
      {/* Subtle radial golden aura */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '45%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'min(90vw, 520px)',
          height: 'min(90vw, 520px)',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(212, 175, 55, 0.16) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9 }}
        style={{ position: 'relative', zIndex: 3, maxWidth: 700, margin: '0 auto' }}
      >
        <h2
          className="font-display"
          style={{
            margin: 0,
            fontSize: 'clamp(1.75rem, 4.2vw, 2.85rem)',
            fontWeight: 500,
            lineHeight: 1.3,
            color: '#FFF9F0',
          }}
        >
          “If I Had to Choose Again,
          <br />
          <span className="gold-shimmer-text">I&rsquo;d Still Choose You.</span>”
        </h2>

        <p
          className="font-serif"
          style={{
            margin: '16px auto 0',
            fontSize: 'clamp(1.08rem, 2.2vw, 1.35rem)',
            fontStyle: 'italic',
            color: '#F2C6CC',
            letterSpacing: '0.03em',
          }}
        >
          Today, Tomorrow and in Every Lifetime.
        </p>

        {/* Glowing golden heart */}
        <div style={{ margin: '34px auto 26px', display: 'flex', justifyContent: 'center' }}>
          <svg
            className="glowing-heart"
            width="84"
            height="78"
            viewBox="0 0 84 78"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="closingGoldHeart" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFF4D2" />
                <stop offset="40%" stopColor="#EAD7A1" />
                <stop offset="72%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#B08D57" />
              </linearGradient>
            </defs>
            <path
              d="M42 73L36.8 68.2C18.2 51.3 6 40.2 6 26.5 6 15.3 14.8 6.5 26 6.5c6.3 0 12.4 2.9 16 7.5 3.6-4.6 9.7-7.5 16-7.5 11.2 0 20 8.8 20 20 0 13.7-12.2 24.8-30.8 41.7L42 73z"
              fill="url(#closingGoldHeart)"
            />
          </svg>
        </div>

        <p
          className="font-script"
          style={{
            margin: 0,
            fontSize: 'clamp(2.3rem, 5vw, 3.2rem)',
            color: '#EAD7A1',
            lineHeight: 1.15,
          }}
        >
          {cardData.closingSignature || 'Forever Yours'} <span aria-label="heart">❤️</span>
        </p>

        <p
          className="font-display"
          style={{
            margin: '10px 0 0',
            fontSize: 'clamp(1.2rem, 2.6vw, 1.55rem)',
            color: '#FFF9F0',
            letterSpacing: '0.08em',
          }}
        >
          {cardData.senderName || 'Your Love'}
        </p>

        <OrnateDivider color="#D4AF37" />

        <div style={{ marginTop: 22 }}>
          <button
            type="button"
            className="btn-luxury"
            onClick={onReplayOpening}
            style={{ padding: '11px 24px', fontSize: '0.7rem' }}
          >
            <RotateCcw size={13} />
            <span>Replay Gift Opening</span>
          </button>
        </div>
      </motion.div>

      {/* Subtle K&D Moments Branding Footer */}
      <footer
        style={{
          position: 'relative',
          zIndex: 3,
          marginTop: 58,
          paddingTop: 22,
          borderTop: '1px solid rgba(212, 175, 55, 0.22)',
          textAlign: 'center',
        }}
      >
        <p
          className="font-sans"
          style={{
            margin: 0,
            fontSize: '0.66rem',
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: 'rgba(234, 215, 161, 0.68)',
          }}
        >
          K&amp;D Moments · Eternal Love
        </p>
        <p
          className="font-serif"
          style={{
            margin: '4px 0 0',
            fontSize: '0.84rem',
            fontStyle: 'italic',
            color: 'rgba(242, 198, 204, 0.5)',
          }}
        >
          Crafted with love to celebrate every chapter of your story
        </p>
      </footer>
    </section>
  );
}
