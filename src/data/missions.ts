export interface Mission {
  id: string;
  chapter: string;
  code: string;
  title: string;
  location: string;
  canonStatus: 'OFFICIAL LORE' | 'FAN-MADE BONUS MISSION';
  agentsInvolved: string[];
  objective: string;
  summary: string;
  importantEvents: string[];
  artwork: string;
}

export const MISSIONS: Mission[] = [
  {
    id: 'op-venice',
    chapter: 'CHAPTER I // DUALITY',
    code: 'OP-ASCENT-01',
    title: 'THE VENICE INCURSION',
    location: 'Venice, Italy (Alpha Earth)',
    canonStatus: 'OFFICIAL LORE',
    agentsInvolved: ['Phoenix', 'Jett', 'Omega Jett'],
    objective: 'Intercept hostile Spike courier and prevent Radianite extraction.',
    summary:
      'Alpha Protocol deployed Phoenix to stop an unidentified operative carrying a Spike through Venice. The pursuit ended in shock when the attacker revealed Jett’s exact face—before detonating the Spike and lifting an entire district skyward.',
    importantEvents: [
      'Phoenix confronts Omega Jett face-to-face on Venetian rooftops.',
      'First confirmed Spike detonation in a major European urban center.',
      'Creation of the suspended Ascent anomaly—proving Omega Earth’s existence.',
    ],
    artwork: '/images/first-light.jpg',
  },
  {
    id: 'op-bind',
    chapter: 'CHAPTER I // DUALITY',
    code: 'OP-RABAT-02',
    title: 'DEFENSE OF KINGDOM MOROCCO',
    location: 'Rabat, Morocco (Alpha Earth)',
    canonStatus: 'OFFICIAL LORE',
    agentsInvolved: ['Viper', 'Killjoy', 'Phoenix', 'Cypher'],
    objective: 'Defend Kingdom’s Radianite refinery from an Omega Legion Spike assault.',
    summary:
      'Omega strike teams targeted Kingdom’s massive desert refinery in Rabat. Using Killjoy’s newly calibrated defusal tech and Viper’s chemical containment, Alpha agents halted the extraction and recovered crucial Spike telemetry.',
    importantEvents: [
      'Killjoy’s Spike defuser successfully neutralizes an active Omega Spike.',
      'Alpha confirms Omega operatives are using identical Protocol tactics.',
      'Rabat local resistance tensions escalate against Kingdom Corp.',
    ],
    artwork: '/images/kingdom-facility.svg',
  },
  {
    id: 'op-istanbul',
    chapter: 'CHAPTER II // BLACKMAIL',
    code: 'OP-NIGHTMARE-04',
    title: 'OPERATION ISTANBUL',
    location: 'Istanbul, Turkey (Alpha Earth)',
    canonStatus: 'OFFICIAL LORE',
    agentsInvolved: ['Sova', 'Cypher', 'Neon', 'Chamber', 'Fade'],
    objective: 'Locate and neutralize the blackmailer known as Fade.',
    summary:
      'After an unknown Radiant compromised Protocol communications and threatened to leak classified dossiers, a five-agent Alpha strike team tracked Fade to Istanbul. The confrontation revealed that Omega—not Alpha—had abducted her target.',
    importantEvents: [
      'Fade’s nightmare powers incapacitate multiple Alpha operatives during the ambush.',
      'Interrogation reveals Omega Legion’s involvement in the abduction.',
      'Fade agrees to join the VALORANT Protocol as Agent 20.',
    ],
    artwork: '/images/hero-protocol.jpg',
  },
  {
    id: 'op-pearl',
    chapter: 'CHAPTER III // CROSSOVER',
    code: 'OP-LISBON-07',
    title: 'CROSSING TO PEARL',
    location: 'Lisbon, Omega Earth',
    canonStatus: 'OFFICIAL LORE',
    agentsInvolved: ['Killjoy', 'Neon', 'Viper', 'Astra'],
    objective: 'Infiltrate Omega Earth’s underwater dome city and gather intelligence.',
    summary:
      'Using the Everett-Linde teleporter powered by Neon, Alpha operatives crossed into Omega Earth for the first time. Inside the geo-domed city of Pearl, they discovered a society struggling against ecological collapse—where Omega’s Legion are hailed as heroes.',
    importantEvents: [
      'First successful Alpha-to-Omega personnel transit.',
      'Discovery of Omega comic books, statues, and propaganda celebrating Omega Agents.',
      'Alpha realizes Omega’s Radianite raids are driven by planetary survival.',
    ],
    artwork: '/images/two-earths.svg',
  },
  {
    id: 'op-lotus',
    chapter: 'CHAPTER III // CROSSOVER',
    code: 'OP-WESTERN-GHATS-09',
    title: 'THE LOST CITY OF FLOWERS',
    location: 'Western Ghats, India (Omega Earth)',
    canonStatus: 'OFFICIAL LORE',
    agentsInvolved: ['Harbor', 'Astra', 'Killjoy', 'Brimstone'],
    objective: 'Secure the ancient Radianite Nexus before Omega forces weaponize it.',
    summary:
      'Guided by Harbor’s ancient bracelet artifact and Astra’s astral readings, Alpha entered an ancient subterranean temple in Omega’s Western Ghats—uncovering prehistoric Radianite doors that predate First Light.',
    importantEvents: [
      'Confirmation that Radianite relics existed millennia before First Light.',
      'Harbor’s artifact unlocks the central Nexus chamber.',
      'Rising concern over ancient astral entities tied to the Guardians.',
    ],
    artwork: '/images/mission-ops.svg',
  },
  {
    id: 'op-fan-eclipse',
    chapter: 'BONUS // NON-CANON ARCHIVE',
    code: 'FAN-SIM-99',
    title: 'PROTOCOL ECLIPSE: ZERO-POINT',
    location: 'Sub-Arctic Rift Sector (Fictional)',
    canonStatus: 'FAN-MADE BONUS MISSION',
    agentsInvolved: ['Omen', 'Iso', 'Vyse', 'Clove'],
    objective: 'Contain a rogue Scions of Hourglass dimensional stabilizer.',
    summary:
      '[FICTIONAL BONUS CONTENT] A fan-authored tactical scenario: When remnants of the Scions of Hourglass attempt to sever the Alpha-Omega bridge using an unstable Radianite core, Omen and Iso lead an infiltration alongside Vyse and Clove.',
    importantEvents: [
      '[Non-Canon] Vyse isolates the facility’s automated defenses with liquid metal.',
      '[Non-Canon] Iso traps the syndicate commander inside a Kill Contract duel.',
      '[Non-Canon] Omen recovers a fragmented memory log from before his transformation.',
    ],
    artwork: '/images/hero-protocol.jpg',
  },
];
