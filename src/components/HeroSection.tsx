import { motion } from 'framer-motion';
import { ChevronDown, Crosshair, BookOpen, Radio } from 'lucide-react';

export function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16"
    >
      {/* Background Artwork */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{ backgroundImage: "url('/images/hero-protocol.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#080a0d]/75 via-[#080a0d]/65 to-[#080a0d]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#080a0d]/90 via-transparent to-[#080a0d]/85" />

      {/* Tactical Grid & Atmospheric Red Glow */}
      <div className="pointer-events-none absolute inset-0 tactical-grid opacity-50" />
      <div className="pointer-events-none absolute -left-24 top-1/4 h-[420px] w-[420px] rounded-full bg-[#ff4655]/20 blur-[140px] animate-pulse-glow" />
      <div className="pointer-events-none absolute -right-24 bottom-1/4 h-[360px] w-[360px] rounded-full bg-[#00e5ff]/10 blur-[130px]" />

      {/* Subtle Animated Tactical Map Rings */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
          className="h-[580px] w-[580px] rounded-full border border-dashed border-[#ff4655]/40"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 110, repeat: Infinity, ease: 'linear' }}
          className="absolute h-[420px] w-[420px] rounded-full border border-white/20"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 inline-flex items-center gap-2.5 border border-[#ff4655]/40 bg-[#ff4655]/10 px-3.5 py-1.5 font-mono text-xs tracking-[0.2em] text-[#ff4655]"
        >
          <Radio className="h-3.5 w-3.5 animate-pulse" />
          CLASSIFIED INTELLIGENCE ARCHIVE // ALPHA-01
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl"
        >
          THE WORLD WILL NEVER
          <span className="block text-[#ff4655]">BE THE SAME.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg"
        >
          One event changed humanity forever. Two Earths emerged. A secret organization was formed.
          And the future became a battlefield.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <button
            type="button"
            onClick={() => scrollTo('origin')}
            className="group inline-flex items-center gap-3 bg-[#ff4655] px-7 py-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-white clip-corner transition hover:bg-[#ff5e6c] cursor-pointer"
          >
            <Crosshair className="h-4 w-4 transition-transform group-hover:rotate-90" />
            ENTER THE PROTOCOL
          </button>

          <button
            type="button"
            onClick={() => scrollTo('chapters')}
            className="inline-flex items-center gap-3 border border-white/25 bg-white/[0.04] px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm clip-corner transition hover:border-[#ff4655] hover:bg-[#ff4655]/10 cursor-pointer"
          >
            <BookOpen className="h-4 w-4 text-[#ff4655]" />
            EXPLORE THE STORY
          </button>
        </motion.div>

        {/* Telemetry Readout */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-16 grid max-w-2xl grid-cols-3 gap-4 border-t border-white/10 pt-6 font-mono text-xs"
        >
          <div>
            <span className="block text-[10px] tracking-[0.2em] text-zinc-500">EARTH DESIGNATION</span>
            <span className="mt-1 block font-semibold text-white">ALPHA // OMEGA</span>
          </div>
          <div>
            <span className="block text-[10px] tracking-[0.2em] text-zinc-500">PRIMARY ELEMENT</span>
            <span className="mt-1 block font-semibold text-[#00e5ff]">RADIANITE [R-01]</span>
          </div>
          <div>
            <span className="block text-[10px] tracking-[0.2em] text-zinc-500">PROTOCOL STATUS</span>
            <span className="mt-1 block font-semibold text-[#ff4655]">ACTIVE // LOCKDOWN</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <button
        type="button"
        onClick={() => scrollTo('origin')}
        aria-label="Scroll to Origin section"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-zinc-400 transition hover:text-white cursor-pointer"
      >
        <span>SCROLL TO DECRYPT</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        >
          <ChevronDown className="h-4 w-4 text-[#ff4655]" />
        </motion.div>
      </button>
    </section>
  );
}
