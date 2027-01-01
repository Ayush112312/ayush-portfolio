import type { JSX } from 'react';
import type { ShowcaseItem } from '../data/content';

const artProps = {
  className: 'block h-auto w-full',
  'aria-hidden': true,
  focusable: 'false' as const,
  role: 'presentation' as const,
};

/* 01 — Midnight Cut (Video Edit) */
function MidnightCut() {
  return (
    <svg viewBox="0 0 800 520" {...artProps}>
      <defs>
        <linearGradient id="mc-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a1226" />
          <stop offset="55%" stopColor="#101c36" />
          <stop offset="100%" stopColor="#070a13" />
        </linearGradient>
        <radialGradient id="mc-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7ea3ff" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#7ea3ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="mc-moon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f0f4ff" />
          <stop offset="100%" stopColor="#9fb8ef" />
        </linearGradient>
        <linearGradient id="mc-trail" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#5b8cff" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#7ea3ff" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="mc-road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b101c" />
          <stop offset="100%" stopColor="#05070c" />
        </linearGradient>
        <linearGradient id="mc-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#04060b" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#04060b" stopOpacity="0" />
        </linearGradient>
        <filter id="mc-blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      <rect width="800" height="520" fill="url(#mc-sky)" />
      {[
        [80, 70, 1.2, 0.6], [170, 104, 0.9, 0.4], [262, 58, 1.4, 0.6], [340, 120, 1, 0.4],
        [430, 76, 1.2, 0.5], [520, 50, 0.9, 0.35], [700, 80, 1.3, 0.5], [744, 140, 1, 0.4],
        [130, 160, 1, 0.35], [470, 168, 1.1, 0.4],
      ].map(([x, y, r, o], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#dfe8ff" opacity={o} />
      ))}

      <circle cx="596" cy="154" r="150" fill="url(#mc-glow)" />
      <circle cx="596" cy="154" r="62" fill="url(#mc-moon)" />
      <circle cx="574" cy="138" r="9" fill="rgba(9,16,34,0.13)" />
      <circle cx="612" cy="172" r="5" fill="rgba(9,16,34,0.11)" />

      {/* Ridges */}
      <path d="M0 300L84 244L158 282L236 226L318 286L394 250L474 300L560 262L640 302L720 272L800 300V420H0Z" fill="#0c1425" />
      <path d="M0 330L96 292L180 318L280 280L366 322L470 300L566 332L660 308L800 334V430H0Z" fill="#070c17" />

      {/* Road */}
      <polygon points="402,318 432,318 720,520 64,520" fill="url(#mc-road)" />
      <line x1="402" y1="318" x2="64" y2="520" stroke="rgba(190,210,255,0.34)" strokeWidth="1.5" />
      <line x1="432" y1="318" x2="720" y2="520" stroke="rgba(190,210,255,0.34)" strokeWidth="1.5" />

      {/* Lane markings with perspective */}
      {[0, 1, 2, 3, 4].map((i) => {
        const t = i / 5;
        const y = 340 + t * t * 150 + t * 30;
        const half = 1.2 + t * 5;
        const len = 6 + t * 22;
        return (
          <polygon
            key={i}
            points={`${416 - half},${y} ${416 + half},${y} ${416 + half * 1.2},${y + len} ${416 - half * 1.2},${y + len}`}
            fill="rgba(244,243,239,0.6)"
          />
        );
      })}

      {/* Light trails */}
      <path d="M58 506C214 462 318 376 398 322" fill="none" stroke="#5b8cff" strokeWidth="10" strokeLinecap="round" opacity="0.55" filter="url(#mc-blur)" />
      <path d="M58 506C214 462 318 376 398 322" fill="none" stroke="url(#mc-trail)" strokeWidth="3" strokeLinecap="round" />
      <path d="M112 518C244 470 334 386 404 326" fill="none" stroke="rgba(244,243,239,0.45)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M748 512C600 468 506 380 432 322" fill="none" stroke="#7ea3ff" strokeWidth="9" strokeLinecap="round" opacity="0.4" filter="url(#mc-blur)" />
      <path d="M748 512C600 468 506 380 432 322" fill="none" stroke="#9cb7ff" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />

      {/* Title */}
      <text x="48" y="454" className="font-serif" fontStyle="italic" fontSize="58" fill="#f4f3ef" letterSpacing="-1">
        Midnight Cut
      </text>
      <circle cx="712" cy="438" r="24" fill="rgba(7,9,15,0.45)" stroke="rgba(255,255,255,0.35)" />
      <path d="M707 429l14 9-14 9Z" fill="#f4f3ef" />

      {/* Letterbox */}
      <rect width="800" height="32" fill="#04060a" />
      <rect y="488" width="800" height="32" fill="#04060a" />
      <text x="34" y="20" className="font-mono" fontSize="8.5" letterSpacing="2" fill="#9fb8ef">
        NIGHT SEQUENCE
      </text>
      <text x="766" y="20" textAnchor="end" className="font-mono" fontSize="8.5" letterSpacing="1.6" fill="#7e8ba5">
        SCENE 01 / 02:14
      </text>
      <text x="34" y="508" className="font-mono" fontSize="8.5" letterSpacing="1.8" fill="#7e8ba5">
        A GANGSTA EDITZ CUT
      </text>
      <text x="766" y="508" textAnchor="end" className="font-mono" fontSize="8.5" letterSpacing="1.6" fill="#9fb8ef">
        00:00:48
      </text>
      <rect y="32" width="800" height="26" fill="url(#mc-fade)" />
    </svg>
  );
}

/* 02 — Streets in Motion (Video Edit) */
function StreetsInMotion() {
  return (
    <svg viewBox="0 0 620 760" {...artProps}>
      <defs>
        <linearGradient id="sm-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#11131a" />
          <stop offset="60%" stopColor="#0a0b10" />
          <stop offset="100%" stopColor="#06070a" />
        </linearGradient>
        <linearGradient id="sm-dusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1d3263" />
          <stop offset="55%" stopColor="#3f5ca6" />
          <stop offset="100%" stopColor="#0a0f1f" />
        </linearGradient>
        <linearGradient id="sm-streak" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#dfe8ff" stopOpacity="0" />
          <stop offset="60%" stopColor="#dfe8ff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#5b8cff" stopOpacity="0.9" />
        </linearGradient>
        <clipPath id="sm-clip">
          <rect x="28" y="382" width="564" height="300" rx="18" />
        </clipPath>
      </defs>

      <rect width="620" height="760" fill="url(#sm-bg)" />
      <polygon points="444,0 620,0 620,176" fill="#2548b4" />
      <polygon points="500,0 620,0 620,120" fill="#3f6bf0" opacity="0.55" />

      <text x="36" y="26" className="font-mono" fontSize="9.5" fontWeight="500" letterSpacing="2.2" fill="#93b2ff">
        STREET REEL — 02
      </text>
      <text x="584" y="26" textAnchor="end" className="font-mono" fontSize="9.5" letterSpacing="2" fill="#e7eeff">
        CUT TO THE BEAT
      </text>

      <text x="30" y="176" className="font-sans" fontSize="122" fontWeight="800" letterSpacing="-6" fill="#f4f3ef">
        STREETS
      </text>
      <text x="34" y="262" className="font-serif" fontStyle="italic" fontSize="98" fill="#93b2ff">
        in
      </text>
      <text
        x="126"
        y="262"
        className="font-sans"
        fontSize="98"
        fontWeight="800"
        letterSpacing="-5"
        fill="none"
        stroke="#f4f3ef"
        strokeWidth="1.6"
      >
        MOTION
      </text>

      {/* Scene panel */}
      <g clipPath="url(#sm-clip)">
        <rect x="28" y="382" width="564" height="300" fill="url(#sm-dusk)" />
        <circle cx="448" cy="458" r="46" fill="#e7eeff" opacity="0.92" />
        <circle cx="448" cy="458" r="86" fill="none" stroke="rgba(223,232,255,0.16)" />
        {/* Buildings */}
        <rect x="28" y="430" width="82" height="210" fill="#0a0f1d" />
        <rect x="118" y="470" width="62" height="170" fill="#0c1324" />
        <rect x="490" y="452" width="62" height="190" fill="#0a0f1d" />
        <rect x="552" y="420" width="62" height="230" fill="#080c17" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={40 + (i % 2) * 28} y={452 + i * 34} width="14" height="12" fill="rgba(147,178,255,0.35)" />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={506 + (i % 2) * 24} y={482 + i * 34} width="12" height="10" fill="rgba(223,232,255,0.24)" />
        ))}
        <rect x="140" y="490" width="10" height="10" fill="rgba(147,178,255,0.3)" />
        <rect x="148" y="534" width="10" height="10" fill="rgba(147,178,255,0.2)" />

        {/* Road */}
        <polygon points="28,682 592,682 592,692 28,692" fill="#05070d" />
        <polygon points="310,560 336,560 540,692 70,692" fill="#0b1120" />
        <line x1="310" y1="560" x2="70" y2="692" stroke="rgba(223,232,255,0.3)" strokeWidth="1.4" />
        <line x1="336" y1="560" x2="540" y2="692" stroke="rgba(223,232,255,0.3)" strokeWidth="1.4" />

        {/* Zebra crossing */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const t = i / 5;
          const x = 150 + t * 190;
          const w = 14 + t * 26;
          const yTop = 600 + t * 34;
          const yBot = 618 + t * 36;
          return (
            <polygon
              key={i}
              points={`${x},${yTop} ${x + w * 0.7},${yTop} ${x + w},${yBot} ${x - w * 0.18},${yBot}`}
              fill="rgba(244,243,239,0.72)"
            />
          );
        })}

        {/* Lone figure */}
        <g fill="#04060b">
          <circle cx="404" cy="580" r="10" />
          <path d="M393 594c0-7 5-11 11-11s11 4 11 11l-3 32h-16Z" />
          <path d="M396 624l-5 44h7l7-36 8 36h7l-9-44Z" />
        </g>

        {/* Camera streak */}
        <path d="M28 604C170 560 260 590 360 566C450 544 520 520 592 504" fill="none" stroke="url(#sm-streak)" strokeWidth="3.5" />
        <path d="M28 628C160 590 250 610 350 590" fill="none" stroke="rgba(223,232,255,0.25)" strokeWidth="1.2" />

        {/* Timestamp */}
        <rect x="46" y="400" width="116" height="28" rx="14" fill="rgba(5,7,12,0.6)" stroke="rgba(255,255,255,0.16)" />
        <circle cx="62" cy="414" r="3" fill="#5b8cff" />
        <text x="72" y="418" className="font-mono" fontSize="8.5" letterSpacing="1.4" fill="#e7eeff">
          SHOT 04 · 00:18
        </text>
      </g>
      <rect x="28" y="382" width="564" height="300" rx="18" fill="none" stroke="rgba(255,255,255,0.14)" />

      <text x="36" y="722" className="font-mono" fontSize="9" letterSpacing="1.8" fill="#8b8d9a">
        PACE / RHYTHM / ATMOSPHERE
      </text>
      <text x="584" y="722" textAnchor="end" className="font-mono" fontSize="9" letterSpacing="1.8" fill="#93b2ff">
        00:32
      </text>
    </svg>
  );
}

