/* ==========================================================
   K&D Moments – Centralized Default Configuration
   & Curated Romantic Dummy Memory Photos for the Collage
   Includes tasteful SVG artwork fallbacks for offline viewing.
   ========================================================== */

export const DEFAULT_LETTER = `Every moment with you becomes a beautiful memory.

From the little smiles to the unforgettable adventures, every chapter of our journey has given me another reason to love you.

Thank you for being my happiness, my comfort and my favourite person.

No matter how much time passes, I will always be grateful for every moment we share.

Here's to our beautiful story and all the wonderful memories still waiting for us.`;

function makeFallbackArt({ bg1, bg2, accent, title, motif }) {
  const motifSvg = {
    sunset: `
      <circle cx="240" cy="145" r="46" fill="#EAD7A1" opacity="0.88"/>
      <circle cx="240" cy="145" r="68" fill="#D4AF37" opacity="0.2"/>
      <path d="M0 198 Q120 184 240 196 T480 194 L480 340 L0 340 Z" fill="#58152D" opacity="0.45"/>
      <path d="M0 225 Q140 212 240 228 T480 220 L480 340 L0 340 Z" fill="#24131B" opacity="0.42"/>
      <ellipse cx="240" cy="212" rx="75" ry="6" fill="#EAD7A1" opacity="0.45"/>
      <path d="M236 168 C222 152 214 140 222 132 C228 126 236 132 240 138 C244 132 252 126 258 132 C266 140 258 152 244 168 Z" fill="#FFF9F0" opacity="0.72"/>
    `,
    rings: `
      <circle cx="212" cy="166" r="50" fill="none" stroke="#D4AF37" stroke-width="6" opacity="0.92"/>
      <circle cx="268" cy="166" r="50" fill="none" stroke="#EAD7A1" stroke-width="5" opacity="0.88"/>
      <polygon points="268,100 280,114 268,124 256,114" fill="#FFF9F0" opacity="0.92"/>
      <circle cx="240" cy="166" r="95" fill="none" stroke="#D4AF37" stroke-width="1" stroke-dasharray="3 6" opacity="0.45"/>
    `,
    bouquet: `
      <path d="M240 265 L205 170 M240 265 L240 148 M240 265 L275 170" stroke="#B08D57" stroke-width="2.5" opacity="0.75"/>
      <circle cx="206" cy="156" r="24" fill="#A8324A" opacity="0.85"/>
      <circle cx="206" cy="156" r="14" fill="#F2C6CC" opacity="0.55"/>
      <circle cx="240" cy="134" r="28" fill="#D4AF37" opacity="0.65"/>
      <circle cx="240" cy="134" r="16" fill="#FFF9F0" opacity="0.78"/>
      <circle cx="274" cy="156" r="24" fill="#58152D" opacity="0.82"/>
      <circle cx="274" cy="156" r="13" fill="#F2C6CC" opacity="0.6"/>
      <path d="M210 228 Q240 250 270 228" fill="none" stroke="#D4AF37" stroke-width="3" opacity="0.85"/>
    `,
    stars: `
      <circle cx="110" cy="90" r="2" fill="#FFF9F0" opacity="0.85"/>
      <circle cx="170" cy="62" r="2.6" fill="#EAD7A1" opacity="0.9"/>
      <circle cx="320" cy="84" r="2.2" fill="#FFF9F0" opacity="0.8"/>
      <circle cx="380" cy="126" r="2" fill="#EAD7A1" opacity="0.75"/>
      <circle cx="145" cy="148" r="1.8" fill="#FFF9F0" opacity="0.7"/>
      <circle cx="290" cy="140" r="1.6" fill="#EAD7A1" opacity="0.65"/>
      <path d="M240 90 A48 48 0 1 0 282 158 A38 38 0 1 1 240 90 Z" fill="#EAD7A1" opacity="0.92"/>
      <path d="M0 245 Q130 205 240 232 T480 224 L480 340 L0 340 Z" fill="#24131B" opacity="0.58"/>
    `,
    candle: `
      <rect x="224" y="156" width="32" height="92" rx="4" fill="#FFF9F0" opacity="0.9"/>
      <rect x="224" y="156" width="32" height="92" rx="4" fill="none" stroke="#D4AF37" stroke-width="1.2" opacity="0.5"/>
      <ellipse cx="240" cy="148" rx="18" ry="26" fill="#D4AF37" opacity="0.22"/>
      <path d="M240 116 Q254 138 240 152 Q226 138 240 116 Z" fill="#EAD7A1"/>
      <path d="M240 128 Q248 140 240 148 Q232 140 240 128 Z" fill="#FFF9F0"/>
      <ellipse cx="240" cy="248" rx="58" ry="9" fill="#B08D57" opacity="0.55"/>
    `,
    letter: `
      <rect x="135" y="112" width="210" height="136" rx="6" fill="#FFF9F0" stroke="#D4AF37" stroke-width="2" opacity="0.95"/>
      <path d="M135 112 L240 186 L345 112" fill="none" stroke="#B08D57" stroke-width="2" opacity="0.65"/>
      <circle cx="240" cy="186" r="20" fill="#A8324A"/>
      <circle cx="240" cy="186" r="15" fill="none" stroke="#EAD7A1" stroke-width="1.2" opacity="0.8"/>
      <path d="M240 194 C232 186 229 181 234 178 C237 176 239 179 240 181 C241 179 243 176 246 178 C251 181 248 186 240 194 Z" fill="#EAD7A1"/>
    `,
  }[motif] || '';

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
      </defs>
      <rect width="480" height="360" fill="url(#g)"/>
      <rect x="16" y="16" width="448" height="328" fill="none" stroke="${accent}" stroke-width="1" opacity="0.38"/>
      ${motifSvg}
      <text x="240" y="308" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="19" fill="${accent}" opacity="0.9">${title}</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;
}

