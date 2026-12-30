import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Expand, Sparkles } from 'lucide-react';
import { GoldHeartSticker, FloralSprig } from './Ornaments';

// Artistic scrapbook slots for desktop:
// Index 0 = large central hero photo
// Index 1-2 = two medium flanking photos
// Index 3-5 = smaller Polaroid-style photos arranged harmoniously around the hero
const DESKTOP_LAYOUTS = {
  1: [
    { top: '6%', left: '31%', width: '38%', rotate: -1, z: 5, size: 'hero', deco: 'tape-gold' },
  ],
  2: [
    { top: '6%', left: '16%', width: '36%', rotate: -2.5, z: 5, size: 'hero', deco: 'tape-gold' },
    { top: '14%', left: '50%', width: '33%', rotate: 3, z: 4, size: 'medium', deco: 'clip' },
  ],
  3: [
    { top: '4%', left: '32%', width: '36%', rotate: -1, z: 6, size: 'hero', deco: 'tape-gold' },
    { top: '16%', left: '4%', width: '28%', rotate: -4.5, z: 4, size: 'medium', deco: 'tape-rose' },
    { top: '18%', left: '68%', width: '28%', rotate: 4, z: 4, size: 'medium', deco: 'clip' },
  ],
  4: [
    { top: '4%', left: '32%', width: '36%', rotate: -0.8, z: 6, size: 'hero', deco: 'tape-gold' },
    { top: '12%', left: '3%', width: '27%', rotate: -4, z: 4, size: 'medium', deco: 'clip' },
    { top: '14%', left: '70%', width: '27%', rotate: 3.5, z: 4, size: 'medium', deco: 'tape-rose' },
    { top: '54%', left: '42%', width: '23%', rotate: 2.5, z: 5, size: 'small', deco: 'tape-gold' },
  ],
  5: [
    { top: '3%', left: '33%', width: '34%', rotate: -1, z: 7, size: 'hero', deco: 'tape-gold' },
    { top: '8%', left: '3%', width: '26%', rotate: -4.5, z: 5, size: 'medium', deco: 'clip' },
    { top: '10%', left: '71%', width: '26%', rotate: 4, z: 5, size: 'medium', deco: 'tape-rose' },
    { top: '52%', left: '14%', width: '23%', rotate: 3, z: 6, size: 'small', deco: 'tape-gold' },
    { top: '52%', left: '63%', width: '23%', rotate: -3.2, z: 6, size: 'small', deco: 'clip' },
  ],
  6: [
    { top: '2%', left: '33%', width: '34%', rotate: -0.6, z: 7, size: 'hero', deco: 'tape-gold' },
    { top: '6%', left: '2%', width: '26%', rotate: -4.2, z: 5, size: 'medium', deco: 'clip' },
    { top: '8%', left: '72%', width: '26%', rotate: 3.8, z: 5, size: 'medium', deco: 'tape-rose' },
    { top: '50%', left: '9%', width: '22%', rotate: 3.2, z: 6, size: 'small', deco: 'tape-gold' },
    { top: '55%', left: '39%', width: '22%', rotate: -2.2, z: 6, size: 'small', deco: 'tape-rose' },
    { top: '49%', left: '69%', width: '22%', rotate: 2.8, z: 6, size: 'small', deco: 'clip' },
  ],
};

function getCanvasHeight(count) {
  if (count <= 2) return 480;
  if (count === 3) return 540;
  return 760;
}

