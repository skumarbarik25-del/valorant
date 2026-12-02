import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, FileWarning, Building, Eye } from 'lucide-react';

interface KingdomFile {
  id: string;
  code: string;
  title: string;
  topic: string;
  summary: string;
  redactedText: string;
}

const KINGDOM_FILES: KingdomFile[] = [
  {
    id: 'k-1',
    code: 'KNG-RAD-01',
    title: 'GLOBAL RADIANITE MONOPOLY',
    topic: 'Global Influence & Energy',
    summary:
      'Kingdom Corporation controls over 75% of global energy infrastructure through Radianite refinement, embedding itself in governments worldwide.',
    redactedText:
      'DECLASSIFIED: Kingdom Defense quietly lobbies international councils to suppress independent Radiant research and conceal Radianite extraction disasters in Salvador and Rabat.',
  },
  {
    id: 'k-2',
    code: 'KNG-EVL-02',
    title: 'EVERETT-LINDE & DIMENSIONAL R&D',
    topic: 'Research & Development',
    summary:
      'In New Mexico, Kingdom’s Everett-Linde facility secretly constructed a particle collider aimed at bridging parallel Earths.',
    redactedText:
      'DECLASSIFIED: Sabotaged jointly by Alpha and Omega Chamber, the Everett-Linde breach fractured the site—yet left behind the exact telemetry needed to build the Protocol’s Omega teleporter.',
  },
  {
    id: 'k-3',
    code: 'KNG-FL-03',
    title: 'FIRST LIGHT & PROTOCOL ORIGINS',
    topic: 'First Light & Protocol Ties',
    summary:
      'Kingdom’s earliest scientific leadership—including Dr. Sabine Callas (Viper) and Klara Böhringer (Killjoy)—later defected or joined the VALORANT Protocol.',
    redactedText:
      'DECLASSIFIED: While the Protocol protects Kingdom Radianite sites from Omega Spikes, internal Protocol logs show deep distrust toward Kingdom’s true long-term agenda.',
  },
];

export function KingdomSection() {
  const [unlocked, setUnlocked] = useState(false);

  return (
    <section
      id="kingdom"
      className="relative overflow-hidden border-t border-white/10 bg-[#080a0d] py-24 sm:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-15"
        style={{ backgroundImage: "url('/images/kingdom-facility.svg')" }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080a0d] via-transparent to-[#080a0d]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5"
          >
            <span className="font-mono text-xs tracking-[0.25em] text-[#ff4655]">
              SECTION 04 // CORPORATE INVESTIGATION
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              KINGDOM CORPORATION — THE HIDDEN POWER
            </h2>
            <p className="mt-4 leading-relaxed text-zinc-300">
              To the public, Kingdom Corporation is humanity’s clean-energy savior. Inside the
              VALORANT Protocol’s encrypted vaults, Kingdom is a web of covert R&amp;D, buried
              accidents, and dangerous ambition.
            </p>

            <div className="mt-6 space-y-3 border-l-2 border-[#ff4655] pl-4 text-sm text-zinc-400">
              <p>
                <strong className="text-white">Radianite Extraction:</strong> Turned a volatile
                post-First Light mineral into a global monopoly.
              </p>
              <p>
                <strong className="text-white">Ties to the Protocol:</strong> Former Kingdom minds
                like Viper and Killjoy now anchor Alpha’s defense.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setUnlocked((prev) => !prev)}
              className="mt-8 inline-flex items-center gap-3 bg-[#ff4655] px-7 py-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-white clip-corner transition hover:bg-[#ff5e6c] cursor-pointer"
            >
              {unlocked ? <Unlock className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
              {unlocked ? 'SEAL CLASSIFIED FILES' : 'ACCESS CLASSIFIED FILES'}
            </button>
          </motion.div>

          {/* Right Evidence Files */}
          <div className="space-y-4 lg:col-span-7">
            {KINGDOM_FILES.map((file, idx) => (
              <motion.div
                key={file.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.08 }}
                className="border border-white/15 bg-[#0f1419]/90 p-6 backdrop-blur-sm clip-corner-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.2em]">
                  <span className="flex items-center gap-2 text-[#00e5ff]">
                    <Building className="h-3.5 w-3.5" />
                    {file.code} // {file.topic.toUpperCase()}
                  </span>
                  <span
                    className={`px-2 py-0.5 ${
                      unlocked
                        ? 'bg-[#22c55e]/15 text-[#22c55e]'
                        : 'bg-[#ff4655]/15 text-[#ff4655]'
                    }`}
                  >
                    {unlocked ? 'DECRYPTED' : 'PARTIALLY REDACTED'}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold uppercase text-white">
                  {file.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">{file.summary}</p>

                <AnimatePresence mode="wait">
                  {unlocked ? (
                    <motion.div
                      key="open"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 border-t border-[#ff4655]/30 pt-3 font-mono text-xs leading-relaxed text-[#ece8e1]"
                    >
                      <span className="mr-2 inline-flex items-center gap-1 text-[#ff4655]">
                        <Eye className="h-3.5 w-3.5" />
                      </span>
                      {file.redactedText}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="redacted"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3 font-mono text-xs text-zinc-500"
                    >
                      <FileWarning className="h-3.5 w-3.5 text-[#ff4655]" />
                      <span className="select-none bg-zinc-800 px-2 py-0.5 text-zinc-800">
                        ██████████████████████████████████████████
                      </span>
                      <span>CLICK &ldquo;ACCESS CLASSIFIED FILES&rdquo; TO REVEAL</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
