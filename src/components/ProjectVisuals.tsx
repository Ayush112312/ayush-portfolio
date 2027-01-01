import type { JSX } from 'react';
import type { ProjectTheme } from '../data/content';

interface ArtProps {
  idPrefix: string;
}

const svgProps = {
  viewBox: '0 0 800 560',
  preserveAspectRatio: 'xMidYMid slice' as const,
  className: 'project-art h-full w-full',
  'aria-hidden': true,
  focusable: 'false' as const,
};

/* ------------------------------------------------------------------ */
/*  OURSGPT — conversational AI interface                              */
/* ------------------------------------------------------------------ */

function OursGptArt({ idPrefix: p }: ArtProps) {
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id={`${p}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0b1019" />
          <stop offset="55%" stopColor="#070a11" />
          <stop offset="100%" stopColor="#05060a" />
        </linearGradient>
        <radialGradient id={`${p}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#5b8cff" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#5b8cff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${p}-bubble`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7aa2ff" />
          <stop offset="100%" stopColor="#3c6bf2" />
        </linearGradient>
        <radialGradient id={`${p}-orb`} cx="34%" cy="28%" r="80%">
          <stop offset="0%" stopColor="#dbe6ff" />
          <stop offset="24%" stopColor="#7ea3ff" />
          <stop offset="58%" stopColor="#315eea" />
          <stop offset="100%" stopColor="#0d1740" />
        </radialGradient>
        <pattern id={`${p}-grid`} width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,0.045)" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="800" height="560" fill={`url(#${p}-bg)`} />
      <rect width="800" height="560" fill={`url(#${p}-grid)`} />
      <circle cx="610" cy="80" r="300" fill={`url(#${p}-glow)`} />
      <circle cx="120" cy="500" r="240" fill={`url(#${p}-glow)`} opacity="0.55" />

      {/* Application window */}
      <rect x="68" y="64" width="668" height="448" rx="22" fill="#080a10" opacity="0.8" />
      <rect x="70" y="58" width="660" height="444" rx="22" fill="#0c0e15" stroke="rgba(255,255,255,0.11)" />

      {/* Window chrome */}
      <circle cx="98" cy="84" r="4.5" fill="#2b2e3a" />
      <circle cx="114" cy="84" r="4.5" fill="#2b2e3a" />
      <circle cx="130" cy="84" r="4.5" fill="#2b2e3a" />
      <text x="400" y="88" textAnchor="middle" className="font-mono" fontSize="10.5" fontWeight="600" letterSpacing="2.4" fill="#e9e9ee">
        OURSGPT
      </text>
      <rect x="654" y="70" width="60" height="27" rx="13.5" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" />
      <text x="684" y="87" textAnchor="middle" className="font-mono" fontSize="9" fill="#c9c9d2">
        + New
      </text>
      <line x1="70" y1="111" x2="730" y2="111" stroke="rgba(255,255,255,0.08)" />

      {/* Sidebar */}
      <path d="M70 111H216V502H92a22 22 0 0 1-22-22V111Z" fill="#0a0c12" />
      <line x1="216" y1="111" x2="216" y2="502" stroke="rgba(255,255,255,0.07)" />
      <text x="92" y="144" className="font-mono" fontSize="8.5" letterSpacing="1.8" fill="#5f616e">
        CONVERSATIONS
      </text>

      <rect x="84" y="160" width="118" height="34" rx="9" fill="rgba(91,140,255,0.14)" stroke="rgba(91,140,255,0.24)" />
      <circle cx="99" cy="177" r="3.5" fill="#5b8cff" />
      <text x="110" y="181" fontSize="11" fontWeight="500" fill="#dbe6ff">
        Neural networks
      </text>
      <circle cx="99" cy="214" r="3" fill="#3a3d4a" />
      <text x="110" y="218" fontSize="11" fill="#8b8c98">
        Study plan
      </text>
      <circle cx="99" cy="250" r="3" fill="#3a3d4a" />
      <text x="110" y="254" fontSize="11" fill="#8b8c98">
        Idea lab
      </text>
      <circle cx="99" cy="286" r="3" fill="#3a3d4a" />
      <text x="110" y="290" fontSize="11" fill="#8b8c98">
        Weekend build
      </text>

      <rect x="84" y="438" width="118" height="48" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.07)" />
      <circle cx="103" cy="462" r="9" fill="#1a2238" />
      <text x="103" y="465.5" textAnchor="middle" fontSize="9" fontWeight="600" fill="#93b2ff">
        A
      </text>
      <text x="118" y="459" fontSize="10" fontWeight="500" fill="#d8d8df">
        Ayush
      </text>
      <text x="118" y="472" fontSize="8.5" fill="#6a6c79">
        Personal workspace
      </text>

      {/* Conversation header */}
      <text x="242" y="146" className="font-mono" fontSize="9.5" letterSpacing="1.5" fill="#7c7e8c">
        NEW CONVERSATION
      </text>
      <circle cx="696" cy="142" r="2" fill="#4c4f5c" />
      <circle cx="704" cy="142" r="2" fill="#4c4f5c" />
      <circle cx="712" cy="142" r="2" fill="#4c4f5c" />

      {/* User message */}
      <rect x="438" y="166" width="262" height="52" rx="17" fill={`url(#${p}-bubble)`} />
      <text x="569" y="190" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#050912">
        Explain neural networks
      </text>
      <text x="569" y="206" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#050912">
        like I&apos;m five.
      </text>

      {/* Assistant message */}
      <circle cx="262" cy="266" r="15" fill={`url(#${p}-orb)`} />
      <text x="292" y="230" className="font-mono" fontSize="8.5" fontWeight="600" letterSpacing="1.8" fill="#8fb0ff">
        OURSGPT
      </text>
      <text x="292" y="252" fontSize="12.5" fill="#d9dae2">
        Imagine a team of tiny helpers passing notes.
      </text>
      <text x="292" y="271" fontSize="12.5" fill="#a9abb7">
        Each one has a simple job, and together they
      </text>
      <text x="292" y="290" fontSize="12.5" fill="#a9abb7">
        find the answer — that&apos;s a{' '}
        <tspan fill="#a8c2ff" fontWeight="500">
          neural network
        </tspan>
        .
      </text>

      {/* Typing indicator */}
      <rect x="286" y="306" width="58" height="28" rx="14" fill="#12151d" stroke="rgba(255,255,255,0.07)" />
      <circle className="typing-dot" cx="302" cy="320" r="3" fill="#93b2ff" />
      <circle className="typing-dot" cx="315" cy="320" r="3" fill="#93b2ff" />
      <circle className="typing-dot" cx="328" cy="320" r="3" fill="#93b2ff" />

      {/* Suggested prompts */}
      <rect x="286" y="354" width="132" height="30" rx="15" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.09)" />
      <text x="352" y="373" textAnchor="middle" fontSize="10.5" fill="#a6a8b5">
        Give me an analogy
      </text>
      <rect x="428" y="354" width="104" height="30" rx="15" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.09)" />
      <text x="480" y="373" textAnchor="middle" fontSize="10.5" fill="#a6a8b5">
        Show a diagram
      </text>
      <rect x="542" y="354" width="88" height="30" rx="15" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.09)" />
      <text x="586" y="373" textAnchor="middle" fontSize="10.5" fill="#a6a8b5">
        Go deeper
      </text>

      {/* Prompt composer */}
      <rect x="242" y="412" width="466" height="52" rx="16" fill="#11141c" stroke="rgba(255,255,255,0.11)" />
      <text x="262" y="443" fontSize="12" fill="#6f7180">
        Ask OURSGPT anything...
      </text>
      <circle cx="684" cy="438" r="16" fill="#5b8cff" />
      <path d="M684 445v-13m0 0-5 5m5-5 5 5" fill="none" stroke="#050912" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <text x="242" y="488" className="font-mono" fontSize="8" letterSpacing="0.6" fill="#4d4f5c">
        OURSGPT can make mistakes. Check important info.
      </text>

      {/* Floating chips */}
      <rect x="38" y="36" width="112" height="32" rx="16" fill="#11151e" stroke="rgba(255,255,255,0.14)" />
      <circle className="status-dot" cx="56" cy="52" r="3.5" fill="#5b8cff" />
      <text x="67" y="56" className="font-mono" fontSize="9" fontWeight="500" letterSpacing="1.2" fill="#e9e9ee">
        AI ONLINE
      </text>

      <rect x="614" y="470" width="154" height="58" rx="15" fill="#11141c" stroke="rgba(255,255,255,0.14)" />
      <circle cx="636" cy="491" r="8" fill="rgba(91,140,255,0.16)" stroke="rgba(91,140,255,0.5)" />
      <path d="M632 491l2.8 2.8 5-5.4" fill="none" stroke="#93b2ff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <text x="652" y="495" fontSize="11.5" fontWeight="500" fill="#f4f3ef">
        Context aware
      </text>
      <text x="626" y="513" fontSize="9.5" fill="#7c7e8c">
        Built to feel like a natural chat
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  OURSNOTES — calm AI study workspace                                */
/* ------------------------------------------------------------------ */