/* 03 — Kinetic Type (Motion Graphics) */
function KineticType() {
  return (
    <svg viewBox="0 0 640 640" {...artProps}>
      <defs>
        <linearGradient id="kt-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f2f3f5" />
          <stop offset="100%" stopColor="#dfe2e8" />
        </linearGradient>
        <clipPath id="kt-clip">
          <rect width="640" height="640" />
        </clipPath>
      </defs>
      <rect width="640" height="640" fill="url(#kt-bg)" />
      <g clipPath="url(#kt-clip)">
        {/* Motion echoes */}
        <text x="22" y="245" className="font-sans" fontSize="186" fontWeight="800" letterSpacing="-10" fill="rgba(91,140,255,0.16)">
          MOVE
        </text>
        <text x="58" y="228" className="font-sans" fontSize="186" fontWeight="800" letterSpacing="-10" fill="rgba(12,13,18,0.07)">
          MOVE
        </text>
        <text x="28" y="246" className="font-sans" fontSize="186" fontWeight="800" letterSpacing="-10" fill="#0c0d12">
          MOVE
        </text>

        <text x="38" y="360" className="font-serif" fontStyle="italic" fontSize="94" fill="#2547b8">
          with
        </text>
        <text
          x="220"
          y="356"
          className="font-sans"
          fontSize="86"
          fontWeight="600"
          letterSpacing="-4"
          fill="#0c0d12"
        >
          feeling.
        </text>

        {/* Orb with arrow */}
        <circle cx="512" cy="304" r="66" fill="#5b8cff" />
        <circle cx="512" cy="304" r="82" fill="none" stroke="rgba(12,13,18,0.25)" strokeDasharray="2 8" />
        <path d="M486 304h52m-20-20 20 20-20 20" fill="none" stroke="#f4f6fb" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

        {/* Speed lines */}
        <g stroke="rgba(12,13,18,0.28)" strokeWidth="1">
          <line x1="38" y1="396" x2="154" y2="396" />
          <line x1="38" y1="406" x2="112" y2="406" />
          <line x1="508" y1="396" x2="602" y2="396" />
        </g>

        <text x="38" y="452" className="font-mono" fontSize="9" letterSpacing="2" fill="rgba(12,13,18,0.62)">
          WEIGHT / PACE / NEGATIVE SPACE
        </text>

        {/* Footer bar */}
        <rect x="0" y="528" width="640" height="112" fill="#0c0d12" />
        <text x="38" y="574" className="font-mono" fontSize="10" fontWeight="500" letterSpacing="2.2" fill="#93b2ff">
          KINETIC TYPE — STUDY 01
        </text>
        <text x="38" y="604" className="font-mono" fontSize="9.5" letterSpacing="1.6" fill="#8b8d9a">
          FRAME 024 / LOOPING MOTION
        </text>
        <rect x="564" y="558" width="38" height="38" fill="#5b8cff" />
        <path d="M574 586l18-18m-12 0h12v12" fill="none" stroke="#0c0d12" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

      </g>
    </svg>
  );
}

