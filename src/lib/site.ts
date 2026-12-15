export const SITE = {
  name: 'TownOracle',
  url: 'https://www.townoracle.ai',
  tagline: 'Civic intelligence, rooted in community.',
  description:
    'TownOracle turns what residents see and what public data shows into forecasts local leaders can act on. Built on Florida’s Gulf Coast for small towns and special districts.',
  ogImage: '/og-default.png',
  legalEntity: 'Good Samaritan Institute Inc.',
  dba: 'MyFL.ai',
  address: { street: '45 Point Preserve Way', city: 'Santa Rosa Beach', region: 'FL', postalCode: '32459', country: 'US' },
  gcBadgeUrl:
    'https://goodcombinator.ai/govtech?utm_source=standalone_site&utm_medium=referral&utm_campaign=ecosystem_consolidation&utm_content=townoracle.ai',
  gptUrl: 'https://chatgpt.com/g/g-fsp7GQUFz-townoracle-ai-gpt',
  video: {
    id: 'Z8FW8J27lAg',
    title: 'Building Intelligence, One Block at a Time',
    duration: 'PT2M40S',
    durationLabel: '2:40',
    uploadDate: '2026-12-14',
    embedUrl: 'https://www.youtube-nocookie.com/embed/Z8FW8J27lAg?rel=0&cc_load_policy=1&autoplay=1',
    thumbnailUrl: 'https://i.ytimg.com/vi/Z8FW8J27lAg/hqdefault.jpg',
    pageUrl: 'https://goodcombinator.ai/videos/building-intelligence-one-block-at-a-time',
    caption:
      'Doug Liles walks through how Good Combinator builds AI from tested, reusable blocks, so every new public-service project starts where the last one succeeded.',
    voiceNote: 'Narration uses an AI clone of Doug Liles’s voice, made with his consent.',
  },
};

/** TODO(CONFIRM) boxes show unless HIDE_TODOS=true is set at build time (set it in Vercel at DNS cutover). */
export const SHOW_TODOS = process.env.HIDE_TODOS !== 'true';

export const NAV = [
  { href: '/how-it-works', label: 'How it works' },
  {
    href: '/solutions',
    label: 'Solutions',
    children: [
      { href: '/solutions/government', label: 'Local governments and special districts' },
      { href: '/solutions/residents', label: 'Residents' },
      { href: '/solutions/partners', label: 'Local partners' },
    ],
  },
  { href: '/projects', label: 'Projects' },
  { href: '/learn', label: 'Learn' },
  { href: '/about', label: 'About' },
];
