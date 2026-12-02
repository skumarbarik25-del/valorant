export interface OriginStage {
  id: string;
  phase: string;
  title: string;
  subtitle: string;
  description: string;
  detail: string;
  classification: string;
}

export const ORIGIN_STAGES: OriginStage[] = [
  {
    id: 'first-light',
    phase: 'PHASE 01',
    title: 'FIRST LIGHT',
    subtitle: 'The Cataclysm That Rewrote Reality',
    description:
      'A sudden, unexplained global event known as First Light struck Earth without warning. Massive energy surges reshaped cities, altered atmospheric physics, and left humanity standing at the edge of an unrecognizable new era.',
    detail:
      'Though the exact cause of First Light remains one of the Protocol’s deepest mysteries, its aftermath permanently intertwined human civilization with anomalous energy.',
    classification: 'OFFICIAL LORE // EVENT ZERO',
  },
  {
    id: 'radianite',
    phase: 'PHASE 02',
    title: 'DISCOVERY OF RADIANITE',
    subtitle: 'The Element That Powered a New World',
    description:
      'Emerging in the wake of First Light, Radianite—a volatile, hyper-dense crystalline substance—was discovered to hold nearly limitless clean energy. It rapidly replaced fossil fuels and transformed global technology.',
    detail:
      'Initially hailed as humanity’s salvation, Radianite’s unstable properties soon revealed dangerous side effects when mishandled or weaponized.',
    classification: 'OFFICIAL LORE // ELEMENT-R',
  },
  {
    id: 'radiants',
    phase: 'PHASE 03',
    title: 'EMERGENCE OF RADIANTS',
    subtitle: 'Humanity Evolved',
    description:
      'Exposure to First Light’s energy awakened extraordinary abilities in a small fraction of the human population. Known as Radiants, these individuals could bend wind, fire, shadow, life, and matter itself.',
    detail:
      'Feared by some and exploited by others, Radiants were forced to navigate a world unprepared for superhuman power.',
    classification: 'OFFICIAL LORE // HUMAN ANOMALIES',
  },
  {
    id: 'kingdom',
    phase: 'PHASE 04',
    title: 'RISE OF KINGDOM CORPORATION',
    subtitle: 'Monopoly Over the Future',
    description:
      'Kingdom Corporation seized control of Radianite extraction, refining, and global energy distribution. Within years, Kingdom’s infrastructure powered three-quarters of the planet—giving it unprecedented geopolitical influence.',
    detail:
      'Behind its clean-energy public image, Kingdom conducted classified experiments, covertly weaponizing Radianite and burying catastrophic accidents.',
    classification: 'OFFICIAL LORE // CORPORATE INTELLIGENCE',
  },
  {
    id: 'conflict',
    phase: 'PHASE 05',
    title: 'THE RADIANITE CONFLICTS',
    subtitle: 'Spikes, Incursions, and the Protocol',
    description:
      'When mysterious Spike devices began appearing at Radianite sites—stealing the mineral and tearing holes in space—nations could no longer contain the threat. In response, the secret VALORANT Protocol was formed to defend Earth from within and beyond.',
    detail:
      'What began as defense against Radianite theft soon revealed a staggering truth: the attackers were not aliens or terrorists, but mirror versions of themselves from Omega Earth.',
    classification: 'OFFICIAL LORE // PROTOCOL FORMATION',
  },
];

