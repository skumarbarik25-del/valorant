export type AgentRole = 'Duelist' | 'Initiator' | 'Controller' | 'Sentinel';

export interface AgentAbility {
  key: string;
  name: string;
  description: string;
}

export interface AgentConnection {
  agentName: string;
  relation: string;
}

export interface AgentProfile {
  id: string;
  protocolNumber: string;
  name: string;
  realName: string;
  nationality: string;
  role: AgentRole;
  radiantStatus: 'Radiant' | 'Radianite-Tech' | 'Classified';
  accentColor: string;
  tagline: string;
  shortBio: string;
  backgroundStory: string;
  abilities: AgentAbility[];
  connections: AgentConnection[];
}

export const AGENTS: AgentProfile[] = [
  {
    id: 'jett',
    protocolNumber: 'VP-09',
    name: 'Jett',
    realName: 'Sunwoo Han',
    nationality: 'South Korea',
    role: 'Duelist',
    radiantStatus: 'Radiant',
    accentColor: '#38bdf8',
    tagline: 'Aerokinetic Wind-Walker',
    shortBio:
      'Representing South Korea, Jett’s agile and evasive fighting style lets her take risks no one else can. She runs circles around every skirmish, cutting enemies before they even know what hit them.',
    backgroundStory:
      'Formerly a chef in Seoul before her Radiant powers awakened, Sunwoo Han was implicated in a catastrophic wind-related incident in Venice (Ascent) when her Omega Earth counterpart detonated a Spike. Recruited into the VALORANT Protocol, she now fights to clear her name and master her aerokinetic abilities.',
    abilities: [
      { key: 'C', name: 'Cloudburst', description: 'Throws a projectile that expands into a brief vision-blocking cloud of fog on impact.' },
      { key: 'Q', name: 'Updraft', description: 'Propels Jett high into the air using a sudden burst of wind.' },
      { key: 'E', name: 'Tailwind', description: 'Activates a wind charge allowing a rapid directional dash.' },
      { key: 'X', name: 'Blade Storm', description: 'Equips highly accurate throwing knives that recharge on eliminating an enemy.' },
    ],
    connections: [
      { agentName: 'Phoenix', relation: 'Close tactical sparring partner and rival-friend on field ops.' },
      { agentName: 'Raze', relation: 'Frequent collaborator during high-tempo assault deployments.' },
      { agentName: 'Omega Jett', relation: 'Mirror counterpart responsible for the Venice Ascent Spike detonation.' },
    ],
  },
  {
    id: 'phoenix',
    protocolNumber: 'VP-08',
    name: 'Phoenix',
    realName: 'Jamie Adeyemi',
    nationality: 'United Kingdom',
    role: 'Duelist',
    radiantStatus: 'Radiant',
    accentColor: '#f97316',
    tagline: 'Pyrokinetic Frontline Star',
    shortBio:
      'Hailing from London, Phoenix’s star power shines through in his fighting style, igniting the battlefield with flash and flare. Whether he’s got backup or not, he’ll rush into a fight on his own terms.',
    backgroundStory:
      'Raised in Peckham, London, Jamie Adeyemi attended a performing arts school before a fire incident revealed his pyrokinetic Radiant gift. Brought into the Protocol early on, Phoenix was among the first Alpha agents to witness an Omega counterpart firsthand in Venice.',
    abilities: [
      { key: 'C', name: 'Blaze', description: 'Creates a wall of flame that blocks vision and damages enemies passing through.' },
      { key: 'Q', name: 'Curveball', description: 'Throws a curving flare orb that detonates and blinds anyone looking at it.' },
      { key: 'E', name: 'Hot Hands', description: 'Hurls a fireball that explodes into a lingering fire zone, healing Phoenix.' },
      { key: 'X', name: 'Run It Back', description: 'Marks his current location; if eliminated during the window, he respawns at the mark.' },
    ],
    connections: [
      { agentName: 'Jett', relation: 'Pursued Omega Jett across Venice during the Ascent crisis.' },
      { agentName: 'Sage', relation: 'Relies on Sage’s guidance to temper his impulsive frontline instincts.' },
      { agentName: 'Sova', relation: 'Regular recon-and-entry duo on Alpha reconnaissance missions.' },
    ],
  },
  {
    id: 'sage',
    protocolNumber: 'VP-07',
    name: 'Sage',
    realName: 'Ling Ying Wei',
    nationality: 'China',
    role: 'Sentinel',
    radiantStatus: 'Radiant',
    accentColor: '#2dd4bf',
    tagline: 'Geomantic Life-Shaper',
    shortBio:
      'The stronghold of China, Sage creates safety for herself and her team wherever she goes. Able to revive fallen friends and stave off aggressive pushes, she provides a calm center to a hellish fight.',
    backgroundStory:
      'A monk and Radiant healer whose abilities draw upon life-giving Radianite crystals, Ling Ying Wei serves as the moral compass and Radiant training lead of the VALORANT Protocol. She mentors newly awakened Radiants to control their powers responsibly.',
    abilities: [
      { key: 'C', name: 'Barrier Orb', description: 'Conjures a solid crystalline wall that fortifies choke points.' },
      { key: 'Q', name: 'Slow Orb', description: 'Throws an orb that breaks into a slowing field upon hitting the ground.' },
      { key: 'E', name: 'Healing Orb', description: 'Channels Radianite energy to restore health to an ally or herself.' },
      { key: 'X', name: 'Resurrection', description: 'Targets a fallen ally and restores them to full life.' },
    ],
    connections: [
      { agentName: 'Omen', relation: 'Shares a deep, uneasy history regarding the limits of life and death.' },
      { agentName: 'Viper', relation: 'Clashes philosophically over ethics, yet respects her scientific mind.' },
      { agentName: 'Reyna', relation: 'Tense dynamic over how Radiant power should be used.' },
    ],
  },
  {
    id: 'omen',
    protocolNumber: 'VP-03',
    name: 'Omen',
    realName: 'CLASSIFIED // UNKNOWN',
    nationality: 'Unknown',
    role: 'Controller',
    radiantStatus: 'Radiant',
    accentColor: '#6366f1',
    tagline: 'Phantom of Fractured Memory',
    shortBio:
      'A phantom of a memory, Omen hunts in the shadows. He renders enemies blind, teleports across the field, then lets paranoia take hold as his foe scrambles to learn where he might strike next.',
    backgroundStory:
      'Once human, Omen was torn apart in a catastrophic Radianite-linked incident connected to Sabine Callas (Viper) and the shadowy syndicate known as the Scions of Hourglass. Bound together by sheer will and shadow energy, he seeks answers to his shattered past.',
    abilities: [
      { key: 'C', name: 'Shrouded Step', description: 'Channels shadow energy to teleport a short distance.' },
      { key: 'Q', name: 'Paranoia', description: 'Fires a shadow projectile through walls that nearsights and deafens targets.' },
      { key: 'E', name: 'Dark Cover', description: 'Casts a long-range shadow sphere that obscures sightlines.' },
      { key: 'X', name: 'From the Shadows', description: 'Teleports anywhere on the tactical map as a spectral shade.' },
    ],
    connections: [
      { agentName: 'Viper', relation: 'Deeply linked to his transformation; she knows fragments of who he was.' },
      { agentName: 'Sage', relation: 'Questions whether his existence defies the natural order she protects.' },
      { agentName: 'Iso', relation: 'Crossed paths with the Scions of Hourglass syndicate in Omen’s past.' },
    ],
  },
  {
    id: 'sova',
    protocolNumber: 'VP-06',
    name: 'Sova',
    realName: 'Sasha Novikov',
    nationality: 'Russia',
    role: 'Initiator',
    radiantStatus: 'Radianite-Tech',
    accentColor: '#60a5fa',
    tagline: 'Tundra Hunter & Scout',
    shortBio:
      'Born from the eternal winter of Russia’s tundra, Sova tracks, finds, and eliminates enemies with ruthless efficiency and precision. His custom bow and incredible scouting abilities ensure that even if you run, you cannot hide.',
    backgroundStory:
      'An elite marksman and tracker from Severomorsk, Sasha Novikov lost his right eye in the line of duty and replaced it with a cybernetic ocular prosthetic. Sova was one of the earliest agents to investigate the dimensional rifts leading to Omega Earth.',
    abilities: [
      { key: 'C', name: 'Owl Drone', description: 'Deploys a pilotable recon drone that fires tagging darts.' },
      { key: 'Q', name: 'Shock Bolt', description: 'Fires an explosive arrow that emits a damaging static pulse.' },
      { key: 'E', name: 'Recon Bolt', description: 'Launches a sonar arrow that reveals enemy positions within line of sight.' },
      { key: 'X', name: 'Hunter’s Fury', description: 'Fires up to three wall-piercing energy blasts across the map.' },
    ],
    connections: [
      { agentName: 'Cypher', relation: 'Complementary intelligence gatherers—field recon meets digital surveillance.' },
      { agentName: 'Fade', relation: 'Initially distrusted her methods, now coordinates on threat tracking.' },
      { agentName: 'Phoenix', relation: 'Trusted vanguard partner during high-risk extractions.' },
    ],
  },
  {
    id: 'reyna',
    protocolNumber: 'VP-10',
    name: 'Reyna',
    realName: 'Zyanya Mondragón',
    nationality: 'Mexico',
    role: 'Duelist',
    radiantStatus: 'Radiant',
    accentColor: '#c026d3',
    tagline: 'Empress of Soul-Harvesting',
    shortBio:
      'Forged in the heart of Mexico, Reyna dominates single combat, popping off with each kill she scores. Her capability is only limited by her raw skill, making her highly dependent on performance.',
    backgroundStory:
      'After a tragic incident involving Kingdom Corporation’s Radianite operations left her younger sister Lucia in critical condition, Reyna developed a fierce hatred for non-Radiants and corporate exploitation. She operates a sanctuary for vulnerable Radiants while serving the Protocol on her own terms.',
    abilities: [
      { key: 'C', name: 'Leer', description: 'Casts an ethereal eye that nearsights all enemies looking at it.' },
      { key: 'Q', name: 'Devour', description: 'Consumes a Soul Orb left by a defeated foe to rapidly heal.' },
      { key: 'E', name: 'Dismiss', description: 'Consumes a Soul Orb to become briefly intangible and reposition.' },
      { key: 'X', name: 'Empress', description: 'Enters a frenzy state boosting firing speed, reload, and combat sustain.' },
    ],
    connections: [
      { agentName: 'Viper', relation: 'Reluctant alliance; Viper helps sustain Reyna’s sister Lucia.' },
      { agentName: 'Killjoy', relation: 'Distrusts Killjoy’s Kingdom background and Radianite weaponry.' },
      { agentName: 'Sage', relation: 'Ideological tension over Radiant supremacy versus harmony.' },
    ],
  },
  {
    id: 'killjoy',
    protocolNumber: 'VP-04',
    name: 'Killjoy',
    realName: 'Klara Böhringer',
    nationality: 'Germany',
    role: 'Sentinel',
    radiantStatus: 'Radianite-Tech',
    accentColor: '#eab308',
    tagline: 'Radianite Engineering Prodigy',
    shortBio:
      'The genius of Germany, Killjoy secures the battlefield with ease using her arsenal of inventions. If the damage from her gear doesn’t stop her enemies, her robots’ debuff will help make short work of them.',
    backgroundStory:
      'A former prodigy in Kingdom Corporation’s R&D division before becoming disillusioned with their secrecy, Klara Böhringer was recruited as Agent 04. She engineered the Protocol’s Spike defusal tech and the interdimensional teleporter to Omega Earth.',
    abilities: [
      { key: 'C', name: 'Nanoswarm', description: 'Throws a covert grenade that deploys a damaging swarm of nanobots.' },
      { key: 'Q', name: 'Alarmbot', description: 'Deploys a stealth bot that hunts nearby foes and applies Vulnerable.' },
      { key: 'E', name: 'Turret', description: 'Places an automated 180-degree sentry turret that tracks targets.' },
      { key: 'X', name: 'Lockdown', description: 'Deploys a pulse device that detains all enemies within its massive radius.' },
    ],
    connections: [
      { agentName: 'Raze', relation: 'Close partner and co-creator of several chaotic tech prototypes.' },
      { agentName: 'Brimstone', relation: 'Serves as the Protocol’s chief technical architect under his command.' },
      { agentName: 'Chamber', relation: 'Suspicious of his hidden motives around the Omega teleporter.' },
    ],
  },
  {
    id: 'raze',
    protocolNumber: 'VP-11',
    name: 'Raze',
    realName: 'Tayane Alves',
    nationality: 'Brazil',
    role: 'Duelist',
    radiantStatus: 'Radianite-Tech',
    accentColor: '#f59e0b',
    tagline: 'Salvador Explosives Specialist',
    shortBio:
      'Raze explodes out of Brazil with her big personality and big guns. With her blunt-force-trauma playstyle, she excels at flushing entrenched enemies and clearing tight spaces with a generous dose of “boom.”',
    backgroundStory:
      'Born in Salvador, Bahia, Tayane Alves led a spirited resistance against Kingdom Corporation’s aggressive Radianite extraction in her home city. Bringing improvised ordnance and boundless energy, she keeps Protocol morale high even in dire missions.',
    abilities: [
      { key: 'C', name: 'Boom Bot', description: 'Deploys a wheeled explosive robot that locks onto enemies in its path.' },
      { key: 'Q', name: 'Blast Pack', description: 'Throws a satchel charge that propels Raze or damages nearby foes.' },
      { key: 'E', name: 'Paint Shells', description: 'Throws a cluster grenade that splits into secondary sub-munitions.' },
      { key: 'X', name: 'Showstopper', description: 'Fires a high-impact rocket launcher dealing massive area damage.' },
    ],
    connections: [
      { agentName: 'Killjoy', relation: 'Closest confidante and partner inside the Protocol.' },
      { agentName: 'Jett', relation: 'High-mobility strike teammate.' },
      { agentName: 'Neon', relation: 'High-energy friend who matches her fast-paced lifestyle.' },
    ],
  },
  {
    id: 'cypher',
    protocolNumber: 'VP-05',
    name: 'Cypher',
    realName: 'Amir El Amari',
    nationality: 'Morocco',
    role: 'Sentinel',
    radiantStatus: 'Radianite-Tech',
    accentColor: '#94a3b8',
    tagline: 'One-Man Surveillance Network',
    shortBio:
      'The Moroccan information broker, Cypher is a one-man surveillance network who keeps tabs on the enemy’s every move. No secret is safe. No maneuver goes unseen. Cypher is always watching.',
    backgroundStory:
      'Hailing from Rabat, Morocco, Amir El Amari lost his family amidst corporate and Radianite-fueled conflict. Concealing his face behind a neural-linked mask, he trades in secrets and protects the Protocol’s blind spots—while guarding his own.',
    abilities: [
      { key: 'C', name: 'Trapwire', description: 'Places a covert tripwire between two surfaces that tethers and reveals foes.' },
      { key: 'Q', name: 'Cyber Cage', description: 'Tosses a zone that blocks vision and emits an audio cue when crossed.' },
      { key: 'E', name: 'Spycam', description: 'Mounts a remote camera capable of firing tracking darts.' },
      { key: 'X', name: 'Neural Theft', description: 'Extracts the location of all living enemies from a fallen opponent.' },
    ],
    connections: [
      { agentName: 'Sova', relation: 'Mutual respect between covert intelligence and tactical tracking.' },
      { agentName: 'Fade', relation: 'Rivalry turned uneasy cooperation after Fade breached his network.' },
      { agentName: 'Kingdom Corp', relation: 'Harbors deep personal vendettas against Kingdom’s operations in Morocco.' },
    ],
  },
  {
    id: 'viper',
    protocolNumber: 'VP-02',
    name: 'Viper',
    realName: 'Sabine Callas',
    nationality: 'United States',
    role: 'Controller',
    radiantStatus: 'Radianite-Tech',
    accentColor: '#22c55e',
    tagline: 'Chemist & Co-Founder',
    shortBio:
      'The American chemist, Viper deploys an array of poisonous chemical devices to control the battlefield and choke the enemy’s vision. If the toxins don’t kill her prey, her mindgames surely will.',
    backgroundStory:
      'Dr. Sabine Callas was once Kingdom Corporation’s Chief Scientific Officer before a devastating incident shattered her career and altered Omen forever. Alongside Brimstone, she co-founded the VALORANT Protocol, driven by cold pragmatism and buried regrets.',
    abilities: [
      { key: 'C', name: 'Snake Bite', description: 'Launches a chemical canister that shatters into an acid pool.' },
      { key: 'Q', name: 'Poison Cloud', description: 'Deploys a toggleable gas emitter that creates a toxic smoke sphere.' },
      { key: 'E', name: 'Toxic Screen', description: 'Launches a line of gas emitters forming a tall wall of poison.' },
      { key: 'X', name: 'Viper’s Pit', description: 'Emits a massive toxic cloud that decays enemies and highlights them to Viper.' },
    ],
    connections: [
      { agentName: 'Omen', relation: 'Bound by a dark shared past from her Kingdom research days.' },
      { agentName: 'Brimstone', relation: 'Co-founder and second-in-command of the VALORANT Protocol.' },
      { agentName: 'Reyna', relation: 'Provides medical-chemical aid for Reyna’s younger sister.' },
    ],
  },
  {
    id: 'chamber',
    protocolNumber: 'VP-18',
    name: 'Chamber',
    realName: 'Vincent Fabron',
    nationality: 'France',
    role: 'Sentinel',
    radiantStatus: 'Radianite-Tech',
    accentColor: '#eab308',
    tagline: 'Weapons Designer & Marksman',
    shortBio:
      'Well-dressed and well-armed, French weapons designer Chamber expels aggressors with deadly precision. He leverages his custom arsenal to hold the line and pick off enemies from afar.',
    backgroundStory:
      'A former French military sniper turned luxury arms designer for Kingdom Defense, Vincent Fabron orchestrated the destruction of the Everett-Linde research facility alongside his Omega counterpart—an event that ultimately enabled the Protocol to bridge Alpha and Omega.',
    abilities: [
      { key: 'C', name: 'Trademark', description: 'Places a trap that scans for enemies and creates a destabilizing slow field.' },
      { key: 'Q', name: 'Headhunter', description: 'Equips a heavy custom pistol with an aim-down-sights optic.' },
      { key: 'E', name: 'Rendezvous', description: 'Places a teleport anchor allowing instant tactical repositioning.' },
      { key: 'X', name: 'Tour de Force', description: 'Summons a custom sniper rifle that eliminates any enemy on direct hit.' },
    ],
    connections: [
      { agentName: 'Omega Chamber', relation: 'Cooperated with his own Omega counterpart to manipulate teleporter tech.' },
      { agentName: 'Killjoy', relation: 'Provided crucial blueprints for the Omega teleporter—earning her suspicion.' },
      { agentName: 'Viper', relation: 'Kept under strict surveillance by Viper due to his classified agenda.' },
    ],
  },
  {
    id: 'neon',
    protocolNumber: 'VP-19',
    name: 'Neon',
    realName: 'Tala Nicole Dimaapi Valdez',
    nationality: 'Philippines',
    role: 'Duelist',
    radiantStatus: 'Radiant',
    accentColor: '#00e5ff',
    tagline: 'Bioelectric Surge Runner',
    shortBio:
      'Filipino Agent Neon surges forward at shocking speeds, discharging bursts of bioelectric radiance as fast as her body generates it. She races ahead to catch enemies off guard, then strikes them down quicker than lightning.',
    backgroundStory:
      'Born in Manila, Tala Valdez was recruited specifically for her immense bioelectric Radiant output, which Killjoy and Chamber harnessed to power the Alpha-to-Omega teleporter. Despite the immense pressure, Neon strives to keep her humanity intact.',
    abilities: [
      { key: 'C', name: 'Fast Lane', description: 'Fires two energy lines forward that rise into static vision-blocking walls.' },
      { key: 'Q', name: 'Relay Bolt', description: 'Throws an energy bolt that bounces once and concusses nearby areas.' },
      { key: 'E', name: 'High Gear', description: 'Channels bioelectric power for extreme sprint speed and tactical slides.' },
      { key: 'X', name: 'Overdrive', description: 'Unleashes full power to fire a high-accuracy lightning beam.' },
    ],
    connections: [
      { agentName: 'Killjoy', relation: 'Worked closely with Killjoy to calibrate her power-limiting suit.' },
      { agentName: 'Raze', relation: 'Close friend who helps her unwind away from the Protocol’s demands.' },
      { agentName: 'Reyna', relation: 'Mentored and encouraged by Reyna to embrace her Radiant strength.' },
    ],
  },
  {
    id: 'fade',
    protocolNumber: 'VP-20',
    name: 'Fade',
    realName: 'Hazal Eyletmez',
    nationality: 'Turkey',
    role: 'Initiator',
    radiantStatus: 'Radiant',
    accentColor: '#a855f7',
    tagline: 'Nightmare Bounty Hunter',
    shortBio:
      'Turkish bounty hunter Fade unleashes the power of raw nightmares to seize enemy secrets. Attuned with terror itself, she hunts targets and reveals their deepest fears—before crushing them in the dark.',
    backgroundStory:
      'Believing the VALORANT Protocol had kidnapped someone dear to her, Hazal Eyletmez blackmailed the organization by exposing their deepest secrets. After realizing Omega Earth was behind the abduction, she joined Alpha Protocol to track down the truth.',
    abilities: [
      { key: 'C', name: 'Prowler', description: 'Sends out a nightmare creature that tracks trails and nearsights targets.' },
      { key: 'Q', name: 'Seize', description: 'Throws an orb of nightmare ink that tethers and deafens enemies.' },
      { key: 'E', name: 'Haunt', description: 'Launches a watcher that reveals enemies and leaves behind fear trails.' },
      { key: 'X', name: 'Nightfall', description: 'Sends a wave of nightmare energy that trails, deafens, and decays foes.' },
    ],
    connections: [
      { agentName: 'Cypher', relation: 'Outsmarted Cypher’s network during her blackmail operation.' },
      { agentName: 'Sova', relation: 'Forms a formidable intel-gathering pair on Omega incursions.' },
      { agentName: 'Viper', relation: 'Respects Fade’s ruthless efficiency in interrogations.' },
    ],
  },
  {
    id: 'harbor',
    protocolNumber: 'VP-21',
    name: 'Harbor',
    realName: 'Varun Batra',
    nationality: 'India',
    role: 'Controller',
    radiantStatus: 'Radianite-Tech',
    accentColor: '#06b6d4',
    tagline: 'Relic-Bound Hydro-Tactician',
    shortBio:
      'Hailing from India’s coast, Harbor storms the field wielding ancient technology with dominion over water. He unleashes frothing rapids and crushing waves to shield his allies and pummel those that oppose him.',
    backgroundStory:
      'Formerly a decorated REALM antiquities operative, Varun Batra was framed as a rogue agent after bonding with an ancient Radianite-powered bracelet discovered in India. Rescued by the VALORANT Protocol, he now seeks to uncover the lost City of Flowers.',
    abilities: [
      { key: 'C', name: 'Cascade', description: 'Sends a rolling wave of water forward that blocks bullets and slows foes.' },
      { key: 'Q', name: 'Cove', description: 'Throws a sphere of shielding water that absorbs incoming gunfire.' },
      { key: 'E', name: 'High Tide', description: 'Sends a steerable wall of water across the battlefield.' },
      { key: 'X', name: 'Reckoning', description: 'Calls down geyser strikes that concuss enemies caught in the area.' },
    ],
    connections: [
      { agentName: 'Astra', relation: 'Shares deep knowledge of ancient Radianite relics and cosmic sites.' },
      { agentName: 'Brimstone', relation: 'Fellow veteran soldier; Brimstone recruited him to escape REALM.' },
      { agentName: 'Omega Protocol', relation: 'Target of Omega’s pursuit over the ancient bracelet artifact.' },
    ],
  },
  {
    id: 'clove',
    protocolNumber: 'VP-25',
    name: 'Clove',
    realName: 'CLASSIFIED // UNKNOWN',
    nationality: 'Scotland',
    role: 'Controller',
    radiantStatus: 'Radiant',
    accentColor: '#ec4899',
    tagline: 'Immortal Trickster of Essence',
    shortBio:
      'Scottish troublemaker Clove makes mischief for enemies in both the heat of combat and the cold of death. The young immortal keeps foes guessing, even from beyond the grave.',
    backgroundStory:
      'An enigmatic young Radiant from Edinburgh whose powers defy mortality itself, Clove can slip between life and death using Radianite essence. Recruited as Agent 25, they bring fearless humor and unpredictable battlefield control to the Protocol.',
    abilities: [
      { key: 'C', name: 'Pick-Me-Up', description: 'Absorbs life force from a fallen enemy to gain speed and temporary health.' },
      { key: 'Q', name: 'Meddle', description: 'Throws a fragment of immortality essence that temporarily decays targets.' },
      { key: 'E', name: 'Ruse', description: 'Projects vision-blocking clouds—usable even after being eliminated.' },
      { key: 'X', name: 'Not Dead Yet', description: 'Defies death after falling, reviving briefly to claim a kill or assist.' },
    ],
    connections: [
      { agentName: 'Sage', relation: 'Challenges Sage’s understanding of life, death, and resurrection.' },
      { agentName: 'Omen', relation: 'Shares an unusual perspective on existing beyond normal mortality.' },
      { agentName: 'Fade', relation: 'Unfazed by Fade’s nightmares, often teasing the grim tracker.' },
    ],
  },
  {
    id: 'iso',
    protocolNumber: 'VP-24',
    name: 'Iso',
    realName: 'Li Zhao Yu',
    nationality: 'China',
    role: 'Duelist',
    radiantStatus: 'Radiant',
    accentColor: '#8b5cf6',
    tagline: 'Flow-State Fixer',
    shortBio:
      'Chinese fixer for hire Iso falls into a flow state to dismantle the opposition. Reconfiguring ambient energy into bulletproof protection, he advances with total focus toward his next duel to the death.',
    backgroundStory:
      'Formerly an elite assassin working for the shadowy Scions of Hourglass syndicate under the codename Dead Lilac, Li Zhao Yu defected after being tasked with eliminating Omen. Now in the Protocol, he uses his dimensional duel domain to protect allies.',
    abilities: [
      { key: 'C', name: 'Contingency', description: 'Launches an advancing prismatic energy wall that blocks bullets.' },
      { key: 'Q', name: 'Undercut', description: 'Fires a molecular bolt through walls that applies Fragile to targets.' },
      { key: 'E', name: 'Double Tap', description: 'Enters a focus timer that grants an energy shield after scoring eliminations.' },
      { key: 'X', name: 'Kill Contract', description: 'Pulls an enemy into a 1v1 interdimensional arena for a decisive duel.' },
    ],
    connections: [
      { agentName: 'Omen', relation: 'Former target; Iso’s defection forged an unlikely bond with Omen.' },
      { agentName: 'Cypher', relation: 'Collaborates on tracking Scions of Hourglass remnants.' },
      { agentName: 'Sova', relation: 'Appreciates Iso’s calm discipline and precision.' },
    ],
  },
  {
    id: 'vyse',
    protocolNumber: 'VP-26',
    name: 'Vyse',
    realName: 'CLASSIFIED // UNKNOWN',
    nationality: 'Unknown',
    role: 'Sentinel',
    radiantStatus: 'Radiant',
    accentColor: '#818cf8',
    tagline: 'Metallic Tactician',
    shortBio:
      'Metallic mastermind Vyse unleashes liquid metal to isolate, trap, and disarm her enemies. Through cunning and manipulation, she forces all who oppose her to fear the battlefield itself.',
    backgroundStory:
      'Operating from the shadows before making contact with the VALORANT Protocol, Vyse possesses an uncanny ability to manipulate liquid metal. Having studied the threat of the Hourglass and interdimensional anomalies, she joined the Protocol with guarded motives.',
    abilities: [
      { key: 'C', name: 'Razorvine', description: 'Launches a hidden liquid-metal nest that slows and damages moving foes.' },
      { key: 'Q', name: 'Shear', description: 'Places a concealed trap that raises an indestructible metallic wall behind enemies.' },
      { key: 'E', name: 'Arc Rose', description: 'Deploys a metallic rose on any surface that can be triggered to blind foes.' },
      { key: 'X', name: 'Steel Garden', description: 'Erupts a field of liquid metal thorns that jams enemy primary weapons.' },
    ],
    connections: [
      { agentName: 'Omen', relation: 'Shares knowledge of the Scions of Hourglass threat.' },
      { agentName: 'Viper', relation: 'Cautiously evaluated by Viper upon her arrival at Alpha HQ.' },
      { agentName: 'Chamber', relation: 'Matches Chamber’s calculating, secretive demeanor.' },
    ],
  },
];