/* 04 — Orbit Ident (Motion Graphics) */
function OrbitIdent() {
  return (
    <svg viewBox="0 0 600 760" {...artProps}>
      <defs>
        <linearGradient id="oi-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0c101b" />
          <stop offset="60%" stopColor="#080a11" />
          <stop offset="100%" stopColor="#05060a" />
        </linearGradient>
        <radialGradient id="oi-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#5b8cff" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#5b8cff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="oi-disc" cx="32%" cy="28%" r="85%">
          <stop offset="0%" stopColor="#e4ecff" />
          <stop offset="22%" stopColor="#8aaeff" />
          <stop offset="56%" stopColor="#3c69f0" />
          <stop offset="100%" stopColor="#0f1c4d" />
        </radialGradient>
        <path id="oi-circle" d="M 300,320 m -166,0 a 166,166 0 1,1 332,0 a 166,166 0 1,1 -332,0" />
      </defs>

      <rect width="600" height="760" fill="url(#oi-bg)" />
      <circle cx="300" cy="320" r="300" fill="url(#oi-glow)" />
      <rect x="0" y="0" width="600" height="760" fill="none" />

      <text x="40" y="54" className="font-mono" fontSize="10" fontWeight="600" letterSpacing="2.4" fill="#f4f3ef">
        ORBIT®
      </text>

      {/* Rings */}
      <circle cx="300" cy="320" r="210" fill="none" stroke="rgba(255,255,255,0.1)" />
      <circle cx="300" cy="320" r="210" fill="none" stroke="rgba(91,140,255,0.55)" strokeDasharray="2 18" strokeLinecap="round" />
      <circle cx="300" cy="320" r="120" fill="none" stroke="rgba(255,255,255,0.08)" />
      <circle cx="300" cy="320" r="120" fill="none" stroke="rgba(255,255,255,0.25)" strokeDasharray="70 300" strokeLinecap="round" transform="rotate(-40 300 320)" />

      {/* Orbiting text */}
      <g className="animate-spin-slow" style={{ transformOrigin: '300px 320px', animationDuration: '40s' }}>
        <text className="font-mono" fontSize="10.5" letterSpacing="3.6" fill="#b8b9c4">
          <textPath href="#oi-circle" startOffset="0">
            ORBIT — MOTION IDENTITY — ORBIT — MOTION IDENTITY —
          </textPath>
        </text>
      </g>

      {/* Mark */}
      <circle cx="300" cy="320" r="82" fill="url(#oi-disc)" />
      <circle cx="326" cy="302" r="64" fill="#080b15" />
      <circle cx="300" cy="320" r="82" fill="none" stroke="rgba(223,232,255,0.35)" />
      <circle cx="300" cy="110" r="5" fill="#5b8cff" />
      <circle cx="300" cy="530" r="3.5" fill="#f4f3ef" />
      <circle cx="510" cy="320" r="3" fill="#f4f3ef" opacity="0.7" />
      <circle cx="90" cy="320" r="4" fill="#5b8cff" opacity="0.8" />

      {/* Footer title */}
      <line x1="40" y1="586" x2="560" y2="586" stroke="rgba(255,255,255,0.11)" />
      <text x="38" y="698" className="font-serif" fontStyle="italic" fontSize="116" fill="#f4f3ef" letterSpacing="-2">
        Orbit
      </text>
      <text x="560" y="622" textAnchor="end" className="font-mono" fontSize="9" letterSpacing="2" fill="#93b2ff">
        ALWAYS IN MOTION
      </text>
      <text x="560" y="642" textAnchor="end" className="font-mono" fontSize="8.5" letterSpacing="1.6" fill="#74747f">
        IDENT / TITLES / TRANSITIONS
      </text>
      <circle cx="522" cy="690" r="5" fill="#5b8cff" />
    </svg>
  );
}

/* 05 — The Setup (Thumbnail) */
function TheSetup() {
  return (
    <svg viewBox="0 0 800 450" {...artProps}>
      <defs>
        <linearGradient id="ts-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f121a" />
          <stop offset="60%" stopColor="#090b11" />
          <stop offset="100%" stopColor="#06070b" />
        </linearGradient>
        <radialGradient id="ts-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#5b8cff" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#5b8cff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ts-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1c3268" />
          <stop offset="60%" stopColor="#12224a" />
          <stop offset="100%" stopColor="#0a1226" />
        </linearGradient>
        <pattern id="ts-grid" width="34" height="34" patternUnits="userSpaceOnUse">
          <path d="M34 0H0V34" fill="none" stroke="rgba(255,255,255,0.045)" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="800" height="450" fill="url(#ts-bg)" />
      <rect width="800" height="450" fill="url(#ts-grid)" />
      <circle cx="580" cy="230" r="270" fill="url(#ts-glow)" />
      <rect x="0" y="0" width="10" height="450" fill="#5b8cff" />

      {/* Label */}
      <rect x="42" y="30" width="98" height="28" rx="14" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.16)" />
      <text x="91" y="48" textAnchor="middle" className="font-mono" fontSize="9.5" fontWeight="600" letterSpacing="1.6" fill="#e7eeff">
        EPISODE 07
      </text>

      {/* Headline */}
      <text x="40" y="152" className="font-sans" fontSize="98" fontWeight="800" letterSpacing="-5" fill="#f4f3ef">
        THE
      </text>
      <rect x="40" y="178" width="322" height="94" rx="8" fill="#5b8cff" />
      <text x="52" y="250" className="font-sans" fontSize="98" fontWeight="800" letterSpacing="-5" fill="#060912">
        SETUP
      </text>
      <text x="42" y="346" className="font-serif" fontStyle="italic" fontSize="78" fill="#f4f3ef">
        tour.
      </text>
      <text x="298" y="338" className="font-mono" fontSize="9" letterSpacing="1.8" fill="#98a0b4">
        EVERYTHING ON MY DESK
      </text>

      {/* Desk illustration */}
      <g>
        <circle cx="592" cy="188" r="118" fill="rgba(91,140,255,0.13)" />
        {/* Monitor */}
        <rect x="452" y="108" width="286" height="178" rx="14" fill="#141720" stroke="#343a4d" strokeWidth="2" />
        <rect x="464" y="120" width="262" height="154" rx="7" fill="url(#ts-screen)" />
        <rect x="478" y="136" width="78" height="8" rx="4" fill="rgba(244,243,239,0.75)" />
        <rect x="478" y="154" width="122" height="5" rx="2.5" fill="rgba(244,243,239,0.28)" />
        <rect x="478" y="168" width="96" height="5" rx="2.5" fill="rgba(244,243,239,0.18)" />
        <rect x="478" y="196" width="102" height="62" rx="8" fill="rgba(91,140,255,0.36)" stroke="rgba(147,178,255,0.5)" />
        <rect x="590" y="196" width="122" height="28" rx="6" fill="rgba(255,255,255,0.08)" />
        <rect x="590" y="232" width="84" height="28" rx="6" fill="rgba(255,255,255,0.05)" />
        <circle cx="606" cy="158" r="8" fill="#5b8cff" />
        <rect x="622" y="152" width="68" height="5" rx="2.5" fill="rgba(244,243,239,0.4)" />
        <rect x="622" y="162" width="42" height="5" rx="2.5" fill="rgba(244,243,239,0.2)" />
        <rect x="580" y="286" width="30" height="40" fill="#1a1e2a" />
        <rect x="538" y="324" width="116" height="10" rx="5" fill="#222838" />
        {/* Keyboard */}
        <rect x="470" y="354" width="184" height="24" rx="7" fill="#1a1f2c" stroke="rgba(255,255,255,0.14)" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <rect key={i} x={480 + i * 21} y="360" width="15" height="5" rx="1.5" fill="rgba(255,255,255,0.18)" />
        ))}
        <rect x="486" y="368" width="86" height="5" rx="2.5" fill="rgba(255,255,255,0.11)" />
        {/* Mouse */}
        <rect x="678" y="354" width="28" height="36" rx="14" fill="#1a1f2c" stroke="rgba(255,255,255,0.16)" />
        <line x1="692" y1="360" x2="692" y2="370" stroke="rgba(255,255,255,0.28)" />
        {/* Plant */}
        <path d="M730 356c-2-24 8-44 28-56-4 22-10 38-28 56Z" fill="#3c6bf0" />
        <path d="M730 356c-12-14-26-22-42-22 8 14 22 24 42 22Z" fill="#2549b8" />
        <path d="M714 354h34l-5 34h-24Z" fill="#1c2130" stroke="rgba(255,255,255,0.14)" />
        {/* Desk line */}
        <line x1="412" y1="390" x2="764" y2="390" stroke="rgba(255,255,255,0.26)" strokeWidth="2" />
        {/* Small lamp light */}
        <circle cx="450" cy="300" r="4" fill="#5b8cff" />
        <circle cx="450" cy="300" r="12" fill="none" stroke="rgba(91,140,255,0.4)" />
      </g>

      <text x="42" y="428" className="font-mono" fontSize="9" letterSpacing="1.8" fill="#7f8494">
        A CLEAN SPACE FOR BETTER IDEAS
      </text>
      <text x="758" y="428" textAnchor="end" className="font-mono" fontSize="9" letterSpacing="2" fill="#8a8d9c">
        TECH · DESK · IDEAS
      </text>
    </svg>
  );
}

