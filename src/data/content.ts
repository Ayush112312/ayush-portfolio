export type SocialKey = 'instagram' | 'youtube' | 'github';

export interface SocialLink {
  key: SocialKey;
  label: string;
  handle: string;
  href: string;
  note: string;
}

/**
 * Placeholder contact details — swap these for Ayush's real profiles before launch.
 * Project live URLs that are still unknown use the reserved `.example` TLD on purpose
 * so they are clearly marked as placeholders. GANGSTA EDITZ points to its real
 * YouTube channel.
 */
export const site = {
  name: 'Ayushman Giri',
  shortName: 'Ayush',
  role: 'Creative Developer & Visual Storyteller',
  email: 'hello@ayushman.dev',
  socials: [
    {
      key: 'instagram',
      label: 'Instagram',
      handle: '@your-handle',
      href: 'https://instagram.com/your-handle',
      note: 'Edits, frames & behind the scenes',
    },
    {
      key: 'youtube',
      label: 'YouTube',
      handle: '@your-handle',
      href: 'https://youtube.com/@your-handle',
      note: 'Video work & creative experiments',
    },
    {
      key: 'github',
      label: 'GitHub',
      handle: 'your-handle',
      href: 'https://github.com/your-handle',
      note: 'Code, prototypes & open experiments',
    },
  ] satisfies SocialLink[],
} as const;

export const navLinks = [
  { id: 'work', label: 'Work', index: '01' },
  { id: 'about', label: 'About', index: '02' },
  { id: 'showcase', label: 'Showcase', index: '03' },
  { id: 'journey', label: 'Journey', index: '04' },
  { id: 'contact', label: 'Contact', index: '05' },
] as const;

export const marqueeItems = [
  'Web Development',
  'Motion Graphics',
  'Video Editing',
  'UI/UX Design',
  'Creative Technology',
  'Thumbnail Design',
  'AI-Assisted Development',
] as const;

export const interests = [
  {
    title: 'Web Development',
    note: 'Building fast, expressive experiences for the browser.',
  },
  {
    title: 'Video Editing',
    note: 'Finding the story in the cut, the beat and the silence.',
  },
  {
    title: 'Motion Graphics',
    note: 'Giving type and ideas a sense of rhythm and movement.',
  },
  {
    title: 'UI/UX Design',
    note: 'Shaping interfaces that feel intuitive, clear and human.',
  },
  {
    title: 'Creative Technology',
    note: 'Exploring new tools as a way to tell better stories.',
  },
] as const;

export type SkillIcon =
  | 'code'
  | 'react'
  | 'aftereffects'
  | 'video'
  | 'motion'
  | 'thumbnail'
  | 'uiux'
  | 'ai';

export interface Skill {
  id: string;
  number: string;
  icon: SkillIcon;
  title: string;
  discipline: string;
  description: string;
  details: string;
}

export const skills: Skill[] = [
  {
    id: 'html-css-js',
    number: '01',
    icon: 'code',
    title: 'HTML, CSS & JavaScript',
    discipline: 'Front-end foundations',
    description:
      'Semantic, responsive interfaces built on clean fundamentals and close attention to the small details.',
    details: 'HTML5 · CSS3 · JavaScript',
  },
  {
    id: 'react',
    number: '02',
    icon: 'react',
    title: 'React & Modern Web',
    discipline: 'Front-end engineering',
    description:
      'Component-driven applications with smooth interactions, thoughtful structure and a focus on experience.',
    details: 'React · Hooks · Modern tooling',
  },
  {
    id: 'after-effects',
    number: '03',
    icon: 'aftereffects',
    title: 'After Effects',
    discipline: 'Motion & compositing',
    description:
      'Compositing, kinetic typography and motion-led visuals that give ideas a real sense of timing.',
    details: 'Compositing · Keyframes · Kinetic type',
  },
  {
    id: 'video-editing',
    number: '04',
    icon: 'video',
    title: 'Video Editing',
    discipline: 'Post-production',
    description:
      'Finding the story in the footage — pacing, rhythm, colour and sound working together as one.',
    details: 'Cuts · Pacing · Colour · Sound',
  },
  {
    id: 'motion-graphics',
    number: '05',
    icon: 'motion',
    title: 'Motion Graphics',
    discipline: 'Visual motion',
    description:
      'Animated type, title cards and visual identities designed to move with intention, not just for effect.',
    details: 'Titles · Transitions · Identities',
  },
  {
    id: 'thumbnail-design',
    number: '06',
    icon: 'thumbnail',
    title: 'Thumbnail Design',
    discipline: 'Visual communication',
    description:
      'Scroll-stopping concepts built on strong hierarchy, instant clarity and a little well-placed curiosity.',
    details: 'Composition · Typography · Concepting',
  },
  {
    id: 'ui-ux',
    number: '07',
    icon: 'uiux',
    title: 'UI/UX Design',
    discipline: 'Product design',
    description:
      'Interfaces that feel intuitive and look considered — from the first wireframe to a polished design system.',
    details: 'Wireframes · Prototypes · Design systems',
  },
  {
    id: 'ai-assisted',
    number: '08',
    icon: 'ai',
    title: 'AI-Assisted Development',
    discipline: 'Modern workflow',
    description:
      'Using AI as a creative collaborator to prototype faster, explore more directions and build smarter.',
    details: 'Prompting · Rapid prototyping · Iteration',
  },
];

