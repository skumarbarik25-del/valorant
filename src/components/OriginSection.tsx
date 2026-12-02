import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Zap, Building2, AlertTriangle, Orbit } from 'lucide-react';
import { ORIGIN_STAGES } from '../data/lore';

const STAGE_ICONS = [Orbit, Zap, Sparkles, Building2, AlertTriangle];

export function OriginSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = ORIGIN_STAGES[activeIndex];

  return (
    <section id="origin" className="relative border-t border-white/10 bg-[#0b0e13] py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 tactical-grid opacity-30" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-3xl"
        >
          <span className="font-mono text-xs tracking-[0.25em] text-[#ff4655]">
            SECTION 01 // CHRONOLOGICAL ORIGIN
          </span>
          <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
            THE ORIGIN — THE FIRST LIGHT
          </h2>
          <p className="mt-4 text-zinc-400 leading-relaxed">
            Every conflict in the VALORANT universe traces back to a single cataclysmic turning point.
            Follow the chronological chain of events that transformed Earth forever.
          </p>
        </motion.div>

        {/* Interactive Timeline + Detail Panel */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Chronological Steps */}
          <div className="space-y-3 lg:col-span-5">
            {ORIGIN_STAGES.map((stage, idx) => {
              const Icon = STAGE_ICONS[idx % STAGE_ICONS.length];
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex w-full items-start gap-4 border p-4 text-left transition cursor-pointer ${
                    isActive
                      ? 'border-[#ff4655] bg-[#ff4655]/10 shadow-[0_0_24px_rgba(255,70,85,0.12)]'
                      : 'border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04]'
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border ${
                      isActive
                        ? 'border-[#ff4655] bg-[#ff4655] text-white'
                        : 'border-white/15 bg-black/40 text-zinc-400 group-hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em]">
                      <span className={isActive ? 'text-[#ff4655]' : 'text-zinc-500'}>
                        {stage.phase}
                      </span>
                      <span className="text-zinc-500">0{idx + 1} / 05</span>
                    </div>
                    <h3 className="mt-1 font-display text-xl font-bold uppercase tracking-wide text-white">
                      {stage.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-zinc-400">{stage.subtitle}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Cinematic Stage Viewer */}
          <motion.div
            key={activeStage.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="relative flex flex-col justify-between overflow-hidden border border-white/15 bg-[#080a0d] clip-corner lg:col-span-7"
          >
            {/* Visual Banner */}
            <div className="relative h-64 overflow-hidden sm:h-72">
              <img
                src="/images/first-light.jpg"
                alt={activeStage.title}
                className="h-full w-full object-cover opacity-80 transition duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080a0d] via-[#080a0d]/40 to-transparent" />
              <div className="absolute left-5 top-5 border border-[#ff4655]/50 bg-[#080a0d]/85 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-[#ff4655]">
                {activeStage.classification}
              </div>
              <div className="absolute bottom-4 left-6 right-6">
                <span className="font-mono text-xs tracking-[0.2em] text-[#00e5ff]">
                  {activeStage.phase}
                </span>
                <h3 className="mt-1 font-display text-3xl font-bold uppercase text-white sm:text-4xl">
                  {activeStage.title}
                </h3>
              </div>
            </div>

            {/* Narrative Body */}
            <div className="space-y-4 p-6 sm:p-8">
              <p className="text-base leading-relaxed text-zinc-200">{activeStage.description}</p>
              <div className="border-l-2 border-[#ff4655] bg-white/[0.02] p-4 text-sm leading-relaxed text-zinc-400">
                {activeStage.detail}
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs text-zinc-500">
                <span>CHRONOLOGY VERIFIED</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={activeIndex === 0}
                    onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                    className="border border-white/15 px-3 py-1.5 text-zinc-300 transition hover:border-white/40 disabled:opacity-30 cursor-pointer"
                  >
                    PREV
                  </button>
                  <button
                    type="button"
                    disabled={activeIndex === ORIGIN_STAGES.length - 1}
                    onClick={() =>
                      setActiveIndex((i) => Math.min(ORIGIN_STAGES.length - 1, i + 1))
                    }
                    className="border border-[#ff4655]/60 bg-[#ff4655]/15 px-3 py-1.5 text-white transition hover:bg-[#ff4655] disabled:opacity-30 cursor-pointer"
                  >
                    NEXT PHASE
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