/* 06 — Unboxed (Thumbnail) */
function Unboxed() {
  return (
    <svg viewBox="0 0 800 450" {...artProps}>
      <defs>
        <linearGradient id="ub-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f1f2f4" />
          <stop offset="100%" stopColor="#dde0e7" />
        </linearGradient>
        <linearGradient id="ub-box-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7ea3ff" />
          <stop offset="100%" stopColor="#4470f0" />
        </linearGradient>
        <linearGradient id="ub-box-left" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1d3fa8" />
          <stop offset="100%" stopColor="#142c7a" />
        </linearGradient>
        <clipPath id="ub-clip">
          <rect width="800" height="450" />
        </clipPath>
      </defs>

      <g clipPath="url(#ub-clip)">
        <rect width="800" height="450" fill="url(#ub-bg)" />
        <circle cx="222" cy="238" r="158" fill="#cfd6e6" />
        <circle cx="222" cy="238" r="158" fill="none" stroke="rgba(12,13,18,0.08)" />

        <text x="36" y="46" className="font-mono" fontSize="9.5" fontWeight="600" letterSpacing="2.2" fill="#0c0d12">
          FIRST LOOK / EP. 12
        </text>

        {/* Isometric box */}
        <g>
          {/* Shadow */}
          <ellipse cx="222" cy="382" rx="128" ry="20" fill="rgba(12,13,18,0.14)" />
          {/* Left face */}
          <polygon points="106,252 222,302 222,382 106,332" fill="url(#ub-box-left)" />
          {/* Right face */}
          <polygon points="338,252 222,302 222,382 338,332" fill="#0e1c52" />
          {/* Top face */}
          <polygon points="222,196 338,246 222,298 106,248" fill="url(#ub-box-top)" />
          {/* Ribbon top */}
          <polygon points="222,196 252,210 158,268 106,248" fill="#0c0d12" opacity="0.86" />
          {/* Ribbon left */}
          <polygon points="158,268 180,278 180,358 158,348" fill="#0c0d12" opacity="0.72" />
          {/* Ribbon right */}
          <polygon points="286,266 308,256 308,336 286,346" fill="#0c0d12" opacity="0.6" />
          {/* Edges */}
          <polyline points="106,252 222,302 338,252" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" />
          <line x1="222" y1="302" x2="222" y2="382" stroke="rgba(255,255,255,0.18)" strokeWidth="1.4" />
          {/* Label */}
          <polygon points="248,314 300,292 300,326 248,348" fill="#f4f3ef" />
          <text x="274" y="329" textAnchor="middle" className="font-mono" fontSize="8" fontWeight="700" letterSpacing="1.2" fill="#0c0d12" transform="rotate(-22 274 329)">
            NEW
          </text>
          {/* Sparkles */}
          <path d="M96 172l4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" fill="#5b8cff" />
          <path d="M352 160l2.6 6.4 6.4 2.6-6.4 2.6-2.6 6.4-2.6-6.4-6.4-2.6 6.4-2.6Z" fill="#0c0d12" />
          <circle cx="330" cy="126" r="5" fill="none" stroke="#0c0d12" strokeWidth="1.6" />
        </g>

        {/* Type */}
        <text x="392" y="222" className="font-sans" fontSize="178" fontWeight="800" letterSpacing="-9" fill="#0c0d12">
          UN
        </text>
        <text x="386" y="354" className="font-sans" fontSize="136" fontWeight="800" letterSpacing="-7" fill="#0c0d12">
          BOXED
        </text>
        <circle cx="742" cy="132" r="13" fill="#5b8cff" />
        <text x="390" y="398" className="font-mono" fontSize="10" fontWeight="500" letterSpacing="2" fill="rgba(12,13,18,0.62)">
          WHAT&apos;S ACTUALLY INSIDE?
        </text>
        <text x="764" y="398" textAnchor="end" className="font-mono" fontSize="9.5" letterSpacing="2" fill="rgba(12,13,18,0.55)">
          THUMBNAIL CONCEPT
        </text>
      </g>
    </svg>
  );
}

