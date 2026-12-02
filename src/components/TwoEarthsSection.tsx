import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe2, ShieldAlert, ArrowLeftRight, X } from 'lucide-react';

const COMPARISON_ROWS = [
  {
    metric: 'EARTH DESIGNATION',
    alpha: 'Alpha Earth (Origin Reality)',
    omega: 'Omega Earth (Mirror Reality)',
  },
  {
    metric: 'TASK FORCE',
    alpha: 'VALORANT Protocol (Covert, Classified)',
    omega: 'VALORANT Legion (Publicly Celebrated Heroes)',
  },
  {
    metric: 'RADIANITE STATUS',
    alpha: 'Abundant reserves; actively defended',
    omega: 'Critically depleted; ecological instability',
  },
  {
    metric: 'PRIMARY OBJECTIVE',
    alpha: 'Stop Spike extractions & protect Earth-1',
    omega: 'Harvest Alpha Radianite via Spikes to survive',
  },
  {
    metric: 'PUBLIC PERCEPTION',
    alpha: 'Unknown to civilians; operates in secret',
    omega: 'Idolized in statues, comics, and media',
  },
];

export function TwoEarthsSection() {
  const [compareOpen, setCompareOpen] = useState(false);

  return (
    <section
      id="two-earths"
      className="relative overflow-hidden border-t border-white/10 bg-[#080a0d] py-24 sm:py-32"
    >
      {/* Subtle Background Image */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url('/images/two-earths.svg')" }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080a0d] via-transparent to-[#080a0d]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-14 text-center"
        >
          <span className="font-mono text-xs tracking-[0.25em] text-[#ff4655]">
            SECTION 02 // DIMENSIONAL DUALITY
          </span>
          <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
            TWO EARTHS — ALPHA VS OMEGA
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
            Beyond the dimensional rift lies a mirror world with its own humanity, its own Radiants,
            and its own desperate struggle to survive.
          </p>
        </motion.div>

        {/* Split-Screen Portal Layout */}
        <div className="relative grid gap-6 lg:grid-cols-2 lg:gap-12">
          {/* Central Animated Dimensional Portal (Desktop) */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 lg:flex flex-col items-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-dashed border-[#00e5ff]/60 bg-[#080a0d]/90 shadow-[0_0_50px_rgba(0,229,255,0.28)]"
            >
              <motion.div
                animate={{ rotate: -360, scale: [0.92, 1.06, 0.92] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="flex h-16 w-16 items-center justify-center rounded-full border border-[#ff4655] bg-[#ff4655]/15 shadow-[0_0_30px_rgba(255,70,85,0.45)]"
              >
                <ArrowLeftRight className="h-5 w-5 text-white" />
              </motion.div>
            </motion.div>
            <span className="mt-3 bg-[#080a0d]/90 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.22em] text-[#00e5ff] border border-[#00e5ff]/30">
              RIFT // ACTIVE
            </span>
          </div>

          {/* LEFT: ALPHA EARTH */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="relative border border-[#00e5ff]/30 bg-gradient-to-br from-[#0d151d]/95 to-[#080a0d]/95 p-7 sm:p-10 clip-corner"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#00e5ff]">
                <Globe2 className="h-4 w-4" />
                EARTH-1 // DESIGNATION ALPHA
              </span>
              <span className="border border-[#00e5ff]/40 bg-[#00e5ff]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#00e5ff]">
                DEFENDER
              </span>
            </div>

            <h3 className="mt-4 font-display text-3xl font-bold uppercase text-white sm:text-4xl">
              ALPHA EARTH
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              The original Earth. Following First Light, Alpha’s Radianite reserves fueled rapid
              technological growth—making it the primary target of interdimensional extraction.
            </p>

            <ul className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm text-zinc-300">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#00e5ff]" />
                <span>
                  <strong className="text-white">VALORANT Protocol:</strong> A covert alliance led by
                  Brimstone and Viper, operating in absolute secrecy.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#00e5ff]" />
                <span>
                  <strong className="text-white">Protecting the World:</strong> Agents intercept
                  Spikes before spatial compression tears apart entire cities.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#00e5ff]" />
                <span>
                  <strong className="text-white">Radianite Balance:</strong> Strives to prevent
                  catastrophic Radianite destabilization while guarding Alpha’s future.
                </span>
              </li>
            </ul>
          </motion.div>

          {/* RIGHT: OMEGA EARTH */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="relative border border-[#ff4655]/35 bg-gradient-to-bl from-[#1a0d12]/95 to-[#080a0d]/95 p-7 sm:p-10 clip-corner"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#ff4655]">
                <ShieldAlert className="h-4 w-4" />
                EARTH-2 // DESIGNATION OMEGA
              </span>
              <span className="border border-[#ff4655]/40 bg-[#ff4655]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#ff4655]">
                MIRROR REALITY
              </span>
            </div>

            <h3 className="mt-4 font-display text-3xl font-bold uppercase text-white sm:text-4xl">
              OMEGA EARTH
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              An alternate mirror Earth scarred by climate collapse and Radianite scarcity. To
              survive, Omega sends strike teams across the rift to harvest Alpha’s resources.
            </p>

            <ul className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm text-zinc-300">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#ff4655]" />
                <span>
                  <strong className="text-white">Mirror Humanity &amp; Legion:</strong> Features
                  parallel counterparts of Alpha’s own agents, celebrated as public heroes.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#ff4655]" />
                <span>
                  <strong className="text-white">The Spike Offensive:</strong> Uses Spike devices to
                  extract and teleport Radianite back to Omega Earth.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#ff4655]" />
                <span>
                  <strong className="text-white">The Moral Mystery:</strong> Neither side is purely
                  evil—both are fighting to keep their world alive.
                </span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Interactive Compare Button */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setCompareOpen((prev) => !prev)}
            className="inline-flex items-center gap-3 border border-[#ff4655] bg-[#ff4655]/15 px-8 py-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-white clip-corner transition hover:bg-[#ff4655] cursor-pointer"
          >
            <ArrowLeftRight className="h-4 w-4" />
            {compareOpen ? 'HIDE WORLD COMPARISON' : 'COMPARE THE TWO WORLDS'}
          </button>
        </div>

        {/* Interactive Comparison Matrix */}
        <AnimatePresence>
          {compareOpen && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="mt-8 overflow-hidden border border-white/15 bg-[#0f1419]/95 backdrop-blur-md"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <span className="font-mono text-xs tracking-[0.2em] text-[#00e5ff]">
                  INTERDIMENSIONAL TELEMETRY // ALPHA VS OMEGA MATRIX
                </span>
                <button
                  type="button"
                  onClick={() => setCompareOpen(false)}
                  aria-label="Close comparison"
                  className="text-zinc-400 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="divide-y divide-white/10">
                {COMPARISON_ROWS.map((row) => (
                  <div
                    key={row.metric}
                    className="grid gap-3 px-6 py-4 sm:grid-cols-3 sm:items-center"
                  >
                    <span className="font-mono text-xs font-semibold tracking-[0.15em] text-zinc-400">
                      {row.metric}
                    </span>
                    <span className="text-sm text-[#00e5ff]">{row.alpha}</span>
                    <span className="text-sm text-[#ff4655]">{row.omega}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
