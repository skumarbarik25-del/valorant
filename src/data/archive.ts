export type ArchiveCategory =
  | 'Agent Files'
  | 'Kingdom Research'
  | 'Radianite Intel'
  | 'Alpha & Omega'
  | 'Mission Reports';

export interface ArchiveFile {
  id: string;
  code: string;
  title: string;
  category: ArchiveCategory;
  clearance: 'LEVEL 2' | 'LEVEL 3' | 'OMEGA-CLEARANCE' | 'REDACTED';
  verification: 'CONFIRMED LORE' | 'UNVERIFIED THEORY' | 'FAN-MADE BONUS';
  locked: boolean;
  summary: string;
  body: string;
  tags: string[];
}

export const ARCHIVE_FILES: ArchiveFile[] = [
  {
    id: 'arch-01',
    code: 'DOC-VP-001',
    title: 'PROTOCOL CHARTER // FOUNDATION DIRECTIVE',
    category: 'Agent Files',
    clearance: 'LEVEL 3',
    verification: 'CONFIRMED LORE',
    locked: false,
    summary: 'Founding operational mandate signed by Brimstone (VP-01) and Viper (VP-02).',
    body: 'Following the escalation of Radianite-related anomalies and corporate cover-ups, the VALORANT Protocol operates above national jurisdictions. Primary directives: (1) Contain Spike incursions, (2) Safeguard Radianite reserves, (3) Recruit and train Radiants away from Kingdom exploitation.',
    tags: ['Brimstone', 'Viper', 'Protocol', 'Charter'],
  },
  {
    id: 'arch-02',
    code: 'KNG-EVL-044',
    title: 'EVERETT-LINDE COLLIDER INCIDENT REPORT',
    category: 'Kingdom Research',
    clearance: 'OMEGA-CLEARANCE',
    verification: 'CONFIRMED LORE',
    locked: true,
    summary: 'Post-incident analysis of the New Mexico facility collapse orchestrated by Chamber.',
    body: 'DECRYPTED LOG: Twin-universe synchronization at Everett-Linde reached critical resonance before intentional sabotage by Vincent Fabron (Alpha) and his Omega counterpart. While the public record lists an industrial accident, the surviving schematics directly enabled Killjoy’s Alpha-Omega teleporter.',
    tags: ['Kingdom', 'Chamber', 'Everett-Linde', 'Fracture'],
  },
  {
    id: 'arch-03',
    code: 'RAD-ELM-009',
    title: 'RADIANITE VOLATILITY & SPIKE MECHANICS',
    category: 'Radianite Intel',
    clearance: 'LEVEL 2',
    verification: 'CONFIRMED LORE',
    locked: false,
    summary: 'Technical brief on how Omega Spikes extract and compress Radianite.',
    body: 'A Spike does not merely detonate—it generates a localized spatial compression field that extracts pure Radianite from the surrounding crust and teleports it across dimensional boundaries. If uninterrupted, the spatial tear permanently warps local gravity, as observed in Venice.',
    tags: ['Radianite', 'Spike', 'Physics', 'Killjoy'],
  },
  {
    id: 'arch-04',
    code: 'DUAL-002',
    title: 'OMEGA EARTH RESOURCE COLLAPSE ASSESSMENT',
    category: 'Alpha & Omega',
    clearance: 'LEVEL 3',
    verification: 'CONFIRMED LORE',
    locked: false,
    summary: 'Intelligence briefing on why Omega Legion targets Alpha Earth.',
    body: 'Reconnaissance in Lisbon (Pearl) confirms Omega Earth suffered severe environmental degradation and Radianite depletion. Omega’s VALORANT Legion is publicly funded and celebrated as planetary saviors—creating a tragic zero-sum conflict between two versions of humanity.',
    tags: ['Omega', 'Alpha', 'Pearl', 'Duality'],
  },
  {
    id: 'arch-05',
    code: 'THEORY-FL-00',
    title: 'HYPOTHESIS: ORIGIN OF FIRST LIGHT & ASTRAL NEXUS',
    category: 'Radianite Intel',
    clearance: 'REDACTED',
    verification: 'UNVERIFIED THEORY',
    locked: true,
    summary: 'Speculative theory linking First Light to ancient Guardian relics like Lotus.',
    body: '[UNVERIFIED PROTOCOL THEORY] Because the Lotus Nexus in India and Astra’s cosmic artifacts predate First Light by millennia, some Protocol analysts theorize First Light was not an accident—but a dormant planetary network re-awakening simultaneously across Alpha and Omega Earths. No official confirmation exists.',
    tags: ['Theory', 'First Light', 'Lotus', 'Astra'],
  },
  {
    id: 'arch-06',
    code: 'OMN-BIO-03',
    title: 'SUBJECT VP-03 // RECONSTRUCTION LOGS',
    category: 'Agent Files',
    clearance: 'REDACTED',
    verification: 'CONFIRMED LORE',
    locked: true,
    summary: 'Medical and psychological observations on Omen’s fractured cellular state.',
    body: 'DECRYPTED LOG: Subject VP-03 exhibits no stable biological form, persisting through concentrated shadow-radiant cohesion. Fragments of memory reference Dr. Sabine Callas and an assassination contract tied to the Scions of Hourglass. Full pre-incident identity remains unrecoverable.',
    tags: ['Omen', 'Viper', 'Hourglass', 'Classified'],
  },
  {
    id: 'arch-07',
    code: 'OP-LOG-20',
    title: 'ISTANBUL EXTRACTION // FADE DOSSIER',
    category: 'Mission Reports',
    clearance: 'LEVEL 2',
    verification: 'CONFIRMED LORE',
    locked: false,
    summary: 'After-action summary of the operation that brought Fade into the Protocol.',
    body: 'Strike team encountered heavy nightmare-induced disorientation in Istanbul. Cypher’s network was breached prior to deployment, forcing manual comms. Subject surrendered upon viewing evidence of Omega involvement.',
    tags: ['Fade', 'Istanbul', 'Cypher', 'Sova'],
  },
  {
    id: 'arch-08',
    code: 'FAN-SIM-ARCHIVE',
    title: 'SIMULATION: HARMONIC CONVERGENCE SCENARIO',
    category: 'Alpha & Omega',
    clearance: 'LEVEL 2',
    verification: 'FAN-MADE BONUS',
    locked: false,
    summary: 'Fictional fan-created contingency simulation exploring peaceful Alpha-Omega cooperation.',
    body: '[FAN-MADE BONUS CONTENT] Tactical projection modeling a hypothetical truce where Killjoy (Alpha) and her Omega counterpart synchronize Radianite synthesis rather than extraction—preventing future Spike detonations.',
    tags: ['Fan-Made', 'Simulation', 'Killjoy', 'Truce'],
  },
];