/* 07 — Pulse Finance (UI Design) */
function PulseFinance() {
  return (
    <svg viewBox="0 0 600 760" {...artProps}>
      <defs>
        <linearGradient id="pf-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0d1528" />
          <stop offset="55%" stopColor="#080c17" />
          <stop offset="100%" stopColor="#05070d" />
        </linearGradient>
        <radialGradient id="pf-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#5b8cff" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#5b8cff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pf-card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6d95ff" />
          <stop offset="45%" stopColor="#3c66ea" />
          <stop offset="100%" stopColor="#172a78" />
        </linearGradient>
        <linearGradient id="pf-phone" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#121826" />
          <stop offset="100%" stopColor="#0b0f18" />
        </linearGradient>
        <linearGradient id="pf-chart" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5b8cff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#5b8cff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="pf-screen">
          <rect x="132" y="64" width="336" height="632" rx="44" />
        </clipPath>
      </defs>

      <rect width="600" height="760" fill="url(#pf-bg)" />
      <circle cx="300" cy="270" r="330" fill="url(#pf-glow)" />
      <g stroke="rgba(255,255,255,0.055)">
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 50 + 25} y1="0" x2={i * 50 + 25} y2="760" />
        ))}
      </g>

      <text x="34" y="46" className="font-mono" fontSize="9.5" fontWeight="500" letterSpacing="2.2" fill="#93b2ff">
        PULSE FINANCE
      </text>

      {/* Decorative orbit */}
      <circle cx="300" cy="380" r="286" fill="none" stroke="rgba(255,255,255,0.07)" strokeDasharray="2 10" />
      <circle cx="300" cy="94" r="5" fill="#5b8cff" />

      {/* Phone */}
      <rect x="122" y="54" width="356" height="652" rx="52" fill="#05070c" stroke="rgba(255,255,255,0.16)" strokeWidth="2" />
      <rect x="132" y="64" width="336" height="632" rx="44" fill="url(#pf-phone)" />

      <g clipPath="url(#pf-screen)">
        {/* Status bar */}
        <text x="166" y="98" className="font-mono" fontSize="9.5" fontWeight="600" fill="#e7eaf3">
          9:41
        </text>
        <rect x="438" y="90" width="16" height="9" rx="2" fill="none" stroke="#e7eaf3" strokeWidth="1.3" />
        <rect x="441" y="93" width="9" height="3" rx="1" fill="#e7eaf3" />
        <rect x="426" y="92" width="2" height="5" rx="1" fill="#e7eaf3" />
        <rect x="420" y="91" width="3" height="6" rx="1" fill="#e7eaf3" />
        <rect x="414" y="90" width="3" height="7" rx="1" fill="#e7eaf3" />
        <rect x="260" y="82" width="84" height="24" rx="12" fill="#04060a" />

        {/* Header */}
        <circle cx="170" cy="140" r="13" fill="#5b8cff" />
        <path d="M164 140h12m-6-6v12" stroke="#050912" strokeWidth="1.8" strokeLinecap="round" />
        <text x="190" y="145" fontSize="15" fontWeight="650" letterSpacing="-0.4" fill="#f4f3ef">
          pulse
        </text>
        <circle cx="434" cy="140" r="13" fill="#1a2234" />
        <text x="434" y="144" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#9cb7ff">
          A
        </text>

        {/* Balance */}
        <text x="162" y="190" className="font-mono" fontSize="8" letterSpacing="1.6" fill="#7c8498">
          TOTAL BALANCE
        </text>
        <text x="160" y="230" fontSize="35" fontWeight="600" letterSpacing="-1.4" fill="#f4f3ef">
          $12,480.50
        </text>
        <rect x="162" y="244" width="98" height="24" rx="12" fill="rgba(91,140,255,0.16)" stroke="rgba(91,140,255,0.32)" />
        <path d="M175 259l5-6 5 6m-5-6v10" fill="none" stroke="#93b2ff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <text x="192" y="260" className="font-mono" fontSize="8.5" fontWeight="500" fill="#b8ccff">
          +8.2% this month
        </text>

        {/* Card */}
        <rect x="158" y="290" width="284" height="158" rx="22" fill="url(#pf-card)" />
        <circle cx="396" cy="318" r="86" fill="rgba(255,255,255,0.08)" />
        <circle cx="396" cy="318" r="56" fill="rgba(255,255,255,0.07)" />
        <text x="180" y="322" fontSize="15" fontWeight="650" letterSpacing="-0.3" fill="#ffffff">
          pulse
        </text>
        <rect x="180" y="344" width="28" height="21" rx="5" fill="rgba(244,243,239,0.82)" />
        <path d="M187 350h14v10h-14Z" fill="none" stroke="rgba(20,40,100,0.5)" strokeWidth="1" />
        <line x1="187" y1="355" x2="201" y2="355" stroke="rgba(20,40,100,0.5)" strokeWidth="1" />
        <text x="180" y="404" className="font-mono" fontSize="10.5" letterSpacing="2.4" fill="rgba(255,255,255,0.9)">
          •••• 4821
        </text>
        <text x="180" y="428" className="font-mono" fontSize="8" letterSpacing="1.4" fill="rgba(231,238,255,0.72)">
          AYUSHMAN G.
        </text>
        <text x="424" y="428" textAnchor="end" className="font-mono" fontSize="8" letterSpacing="1.2" fill="rgba(231,238,255,0.72)">
          09 / 29
        </text>

        {/* Quick actions */}
        {[
          { label: 'Send', x: 178, active: true },
          { label: 'Request', x: 248, active: false },
          { label: 'Top up', x: 318, active: false },
          { label: 'More', x: 388, active: false },
        ].map((action) => (
          <g key={action.label}>
            <circle cx={action.x} cy="492" r="20" fill={action.active ? '#5b8cff' : 'rgba(255,255,255,0.055)'} stroke={action.active ? 'none' : 'rgba(255,255,255,0.1)'} />
            {action.label === 'Send' && (
              <path d={`M${action.x - 5} 497l10-10m-6 0h6v6`} fill="none" stroke="#050912" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            )}
            {action.label === 'Request' && (
              <path d={`M${action.x + 5} 487l-10 10m0-6v6h6`} fill="none" stroke="#b8c2d8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            )}
            {action.label === 'Top up' && (
              <path d={`M${action.x} 484v16m-6-8h12`} fill="none" stroke="#b8c2d8" strokeWidth="1.6" strokeLinecap="round" />
            )}
            {action.label === 'More' && (
              <>
                <circle cx={action.x - 5} cy="492" r="1.4" fill="#b8c2d8" />
                <circle cx={action.x} cy="492" r="1.4" fill="#b8c2d8" />
                <circle cx={action.x + 5} cy="492" r="1.4" fill="#b8c2d8" />
              </>
            )}
            <text x={action.x} y="528" textAnchor="middle" fontSize="8.5" fill="#8a92a6">
              {action.label}
            </text>
          </g>
        ))}

        {/* Transactions */}
        <text x="162" y="568" className="font-mono" fontSize="8" fontWeight="500" letterSpacing="1.6" fill="#7c8498">
          RECENT ACTIVITY
        </text>
        <text x="438" y="568" textAnchor="end" className="font-mono" fontSize="8" fill="#5b8cff">
          See all
        </text>

        {[
          { name: 'Design tools', meta: 'Subscription', amount: '-$24.00', x: 162, y: 586, c: '#93b2ff' },
          { name: 'Coffee run', meta: 'Food & drink', amount: '-$4.50', x: 162, y: 626, c: '#f4f3ef' },
          { name: 'Freelance project', meta: 'Income', amount: '+$620.00', x: 162, y: 666, c: '#5b8cff', plus: true },
        ].map((tx) => (
          <g key={tx.name}>
            <circle cx={tx.x + 13} cy={tx.y} r="13" fill="rgba(255,255,255,0.07)" />
            <circle cx={tx.x + 13} cy={tx.y} r="4" fill={tx.c} />
            <text x={tx.x + 36} y={tx.y - 2} fontSize="10.5" fontWeight="500" fill="#eef0f6">
              {tx.name}
            </text>
            <text x={tx.x + 36} y={tx.y + 12} fontSize="8.5" fill="#737b8e">
              {tx.meta}
            </text>
            <text x="438" y={tx.y + 3} textAnchor="end" fontSize="10" fontWeight="550" fill={tx.plus ? '#93b2ff' : '#eef0f6'}>
              {tx.amount}
            </text>
          </g>
        ))}

        {/* Bottom fade for nav */}
        <rect x="132" y="650" width="336" height="46" fill="url(#pf-phone)" opacity="0.82" />
      </g>

      {/* Floating insight card */}
      <rect x="374" y="548" width="192" height="116" rx="18" fill="#0e1626" stroke="rgba(108,148,255,0.4)" />
      <text x="390" y="574" className="font-mono" fontSize="8" letterSpacing="1.4" fill="#93b2ff">
        MONTHLY FLOW
      </text>
      <text x="390" y="596" fontSize="17" fontWeight="600" letterSpacing="-0.4" fill="#f4f3ef">
        Steady growth.
      </text>
      <path d="M390 640C408 620 420 632 436 618C450 606 466 614 484 598C498 586 520 600 548 588V652H390Z" fill="url(#pf-chart)" />
      <path d="M390 640C408 620 420 632 436 618C450 606 466 614 484 598C498 586 520 600 548 588" fill="none" stroke="#5b8cff" strokeWidth="2" strokeLinecap="round" />
      <circle cx="548" cy="588" r="4" fill="#f4f3ef" stroke="#5b8cff" strokeWidth="2" />

      <text x="34" y="734" className="font-mono" fontSize="9" letterSpacing="1.8" fill="#7c8294">
        CLARITY AT A GLANCE
      </text>
      <text x="300" y="734" textAnchor="middle" className="font-mono" fontSize="8.5" letterSpacing="1.6" fill="#7c8294">
        MOBILE APP CONCEPT
      </text>
      <text x="566" y="734" textAnchor="end" className="font-mono" fontSize="9" letterSpacing="1.8" fill="#93b2ff">
        UI STUDY / 03
      </text>
    </svg>
  );
}

