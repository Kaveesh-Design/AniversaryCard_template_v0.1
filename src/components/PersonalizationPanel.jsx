import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, Images, Download, RotateCcw, Sparkles } from 'lucide-react';

const labelStyle = {
  display: 'block',
  marginBottom: 5,
  fontFamily: 'var(--font-sans)',
  fontSize: '0.66rem',
  fontWeight: 600,
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: '#58152D',
};

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: 10,
  border: '1px solid rgba(176, 141, 87, 0.45)',
  background: '#FFFDF9',
  color: '#24131B',
  fontFamily: 'var(--font-body)',
  fontSize: '0.92rem',
  outline: 'none',
};

export default function PersonalizationPanel({
  isOpen,
  onClose,
  cardData,
  onChangeField,
  photos,
  onUpdatePhotoMeta,
  onResetDefaults,
}) {
  const [activeTab, setActiveTab] = useState('details');

  const handleExportConfig = () => {
    const payload = {
      brand: 'K&D Moments – Eternal Love',
      exportedAt: new Date().toISOString(),
      cardData,
      photoCaptions: photos.map((p, i) => ({
        index: i + 1,
        caption: p.caption,
        date: p.date,
      })),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kd-moments-anniversary-${(cardData.recipientName || 'card').toLowerCase().replace(/\s+/g, '-')}.json`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Soft backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(36, 19, 27, 0.45)',
              backdropFilter: 'blur(3px)',
              zIndex: 95,
            }}
          />

          {/* Slide-over drawer */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Personalize your anniversary invitation"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              width: 'min(94vw, 420px)',
              zIndex: 100,
              background: '#FFF9F0',
              borderLeft: '1.5px solid rgba(212, 175, 55, 0.65)',
              boxShadow: '-16px 0 48px rgba(36, 19, 27, 0.28)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: '18px 20px',
                background: 'linear-gradient(135deg, #58152D 0%, #24131B 100%)',
                color: '#FFF9F0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid rgba(212, 175, 55, 0.5)',
              }}
            >
              <div>
                <p
                  className="font-sans"
                  style={{
                    margin: 0,
                    fontSize: '0.62rem',
                    letterSpacing: '0.24em',
                    textTransform: 'uppercase',
                    color: '#EAD7A1',
                  }}
                >
                  Live Preview Editor
                </p>
                <h2
                  className="font-display"
                  style={{ margin: '2px 0 0', fontSize: '1.25rem', fontWeight: 500 }}
                >
                  Personalize Your Card
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close personalization panel"
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  border: '1px solid rgba(212, 175, 55, 0.5)',
                  background: 'rgba(255, 249, 240, 0.08)',
                  color: '#EAD7A1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Tabs */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                borderBottom: '1px solid rgba(212, 175, 55, 0.32)',
                background: '#F5EBDD',
              }}
            >
              <button
                type="button"
                onClick={() => setActiveTab('details')}
                style={{
                  padding: '12px 10px',
                  border: 'none',
                  borderBottom: activeTab === 'details' ? '2px solid #58152D' : '2px solid transparent',
                  background: activeTab === 'details' ? '#FFF9F0' : 'transparent',
                  color: activeTab === 'details' ? '#58152D' : 'rgba(36, 19, 27, 0.65)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  cursor: 'pointer',
                }}
              >
                <Heart size={13} /> Details &amp; Letter
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('captions')}
                style={{
                  padding: '12px 10px',
                  border: 'none',
                  borderBottom: activeTab === 'captions' ? '2px solid #58152D' : '2px solid transparent',
                  background: activeTab === 'captions' ? '#FFF9F0' : 'transparent',
                  color: activeTab === 'captions' ? '#58152D' : 'rgba(36, 19, 27, 0.65)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  cursor: 'pointer',
                }}
              >
                <Images size={13} /> Photo Captions
              </button>
            </div>

            {/* Scrollable body */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '18px 20px' }}>
              {activeTab === 'details' ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <div>
                      <label htmlFor="kd-recipient" style={labelStyle}>Recipient&rsquo;s Name</label>
                      <input
                        id="kd-recipient"
                        type="text"
                        value={cardData.recipientName}
                        onChange={(e) => onChangeField('recipientName', e.target.value)}
                        style={inputStyle}
                        placeholder="My Love"
                      />
                    </div>
                    <div>
                      <label htmlFor="kd-sender" style={labelStyle}>Sender&rsquo;s Name</label>
                      <input
                        id="kd-sender"
                        type="text"
                        value={cardData.senderName}
                        onChange={(e) => onChangeField('senderName', e.target.value)}
                        style={inputStyle}
                        placeholder="Your Love"
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <div>
                      <label htmlFor="kd-year" style={labelStyle}>Anniversary Year</label>
                      <input
                        id="kd-year"
                        type="text"
                        value={cardData.anniversaryNumber}
                        onChange={(e) => onChangeField('anniversaryNumber', e.target.value)}
                        style={inputStyle}
                        placeholder="3rd"
                      />
                    </div>
                    <div>
                      <label htmlFor="kd-date" style={labelStyle}>Anniversary Date</label>
                      <input
                        id="kd-date"
                        type="text"
                        value={cardData.anniversaryDate}
                        onChange={(e) => onChangeField('anniversaryDate', e.target.value)}
                        style={inputStyle}
                        placeholder="December 30, 2026"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="kd-heading" style={labelStyle}>Main Heading</label>
                    <input
                      id="kd-heading"
                      type="text"
                      value={cardData.mainHeading}
                      onChange={(e) => onChangeField('mainHeading', e.target.value)}
                      style={inputStyle}
                      placeholder="Happy Anniversary!"
                    />
                  </div>

                  <div>
                    <label htmlFor="kd-subheading" style={labelStyle}>Subheading</label>
                    <input
                      id="kd-subheading"
                      type="text"
                      value={cardData.subHeading}
                      onChange={(e) => onChangeField('subHeading', e.target.value)}
                      style={inputStyle}
                      placeholder="To My Favourite Person"
                    />
                  </div>

                  <div>
                    <label htmlFor="kd-tagline" style={labelStyle}>Short Romantic Tagline</label>
                    <input
                      id="kd-tagline"
                      type="text"
                      value={cardData.tagline}
                      onChange={(e) => onChangeField('tagline', e.target.value)}
                      style={inputStyle}
                      placeholder="To the person who makes every ordinary moment extraordinary."
                    />
                  </div>

                  <div>
                    <label htmlFor="kd-letter" style={labelStyle}>Personal Love Letter</label>
                    <textarea
                      id="kd-letter"
                      rows={8}
                      value={cardData.loveLetter}
                      onChange={(e) => onChangeField('loveLetter', e.target.value)}
                      style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 }}
                    />
                    <p
                      className="font-sans"
                      style={{ margin: '4px 0 0', fontSize: '0.64rem', color: 'rgba(36, 19, 27, 0.55)' }}
                    >
                      Leave a blank line between paragraphs for the handwritten spacing.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="kd-signature" style={labelStyle}>Final Signature</label>
                    <input
                      id="kd-signature"
                      type="text"
                      value={cardData.closingSignature}
                      onChange={(e) => onChangeField('closingSignature', e.target.value)}
                      style={inputStyle}
                      placeholder="Forever Yours"
                    />
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {photos.map((photo, idx) => (
                    <div
                      key={photo.id}
                      style={{
                        display: 'flex',
                        gap: 10,
                        padding: 10,
                        borderRadius: 12,
                        background: 'rgba(255, 249, 240, 0.9)',
                        border: '1px solid rgba(212, 175, 55, 0.38)',
                        alignItems: 'center',
                      }}
                    >
                      <img
                        src={photo.url}
                        alt={photo.caption || `Memory ${idx + 1}`}
                        onError={(e) => {
                          if (photo.fallbackUrl && e.currentTarget.src !== photo.fallbackUrl) {
                            e.currentTarget.src = photo.fallbackUrl;
                          }
                        }}
                        style={{
                          width: 56,
                          height: 56,
                          borderRadius: 8,
                          objectFit: 'cover',
                          flexShrink: 0,
                          border: '1px solid rgba(212, 175, 55, 0.45)',
                        }}
                      />
                      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 5 }}>
                        <input
                          type="text"
                          value={photo.caption}
                          onChange={(e) => onUpdatePhotoMeta(photo.id, { caption: e.target.value })}
                          placeholder="Short romantic caption…"
                          aria-label={`Caption for photo ${idx + 1}`}
                          style={{
                            width: '100%',
                            padding: '5px 8px',
                            borderRadius: 6,
                            border: '1px solid rgba(176, 141, 87, 0.4)',
                            background: '#FFFDF9',
                            fontFamily: 'var(--font-serif)',
                            fontSize: '0.9rem',
                            color: '#24131B',
                          }}
                        />
                        <input
                          type="text"
                          value={photo.date || ''}
                          onChange={(e) => onUpdatePhotoMeta(photo.id, { date: e.target.value })}
                          placeholder="Date or label (e.g. Oct 2024)"
                          aria-label={`Date label for photo ${idx + 1}`}
                          style={{
                            width: '100%',
                            padding: '4px 8px',
                            borderRadius: 6,
                            border: '1px solid rgba(176, 141, 87, 0.3)',
                            background: '#FFFDF9',
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.7rem',
                            color: '#58152D',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Local state note */}
              <div
                style={{
                  marginTop: 20,
                  padding: '10px 12px',
                  borderRadius: 10,
                  background: 'rgba(234, 215, 161, 0.25)',
                  border: '1px solid rgba(176, 141, 87, 0.35)',
                  fontSize: '0.72rem',
                  fontFamily: 'var(--font-sans)',
                  color: '#58152D',
                  lineHeight: 1.5,
                  display: 'flex',
                  gap: 8,
                  alignItems: 'flex-start',
                }}
              >
                <Sparkles size={14} style={{ color: '#B08D57', flexShrink: 0, marginTop: 2 }} />
                <span>
                  All edits update live in your browser preview. Export the JSON anytime to save your custom message.
                </span>
              </div>
            </div>

            {/* Footer actions */}
            <div
              style={{
                padding: '14px 20px',
                borderTop: '1px solid rgba(212, 175, 55, 0.35)',
                background: '#F5EBDD',
                display: 'flex',
                gap: 8,
                justifyContent: 'space-between',
                flexWrap: 'wrap',
              }}
            >
              <button
                type="button"
                className="btn-gold-outline"
                onClick={onResetDefaults}
                style={{ padding: '8px 14px', fontSize: '0.66rem' }}
              >
                <RotateCcw size={12} /> Reset
              </button>
              <button
                type="button"
                className="btn-burgundy"
                onClick={handleExportConfig}
                style={{ padding: '8px 16px', fontSize: '0.66rem' }}
              >
                <Download size={12} /> Export Text JSON
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
