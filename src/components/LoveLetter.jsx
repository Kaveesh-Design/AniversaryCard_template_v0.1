import React from 'react';
import { motion } from 'framer-motion';
import { Feather, Heart } from 'lucide-react';
import { OrnateDivider, GoldHeartSticker } from './Ornaments';

export default function LoveLetter({ cardData }) {
  const paragraphs = (cardData.loveLetter || '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <section
      aria-labelledby="love-letter-heading"
      style={{
        position: 'relative',
        padding: 'clamp(42px, 6vw, 76px) 12px clamp(52px, 7vw, 88px)',
        maxWidth: 920,
        margin: '0 auto',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75 }}
        style={{ textAlign: 'center', marginBottom: 14 }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            color: '#EAD7A1',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.68rem',
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            marginBottom: 8,
            textShadow: '0 2px 12px rgba(0, 0, 0, 0.7)',
          }}
        >
          <Feather size={13} /> From My Heart
        </div>

        <h2
          id="love-letter-heading"
          className="font-script gold-shimmer-text"
          style={{
            margin: 0,
            fontSize: 'clamp(2.55rem, 5.5vw, 3.85rem)',
            fontWeight: 400,
            lineHeight: 1.15,
            filter: 'drop-shadow(0 4px 18px rgba(0, 0, 0, 0.72))',
          }}
        >
          A Little Something From My Heart
        </h2>
        <OrnateDivider color="#D4AF37" />
      </motion.div>

      {/* Transparent Glowing Golden Heart Outline – lets the candlelit roses shine right through */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.94 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="heart-letter-wrapper"
      >
        <GoldHeartSticker
          size={24}
          style={{
            position: 'absolute',
            top: '6%',
            left: '12%',
            zIndex: 4,
            opacity: 0.92,
            transform: 'rotate(-16deg)',
            filter: 'drop-shadow(0 0 12px rgba(212, 175, 55, 0.65))',
          }}
        />
        <GoldHeartSticker
          size={20}
          style={{
            position: 'absolute',
            top: '10%',
            right: '13%',
            zIndex: 4,
            opacity: 0.88,
            transform: 'rotate(18deg)',
            filter: 'drop-shadow(0 0 12px rgba(212, 175, 55, 0.65))',
          }}
        />

        {/* Delicate transparent golden heart outline (NO solid background box) */}
        <svg
          className="heart-letter-svg"
          viewBox="0 0 800 720"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="heartGoldBorder" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EAD7A1" />
              <stop offset="35%" stopColor="#D4AF37" />
              <stop offset="68%" stopColor="#FFF4D2" />
              <stop offset="100%" stopColor="#B08D57" />
            </linearGradient>
            <filter id="heartLineGlow" x="-12%" y="-12%" width="124%" height="124%">
              <feDropShadow dx="0" dy="0" stdDeviation="10" floodColor="#D4AF37" floodOpacity="0.6" />
              <feDropShadow dx="0" dy="6" stdDeviation="16" floodColor="#24131B" floodOpacity="0.65" />
            </filter>
          </defs>

          <path
            d="M400 702 C356 664 26 438 26 214 C26 92 126 16 244 16 C318 16 372 56 400 112 C428 56 482 16 556 16 C674 16 774 92 774 214 C774 438 444 664 400 702 Z"
            fill="rgba(36, 19, 27, 0.16)"
            stroke="url(#heartGoldBorder)"
            strokeWidth="3.2"
            filter="url(#heartLineGlow)"
          />

          <path
            d="M400 672 C360 638 54 426 54 218 C54 110 140 42 246 42 C312 42 364 80 400 134 C436 80 488 42 554 42 C660 42 746 110 746 218 C746 426 440 638 400 672 Z"
            fill="none"
            stroke="rgba(234, 215, 161, 0.48)"
            strokeWidth="1.2"
            strokeDasharray="6 6"
          />
        </svg>

        {/* Luminous ivory & gold calligraphy floating inside the heart outline */}
        <article className="heart-letter-content">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="font-script gold-shimmer-text heart-letter-salutation"
          >
            Dearest {cardData.recipientName || 'My Love'},
          </motion.p>

          <div className="heart-letter-paragraphs">
            {paragraphs.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: 0.12 + i * 0.08 }}
                className="font-serif"
                style={{
                  margin: 0,
                  fontStyle: 'italic',
                  color: '#FFF9F0',
                  whiteSpace: 'pre-line',
                  textShadow: '0 2px 14px rgba(0, 0, 0, 0.85)',
                }}
              >
                {para}
              </motion.p>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, delay: 0.35 }}
            className="heart-letter-signoff"
          >
            <p className="font-serif heart-signoff-label">With all my love,</p>
            <p className="font-script gold-shimmer-text heart-signoff-name">
              {cardData.senderName || 'Your Love'}
            </p>
            <div className="heart-wax-seal" aria-hidden="true">
              <Heart size={12} fill="#EAD7A1" />
            </div>
          </motion.div>
        </article>
      </motion.div>
    </section>
  );
}
