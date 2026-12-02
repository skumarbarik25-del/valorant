import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Target, Users, Radio, CheckCircle2, Sparkles } from 'lucide-react';
import { MISSIONS } from '../data/missions';

export function MissionsSection() {
  const [selectedId, setSelectedId] = useState(MISSIONS[0].id);
  const activeMission = MISSIONS.find((m) => m.id === selectedId) ?? MISSIONS[0];
  const isFanMade = activeMission.canonStatus === 'FAN-MADE BONUS MISSION';

  return (
    <section
      id="missions"
      className="relative border-t border-white/10 bg-[#0b0e13] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 tactical-grid opacity-30" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-[#ff4655]">
              SECTION 05 // TACTICAL COMMAND CENTER
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              MISSIONS AND BATTLE STORIES
            </h2>
            <p className="mt-3 max-w-2xl text-zinc-400">
              Chronological field briefings from Alpha and Omega operations. Official canon events
              and clearly labeled fan-made bonus scenarios are separated for lore accuracy.
            </p>
          </div>
          <div className="flex items-center gap-2 border border-white/10 bg-[#080a0d] px-3.5 py-2 font-mono text-[11px] text-zinc-400">
            <Radio className="h-3.5 w-3.5 text-[#ff4655] animate-pulse" />
            COMMAND UPLINK // ACTIVE
          </div>
        </motion.div>

        {/* Command Center Split */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Mission Selector */}
          <div className="space-y-2.5 lg:col-span-4">
            {MISSIONS.map((mission) => {
              const active = mission.id === activeMission.id;
              const fan = mission.canonStatus === 'FAN-MADE BONUS MISSION';
              return (
                <button
                  key={mission.id}
                  type="button"
                  onClick={() => setSelectedId(mission.id)}
                  className={`w-full border p-4 text-left transition cursor-pointer ${
                    active
                      ? 'border-[#ff4655] bg-[#ff4655]/10'
                      : 'border-white/10 bg-[#080a0d] hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em]">
                    <span className={active ? 'text-[#ff4655]' : 'text-zinc-500'}>
                      {mission.code}
                    </span>
                    <span
                      className={`px-1.5 py-0.5 ${
                        fan
                          ? 'bg-amber-500/15 text-amber-400'
                          : 'bg-[#00e5ff]/10 text-[#00e5ff]'
                      }`}
                    >
                      {fan ? 'FAN BONUS' : 'OFFICIAL'}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-bold uppercase text-white">
                    {mission.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] text-zinc-400">{mission.chapter}</p>
                </button>
              );
            })}
          </div>

          {/* Right Tactical Briefing Panel */}
          <motion.div
            key={activeMission.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="overflow-hidden border border-white/15 bg-[#080a0d] clip-corner lg:col-span-8"
          >
            {/* Artwork Banner */}
            <div className="relative h-64 overflow-hidden sm:h-72">
              <img
                src={activeMission.artwork}
                alt={activeMission.title}
                className="h-full w-full object-cover opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080a0d] via-[#080a0d]/45 to-transparent" />

              <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                <span className="border border-white/20 bg-black/80 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-white">
                  {activeMission.chapter}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.18em] ${
                    isFanMade
                      ? 'border border-amber-400/50 bg-amber-500/20 text-amber-300'
                      : 'border border-[#00e5ff]/50 bg-[#00e5ff]/15 text-[#00e5ff]'
                  }`}
                >
                  {isFanMade && <Sparkles className="h-3 w-3" />}
                  {activeMission.canonStatus}
                </span>
              </div>

              <div className="absolute bottom-4 left-6 right-6">
                <span className="font-mono text-xs tracking-[0.2em] text-[#ff4655]">
                  MISSION BRIEFING // {activeMission.code}
                </span>
                <h3 className="mt-1 font-display text-3xl font-extrabold uppercase text-white sm:text-4xl">
                  {activeMission.title}
                </h3>
              </div>
            </div>

            {/* Briefing Details */}
            <div className="space-y-6 p-6 sm:p-8">
              <div className="grid gap-4 border-b border-white/10 pb-6 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#ff4655]" />
                  <div>
                    <span className="block font-mono text-[10px] tracking-[0.18em] text-zinc-500">
                      LOCATION
                    </span>
                    <span className="text-sm font-medium text-white">{activeMission.location}</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Target className="mt-0.5 h-4 w-4 shrink-0 text-[#00e5ff]" />
                  <div>
                    <span className="block font-mono text-[10px] tracking-[0.18em] text-zinc-500">
                      MISSION OBJECTIVE
                    </span>
                    <span className="text-sm font-medium text-white">
                      {activeMission.objective}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-zinc-500">
                  <Users className="h-3.5 w-3.5 text-[#ff4655]" />
                  AGENTS INVOLVED
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {activeMission.agentsInvolved.map((agent) => (
                    <span
                      key={agent}
                      className="border border-white/15 bg-white/[0.03] px-3 py-1 font-mono text-xs text-zinc-200"
                    >
                      {agent}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs tracking-[0.2em] text-[#ff4655]">
                  STORY SUMMARY
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {activeMission.summary}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs tracking-[0.2em] text-[#00e5ff]">
                  KEY OPERATIONAL EVENTS
                </h4>
                <ul className="mt-3 space-y-2">
                  {activeMission.importantEvents.map((evt) => (
                    <li key={evt} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff4655]" />
                      <span>{evt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