export interface TimelineEvent {
  id: string;
  era: string;
  yearLabel: string;
  title: string;
  category: 'Origin' | 'Protocol' | 'Omega Crisis' | 'Agent Ops';
  summary: string;
  details: string;
  keyFigures: string[];
  isTheory?: boolean;
}

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'tl-first-light',
    era: '01 // THE CATALYST',
    yearLabel: 'YEAR 0 (PRE-PROTOCOL)',
    title: 'First Light Strikes Earth',
    category: 'Origin',
    summary: 'An unprecedented global energy event reshapes Earth, birthing Radianite and awakening the first Radiants.',
    details:
      'Simultaneous anomalies erupted across the globe, leaving behind crystalline Radianite deposits and permanently altering the trajectory of human technology and biology.',
    keyFigures: ['Global Population', 'Early Radiants'],
  },
  {
    id: 'tl-kingdom-rise',
    era: '02 // CORPORATE HEGEMONY',
    yearLabel: 'YEARS 1–5 AFL',
    title: 'Kingdom Corporation Monopolizes Radianite',
    category: 'Origin',
    summary: 'Kingdom Corp establishes global dominance by controlling Radianite mining, refining, and energy grids.',
    details:
      'Operating under the banner of clean energy, Kingdom expands into defense, genetics, and covert spatial research—including the Everett-Linde and Icebox facilities.',
    keyFigures: ['Sabine Callas (Pre-Viper)', 'Klara Böhringer (Pre-Killjoy)'],
  },
  {
    id: 'tl-protocol-founded',
    era: '03 // THE SHADOW ALLIANCE',
    yearLabel: 'PROTOCOL FORMATION',
    title: 'Formation of the VALORANT Protocol',
    category: 'Protocol',
    summary: 'Brimstone and Viper establish a covert international task force to contain Radianite crises.',
    details:
      'Operating outside public jurisdiction, Brimstone (VP-01) and Viper (VP-02) recruit elite specialists and Radiants, beginning with Omen (VP-03), Killjoy (VP-04), Cypher (VP-05), Sova (VP-06), and Sage (VP-07).',
    keyFigures: ['Brimstone', 'Viper', 'Omen', 'Sage', 'Sova'],
  },
  {
    id: 'tl-venice',
    era: '04 // THE BREAKING POINT',
    yearLabel: 'ASCENT INCIDENT',
    title: 'The Venice Spike Detonation',
    category: 'Omega Crisis',
    summary: 'An Omega agent resembling Jett detonates a Spike in Venice, ripping an entire district into the sky.',
    details:
      'Pursued by Alpha’s Phoenix, the mirror Jett successfully activates a Spike. The resulting Radianite detonation suspends Venice’s Ascent district mid-air—proving the existence of hostile mirror operatives.',
    keyFigures: ['Phoenix', 'Jett', 'Omega Jett'],
  },
  {
    id: 'tl-omega-discovery',
    era: '05 // MIRROR REALITY',
    yearLabel: 'DUALITY PROTOCOL',
    title: 'Discovery of Omega Earth',
    category: 'Omega Crisis',
    summary: 'Alpha Protocol confirms that the Spike attackers hail from an alternate mirror Earth facing Radianite collapse.',
    details:
      'Through recovered Spike telemetry and Chamber’s Everett-Linde blueprints, Killjoy constructs an interdimensional teleporter. Alpha learns Omega Earth is stealing Radianite to survive its own ecological crisis.',
    keyFigures: ['Killjoy', 'Chamber', 'Neon', 'Viper'],
  },
  {
    id: 'tl-fade-blackmail',
    era: '06 // INTERNAL BREACH',
    yearLabel: 'BLACKMAIL FILES',
    title: 'Fade Breaches Protocol Intelligence',
    category: 'Agent Ops',
    summary: 'Turkish bounty hunter Fade exposes Protocol secrets before realizing Omega Earth abducted her target.',
    details:
      'After an Alpha strike team captures her in Istanbul, Fade learns the truth of the Omega conflict and joins as Agent 20.',
    keyFigures: ['Fade', 'Cypher', 'Sova', 'Brimstone'],
  },
  {
    id: 'tl-pearl-lotus',
    era: '07 // ACROSS THE RIFT',
    yearLabel: 'OMEGA INCURSIONS',
    title: 'Missions to Pearl & the Lost City of Flowers',
    category: 'Agent Ops',
    summary: 'Alpha agents cross into Omega Earth—infiltrating underwater Lisbon (Pearl) and ancient sites in India (Lotus).',
    details:
      'Alpha discovers that Omega citizens view Alpha as the villains, while ancient Radianite relics—like Harbor’s bracelet and Lotus’s Nexus—hint at a much older connection between worlds.',
    keyFigures: ['Harbor', 'Astra', 'Viper', 'Killjoy'],
  },
];

