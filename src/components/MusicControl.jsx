import React, { useState } from 'react';
import { Volume2, VolumeX, Music2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MusicControl({
  isPlaying,
  volume,
  sfxEnabled,
  onToggle,
  onVolumeChange,
  onToggleSfx,
  theme = 'dark',
}) {
  const [expanded, setExpanded] = useState(false);

  const isDark = theme === 'dark';

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 20,
        right: 20,
        zIndex: 80,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: 10,
      }}
    >
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.94 }}
            transition={{ duration: 0.22 }}
            style={{
              padding: '14px 16px',
              borderRadius: 16,
              width: 230,
              background: isDark
                ? 'rgba(36, 19, 27, 0.92)'
                : 'rgba(255, 249, 240, 0.95)',
              border: '1px solid rgba(212, 175, 55, 0.5)',
              boxShadow: '0 14px 32px rgba(0, 0, 0, 0.25)',
              backdropFilter: 'blur(12px)',
              color: isDark ? '#FFF9F0' : '#24131B',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 10,
                fontSize: '0.68rem',
                fontFamily: 'var(--font-sans)',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: isDark ? '#EAD7A1' : '#58152D',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Music2 size={12} /> Romantic Piano
              </span>
              <span>{Math.round(volume * 100)}%</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <VolumeX size={14} style={{ opacity: 0.6 }} />
              <input
                type="range"
                min="0"
                max="1"
                step="0.02"
                value={volume}
                onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                aria-label="Background music volume"
                style={{
                  flex: 1,
                  accentColor: '#D4AF37',
                  cursor: 'pointer',
                  height: 4,
                }}
              />
              <Volume2 size={14} style={{ color: '#D4AF37' }} />
            </div>

            <button
              type="button"
              onClick={onToggleSfx}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '7px 10px',
                borderRadius: 10,
                border: '1px solid rgba(212, 175, 55, 0.35)',
                background: sfxEnabled
                  ? 'rgba(212, 175, 55, 0.16)'
                  : 'transparent',
                color: isDark ? '#FFF9F0' : '#24131B',
                fontSize: '0.7rem',
                fontFamily: 'var(--font-sans)',
                cursor: 'pointer',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Sparkles size={12} style={{ color: '#D4AF37' }} /> Chime Sounds
              </span>
              <span style={{ color: '#D4AF37', fontWeight: 600 }}>
                {sfxEnabled ? 'ON' : 'OFF'}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          borderRadius: 999,
          border: '1px solid rgba(212, 175, 55, 0.62)',
          background: isDark
            ? 'rgba(36, 19, 27, 0.86)'
            : 'rgba(255, 249, 240, 0.92)',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.22)',
          backdropFilter: 'blur(10px)',
          overflow: 'hidden',
        }}
      >
        <button
          type="button"
          onClick={onToggle}
          aria-label={isPlaying ? 'Pause romantic background music' : 'Play romantic background music'}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '10px 14px',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            color: isDark ? '#EAD7A1' : '#58152D',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.7rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            fontWeight: 500,
          }}
        >
          {isPlaying ? (
            <span style={{ display: 'inline-flex', alignItems: 'flex-end', gap: 2, height: 15 }}>
              <span className="eq-bar" />
              <span className="eq-bar" />
              <span className="eq-bar" />
              <span className="eq-bar" />
            </span>
          ) : (
            <Music2 size={15} style={{ color: '#D4AF37' }} />
          )}
          <span className="music-label">{isPlaying ? 'Music On' : 'Play Music'}</span>
        </button>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-label="Audio settings"
          style={{
            padding: '10px 12px',
            background: 'transparent',
            border: 'none',
            borderLeft: '1px solid rgba(212, 175, 55, 0.28)',
            cursor: 'pointer',
            color: isDark ? '#EAD7A1' : '#58152D',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {volume > 0 ? <Volume2 size={14} /> : <VolumeX size={14} />}
        </button>
      </div>
    </div>
  );
}