export const SAMPLE_PHOTOS = [
  {
    id: 'memory-1',
    url: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1000&q=85',
    fallbackUrl: makeFallbackArt({
      bg1: '#58152D',
      bg2: '#24131B',
      accent: '#EAD7A1',
      title: 'Our First Meeting',
      motif: 'sunset',
    }),
    caption: 'Our First Meeting',
    date: 'Chapter I',
  },
  {
    id: 'memory-2',
    url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=85',
    fallbackUrl: makeFallbackArt({
      bg1: '#6E223B',
      bg2: '#3A1424',
      accent: '#D4AF37',
      title: 'That Beautiful Day',
      motif: 'rings',
    }),
    caption: 'That Beautiful Day',
    date: 'Golden Hour',
  },
  {
    id: 'memory-3',
    url: 'https://images.unsplash.com/photo-1529634597503-139d3726fed5?auto=format&fit=crop&w=1000&q=85',
    fallbackUrl: makeFallbackArt({
      bg1: '#481728',
      bg2: '#24131B',
      accent: '#F2C6CC',
      title: 'My Favourite Smile',
      motif: 'bouquet',
    }),
    caption: 'My Favourite Smile',
    date: 'Forever',
  },
  {
    id: 'memory-4',
    url: 'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?auto=format&fit=crop&w=1000&q=85',
    fallbackUrl: makeFallbackArt({
      bg1: '#24131B',
      bg2: '#58152D',
      accent: '#EAD7A1',
      title: 'Forever Memories',
      motif: 'stars',
    }),
    caption: 'Forever Memories',
    date: 'Our Night',
  },
  {
    id: 'memory-5',
    url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85',
    fallbackUrl: makeFallbackArt({
      bg1: '#622337',
      bg2: '#2D141F',
      accent: '#EAD7A1',
      title: 'Just Us Two',
      motif: 'candle',
    }),
    caption: 'Just Us Two',
    date: 'Cozy Evening',
  },
  {
    id: 'memory-6',
    url: 'https://images.unsplash.com/photo-1501901609772-df0848060b33?auto=format&fit=crop&w=1000&q=85',
    fallbackUrl: makeFallbackArt({
      bg1: '#4A182B',
      bg2: '#24131B',
      accent: '#D4AF37',
      title: 'Always Choosing You',
      motif: 'letter',
    }),
    caption: 'Always Choosing You',
    date: 'Still Counting',
  },
];

export const DEFAULT_CARD_DATA = {
  senderName: 'Your Love',
  recipientName: 'My Love',
  anniversaryNumber: '3rd',
  anniversaryDate: 'December 30, 2026',
  mainHeading: 'Happy Anniversary!',
  subHeading: 'To My Favourite Person',
  tagline: 'To the person who makes every ordinary moment extraordinary.',
  loveLetter: DEFAULT_LETTER,
  closingSignature: 'Forever Yours',
};

export function ordinalSuffix(val) {
  const cleaned = String(val || '').trim();
  if (!cleaned) return '';
  if (/[a-zA-Z]/.test(cleaned)) return cleaned;
  const n = parseInt(cleaned, 10);
  if (Number.isNaN(n)) return cleaned;
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1: return `${n}st`;
    case 2: return `${n}nd`;
    case 3: return `${n}rd`;
    default: return `${n}th`;
  }
}