export interface StoryChapter {
  id: string;
  chapterNumber: string;
  title: string;
  subtitle: string;
  classification: string;
  summary: string;
  content: string[];
  image: string;
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'ch-1',
    chapterNumber: 'CHAPTER 01',
    title: 'THE SKY THAT SHATTERED',
    subtitle: 'When First Light rewrote the rules of human existence',
    classification: 'CONFIRMED LORE ARCHIVE',
    summary:
      'Before the Protocol, before the Spikes, there was a single blinding instant that divided history into Before and After.',
    image: '/images/first-light.jpg',
    content: [
      'No satellite predicted it. No seismic array registered its approach. On an ordinary morning across every continent, the atmosphere fractured with luminous energy—an event humanity would come to call First Light.',
      'In the weeks that followed, the world’s physics seemed subtly altered. Beneath scarred landscapes and fractured cities, survey teams unearthed dense, glowing deposits of a new element: Radianite. It burned cleaner than any fuel and held energy densities that defied conventional science.',
      'Yet the earth was not the only thing changed. Across the globe, ordinary people began manifesting impossible gifts—commanding wind, flame, shadow, and living crystal. Humanity had entered an age of Radiants, and the quiet world of yesterday was gone forever.',
    ],
  },
  {
    id: 'ch-2',
    chapterNumber: 'CHAPTER 02',
    title: 'SHADOWS IN THE MIRROR',
    subtitle: 'The day Alpha Earth realized its enemy wore its own face',
    classification: 'CONFIRMED LORE ARCHIVE',
    summary:
      'In the canals of Venice, a routine containment op turned into a revelation that shook the VALORANT Protocol to its core.',
    image: '/images/two-earths.svg',
    content: [
      'For months, the Protocol tracked mysterious Strike teams planting Spike devices at Kingdom Radianite depots. To the public, they were unseen terrorists. To Brimstone and Viper, their tactics were unsettlingly familiar.',
      'In Venice, Phoenix cornered a wind-wielding operative—only to stare into the eyes of Jett. Yet Alpha’s Jett was miles away. When the mirror operative triggered the Spike, an entire district of Venice was ripped upward into the sky, suspended in an eerie gravitational scar.',
      'The truth was undeniable: another Earth existed. Omega Earth—desperate, resource-starved, and willing to drain Alpha’s Radianite to keep its own world alive.',
    ],
  },
  {
    id: 'ch-3',
    chapterNumber: 'CHAPTER 03',
    title: 'THE KINGDOM PARADOX',
    subtitle: 'How a clean-energy savior built an empire on buried secrets',
    classification: 'CONFIRMED LORE ARCHIVE',
    summary:
      'Kingdom Corporation powers three-quarters of the planet—but every vault, collider, and deep-freeze facility hides a darker truth.',
    image: '/images/kingdom-facility.svg',
    content: [
      'Kingdom Corporation rose faster than any empire in history, promising a post-carbon utopia powered by Radianite. Its logos crowned skyscrapers from Seoul to Salvador.',
      'Behind closed blast doors, however, Kingdom’s divisions operated without oversight. In the Arctic tundra at Icebox, covert teams excavated ancient wreckage. In New Mexico, the Everett-Linde collider pushed dimensional boundaries until a catastrophic breach claimed dozens of lives.',
      'Even the VALORANT Protocol’s founders carry Kingdom’s scars. Sabine Callas—now Viper—once stood at the pinnacle of Kingdom science, before whatever happened to her and Omen turned her into a ghost fighting from the shadows.',
    ],
  },
  {
    id: 'ch-4',
    chapterNumber: 'CHAPTER 04',
    title: 'BEYOND THE PORTAL',
    subtitle: 'Stepping onto Omega Earth and questioning who the hero really is',
    classification: 'CONFIRMED LORE ARCHIVE',
    summary:
      'Crossing the dimensional bridge revealed that Omega Earth is not a wasteland of monsters—it is a mirror of people fighting to survive.',
    image: '/images/mission-ops.svg',
    content: [
      'Powered by Neon’s bioelectric surge and Killjoy’s engineering, Alpha Protocol finally crossed the threshold into Omega Earth. What they found in the domed, underwater city of Pearl defied every briefing.',
      'On Omega Earth, the VALORANT Legion are celebrated public heroes—defending a world ravaged by climate collapse and Radianite scarcity. To Omega’s citizens, Alpha agents are the invaders.',
      'Now, with ancient Astra-linked relics awakening in the Lost City of Flowers and syndicates like the Scions of Hourglass moving in the dark, the Protocol faces a war where survival on one Earth may mean ruin on the other.',
    ],
  },
];
