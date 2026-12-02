import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Users } from 'lucide-react';
import { TIMELINE_EVENTS } from '../data/lore';

export function TimelineSection() {
  const [selectedEventId, setSelectedEventId] = useState(TIMELINE_EVENTS[0].id);
  const activeEvent =
    TIMELINE_EVENTS.find((ev) => ev.id === selectedEventId) ?? TIMELINE_EVENTS[0];

  return (
    <section
      id="timeline"
      className="relative border-t border-white/10 bg-[#080a0d] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 tactical-grid opacity-25" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-14 max-w-3xl"
        >
          <span className="font-mono text-xs tracking-[0.25em] text-[#ff4655]">
            SECTION 06 // CHRONOLOGICAL ARCHIVE
          </span>
          <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
            THE LORE TIMELINE
          </h2>
          <p className="mt-3 text-zinc-400">
            Select any milestone along the Protocol’s historical axis to inspect confirmed
            developments across Alpha and Omega Earths.
          </p>
        </motion.div>

        {/* Horizontal Scrollable Nodes */}
        <div className="mb-8 flex gap-3 overflow-x-auto pb-4">
          {TIMELINE_EVENTS.map((ev, idx) => {
            const active = ev.id === activeEvent.id;
            return (
              <button
                key={ev.id}
                type="button"
                onClick={() => setSelectedEventId(ev.id)}
                className={`min-w-[230px] shrink-0 border p-4 text-left transition cursor-pointer ${
                  active
                    ? 'border-[#ff4655] bg-[#ff4655]/15'
                    : 'border-white/10 bg-[#0f1419] hover:border-white/30'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em]">
                  <span className={active ? 'text-[#ff4655]' : 'text-zinc-500'}>
                    0{idx + 1} // {ev.category.toUpperCase()}
                  </span>
                </div>
                <span className="mt-2 block font-mono text-[11px] text-[#00e5ff]">
                  {ev.yearLabel}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold uppercase text-white">
                  {ev.title}
                </h3>
              </button>
            );
          })}
        </div>

        {/* Selected Timeline Detail Panel */}
        <motion.div
          key={activeEvent.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="grid overflow-hidden border border-white/15 bg-[#0f1419] clip-corner lg:grid-cols-12"
        >
          <div className="relative h-60 lg:col-span-5 lg:h-auto">
            <img
              src="/images/first-light.jpg"
              alt={activeEvent.title}
              className="h-full w-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0f1419]/90" />
            <div className="absolute left-5 top-5 border border-[#ff4655]/60 bg-[#080a0d]/85 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-[#ff4655]">
              {activeEvent.era}
            </div>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#00e5ff]">
                <Clock className="h-4 w-4" />
                <span>{activeEvent.yearLabel}</span>
                <span className="border border-white/15 px-2 py-0.5 text-[10px] text-zinc-300">
                  {activeEvent.category.toUpperCase()}
                </span>
              </div>

              <h3 className="mt-3 font-display text-3xl font-bold uppercase text-white sm:text-4xl">
                {activeEvent.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-zinc-200">{activeEvent.summary}</p>
              <p className="mt-4 border-l-2 border-[#ff4655] pl-4 text-sm leading-relaxed text-zinc-400">
                {activeEvent.details}
              </p>
            </div>

            <div className="mt-8 border-t border-white/10 pt-4">
              <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-zinc-500">
                <Users className="h-3.5 w-3.5 text-[#ff4655]" />
                KEY FIGURES &amp; FACTIONS
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {activeEvent.keyFigures.map((fig) => (
                  <span
                    key={fig}
                    className="border border-white/10 bg-black/40 px-2.5 py-1 font-mono text-xs text-zinc-300"
                  >
                    {fig}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