/* 08 — Studio OS (UI Design) */
function StudioOs() {
  return (
    <svg viewBox="0 0 640 800" {...artProps}>
      <defs>
        <linearGradient id="so-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0d1019" />
          <stop offset="60%" stopColor="#080a0f" />
          <stop offset="100%" stopColor="#050609" />
        </linearGradient>
        <radialGradient id="so-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#5b8cff" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#5b8cff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="so-card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1b2a55" />
          <stop offset="100%" stopColor="#0b1122" />
        </linearGradient>
        <pattern id="so-dots" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.1" fill="rgba(255,255,255,0.08)" />
        </pattern>
        <clipPath id="so-window">
          <rect x="44" y="72" width="552" height="640" rx="22" />
        </clipPath>
        <clipPath id="so-card-a">
          <rect x="162" y="306" width="190" height="196" rx="14" />
        </clipPath>
        <clipPath id="so-card-b">
          <rect x="364" y="306" width="192" height="196" rx="14" />
        </clipPath>
      </defs>

      <rect width="640" height="800" fill="url(#so-bg)" />
      <rect width="640" height="800" fill="url(#so-dots)" />
      <circle cx="500" cy="240" r="300" fill="url(#so-glow)" />

      <text x="34" y="44" className="font-mono" fontSize="9.5" fontWeight="500" letterSpacing="2.2" fill="#93b2ff">
        STUDIO OS
      </text>

      {/* App window shadow + body */}
      <rect x="52" y="82" width="552" height="640" rx="22" fill="#000" opacity="0.45" />
      <g clipPath="url(#so-window)">
        <rect x="44" y="72" width="552" height="640" fill="#f0f0eb" />

        {/* Browser chrome */}
        <rect x="44" y="72" width="552" height="42" fill="#e7e7e2" />
        <circle cx="66" cy="93" r="4.5" fill="#c4c5c2" />
        <circle cx="82" cy="93" r="4.5" fill="#c4c5c2" />
        <circle cx="98" cy="93" r="4.5" fill="#c4c5c2" />
        <rect x="212" y="81" width="202" height="24" rx="12" fill="#f6f6f3" stroke="rgba(12,13,18,0.09)" />
        <circle cx="228" cy="93" r="3" fill="#5b8cff" />
        <text x="238" y="96.5" className="font-mono" fontSize="8.5" fill="#5d606b">
          studio.os / work
        </text>
        <line x1="232" y1="114" x2="596" y2="114" stroke="rgba(12,13,18,0.08)" />

        {/* Sidebar */}
        <rect x="44" y="114" width="92" height="598" fill="#0c0d12" />
        <text x="66" y="154" className="font-sans" fontSize="26" fontWeight="800" letterSpacing="-1.5" fill="#f4f3ef">
          s<tspan className="font-serif italic" fill="#5b8cff">.</tspan>
        </text>
        <text x="66" y="172" className="font-mono" fontSize="6.5" letterSpacing="1.4" fill="#6f7280">
          STUDIO OS
        </text>

        {[
          { y: 216, label: 'Home', active: false },
          { y: 246, label: 'Work', active: true },
          { y: 276, label: 'About', active: false },
          { y: 306, label: 'Play', active: false },
        ].map((item) => (
          <g key={item.label}>
            <rect x={56} y={item.y - 14} width="68" height="26" rx="7" fill={item.active ? 'rgba(91,140,255,0.18)' : 'transparent'} />
            <circle cx="68" cy={item.y - 1} r="2.5" fill={item.active ? '#5b8cff' : '#464956'} />
            <text x="78" y={item.y + 2.5} fontSize="9.5" fontWeight={item.active ? 600 : 400} fill={item.active ? '#e9edff' : '#8c8f9c'}>
              {item.label}
            </text>
          </g>
        ))}

        <line x1="60" y1="352" x2="120" y2="352" stroke="rgba(255,255,255,0.1)" />
        <text x="60" y="378" className="font-mono" fontSize="7" letterSpacing="1.2" fill="#5b5e6b">
          AVAILABLE FOR
        </text>
        <text x="60" y="393" className="font-mono" fontSize="7" letterSpacing="1.2" fill="#8f93a3">
          COLLABORATIONS
        </text>
        <circle cx="66" cy="416" r="3" fill="#5b8cff" className="status-dot" />

        <circle cx="90" cy="674" r="15" fill="#1c2a4d" stroke="rgba(147,178,255,0.4)" />
        <text x="90" y="678" textAnchor="middle" fontSize="10" fontWeight="600" fill="#bdd0ff">
          A
        </text>

        {/* Main */}
        <text x="162" y="162" className="font-mono" fontSize="8.5" fontWeight="600" letterSpacing="2" fill="#2547b8">
          SELECTED WORK
        </text>
        <text x="160" y="210" className="font-sans" fontSize="38" fontWeight="700" letterSpacing="-1.8" fill="#0c0d12">
          Ideas that
        </text>
        <text x="160" y="256" className="font-serif" fontStyle="italic" fontSize="46" fill="#2547b8" letterSpacing="-0.5">
          move.
        </text>
        <text x="360" y="216" fontSize="10.5" fill="#666a76">
          A small studio for big
        </text>
        <text x="360" y="232" fontSize="10.5" fill="#666a76">
          ideas — code, design and
        </text>
        <text x="360" y="248" fontSize="10.5" fill="#666a76">
          motion under one roof.
        </text>

        <rect x="162" y="276" width="58" height="20" rx="10" fill="#0c0d12" />
        <text x="191" y="289" textAnchor="middle" className="font-mono" fontSize="7.5" fontWeight="500" letterSpacing="1.2" fill="#f4f3ef">
          ALL WORK
        </text>
        <rect x="228" y="276" width="64" height="20" rx="10" fill="none" stroke="rgba(12,13,18,0.16)" />
        <text x="260" y="289" textAnchor="middle" className="font-mono" fontSize="7.5" letterSpacing="1.2" fill="#6a6d78">
          WEB / UI
        </text>
        <rect x="300" y="276" width="52" height="20" rx="10" fill="none" stroke="rgba(12,13,18,0.16)" />
        <text x="326" y="289" textAnchor="middle" className="font-mono" fontSize="7.5" letterSpacing="1.2" fill="#6a6d78">
          MOTION
        </text>

        {/* Card A */}
        <g clipPath="url(#so-card-a)">
          <rect x="162" y="306" width="190" height="196" fill="url(#so-card)" />
          <circle cx="254" cy="400" r="70" fill="none" stroke="rgba(147,178,255,0.24)" />
          <circle cx="254" cy="400" r="46" fill="#5b8cff" />
          <circle cx="270" cy="388" r="34" fill="#101a35" />
          <path d="M180 470h154" stroke="rgba(255,255,255,0.14)" />
          <text x="278" y="336" className="font-mono" fontSize="8" letterSpacing="1.6" fill="#a8c2ff">
            01 / IDENTITY
          </text>
        </g>
        <rect x="162" y="306" width="190" height="196" rx="14" fill="none" stroke="rgba(12,13,18,0.12)" />

        {/* Card B */}
        <g clipPath="url(#so-card-b)">
          <rect x="364" y="306" width="192" height="196" fill="#dfe4f7" />
          <rect x="382" y="330" width="36" height="36" fill="#0c0d12" />
          <text x="382" y="450" className="font-sans" fontSize="66" fontWeight="800" letterSpacing="-3.5" fill="#0c0d12">
            MO
          </text>
          <text x="382" y="486" className="font-serif" fontStyle="italic" fontSize="46" fill="#2547b8">
            tion.
          </text>
          <circle cx="524" cy="364" r="26" fill="#5b8cff" />
          <path d="M514 364h20m-8-8 8 8-8 8" fill="none" stroke="#f4f3ef" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="540" y="334" textAnchor="end" className="font-mono" fontSize="8" letterSpacing="1.4" fill="#3a3d49">
            02 / MOTION
          </text>
        </g>
        <rect x="364" y="306" width="192" height="196" rx="14" fill="none" stroke="rgba(12,13,18,0.1)" />

        {/* CTA card */}
        <rect x="162" y="520" width="394" height="106" rx="14" fill="#0e1017" />
        <text x="184" y="556" className="font-mono" fontSize="8" letterSpacing="1.6" fill="#93b2ff">
          HAVE SOMETHING IN MIND?
        </text>
        <text x="184" y="590" className="font-sans" fontSize="27" fontWeight="600" letterSpacing="-1" fill="#f4f3ef">
          Let&apos;s make it real.
        </text>
        <circle cx="520" cy="574" r="21" fill="#5b8cff" />
        <path d="M512 582l16-16m-10 0h10v10" fill="none" stroke="#050912" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

        <text x="162" y="668" className="font-mono" fontSize="7.5" letterSpacing="1.6" fill="#8a8d98">
          DESIGN SYSTEM · 8PT GRID · INTER TIGHT + INSTRUMENT SERIF
        </text>
        <text x="556" y="668" textAnchor="end" className="font-mono" fontSize="7.5" letterSpacing="1.4" fill="#8a8d98">
          v1.0
        </text>

        {/* Cursor */}
        <g>
          <path d="M466 478l0 22 5.5-5.5 4.5 9 5-2.4-4.5-8.8 7.5-.6Z" fill="#5b8cff" stroke="#f4f3ef" strokeWidth="1.4" strokeLinejoin="round" />
          <rect x="485" y="496" width="52" height="21" rx="10.5" fill="#5b8cff" />
          <text x="511" y="510" textAnchor="middle" className="font-mono" fontSize="8" fontWeight="600" fill="#050912">
            Ayush
          </text>
        </g>
      </g>
      <rect x="44" y="72" width="552" height="640" rx="22" fill="none" stroke="rgba(255,255,255,0.16)" />

      <text x="34" y="754" className="font-mono" fontSize="9" letterSpacing="1.8" fill="#7c8294">
        GRID / TYPE / CALM MOTION
      </text>
      <text x="606" y="754" textAnchor="end" className="font-mono" fontSize="9" letterSpacing="1.8" fill="#93b2ff">
        LIGHT MODE STUDY
      </text>
    </svg>
  );
}

