import React from 'react';
import { motion } from 'framer-motion';
import { Feather, Heart } from 'lucide-react';
import { CornerFlourish, OrnateDivider } from './Ornaments';

export default function LoveLetter({ cardData, onEditClick }) {
  const paragraphs = (cardData.loveLetter || '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <section
      aria-labelledby="love-letter-heading"
      style={{
        position: 'relative',
        padding: 'clamp(42px, 6vw, 72px) 16px',
        maxWidth: 780,
        margin: '0 auto',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75 }}
        style={{ textAlign: 'center', marginBottom: 28 }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            color: '#B08D57',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.68rem',
            letterSpacing: '0.26em',
            textTransform: 'uppercase',
            marginBottom: 8,
          }}
        >
          <Feather size={13} /> Handwritten Note
        </div>

        <h2
          id="love-letter-heading"
          className="font-script"
          style={{
            margin: 0,
            fontSize: 'clamp(2.3rem, 5vw, 3.35rem)',
            fontWeight: 400,
            color: '#58152D',
            lineHeight: 1.15,
          }}
        >
          A Little Something From My Heart
        </h2>
        <OrnateDivider color="#D4AF37" />
      </motion.div>

      <motion.article
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="letter-paper"
        style={{
          borderRadius: 12,
          padding: 'clamp(34px, 6vw, 58px) clamp(24px, 6vw, 58px)',
        }}
      >
        <CornerFlourish position="tl" color="#D4AF37" />
        <CornerFlourish position="tr" color="#D4AF37" />
        <CornerFlourish position="bl" color="#D4AF37" />
        <CornerFlourish position="br" color="#D4AF37" />

        {/* Salutation */}
        <motion.p
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="font-script"
          style={{
            margin: '0 0 22px',
            fontSize: 'clamp(1.85rem, 3.5vw, 2.3rem)',
            color: '#58152D',
          }}
        >
          Dearest {cardData.recipientName || 'My Love'},
        </motion.p>

        {/* Animated paragraph-by-paragraph writing reveal */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {paragraphs.map((para, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.72, delay: 0.15 + i * 0.14 }}
              className="font-serif"
              style={{
                margin: 0,
                fontSize: 'clamp(1.08rem, 2.1vw, 1.28rem)',
                lineHeight: 1.85,
                color: '#24131B',
                fontStyle: 'italic',
                whiteSpace: 'pre-line',
              }}
            >
              {para}
            </motion.p>
          ))}
        </div>

        {/* Sign-off & wax seal */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{
            marginTop: 34,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <div>
            <p
              className="font-serif"
              style={{ margin: 0, fontSize: '1.05rem', color: '#B08D57', fontStyle: 'italic' }}
            >
              With all my love,
            </p>
            <p
              className="font-script"
              style={{
                margin: '4px 0 0',
                fontSize: '2.15rem',
                color: '#58152D',
                lineHeight: 1.1,
              }}
            >
              {cardData.senderName || 'Your Love'}
            </p>
          </div>

          {/* Wax seal decoration */}
          <div
            aria-hidden="true"
            style={{
              width: 62,
              height: 62,
              borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 30%, #C4465F, #A8324A 52%, #58152D 100%)',
              border: '2px solid rgba(234, 215, 161, 0.72)',
              boxShadow: '0 6px 16px rgba(88, 21, 45, 0.32), inset 0 2px 5px rgba(255, 249, 240, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#EAD7A1',
            }}
          >
            <Heart size={22} fill="#EAD7A1" />
          </div>
        </motion.div>

        <div style={{ textAlign: 'center', marginTop: 26 }}>
          <button
            type="button"
            onClick={onEditClick}
            className="btn-gold-outline"
            style={{ fontSize: '0.68rem', padding: '7px 16px' }}
          >
            Edit This Letter
          </button>
        </div>
      </motion.article>
    </section>
  );
}
