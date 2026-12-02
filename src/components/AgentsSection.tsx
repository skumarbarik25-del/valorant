import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Crosshair,
  Eye,
  Shield,
  Flame,
  X,
  Users,
  Sparkles,
  MapPin,
} from 'lucide-react';
import { AGENTS, type AgentProfile, type AgentRole } from '../data/agents';

const ROLES: Array<'ALL' | AgentRole> = [
  'ALL',
  'Duelist',
  'Initiator',
  'Controller',
  'Sentinel',
];

const ROLE_ICONS: Record<AgentRole, typeof Crosshair> = {
  Duelist: Flame,
  Initiator: Eye,
  Controller: Sparkles,
  Sentinel: Shield,
};

export function AgentsSection() {
  const [selectedRole, setSelectedRole] = useState<'ALL' | AgentRole>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeAgent, setActiveAgent] = useState<AgentProfile | null>(null);

  const filteredAgents = useMemo(() => {
    return AGENTS.filter((agent) => {
      const matchesRole = selectedRole === 'ALL' || agent.role === selectedRole;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        agent.name.toLowerCase().includes(q) ||
        agent.realName.toLowerCase().includes(q) ||
        agent.nationality.toLowerCase().includes(q) ||
        agent.role.toLowerCase().includes(q);
      return matchesRole && matchesSearch;
    });
  }, [selectedRole, searchQuery]);

  return (
    <section id="agents" className="relative border-t border-white/10 bg-[#0b0e13] py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 tactical-grid opacity-25" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-[#ff4655]">
              SECTION 03 // AGENT ARCHIVE
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              THE VALORANT PROTOCOL — MEET THE AGENTS
            </h2>
            <p className="mt-3 max-w-2xl text-zinc-400">
              Select any operative dossier to inspect their classified background, Radiant status,
              abilities, and inter-agent connections.
            </p>
          </div>

          <div className="font-mono text-xs text-zinc-400">
            DISPLAYING <span className="text-white font-semibold">{filteredAgents.length}</span> OF{' '}
            <span className="text-white font-semibold">{AGENTS.length}</span> DOSSIERS
          </div>
        </div>

        {/* Search & Role Filters */}
        <div className="mb-10 flex flex-col gap-4 border border-white/10 bg-[#080a0d]/80 p-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Role Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            {ROLES.map((role) => {
              const active = selectedRole === role;
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => setSelectedRole(role)}
                  className={`px-3.5 py-2 font-mono text-xs uppercase tracking-[0.15em] transition cursor-pointer ${
                    active
                      ? 'bg-[#ff4655] text-white font-semibold'
                      : 'border border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {role}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search agent, origin, role..."
              aria-label="Search agents"
              className="w-full border border-white/15 bg-[#0f1419] py-2 pl-9 pr-3 font-mono text-xs text-white placeholder:text-zinc-500 focus:border-[#ff4655] focus:outline-none"
            />
          </div>
        </div>

        {/* Agent Cards Grid */}
        {filteredAgents.length === 0 ? (
          <div className="border border-white/10 bg-[#080a0d] p-12 text-center font-mono text-sm text-zinc-400">
            NO AGENT DOSSIERS MATCH YOUR QUERY. TRY CLEARING FILTERS.
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredAgents.map((agent) => {
              const RoleIcon = ROLE_ICONS[agent.role];
              return (
                <motion.button
                  key={agent.id}
                  type="button"
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  whileHover={{ y: -4 }}
                  onClick={() => setActiveAgent(agent)}
                  className="group relative flex flex-col justify-between overflow-hidden border border-white/10 bg-[#080a0d] text-left transition hover:border-[#ff4655]/70 clip-corner cursor-pointer"
                >
                  {/* Stylized Tactical Artwork Header */}
                  <div className="relative h-44 w-full overflow-hidden border-b border-white/10 bg-[#0f1419]">
                    <div
                      className="absolute inset-0 opacity-25 transition duration-500 group-hover:opacity-45"
                      style={{
                        background: `radial-gradient(circle at 70% 30%, ${agent.accentColor}, transparent 65%)`,
                      }}
                    />
                    <div className="pointer-events-none absolute inset-0 tactical-grid opacity-40" />

                    {/* Large Monogram / Tactical Silhouette */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span
                        className="font-display text-8xl font-extrabold uppercase tracking-tighter opacity-15 transition duration-500 group-hover:scale-110 group-hover:opacity-25"
                        style={{ color: agent.accentColor }}
                      >
                        {agent.name.slice(0, 2)}
                      </span>
                    </div>

                    {/* Top Metadata */}
                    <div className="relative z-10 flex items-center justify-between p-4 font-mono text-[10px] tracking-[0.2em]">
                      <span className="border border-white/15 bg-black/60 px-2 py-0.5 text-zinc-300">
                        {agent.protocolNumber}
                      </span>
                      <span className="flex items-center gap-1.5 border border-white/15 bg-black/60 px-2 py-0.5 text-zinc-200">
                        <RoleIcon className="h-3 w-3 text-[#ff4655]" />
                        {agent.role}
                      </span>
                    </div>

                    {/* Bottom Name Overlay */}
                    <div className="absolute bottom-3 left-4 right-4 z-10">
                      <span className="block font-mono text-[10px] tracking-[0.18em] text-zinc-400">
                        {agent.nationality.toUpperCase()}
                      </span>
                      <h3 className="font-display text-3xl font-extrabold uppercase tracking-tight text-white">
                        {agent.name}
                      </h3>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <p className="line-clamp-3 text-xs leading-relaxed text-zinc-400">
                      {agent.shortBio}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.18em]">
                      <span className="text-zinc-500">{agent.radiantStatus.toUpperCase()}</span>
                      <span className="text-[#ff4655] transition group-hover:translate-x-1">
                        OPEN DOSSIER →
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        )}
      </div>

      {/* Cinematic Agent Profile Modal */}
      <AnimatePresence>
        {activeAgent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveAgent(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#ff4655]/50 bg-[#0b0e13] shadow-[0_0_80px_rgba(255,70,85,0.2)] clip-corner"
            >
              {/* Modal Hero Header */}
              <div className="relative overflow-hidden border-b border-white/10 bg-[#080a0d] p-6 sm:p-10">
                <div
                  className="pointer-events-none absolute inset-0 opacity-30"
                  style={{
                    background: `radial-gradient(circle at 85% 20%, ${activeAgent.accentColor}, transparent 60%)`,
                  }}
                />
                <button
                  type="button"
                  onClick={() => setActiveAgent(null)}
                  aria-label="Close agent profile"
                  className="absolute right-5 top-5 z-20 flex h-9 w-9 items-center justify-center border border-white/20 bg-black/60 text-zinc-300 transition hover:border-[#ff4655] hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.2em]">
                    <span className="bg-[#ff4655] px-2.5 py-0.5 font-bold text-white">
                      {activeAgent.protocolNumber}
                    </span>
                    <span className="border border-white/20 px-2.5 py-0.5 text-zinc-200">
                      {activeAgent.role.toUpperCase()}
                    </span>
                    <span className="border border-white/20 px-2.5 py-0.5 text-[#00e5ff]">
                      {activeAgent.radiantStatus.toUpperCase()}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-5xl font-extrabold uppercase tracking-tight text-white sm:text-6xl">
                    {activeAgent.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs tracking-[0.18em] text-zinc-400">
                    REAL NAME: <span className="text-white">{activeAgent.realName}</span> //{' '}
                    <MapPin className="inline h-3.5 w-3.5 text-[#ff4655]" />{' '}
                    {activeAgent.nationality.toUpperCase()}
                  </p>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-300">
                    {activeAgent.shortBio}
                  </p>
                </div>
              </div>

              {/* Modal Body */}
              <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12">
                {/* Lore & Connections */}
                <div className="space-y-6 lg:col-span-6">
                  <div>
                    <h4 className="font-mono text-xs tracking-[0.2em] text-[#ff4655]">
                      CLASSIFIED BACKGROUND
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      {activeAgent.backgroundStory}
                    </p>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#00e5ff]">
                      <Users className="h-3.5 w-3.5" />
                      PROTOCOL CONNECTIONS
                    </h4>
                    <div className="mt-3 space-y-2.5">
                      {activeAgent.connections.map((conn) => (
                        <div
                          key={conn.agentName}
                          className="border border-white/10 bg-white/[0.02] p-3"
                        >
                          <span className="font-mono text-xs font-semibold text-white">
                            {conn.agentName}
                          </span>
                          <p className="mt-1 text-xs text-zinc-400">{conn.relation}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Abilities Panel */}
                <div className="lg:col-span-6">
                  <h4 className="font-mono text-xs tracking-[0.2em] text-[#ff4655]">
                    TACTICAL ABILITIES
                  </h4>
                  <div className="mt-3 space-y-3">
                    {activeAgent.abilities.map((ab) => (
                      <div
                        key={ab.name}
                        className="flex gap-3 border border-white/10 bg-[#080a0d] p-3.5"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#ff4655]/50 bg-[#ff4655]/15 font-mono text-xs font-bold text-[#ff4655]">
                          {ab.key}
                        </div>
                        <div>
                          <h5 className="font-display text-lg font-bold uppercase tracking-wide text-white">
                            {ab.name}
                          </h5>
                          <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                            {ab.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
