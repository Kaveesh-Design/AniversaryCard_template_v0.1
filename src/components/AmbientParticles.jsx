import React, { useMemo } from 'react';

function seededRandom(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export default function AmbientParticles({
  theme = 'dark',
  intensity = 'normal',
  showHearts = false,
  className = '',
}) {
  const isCompact = typeof window !== 'undefined' && window.innerWidth < 640;

  const petals = useMemo(() => {
    const baseCount = theme === 'dark' ? (isCompact ? 10 : 18) : (isCompact ? 6 : 11);
    const count = intensity === 'burst' ? baseCount + 10 : baseCount;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${seededRandom(i + 1) * 100}%`,
      width: `${10 + seededRandom(i + 11) * 12}px`,
      height: `${13 + seededRandom(i + 21) * 14}px`,
      delay: `${seededRandom(i + 31) * -18}s`,
      duration: `${(intensity === 'burst' ? 6 : 11) + seededRandom(i + 41) * 10}s`,
      drift: `${(seededRandom(i + 51) - 0.5) * 140}px`,
      opacity: theme === 'dark' ? 0.55 + seededRandom(i + 61) * 0.3 : 0.32 + seededRandom(i + 61) * 0.28,
    }));
  }, [theme, intensity, isCompact]);

  const sparkles = useMemo(() => {
    const baseCount = theme === 'dark' ? (isCompact ? 16 : 28) : (isCompact ? 8 : 16);
    const count = intensity === 'burst' ? baseCount + 16 : baseCount;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${seededRandom(i + 101) * 100}%`,
      top: `${seededRandom(i + 121) * 100}%`,
      size: `${2.5 + seededRandom(i + 141) * 4.5}px`,
      delay: `${seededRandom(i + 161) * 5}s`,
      duration: `${2.8 + seededRandom(i + 181) * 4.2}s`,
    }));
  }, [theme, intensity, isCompact]);

  const hearts = useMemo(() => {
    if (!showHearts) return [];
    const count = isCompact ? 5 : 8;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${8 + seededRandom(i + 201) * 84}%`,
      top: `${10 + seededRandom(i + 221) * 78}%`,
      size: `${18 + seededRandom(i + 241) * 26}px`,
      delay: `${seededRandom(i + 261) * 4}s`,
      duration: `${4.5 + seededRandom(i + 281) * 4.5}s`,
    }));
  }, [showHearts, isCompact]);

  return (
    <div className={`ambient-layer ${className}`} aria-hidden="true">
      {petals.map((p) => (
        <span
          key={`petal-${p.id}`}
          className={`petal ${theme === 'dark' ? 'petal--dark' : 'petal--light'}`}
          style={{
            left: p.left,
            width: p.width,
            height: p.height,
            animationDelay: p.delay,
            animationDuration: p.duration,
            '--petal-drift': p.drift,
            '--petal-opacity': p.opacity,
          }}
        />
      ))}

      {sparkles.map((s) => (
        <span
          key={`sparkle-${s.id}`}
          className="sparkle-dot"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            animationDelay: s.delay,
            animationDuration: s.duration,
          }}
        />
      ))}

      {hearts.map((h) => (
        <svg
          key={`heart-${h.id}`}
          className="bg-heart"
          viewBox="0 0 24 24"
          fill="currentColor"
          style={{
            left: h.left,
            top: h.top,
            width: h.size,
            height: h.size,
            animationDelay: h.delay,
            animationDuration: h.duration,
          }}
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ))}
    </div>
  );
}