export default function PhotoCollage({
  photos,
  onSelectPhoto,
  onUpdatePhotoMeta,
  onHoverSound,
}) {
  const [activeId, setActiveId] = useState(null);

  const count = Math.min(Math.max(photos.length, 0), 6);
  const desktopSlots = DESKTOP_LAYOUTS[count] || DESKTOP_LAYOUTS[6];

  const renderPolaroid = (photo, index, slot, isMobile = false) => {
    const isHero = slot?.size === 'hero' || index === 0;
    const isActive = activeId === photo.id;

    // Reveal central hero photo first, then surrounding Polaroids one by one
    const revealDelay = index === 0 ? 0.15 : 0.35 + index * 0.13;

    return (
      <motion.figure
        key={photo.id}
        initial={{ opacity: 0, y: 28, scale: 0.9, rotate: (slot?.rotate || 0) * 1.4 }}
        whileInView={{
          opacity: 1,
          y: 0,
          scale: 1,
          rotate: isMobile ? (index % 2 === 0 ? -1.4 : 1.4) : slot?.rotate || 0,
        }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{
          duration: 0.72,
          delay: isMobile ? Math.min(index * 0.08, 0.4) : revealDelay,
          ease: [0.22, 1, 0.36, 1],
        }}
        whileHover={{
          scale: 1.055,
          rotate: 0,
          zIndex: 30,
          transition: { duration: 0.28 },
        }}
        onHoverStart={() => {
          setActiveId(photo.id);
          if (onHoverSound) onHoverSound();
        }}
        onHoverEnd={() => setActiveId(null)}
        onClick={() => onSelectPhoto(index)}
        className="polaroid-frame"
        style={
          isMobile
            ? {
                margin: 0,
                width: '100%',
                zIndex: isActive ? 25 : 2,
              }
            : {
                position: 'absolute',
                top: slot.top,
                left: slot.left,
                width: slot.width,
                margin: 0,
                zIndex: isActive ? 30 : slot.z,
              }
        }
        role="button"
        tabIndex={0}
        aria-label={`View memory photo: ${photo.caption || `Memory ${index + 1}`}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectPhoto(index);
          }
        }}
      >
        {/* Decorative tape or golden clip */}
        {slot?.deco === 'tape-gold' && <span className="washi-tape" aria-hidden="true" />}
        {slot?.deco === 'tape-rose' && <span className="washi-tape washi-tape--rose" aria-hidden="true" />}
        {slot?.deco === 'clip' && <span className="gold-clip" aria-hidden="true" />}

        {/* Tiny golden heart sticker on hero & alternating frames */}
        {(isHero || index === 2 || index === 5) && (
          <GoldHeartSticker
            size={isHero ? 26 : 19}
            style={{
              position: 'absolute',
              bottom: 12,
              right: 10,
              zIndex: 5,
              transform: isHero ? 'rotate(12deg)' : 'rotate(-10deg)',
              filter: 'drop-shadow(0 2px 4px rgba(36,19,27,0.22))',
            }}
          />
        )}

        {/* Quick fullscreen button on hover */}
        <div className="polaroid-actions">
          <button
            type="button"
            className="polaroid-action-btn"
            onClick={(e) => {
              e.stopPropagation();
              onSelectPhoto(index);
            }}
            title="Open fullscreen"
            aria-label="Open photo fullscreen"
          >
            <Expand size={13} />
          </button>
        </div>

        {/* Image frame */}
        <div
          className={`polaroid-photo-wrap ${
            isHero ? 'polaroid-photo-wrap--hero' : slot?.size === 'medium' ? 'polaroid-photo-wrap--tall' : ''
          }`}
        >
          <img
            src={photo.url}
            alt={photo.caption || `Couple memory ${index + 1}`}
            loading="lazy"
            onError={(e) => {
              if (photo.fallbackUrl && e.currentTarget.src !== photo.fallbackUrl) {
                e.currentTarget.src = photo.fallbackUrl;
              }
            }}
          />
        </div>

        {/* Handwritten caption + date label */}
        <figcaption
          style={{
            position: 'absolute',
            bottom: 8,
            left: 12,
            right: isHero || index === 2 || index === 5 ? 38 : 12,
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            gap: 6,
          }}
        >
          <input
            type="text"
            value={photo.caption}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => onUpdatePhotoMeta(photo.id, { caption: e.target.value })}
            placeholder="Write a caption…"
            aria-label={`Edit caption for photo ${index + 1}`}
            style={{
              width: '100%',
              background: 'transparent',
              border: 'none',
              borderBottom: '1px solid transparent',
              fontFamily: 'var(--font-script)',
              fontSize: isHero ? '1.35rem' : '1.12rem',
              color: '#58152D',
              padding: 0,
              outline: 'none',
              cursor: 'text',
              lineHeight: 1.15,
            }}
            onFocus={(e) => {
              e.target.style.borderBottomColor = 'rgba(212, 175, 55, 0.7)';
            }}
            onBlur={(e) => {
              e.target.style.borderBottomColor = 'transparent';
            }}
          />
          {photo.date && (
            <span
              className="font-sans"
              style={{
                flexShrink: 0,
                fontSize: '0.58rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#B08D57',
                whiteSpace: 'nowrap',
              }}
            >
              {photo.date}
            </span>
          )}
        </figcaption>
      </motion.figure>
    );
  };

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      {photos.length === 0 ? (
        <div
          style={{
            maxWidth: 520,
            margin: '32px auto',
            padding: '44px 24px',
            textAlign: 'center',
            borderRadius: 18,
            background: 'rgba(255, 249, 240, 0.75)',
            border: '1px dashed rgba(212, 175, 55, 0.55)',
          }}
        >
          <Sparkles size={26} style={{ color: '#D4AF37', marginBottom: 10 }} />
          <p className="font-script" style={{ fontSize: '2rem', color: '#58152D', margin: '0 0 6px' }}>
            Our cherished moments
          </p>
        </div>
      ) : (
        <>
          {/* Desktop Artistic Scrapbook Composition */}
          <div
            className="collage-desktop"
            style={{
              position: 'relative',
              height: getCanvasHeight(count),
              maxWidth: 1080,
              margin: '26px auto 12px',
            }}
          >
            {/* Subtle background floral sprigs */}
            <FloralSprig
              style={{
                position: 'absolute',
                top: -18,
                left: '26%',
                width: 118,
                opacity: 0.7,
                transform: 'rotate(-16deg)',
                pointerEvents: 'none',
              }}
            />
            <FloralSprig
              style={{
                position: 'absolute',
                bottom: 18,
                right: '18%',
                width: 124,
                opacity: 0.65,
                transform: 'rotate(162deg)',
                pointerEvents: 'none',
              }}
            />

            {photos.map((photo, index) =>
              renderPolaroid(photo, index, desktopSlots[index] || desktopSlots[0], false)
            )}
          </div>

          {/* Mobile / Tablet Responsive Scrapbook Flow */}
          <div
            className="collage-mobile"
            style={{
              display: 'none',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '22px 14px',
              padding: '16px 4px',
              alignItems: 'start',
            }}
          >
            {photos.map((photo, index) => (
              <div
                key={photo.id}
                style={{
                  gridColumn: index === 0 ? '1 / -1' : 'auto',
                  maxWidth: index === 0 ? 360 : '100%',
                  width: '100%',
                  margin: index === 0 ? '0 auto' : 0,
                }}
              >
                {renderPolaroid(
                  photo,
                  index,
                  {
                    size: index === 0 ? 'hero' : 'small',
                    rotate: index % 2 === 0 ? -1.4 : 1.4,
                    deco: index % 3 === 0 ? 'tape-gold' : index % 3 === 1 ? 'tape-rose' : 'clip',
                  },
                  true
                )}
              </div>
            ))}
          </div>

          {/* Handwritten scrapbook note */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{
              textAlign: 'center',
              marginTop: 22,
              marginBottom: 8,
            }}
          >
            <p
              className="font-script"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                margin: 0,
                fontSize: 'clamp(1.6rem, 3vw, 2.15rem)',
                color: '#A8324A',
                transform: 'rotate(-1.2deg)',
              }}
            >
              <span>“These little moments are my biggest treasures.”</span>
            </p>
            <p
              className="font-sans"
              style={{
                margin: '6px 0 0',
                fontSize: '0.68rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'rgba(176, 141, 87, 0.85)',
              }}
            >
              Click any photo to view fullscreen
            </p>
          </motion.div>
        </>
      )}

      {/* Responsive toggle between absolute scrapbook canvas and balanced mobile grid */}
      <style>{`
        @media (max-width: 900px) {
          .collage-desktop { display: none !important; }
          .collage-mobile { display: grid !important; }
        }
      `}</style>
    </div>
  );
}