export type ProjectTheme = 'chat' | 'notes' | 'voxel' | 'film';

export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  liveUrl: string;
  /** Optional link text — defaults to "Visit live site" when omitted. */
  liveLabel?: string;
  theme: ProjectTheme;
  overview: string;
  focus: string[];
  approach: string[];
}

export const projects: Project[] = [
  {
    id: 'oursgpt',
    number: '01',
    title: 'OURSGPT',
    category: 'AI · Conversational Interface',
    description:
      'An AI-powered chatbot experience with a modern conversational interface.',
    tags: ['AI', 'Web App', 'UI/UX', 'AI-Assisted Development'],
    liveUrl: 'https://oursgpt.example.com',
    theme: 'chat',
    overview:
      'OURSGPT is an exploration of how an AI assistant can feel less like a tool and more like a natural conversation. The goal was a calm, focused interface that keeps the prompt front and centre and makes the interaction feel effortless.',
    focus: [
      'A conversational interface with a clear message flow',
      'A prompt-first layout that keeps friction low',
      'A restrained visual language for a new AI product',
    ],
    approach: ['AI-assisted development', 'Interface design', 'Conversational UX'],
  },
  {
    id: 'oursnotes',
    number: '02',
    title: 'OURSNOTES',
    category: 'AI · Learning Platform',
    description:
      'An AI-powered study and learning platform designed to make studying easier.',
    tags: ['AI', 'Education', 'Product Design', 'Web App'],
    liveUrl: 'https://oursnotes.example.com',
    theme: 'notes',
    overview:
      'OURSNOTES takes the friction out of studying by bringing notes, explanations and revision help into one place. It is built for students who want to understand faster, not just read more.',
    focus: [
      'Turning dense notes into clear, digestible ideas',
      'A focused study workspace with less clutter',
      'Simple flows for asking follow-up questions',
    ],
    approach: ['Product thinking', 'UI/UX design', 'AI-assisted development'],
  },
  {
    id: 'spiderx',
    number: '03',
    title: 'SPIDERX',
    category: 'Minecraft · Community & Server',
    description:
      'A Minecraft server project with a custom gaming community and server ecosystem.',
    tags: ['Community', 'Gaming', 'Brand Identity', 'Server Project'],
    liveUrl: 'https://spiderx.example.com',
    theme: 'voxel',
    overview:
      'SPIDERX is a Minecraft server project with a custom gaming community and server ecosystem. It is a space for players to explore, compete and create stories together, supported by a distinct identity and a player-first experience.',
    focus: [
      'A distinct identity for the server and its community',
      'A welcoming, player-facing experience',
      'A visual world that stays true to the Minecraft spirit',
    ],
    approach: ['Community building', 'Brand identity', 'Creative direction'],
  },
  {
    id: 'gangsta-editZ',
    number: '04',
    title: 'GANGSTA EDITZ',
    category: 'Video · Creative Brand',
    description:
      'A creative video editing brand focused on cinematic edits and visual storytelling.',
    tags: ['Video Editing', 'Motion Graphics', 'Branding', 'Storytelling'],
    liveUrl: 'https://www.youtube.com/@GangstaEditz127',
    liveLabel: 'Visit YouTube channel',
    theme: 'film',
    overview:
      'GANGSTA EDITZ is a creative video editing brand centred on cinematic edits and visual storytelling. It is where rhythm, atmosphere and bold titles come together to turn ordinary clips into something with a point of view.',
    focus: [
      'Cinematic pacing and a strong sense of atmosphere',
      'Typography-led titles, transitions and motion',
      'A recognisable visual identity across every edit',
    ],
    approach: ['Video editing', 'Motion graphics', 'Brand identity'],
  },
];