/* 09 — Signal / Noise (Creative Experiment) */
function SignalNoise() {
  const step = 35;
  const startX = 72;
  const startY = 104;
  const count = 15;
  const dots: JSX.Element[] = [];

  for (let row = 0; row < count; row += 1) {
    for (let col = 0; col < count; col += 1) {
      const dx = col - (count - 1) / 2;
      const dy = row - (count - 1) / 2;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const wave = Math.sin(dist * 1.05 - 0.45);
      const jitter = ((row * 17 + col * 31) % 7) / 7;
      const accentBand = wave > 0.82 && jitter < 0.9;
      const radius = 1.1 + 2.9 * Math.max(0, wave) + (accentBand ? 1.1 : 0);
      const x = startX + col * step;
      const y = startY + row * step;
      dots.push(
        <circle
          key={`${row}-${col}`}
          cx={x}
          cy={y}
          r={radius}
          fill={accentBand ? '#6f9aff' : '#f4f3ef'}
          opacity={accentBand ? 0.95 : 0.16 + 0.3 * ((wave + 1) / 2)}
        />,
      );
    }
  }

  return (
    <svg viewBox="0 0 640 640" {...artProps}>
      <defs>
        <linearGradient id="sn-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0b0d14" />
          <stop offset="100%" stopColor="#06070b" />
        </linearGradient>
        <radialGradient id="sn-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#5b8cff" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#5b8cff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="640" height="640" fill="url(#sn-bg)" />
      <circle cx="320" cy="349" r="300" fill="url(#sn-glow)" />

      <text x="44" y="52" className="font-mono" fontSize="9.5" fontWeight="500" letterSpacing="2.2" fill="#93b2ff">
        SIGNAL / NOISE
      </text>

      {/* Frame lines */}
      <line x1="44" y1="78" x2="596" y2="78" stroke="rgba(255,255,255,0.09)" />
      <line x1="44" y1="592" x2="596" y2="592" stroke="rgba(255,255,255,0.09)" />
      <line x1="44" y1="78" x2="44" y2="592" stroke="rgba(255,255,255,0.05)" />
      <line x1="596" y1="78" x2="596" y2="592" stroke="rgba(255,255,255,0.05)" />
      <line x1="320" y1="78" x2="320" y2="592" stroke="rgba(255,255,255,0.04)" strokeDasharray="2 8" />

      {dots}

      {/* Overlay marker */}
      <circle cx="320" cy="349" r="132" fill="none" stroke="rgba(255,255,255,0.14)" strokeDasharray="3 9" />
      <circle cx="452" cy="349" r="4" fill="#5b8cff" />
      <line x1="452" y1="349" x2="520" y2="300" stroke="rgba(147,178,255,0.5)" />
      <text x="526" y="294" className="font-mono" fontSize="8" letterSpacing="1.4" fill="#b8ccff">
        RESONANCE
      </text>

      <text x="44" y="618" className="font-mono" fontSize="9" letterSpacing="1.8" fill="#7c8294">
        ORDER · DISRUPTION · EMERGENCE
      </text>
      <text x="596" y="618" textAnchor="end" className="font-mono" fontSize="9" letterSpacing="1.8" fill="#93b2ff">
        SEED 042
      </text>
    </svg>
  );
}

