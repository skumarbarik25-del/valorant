import { motion } from 'framer-motion';
import { ArrowUp, Shield } from 'lucide-react';

export function FooterSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#06080b] pt-24 pb-12">
      {/* Dramatic Atmospheric Background */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url('/images/hero-protocol.jpg')" }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06080b] via-[#06080b]/80 to-[#06080b]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff4655]/20 blur-[130px] animate-pulse-glow" />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="font-mono text-xs tracking-[0.28em] text-[#ff4655]">
            TRANSMISSION END // ARCHIVE STANDBY
          </span>
          <h2 className="mt-4 font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-6xl">
            THE PROTOCOL IS STILL ACTIVE.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-zinc-300">
            The battle between worlds is far from over. Every secret uncovered reveals another
            mystery.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo('archive')}
              className="inline-flex items-center gap-3 bg-[#ff4655] px-8 py-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-white clip-corner transition hover:bg-[#ff5e6c] cursor-pointer"
            >
              RETURN TO THE ARCHIVE
            </button>
            <button
              type="button"
              onClick={() => scrollTo('home')}
              className="inline-flex items-center gap-2 border border-white/20 bg-white/[0.03] px-6 py-4 font-mono text-xs uppercase tracking-[0.2em] text-zinc-300 transition hover:border-white/50 hover:text-white cursor-pointer"
            >
              <ArrowUp className="h-4 w-4 text-[#ff4655]" />
              TOP OF TERMINAL
            </button>
          </div>
        </motion.div>

        {/* Disclaimer & Footer Credits */}
        <div className="mt-20 border-t border-white/10 pt-8 text-xs text-zinc-500">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2 font-mono text-zinc-400">
              <Shield className="h-4 w-4 text-[#ff4655]" />
              <span>VALORANT — THE PROTOCOL FILES</span>
            </div>
            <p className="max-w-xl text-center sm:text-right leading-relaxed">
              Unofficial fan-made lore archive inspired by the VALORANT universe. Not affiliated
              with or endorsed by Riot Games. Theories and fan-made bonus missions are explicitly
              labeled.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
