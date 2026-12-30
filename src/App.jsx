import React, { useState, useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import FrontPage from './components/FrontPage';
import InsideCard from './components/InsideCard';
import MusicControl from './components/MusicControl';
import { DEFAULT_CARD_DATA, SAMPLE_PHOTOS } from './config/defaultCard';
import { musicEngine } from './utils/musicEngine';
import luxuryBg from './assets/backgrounds/luxury-bg.jpg';

export default function App() {
  const [view, setView] = useState('front'); // 'front' | 'inside'
  const [cardData] = useState(DEFAULT_CARD_DATA);
  const [photos] = useState(SAMPLE_PHOTOS);

  // Audio state
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const [sfxEnabled, setSfxEnabled] = useState(true);

  useEffect(() => {
    return () => {
      musicEngine.pause();
    };
  }, []);

  const handleStartOpen = useCallback(async () => {
    musicEngine.playBoxOpenSound();
    const started = await musicEngine.start();
    if (started) setIsMusicPlaying(true);
  }, []);

  const handleOpenComplete = useCallback(() => {
    setView('inside');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleReplayOpening = useCallback(() => {
    setView('front');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleToggleMusic = useCallback(async () => {
    const playing = await musicEngine.toggle();
    setIsMusicPlaying(playing);
  }, []);

  const handleVolumeChange = useCallback((val) => {
    setVolume(val);
    musicEngine.setVolume(val);
  }, []);

  const handleToggleSfx = useCallback(() => {
    setSfxEnabled((prev) => {
      const next = !prev;
      musicEngine.setSfxEnabled(next);
      return next;
    });
  }, []);

  const handleHoverSound = useCallback(() => {
    if (isMusicPlaying) {
      musicEngine.playSparkleSound();
    }
  }, [isMusicPlaying]);

  return (
    <div style={{ minHeight: '100vh', width: '100%', position: 'relative' }}>
      <AnimatePresence mode="wait">
        {view === 'front' ? (
          <motion.div
            key="front-view"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
          >
            <FrontPage
              cardData={cardData}
              backgroundImage={luxuryBg}
              onStartOpen={handleStartOpen}
              onOpenComplete={handleOpenComplete}
            />
          </motion.div>
        ) : (
          <motion.div
            key="inside-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
          >
            <InsideCard
              cardData={cardData}
              photos={photos}
              backgroundImage={luxuryBg}
              onReplayOpening={handleReplayOpening}
              onHoverSound={handleHoverSound}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Persistent Floating Music Control */}
      <MusicControl
        isPlaying={isMusicPlaying}
        volume={volume}
        sfxEnabled={sfxEnabled}
        onToggle={handleToggleMusic}
        onVolumeChange={handleVolumeChange}
        onToggleSfx={handleToggleSfx}
        theme={view === 'front' ? 'dark' : 'light'}
      />
    </div>
  );
}
