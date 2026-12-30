import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function PhotoLightbox({ photos, currentIndex, onClose, onNavigate }) {
  const touchStartX = useRef(null);
  const isOpen = currentIndex !== null && photos[currentIndex];
  const photo = isOpen ? photos[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + photos.length) % photos.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, currentIndex, photos.length, onClose, onNavigate]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 48) {
      if (diff < 0) onNavigate((currentIndex + 1) % photos.length);
      else onNavigate((currentIndex - 1 + photos.length) % photos.length);
    }
    touchStartX.current = null;
  };

  return (
    <AnimatePresence>
      {isOpen && photo && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Memory photo viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 120,
            background: 'rgba(24, 10, 17, 0.94)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px 16px',
          }}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            style={{
              position: 'absolute',
              top: 20,
              right: 20,
              width: 44,
              height: 44,
              borderRadius: '50%',
              border: '1px solid rgba(212, 175, 55, 0.65)',
              background: 'rgba(88, 21, 45, 0.6)',
              color: '#FFF9F0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 10,
            }}
          >
            <X size={20} />
          </button>

          {/* Counter */}
          <div
            className="font-sans"
            style={{
              position: 'absolute',
              top: 28,
              left: 24,
              fontSize: '0.74rem',
              letterSpacing: '0.2em',
              color: '#EAD7A1',
            }}
          >
            {currentIndex + 1} / {photos.length}
          </div>

          {/* Prev arrow */}
          {photos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate((currentIndex - 1 + photos.length) % photos.length);
              }}
              aria-label="Previous photograph"
              style={{
                position: 'absolute',
                left: 16,
                top: '50%',
                transform: 'translateY(-50%)',
                width: 46,
                height: 46,
                borderRadius: '50%',
                border: '1px solid rgba(212, 175, 55, 0.55)',
                background: 'rgba(36, 19, 27, 0.72)',
                color: '#EAD7A1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 10,
              }}
            >
              <ChevronLeft size={24} />
            </button>
          )}

          {/* Polaroid image showcase */}
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: 'min(88vw, 760px)',
              maxHeight: '84vh',
              background: '#FFF9F0',
              padding: '14px 14px 20px',
              borderRadius: 6,
              border: '1.5px solid #D4AF37',
              boxShadow: '0 26px 70px rgba(0, 0, 0, 0.65), 0 0 40px rgba(212, 175, 55, 0.16)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <img
              src={photo.url}
              alt={photo.caption || `Memory ${currentIndex + 1}`}
              onError={(e) => {
                if (photo.fallbackUrl && e.currentTarget.src !== photo.fallbackUrl) {
                  e.currentTarget.src = photo.fallbackUrl;
                }
              }}
              style={{
                maxWidth: '100%',
                maxHeight: '66vh',
                objectFit: 'contain',
                borderRadius: 3,
                display: 'block',
              }}
            />
            <div style={{ marginTop: 14, textAlign: 'center', paddingInline: 12 }}>
              <p
                className="font-script"
                style={{
                  margin: 0,
                  fontSize: 'clamp(1.6rem, 3.5vw, 2.2rem)',
                  color: '#58152D',
                  lineHeight: 1.15,
                }}
              >
                {photo.caption || 'Forever Memory'}
              </p>
              {photo.date && (
                <p
                  className="font-sans"
                  style={{
                    margin: '4px 0 0',
                    fontSize: '0.7rem',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: '#B08D57',
                  }}
                >
                  {photo.date}
                </p>
              )}
            </div>
          </motion.div>

          {/* Next arrow */}
          {photos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate((currentIndex + 1) % photos.length);
              }}
              aria-label="Next photograph"
              style={{
                position: 'absolute',
                right: 16,
                top: '50%',
                transform: 'translateY(-50%)',
                width: 46,
                height: 46,
                borderRadius: '50%',
                border: '1px solid rgba(212, 175, 55, 0.55)',
                background: 'rgba(36, 19, 27, 0.72)',
                color: '#EAD7A1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 10,
              }}
            >
              <ChevronRight size={24} />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