function OursNotesArt({ idPrefix: p }: ArtProps) {
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id={`${p}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0a101b" />
          <stop offset="55%" stopColor="#070b12" />
          <stop offset="100%" stopColor="#05070b" />
        </linearGradient>
        <radialGradient id={`${p}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#6b9bff" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#6b9bff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${p}-ai`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#172746" />
          <stop offset="100%" stopColor="#0d1526" />
        </linearGradient>
        <linearGradient id={`${p}-mark`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9db9ff" />
          <stop offset="100%" stopColor="#3c6bf2" />
        </linearGradient>
        <pattern id={`${p}-dots`} width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.2" fill="rgba(255,255,255,0.07)" />
        </pattern>
      </defs>

      <rect width="800" height="560" fill={`url(#${p}-bg)`} />
      <rect width="800" height="560" fill={`url(#${p}-dots)`} />
      <circle cx="140" cy="60" r="300" fill={`url(#${p}-glow)`} />
      <circle cx="720" cy="470" r="260" fill={`url(#${p}-glow)`} opacity="0.6" />

      {/* App window */}
      <rect x="54" y="58" width="692" height="454" rx="24" fill="#05080d" opacity="0.7" />
      <rect x="56" y="52" width="688" height="454" rx="24" fill="#0c111a" stroke="rgba(255,255,255,0.1)" />

      {/* Top bar */}
      <rect x="80" y="68" width="18" height="18" rx="5" fill={`url(#${p}-mark)`} />
      <path d="M85 77h8M89 73v8" stroke="#06101f" strokeWidth="1.7" strokeLinecap="round" />
      <text x="107" y="82" fontSize="12.5" fontWeight="650" letterSpacing="1.4" fill="#f4f3ef">
        OURSNOTES
      </text>
      <rect x="628" y="66" width="62" height="24" rx="12" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" />
      <text x="659" y="82" textAnchor="middle" className="font-mono" fontSize="8.5" fill="#9da1b2">
        FOCUS
      </text>
      <circle cx="714" cy="78" r="12" fill="#1b2740" stroke="rgba(147,178,255,0.4)" />
      <text x="714" y="82" textAnchor="middle" fontSize="10" fontWeight="600" fill="#bdd0ff">
        A
      </text>
      <line x1="56" y1="96" x2="744" y2="96" stroke="rgba(255,255,255,0.07)" />

      {/* Sidebar */}
      <path d="M56 96H190V506H80a24 24 0 0 1-24-24V96Z" fill="#0a0e16" />
      <line x1="190" y1="96" x2="190" y2="506" stroke="rgba(255,255,255,0.07)" />

      <text x="80" y="128" className="font-mono" fontSize="8" letterSpacing="1.8" fill="#545c6f">
        WORKSPACE
      </text>
      <rect x="70" y="142" width="108" height="32" rx="9" fill="rgba(91,140,255,0.15)" stroke="rgba(91,140,255,0.22)" />
      <rect x="82" y="152" width="10" height="10" rx="2.5" fill="#7ea3ff" />
      <text x="100" y="162" fontSize="10.5" fontWeight="500" fill="#e4ecff">
        Dashboard
      </text>

      {[
        { label: 'My notes', y: 196 },
        { label: 'Flashcards', y: 230 },
        { label: 'AI tutor', y: 264 },
        { label: 'Study plan', y: 298 },
      ].map((item) => (
        <g key={item.label}>
          <rect x="82" y={item.y - 9} width="10" height="10" rx="2.5" fill="none" stroke="#4d5568" strokeWidth="1.2" />
          <text x="100" y={item.y} fontSize="10.5" fill="#8d95a8">
            {item.label}
          </text>
        </g>
      ))}

      <rect x="68" y="438" width="102" height="46" rx="12" fill="rgba(91,140,255,0.07)" stroke="rgba(91,140,255,0.18)" />
      <text x="80" y="457" className="font-mono" fontSize="7.5" letterSpacing="1.4" fill="#8fb0ff">
        STUDY STREAK
      </text>
      <text x="80" y="473" fontSize="10.5" fill="#e6ebf7">
        Keep going, Ayush.
      </text>

      {/* Main */}
      <text x="214" y="132" fontSize="20" fontWeight="600" letterSpacing="-0.5" fill="#f4f3ef">
        Good evening, Ayush.
      </text>
      <text x="214" y="152" fontSize="11" fill="#7b8598">
        What are we studying today?
      </text>
      <rect x="580" y="112" width="142" height="30" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" />
      <circle cx="596" cy="127" r="4.5" fill="none" stroke="#667085" strokeWidth="1.4" />
      <line x1="599.5" y1="130.5" x2="603" y2="134" stroke="#667085" strokeWidth="1.4" strokeLinecap="round" />
      <text x="610" y="131" fontSize="9.5" fill="#667085">
        Search notes...
      </text>

      {/* Note card 1 */}
      <rect x="214" y="174" width="274" height="158" rx="15" fill="#101723" stroke="rgba(255,255,255,0.08)" />
      <text x="232" y="198" className="font-mono" fontSize="8" fontWeight="500" letterSpacing="1.6" fill="#8fb0ff">
        BIOLOGY · CHAPTER 4
      </text>
      <text x="232" y="223" fontSize="14.5" fontWeight="550" fill="#f4f3ef">
        Photosynthesis
      </text>
      <text x="232" y="243" fontSize="10.5" fill="#98a2b5">
        Plants turn light into chemical energy.
      </text>
      <rect x="230" y="255" width="160" height="22" rx="5" fill="rgba(91,140,255,0.16)" />
      <text x="238" y="270" className="font-mono" fontSize="9" fill="#c7d7ff">
        light + CO₂ → glucose
      </text>
      <text x="232" y="294" fontSize="10.5" fill="#778196">
        Chlorophyll absorbs sunlight and...
      </text>
      <rect x="232" y="306" width="196" height="5" rx="2.5" fill="rgba(255,255,255,0.06)" />
      <rect x="232" y="306" width="128" height="5" rx="2.5" fill="#4c6fce" />
      <text x="232" y="324" className="font-mono" fontSize="7.5" letterSpacing="1" fill="#5f6a7e">
        AUTO-SAVED
      </text>

      {/* Note card 2 */}
      <rect x="214" y="346" width="274" height="128" rx="15" fill="#0f1520" stroke="rgba(255,255,255,0.08)" />
      <text x="232" y="370" className="font-mono" fontSize="8" fontWeight="500" letterSpacing="1.6" fill="#7f8aa0">
        MATHS · QUICK NOTE
      </text>
      <text x="232" y="394" fontSize="14.5" fontWeight="550" fill="#f4f3ef">
        Eigenvalues, simply.
      </text>
      <circle cx="236" cy="413" r="2" fill="#5b8cff" />
      <text x="245" y="417" fontSize="10.5" fill="#98a2b5">
        A vector that only stretches, never turns.
      </text>
      <circle cx="236" cy="433" r="2" fill="#5b8cff" />
      <text x="245" y="437" fontSize="10.5" fill="#98a2b5">
        The stretch factor is the eigenvalue.
      </text>
      <circle cx="236" cy="453" r="2" fill="#40527a" />
      <text x="245" y="457" fontSize="10.5" fill="#778196">
        Tap to expand the worked example.
      </text>

      {/* AI study guide card */}
      <rect x="504" y="174" width="216" height="206" rx="17" fill={`url(#${p}-ai)`} stroke="rgba(108,148,255,0.42)" />
      <path d="M522 193l2.2 5.2 5.2 2.2-5.2 2.2-2.2 5.2-2.2-5.2-5.2-2.2 5.2-2.2 2.2-5.2Z" fill="#93b2ff" />
      <text x="536" y="203" className="font-mono" fontSize="8.2" fontWeight="500" letterSpacing="1.6" fill="#a8c2ff">
        AI STUDY GUIDE
      </text>
      <text x="522" y="233" fontSize="18" fontWeight="600" letterSpacing="-0.4" fill="#f4f3ef">
        Photosynthesis,
      </text>
      <text x="522" y="255" className="font-serif" fontStyle="italic" fontSize="21" fill="#a8c2ff">
        in plain words.
      </text>
      <text x="522" y="281" fontSize="10.5" fill="#b3bdd0">
        • Light becomes chemical energy
      </text>
      <text x="522" y="299" fontSize="10.5" fill="#b3bdd0">
        • Oxygen is released as a by-product
      </text>
      <text x="522" y="317" fontSize="10.5" fill="#b3bdd0">
        • Glucose fuels the plant&apos;s growth
      </text>
      <rect x="522" y="338" width="132" height="28" rx="14" fill="rgba(91,140,255,0.16)" stroke="rgba(91,140,255,0.36)" />
      <text x="588" y="356" textAnchor="middle" fontSize="9.5" fontWeight="500" fill="#cfe0ff">
        Ask a follow-up →
      </text>

      {/* Flashcards mini card */}
      <rect x="504" y="394" width="216" height="80" rx="16" fill="#101723" stroke="rgba(255,255,255,0.08)" />
      <rect x="523" y="418" width="38" height="28" rx="5" fill="#1b2740" stroke="rgba(147,178,255,0.35)" transform="rotate(-8 542 432)" />
      <rect x="528" y="418" width="38" height="28" rx="5" fill="#23375d" stroke="rgba(147,178,255,0.45)" transform="rotate(5 547 432)" />
      <text x="580" y="424" className="font-mono" fontSize="7.5" letterSpacing="1.4" fill="#7e8aa1">
        FLASHCARDS
      </text>
      <text x="580" y="440" fontSize="11.5" fontWeight="550" fill="#eef2fa">
        Ready to review
      </text>
      <text x="580" y="456" fontSize="9.5" fill="#7b8598">
        18 cards · Biology
      </text>

      {/* Floating pill */}
      <rect x="586" y="28" width="168" height="36" rx="18" fill="#0f1828" stroke="rgba(108,148,255,0.4)" />
      <circle className="status-dot" cx="606" cy="46" r="3.5" fill="#5b8cff" />
      <text x="618" y="50" className="font-mono" fontSize="9" fontWeight="500" letterSpacing="1.2" fill="#e9e9ee">
        AI SUMMARY READY
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  SPIDERX — isometric voxel world                                    */
/* ------------------------------------------------------------------ */

interface IsoCubeProps {
  cx: number;
  cy: number;
  hw: number;
  h: number;
  top: string;
  left: string;
  right: string;
  accent?: boolean;
}

function IsoCube({ cx, cy, hw, h, top, left, right, accent = false }: IsoCubeProps) {
  const d = hw / 2;
  const topPoints = `${cx},${cy - d} ${cx + hw},${cy} ${cx},${cy + d} ${cx - hw},${cy}`;
  const leftPoints = `${cx - hw},${cy} ${cx},${cy + d} ${cx},${cy + d + h} ${cx - hw},${cy + h}`;
  const rightPoints = `${cx + hw},${cy} ${cx},${cy + d} ${cx},${cy + d + h} ${cx + hw},${cy + h}`;

  return (
    <g>
      <polygon points={leftPoints} fill={left} stroke="rgba(255,255,255,0.05)" strokeWidth="0.75" strokeLinejoin="round" />
      <polygon points={rightPoints} fill={right} stroke="rgba(255,255,255,0.05)" strokeWidth="0.75" strokeLinejoin="round" />
      <polygon points={topPoints} fill={top} stroke={accent ? 'rgba(160,190,255,0.65)' : 'rgba(255,255,255,0.1)'} strokeWidth="0.75" strokeLinejoin="round" />
    </g>
  );
}

const VOXEL_HEIGHTS = [
  [2, 2, 3, 2, 1],
  [2, 3, 4, 3, 2],
  [3, 4, 4, 3, 2],
  [2, 3, 3, 2, 1],
  [1, 2, 2, 1, 1],
];

const VOXEL_ACCENTS = new Set(['1-2', '2-2', '2-1']);

const STARS: Array<[number, number, number, number]> = [
  [60, 108, 1.3, 0.6], [122, 66, 1, 0.4], [184, 132, 1.5, 0.7], [250, 72, 1, 0.45],
  [316, 118, 1.2, 0.5], [372, 60, 0.9, 0.35], [444, 102, 1.4, 0.6], [498, 48, 1, 0.4],
  [546, 138, 1.1, 0.5], [700, 140, 1.2, 0.5], [756, 72, 1, 0.45], [736, 204, 1.4, 0.4],
  [92, 206, 1, 0.35], [162, 256, 1.2, 0.4], [696, 286, 1, 0.4], [42, 308, 1.2, 0.3],
  [752, 332, 1.1, 0.35], [330, 30, 1.1, 0.4], [410, 22, 0.9, 0.3],
];

function SpiderxArt({ idPrefix: p }: ArtProps) {
  const hw = 64;
  const blockH = 36;
  const baseX = 400;
  const baseY = 228;
  const cells: Array<{ i: number; j: number; height: number }> = [];

  for (let i = 0; i < 5; i += 1) {
    for (let j = 0; j < 5; j += 1) {
      cells.push({ i, j, height: VOXEL_HEIGHTS[i][j] });
    }
  }
  cells.sort((a, b) => a.i + a.j - (b.i + b.j) || a.j - b.j);

  const webRadii = [150, 235, 320, 405];

  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id={`${p}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05070d" />
          <stop offset="55%" stopColor="#0a1020" />
          <stop offset="100%" stopColor="#0b1528" />
        </linearGradient>
        <radialGradient id={`${p}-halo`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#5b8cff" stopOpacity="0.36" />
          <stop offset="100%" stopColor="#5b8cff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${p}-moon`} cx="35%" cy="32%" r="80%">
          <stop offset="0%" stopColor="#9cb8ff" />
          <stop offset="45%" stopColor="#3e62c9" />
          <stop offset="100%" stopColor="#101a3a" />
        </radialGradient>
        <linearGradient id={`${p}-fade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05070c" stopOpacity="0" />
          <stop offset="100%" stopColor="#05070c" stopOpacity="0.72" />
        </linearGradient>
      </defs>

      <rect width="800" height="560" fill={`url(#${p}-sky)`} />
      <circle cx="430" cy="360" r="330" fill={`url(#${p}-halo)`} />

      {/* Stars */}
      {STARS.map(([x, y, r, o], index) => (
        <circle key={index} cx={x} cy={y} r={r} fill="#dfe8ff" opacity={o} />
      ))}

      {/* Web anchored to the top-right corner */}
      <g stroke="rgba(200,215,255,0.11)" fill="none" strokeWidth="1">
        {webRadii.map((r) => (
          <path key={r} d={`M ${800 - r} 0 A ${r} ${r} 0 0 0 800 ${r}`} />
        ))}
        {[180, 202.5, 225, 247.5, 270].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <line
              key={deg}
              x1="800"
              y1="0"
              x2={800 + Math.cos(rad) * 405}
              y2={Math.sin(rad) * 405}
            />
          );
        })}
      </g>

      {/* Moon */}
      <circle cx="642" cy="144" r="92" fill={`url(#${p}-halo)`} opacity="0.85" />
      <circle cx="642" cy="144" r="42" fill={`url(#${p}-moon)`} stroke="rgba(170,195,255,0.55)" strokeWidth="1" />
      <circle cx="628" cy="132" r="7" fill="rgba(5,8,16,0.24)" />
      <circle cx="656" cy="158" r="4.5" fill="rgba(5,8,16,0.22)" />
      <circle cx="652" cy="126" r="2.6" fill="rgba(5,8,16,0.2)" />

      {/* Distant floating voxels */}
      <g className="animate-float" style={{ animationDuration: '9s' }}>
        <IsoCube cx={142} cy={196} hw={24} h={22} top="#4c78ff" left="#1a318a" right="#2748be" accent />
        <IsoCube cx={104} cy={230} hw={16} h={14} top="#232c42" left="#101624" right="#182137" />
      </g>
      <g className="animate-float" style={{ animationDuration: '11s', animationDelay: '1.2s' }}>
        <IsoCube cx={706} cy={288} hw={20} h={18} top="#27314b" left="#111828" right="#1a243b" />
        <IsoCube cx={738} cy={320} hw={14} h={12} top="#4c78ff" left="#1a318a" right="#2748be" accent />
      </g>

      {/* Voxel terrain */}
      <g>
        {cells.map(({ i, j, height }) => {
          const cx = baseX + (i - j) * hw;
          const baseCy = baseY + (i + j) * (hw / 2);
          const key = `${i}-${j}`;
          const isAccent = VOXEL_ACCENTS.has(key);
          const shuffle = (i * 3 + j * 5) % 3;
          const tops = ['#27314a', '#232c43', '#2a3550'];
          const lefts = ['#111726', '#0e1421', '#131a2c'];
          const rights = ['#192339', '#151e32', '#1c2842'];

          return (
            <g key={key}>
              {Array.from({ length: height }).map((_, k) => {
                const topCube = k === height - 1;
                const accent = isAccent && topCube;
                return (
                  <IsoCube
                    key={k}
                    cx={cx}
                    cy={baseCy - k * blockH}
                    hw={hw}
                    h={blockH}
                    top={accent ? '#4472ff' : tops[shuffle]}
                    left={accent ? '#18318f' : lefts[shuffle]}
                    right={accent ? '#2647c4' : rights[shuffle]}
                    accent={accent}
                  />
                );
              })}
            </g>
          );
        })}
      </g>

      {/* Atmospheric fade at the very bottom */}
      <rect x="0" y="460" width="800" height="100" fill={`url(#${p}-fade)`} />

      {/* Wordmark */}
      <g>
        <rect x="40" y="36" width="8" height="8" fill="#5b8cff" />
        <rect x="52" y="36" width="8" height="8" fill="#5b8cff" opacity="0.55" />
        <rect x="40" y="48" width="8" height="8" fill="#5b8cff" opacity="0.55" />
        <text x="70" y="84" className="font-mono" fontSize="46" fontWeight="800" letterSpacing="5" fill="#f4f3ef">
          SPIDERX
        </text>
        <text x="40" y="108" className="font-mono" fontSize="9.5" fontWeight="500" letterSpacing="2.4" fill="#93b2ff">
          MINECRAFT SERVER ECOSYSTEM
        </text>
      </g>

      {/* Top-right server chip */}
      <rect x="574" y="34" width="186" height="52" rx="12" fill="rgba(8,12,21,0.84)" stroke="rgba(255,255,255,0.13)" />
      <circle className="status-dot" cx="594" cy="53" r="3.5" fill="#5b8cff" />
      <text x="606" y="57" className="font-mono" fontSize="8.5" fontWeight="500" letterSpacing="1.4" fill="#e9e9ee">
        COMMUNITY ONLINE
      </text>
      <text x="592" y="74" className="font-mono" fontSize="8.5" letterSpacing="0.8" fill="#8b93a6">
        SURVIVAL · WORLDS · EVENTS
      </text>

      {/* Bottom-right join card */}
      <rect x="552" y="462" width="208" height="74" rx="14" fill="rgba(8,12,21,0.92)" stroke="rgba(255,255,255,0.14)" />
      <text x="570" y="484" className="font-mono" fontSize="8" letterSpacing="1.6" fill="#8b93a6">
        YOUR NEXT WORLD
      </text>
      <text x="570" y="505" fontSize="13.5" fontWeight="600" letterSpacing="-0.2" fill="#f4f3ef">
        Explore SPIDERX
      </text>
      <circle cx="734" cy="499" r="15" fill="#5b8cff" />
      <path d="M729 504l10-10m-8 0h8v8" fill="none" stroke="#050912" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  GANGSTA EDITZ — cinematic edit suite                               */
/* ------------------------------------------------------------------ */

const WAVE_HEIGHTS = [
  5, 9, 14, 8, 18, 11, 6, 15, 20, 12, 7, 16, 10, 22, 13, 8, 17, 11, 5, 14, 19, 9, 12, 16,
  7, 13, 21, 10, 8, 15, 18, 11, 6, 14, 9, 20, 12, 7, 16, 10, 13, 18, 8, 5, 12, 15, 9, 11,
];

function GangstaEditsArt({ idPrefix: p }: ArtProps) {
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id={`${p}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0c0c10" />
          <stop offset="55%" stopColor="#08080b" />
          <stop offset="100%" stopColor="#050507" />
        </linearGradient>
        <radialGradient id={`${p}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#5b8cff" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#5b8cff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${p}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#152344" />
          <stop offset="55%" stopColor="#0d1730" />
          <stop offset="100%" stopColor="#070a14" />
        </linearGradient>
        <linearGradient id={`${p}-beam`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dbe6ff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#7ea3ff" stopOpacity="0.25" />
        </linearGradient>
        <linearGradient id={`${p}-frameB`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#203669" />
          <stop offset="100%" stopColor="#080d1b" />
        </linearGradient>
        <linearGradient id={`${p}-frameC`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#101a31" />
          <stop offset="100%" stopColor="#07090f" />
        </linearGradient>
        <radialGradient id={`${p}-moonGlow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#dfe8ff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#dfe8ff" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${p}-clipA`}>
          <rect x="44" y="40" width="520" height="292" rx="14" />
        </clipPath>
        <clipPath id={`${p}-clipB`}>
          <rect x="590" y="40" width="166" height="196" rx="12" />
        </clipPath>
        <clipPath id={`${p}-clipC`}>
          <rect x="590" y="252" width="166" height="104" rx="12" />
        </clipPath>
      </defs>

      <rect width="800" height="560" fill={`url(#${p}-bg)`} />
      <circle cx="640" cy="150" r="320" fill={`url(#${p}-glow)`} />
      <text
        x="760"
        y="462"
        textAnchor="end"
        className="font-sans"
        fontSize="196"
        fontWeight="800"
        letterSpacing="-10"
        fill="rgba(255,255,255,0.025)"
      >
        EDIT
      </text>

      {/* Hero frame A */}
      <g clipPath={`url(#${p}-clipA)`}>
        <rect x="44" y="40" width="520" height="292" fill={`url(#${p}-sky)`} />
        <circle cx="455" cy="150" r="110" fill={`url(#${p}-moonGlow)`} />
        <circle cx="455" cy="150" r="48" fill="#e4ecff" />
        <circle cx="438" cy="138" r="9" fill="rgba(13,23,48,0.12)" />
        <circle cx="470" cy="166" r="5" fill="rgba(13,23,48,0.1)" />
        {/* Ridges */}
        <path d="M44 300L138 218L206 262L282 186L358 268L432 222L506 284L564 246V332H44Z" fill="#0d1629" />
        <path d="M44 320L120 272L196 298L270 250L352 310L432 276L500 314L564 286V332H44Z" fill="#080d19" />
        <path d="M44 332L112 302L188 318L272 288L344 322L430 302L506 324L564 308V332H44Z" fill="#05070d" />
        {/* Fog band */}
        <rect x="44" y="284" width="520" height="1" fill="rgba(170,195,255,0.18)" />
        <rect x="44" y="40" width="520" height="28" fill="rgba(4,6,10,0.72)" />
        <rect x="44" y="304" width="520" height="28" fill="rgba(4,6,10,0.82)" />
        <text x="62" y="58" className="font-mono" fontSize="8.5" letterSpacing="1.4" fill="#a8c2ff">
          SCENE 04 · AFTER HOURS
        </text>
        <text x="546" y="58" textAnchor="end" className="font-mono" fontSize="8.5" letterSpacing="1" fill="#c9d3e8">
          00:01:24:12
        </text>
        <circle cx="62" cy="320" r="2.5" fill="#5b8cff" />
        <text x="72" y="323" className="font-mono" fontSize="8" letterSpacing="1.4" fill="#8b93a6">
          A GANGSTA EDITZ CUT
        </text>
      </g>
      <rect x="44" y="40" width="520" height="292" rx="14" fill="none" stroke="rgba(255,255,255,0.12)" />

      {/* Frame B — portrait doorway */}
      <g clipPath={`url(#${p}-clipB)`}>
        <rect x="590" y="40" width="166" height="196" fill={`url(#${p}-frameB)`} />
        <circle cx="690" cy="118" r="70" fill="rgba(147,178,255,0.16)" />
        <rect x="662" y="88" width="50" height="104" fill={`url(#${p}-beam)`} />
        <rect x="654" y="80" width="66" height="5" fill="#dfe8ff" opacity="0.75" />
        <polygon points="648,192 726,192 750,236 610,236" fill="#0a1120" />
        <polygon points="602,212 756,212 790,260 560,260" fill="#070b15" />
        <circle cx="687" cy="176" r="6.5" fill="#050810" />
        <path d="M676 192c0-8 5-13 11-13s11 5 11 13v22h-22Z" fill="#050810" />
        <text x="604" y="62" className="font-mono" fontSize="7.5" letterSpacing="1.4" fill="#a8c2ff">
          FRAME 02
        </text>
      </g>
      <rect x="590" y="40" width="166" height="196" rx="12" fill="none" stroke="rgba(255,255,255,0.12)" />

      {/* Frame C — road at night */}
      <g clipPath={`url(#${p}-clipC)`}>
        <rect x="590" y="252" width="166" height="104" fill={`url(#${p}-frameC)`} />
        <circle cx="706" cy="282" r="18" fill="#cfdcff" opacity="0.88" />
        <path d="M590 338L652 302L668 306L748 300L756 354H590Z" fill="#070b14" />
        <path d="M672 356L698 306H710L738 356Z" fill="#121b30" />
        <path d="M700 350l4-10 2.5 0 3 10Z" fill="rgba(223,232,255,0.65)" />
        <path d="M695 326l5-11 6 0 5 11Z" fill="rgba(223,232,255,0.5)" />
        <text x="604" y="272" className="font-mono" fontSize="7.5" letterSpacing="1.4" fill="#a8c2ff">
          FRAME 03
        </text>
      </g>
      <rect x="590" y="252" width="166" height="104" rx="12" fill="none" stroke="rgba(255,255,255,0.12)" />

      {/* Brand title */}
      <text x="42" y="442" className="font-sans" fontSize="78" fontWeight="800" letterSpacing="-3.5" fill="#f4f3ef">
        GANGSTA
      </text>
      <text x="404" y="442" className="font-serif" fontStyle="italic" fontSize="88" letterSpacing="-2" fill="#93b2ff">
        EDITZ
      </text>
      <circle cx="627" cy="432" r="5" fill="#5b8cff" />
      <text x="758" y="446" textAnchor="end" className="font-mono" fontSize="8.5" fontWeight="500" letterSpacing="1.8" fill="#8b93a6">
        CINEMATIC EDITS / VISUAL STORYTELLING
      </text>

      {/* Edit timeline */}
      <rect x="44" y="466" width="714" height="72" rx="15" fill="#0c0d12" stroke="rgba(255,255,255,0.11)" />
      <text x="60" y="484" className="font-mono" fontSize="7" letterSpacing="1.5" fill="#6d7180">
        TIMELINE
      </text>

      {/* Video clips */}
      <rect x="60" y="492" width="142" height="20" rx="4" fill="#3e6df5" />
      <rect x="70" y="497" width="32" height="10" rx="1.5" fill="rgba(5,9,18,0.24)" />
      <rect x="110" y="497" width="24" height="10" rx="1.5" fill="rgba(5,9,18,0.18)" />
      <rect x="148" y="497" width="44" height="10" rx="1.5" fill="rgba(5,9,18,0.22)" />

      <rect x="208" y="492" width="86" height="20" rx="4" fill="#243a75" />
      <rect x="216" y="497" width="26" height="10" rx="1.5" fill="rgba(255,255,255,0.1)" />
      <rect x="250" y="497" width="34" height="10" rx="1.5" fill="rgba(255,255,255,0.07)" />

      <rect x="300" y="492" width="132" height="20" rx="4" fill="#1a2744" />
      <rect x="308" y="497" width="40" height="10" rx="1.5" fill="rgba(255,255,255,0.08)" />
      <rect x="356" y="497" width="30" height="10" rx="1.5" fill="rgba(255,255,255,0.06)" />

      <rect x="438" y="492" width="64" height="20" rx="4" fill="#3e6df5" opacity="0.82" />
      <rect x="508" y="492" width="108" height="20" rx="4" fill="#22304f" />
      <rect x="622" y="492" width="120" height="20" rx="4" fill="#2a3a5f" />
      <rect x="630" y="497" width="54" height="10" rx="1.5" fill="rgba(255,255,255,0.1)" />

      {/* Audio waveform */}
      <rect x="60" y="518" width="682" height="14" rx="4" fill="#111622" />
      {WAVE_HEIGHTS.map((h, index) => (
        <rect
          key={index}
          x={66 + index * 14}
          y={525 - h / 2}
          width="6"
          height={h}
          rx="2"
          fill={index % 9 === 0 ? '#93b2ff' : '#4b66a8'}
          opacity={index > 30 ? 0.45 : 0.9}
        />
      ))}

      {/* Playhead */}
      <g className="film-playhead">
        <line x1="398" y1="480" x2="398" y2="534" stroke="#f4f3ef" strokeWidth="1.4" />
        <rect x="393" y="476" width="10" height="8" rx="2" fill="#f4f3ef" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */

const visuals: Record<ProjectTheme, (props: ArtProps) => JSX.Element> = {
  chat: OursGptArt,
  notes: OursNotesArt,
  voxel: SpiderxArt,
  film: GangstaEditsArt,
};

export function ProjectVisual({ theme, idPrefix }: { theme: ProjectTheme; idPrefix: string }) {
  const Art = visuals[theme];
  return <Art idPrefix={idPrefix} />;
}