export type ShowcaseCategory =
  | 'Video Edits'
  | 'Motion Graphics'
  | 'Thumbnails'
  | 'UI Designs'
  | 'Creative Experiments';

export interface ShowcaseItem {
  id: string;
  index: string;
  title: string;
  category: ShowcaseCategory;
  caption: string;
  art:
    | 'midnight-cut'
    | 'streets-in-motion'
    | 'kinetic-type'
    | 'orbit-ident'
    | 'the-setup'
    | 'unboxed'
    | 'pulse-finance'
    | 'studio-os'
    | 'signal-noise'
    | 'after-hours';
}

export const showcaseCategories: Array<'All' | ShowcaseCategory> = [
  'All',
  'Video Edits',
  'Motion Graphics',
  'Thumbnails',
  'UI Designs',
  'Creative Experiments',
];

export const showcaseItems: ShowcaseItem[] = [
  {
    id: 'midnight-cut',
    index: '01',
    title: 'Midnight Cut',
    category: 'Video Edits',
    caption: 'A slow-burn night sequence shaped by shadow, speed and sound.',
    art: 'midnight-cut',
  },
  {
    id: 'kinetic-type',
    index: '02',
    title: 'Kinetic Type',
    category: 'Motion Graphics',
    caption: 'A typographic study in weight, rhythm and negative space.',
    art: 'kinetic-type',
  },
  {
    id: 'pulse-finance',
    index: '03',
    title: 'Pulse Finance',
    category: 'UI Designs',
    caption: 'A dark finance dashboard concept focused on clarity at a glance.',
    art: 'pulse-finance',
  },
  {
    id: 'the-setup',
    index: '04',
    title: 'The Setup',
    category: 'Thumbnails',
    caption: 'A clean tech thumbnail concept built around one clear focal point.',
    art: 'the-setup',
  },
  {
    id: 'signal-noise',
    index: '05',
    title: 'Signal / Noise',
    category: 'Creative Experiments',
    caption: 'A generative grid study in order, interruption and emergence.',
    art: 'signal-noise',
  },
  {
    id: 'streets-in-motion',
    index: '06',
    title: 'Streets in Motion',
    category: 'Video Edits',
    caption: 'A punchy street reel cut to the bounce of the beat.',
    art: 'streets-in-motion',
  },
  {
    id: 'orbit-ident',
    index: '07',
    title: 'Orbit Ident',
    category: 'Motion Graphics',
    caption: 'A minimal brand ident built around one circling idea.',
    art: 'orbit-ident',
  },
  {
    id: 'unboxed',
    index: '08',
    title: 'Unboxed',
    category: 'Thumbnails',
    caption: 'Bold type and a product-first composition made for the feed.',
    art: 'unboxed',
  },
  {
    id: 'studio-os',
    index: '09',
    title: 'Studio OS',
    category: 'UI Designs',
    caption: 'A portfolio interface study exploring grids, type and calm motion.',
    art: 'studio-os',
  },
  {
    id: 'after-hours',
    index: '10',
    title: 'After Hours',
    category: 'Creative Experiments',
    caption: 'An editorial poster experiment in scale, tension and contrast.',
    art: 'after-hours',
  },
];

export interface JourneyStep {
  number: string;
  kicker: string;
  title: string;
  body: string;
}

export const journeySteps: JourneyStep[] = [
  {
    number: '01',
    kicker: 'The beginning',
    title: 'Curiosity, meet code.',
    body: 'It started with a simple question: how do websites actually work? I began with HTML, CSS and JavaScript, rebuilding pages I admired and learning by breaking things. That curiosity quickly turned into a habit of building.',
  },
  {
    number: '02',
    kicker: 'Moving pixels',
    title: 'Finding rhythm in motion.',
    body: 'Video editing pulled me toward storytelling. With After Effects and an eye for pacing, I started shaping cuts, titles and transitions, learning that timing can change how a story feels. GANGSTA EDITZ grew out of that love for cinematic edits.',
  },
  {
    number: '03',
    kicker: 'The bigger picture',
    title: 'Designing with intent.',
    body: 'The more I built, the more I cared about how things looked and felt. UI/UX and thumbnail design taught me to think about hierarchy, clarity and the first three seconds of attention. I also began exploring community-driven worlds like SPIDERX.',
  },
  {
    number: '04',
    kicker: 'What’s next',
    title: 'Building with AI, thoughtfully.',
    body: 'Today I work across code, design and motion, with AI as a creative collaborator. OURSGPT and OURSNOTES are explorations of how intelligent tools can feel simple, useful and human. I am still learning, still experimenting, and always up for the next idea.',
  },
];
