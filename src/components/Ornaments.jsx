import React from 'react';

export function CornerFlourish({ position = 'tl', color = '#D4AF37' }) {
  return (
    <svg
      className={`corner-flourish corner-flourish--${position}`}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <path d="M4 44V16C4 9.373 9.373 4 16 4H44" stroke={color} strokeWidth="1.4" strokeOpacity="0.82" />
      <path d="M10 38V18C10 13.582 13.582 10 18 10H38" stroke={color} strokeWidth="0.9" strokeOpacity="0.52" />
      <path
        d="M4 4C9.5 4 13 7.5 13 13C7.5 13 4 9.5 4 4Z"
        fill={color}
        fillOpacity="0.28"
        stroke={color}
        strokeWidth="0.8"
      />
      <circle cx="16" cy="16" r="1.8" fill={color} fillOpacity="0.72" />
    </svg>
  );
}

export function OrnateDivider({ color = '#D4AF37', className = '' }) {
  return (
    <div className={`ornate-divider ${className}`} aria-hidden="true">
      <span className="ornate-divider-line" />
      <svg width="20" height="18" viewBox="0 0 24 22" fill="none">
        <path
          d="M12 20.4L10.55 19.08C5.4 14.36 2 11.28 2 7.5 2 4.42 4.42 2 7.5 2c1.74 0 3.41.81 4.5 2.09C13.09 2.81 14.76 2 16.5 2 19.58 2 22 4.42 22 7.5c0 3.78-3.4 6.86-8.55 11.58L12 20.4z"
          fill={color}
          fillOpacity="0.82"
        />
      </svg>
      <span className="ornate-divider-line" />
    </div>
  );
}

export function FloralSprig({ className = '', style = {} }) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 120 48"
      fill="none"
      aria-hidden="true"
    >
      <path d="M8 38 Q48 22 112 14" stroke="#B08D57" strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />
      <path d="M32 30 Q26 14 40 16 Q44 26 32 30 Z" fill="#F2C6CC" fillOpacity="0.65" stroke="#B08D57" strokeWidth="0.7" />
      <path d="M58 22 Q56 8 70 12 Q70 22 58 22 Z" fill="#EAD7A1" fillOpacity="0.7" stroke="#B08D57" strokeWidth="0.7" />
      <path d="M82 18 Q88 30 98 22 Q94 14 82 18 Z" fill="#F2C6CC" fillOpacity="0.55" stroke="#B08D57" strokeWidth="0.7" />
      <circle cx="46" cy="24" r="3" fill="#D4AF37" fillOpacity="0.7" />
      <circle cx="75" cy="19" r="2.2" fill="#A8324A" fillOpacity="0.55" />
      <circle cx="102" cy="16" r="2.5" fill="#D4AF37" fillOpacity="0.65" />
    </svg>
  );
}

export function GoldHeartSticker({ size = 22, className = '', style = {} }) {
  return (
    <svg
      className={className}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="kdGoldHeart" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EAD7A1" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#B08D57" />
        </linearGradient>
      </defs>
      <path
        d="M14 24.5L12.3 22.9C6.4 17.6 2.5 14.1 2.5 9.8 2.5 6.3 5.2 3.5 8.7 3.5c2 0 3.9.9 5.3 2.4 1.4-1.5 3.3-2.4 5.3-2.4 3.5 0 6.2 2.8 6.2 6.3 0 4.3-3.9 7.8-9.8 13.1L14 24.5z"
        fill="url(#kdGoldHeart)"
        stroke="#FFF9F0"
        strokeWidth="1.2"
      />
    </svg>
  );
}