/* 10 — After Hours (Creative Experiment) */
function AfterHours() {
  return (
    <svg viewBox="0 0 600 800" {...artProps}>
      <defs>
        <linearGradient id="ah-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f1015" />
          <stop offset="55%" stopColor="#090a0e" />
          <stop offset="100%" stopColor="#050609" />
        </linearGradient>
        <radialGradient id="ah-orb" cx="32%" cy="28%" r="85%">
          <stop offset="0%" stopColor="#e4ecff" />
          <stop offset="22%" stopColor="#8aaeff" />
          <stop offset="56%" stopColor="#3c69f0" />
          <stop offset="100%" stopColor="#0f1c4d" />
        </radialGradient>
        <radialGradient id="ah-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#5b8cff" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#5b8cff" stopOpacity="0" />
        </radialGradient>
        <clipPath id="ah-clip">
          <rect width="600" height="800" />
        </clipPath>
      </defs>

      <g clipPath="url(#ah-clip)">
        <rect width="600" height="800" fill="url(#ah-bg)" />
        {/* Vertical grid lines */}
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={i} x1={i * 75} y1="0" x2={i * 75} y2="800" stroke="rgba(255,255,255,0.035)" />
        ))}

        <text x="34" y="46" className="font-mono" fontSize="9.5" fontWeight="500" letterSpacing="2.2" fill="#93b2ff">
          AFTER HOURS
        </text>
        <line x1="34" y1="66" x2="566" y2="66" stroke="rgba(255,255,255,0.11)" />

        {/* Small orbiting accent */}
        <circle cx="470" cy="150" r="58" fill="none" stroke="rgba(255,255,255,0.13)" />
        <circle cx="470" cy="92" r="4" fill="#5b8cff" />
        <circle cx="512" cy="150" r="2.5" fill="#f4f3ef" opacity="0.7" />

        <text x="28" y="236" className="font-sans" fontSize="164" fontWeight="800" letterSpacing="-8" fill="#f4f3ef">
          AFTER
        </text>

        {/* Offset echo */}
        <text x="38" y="390" className="font-sans" fontSize="164" fontWeight="800" letterSpacing="-8" fill="#5b8cff">
          HOURS
        </text>
        <text
          x="28"
          y="380"
          className="font-sans"
          fontSize="164"
          fontWeight="800"
          letterSpacing="-8"
          fill="#090a0e"
          stroke="#f4f3ef"
          strokeWidth="1.8"
        >
          HOURS
        </text>

        <text x="34" y="432" className="font-serif" fontStyle="italic" fontSize="38" fill="#a8c2ff">
          when the city sleeps, ideas wake up.
        </text>

        {/* Orb */}
        <circle cx="428" cy="612" r="180" fill="url(#ah-glow)" />
        <circle cx="428" cy="612" r="104" fill="url(#ah-orb)" />
        <circle cx="456" cy="590" r="82" fill="#080a10" />
        <circle cx="428" cy="612" r="104" fill="none" stroke="rgba(223,232,255,0.3)" />
        <ellipse cx="428" cy="612" rx="150" ry="46" fill="none" stroke="rgba(255,255,255,0.16)" transform="rotate(-24 428 612)" />
        <circle cx="562" cy="560" r="4.5" fill="#5b8cff" />

        <text x="34" y="592" className="font-mono" fontSize="9" letterSpacing="1.8" fill="#7c8294">
          NOTES ON
        </text>
        <text x="34" y="610" className="font-mono" fontSize="9" letterSpacing="1.8" fill="#7c8294">
          STILLNESS,
        </text>
        <text x="34" y="628" className="font-mono" fontSize="9" letterSpacing="1.8" fill="#7c8294">
          LIGHT &amp; LATE NIGHTS.
        </text>
        <rect x="34" y="648" width="38" height="3" fill="#5b8cff" />

        <line x1="34" y1="742" x2="566" y2="742" stroke="rgba(255,255,255,0.11)" />
        <text x="34" y="770" className="font-mono" fontSize="9" letterSpacing="1.8" fill="#7c8294">
          A VISUAL NOTE — 02:17 AM
        </text>
        <text x="566" y="770" textAnchor="end" className="font-mono" fontSize="9" letterSpacing="1.8" fill="#93b2ff">
          CREATIVE EXPERIMENT
        </text>
      </g>
    </svg>
  );
}

const artMap: Record<ShowcaseItem['art'], () => JSX.Element> = {
  'midnight-cut': MidnightCut,
  'streets-in-motion': StreetsInMotion,
  'kinetic-type': KineticType,
  'orbit-ident': OrbitIdent,
  'the-setup': TheSetup,
  'unboxed': Unboxed,
  'pulse-finance': PulseFinance,
  'studio-os': StudioOs,
  'signal-noise': SignalNoise,
  'after-hours': AfterHours,
};

export function ShowcaseArt({ art }: { art: ShowcaseItem['art'] }) {
  const Art = artMap[art];
  return <Art />;
}
